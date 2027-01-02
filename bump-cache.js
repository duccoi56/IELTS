#!/usr/bin/env node
/**
 * Automatic 2-Tier PWA Cache Version Bumper for IELTS Mastery Studio (v113.0+).
 * Usage: node bump-cache.js [versionTag]
 * Computes independent deterministic hashes for Core assets (BUILD_VERSION)
 * and High-Art/Image assets (ART_VERSION) so code updates never force re-downloading 2K art.
 */
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

const swPath = path.join(__dirname, 'sw.js');
let swCode = fs.readFileSync(swPath, 'utf8');

const coreBlockMatch = swCode.match(/const CORE_ASSETS = \[([\s\S]*?)\];/);
const assetMatches = [...new Set((coreBlockMatch ? coreBlockMatch[1] : swCode).match(/'\.\/[^']+'/g) || [])];
const isArt = (rel) => /\/assets\/(boss-art|art)\//i.test(rel) || /\/icons\//i.test(rel) || /\.(webp|png|jpe?g|avif|svg)$/i.test(rel);

const coreHash = crypto.createHash('sha256');
const artHash = crypto.createHash('sha256');
for (const raw of assetMatches) {
  const rel = raw.replace(/'/g, '');
  const full = path.join(__dirname, rel);
  if (fs.existsSync(full) && fs.statSync(full).isFile()) {
    const buf = fs.readFileSync(full);
    if (isArt(rel)) artHash.update(buf);
    else coreHash.update(buf);
  }
}

const now = new Date();
const ymd = now.toISOString().slice(0, 10).replace(/-/g, '');
const curMatch = swCode.match(/const BUILD_VERSION = '([^-']+)/);
const prefix = process.argv[2] || (curMatch ? curMatch[1] : 'v113.0');
const newBuild = `${prefix}-${ymd}-${coreHash.digest('hex').slice(0, 6)}`;
const newArt = `${prefix}-art-${artHash.digest('hex').slice(0, 6)}`;

const buildRe = /const BUILD_VERSION = '[^']+';/;
const artRe = /const ART_VERSION = '[^']+';/;
if (!buildRe.test(swCode)) {
  console.error('Could not find BUILD_VERSION declaration in sw.js');
  process.exit(1);
}
swCode = swCode.replace(buildRe, `const BUILD_VERSION = '${newBuild}';`);
if (artRe.test(swCode)) {
  swCode = swCode.replace(artRe, `const ART_VERSION = '${newArt}';`);
}
fs.writeFileSync(swPath, swCode, 'utf8');
console.log(`Updated sw.js -> BUILD_VERSION=${newBuild} | ART_VERSION=${newArt}`);


// Also sync APP_VERSION in assets/modules/v98-polish-audio-update.js so PWA Update Checker never loops
const updPath = path.join(__dirname, 'assets/modules/v98-polish-audio-update.js');
if (fs.existsSync(updPath)) {
  let updSrc = fs.readFileSync(updPath, 'utf8');
  updSrc = updSrc.replace(/const APP_VERSION = '[^']+';/, `const APP_VERSION = '${process.argv[2] || 'v120.1'}';`);
  fs.writeFileSync(updPath, updSrc, 'utf8');
}
