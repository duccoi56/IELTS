#!/usr/bin/env node
/**
 * Automatic PWA Cache Version Bumper for IELTS Mastery Studio.
 * Usage: node bump-cache.js [versionTag]
 * Computes a deterministic build tag (v75.1-YYYYMMDD-<shortHash>) from core assets
 * and updates BUILD_VERSION inside sw.js automatically.
 */
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

const swPath = path.join(__dirname, 'sw.js');
const swCode = fs.readFileSync(swPath, 'utf8');

const coreBlockMatch = swCode.match(/const CORE_ASSETS = \[([\s\S]*?)\];/);
const assetMatches = [...new Set((coreBlockMatch ? coreBlockMatch[1] : swCode).match(/'\.\/[^']+'/g) || [])];
const hash = crypto.createHash('sha256');
for (const raw of assetMatches) {
  const rel = raw.replace(/'/g, '');
  const full = path.join(__dirname, rel);
  if (fs.existsSync(full) && fs.statSync(full).isFile()) {
    hash.update(fs.readFileSync(full));
  }
}
const shortHash = hash.digest('hex').slice(0, 6);
const now = new Date();
const ymd = now.toISOString().slice(0, 10).replace(/-/g, '');
const curMatch = swCode.match(/const BUILD_VERSION = '([^-']+)/);
const prefix = process.argv[2] || (curMatch ? curMatch[1] : 'v90.40');
const newBuild = `${prefix}-${ymd}-${shortHash}`;

const declRe = /const BUILD_VERSION = '[^']+';/;
if (!declRe.test(swCode)) {
  console.error('Could not find BUILD_VERSION declaration in sw.js');
  process.exit(1);
}
const updated = swCode.replace(declRe, `const BUILD_VERSION = '${newBuild}';`);
if (updated === swCode) {
  console.log(`sw.js BUILD_VERSION already up-to-date -> ${newBuild}`);
  process.exit(0);
}
fs.writeFileSync(swPath, updated, 'utf8');
console.log(`Updated sw.js BUILD_VERSION -> ${newBuild}`);
