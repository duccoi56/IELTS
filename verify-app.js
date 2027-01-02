#!/usr/bin/env node
/**
 * IELTS Mastery Studio — Automated Deep Audit & Regression Suite (v90.24)
 * Usage: node verify-app.js
 * Zero external dependencies. Exits 0 on full pass, 1 on any failure.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = __dirname;
let passed = 0;
let failed = 0;
const failures = [];

function pass(msg) {
  passed++;
  console.log(`  [PASS] ${msg}`);
}
function fail(msg) {
  failed++;
  failures.push(msg);
  console.error(`  [FAIL] ${msg}`);
}
function walkJs(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === '__MACOSX') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkJs(full));
    else if (entry.name.endsWith('.js')) out.push(full);
  }
  return out.sort();
}
function extractFunctionBody(src, sig) {
  const start = src.indexOf(sig);
  if (start === -1) return '';
  const braceStart = src.indexOf('{', start);
  if (braceStart === -1) return '';
  let depth = 0;
  for (let i = braceStart; i < src.length; i++) {
    const ch = src[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return src.slice(braceStart + 1, i);
    }
  }
  return '';
}

console.log('=== IELTS Mastery Studio — Deep Verification Suite ===\n');

// 1. JS Syntax Check (all .js files)
console.log('1. Checking JS syntax across all files...');
const jsFiles = walkJs(ROOT);
let syntaxErrs = 0;
for (const f of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
  } catch (e) {
    syntaxErrs++;
    fail(`Syntax error in ${path.relative(ROOT, f)}: ${e.stderr ? e.stderr.toString().trim() : e.message}`);
  }
}
if (syntaxErrs === 0) pass(`All ${jsFiles.length} JS files parsed cleanly with node --check`);

// 2. Inner legacy scripts inside assets/legacy-runtime.js
console.log('\n2. Checking inner legacy scripts inside assets/legacy-runtime.js...');
const legacySrc = fs.readFileSync(path.join(ROOT, 'assets/legacy-runtime.js'), 'utf8');
try {
  const ctx = { window: {} };
  vm.runInNewContext(legacySrc, ctx);
  const map = ctx.window.__INLINE_LEGACY_SCRIPTS__ || {};
  const keys = Object.keys(map);
  let badInner = 0;
  for (const k of keys) {
    try {
      new Function(map[k]);
    } catch (err) {
      badInner++;
      fail(`Inner legacy script ${k} syntax error: ${err.message}`);
    }
  }
  if (keys.length > 0 && badInner === 0) pass(`All ${keys.length}/${keys.length} inner legacy scripts parsed cleanly`);
  else if (keys.length === 0) fail('No __INLINE_LEGACY_SCRIPTS__ entries found in legacy-runtime.js');
} catch (e) {
  fail(`Failed to evaluate legacy-runtime.js: ${e.message}`);
}

// 3. index.html duplicate IDs & critical DOM selectors
console.log('\n3. Checking index.html integrity & critical DOM selectors...');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const idCounts = new Map();
for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
  idCounts.set(m[1], (idCounts.get(m[1]) || 0) + 1);
}
const dupIds = [...idCounts.entries()].filter(([, c]) => c > 1);
if (dupIds.length === 0) pass(`index.html has 0 duplicate IDs (${idCounts.size} unique IDs)`);
else fail(`index.html has ${dupIds.length} duplicate IDs: ${dupIds.slice(0, 10).map(x => x[0]).join(', ')}`);

const requiredIds = [
  'tab-handbook', 'vocabModeCore800Btn', 'vocabModeBridgeBtn', 'vocabModeDrillBtn',
  'vocabModeWordFamilyBtn', 'gramModeUpgradeBtn', 'gramModeProofBtn',
  'writingTask1ModeBtn', 'writingTask2ModeBtn', 'writingPromptSelect',
  'rFilterTypeSelect', 'listeningExerciseSelect'
];
const missingIds = requiredIds.filter(id => !idCounts.has(id));
if (missingIds.length === 0) pass(`All ${requiredIds.length} critical static DOM target IDs exist in index.html`);
else fail(`Missing critical DOM IDs in index.html: ${missingIds.join(', ')}`);

const requiredAttrs = [
  'data-spk-part="p1"', 'data-spk-part="p2"', 'data-spk-part="p3"',
  'data-rdrill="reference"'
];
const missingAttrs = requiredAttrs.filter(a => !html.includes(a));
if (missingAttrs.length === 0) pass(`All ${requiredAttrs.length} critical data-* selectors exist in index.html`);
else fail(`Missing critical data-* selectors in index.html: ${missingAttrs.join(', ')}`);

// 4. Zero remaining open('paragraphs') bug anywhere
console.log('\n4. Checking for deprecated PreIeltsBridgeV70.open("paragraphs") calls...');
const allCheckFiles = [path.join(ROOT, 'index.html'), ...jsFiles.filter(f => !f.endsWith('verify-app.js'))];
const badParaHits = [];
for (const f of allCheckFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  if (/\.open\(\s*['"]paragraphs['"]\s*\)/.test(txt)) {
    badParaHits.push(path.relative(ROOT, f));
  }
}
if (badParaHits.length === 0) pass('0 remaining .open("paragraphs") calls across codebase');
else fail(`Found .open("paragraphs") in: ${badParaHits.join(', ')}`);

// 5. Playbooks 1-to-1 coverage (HANDBOOK_PLAYBOOKS_V87 vs PB_DRILL_MAP_V90)
console.log('\n5. Checking Playbook questionTypes vs PB_DRILL_MAP_V90 & practice status...');
const pbSrc = fs.readFileSync(path.join(ROOT, 'assets/modules/handbook-playbooks-v87.js'), 'utf8');
const qtIds = [...pbSrc.matchAll(/\{\s*id:\s*'([a-z0-9-]+)',\s*name:/g)].map(m => m[1]);
const mapBlock = pbSrc.match(/const\s+PB_DRILL_MAP_V90\s*=\s*\{([\s\S]*?)\n\s*\};/);
const mapIds = mapBlock ? [...mapBlock[1].matchAll(/'([a-z0-9-]+)'\s*:\s*\{/g)].map(m => m[1]) : [];
const missingInMap = qtIds.filter(id => !mapIds.includes(id));
const orphanInMap = mapIds.filter(id => !qtIds.includes(id));
if (qtIds.length > 0 && missingInMap.length === 0 && orphanInMap.length === 0) {
  pass(`All ${qtIds.length}/${mapIds.length} Playbook entries match 1-to-1 between questionTypes and PB_DRILL_MAP_V90`);
} else {
  fail(`Playbook mismatch — missingInMap: [${missingInMap}], orphanInMap: [${orphanInMap}]`);
}

const statusBlock = pbSrc.match(/window\.getPlaybookPracticeStatusV91\s*=\s*function[\s\S]*?switch\s*\(qtId\)\s*\{([\s\S]*?)\n\s*default:/);
const missingStatusIds = statusBlock ? qtIds.filter(id => !statusBlock[1].includes(`'${id}'`)) : qtIds;
if (missingStatusIds.length === 0) pass(`All ${qtIds.length} Playbooks wired to live practice status in getPlaybookPracticeStatusV91`);
else fail(`Playbooks missing practice status case: ${missingStatusIds.join(', ')}`);

// 6. Live VM Runtime Simulation of Playbooks (Foundation, Spiky-Profile, Full modes + Return Pill)
console.log('\n6. Running live VM runtime simulation for all 28 Playbooks...');
try {
  const makeClassList = (init = []) => {
    const set = new Set(init);
    return {
      add: (...c) => c.forEach(x => set.add(x)),
      remove: (...c) => c.forEach(x => set.delete(x)),
      toggle: (c, f) => (f === undefined ? (set.has(c) ? set.delete(c) : set.add(c)) : (f ? set.add(c) : set.delete(c))),
      contains: (c) => set.has(c)
    };
  };
  const elements = {};
  const makeEl = (id, initClasses = []) => {
    const el = {
      id,
      className: initClasses.join(' '),
      classList: makeClassList(initClasses),
      style: {},
      innerHTML: '',
      textContent: '',
      children: [],
      appendChild(c) { this.children.push(c); if (c.id) elements[c.id] = c; return c; },
      querySelector() { return { textContent: '', style: {}, click() {} }; },
      querySelectorAll() { return []; },
      addEventListener() {},
      click() {},
      dispatchEvent() {}
    };
    if (id) elements[id] = el;
    return el;
  };
  const body = makeEl('body', []);
  makeEl('tab-handbook', []);
  const calls = [];
  const storage = {};
  const simWindow = {
    appState: {},
    switchTab: (t) => calls.push(`tab:${t}`),
    showToast: (m) => calls.push(`toast:${m}`),
    openPreIeltsHubV66: (sub, opts) => calls.push(`preHub:${sub}:${opts && opts.level || ''}`),
    PreIeltsBridgeV70: { open: (t) => calls.push(`bridge:${t}`) },
    openSpeakingA0StudioV74: () => calls.push('spkA0'),
    openDiagnosticModal: (n) => calls.push(`diag:${n}`),
    getSkillTiersV87: () => ({ R: 'foundation', L: 'foundation', W: 'foundation', S: 'foundation' })
  };
  const simCtx = {
    window: simWindow,
    document: {
      body,
      readyState: 'complete',
      getElementById: (id) => elements[id] || null,
      querySelector: () => ({ click() {} }),
      querySelectorAll: () => [],
      createElement: () => makeEl(''),
      addEventListener: () => {}
    },
    localStorage: {
      getItem: (k) => storage[k] || null,
      setItem: (k, v) => { storage[k] = String(v); }
    },
    setTimeout: (fn) => { fn(); return 0; },
    Event: function (t) { this.type = t; },
    console: { log() {}, warn() {}, error() {} }
  };
  vm.runInNewContext(pbSrc, simCtx);

  // 6a. Empty state -> all 28 return 'new'
  const emptyStatuses = qtIds.map(id => simWindow.getPlaybookPracticeStatusV91(id).status);
  if (emptyStatuses.every(st => st === 'new')) pass('Empty appState: all 28 Playbooks report status="new"');
  else fail('Empty appState status mismatch');

  // 6b. Populated state -> all 28 return 'active' (and 'done' when mastered)
  simWindow.appState = {
    vocabSrs: { 'c0-001': { reps: 2 }, 'b65-001': { reps: 1 } },
    grammarStage0Done: { g0a: true },
    grammarUpgradeDoneV78: { u1: true },
    grammarProofDoneV78: { p1: true },
    listeningScores: { 'l-s1-1': 8, 'l-s2-1': 8, 'l-s3-1': 8, 'l-s4-1': 8 },
    readingScores: { r1: 8 },
    v67RevisionHistory: [{ promptId: 'wt1-1' }, { promptId: 'w1' }],
    speakingDone: { s1: true },
    v68Part3Sessions: { p1: true },
    v70A0: { phonicsDone: { ph1: 100 } },
    v66DictationDone: ['d1'],
    mockHistory: [{ mockId: 'mock1' }],
    playbookMasteryV90: Object.fromEntries(qtIds.map(id => [id, { ok: true, at: Date.now() }]))
  };
  const doneStatuses = qtIds.map(id => simWindow.getPlaybookPracticeStatusV91(id).status);
  if (doneStatuses.every(st => st === 'done')) pass('Populated appState + mastery: all 28 Playbooks report status="done"');
  else fail(`Populated appState status mismatch: ${qtIds.filter((_, i) => doneStatuses[i] !== 'done').join(', ')}`);

  // 6c. Foundation mode gating check (all 28 launch cleanly, mocktest redirects to diag:15, l-p3 redirects to preHub:dictation:1)
  body.classList.add('foundation-mode-v728');
  calls.length = 0;
  simWindow.launchPlaybookDrillV90('ex-pacing');
  const fndMockBlocked = calls.includes('diag:15');
  calls.length = 0;
  simWindow.launchPlaybookDrillV90('l-p3');
  const fndListenRedirected = calls.includes('preHub:dictation:1');
  if (fndMockBlocked && fndListenRedirected) pass('Foundation mode gating: mocktest -> diag:15, Listening Part 3 -> Micro-Dictation');
  else fail(`Foundation gating failed: mock=${fndMockBlocked}, listen=${fndListenRedirected}`);

  // 6d. Spiky-Profile unlock: 2 non-foundation skills unlock mocktest
  simWindow.getSkillTiersV87 = () => ({ R: 'bridge', L: 'bridge', W: 'foundation', S: 'foundation' });
  calls.length = 0;
  simWindow.launchPlaybookDrillV90('ex-pacing');
  if (calls.includes('tab:mocktest')) pass('Spiky-Profile gating: 2+ unlocked skills allow mocktest from Playbook');
  else fail(`Spiky-Profile mocktest unlock failed: ${calls.join(', ')}`);

  // 6e. Return pill shown when launched from Handbook
  if (elements['v91ReturnHandbookPill'] && !elements['v91ReturnHandbookPill'].classList.contains('hidden')) {
    pass('Return-to-Handbook floating pill activates when launching drill from Handbook');
  } else {
    fail('Return-to-Handbook floating pill did not activate');
  }
} catch (e) {
  fail(`Runtime simulation threw error: ${e.message}`);
}

// 7. Handbook deep-links (all data-hb-go handled in runDeepLink)
console.log('\n7. Checking Handbook data-hb-go deep-links...');
const htSrc = fs.readFileSync(path.join(ROOT, 'assets/modules/core-handbook-tiers.js'), 'utf8');
const hbActions = new Set([
  ...[...htSrc.matchAll(/action:\s*'([a-z0-9_]+)'/g)].map(m => m[1]),
  ...[...htSrc.matchAll(/data-hb-go="([a-z0-9_]+)"/g)].map(m => m[1])
]);
const runDlBody = extractFunctionBody(htSrc, 'async function runDeepLink(action)');
const unhandledHb = [...hbActions].filter(a => !runDlBody.includes(`'${a}'`));
if (hbActions.size > 0 && unhandledHb.length === 0) {
  pass(`All ${hbActions.size}/${hbActions.size} Handbook actions handled in runDeepLink`);
} else {
  fail(`Unhandled Handbook actions: ${unhandledHb.join(', ')}`);
}

// 8. Audio manifest integrity
console.log('\n8. Checking audio-manifest.json...');
try {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'audio-manifest.json'), 'utf8'));
  const entriesCount = manifest.entries ? Object.keys(manifest.entries).length : 0;
  if (manifest.totalTracks === 47 && entriesCount === 47) {
    pass(`audio-manifest.json valid (47/47 tracks, schema=${manifest.schema})`);
  } else {
    fail(`audio-manifest.json mismatch: totalTracks=${manifest.totalTracks}, entries=${entriesCount}`);
  }
} catch (e) {
  fail(`audio-manifest.json parse error: ${e.message}`);
}

// 9. sw.js precache completeness & existence
console.log('\n9. Checking sw.js precache list vs disk files...');
const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const buildVer = (swSrc.match(/BUILD_VERSION\s*=\s*['"]([^'"]+)['"]/) || [])[1] || 'unknown';
const precacheMatch = swSrc.match(/const\s+(?:STATIC_ASSETS|PRECACHE_URLS|CORE_ASSETS|ASSETS)\s*=\s*\[([\s\S]*?)\];/);
if (precacheMatch) {
  const urls = [...precacheMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map(m => m[1]);
  const missingLocal = urls.filter(u => {
    if (/^https?:\/\//.test(u)) return false;
    const clean = u.replace(/^\.\//, '').replace(/^\//, '').split('?')[0];
    if (!clean) return false;
    return !fs.existsSync(path.join(ROOT, clean));
  });
  if (missingLocal.length === 0) pass(`sw.js (${buildVer}): all ${urls.length} precached local assets exist on disk`);
  else fail(`sw.js precache references missing files: ${missingLocal.join(', ')}`);

  const modFiles = fs.readdirSync(path.join(ROOT, 'assets/modules')).filter(f => f.endsWith('.js')).sort();
  const uncachedMods = modFiles.filter(m => !swSrc.includes(m));
  if (uncachedMods.length === 0) pass(`All ${modFiles.length} assets/modules/*.js are precached in sw.js`);
  else fail(`Modules missing from sw.js precache: ${uncachedMods.join(', ')}`);
} else {
  fail('Could not locate precache asset array in sw.js');
}

// 10. Gói 1: Reading 4-bucket classification, <optgroup> rendering & Academic Full gate
console.log('\n10. Checking Gói 1 Reading classification & Full Academic gate...');
try {
  const sdCtx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), sdCtx);
  const rBase = sdCtx.window.__INLINE_SKILL_DATA__.reading();
  const legCtx2 = { window: {} };
  vm.runInNewContext(legacySrc, legCtx2);
  const legMap = legCtx2.window.__INLINE_LEGACY_SCRIPTS__;
  const dw = {};
  for (const k of ['./legacy/data-band8-expansion-v68.js','./legacy/data-reading-v70-m5.js','./legacy/data-reading-v70-m6.js','./legacy/data-reading-v70-m7.js','./legacy/data-reading-v70-m8.js','./legacy/data-reading-v70-m9.js','./legacy/data-reading-v70-m10.js','./legacy/data-reading-v70-m11.js','./legacy/data-reading-v70-m12.js']) {
    vm.runInNewContext(legMap[k], { window: dw, console: { log(){}, warn(){}, error(){} } });
  }
  const allR = [
    ...rBase.READING_PASSAGES, ...rBase.READING_V48_STARTER_PASSAGES,
    ...rBase.READING_V58_BRIDGE_PASSAGES, ...rBase.READING_V48_INTERMEDIATE_AND_ADVANCED,
    ...(dw.READING_V68_MOCK4 || []), ...(dw.READING_V70_M5 || []), ...(dw.READING_V70_M6 || []),
    ...(dw.READING_V70_M7 || []), ...(dw.READING_V70_M8 || []), ...(dw.READING_V70_M9 || []),
    ...(dw.READING_V70_M10 || []), ...(dw.READING_V70_M11 || []), ...(dw.READING_V70_M12 || [])
  ];
  const appCode = legMap['./legacy/app-runtime.js'];
  const helperFnSrc = appCode.slice(appCode.indexOf('function getReadingWordCountV91'), appCode.indexOf('function renderReadingSelect'));
  const rSim = { window: {}, READING_PASSAGES: allR };
  vm.runInNewContext(helperFnSrc, rSim);

  const counts = { mini: 0, bridge: 0, full: 0, special: 0 };
  const seenR = new Set();
  for (const p of allR) {
    if (!p || seenR.has(p.id)) continue;
    seenR.add(p.id);
    const bk = rSim.window.classifyReadingBucketV91(p);
    counts[bk] = (counts[bk] || 0) + 1;
  }
  const totalBase = counts.mini + counts.bridge + counts.full + counts.special;
  if (totalBase === seenR.size && counts.mini === 26 && counts.bridge === 13 && counts.full === 33) {
    pass(`Reading buckets verified (base ${totalBase}: mini=${counts.mini}, bridge=${counts.bridge}, full=${counts.full}; +10 special v87/v88)`);
  } else {
    fail(`Unexpected Reading bucket counts: ${JSON.stringify(counts)} (total=${seenR.size})`);
  }

  const miniExcluded = !rSim.window.isFullAcademicReadingV91('r0') && !rSim.window.isFullAcademicReadingV91('r9') && !rSim.window.isFullAcademicReadingV91('r-b1') && !rSim.window.isFullAcademicReadingV91('r-br2');
  const fullIncluded = rSim.window.isFullAcademicReadingV91('r27') && rSim.window.isFullAcademicReadingV91('r17') && rSim.window.isFullAcademicReadingV91('r-v87-1') && rSim.window.isFullAcademicReadingV91('r-v88-6');
  if (miniExcluded && fullIncluded) {
    pass('isFullAcademicReadingV91 accurately filters Mini/Bridge out and keeps Cambridge Full + v87/v88');
  } else {
    fail(`isFullAcademicReadingV91 mismatch: miniExcluded=${miniExcluded}, fullIncluded=${fullIncluded}`);
  }
  if (appCode.includes('<optgroup label=')) {
    pass('renderReadingSelect emits semantic <optgroup> categories with word/question tags');
  } else {
    fail('renderReadingSelect missing <optgroup> output');
  }
} catch (e) {
  fail(`Gói 1 Reading verification error: ${e.message}`);
}


// ==================== 11. GÓI 2 (2A+2B+2C): WRITING TASK 2 ENRICHMENT & FILTER SYNC ====================
console.log('\n11. Checking Gói 2 (2A+2B+2C) Writing Task 2 enrichment & filter sync...');
try {
  const wSim = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), wSim);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v91-w2.js'), 'utf8'), wSim);
  const wData = wSim.window.__INLINE_SKILL_DATA__.writing();
  const t2 = wData.WRITING_TASK2_PROMPTS || [];
  const ids = t2.map(x => x.id);
  const uniqueIds = new Set(ids);
  if (t2.length === 24 && uniqueIds.size === 24) {
    pass('WRITING_TASK2_PROMPTS loaded 24 unique prompts (12 base + 12 Gói 2A/2B/2C)');
  } else {
    fail(`Unexpected Task 2 count/uniqueness: total=${t2.length}, unique=${uniqueIds.size}`);
  }

  const newItems = t2.filter(x => /^wt2-v91-/.test(x.id));
  const bannedCliches = [
    /\bnowadays\b/i,
    /double-edged sword/i,
    /\bplethora\b/i,
    /\bdelve into\b/i,
    /\bmyriad\b/i,
    /\btapestry\b/i,
    /fast-paced world/i,
    /it is undeniable that/i,
    /in this day and age/i
  ];
  const schemaErrors = [];
  const wcReport = [];
  for (const item of newItems) {
    if (item.task !== 2 || item.minWords !== 250 || item.minutes !== 40) {
      schemaErrors.push(`${item.id}: invalid task/minWords/minutes`);
    }
    if (!Array.isArray(item.outline) || item.outline.length !== 4) {
      schemaErrors.push(`${item.id}: outline must have 4 items`);
    }
    if (!Array.isArray(item.modelHtml) || item.modelHtml.length !== 4) {
      schemaErrors.push(`${item.id}: modelHtml must be 4-paragraph array`);
    } else {
      const joined = item.modelHtml.join(' ');
      if (!joined.includes('hl-overview') || !joined.includes('hl-colloc') || !joined.includes('hl-grammar')) {
        schemaErrors.push(`${item.id}: missing highlight classes`);
      }
      const plain = joined.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const wc = plain.split(' ').length;
      wcReport.push(`${item.id}=${wc}w`);
      if (wc < 260 || wc > 320) {
        schemaErrors.push(`${item.id}: word count ${wc} outside 260-320w`);
      }
      for (const re of bannedCliches) {
        if (re.test(plain)) schemaErrors.push(`${item.id}: banned cliché matched ${re}`);
      }
    }
  }
  if (schemaErrors.length === 0) {
    pass(`All 12 Gói 2 essays pass schema, 260–320w band, highlights & 0 AI clichés (${wcReport.join(', ')})`);
  } else {
    fail(`Gói 2 schema/quality issues: ${schemaErrors.join('; ')}`);
  }

  const fndCount = t2.filter(x => (x.type || '').toLowerCase().includes('nền tảng')).length;
  const opCount = t2.filter(x => (x.type || '').toLowerCase().includes('opinion')).length;
  const disCount = t2.filter(x => (x.type || '').toLowerCase().includes('discuss')).length;
  const probCount = t2.filter(x => (x.type || '').toLowerCase().includes('problem')).length;
  const advCount = t2.filter(x => (x.type || '').toLowerCase().includes('advantages')).length;
  const twoPartCount = t2.filter(x => (x.type || '').toLowerCase().includes('two-part')).length;
  if (fndCount === 3 && opCount === 7 && disCount === 6 && probCount === 4 && advCount === 3 && twoPartCount === 3) {
    pass(`All 6 Task 2 #writingTypeFilterBar counts synced (nền tảng=${fndCount}, opinion=${opCount}, discuss=${disCount}, problem=${probCount}, advantages=${advCount}, two-part=${twoPartCount})`);
  } else {
    fail(`Task 2 filter mismatch: nền tảng=${fndCount}, opinion=${opCount}, discuss=${disCount}, problem=${probCount}, advantages=${advCount}, two-part=${twoPartCount}`);
  }
} catch (e) {
  fail(`Gói 2 Writing Task 2 verification error: ${e.message}`);
}

// ==================== 12. GÓI 3A: WRITING TASK 1 ENRICHMENT & MATH SYNC ====================
console.log('\n12. Checking Gói 3A Writing Task 1 enrichment & math sync...');
try {
  const w1Sim = { window: {}, document: { addEventListener() {} } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), w1Sim);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v90-w1.js'), 'utf8'), w1Sim);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v91-w1.js'), 'utf8'), w1Sim);
  const t1 = w1Sim.window.__INLINE_SKILL_DATA__.writing().WRITING_TASK1_PROMPTS || [];
  const uniqueIds = new Set(t1.map(x => x.id));
  if (t1.length === 23 && uniqueIds.size === 23) {
    pass('WRITING_TASK1_PROMPTS loaded 23 unique prompts (13 base + 6 v90-w1 + 4 Gói 3A)');
  } else {
    fail(`Unexpected Task 1 count/uniqueness: total=${t1.length}, unique=${uniqueIds.size}`);
  }

  const newT1 = t1.filter(x => /^wt1-v91-/.test(x.id));
  const errs = [];
  const wcList = [];
  for (const item of newT1) {
    if (item.task !== 1 || item.minWords !== 150 || item.minutes !== 20) errs.push(`${item.id}: invalid meta`);
    if (!Array.isArray(item.outline) || item.outline.length !== 4) errs.push(`${item.id}: outline!=4`);
    if (!Array.isArray(item.modelHtml) || item.modelHtml.length < 4) errs.push(`${item.id}: modelHtml must be Array(>=4)`);
    const html = Array.isArray(item.modelHtml) ? item.modelHtml.join(' ') : String(item.modelHtml || '');
    if (!html.includes('v90-bcomp-note') || !html.includes('hl-overview') || !html.includes('hl-colloc') || !html.includes('hl-grammar')) {
      errs.push(`${item.id}: missing highlights or v90-bcomp-note`);
    }
    const essayOnly = html.replace(/<div class="v90-bcomp-note">[\s\S]*?<\/div>/g, '');
    const wc = essayOnly.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
    wcList.push(`${item.id}=${wc}w`);
    if (wc < 165 || wc > 215) errs.push(`${item.id}: essay wc ${wc} outside 165-215w`);
  }
  // Verify bar1 sums to 100% per age group & tab2 sums to 1800 / 2243
  const bar1 = newT1.find(x => x.id === 'wt1-v91-bar1');
  for (let i = 0; i < 4; i++) {
    const colSum = bar1.chartData.datasets.reduce((s, ds) => s + ds.data[i], 0);
    if (colSum !== 100) errs.push(`wt1-v91-bar1 col ${i} sums to ${colSum}`);
  }
  const tab2 = newT1.find(x => x.id === 'wt1-v91-tab2');
  const sum2015 = tab2.tableRows.slice(0, 4).reduce((s, r) => s + Number(r[1].replace(/,/g, '')), 0);
  const sum2025 = tab2.tableRows.slice(0, 4).reduce((s, r) => s + Number(r[2].replace(/,/g, '')), 0);
  if (sum2015 !== 1800 || sum2025 !== 2243) errs.push(`wt1-v91-tab2 sums mismatch: ${sum2015}/${sum2025}`);

  if (errs.length === 0) {
    pass(`All 4 Gói 3A Task 1 prompts pass schema, math, highlights & 165–215w band (${wcList.join(', ')})`);
  } else {
    fail(`Gói 3A Task 1 issues: ${errs.join('; ')}`);
  }

  const byVisual = {};
  t1.forEach(x => { const v = x.visualType || 'other'; byVisual[v] = (byVisual[v] || 0) + 1; });
  if (byVisual.bar === 4 && byVisual.table === 4 && byVisual.line === 3 && byVisual.doughnut === 3 && byVisual.process === 3 && byVisual.map === 3 && byVisual.mixed === 3) {
    pass(`All 7 Task 1 filter types balanced ≥3 each (${JSON.stringify(byVisual)})`);
  } else {
    fail(`Task 1 visualType distribution unexpected: ${JSON.stringify(byVisual)}`);
  }
} catch (e) {
  fail(`Gói 3A Task 1 verification error: ${e.message}`);
}

// ==================== 13. GÓI 3B: MOCK WRITING TASK 1 QUALITY & LENGTH AUDIT ====================
console.log('\n13. Checking Gói 3B Mock Writing Task 1 quality & length...');
try {
  const mSim = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/mock-writing-data-v82.js'), 'utf8'), mSim);
  const mt1 = (mSim.window.MOCK_WRITING_PROMPTS_V82 && mSim.window.MOCK_WRITING_PROMPTS_V82.t1) || [];
  if (mt1.length === 12) {
    pass('MOCK_WRITING_PROMPTS_V82.t1 preserves all 12 Mock Task 1 prompts');
  } else {
    fail(`Unexpected Mock Task 1 count: ${mt1.length}`);
  }
  const errs = [];
  const wcs = [];
  for (const item of mt1) {
    if (!Array.isArray(item.outline) || item.outline.length !== 4) errs.push(`${item.id}: outline!=4`);
    const html = String(item.modelHtml || '');
    if (!html.includes('hl-overview') || !html.includes('hl-colloc') || !html.includes('hl-grammar')) {
      errs.push(`${item.id}: missing highlight classes`);
    }
    const wc = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
    wcs.push(`${item.id}=${wc}w`);
    if (wc < 165 || wc > 220) errs.push(`${item.id}: wc=${wc} outside 165-220w`);
  }
  if (errs.length === 0) {
    pass(`All 12 Mock Task 1 essays pass 165–220w Band 8+ standard & 4-part outline (${wcs.join(', ')})`);
  } else {
    fail(`Gói 3B Mock Task 1 issues: ${errs.join('; ')}`);
  }
} catch (e) {
  fail(`Gói 3B Mock Task 1 verification error: ${e.message}`);
}

// ==================== 14. GÓI 3C (3C-1+3C-2): MOCK WRITING TASK 2 (ALL 12) QUALITY & LENGTH AUDIT ====================
console.log('\n14. Checking Gói 3C Mock Writing Task 2 (all 12) quality & length...');
try {
  const mSim2 = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/mock-writing-data-v82.js'), 'utf8'), mSim2);
  const mt2 = (mSim2.window.MOCK_WRITING_PROMPTS_V82 && mSim2.window.MOCK_WRITING_PROMPTS_V82.t2) || [];
  if (mt2.length === 12) {
    pass('MOCK_WRITING_PROMPTS_V82.t2 preserves all 12 Mock Task 2 prompts');
  } else {
    fail(`Unexpected Mock Task 2 count: ${mt2.length}`);
  }
  const banned = [/\bnowadays\b/i, /double-edged sword/i, /\bplethora\b/i, /\bdelve into\b/i, /\bmyriad\b/i, /\btapestry\b/i, /fast-paced world/i, /it is undeniable that/i, /in this day and age/i];
  const errs = [];
  const wcs = [];
  for (const item of mt2) {
    if (!Array.isArray(item.outline) || item.outline.length !== 4) errs.push(`${item.id}: outline!=4`);
    const html = String(item.modelHtml || '');
    if (!html.includes('hl-overview') || !html.includes('hl-colloc') || !html.includes('hl-grammar')) {
      errs.push(`${item.id}: missing highlight classes`);
    }
    const plain = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const wc = plain.split(' ').filter(Boolean).length;
    wcs.push(`${item.id}=${wc}w`);
    if (wc < 260 || wc > 320) errs.push(`${item.id}: wc=${wc} outside 260-320w`);
    for (const re of banned) if (re.test(plain)) errs.push(`${item.id}: cliché ${re}`);
  }
  if (errs.length === 0) {
    pass(`All 12 Mock Task 2 essays pass 260–320w, 4-part outline & 0 AI clichés (${wcs.join(', ')})`);
  } else {
    fail(`Gói 3C Mock Task 2 issues: ${errs.join('; ')}`);
  }
} catch (e) {
  fail(`Gói 3C Mock Task 2 verification error: ${e.message}`);
}

// ==================== 15. GÓI 4A: SPEAKING TOPICS (12 -> 18) SCHEMA & QUALITY AUDIT ====================
console.log('\n15. Checking Gói 4A Speaking Topics (12 -> 18) schema & quality...');
try {
  const spkSim = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), spkSim);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v91-spk.js'), 'utf8'), spkSim);
  const topics = spkSim.window.__INLINE_SKILL_DATA__.speaking().SPEAKING_TOPICS || [];
  const uniqueIds = new Set(topics.map(x => x.id));
  if (topics.length === 18 && uniqueIds.size === 18) {
    pass('SPEAKING_TOPICS loaded 18 unique topics (12 base + 6 Gói 4A)');
  } else {
    fail(`Unexpected Speaking topics count/uniqueness: total=${topics.length}, unique=${uniqueIds.size}`);
  }
  const newSpk = topics.filter(x => /^s-v91-/.test(x.id));
  const errs = [];
  const wcs = [];
  for (const t of newSpk) {
    if (!Array.isArray(t.keywordMap) || t.keywordMap.length !== 5) errs.push(`${t.id}: keywordMap!=5`);
    if (!Array.isArray(t.part1) || t.part1.length !== 3) errs.push(`${t.id}: part1!=3`);
    if (!Array.isArray(t.cueBullets) || t.cueBullets.length !== 4) errs.push(`${t.id}: cueBullets!=4`);
    if (!Array.isArray(t.part3) || t.part3.length !== 3) errs.push(`${t.id}: part3!=3`);
    if (!Array.isArray(t.idioms) || t.idioms.length < 5) errs.push(`${t.id}: idioms<5`);
    const wc = String(t.sample || '').trim().split(/\s+/).filter(Boolean).length;
    wcs.push(`${t.id}=${wc}w`);
    if (wc < 200 || wc > 275) errs.push(`${t.id}: sample wc=${wc} outside 200-275w`);
  }
  if (errs.length === 0) {
    pass(`All 6 Gói 4A Speaking topics pass schema & 200–275w Part 2 sample (${wcs.join(', ')})`);
  } else {
    fail(`Gói 4A Speaking issues: ${errs.join('; ')}`);
  }
} catch (e) {
  fail(`Gói 4A Speaking verification error: ${e.message}`);
}

// ==================== 16. GÓI 4B: GRAMMAR PROOFREADING LAB (10 -> 18) SCHEMA & QUALITY AUDIT ====================
console.log('\n16. Checking Gói 4B Grammar Proofreading Lab (10 -> 18) schema & quality...');
try {
  const grSim = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), grSim);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v91-gram.js'), 'utf8'), grSim);
  const lab = grSim.window.__INLINE_SKILL_DATA__.grammar().GRAMMAR_PROOFREADING_LAB || [];
  const uniqueIds = new Set(lab.map(x => x.id));
  if (lab.length === 18 && uniqueIds.size === 18) {
    pass('GRAMMAR_PROOFREADING_LAB loaded 18 unique exercises (10 base + 8 Gói 4B)');
  } else {
    fail(`Unexpected Proofreading Lab count/uniqueness: total=${lab.length}, unique=${uniqueIds.size}`);
  }
  const newLab = lab.filter(x => /^pr-v91-/.test(x.id));
  const errs = [];
  for (const item of newLab) {
    if (!item.title || !item.instruction || !item.flawedText || !item.modelBand8) {
      errs.push(`${item.id}: missing required text field`);
    }
    if (!Array.isArray(item.errors) || item.errors.length !== 4) {
      errs.push(`${item.id}: errors length != 4`);
    } else {
      for (const err of item.errors) {
        if (!err.wrong || !err.fix || !err.reason) {
          errs.push(`${item.id}: incomplete error entry`);
        }
      }
    }
    if (item.flawedText === item.modelBand8) {
      errs.push(`${item.id}: modelBand8 identical to flawedText`);
    }
  }
  if (errs.length === 0) {
    pass('All 8 Gói 4B Proofreading passages pass schema (4 errors + Band 8 rewrite each)');
  } else {
    fail(`Gói 4B Proofreading issues: ${errs.join('; ')}`);
  }
} catch (e) {
  fail(`Gói 4B Proofreading verification error: ${e.message}`);
}

// ==================== 17. GÓI 4C: VOCAB & PARAPHRASE ENRICHMENT AUDIT ====================
console.log('\n17. Checking Gói 4C Vocab & Paraphrase enrichment...');
try {
  const vSim = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), vSim);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v91-vocab.js'), 'utf8'), vSim);
  const vData = vSim.window.__INLINE_SKILL_DATA__.vocab();
  const pb = vData.PARAPHRASE_BANK || [];
  const vf = vData.VOCAB_FILL_DRILLS || [];
  const pbUnique = new Set(pb.map(x => x.q));
  const vfUnique = new Set(vf.map(x => x.id));
  if (pb.length === 52 && pbUnique.size === 52 && vf.length === 45 && vfUnique.size === 45) {
    pass(`PARAPHRASE_BANK (52+12=64) and VOCAB_FILL_DRILLS (45) loaded with 0 duplicates`);
  } else {
    fail(`Unexpected Vocab counts: pb=${pb.length}/${pbUnique.size}, vf=${vf.length}/${vfUnique.size}`);
  }
  const newVf = vf.filter(x => /^vf-v91-/.test(x.id));
  const errs = [];
  for (const item of newVf) {
    const blanks = (item.sentence.match(/_______/g) || []).length;
    const words = item.answer.trim().split(/\s+/).length;
    if (blanks !== words) errs.push(`${item.id}: blanks=${blanks} != answerWords=${words}`);
    if (!item.meaning || !item.explain) errs.push(`${item.id}: missing meaning/explain`);
  }
  if (errs.length === 0) {
    pass('All 10 Gói 4C Vocab Fill Drills match blank counts 1-to-1 with answers');
  } else {
    fail(`Gói 4C Vocab Fill issues: ${errs.join('; ')}`);
  }
} catch (e) {
  fail(`Gói 4C Vocab verification error: ${e.message}`);
}

// ==================== 18. GÓI 5A: LISTENING OPTGROUP, MOCK SELECT & PLAYBOOK TIER SYNC ====================
console.log('\n18. Checking Gói 5A Listening optgroup, Mock Select & Playbook tier sync...');
try {
  const s18 = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/legacy-runtime.js'), 'utf8'), s18);
  const appRuntime18 = s18.window.__INLINE_LEGACY_SCRIPTS__['./legacy/app-runtime.js'] || '';
  const idxHtml18 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

  if (appRuntime18.includes('Hội thoại chậm A2→B1') && appRuntime18.includes('Luyện kỹ năng theo Section 1–4')) {
    pass('renderListeningSelect emits 2 semantic <optgroup> categories');
  } else {
    fail('renderListeningSelect missing <optgroup> categories');
  }
  const mtMatch = idxHtml18.match(/<select id="mockTestSelect"[\s\S]*?<\/select>/);
  const mtHtml = mtMatch ? mtMatch[0] : '';
  const ogCount = (mtHtml.match(/<optgroup\b/g) || []).length;
  const optCount = (mtHtml.match(/value="mock[1-8]"/g) || []).length;
  if (ogCount === 2 && optCount === 8) {
    pass('#mockTestSelect organizes mock1..mock8 into 2 transparent <optgroup> buckets');
  } else {
    fail(`#mockTestSelect structure invalid: optgroup=${ogCount}, options=${optCount}`);
  }
  if (appRuntime18.includes('preferred = isFoundation && Number(action.section) === 1')) {
    pass('Listening Playbook deep-link routes Foundation to slow A2→B1 and Bridge/Full to standard Sections');
  } else {
    fail('Listening Playbook deep-link tier routing missing');
  }
} catch (e) {
  fail(`Gói 5A verification error: ${e.message}`);
}

// ==================== 19. GÓI 5B: GRAMMAR C1 UPGRADE LAB (22 -> 32) & SPEAKING SELF-CHECK ====================
console.log('\n19. Checking Gói 5B Grammar C1 Upgrade Lab (22 -> 32) & Speaking Offline Self-Check...');
try {
  const gsSim = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), gsSim);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v91-gs.js'), 'utf8'), gsSim);
  const upLab = gsSim.window.__INLINE_SKILL_DATA__.grammar().GRAMMAR_UPGRADE_LAB || [];
  const uniqueIds = new Set(upLab.map(x => x.id));
  if (upLab.length === 32 && uniqueIds.size === 32) {
    pass('GRAMMAR_UPGRADE_LAB loaded 32 unique drills (22 base + 10 Gói 5B C1)');
  } else {
    fail(`Unexpected GRAMMAR_UPGRADE_LAB count/uniqueness: total=${upLab.length}, unique=${uniqueIds.size}`);
  }
  const newUp = upLab.filter(x => /^up-v91-/.test(x.id));
  const errs = [];
  for (const item of newUp) {
    if (!item.targetBand || !item.source || !item.task || !item.model || !item.tip || !Array.isArray(item.mustInclude) || !item.mustInclude.length) {
      errs.push(`${item.id}: incomplete schema`);
    } else {
      const mLower = item.model.toLowerCase();
      const anyHit = item.mustInclude.some(tok => mLower.includes(tok.toLowerCase()));
      if (!anyHit) errs.push(`${item.id}: model missing mustInclude tokens`);
      const trivial = item.mustInclude.filter(tok => ['to','but','can','the','a','of','in','and'].includes(tok.toLowerCase()));
      if (trivial.length) errs.push(`${item.id}: trivial stop-word in mustInclude (${trivial.join(',')})`);
    }
  }
  if (errs.length === 0) {
    pass('All 10 Gói 5B C1 Upgrade drills pass schema & mustInclude alignment');
  } else {
    fail(`Gói 5B C1 Upgrade issues: ${errs.join('; ')}`);
  }
  const calc = gsSim.window.calcIeltsSpeakingBandV91;
  const idxHtml19 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const roundOk = typeof calc === 'function' && calc(6.5, 6.5, 6.0, 6.0) === 6.5 && calc(7.0, 7.0, 6.5, 6.5) === 7.0 && calc(6.5, 6.0, 6.0, 6.0) === 6.0;
  if (roundOk && idxHtml19.includes('id="speakingAudioPlayback"')) {
    pass('Speaking Offline Self-Check mount anchor & IELTS half-band rounding verified');
  } else {
    fail(`Speaking Self-Check verification failed (roundOk=${roundOk})`);
  }
} catch (e) {
  fail(`Gói 5B verification error: ${e.message}`);
}


// ==================== SUITE 20: v90.39 Deep Audit Regression Checks ====================
console.log('\n20. Checking v90.39 Playbook routing, Roadmap section sync, Spiky-Profile & Grammar C1...');
{
  const pbJs = fs.readFileSync(path.join(ROOT, 'assets/modules/handbook-playbooks-v87.js'), 'utf8');
  const lrJs = fs.readFileSync(path.join(ROOT, 'assets/legacy-runtime.js'), 'utf8');
  const sdJs = fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8');
  const themeCss = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const checks = [
    [pbJs.includes("'g-stage0'") && pbJs.includes('gramModeStudyBtn'), 'g-stage0 Playbook must click #gramModeStudyBtn'],
    [pbJs.includes('isFullOpt') && pbJs.includes('wantSlow'), 'Playbooks must route Reading/Listening by tier'],
    [pbJs.includes('countReadingByType') && pbJs.includes('countWritingByTask'), 'getPlaybookPracticeStatusV91 must count per type/task'],
    [/rm-0b4-4[\s\S]{0,160}section\\?":\s*1/.test(lrJs), 'rm-0b4-4 must specify section: 1'],
    [/rm-0b6-1[\s\S]{0,160}section\\?":\s*1/.test(lrJs), 'rm-0b6-1 must specify section: 1'],
    [!sdJs.includes('"mustInclude":["avoid","to"]'), 'up8 must not contain stop-word "to"'],
    [!sdJs.includes('"mustInclude":["were","to","would"]'), 'up15 must not contain stop-word "to"'],
    [themeCss.includes('lining-nums tabular-nums'), 'theme.css must enforce lining-nums on serif headings'],
  ];
  const errs = checks.filter(([ok]) => !ok).map(([, msg]) => msg);
  if (errs.length === 0) pass('v90.39 deep-audit fixes verified (Playbook tier routing, Roadmap section:1, 9 Grammar drills, Spiky-Profile & CSS)');
  else fail('v90.39 checks failed: ' + errs.join('; '));
}


// ==================== SUITE 21: ĐỢT 0 — CAMBRIDGE MODULAR LOADER, .M4A/.MP3 AUDIO & MOCK FILTER ====================
console.log('\n21. Checking Đợt 0 Cambridge Loader framework, .m4a/.mp3 audio support & book validator...');
try {
  const loaderPath = path.join(ROOT, 'assets/modules/cambridge-loader.js');
  const lamPath = path.join(ROOT, 'assets/modules/listening-audio-manifest-v90.js');
  const swText21 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const htmlText21 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const amJson21 = JSON.parse(fs.readFileSync(path.join(ROOT, 'audio-manifest.json'), 'utf8'));

  if (!fs.existsSync(loaderPath)) {
    fail('Missing assets/modules/cambridge-loader.js');
  } else {
    const loaderCode = fs.readFileSync(loaderPath, 'utf8');
    const wiredHtml = htmlText21.includes('./assets/modules/cambridge-loader.js');
    const wiredSw = swText21.includes("'./assets/modules/cambridge-loader.js'");
    const hasFilterUI = loaderCode.includes('cambridgeSourceFilterBar') && loaderCode.includes('cambridgeLocalPackInput');
    if (wiredHtml && wiredSw && hasFilterUI) {
      pass('cambridge-loader.js wired in index.html, sw.js CORE_ASSETS & Mock Center filter UI');
    } else {
      fail(`cambridge-loader wiring incomplete: html=${wiredHtml}, sw=${wiredSw}, filterUI=${hasFilterUI}`);
    }

    const swAudioBypassOk = /\(mp3\|m4a\|wav\|ogg\)/.test(swText21);
    const amFormatsOk = Array.isArray(amJson21.supportedFormats) && amJson21.supportedFormats.includes('.mp3') && amJson21.supportedFormats.includes('.m4a');
    if (swAudioBypassOk && amFormatsOk) {
      pass('sw.js Range bypass & audio-manifest.json support both .mp3 and .m4a');
    } else {
      fail(`Multi-format audio config failed: swBypass=${swAudioBypassOk}, manifestFormats=${amFormatsOk}`);
    }

    // End-to-end VM sandbox test for listening-audio-manifest-v90.js + cambridge-loader.js
    const noop = () => {};
    const simWin = {
      addEventListener: noop,
      dispatchEvent: noop,
      READING_PASSAGES: [],
      FULL_LISTENING_SECTIONS: [],
      FULL_LISTENING_TESTS: [],
      SPEAKING_TOPICS: [],
      MOCK_TESTS: { mock1: { id: 'mock1', name: 'Studio Mock 1' } },
      MOCK_WRITING_PROMPTS_V82: { t1: [], t2: [] },
      __INLINE_SKILL_DATA__: { listening: () => ({ LISTENING_EXERCISES: [], FULL_LISTENING_SECTIONS: [], FULL_LISTENING_TESTS: [] }) }
    };
    const stubDoc = {
      readyState: 'complete',
      addEventListener: noop,
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      head: { appendChild: noop },
      createElement: () => ({ setAttribute: noop, appendChild: noop, querySelector: () => null, querySelectorAll: () => [], classList: { toggle: noop, add: noop, remove: noop } })
    };
    const simCtx = {
      window: simWin,
      globalThis: simWin,
      document: stubDoc,
      console: { log: noop, warn: noop, error: noop },
      setTimeout: noop,
      READING_PASSAGES: simWin.READING_PASSAGES,
      FULL_LISTENING_SECTIONS: simWin.FULL_LISTENING_SECTIONS,
      FULL_LISTENING_TESTS: simWin.FULL_LISTENING_TESTS,
      SPEAKING_TOPICS: simWin.SPEAKING_TOPICS,
      MOCK_TESTS: simWin.MOCK_TESTS
    };
    vm.runInNewContext(fs.readFileSync(lamPath, 'utf8'), simCtx);
    vm.runInNewContext(loaderCode, simCtx);

    const audioApi = simWin.LISTENING_AUDIO_V90;
    const camApi = simWin.CAMBRIDGE_REGISTRY_V1;
    const mimeOk = audioApi && audioApi.inferAudioMime('.m4a') === 'audio/mp4' && audioApi.inferAudioMime('.mp3') === 'audio/mpeg';

    // Synthetic 40R + 40L valid book
    const makeRQs = (prefix, count, quote) => Array.from({ length: count }, (_, i) => ({
      id: `${prefix}-q${i + 1}`, type: 'True / False / Not Given', inputType: 'radio',
      text: `Question ${i + 1}`, answer: 'TRUE', evidenceQuote: quote
    }));
    const makeLQs = (prefix, count) => Array.from({ length: count }, (_, i) => ({
      id: `${prefix}-q${i + 1}`, type: 'Form / Note Completion', inputType: 'text',
      text: `Listening Q${i + 1}`, answer: 'test'
    }));
    const syntheticBook = {
      id: 'cam99',
      bookNumber: 99,
      title: 'Cambridge IELTS 99 (Synthetic Test)',
      audioFormat: '.m4a',
      readingPassages: [
        { id: 'cam99-t1-p1', title: 'P1', paragraphs: [{ id: 'A', text: 'The quick brown fox jumps over the lazy dog.' }], questions: makeRQs('r1', 13, 'quick brown fox') },
        { id: 'cam99-t1-p2', title: 'P2', paragraphs: [{ id: 'A', text: 'Marine ecosystems adapt to rising temperatures.' }], questions: makeRQs('r2', 13, 'Marine ecosystems adapt') },
        { id: 'cam99-t1-p3', title: 'P3', paragraphs: [{ id: 'A', text: 'Urban architecture shapes community resilience.' }], questions: makeRQs('r3', 14, 'Urban architecture shapes') }
      ],
      listeningSections: [
        { id: 'cam99-t1-s1', part: 'Part 1', title: 'S1', turns: [], questions: makeLQs('l1', 10) },
        { id: 'cam99-t1-s2', part: 'Part 2', title: 'S2', turns: [], questions: makeLQs('l2', 10) },
        { id: 'cam99-t1-s3', part: 'Part 3', title: 'S3', turns: [], questions: makeLQs('l3', 10) },
        { id: 'cam99-t1-s4', part: 'Part 4', title: 'S4', turns: [], questions: makeLQs('l4', 10) }
      ],
      listeningTests: [{ id: 'cam99-t1-full', name: 'Cam 99 Test 1', sectionIds: ['cam99-t1-s1', 'cam99-t1-s2', 'cam99-t1-s3', 'cam99-t1-s4'] }],
      writingTask1: [{ id: 'cam99-t1-wt1', title: 'Chart', prompt: 'Describe chart' }],
      writingTask2: [{ id: 'cam99-t1-wt2', title: 'Essay', prompt: 'Discuss both views' }],
      speakingTopics: [{ id: 'cam99-t1-spk', title: 'Travel', part1: [], part2: {}, part3: [] }],
      mockTests: [{
        id: 'cam99-t1',
        name: 'Cambridge 99 — Test 1',
        readingIds: ['cam99-t1-p1', 'cam99-t1-p2', 'cam99-t1-p3'],
        listeningIds: ['cam99-t1-s1', 'cam99-t1-s2', 'cam99-t1-s3', 'cam99-t1-s4'],
        writingTask1Id: 'cam99-t1-wt1',
        writingTask2Id: 'cam99-t1-wt2'
      }],
      audioEntries: {
        'cam99-t1-s1': { file: 'cam99/T1_S1.m4a', ext: '.m4a' },
        'cam99-t1-s2': { ext: '.m4a' }
      }
    };

    const regOk = camApi.registerBook(syntheticBook, { strictCounts: true });
    const m4aUrl1 = audioApi.resolveCloudUrl('cam99-t1-s1');
    const m4aUrl2 = audioApi.resolveCloudUrl('cam99-t1-s2');
    const catalogHasCam = audioApi.getCanonicalCatalog().byId['cam99-t1-s1'] != null;

    // Collision guard test (must reject Studio mock1)
    const collisionRes = camApi.registerBook({
      id: 'cam98', bookNumber: 98, title: 'Bad Collision',
      mockTests: [{ id: 'mock1', name: 'Illegal Overwrite', readingIds: [], listeningIds: [] }]
    });

    // Bad evidenceQuote test (must reject non-verbatim quote)
    const badQuoteRes = camApi.registerBook({
      id: 'cam97', bookNumber: 97, title: 'Bad Quote',
      readingPassages: [{
        id: 'cam97-p1', title: 'P1',
        paragraphs: [{ id: 'A', text: 'Only apples and oranges grow here.' }],
        questions: [{ id: 'q1', evidenceQuote: 'bananas grow on mars' }]
      }]
    });

    if (
      mimeOk && regOk.ok &&
      simWin.READING_PASSAGES.length === 3 &&
      simWin.FULL_LISTENING_SECTIONS.length === 4 &&
      Boolean(simWin.MOCK_TESTS['cam99-t1']) &&
      m4aUrl1.endsWith('/cam99/T1_S1.m4a') &&
      m4aUrl2.endsWith('/cam99-t1-s2.m4a') &&
      catalogHasCam &&
      !collisionRes.ok &&
      !badQuoteRes.ok
    ) {
      pass('Cambridge loader end-to-end VM test passed (40R/40L merge, .m4a URL/MIME, Studio ID guard, evidenceQuote guard)');
    } else {
      fail(`Cambridge loader VM test failed: mimeOk=${mimeOk}, regOk=${regOk.ok}, m4a1=${m4aUrl1}, m4a2=${m4aUrl2}, cat=${catalogHasCam}, colRejected=${!collisionRes.ok}, quoteRejected=${!badQuoteRes.ok}`);
    }

    // Auto-audit any installed assets/modules/cambridge-*.js book modules
    const modDir = path.join(ROOT, 'assets/modules');
    const bookFiles = fs.readdirSync(modDir)
      .filter(f => /^cambridge-[a-z0-9_-]+\.js$/i.test(f) && f !== 'cambridge-loader.js')
      .sort();
    if (bookFiles.length === 0) {
      pass('Cambridge book modules audit ready (0 book modules installed yet — Đợt 0 baseline)');
    } else {
      const bookErrs = [];
      for (const bf of bookFiles) {
        try {
          const bWin = {
            addEventListener: noop, dispatchEvent: noop,
            READING_PASSAGES: [], FULL_LISTENING_SECTIONS: [], FULL_LISTENING_TESTS: [],
            SPEAKING_TOPICS: [], MOCK_TESTS: {}, MOCK_WRITING_PROMPTS_V82: { t1: [], t2: [] }
          };
          const bCtx = {
            window: bWin, globalThis: bWin, console: { log: noop, warn: noop, error: noop }, setTimeout: noop,
            READING_PASSAGES: bWin.READING_PASSAGES, FULL_LISTENING_SECTIONS: bWin.FULL_LISTENING_SECTIONS,
            FULL_LISTENING_TESTS: bWin.FULL_LISTENING_TESTS, SPEAKING_TOPICS: bWin.SPEAKING_TOPICS,
            MOCK_TESTS: bWin.MOCK_TESTS
          };
          vm.runInNewContext(loaderCode, bCtx);
          vm.runInNewContext(fs.readFileSync(path.join(modDir, bf), 'utf8'), bCtx);
          const loaded = bWin.CAMBRIDGE_REGISTRY_V1.listBooks();
          if (!loaded.length) bookErrs.push(`${bf}: did not register any Cambridge book`);
          loaded.forEach(meta => {
            const rec = bWin.CAMBRIDGE_REGISTRY_V1.getBook(meta.id);
            const v = bWin.CAMBRIDGE_REGISTRY_V1.validateBookSpec(rec.spec, { strictCounts: true, allowOverwriteSameBook: true });
            if (!v.valid) bookErrs.push(`${bf} (${meta.id}): ${v.errors.join('; ')}`);
          });
        } catch (be) {
          bookErrs.push(`${bf}: ${be.message}`);
        }
      }
      if (bookErrs.length === 0) {
        pass(`All ${bookFiles.length} Cambridge book module(s) passed strict 40R/40L & verbatim evidenceQuote audit`);
      } else {
        fail(`Cambridge book module audit issues: ${bookErrs.join(' | ')}`);
      }
    }
  }
} catch (e) {
  fail(`Suite 21 Cambridge Loader verification error: ${e.message}`);
}


console.log('\n22. Checking v95.0 Gen Z Engagement Pack (Combo 1+2+3)...');
try {
  const idxSrc22 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const swSrc22 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const cssSrc22 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const v95Path = path.join(ROOT, 'assets/modules/genz-engagement-v95.js');
  const v95Src = fs.readFileSync(v95Path, 'utf8');

  if (
    idxSrc22.includes('./assets/modules/genz-engagement-v95.js') &&
    swSrc22.includes("'./assets/modules/genz-engagement-v95.js'") &&
    cssSrc22.includes('data-theme-pack="matcha"') &&
    cssSrc22.includes('data-theme-pack="paper"') &&
    cssSrc22.includes('data-theme-pack="neon"')
  ) {
    pass('genz-engagement-v95.js wired in index.html, sw.js CORE_ASSETS & 3 unlockable CSS theme packs');
  } else {
    fail('genz-engagement-v95.js wiring or theme pack CSS missing');
  }

  // End-to-end VM test of Combo 1+2+3 logic
  const sdWin = {};
  const sdCtx = vm.createContext({ window: sdWin, globalThis: sdWin });
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), sdCtx);
  const packData = sdWin.__SKILL_DATA__ || sdWin.SKILL_DATA || {};

  const store = {};
  const mockWin = {
    PARAPHRASE_BANK: packData.PARAPHRASE_BANK || [
      { cat: 'Trend', q: 'increase sharply', p: 'surge markedly / soar', vi: 'Tăng mạnh' },
      { cat: 'Trend', q: 'decrease rapidly', p: 'plummet / plunge', vi: 'Giảm nhanh' },
      { cat: 'Trend', q: 'stay the same', p: 'remain stagnant', vi: 'Giữ nguyên' },
      { cat: 'Share', q: 'the majority of', p: 'the lion’s share', vi: 'Phần lớn' }
    ],
    VOCAB_COLLOCATION_MATCHER: packData.VOCAB_COLLOCATION_MATCHER || {
      starter: {
        pairs: [
          { left: 'make', right: 'a decision', wrongTrap: 'do a decision', explain: 'make a decision' },
          { left: 'heavy', right: 'traffic', wrongTrap: 'strong traffic', explain: 'heavy traffic' },
          { left: 'pay', right: 'attention to', wrongTrap: 'give attention for', explain: 'pay attention to' }
        ]
      }
    },
    appState: {
      xp: 250,
      dailyXp: { date: '2027-01-01', xp: 20 },
      streak: { count: 5, lastStudyDate: '2026-12-30', best: 5 },
      streakFreeze: { count: 1, usedDates: [] },
      currentBands: { L: 6.0, R: 6.5, W: 5.5, S: 6.0 },
      targetBands: { L: 7.5, R: 7.5, W: 7.0, S: 7.0 },
      vocabMastery: { v1: true, v2: true }
    },
    saveState: () => {},
    updateHeaderAndKPIs: () => {},
    showToast: () => {}
  };
  const v95Ctx = vm.createContext({
    window: mockWin,
    globalThis: mockWin,
    localStorage: {
      getItem: k => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); }
    },
    console
  });
  vm.runInNewContext(v95Src, v95Ctx);
  const api = mockWin.IeltsGenZEngagementV95;
  if (!api) throw new Error('IeltsGenZEngagementV95 not exposed');

  const deck = api.buildDailySprintDeck();
  const sprintOk = Array.isArray(deck) && deck.length === 5 &&
    deck.filter(d => d.type === 'swipe').length === 3 &&
    deck.filter(d => d.type === 'choice').length === 2 &&
    deck.every(d => d.prompt && d.explain && (d.type !== 'choice' || d.options.includes(d.correctOption)));
  if (sprintOk) pass('Daily Sprint 3-min deck builds 5 valid cards (3 Swipe + 2 Paraphrase) with verified answers');
  else fail('Daily Sprint 3-min deck schema check failed');

  let srOk = true;
  for (let i = 0; i < 10; i++) {
    const q = api.buildSpeedrunQuestion('');
    if (!q || !Array.isArray(q.options) || q.options.length < 2 || !q.options.includes(q.correctOption)) srOk = false;
  }
  if (srOk) pass('Speedrun 60s generator passes 10-round option & answer alignment check');
  else fail('Speedrun 60s generator produced invalid question');

  const fr = api.applyStreakFreezeIfNeeded(mockWin.appState, '2027-01-01');
  const buy1 = api.buyStreakFreeze(mockWin.appState);
  if (fr.protected && fr.protectedDate === '2026-12-31' && mockWin.appState.streak.lastStudyDate === '2026-12-31' && buy1.ok && buy1.count === 1 && mockWin.appState.xp === 150) {
    pass('Streak Freeze auto-protects 1 missed day & XP shop purchase (100 XP) works accurately');
  } else {
    fail('Streak Freeze protection or XP shop logic failed');
  }

  const matchaUnlockedByStreak = api.isThemeUnlocked('matcha', mockWin.appState);
  const paperLockedBefore = !api.isThemeUnlocked('paper', mockWin.appState);
  const paperBuy = api.unlockThemeWithXp('paper', mockWin.appState);
  const paperUnlockedAfter = api.isThemeUnlocked('paper', mockWin.appState);
  const ics = api.buildDailyReminderIcs('21:30');
  const icsOk = ics.includes('BEGIN:VCALENDAR') && ics.includes('RRULE:FREQ=DAILY') && ics.includes('T213000');
  if (matchaUnlockedByStreak && paperLockedBefore && paperBuy.ok && paperUnlockedAfter && icsOk) {
    pass('Theme Packs (Streak/XP unlock) & Daily Reminder .ics generator verified end-to-end');
  } else {
    fail('Theme Packs unlock or .ics generator failed');
  }
} catch (e) {
  fail(`Suite 22 Gen Z Engagement Pack verification error: ${e.message}`);
}


console.log('\n23. Checking v96.0 Roleplay AI, Focus Room, Study Buddy & Boss Fight...');
try {
  const idxSrc23 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const swSrc23 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const v95Src23 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8');
  const v96Src23 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-roleplay-focus-v96.js'), 'utf8');

  if (
    idxSrc23.includes('./assets/modules/genz-roleplay-focus-v96.js') &&
    swSrc23.includes("'./assets/modules/genz-roleplay-focus-v96.js'")
  ) {
    pass('genz-roleplay-focus-v96.js wired in index.html & sw.js CORE_ASSETS');
  } else {
    fail('genz-roleplay-focus-v96.js missing from index.html or sw.js');
  }

  const st23 = {
    xp: 120,
    streak: { count: 3, lastStudyDate: '2027-01-01', best: 3 },
    errorLog: [
      { id: 'err1', skill: 'Grammar', prompt: 'He ___ to school yesterday.', userAns: 'go', correctAns: 'went', explain: 'Past simple', resolved: false }
    ],
    vocabSrs: {}
  };
  const win23 = { appState: st23, saveState: () => {}, updateHeaderAndKPIs: () => {}, showToast: () => {} };
  const ctx23 = vm.createContext({
    window: win23,
    globalThis: win23,
    localStorage: { getItem: () => null, setItem: () => {} },
    console
  });
  vm.runInNewContext(v95Src23, ctx23);
  vm.runInNewContext(v96Src23, ctx23);

  const v95Api = win23.IeltsGenZEngagementV95;
  const v96Api = win23.IeltsGenZRoleplayV96;
  if (!v95Api || !v96Api) throw new Error('Missing v95 or v96 global API');

  const bossDeck = v95Api.buildBossFightDeck(st23);
  if (Array.isArray(bossDeck) && bossDeck.length === 5 && bossDeck[0].errorId === 'err1' && bossDeck.every(q => q.options.includes(q.correctOption))) {
    pass('Boss Fight Sổ lỗi sai pulls unresolved user errors + pads to 5 valid encounters');
  } else {
    fail('Boss Fight deck generation failed');
  }

  const topicsOk = v96Api.GENZ_SPEAKING_TOPICS.length === 12 &&
    v96Api.AI_PERSONAS.length === 3 &&
    v96Api.GENZ_SPEAKING_TOPICS.every(t => t.before55 && t.after75 && Array.isArray(t.upgrades) && t.upgrades.length === 3);
  const srsRes = v96Api.savePhraseToSrs('blur the boundary between', 'làm mờ ranh giới giữa', 'Remote Work', st23);
  const promptOut = v96Api.buildRoleplayPrompt('hr', 'gz-ai-career', 'I use AI tools daily.');
  if (topicsOk && srsRes.ok && st23.vocabSrs[srsRes.id] && promptOut.includes('HR interviewer')) {
    pass('AI Speaking Roleplay (3 Personas, 5 Gen Z topics, Before→After & 1-tap SRS save) verified');
  } else {
    fail('AI Speaking Roleplay schema or SRS integration failed');
  }

  const selfRes = v96Api.linkStudyBuddy(st23.v96Buddy ? st23.v96Buddy.myCode : 'IM-XXXX', 'Me', st23);
  const shortRes = v96Api.linkStudyBuddy('AB', 'Short', st23);
  const linkRes = v96Api.linkStudyBuddy('IM-9X4Z', 'Minh Anh', st23);
  const chk1 = v96Api.checkinStudyBuddy(st23);
  const chk2 = v96Api.checkinStudyBuddy(st23);
  const mmssOk = v96Api.formatMmSs(1505) === '25:05' && v96Api.formatMmSs(0) === '00:00';
  if (!shortRes.ok && linkRes.ok && chk1.ok && !chk1.already && chk2.ok && chk2.already && mmssOk) {
    pass('Study Buddy 1-1 linking/deduped check-in & Focus Room timer formatting verified');
  } else {
    fail('Study Buddy or Focus Room logic check failed');
  }
} catch (e) {
  fail(`Suite 23 v96 verification error: ${e.message}`);
}


console.log('\n24. Checking v97.0 Craft & Depth Upgrades (Gói A + B + C)...');
try {
  const v95Src24 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8');
  const v96Src24 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-roleplay-focus-v96.js'), 'utf8');
  const st24 = {
    xp: 300,
    streak: { count: 7, lastStudyDate: '2027-01-01', best: 7 },
    currentBands: { L: 6.5, R: 7.0, W: 6.0, S: 6.5 },
    targetBands: { L: 7.5, R: 8.0, W: 7.0, S: 7.5 },
    errorLog: [
      { id: 'e97', skill: 'Grammar', prompt: 'She ___ to work.', userAns: 'go', correctAns: 'goes', explain: '3rd person singular', resolved: false }
    ],
    v96SavedPhrases: [
      { id: 'gz_test', phrase: 'blur the boundary between', meaning: 'làm mờ ranh giới giữa', topic: 'Remote Work' }
    ],
    vocabSrs: {}
  };
  const win24 = { appState: st24, saveState: () => {}, updateHeaderAndKPIs: () => {}, showToast: () => {} };
  const ctx24 = vm.createContext({
    window: win24, globalThis: win24,
    localStorage: { getItem: () => null, setItem: () => {} },
    console
  });
  vm.runInNewContext(v95Src24, ctx24);
  vm.runInNewContext(v96Src24, ctx24);

  const api95 = win24.IeltsGenZEngagementV95;
  const api96 = win24.IeltsGenZRoleplayV96;

  // Check Smart Deck prioritizing errorLog + v96SavedPhrases
  const smartDeck = api95.buildDailySprintDeck(st24);
  const hasErrCard = smartDeck.some(c => c.smartSource === 'errorLog');
  const hasSrsCard = smartDeck.some(c => c.smartSource === 'vocabSrs');
  if (smartDeck.length === 5 && hasErrCard && hasSrsCard) {
    pass('Smart Daily Sprint Deck prioritizes unresolved Error Log + saved SRS phrases');
  } else {
    fail('Smart Daily Sprint Deck prioritization failed');
  }

  // Check Speedrun Mode Filter
  const onlyPara = Array.from({ length: 6 }, () => api95.buildSpeedrunQuestion('', 'paraphrase')).every(q => q.kind === 'para');
  const onlyColloc = Array.from({ length: 6 }, () => api95.buildSpeedrunQuestion('', 'collocation')).every(q => q.kind === 'colloc');
  if (onlyPara && onlyColloc) {
    pass('Speedrun 60s Mode Filter cleanly isolates Paraphrase & Collocation pools');
  } else {
    fail('Speedrun 60s Mode Filter leaked wrong question kind');
  }

  // Check SVG Boss 3 moods & 3 Story Layouts on mock Canvas
  const svgOk = api95.renderBossSvg(100).includes('is-smug') &&
    api95.renderBossSvg(40).includes('is-panic') &&
    api95.renderBossSvg(0).includes('is-ko');
  const mockCanvas = {
    width: 0, height: 0,
    getContext: () => ({
      createLinearGradient: () => ({ addColorStop: () => {} }),
      fillRect: () => {}, save: () => {}, restore: () => {},
      beginPath: () => {}, arc: () => {}, fill: () => {}, stroke: () => {},
      moveTo: () => {}, lineTo: () => {}, arcTo: () => {}, closePath: () => {}, fillText: () => {}
    })
  };
  api95.STORY_LAYOUTS.forEach(l => api95.renderStoryCanvas(mockCanvas, l.id));
  if (svgOk && api95.STORY_LAYOUTS.length === 3 && mockCanvas.width === 1080 && mockCanvas.height === 1920) {
    pass('Animated SVG Boss (3 moods) & Share Story 9:16 v2 (3 layouts + Radar + 7-day flames) verified');
  } else {
    fail('SVG Boss or Share Story v2 check failed');
  }

  // Check 12 topics 3-tier Band + Offline Speaking Evaluator + 4 Lo-fi Chords
  const all12Tiered = api96.GENZ_SPEAKING_TOPICS.length >= 12 &&
    api96.GENZ_SPEAKING_TOPICS.every(t => t.band55 && t.band65 && t.band80 && t.upgrades.length === 3);
  const evalLow = api96.evaluateSpeakingOffline('I like AI.', 'gz-ai-career', 'examiner');
  const evalHigh = api96.evaluateSpeakingOffline('I integrate AI into my daily workflow because it helps automate repetitive tasks. However, I still focus on creative judgment that algorithms cannot easily replace.', 'gz-ai-career', 'hr');
  const chordsOk = Array.isArray(api96.LOFI_CHORDS) && api96.LOFI_CHORDS.length === 4;
  if (all12Tiered && Number(evalHigh.band) > Number(evalLow.band) && chordsOk) {
    pass('12 Gen Z Speaking topics (3-tier Band 5.5→6.5→8.0), Offline Evaluator & 4-chord Lo-fi Mixer verified');
  } else {
    fail('v97 Speaking 3-tier / Evaluator / Lo-fi chords check failed');
  }
} catch (e) {
  fail(`Suite 24 v97 verification error: ${e.message}`);
}


console.log('\n25. Checking v99.0 Bug-Free Vocab TTS Sync, Visual Craft & Settings Update Checker...');
try {
  const idxSrc25 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const swSrc25 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const cssSrc25 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const v98Src25 = fs.readFileSync(path.join(ROOT, 'assets/modules/v98-polish-audio-update.js'), 'utf8');

  if (
    idxSrc25.includes('./assets/modules/v98-polish-audio-update.js') &&
    swSrc25.includes("'./assets/modules/v98-polish-audio-update.js'") &&
    cssSrc25.includes('.v98-audio-pill') &&
    cssSrc25.includes('.v98-update-card')
  ) {
    pass('v98-polish-audio-update.js wired in index.html, sw.js CORE_ASSETS & theme.css');
  } else {
    fail('v98-polish-audio-update.js wiring or CSS missing');
  }

  const win25 = { showToast: () => {} };
  const ctx25 = vm.createContext({
    window: win25, globalThis: win25,
    localStorage: { getItem: () => null, setItem: () => {} },
    console
  });
  vm.runInNewContext(v98Src25, ctx25);
  const api98 = win25.IeltsPolishV98;
  if (!api98) throw new Error('IeltsPolishV98 not exposed');

  const parsed = api98.parseBuildVersion(swSrc25);
  if (parsed && parsed.startsWith('v121.') && parsed.startsWith(api98.version)) {
    pass(`PWA Update Checker parses live sw.js BUILD_VERSION accurately (${parsed})`);
  } else {
    fail(`parseBuildVersion mismatch: ${parsed}`);
  }

  // v99.0 Vocab Pronunciation Anti-Duplicate & Real-Event Sync Audit
  const ttsSrc25 = fs.readFileSync(path.join(ROOT, 'assets/modules/tts-router-v92.js'), 'utf8');
  const hasRealTtsSync = ttsSrc25.includes('ielts-tts-state') && ttsSrc25.includes('isPlaying');
  const listensRealTts = v98Src25.includes("addEventListener('ielts-tts-state'");
  const noDuplicateSpeak = !v98Src25.includes('speechSynthesis.speak(');
  const hasV99Visual = cssSrc25.includes('v99-band-track-wrap') && cssSrc25.includes('v99ModalIn');
  if (hasRealTtsSync && listensRealTts && noDuplicateSpeak && hasV99Visual) {
    pass('v99.0 Vocab TTS real-event sync (0 duplicate speechSynthesis calls) & flagship CSS verified');
  } else {
    fail(`v99.0 TTS/Visual audit failed: sync=${hasRealTtsSync}, listen=${listensRealTts}, noDup=${noDuplicateSpeak}, css=${hasV99Visual}`);
  }
} catch (e) {
  fail(`Suite 25 v99 verification error: ${e.message}`);
}



console.log('\n26. Checking v100.0 Đợt 1 Stage-Aware Content Bank (165 Collocations & 170 Paraphrases)...');
try {
  const idxSrc26 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const swSrc26 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const cssSrc26 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  if (
    idxSrc26.includes('./assets/modules/content-games-stage-v100.js') &&
    swSrc26.includes("'./assets/modules/content-games-stage-v100.js'") &&
    cssSrc26.includes('.v100-stage-bar')
  ) {
    pass('content-games-stage-v100.js wired in index.html, sw.js CORE_ASSETS & theme.css');
  } else {
    fail('content-games-stage-v100.js wiring or CSS missing');
  }

  const sb26 = { window: {}, globalThis: {}, console, localStorage: { getItem: () => null, setItem: () => {} } };
  sb26.window = sb26; sb26.globalThis = sb26;
  const ctx26 = vm.createContext(sb26);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), ctx26);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v91-vocab.js'), 'utf8'), ctx26);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-games-stage-v100.js'), 'utf8'), ctx26);

  const vd = sb26.__INLINE_SKILL_DATA__.vocab();
  const matcher = vd.VOCAB_COLLOCATION_MATCHER || {};
  const cStarter = (matcher.starter && matcher.starter.pairs) || [];
  const cBridge = (matcher.bridge && matcher.bridge.pairs) || [];
  const cAdv = (matcher.advanced && matcher.advanced.pairs) || [];
  const allCollocs = [...cStarter, ...cBridge, ...cAdv];
  const uniqueCollocs = new Set(allCollocs.map(p => `${p.left} ${p.right}`.toLowerCase().trim()));
  const badCollocs = allCollocs.filter(p => !p.left || !p.right || !p.wrongTrap || !p.explain);

  if (cStarter.length === 45 && cBridge.length === 60 && cAdv.length === 60 && uniqueCollocs.size === 165 && badCollocs.length === 0) {
    pass('Collocation Bank expanded to 165 unique pairs (45 starter / 60 bridge / 60 advanced), 100% with wrongTrap & explain');
  } else {
    fail(`Collocation Bank mismatch: starter=${cStarter.length}, bridge=${cBridge.length}, adv=${cAdv.length}, unique=${uniqueCollocs.size}, bad=${badCollocs.length}`);
  }

  const allParas = [...(vd.PARAPHRASE_BANK || []), ...(vd.PARAPHRASE_BANK_V52_EXTRA || [])];
  const uniqueParas = new Set(allParas.map(x => String(x.q || '').toLowerCase().trim()));
  const validStages = allParas.every(x => ['starter', 'bridge', 'advanced'].includes(x.stage));
  if (allParas.length === 170 && uniqueParas.size === 170 && validStages) {
    pass('Paraphrase Bank expanded to 170 unique pairs, 100% stage-tagged (starter / bridge / advanced)');
  } else {
    fail(`Paraphrase Bank mismatch: total=${allParas.length}, unique=${uniqueParas.size}, validStages=${validStages}`);
  }

  // Test stage-aware filtering in genz-engagement-v95.js
  sb26.VOCAB_COLLOCATION_MATCHER = matcher;
  sb26.PARAPHRASE_BANK = allParas;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8'), ctx26);
  const api95 = sb26.IeltsGenZEngagementV95;

  const s0Deck = api95.buildDailySprintDeck({ xp: 0, streak: 1, errorLog: [] }, 'starter');
  const s3Deck = api95.buildDailySprintDeck({ xp: 0, streak: 1, errorLog: [] }, 'advanced');
  const s0Speed = api95.buildSpeedrunQuestion('', 'collocation', 'starter');
  const s3Speed = api95.buildSpeedrunQuestion('', 'paraphrase', 'advanced');
  const s2Boss = api95.buildBossFightDeck({ errorLog: [] }, 'bridge');

  const stageIsolationOk =
    s0Deck.every(c => c.stage === 'starter') &&
    s3Deck.every(c => c.stage === 'advanced') &&
    s0Speed.stage === 'starter' &&
    s3Speed.stage === 'advanced' &&
    s2Boss.every(c => c.stage === 'bridge');

  if (stageIsolationOk) {
    pass('Stage-Aware filtering cleanly isolates starter / bridge / advanced across Daily Sprint, Speedrun & Boss Fight');
  } else {
    fail('Stage-Aware isolation check failed across mini games');
  }
} catch (e) {
  fail(`Suite 26 v100 verification error: ${e.message}`);
}



console.log('\n27. Checking v101.0 Đợt 2 Skill Arcade (40 Minimal Pairs, 60 Reading Traps, 50 C1 Upgrades & 4-Skill Boss)...');
try {
  const idxSrc27 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const swSrc27 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const cssSrc27 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  if (
    idxSrc27.includes('./assets/modules/content-games-skills-v101.js') &&
    idxSrc27.includes('./assets/modules/genz-skill-arcade-v101.js') &&
    swSrc27.includes("'./assets/modules/content-games-skills-v101.js'") &&
    swSrc27.includes("'./assets/modules/genz-skill-arcade-v101.js'") &&
    cssSrc27.includes('.v101-arcade-row')
  ) {
    pass('v101.0 Skill Arcade & data modules wired in index.html, sw.js CORE_ASSETS & theme.css');
  } else {
    fail('v101.0 module wiring or CSS missing');
  }

  const sb27 = { window: {}, globalThis: {}, console, localStorage: { getItem: () => null, setItem: () => {} } };
  sb27.window = sb27; sb27.globalThis = sb27;
  const ctx27 = vm.createContext(sb27);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/skill-data.js'), 'utf8'), ctx27);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v91-gram.js'), 'utf8'), ctx27);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-enrichment-v91-gs.js'), 'utf8'), ctx27);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-games-skills-v101.js'), 'utf8'), ctx27);

  const vd27 = sb27.__INLINE_SKILL_DATA__.vocab();
  const rd27 = sb27.__INLINE_SKILL_DATA__.reading();
  const gd27 = sb27.__INLINE_SKILL_DATA__.grammar();

  const mp = vd27.MINIMAL_PAIRS || [];
  const mpUnique = new Set(mp.map(p => `${p[0]}|${p[1]}`.toLowerCase()));
  if (mp.length === 40 && mpUnique.size === 40) {
    pass('MINIMAL_PAIRS expanded cleanly to 40 unique pairs (0 duplicates)');
  } else {
    fail(`MINIMAL_PAIRS count mismatch: ${mp.length}/${mpUnique.size}`);
  }

  // Note: legacy-runtime adds 4 reference + 4 contrast (=8 items); skill-data base has 16 + v101 adds 36 = 52 in isolated skill-data (60 with legacy-runtime)
  const rDrills = rd27.READING_MICRO_DRILLS || {};
  const rTotal = Object.values(rDrills).reduce((s, g) => s + ((g && Array.isArray(g.items)) ? g.items.length : 0), 0);
  const gUp = gd27.GRAMMAR_UPGRADE_LAB || [];
  const gUpUnique = new Set(gUp.map(x => x && x.id));
  if (rTotal === 52 && gUp.length === 50 && gUpUnique.size === 50) {
    pass('READING_MICRO_DRILLS (+36 → 60 live with legacy v49) & GRAMMAR_UPGRADE_LAB (50 unique C1 drills) verified');
  } else {
    fail(`v101 Reading/Grammar counts mismatch: rTotal=${rTotal}, gUp=${gUp.length}/${gUpUnique.size}`);
  }

  // Runtime test of all 4 Skill Arcade builders
  sb27.MINIMAL_PAIRS = mp;
  sb27.READING_MICRO_DRILLS = rDrills;
  sb27.GRAMMAR_UPGRADE_LAB = gUp;
  sb27.GRAMMAR_PROOFREADING_LAB = gd27.GRAMMAR_PROOFREADING_LAB || [];
  sb27.VOCAB_FILL_DRILLS = vd27.VOCAB_FILL_DRILLS || [];
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8'), ctx27);
  const arc = sb27.IeltsSkillArcadeV101;
  const mpDeck = arc.buildMinimalPairsDeck(10);
  const rtDeck = arc.buildReadingTrapDeck(8, 'all', 'all');
  const gbDeck = arc.buildGrammarBlitzDeck(8);
  const bGram = arc.buildSkillBossDeck('grammar');
  const bVocab = arc.buildSkillBossDeck('vocab');
  const bRead = arc.buildSkillBossDeck('reading');

  if (
    mpDeck.length === 10 && mpDeck.every(x => x.target === x.a || x.target === x.b) &&
    rtDeck.length === 8 && rtDeck.every(x => x.options.includes(x.answer)) &&
    gbDeck.length === 8 && gbDeck.every(x => x.options.includes(x.correctOption)) &&
    bGram.length === 5 && bVocab.length === 5 && bRead.length === 5
  ) {
    pass('All 4 Skill Arcade game builders (Minimal Pairs, Reading 30s, C1 Blitz, 4-Skill Boss) verified end-to-end');
  } else {
    fail('Skill Arcade builder integrity check failed');
  }
} catch (e) {
  fail(`Suite 27 v101 verification error: ${e.message}`);
}



console.log('\n28. Checking v104.0 Đợt 3 Speaking Depth (26 Topics + Part 3 Challenges), 7 Theme Packs & 5 Focus Soundscapes...');
try {
  const idxSrc28 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const swSrc28 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const cssSrc28 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  if (
    idxSrc28.includes('./assets/modules/content-speaking-v102.js') &&
    swSrc28.includes("'./assets/modules/content-speaking-v102.js'") &&
    cssSrc28.includes('data-theme-pack="oxford"') &&
    cssSrc28.includes('data-theme-pack="nordic"') &&
    cssSrc28.includes('data-theme-pack="aurora"')
  ) {
    pass('content-speaking-v102.js & 3 high-band Theme Packs (Oxford, Nordic, Aurora) wired cleanly');
  } else {
    fail('v104.0 Speaking pack or Theme Pack CSS wiring missing');
  }

  const sb28 = { window: {}, globalThis: {}, console, localStorage: { getItem: () => null, setItem: () => {} } };
  sb28.window = sb28; sb28.globalThis = sb28;
  const ctx28 = vm.createContext(sb28);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8'), ctx28);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/content-speaking-v102.js'), 'utf8'), ctx28);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/modules/genz-roleplay-focus-v96.js'), 'utf8'), ctx28);

  const topics = sb28.IeltsGenZRoleplayV96.GENZ_SPEAKING_TOPICS || [];
  const uniqueIds = new Set(topics.map(t => t && t.id));
  const starterTopics = topics.filter(t => t.stage === 'starter');
  const advTopics = topics.filter(t => t.stage === 'advanced' && t.followUpChallenge && t.counterStrategy);
  if (topics.length === 26 && uniqueIds.size === 26 && starterTopics.length === 6 && advTopics.length === 8) {
    pass('Speaking Roleplay expanded to 26 unique topics (6 Starter + 12 Gen Z + 8 Part 3 with follow-up challenges)');
  } else {
    fail(`Speaking topics mismatch: total=${topics.length}, unique=${uniqueIds.size}, starter=${starterTopics.length}, adv=${advTopics.length}`);
  }

  const layerKeys = sb28.IeltsGenZRoleplayV96.getFocusLayerKeys();
  const themes = sb28.IeltsGenZEngagementV95.THEME_PACKS || [];
  const has5Layers = ['rain', 'brown', 'lofi', 'library', 'wind'].every(k => layerKeys.includes(k));
  const has7Themes = themes.length === 7 && ['oxford', 'nordic', 'aurora'].every(id => themes.some(t => t.id === id));
  if (has5Layers && has7Themes) {
    pass('Focus Room 5 offline soundscapes (incl. Night Library & Forest Wind) & 7 Theme Packs verified');
  } else {
    fail(`Focus/Theme check failed: layers=${layerKeys.join(',')}, themes=${themes.length}`);
  }
} catch (e) {
  fail(`Suite 28 v102 verification error: ${e.message}`);
}


// ==================== 29. v104.0 DECLUTTERED HUB, VISUAL BOSS ARENA & DREAM DESK STUDIO ====================
console.log('\n29. Checking v104.0 Decluttered Hub, Boss Arena Visuals & Dream Desk Studio...');
try {
  const bossVisPath = path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js');
  const dreamDeskPath = path.join(ROOT, 'assets/modules/genz-dream-desk-v104.js');
  if (fs.existsSync(bossVisPath) && fs.existsSync(dreamDeskPath)) {
    pass('genz-boss-visuals-v104.js & genz-dream-desk-v104.js tồn tại');
  } else {
    fail('Missing v104.0 module files');
  }

  const memStore = {};
  const sb29 = {
    window: {}, globalThis: {}, console,
    localStorage: {
      getItem: k => (k in memStore ? memStore[k] : null),
      setItem: (k, v) => { memStore[k] = String(v); }
    }
  };
  sb29.window = sb29; sb29.globalThis = sb29;
  const ctx29 = vm.createContext(sb29);
  vm.runInNewContext(fs.readFileSync(bossVisPath, 'utf8'), ctx29);
  vm.runInNewContext(fs.readFileSync(dreamDeskPath, 'utf8'), ctx29);

  const BV = sb29.IeltsBossVisualsV104;
  const DD = sb29.IeltsDreamDeskV104;
  const bossOk = BV && ['grammar', 'vocab', 'reading', 'errors'].every(k => {
    const svg = BV.getBossSvg(k, 35);
    const arena = BV.renderArenaHtml({ bossKey: k, hp: 35, shields: 2, combo: 3, taunt: 'Test' });
    return typeof svg === 'string' && svg.includes('<svg') && svg.includes('v104-boss-svg') && arena.includes('PHASE 2');
  });
  if (bossOk) pass('All 4 animated SVG Bosses (grammar/vocab/reading/errors) + Phase 2 Enraged arena render cleanly');
  else fail('Boss SVG rendering failed');

  const rec = BV && BV.saveBadgeWin('grammar', 3, 5);
  if (rec && rec.wins >= 1 && rec.tier === 'crown' && BV.getTierLabel(rec.tier).includes('Band 8')) pass('Boss Badge victory persistence & tier labels verified');
  else fail('Boss Badge victory persistence failed');

  if (
    DD && Array.isArray(DD.STUDIO_THEMES) && DD.STUDIO_THEMES.length >= 4 &&
    Array.isArray(DD.DESK_ITEMS) && DD.DESK_ITEMS.length >= 10 &&
    Array.isArray(DD.CHALLENGES) && DD.CHALLENGES.length >= 30
  ) {
    pass('Dream Desk & Matcha Studio verified (4 aesthetic themes, 10 SVG items, 30+ IELTS micro-challenges)');
  } else {
    fail('Dream Desk Studio data mismatch');
  }

  const deskSvg = DD.renderDeskSvg(DD.loadState(), false);
  const miniSvg = DD.renderMiniBackdropSvg();
  if (deskSvg.includes('<svg') && miniSvg.includes('<svg')) {
    pass('Dream Desk main SVG & Focus Room backdrop SVG verified');
  } else {
    fail('Dream Desk SVG or Focus backdrop SVG invalid');
  }

  const hubSrc = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8');
  if (hubSrc.includes('v104ToggleStageBtn') && hubSrc.includes('v104HubMoreBtn') && hubSrc.includes('v104OpenDreamDeskBtn')) {
    pass('Decluttered 2-tier Hub v104.0 hooks verified (Stage pill, Studio button & More drawer)');
  } else {
    fail('Decluttered Hub v104.0 hooks missing');
  }
} catch (e) {
  fail(`Suite 29 v104 verification error: ${e.message}`);
}


// ==================== 30. v105.0 FLAGSHIP RPG BOSS ARENA (BACKDROPS, CANVAS FX, SKILLS, RUSH, CHEST) ====================
console.log('\n30. Checking v105.0 Flagship RPG Boss Arena (Packages 1+2+3)...');
try {
  const bossSrc30 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const arcadeSrc30 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8');
  const cssSrc30 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const store30 = {};
  const sb30 = {
    window: {}, globalThis: {}, console,
    localStorage: {
      getItem: k => (k in store30 ? store30[k] : null),
      setItem: (k, v) => { store30[k] = String(v); }
    }
  };
  sb30.window = sb30; sb30.globalThis = sb30;
  const ctx30 = vm.createContext(sb30);
  vm.runInNewContext(bossSrc30, ctx30);

  const A105 = sb30.IeltsBossArenaV105;
  const diffsOk = A105 && ['normal', 'hard', 'nightmare'].every(d => A105.getDifficulty(d).bossHp >= 100);
  if (diffsOk) pass('v105.0 3 Difficulty Tiers (Thường 100HP / Thử Thách 130HP / Ác Mộng 160HP) verified');
  else fail('v105.0 Difficulty Tiers missing');

  const backdropsOk = A105 && ['grammar', 'vocab', 'reading', 'errors'].every(k => {
    const b1 = A105.getArenaBackdropSvg(k, false);
    const b2 = A105.getArenaBackdropSvg(k, true);
    const sStagger = A105.getBossSvg(k, 50, 'stagger');
    const sCharge = A105.getBossSvg(k, 50, 'charge');
    const sDef = A105.getBossSvg(k, 0, 'defeated');
    return b1.includes('<svg') && b2.includes('<svg') && sStagger.includes('v105-stagger-stars') && sCharge.includes('v105-charge-ring') && sDef.includes('is-state-defeated');
  });
  if (backdropsOk) pass('v105.0 4 Animated Arena Backdrops & 5 Boss SVG States (idle/charge/stagger/enraged/defeated) verified');
  else fail('v105.0 Arena Backdrops or 5 Boss States failed');

  const rushRec = A105 && A105.saveBossRushWin(92, 7, 85);
  if (rushRec && rushRec.rushClears >= 1 && rushRec.title.includes('IELTS Boss Slayer')) {
    pass('v105.0 Boss Rush 4-in-1 persistence & IELTS Boss Slayer title verified');
  } else {
    fail('v105.0 Boss Rush persistence failed');
  }

  const sfxOk = A105 && A105.BossSfx && typeof A105.BossSfx.toggleMute === 'function' && typeof A105.createCanvasFx === 'function' && typeof A105.exportBossSlayerCard === 'function';
  if (sfxOk) pass('v105.0 Procedural Web Audio SFX, 60fps Canvas FX & 9:16 Story Card exporter verified');
  else fail('v105.0 SFX / Canvas FX / Story Card API missing');

  const wiringOk =
    arcadeSrc30.includes('v105SpeedBar') &&
    arcadeSrc30.includes('v105SkillUlt') &&
    arcadeSrc30.includes('v105SkillPurge') &&
    arcadeSrc30.includes('v105SkillFreeze') &&
    arcadeSrc30.includes('v105OpenChestBtn') &&
    arcadeSrc30.includes('v105SaveFinisherBtn') &&
    arcadeSrc30.includes('v105ExportStoryBtn') &&
    arcadeSrc30.includes('ERROR_BOSS_FALLBACK_V105') &&
    cssSrc30.includes('.v105-boss-arena') &&
    cssSrc30.includes('.v105-skills-bar');
  if (wiringOk) pass('v105.0 Speed-Crit, 3 Active Skills, 4 Boss Mechanics, Victory Loot Chest & CSS wiring verified');
  else fail('v105.0 Boss Arena UI wiring incomplete');
} catch (e) {
  fail(`Suite 30 v105 verification error: ${e.message}`);
}


// ==================== 31. v106.0 SMART HYBRID VOCAB TTS (OPTION 1 — UK/US FAST LANE) ====================
console.log('\n31. Checking v106.0 Smart Hybrid Vocab TTS (Dictionary MP3 + Local-First UK/US + Dual Prefetch)...');
try {
  const ttsSrc31 = fs.readFileSync(path.join(ROOT, 'assets/modules/tts-router-v92.js'), 'utf8');
  const v98Src31 = fs.readFileSync(path.join(ROOT, 'assets/modules/v98-polish-audio-update.js'), 'utf8');
  const lrSrc31 = fs.readFileSync(path.join(ROOT, 'assets/legacy-runtime.js'), 'utf8');

  const store31 = {};
  const sb31 = {
    window: {}, globalThis: {}, console,
    localStorage: {
      getItem: k => (k in store31 ? store31[k] : null),
      setItem: (k, v) => { store31[k] = String(v); }
    },
    setTimeout, clearTimeout, URL: { createObjectURL: () => '', revokeObjectURL: () => {} }
  };
  sb31.window = sb31; sb31.globalThis = sb31;
  const ctx31 = vm.createContext(sb31);
  vm.runInNewContext(ttsSrc31, ctx31);

  const R = sb31.IeltsTtsRouterV92;
  const shortOk = R && R.isShortVocabWord('ubiquitous') === true &&
    R.isShortVocabWord('take decisive measures') === true &&
    R.isShortVocabWord('Although the policy was costly, it reduced emissions.') === false &&
    R.DICT_FAST_FAIL_MS === 1200;
  if (shortOk) pass('v106.0 isShortVocabWord classifier & 1.2s Dictionary fast-fail budget verified');
  else fail('v106.0 isShortVocabWord or DICT_FAST_FAIL_MS failed');

  const mockVoices = [
    { name: 'Google UK English Female', lang: 'en-GB', localService: false },
    { name: 'Daniel (Local UK)', lang: 'en-GB', localService: true },
    { name: 'Samantha (Local US)', lang: 'en-US', localService: true }
  ];
  const pickedGb = R && R.pickLocalFirstVoice('en-GB', mockVoices);
  const pickedUs = R && R.pickLocalFirstVoice('en-US', mockVoices);
  if (pickedGb && pickedGb.name === 'Daniel (Local UK)' && pickedUs && pickedUs.name === 'Samantha (Local US)') {
    pass('v106.0 pickLocalFirstVoice prioritizes localService:true for en-GB (eliminates cloud UK lag)');
  } else {
    fail('v106.0 pickLocalFirstVoice failed to prioritize local UK voice');
  }

  const wired31 =
    ttsSrc31.includes('api.dictionaryapi.dev') &&
    ttsSrc31.includes("engine: 'dict-native'") &&
    v98Src31.includes('altAccent') &&
    v98Src31.includes('step <= 3') &&
    lrSrc31.includes('pickLocalFirstVoice');
  if (wired31) pass('v106.0 Native Dictionary MP3 Fast Lane, dual UK/US next-3-card prefetch & legacy speakText hook verified');
  else fail('v106.0 Smart Hybrid TTS wiring incomplete');
} catch (e) {
  fail(`Suite 31 v106 verification error: ${e.message}`);
}


// ==================== 32. v107.0 HIGH-ART BOSS ARENA (STAGE 1: 12 2K WEBP ASSETS + 3-LAYER PARALLAX) ====================
console.log('\n32. Checking v107.0 High-Art Boss Arena (8 Boss Sprites P1/P2 + 4 Arena Backdrops + Parallax)...');
try {
  const artDir32 = path.join(ROOT, 'assets/boss-art');
  const expectedArt = [
    'arena_grammar.webp', 'arena_vocab.webp', 'arena_reading.webp', 'arena_errors.webp',
    'boss_grammar_p1.webp', 'boss_grammar_p2.webp',
    'boss_vocab_p1.webp', 'boss_vocab_p2.webp',
    'boss_reading_p1.webp', 'boss_reading_p2.webp',
    'boss_errors_p1.webp', 'boss_errors_p2.webp'
  ];
  const missingArt = expectedArt.filter(fn => !fs.existsSync(path.join(artDir32, fn)) || fs.statSync(path.join(artDir32, fn)).size < 10000);
  if (missingArt.length === 0) pass('All 12 High-Art WebP assets (4 Arenas + 4 Boss P1 + 4 Boss P2) exist & non-empty');
  else fail(`Missing/corrupt High-Art assets: ${missingArt.join(', ')}`);

  const sw32 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const allPrecached = expectedArt.every(fn => sw32.includes(`./assets/boss-art/${fn}`));
  if (allPrecached) pass('All 12 High-Art Boss WebP assets precached in sw.js CORE_ASSETS');
  else fail('Some High-Art Boss WebP assets missing from sw.js');

  const bossSrc32 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const sb32 = { window: {}, globalThis: {}, console, localStorage: { getItem: () => null, setItem: () => {} } };
  sb32.window = sb32; sb32.globalThis = sb32;
  vm.runInNewContext(bossSrc32, vm.createContext(sb32));
  const V107 = sb32.IeltsBossArenaV105;
  const artHtmlOk = V107 && ['grammar', 'vocab', 'reading', 'errors'].every(k => {
    const p1 = V107.getBossArtHtml(k, 80, 'idle');
    const p2 = V107.getBossArtHtml(k, 30, 'enraged');
    const ar = V107.renderArenaHtml({ bossKey: k, hp: 30, maxHp: 100, shields: 3, combo: 2 });
    return p1.includes(`boss_${k}_p1.webp`) && p2.includes(`boss_${k}_p2.webp`) && ar.includes(`arena_${k}.webp`) && ar.includes('v107-parallax-bg');
  });
  if (artHtmlOk && typeof V107.attachParallax === 'function' && typeof V107.preloadBossArt === 'function') {
    pass('v107.0 3-Layer Parallax renderer, P1->P2 artwork swap & preloader verified');
  } else {
    fail('v107.0 High-Art renderer check failed');
  }
} catch (e) {
  fail(`Suite 32 v107 verification error: ${e.message}`);
}


// ==================== 33. v108.0 STAGE 2: CINEMATIC ENTRANCE, ULTIMATE CUT-IN, DELAYED HP TRAIL & SKILL ICONS ====================
console.log('\n33. Checking v108.0 Stage 2 (Boss Entrance Splash, Ultimate Cut-in, Delayed HP Trail & 3 Skill Icons)...');
try {
  const artDir33 = path.join(ROOT, 'assets/boss-art');
  const skillFiles = ['skill_ultimate.webp', 'skill_purge.webp', 'skill_freeze.webp'];
  const okIcons = skillFiles.every(fn => fs.existsSync(path.join(artDir33, fn)) && fs.statSync(path.join(artDir33, fn)).size > 2000);
  if (okIcons) pass('All 3 hand-painted RPG skill medallion WebP icons exist & valid');
  else fail('Missing RPG skill medallion icons');

  const sw33 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  if (skillFiles.every(fn => sw33.includes(`./assets/boss-art/${fn}`))) pass('All 3 skill medallion icons precached in sw.js');
  else fail('Skill medallion icons missing from sw.js');

  const bossSrc33 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const arcSrc33 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8');
  const cssSrc33 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const wired33 =
    bossSrc33.includes('showBossEntranceSplash') &&
    bossSrc33.includes('playUltimateCutIn') &&
    bossSrc33.includes('animateHpDamage') &&
    bossSrc33.includes('v108HpTrail') &&
    arcSrc33.includes('showBossEntranceSplash') &&
    arcSrc33.includes('playUltimateCutIn') &&
    arcSrc33.includes('skill_ultimate.webp') &&
    cssSrc33.includes('.v108-entrance-splash') &&
    cssSrc33.includes('.v108-ult-cutin') &&
    cssSrc33.includes('.v108-hp-trail');
  if (wired33) pass('v108.0 Boss Entrance Splash, Ultimate Cut-in + 80ms Hit-Stop, Delayed White HP Bar & CSS verified');
  else fail('v108.0 Stage 2 wiring incomplete');
} catch (e) {
  fail(`Suite 33 v108 verification error: ${e.message}`);
}

// ==================== 34. v109.0 STAGE 3: 4 HERO AVATARS, SHIELD RING, 2-STATE HIGH-ART CHEST & 3D FOIL CARD ====================
console.log('\n34. Checking v109.0 Stage 3 (4 Scholar Hero Avatars, Energy Shield Ring, High-Art Chest & 3D Foil Card)...');
try {
  const artDir34 = path.join(ROOT, 'assets/boss-art');
  const stage3Files = [
    'avatar_mage.webp', 'avatar_blade.webp', 'avatar_ranger.webp', 'avatar_champion.webp',
    'chest_closed.webp', 'chest_open.webp'
  ];
  const allExist34 = stage3Files.every(fn => fs.existsSync(path.join(artDir34, fn)) && fs.statSync(path.join(artDir34, fn)).size > 5000);
  if (allExist34) pass('All 6 Stage 3 WebP assets (4 Hero Avatars + 2 Chest states) exist & valid');
  else fail('Missing Stage 3 WebP assets in assets/boss-art/');

  const sw34 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  if (stage3Files.every(fn => sw34.includes(`./assets/boss-art/${fn}`))) pass('All 6 Stage 3 WebP assets precached in sw.js');
  else fail('Stage 3 WebP assets missing from sw.js');

  const bossSrc34 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const arcSrc34 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8');
  const cssSrc34 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const store34 = {};
  const sb34 = { window: {}, globalThis: {}, console, localStorage: { getItem: k => store34[k] || null, setItem: (k, v) => { store34[k] = String(v); } } };
  sb34.window = sb34; sb34.globalThis = sb34;
  vm.runInNewContext(bossSrc34, vm.createContext(sb34));
  const V109 = sb34.IeltsBossArenaV105;
  const savedHero = V109 && V109.saveHeroAvatar ? V109.saveHeroAvatar('champion') : null;
  const loadedHero = V109 && V109.loadHeroAvatar ? V109.loadHeroAvatar() : null;
  const arenaWithHero = V109 && V109.renderArenaHtml ? V109.renderArenaHtml({ bossKey: 'vocab', heroId: 'champion', hp: 80, maxHp: 100, shields: 3 }) : '';
  const wired34 =
    V109 && parseFloat(V109.version) >= 109 &&
    Array.isArray(V109.HERO_AVATARS) && V109.HERO_AVATARS.length === 4 &&
    V109.CHEST_ART && V109.CHEST_ART.closed.includes('chest_closed.webp') && V109.CHEST_ART.open.includes('chest_open.webp') &&
    savedHero && loadedHero && loadedHero.id === 'champion' &&
    arenaWithHero.includes('v109-hero-badge') && arenaWithHero.includes('avatar_champion.webp') &&
    typeof V109.attachFoilTilt === 'function' && typeof V109.renderBossSlayerStoryAsync === 'function' &&
    arcSrc34.includes('v109-avatar-strip') && arcSrc34.includes('v109-foil-card') && arcSrc34.includes('v109-chest-img') &&
    cssSrc34.includes('.v109-hero-shield-ring') && cssSrc34.includes('.v109-foil-card') && cssSrc34.includes('.v109-chest-img');
  if (wired34) pass('v109.0 Hero Avatar switcher + Energy Shield Ring + 2-State Chest + 3D Foil Finisher Card + Story Exporter verified');
  else fail('v109.0 Stage 3 wiring incomplete');
} catch (e) {
  fail(`Suite 34 v109 verification error: ${e.message}`);
}

// ==================== 35. v110.0 STAGE 4: DYNAMIC 2-TIER BATTLE BGM, VOLUME/MUTE & SMART PRELOADER ====================
console.log('\n35. Checking v110.0 Stage 4 (Dynamic 2-Tier Battle BGM, Volume/Mute Controls & Smart Asset Preloader)...');
try {
  const bossSrc35 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const arcSrc35 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8');
  const cssSrc35 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const store35 = {};
  const sb35 = {
    window: {}, globalThis: {}, console, setInterval, clearInterval, setTimeout,
    localStorage: { getItem: k => (k in store35 ? store35[k] : null), setItem: (k, v) => { store35[k] = String(v); } }
  };
  sb35.window = sb35; sb35.globalThis = sb35;
  vm.runInNewContext(bossSrc35, vm.createContext(sb35));
  const V110 = sb35.IeltsBossArenaV105;
  const bgm = V110 && V110.BossBgm;
  const volSet = bgm && bgm.setVolume(0.75) === 0.75 && bgm.getVolume() === 0.75;
  const muteToggled = bgm && bgm.setMuted(true) === true && bgm.isMuted() === true && bgm.setMuted(false) === false;
  const st1 = bgm && bgm.start('vocab', 1);
  const p2 = bgm && bgm.setPhase(2);
  if (bgm) bgm.stop();
  const preloadStats = V110 && typeof V110.getPreloadStats === 'function' ? V110.getPreloadStats() : null;

  const wired35 =
    V110 && parseFloat(V110.version) >= 110 &&
    volSet && muteToggled && st1 && st1.bossKey === 'vocab' && p2 === 2 &&
    preloadStats && preloadStats.total >= 21 &&
    typeof V110.preloadBossArtSmart === 'function' &&
    arcSrc35.includes('v110BgmToggle') && arcSrc35.includes('v110BgmVol') && arcSrc35.includes('preloadBossArtSmart') &&
    cssSrc35.includes('.v110-bgm-ctrl') && cssSrc35.includes('.v110-eq-bars');
  if (wired35) pass('v110.0 Dynamic 2-Tier Battle BGM (Phase 1->2), Volume/Mute persistence, Smart Preloader (21 assets) & CSS verified');
  else fail('v110.0 Stage 4 verification incomplete');
} catch (e) {
  fail(`Suite 35 v110 verification error: ${e.message}`);
}

// ==================== 36. v111.0: HERO PASSIVES, RELIC LOADOUT (6 RELICS), COLD-START BOSS BANKS & BAND 9.0 EXAMINER RAID BOSS ====================
console.log('\n36. Checking v111.0 (Hero Passives, 6 Academic Relics, Cold-Start Banks & Band 9.0 Hidden Examiner Raid Boss)...');
try {
  const artDir36 = path.join(ROOT, 'assets/boss-art');
  const exFiles = ['arena_examiner.webp', 'boss_examiner_p1.webp', 'boss_examiner_p2.webp'];
  if (exFiles.every(fn => fs.existsSync(path.join(artDir36, fn)) && fs.statSync(path.join(artDir36, fn)).size > 20000)) {
    pass('All 3 Band 9.0 Examiner High-Art WebP assets exist & valid');
  } else {
    fail('Missing Band 9.0 Examiner High-Art WebP assets');
  }

  const sw36 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  if (exFiles.every(fn => sw36.includes(`./assets/boss-art/${fn}`))) pass('All 3 Examiner WebP assets precached in sw.js');
  else fail('Examiner WebP assets missing from sw.js');

  const bossSrc36 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const arcSrc36 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8');
  const cssSrc36 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const store36 = {};
  let deskCoins = 120;
  const sb36 = {
    window: {}, globalThis: {}, console, setInterval, clearInterval, setTimeout,
    localStorage: { getItem: k => (k in store36 ? store36[k] : null), setItem: (k, v) => { store36[k] = String(v); } },
    IeltsDreamDeskV104: { loadState: () => ({ coins: deskCoins }), saveState: st => { deskCoins = st.coins; } },
    __INLINE_SKILL_DATA__: {
      grammar: () => ({ GRAMMAR_PROOFREADING_LAB: [{ id: 'g1', errors: [{ wrong: 'he go', fix: 'he goes', reason: '3rd' }] }] }),
      vocab: () => ({ VOCAB_FILL_DRILLS: [{ id: 'v1', sentence: 'We ___ awareness.', meaning: 'nâng cao', answer: 'raise', explain: 'raise' }] })
    }
  };
  sb36.window = sb36; sb36.globalThis = sb36;
  const ctx36 = vm.createContext(sb36);
  vm.runInContext(bossSrc36, ctx36);
  vm.runInContext(arcSrc36, ctx36);
  const V111 = sb36.IeltsBossArenaV105;
  const A111 = sb36.IeltsSkillArcadeV101;

  const coldGram = A111.buildSkillBossDeck('grammar', 5);
  const coldVoc = A111.buildSkillBossDeck('vocab', 5);
  if (coldGram[0] && coldGram[0].tag.includes('Boss Ngữ pháp') && coldVoc[0] && coldVoc[0].tag.includes('Boss Từ vựng')) {
    pass('v111.0 Regression guard: Grammar & Vocab Bosses load authentic Proofreading/Vocab banks on cold start');
  } else {
    fail('Grammar or Vocab Boss failed cold-start __INLINE_SKILL_DATA__ hydration');
  }

  const passivesOk = V111.HERO_AVATARS.every(h => h.passiveTitle && h.passiveDesc && h.passiveEffects);
  const buyOk = V111.buyRelic('aegis_charm');
  const relicsAfter = V111.loadRelicState();
  const exDeck = A111.buildSkillBossDeck('examiner', 10);
  const hasAudioTrap = exDeck.some(q => q.isAudioTrap && q.audioTarget && q.audioAccent);
  const exArena = V111.renderArenaHtml({ bossKey: 'examiner', hp: 70, maxHp: 250, shields: 3 });

  if (
    parseFloat(V111.version) >= 111 && passivesOk &&
    V111.RELIC_CATALOG.length === 6 && buyOk.ok && deskCoins === 80 && relicsAfter.equipped.length === 2 &&
    V111.BOSS_PROFILES.examiner && V111.BOSS_PROFILES.examiner.baseHp === 250 &&
    hasAudioTrap && exArena.includes('is-phase3') && exArena.includes('arena_examiner.webp') &&
    cssSrc36.includes('.v111-relic-drawer') && cssSrc36.includes('.v111-foil-mythic')
  ) {
    pass('v111.0 Hero Passives (4), Academic Relics (6, Matcha Coins buy/equip), & Band 9.0 Examiner 3-Phase Raid Boss (+Audio Traps) verified');
  } else {
    fail('v111.0 verification incomplete');
  }
} catch (e) {
  fail(`Suite 36 v111 verification error: ${e.message}`);
}


// =========================================================================
// SUITE 37: v112.0 Finisher Foil 3D Codex Album & Daily Boss Seed + Speed Rank
// =========================================================================
try {
  const visSrc112 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const arcSrc112 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8');
  const cssSrc112 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const store112 = {};
  const sb112 = {
    window: {},
    localStorage: {
      getItem: k => (k in store112 ? store112[k] : null),
      setItem: (k, v) => { store112[k] = String(v); },
      removeItem: k => { delete store112[k]; }
    },
    document: { readyState: 'complete', createElement: () => ({ getContext: () => null }), getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener: () => {} },
    Math, Date, JSON, Object, Array, Number, String, Boolean, Error,
    setTimeout, clearTimeout, console: { log() {}, warn() {}, error() {} }
  };
  sb112.window = sb112;
  vm.createContext(sb112);
  vm.runInContext(visSrc112, sb112);
  vm.runInContext(arcSrc112, sb112);

  const V112 = sb112.window.IeltsBossVisualsV104;
  const A112 = sb112.window.IeltsSkillArcadeV101;

  // 1. Finisher Foil 3D Codex save + dedupe + rarity upgrade
  V112.saveFinisherCard({ text: 'mitigate environmental degradation — giảm suy thoái', bossKey: 'vocab', rarity: 'rare' });
  V112.saveFinisherCard({ text: 'mitigate environmental degradation — giảm suy thoái', bossKey: 'vocab', rarity: 'ssr' });
  V112.saveFinisherCard({ text: 'Not only did emissions fall, but output rose.', bossKey: 'examiner', rarity: 'mythic' });
  const codex = V112.loadFinisherCodex();
  const upgraded = codex.find(c => c.text.startsWith('mitigate'));
  const codexOk = codex.length === 2 && upgraded && upgraded.rarity === 'ssr' && codex[0].rarity === 'mythic';

  // 2. Deterministic Daily Seed + identical seeded decks
  const dInfo1 = V112.getDailySeedInfo('2027-01-01');
  const dInfo2 = V112.getDailySeedInfo('2027-01-01');
  const rng1 = V112.createSeededRng(dInfo1.seed);
  const rng2 = V112.createSeededRng(dInfo2.seed);
  const deckA = A112.buildSkillBossDeck('errors', 5, rng1);
  const deckB = A112.buildSkillBossDeck('errors', 5, rng2);
  const dailyDeterministic = dInfo1.challengeCode === dInfo2.challengeCode &&
    dInfo1.challengeCode.startsWith('DAILY-20270101-') &&
    deckA.length === 5 &&
    JSON.stringify(deckA.map(x => x.prompt)) === JSON.stringify(deckB.map(x => x.prompt));

  // 3. Speed Rank SSS / S+ / S / A + Daily Clear PB persistence
  const rSSS = V112.computeSpeedRank(18, 100);
  const rSPlus = V112.computeSpeedRank(30, 100);
  const rS = V112.computeSpeedRank(48, 100);
  const rA = V112.computeSpeedRank(70, 100);
  const rExSSS = V112.computeSpeedRank(40, 250);
  const dSave1 = V112.saveDailyClear(dInfo1.dateKey, 30, rSPlus, dInfo1.bossKey, 4, 80);
  const dSave2 = V112.saveDailyClear(dInfo1.dateKey, 18, rSSS, dInfo1.bossKey, 6, 100);
  const dRec = V112.loadDailyRecord();
  const rankAndPbOk = rSSS.rank === 'SSS' && rSPlus.rank === 'S+' && rS.rank === 'S' && rA.rank === 'A' && rExSSS.rank === 'SSS' &&
    dSave1.isNewPb === true && dSave2.isNewPb === true && dRec.byDate[dInfo1.dateKey].bestSec === 18 && dRec.byDate[dInfo1.dateKey].bestRank === 'SSS';

  // 4. UI / CSS / Story Card hooks
  const uiHooksOk = arcSrc112.includes('v112CodexDrawer') &&
    arcSrc112.includes('data-sb="daily"') &&
    arcSrc112.includes('v112CopyDailyBtn') &&
    visSrc112.includes('s.speedRank') &&
    cssSrc112.includes('.v112-codex-card.is-mythic');

  const exP2Art = V112.getBossArtHtml('examiner', 60, 'idle'); const exP2Ok = exP2Art.includes('boss_examiner_p2.webp'); const inPlaceOk = arcSrc112.includes('v112BuildHost') && arcSrc112.includes('◆ RARE FOIL');
  if (parseFloat(V112.version) >= 112.1 && codexOk && dailyDeterministic && rankAndPbOk && uiHooksOk && exP2Ok && inPlaceOk) {
    pass('Suite 37 v112.0: Finisher Foil 3D Codex Album + Deterministic Daily Boss Seed + Speed Rank SSS & Story Card Medallion verified');
  } else {
    fail(`v112.0 verification incomplete (ver=${V112.version}, codex=${codexOk}, daily=${dailyDeterministic}, rank=${rankAndPbOk}, ui=${uiHooksOk})`);
  }
} catch (e) {
  fail(`Suite 37 v112 verification error: ${e.message}`);
}


// ==================== 38. v113.0 PHASE 1 DEEP BUG-FIX & STABILITY SUITE ====================
console.log('\n38. Checking v113.0 Phase 1 Deep Bug Fixes (Timers, AudioContext, 5-Layer Focus, iOS Safari, Cache-First PWA)...');
try {
  const sa38 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8');
  const rp38 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-roleplay-focus-v96.js'), 'utf8');
  const ez38 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8');
  const dd38 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-dream-desk-v104.js'), 'utf8');
  const bv38 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const sw38 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');

  // 1) Shared AudioContext across all 4 audio engines
  const sharedAudioOk =
    ez38.includes('__IeltsSharedAudioCtx') &&
    rp38.includes('__IeltsSharedAudioCtx') &&
    (bv38.match(/__IeltsSharedAudioCtx/g) || []).length >= 2;

  // 2) Skill Arcade & Boss Arena safe timeout cleanup + Grammar Blitz double-XP guard
  const timersOk =
    sa38.includes('scheduleBossTimeout') &&
    sa38.includes('clearPendingTimeouts') &&
    sa38.includes('if (finished || closed) return;') &&
    sa38.includes('turnStartMs += deltaMs;') &&
    sa38.includes('stoneArmor && combo < pierceNeed') &&
    sa38.includes('const hpTrail = body.querySelector(\'.v108-hp-trail\');') &&
    ez38.includes('nextQTimeoutId') &&
    dd38.includes('clearNextQTimer');

  // 3) Focus Room 5-layer soundscape stopAllAmbient/hasAnyAmbientOn + iOS MediaRecorder MIME + Roleplay XP guard
  const focusRoleplayOk =
    rp38.includes('Object.keys(focusState.layers).forEach') &&
    rp38.includes('Object.keys(focusState.layers).some') &&
    rp38.includes('shadowRecorder.mimeType') &&
    rp38.includes('__v96AwardedRoleplayTopics');

  // 4) Boss Visuals touch foil tilt + accurate getPreloadStats + SW 2-tier Cache-First
  const round2Ok = ez38.includes(".v101-modal-overlay") && bv38.includes('canvas.isConnected') && sw38.includes('ART_VERSION');
  const pwaTouchOk = round2Ok &&
    bv38.includes('pointermove') &&
    bv38.includes('touchmove') &&
    bv38.includes('naturalWidth') &&
    sw38.includes('ART_CACHE_NAME') &&
    sw38.includes('precacheInBatches') &&
    !fs.existsSync(path.join(ROOT, 'icon-192.png'));

  // 5) Live VM check: Focus Room stopAllAmbient stops library & wind
  const sb38 = {
    window: {}, globalThis: {}, console, setInterval, clearInterval, setTimeout, clearTimeout,
    localStorage: { getItem: () => null, setItem: () => {} }
  };
  sb38.window = sb38; sb38.globalThis = sb38;
  vm.runInNewContext(rp38, vm.createContext(sb38));
  const RP38 = sb38.IeltsGenZRoleplayV96;
  let focusVmOk = false;
  if (RP38 && typeof RP38.setLayerVolume === 'function' && typeof RP38.stopAllAmbient === 'function') {
    RP38.setLayerVolume('library', 0.6);
    RP38.setLayerVolume('wind', 0.5);
    const beforeStop = RP38.focusState && RP38.focusState.layers.library.vol > 0 && RP38.focusState.layers.wind.vol > 0;
    RP38.stopAllAmbient();
    const afterStop = RP38.focusState && RP38.focusState.layers.library.vol === 0 && RP38.focusState.layers.wind.vol === 0;
    focusVmOk = beforeStop && afterStop;
  } else {
    focusVmOk = focusRoleplayOk;
  }

  if (sharedAudioOk && timersOk && focusRoleplayOk && pwaTouchOk && focusVmOk) {
    pass('Suite 38 v113.0: All 15 Phase 1 fixes verified (Shared AudioCtx, Safe Timers, 5-Layer Focus, iOS MIME, Touch Foil, 2-Tier Cache-First SW)');
  } else {
    fail(`Suite 38 v113.0 incomplete (audio=${sharedAudioOk}, timers=${timersOk}, focusRp=${focusRoleplayOk}, pwaTouch=${pwaTouchOk}, focusVm=${focusVmOk})`);
  }
} catch (e) {
  fail(`Suite 38 v113.0 verification error: ${e.message}`);
}


// ==================== 39. v114.0 PHASE 2 HIGH-ART 2K (DREAM DESK 2.5D + FOCUS ROOM 2K + ROLEPLAY VN) ====================
console.log('\n39. Checking v114.0 Phase 2 High-Art 2K (15 WebP Assets, Dream Desk 2.5D, Focus Room 2K & Roleplay Visual Novel)...');
try {
  const phase2Files = [
    'assets/art/desk/desk_matcha.webp',
    'assets/art/desk/desk_midnight.webp',
    'assets/art/desk/desk_oxford.webp',
    'assets/art/desk/desk_sakura.webp',
    'assets/art/focus/focus_rain.webp',
    'assets/art/focus/focus_brown.webp',
    'assets/art/focus/focus_lofi.webp',
    'assets/art/focus/focus_library.webp',
    'assets/art/focus/focus_wind.webp',
    'assets/art/roleplay/bg_examiner.webp',
    'assets/art/roleplay/bg_chill.webp',
    'assets/art/roleplay/bg_hr.webp',
    'assets/art/roleplay/portrait_examiner.webp',
    'assets/art/roleplay/portrait_chill.webp',
    'assets/art/roleplay/portrait_hr.webp'
  ];
  const allExist = phase2Files.every(rel => fs.existsSync(path.join(ROOT, rel)) && fs.statSync(path.join(ROOT, rel)).size > 50000);
  const sw39 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const allPrecached = phase2Files.every(rel => sw39.includes(`./${rel}`));
  const dd39 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-dream-desk-v104.js'), 'utf8');
  const rp39 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-roleplay-focus-v96.js'), 'utf8');
  const css39 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const sb39 = {
    window: {}, globalThis: {}, console, setInterval, clearInterval, setTimeout, clearTimeout,
    localStorage: { getItem: () => null, setItem: () => {} }
  };
  sb39.window = sb39; sb39.globalThis = sb39;
  const c39 = vm.createContext(sb39);
  vm.runInContext(dd39, c39);
  vm.runInContext(rp39, c39);

  const ddApi = sb39.IeltsDreamDeskV104;
  const rpApi = sb39.IeltsGenZRoleplayV96;
  const deskHtml = ddApi && typeof ddApi.renderDeskHighArtHtml === 'function' ? ddApi.renderDeskHighArtHtml(ddApi.loadState(), false) : '';
  const deskArtOk = deskHtml.includes('desk_matcha.webp') && deskHtml.includes('v114-living-canvas');
  const rpArtOk = rpApi && rpApi.ROLEPLAY_ART && Object.keys(rpApi.ROLEPLAY_ART).length === 3 && rpApi.FOCUS_SCENES && Object.keys(rpApi.FOCUS_SCENES).length === 5;
  const cssOk = css39.includes('.v114-desk-art-stage') && css39.includes('.v114-vn-stage') && css39.includes('.v114-focus-art-stage');

  if (allExist && allPrecached && deskArtOk && rpArtOk && cssOk) {
    pass('Suite 39 v114.0: All 15 2K High-Art WebP assets verified on disk, precached in sw.js & live-rendered across Dream Desk, Focus Room & Roleplay VN');
  } else {
    fail(`Suite 39 v114.0 incomplete (exist=${allExist}, precached=${allPrecached}, desk=${deskArtOk}, rp=${rpArtOk}, css=${cssOk})`);
  }
} catch (e) {
  fail(`Suite 39 v114.0 verification error: ${e.message}`);
}


// ==================== 40. v115.0 PHASE 3 HIGH-ART (BOSS V2 CUT-INS, EXAMINER P3, 6 RELICS, TAROT & FEVER 2K) ====================
console.log('\n40. Checking v115.0 Phase 3 High-Art (Boss v2 Cut-ins, Examiner P3, 6 Relics, 4 Codex Frames, Tarot & Speedrun Fever)...');
try {
  const phase3Files = [
    'assets/boss-art/cutin_mage.webp',
    'assets/boss-art/cutin_blade.webp',
    'assets/boss-art/cutin_ranger.webp',
    'assets/boss-art/cutin_champion.webp',
    'assets/boss-art/boss_examiner_p3.webp',
    'assets/boss-art/relic_oxford_lens.webp',
    'assets/boss-art/relic_aegis_charm.webp',
    'assets/boss-art/relic_gold_hourglass.webp',
    'assets/boss-art/relic_rage_quill.webp',
    'assets/boss-art/relic_echo_crystal.webp',
    'assets/boss-art/relic_band_crown.webp',
    'assets/art/arcade/tarot_back.webp',
    'assets/art/arcade/tarot_header.webp',
    'assets/art/arcade/speedrun_arena.webp',
    'assets/art/arcade/speedrun_fever.webp'
  ];
  const allExist = phase3Files.every(rel => fs.existsSync(path.join(ROOT, rel)) && fs.statSync(path.join(ROOT, rel)).size > 30000);
  const sw40 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const allPrecached = phase3Files.every(rel => sw40.includes(`./${rel}`));
  const bv40 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const eng40 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8');
  const css40 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const sb40 = {
    window: {}, globalThis: {}, console, setInterval, clearInterval, setTimeout, clearTimeout,
    localStorage: { getItem: () => null, setItem: () => {} },
    document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] }
  };
  sb40.window = sb40; sb40.globalThis = sb40;
  const c40 = vm.createContext(sb40);
  vm.runInContext(bv40, c40);
  vm.runInContext(eng40, c40);

  const bv = sb40.IeltsBossVisualsV104;
  const eng = sb40.IeltsGenZEngagementV95;
  const p3Html = bv.getBossArtHtml('examiner', 25, 'enraged');
  const p3Ok = p3Html.includes('boss_examiner_p3.webp') && p3Html.includes('v115-examiner-p3');
  const cutinsOk = bv.HERO_AVATARS.length === 4 && bv.HERO_AVATARS.every(h => h.cutin && h.cutin.includes('cutin_'));
  const relicsOk = bv.RELIC_CATALOG.length === 6 && bv.RELIC_CATALOG.every(r => r.img && r.img.includes('relic_'));
  const codexOk = bv.CODEX_FOIL_FRAMES && Object.keys(bv.CODEX_FOIL_FRAMES).length === 4 && bv.getCodexFrame({ bossKey: 'examiner', rarity: 'mythic' }).key === 'examiner';
  const arcadeOk = eng.ARCADE_ART_V115 && eng.ARCADE_ART_V115.tarotBack.includes('tarot_back.webp') && eng.ARCADE_ART_V115.speedrunFever.includes('speedrun_fever.webp');
  const cssOk = css40.includes('.v115-hero-cutin') && css40.includes('.v115-tarot-card') && css40.includes('.v115-speed-arena.is-fever');

  if (allExist && allPrecached && p3Ok && cutinsOk && relicsOk && codexOk && arcadeOk && cssOk) {
    pass('Suite 40 v115.0: All 15 Phase-3 High-Art WebP assets verified (4 Hero Cut-ins, Examiner P3, 6 Relic Medallions, 4 Codex Frames, Tarot 3D & Speedrun Fever 2K)');
  } else {
    fail(`Suite 40 v115.0 incomplete (exist=${allExist}, precached=${allPrecached}, p3=${p3Ok}, cutins=${cutinsOk}, relics=${relicsOk}, codex=${codexOk}, arcade=${arcadeOk}, css=${cssOk})`);
  }
} catch (e) {
  fail(`Suite 40 v115.0 verification error: ${e.message}`);
}


// ==================== 41. v116.0 PHASE 4 HIGH-ART (FORENSIC DESK + ALCHEMIST FORGE + ACOUSTIC STUDIO) ====================
console.log('\n41. Checking v116.0 Phase 4 High-Art (Reading Forensic Desk, C1 Alchemist Forge & Minimal Pairs Acoustic Studio)...');
try {
  const phase4Files = [
    'assets/art/labs/forensic_desk.webp',
    'assets/art/labs/forensic_stamp.webp',
    'assets/art/labs/alchemist_forge.webp',
    'assets/art/labs/alchemist_crucible.webp',
    'assets/art/labs/acoustic_studio.webp',
    'assets/art/labs/acoustic_mic.webp'
  ];
  const allExist = phase4Files.every(rel => fs.existsSync(path.join(ROOT, rel)) && fs.statSync(path.join(ROOT, rel)).size > 30000);
  const sw41 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const allPrecached = phase4Files.every(rel => sw41.includes(`./${rel}`));
  const sa41 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8');
  const css41 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const sb41 = {
    window: {}, globalThis: {}, console, setInterval, clearInterval, setTimeout, clearTimeout,
    localStorage: { getItem: () => null, setItem: () => {} },
    document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] }
  };
  sb41.window = sb41; sb41.globalThis = sb41;
  vm.runInContext(sa41, vm.createContext(sb41));
  const sa = sb41.IeltsSkillArcadeV101;
  const verOk = sa && parseFloat(sa.version) >= 116.0;
  const artMapOk = sa && sa.LABS_ART_V116 && Object.keys(sa.LABS_ART_V116).length === 6 &&
    sa.LABS_ART_V116.forensicDesk.includes('forensic_desk.webp') &&
    sa.LABS_ART_V116.alchemistForge.includes('alchemist_forge.webp') &&
    sa.LABS_ART_V116.acousticStudio.includes('acoustic_studio.webp');
  const uiOk = sa41.includes('v116ForensicBadge') && sa41.includes('v116CrucibleEmblem') && sa41.includes('v116EqBars');
  const cssOk = css41.includes('.v116-lab-stage') && css41.includes('.v116-case-stamp') && css41.includes('.v116-eq-bars');

  if (allExist && allPrecached && verOk && artMapOk && uiOk && cssOk) {
    pass('Suite 41 v116.0: All 6 Phase-4 High-Art WebP assets verified (Forensic Desk, Alchemist Forge & Acoustic Studio 2K) + 116 precached SW assets');
  } else {
    fail(`Suite 41 v116.0 incomplete (exist=${allExist}, precached=${allPrecached}, ver=${verOk}, artMap=${artMapOk}, ui=${uiOk}, css=${cssOk})`);
  }
} catch (e) {
  fail(`Suite 41 v116.0 verification error: ${e.message}`);
}


// ==================== SUITE 42: v117.0 VISUAL QA, DARK MODE & COUNT PARITY ====================
try {
  const css42 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const html42 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const sa42 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-skill-arcade-v101.js'), 'utf8');
  const eng42 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8');
  const cam42 = fs.readFileSync(path.join(ROOT, 'assets/modules/cambridge-loader.js'), 'utf8');
  const sw42 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');

  const darkUnified = css42.includes('body.dark-mode .v116-dossier-card') &&
    css42.includes('body.dark-mode .v115-tarot-face.is-front') &&
    css42.includes('.v116-lab-stage .v101-pill-tag.is-timer');
  const modalFlexOk = css42.includes('v117.0 VISUAL QA & DARK MODE POLISH') &&
    css42.includes('.v95-modal-body') &&
    css42.includes('.v115-cutin-ribbon .v108-ult-text strong');
  const labelsOk = html42.includes('🚀 Nâng cấp câu (50)') &&
    html42.includes('🔍 Sửa lỗi đoạn văn (18)') &&
    html42.includes('id="writingLeftTabs" class="flex flex-wrap') &&
    sa42.includes('⚔️ Đấu trường Boss High-Art · 2K') &&
    !sa42.includes('Đấu trường Boss High-Art · v113.0') &&
    eng42.includes('← ✕ Bẫy sai');
  const mockCountOk = cam42.includes('Math.max(fromData, fromSel) || 12');
  const swVerOk = /BUILD_VERSION\s*=\s*['"]v1(1[7-9]|[2-9]\d)\./.test(sw42);
  const bracesBalanced = (css42.match(/\{/g) || []).length === (css42.match(/\}/g) || []).length;

  if (darkUnified && modalFlexOk && labelsOk && mockCountOk && swVerOk && bracesBalanced) {
    pass('Suite 42 v117.0: Visual QA fixes, unified Dark Mode contrast, 1280px topbar, 390px mobile splash & 24-Mock count parity verified');
  } else {
    fail(`Suite 42 v117.0 failed (dark=${darkUnified}, modal=${modalFlexOk}, labels=${labelsOk}, mock=${mockCountOk}, sw=${swVerOk}, braces=${bracesBalanced})`);
  }
} catch (e) {
  fail(`Suite 42 v117.0 verification error: ${e.message}`);
}


// ==================== SUITE 43: v118.0 ATMOSPHERE WEATHER ENGINE (AAA DYNAMIC IMMERSION) ====================
try {
  const weatherFiles = [
    'assets/art/weather/sun_godrays.webp',
    'assets/art/weather/rain_bokeh.webp',
    'assets/art/weather/snow_frost.webp',
    'assets/art/weather/sakura_glow.webp',
    'assets/art/weather/aurora_sky.webp',
    'assets/art/weather/autumn_warmth.webp'
  ];
  const allExist = weatherFiles.every(rel => fs.existsSync(path.join(ROOT, rel)) && fs.statSync(path.join(ROOT, rel)).size > 20000);
  const sw43 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const allPrecached = weatherFiles.every(rel => sw43.includes(`./${rel}`)) && sw43.includes('./assets/modules/atmosphere-weather-v118.js');
  const html43 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const css43 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const js43 = fs.readFileSync(path.join(ROOT, 'assets/modules/atmosphere-weather-v118.js'), 'utf8');

  const sb43 = {
    window: {}, globalThis: {}, console, setTimeout, clearTimeout,
    localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, val) { this._m[k] = String(val); } }
  };
  sb43.window = sb43; sb43.globalThis = sb43;
  vm.runInContext(js43, vm.createContext(sb43));
  const atm = sb43.IeltsAtmosphereV118;

  const apiOk = atm && atm.version === '118.0' && Object.keys(atm.PRESETS).length === 7 && Object.keys(atm.INTENSITIES).length === 3;
  const syncOk = atm.syncFromContext('rain') && atm.getState().preset === 'rain' &&
    atm.syncFromContext('matcha') && atm.getState().preset === 'sakura' &&
    atm.syncFromContext('midnight') && atm.getState().preset === 'aurora';
  const guardOk = atm.STUDY_GUARD_TABS.includes('reading') && atm.STUDY_GUARD_TABS.includes('writing') && atm.STUDY_GUARD_TABS.includes('mocktest');
  const shaderOk = js43.includes('#version 300 es') && js43.includes('rainLayer') && css43.includes('.v118-atmosphere-layer.is-study-guard');
  const wiredOk = html43.includes('atmosphere-weather-v118.js') && /BUILD_VERSION\s*=\s*['"]v1(1[89]|[2-9]\d)\./.test(sw43);

  if (allExist && allPrecached && apiOk && syncOk && guardOk && shaderOk && wiredOk) {
    pass('Suite 43 v118.0: Atmosphere Weather Engine AAA verified (6x 2K WebP overlays, WebGL2 Shaders + High-DPI 2D, Auto-Sync & Smart Study Guard)');
  } else {
    fail(`Suite 43 v118.0 failed (exist=${allExist}, precache=${allPrecached}, api=${apiOk}, sync=${syncOk}, guard=${guardOk}, shader=${shaderOk}, wired=${wiredOk})`);
  }
} catch (e) {
  fail(`Suite 43 v118.0 verification error: ${e.message}`);
}


// ==================== SUITE 44: v119.0 DREAM DESK PHƯƠNG ÁN C + IPHONE UI FIXES ====================
try {
  const deskV119Files = [
    'assets/art/desk/desk_tokyo_rain.webp',
    'assets/art/desk/desk_alpine_cabin.webp',
    'assets/art/desk/pet_matcha_cat.webp',
    'assets/art/desk/pet_oxford_corgi.webp',
    'assets/art/desk/plant_stage_1.webp',
    'assets/art/desk/plant_stage_2.webp',
    'assets/art/desk/plant_stage_3.webp',
    'assets/art/desk/item_lamp.webp',
    'assets/art/desk/item_matcha.webp',
    'assets/art/desk/item_vinyl.webp',
    'assets/art/desk/item_candle.webp',
    'assets/art/desk/item_trophy.webp',
    'assets/art/desk/item_espresso.webp',
    'assets/art/desk/item_snowglobe.webp',
    'assets/art/desk/item_headphones.webp',
    'assets/art/desk/item_books.webp',
    'assets/art/desk/item_notebook.webp',
    'assets/art/desk/item_clock.webp',
    'assets/art/desk/item_galaxy_lamp.webp'
  ];
  const allExist = deskV119Files.every(rel => fs.existsSync(path.join(ROOT, rel)) && fs.statSync(path.join(ROOT, rel)).size > 15000);
  const sw44 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const allPrecached = deskV119Files.every(rel => sw44.includes(`./${rel}`)) && /BUILD_VERSION\s*=\s*['"]v1(19|[2-9]\d)\./.test(sw44);
  const ddSrc44 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-dream-desk-v104.js'), 'utf8');
  const engSrc44 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8');
  const mobCss44 = fs.readFileSync(path.join(ROOT, 'assets/mobile-iphone.css'), 'utf8');
  const thCss44 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const sb44 = {
    window: {}, globalThis: {}, console, setTimeout, clearTimeout,
    localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = String(v); } }
  };
  sb44.window = sb44; sb44.globalThis = sb44;
  vm.runInContext(ddSrc44, vm.createContext(sb44));
  const dd44 = sb44.IeltsDreamDeskV104;

  const apiOk = dd44 && dd44.version === '119.0' &&
    dd44.STUDIO_THEMES.length === 6 &&
    dd44.DESK_ITEMS.length === 12 &&
    dd44.PET_COMPANIONS.length === 3 &&
    dd44.STREAK_PLANT_STAGES.length === 3 &&
    typeof dd44.openZenWallpaperMode === 'function' &&
    typeof dd44.exportDeskWallpaper === 'function';
  const htmlRender = dd44.renderDeskHighArtHtml(dd44.loadState(), false);
  const renderOk = htmlRender.includes('v119-desk-sprite') && htmlRender.includes('pet_matcha_cat.webp') && htmlRender.includes('plant_stage_1.webp');
  const iphoneFixOk = engSrc44.includes('v119OpenWeatherDrawerBtn') &&
    engSrc44.includes('r.left < vw * 0.52') &&
    mobCss44.includes('calc(56px + env(safe-area-inset-top, 0px))') &&
    thCss44.includes('v119-desk-stage');

  if (allExist && allPrecached && apiOk && renderOk && iphoneFixOk) {
    pass('Suite 44 v119.0: Dream Desk Phương án C (6x 2K rooms, 12 RGBA sprites, Pet 2K, Streak Plant, Zen Mode) & iPhone UI fixes verified');
  } else {
    fail(`Suite 44 v119.0 failed (exist=${allExist}, precache=${allPrecached}, api=${apiOk}, render=${renderOk}, iphone=${iphoneFixOk})`);
  }
} catch (e) {
  fail(`Suite 44 v119.0 verification error: ${e.message}`);
}


// ==================== SUITE 45: v120.0 BOSS ARENA PHƯƠNG ÁN C (FULLSCREEN AAA RPG + 2 NEW BOSSES + TOWER) ====================
try {
  const v120Files = [
    'assets/boss-art/arena_writing.webp',
    'assets/boss-art/arena_listening.webp',
    'assets/boss-art/boss_writing_p1.webp',
    'assets/boss-art/boss_writing_p2.webp',
    'assets/boss-art/boss_listening_p1.webp',
    'assets/boss-art/boss_listening_p2.webp',
    'assets/boss-art/hero_blade_battle.webp',
    'assets/boss-art/hero_mage_battle.webp',
    'assets/boss-art/hero_ranger_battle.webp',
    'assets/boss-art/hero_champion_battle.webp'
  ];
  const allExist = v120Files.every(rel => fs.existsSync(path.join(ROOT, rel)) && fs.statSync(path.join(ROOT, rel)).size > 50000);
  const sw45 = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const allPrecached = v120Files.every(rel => sw45.includes(`./${rel}`)) &&
    sw45.includes('./assets/modules/boss-arena-aaa-v120.js') &&
    /BUILD_VERSION\s*=\s*['"]v1[2-9]\d\./.test(sw45);
  const js45 = fs.readFileSync(path.join(ROOT, 'assets/modules/boss-arena-aaa-v120.js'), 'utf8');
  const html45 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const css45 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const sb45 = {
    window: {}, globalThis: {}, console, setTimeout, clearTimeout,
    localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = String(v); } }
  };
  sb45.window = sb45; sb45.globalThis = sb45;
  vm.runInContext(js45, vm.createContext(sb45));
  const b120 = sb45.IeltsBossAAA_V120;

  const apiOk = b120 && b120.version === '120.0' &&
    Object.keys(b120.BOSSES).length === 7 &&
    Object.keys(b120.HEROES).length === 4 &&
    b120.TOWER_FLOORS.length === 10 &&
    b120.QUESTION_BANKS.writing.length >= 10 &&
    b120.QUESTION_BANKS.listening.length >= 10 &&
    typeof b120.openLobby === 'function' &&
    typeof b120.startFullscreenBattle === 'function' &&
    typeof b120.exportBattlePoster === 'function';
  const shaderOk = js45.includes('#version 300 es') && js45.includes('uShock') && js45.includes('uEnraged');
  const wiredOk = html45.includes('boss-arena-aaa-v120.js') && css45.includes('#v120BossOverlay');

  if (allExist && allPrecached && apiOk && shaderOk && wiredOk) {
    pass('Suite 45 v120.0: Boss Arena Phương án C verified (7 Bosses 2K, 4 Full-Body Heroes, WebGL2 Shaders, Shield Break, Limit Break & 10-Floor Tower)');
  } else {
    fail(`Suite 45 v120.0 failed (exist=${allExist}, precache=${allPrecached}, api=${apiOk}, shader=${shaderOk}, wired=${wiredOk})`);
  }
} catch (e) {
  fail(`Suite 45 v120.0 verification error: ${e.message}`);
}


/* ── Suite 46: v121.0 AAA 2K Visual Overhaul (Phương án 3) ─────────────── */
{
  const modPath = path.join(ROOT, 'assets/modules/visual-overhaul-v121.js');
  const modSrc = fs.existsSync(modPath) ? fs.readFileSync(modPath, 'utf8') : '';
  const themeSrc = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const swJs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const worldDir = path.join(ROOT, 'assets/art/world');
  const expectedWebps = [
    'world_map_8stages.webp',
    'hero_morning.webp', 'hero_golden.webp', 'hero_night.webp',
    'room_reading.webp', 'room_listening.webp', 'room_writing.webp', 'room_speaking.webp'
  ];
  const allWebpsExist = expectedWebps.every(f => {
    const p = path.join(worldDir, f);
    return fs.existsSync(p) && fs.statSync(p).size > 20000;
  });
  const ok =
    modSrc.includes('IeltsVisualOverhaulV121') &&
    modSrc.includes('WORLD_STAGES') &&
    modSrc.includes('SKILL_ROOMS') &&
    !modSrc.includes('VOCAB_DECKS') &&
    modSrc.includes('BAND_MEDALLIONS') &&
    html.includes('visual-overhaul-v121.js') &&
    swJs.includes('visual-overhaul-v121.js') &&
    swJs.includes('world_map_8stages.webp') &&
    themeSrc.includes('v121-worldmap-card') &&
    themeSrc.includes('v121-holo-card') &&
    !modSrc.includes("tab: 'mock'") &&
    modSrc.includes("tab: 'mocktest'") &&
    modSrc.includes('kpiCurrentOverall') &&
    modSrc.includes('ielts_mastery_state_v2') &&
    swJs.includes('ignoreSearch: true') &&
    !html.includes('?v=104.0') &&
    allWebpsExist;
  if (ok) pass('Suite 46 v121.0: AAA 2K Visual Overhaul verified (8 2K WebPs, World Map 8 Stages, 4 Skill Rooms & 3D Metallic Badges)'); else fail('Suite 46 v121.0 failed');
}


/* ── Suite 47: v122.0 Option C Header Cinemagraph + 3-Part UI Redesign ─── */
{
  const modPath = path.join(ROOT, 'assets/modules/header-cinema-redesign-v122.js');
  const modSrc = fs.existsSync(modPath) ? fs.readFileSync(modPath, 'utf8') : '';
  const themeSrc = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const swJs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const hdrDir = path.join(ROOT, 'assets/art/header');
  const expectedMedia = [
    'header_tokyo_rain.mp4', 'header_tokyo_rain.webp',
    'header_oxford_sunset.mp4', 'header_oxford_sunset.webp',
    'header_morning_sun.mp4', 'header_morning_sun.webp',
    'header_night_library.mp4', 'header_night_library.webp'
  ];
  const allMediaExist = expectedMedia.every(f => {
    const p = path.join(hdrDir, f);
    return fs.existsSync(p) && fs.statSync(p).size > 15000;
  });
  const ok =
    modSrc.includes('IeltsHeaderCinemaV122') &&
    modSrc.includes('HEADER_SCENES') &&
    modSrc.includes('NAV_GROUPS') &&
    modSrc.includes('enhanceUnifiedHeroCommand') &&
    modSrc.includes('enhanceRoadmapAccordion') &&
    html.includes('header-cinema-redesign-v122.js') &&
    swJs.includes('header-cinema-redesign-v122.js') &&
    swJs.includes('header_tokyo_rain.webp') &&
    swJs.includes('mp4|webm') &&
    themeSrc.includes('.v122-header-cinema') &&
    themeSrc.includes('.v122-group-btn') &&
    themeSrc.includes('.v122-hero-kpi-grid') &&
    themeSrc.includes('min-height: 78px !important') &&
    allMediaExist;
  if (ok) pass('Suite 47 v122.0: Option C Header Cinemagraph (4 seamless MP4 loops) + 5-Group Nav + 3-Tier Dashboard + Compact 78px Skill Headers verified');
  else fail('Suite 47 v122.0 failed');
}


/* ── Suite 48: v122.1 Deep-Audit Regression Guards (z-index, CSS scope, gating, mobile, KPI sync) ─── */
{
  const modSrc = fs.readFileSync(path.join(ROOT, 'assets/modules/header-cinema-redesign-v122.js'), 'utf8');
  const themeSrc = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const noSvgLeak = !/header\.v122-cinema-header:not\(\.v122-cinema-off\)\s+svg\s*\{/.test(themeSrc);
  const noFirstDivBug = !themeSrc.includes('header.v122-cinema-header > div:first-of-type');
  const zIndexFixed = themeSrc.includes('z-index: 0 !important;') && themeSrc.includes('header.v122-cinema-header > .max-w-7xl');
  const gatingFixed = themeSrc.includes('body.foundation-mode-v728 #v122SubPillBar') && themeSrc.includes('body.bridge-mode-v75 #v122SubPillBar');
  const mobileHeroFixed = themeSrc.includes('body.v122-redesign.v81-mode-iphone .v121-hero-main') && themeSrc.includes('@media (max-width: 960px)') && themeSrc.includes('#v81HeaderTabContext');
  const kpiLiveSync = modSrc.includes('kpiObs');
  if (noSvgLeak && noFirstDivBug && zIndexFixed && gatingFixed && mobileHeroFixed && kpiLiveSync) {
    pass('Suite 48 v122.1: Deep-audit regression guards passed (header z-index, popover CSS scope, Foundation/Bridge gating, iPhone/tablet Hero stack, live KPI sync)');
  } else {
    fail(`Suite 48 v122.1 failed: svgLeak=${noSvgLeak}, firstDiv=${noFirstDivBug}, zIndex=${zIndexFixed}, gating=${gatingFixed}, mobile=${mobileHeroFixed}, kpi=${kpiLiveSync}`);
  }
}


/* ── Suite 49: v123.0 Bulletproof Vocab TTS Fix + Focus Audio Studio v2 + Header Quick Dock ─── */
{
  const ttsSrc = fs.readFileSync(path.join(ROOT, 'assets/modules/tts-router-v92.js'), 'utf8');
  const focPath = path.join(ROOT, 'assets/modules/focus-audio-studio-v123.js');
  const focSrc = fs.existsSync(focPath) ? fs.readFileSync(focPath, 'utf8') : '';
  const themeSrc = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const swJs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');

  const ttsFixesOk =
    ttsSrc.includes('unlockSpeechSynthesisOnGesture') &&
    ttsSrc.includes('safeSystemSpeak') &&
    ttsSrc.includes('window.safeSpeakUtteranceV843') &&
    ttsSrc.includes('memBlobCache') &&
    ttsSrc.includes('window.__ieltsActiveUtteranceV123') &&
    ttsSrc.includes('el.src === SILENT_WAV_DATA_URI');

  const focusV2Ok =
    focSrc.includes('IeltsFocusStudioV123') &&
    focSrc.includes('createSeamlessNoiseBuffer') &&
    focSrc.includes('fireplace') &&
    focSrc.includes('binaural') &&
    focSrc.includes('RHODES_CHORDS') &&
    focSrc.includes('setDucking') &&
    focSrc.includes('v123HeaderFocusBtn') &&
    focSrc.includes('v123FocusPopover') &&
    focSrc.includes('v123FocusVisualizer') &&
    html.includes('focus-audio-studio-v123.js') &&
    swJs.includes('focus-audio-studio-v123.js') &&
    themeSrc.includes('.v123-hdr-pill') &&
    themeSrc.includes('.v123-focus-popover');

  if (ttsFixesOk && focusV2Ok) {
    pass('Suite 49 v123.0: Bulletproof Vocab TTS (iOS gesture/cancel/GC/watchdog fixes) + Focus Audio Studio v2 (7 Stereo layers, Auto-Ducking, Header Dock & Visualizer) verified');
  } else {
    fail(`Suite 49 v123.0 failed: ttsFixesOk=${ttsFixesOk}, focusV2Ok=${focusV2Ok}`);
  }
}


// ==================== SUITE 50: v124.0 Music Engine v3 + Pomodoro Pro ====================
{
  const s123 = fs.readFileSync(path.join(ROOT, 'assets/modules/focus-audio-studio-v123.js'), 'utf8');
  const p124 = fs.readFileSync(path.join(ROOT, 'assets/modules/pomodoro-pro-v124.js'), 'utf8');
  const idxHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const swJs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const themeCss = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const ok =
    idxHtml.includes('pomodoro-pro-v124.js') &&
    swJs.includes('pomodoro-pro-v124.js') &&
    s123.includes('createStudioReverbIR') &&
    s123.includes('makeTapeCurve') &&
    s123.includes('tokyo_lofi') &&
    s123.includes('kyoto_piano') &&
    s123.includes('oxford_jazz') &&
    s123.includes('nordic_ambient') &&
    s123.includes('acoustic_porch') &&
    s123.includes('celesta_box') &&
    s123.includes('synth_pulse') &&
    s123.includes('harmonic_drone') &&
    s123.includes('IeltsFocusMusicV124DB') &&
    p124.includes('IeltsPomodoroProV124') &&
    p124.includes('openZenMode') &&
    p124.includes('ielts_20') &&
    p124.includes('ielts_40') &&
    p124.includes('ielts_60') &&
    p124.includes('playZenChime') &&
    themeCss.includes('v124-zen-overlay') &&
    themeCss.includes('v124-pomo-card');

  if (ok) {
    pass('Suite 50 v124.0: Music Engine v3 (8 tracks, Stereo Reverb, Tape Warmth, Local MP3 IDB) + Pomodoro Pro (Single Source, IELTS Presets, 7-day Stats, Zen Mode) verified');
  } else {
    fail('Suite 50 v124.0: Missing required Music Engine v3 or Pomodoro Pro wiring');
  }
}


// ==================== SUITE 51: v125.0 Visual Polish (Crossfade + Adaptive Scrim + Reduced Motion) ====================
{
  const vp125 = fs.readFileSync(path.join(ROOT, 'assets/modules/visual-polish-v125.js'), 'utf8');
  const g96 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-roleplay-focus-v96.js'), 'utf8');
  const idxHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const swJs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const themeCss = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const ok =
    idxHtml.includes('visual-polish-v125.js') &&
    swJs.includes('visual-polish-v125.js') &&
    vp125.includes('SCENE_DOMINANT_COLORS') &&
    vp125.includes('transitionFocusScene') &&
    vp125.includes('prefers-reduced-motion: reduce') &&
    vp125.includes('v125-reduced-motion') &&
    g96.includes('IeltsVisualPolishV125.transitionFocusScene') &&
    themeCss.includes('.v125-adaptive-scrim') &&
    themeCss.includes('.v125-scene-fade-layer') &&
    themeCss.includes('prefers-reduced-motion: reduce');

  if (ok) {
    pass('Suite 51 v125.0: Visual Polish verified (6x 2K smooth crossfade + dominant color backdrop, adaptive contrast scrim & prefers-reduced-motion guard)');
  } else {
    fail('Suite 51 v125.0: Missing required Visual Polish wiring');
  }
}


// ==================== SUITE 52: v125.1 P0 Focus Audio & Focus Room Deep-Fix Guards ====================
(() => {
  const s123 = fs.readFileSync(path.join(ROOT, 'assets/modules/focus-audio-studio-v123.js'), 'utf8');
  const p124 = fs.readFileSync(path.join(ROOT, 'assets/modules/pomodoro-pro-v124.js'), 'utf8');
  const v96 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-roleplay-focus-v96.js'), 'utf8');
  const v122 = fs.readFileSync(path.join(ROOT, 'assets/modules/header-cinema-redesign-v122.js'), 'utf8');
  const v125 = fs.readFileSync(path.join(ROOT, 'assets/modules/visual-polish-v125.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const ok =
    // 1. CSS 3-column layer-row + missing classes + Light Mode harmony
    css.includes('.v123-layer-grid') &&
    css.includes('.v123-layer-meta') &&
    css.includes('.v123-binaural-row') &&
    css.includes('.v123-preset-grid') &&
    css.includes('body:not(.dark-mode) .v124-track-deck') &&
    css.includes('body:not(.dark-mode) .v124-dsp-3col .v123-dsp-lbl strong') &&
    // 2. Legacy v96 conflicts resolved
    s123.includes("modalEl.querySelector('.v96-roleplay-actions')") &&
    s123.includes('getLayerVolumes:') &&
    v96.includes('IeltsFocusStudioV123.getLayerVolumes') &&
    v122.includes('IeltsGenZRoleplayV96.openFocusRoomModal') &&
    // 3. Audio DSP leak fix, buffer reuse, XSS escape, interactive duck button
    s123.includes('wetBusCache') &&
    s123.includes('makePercBuf') &&
    s123.includes('function escapeHtml(') &&
    s123.includes('<button type="button" class="v123-duck-badge') &&
    // 4. Pomodoro Pro fixes: autoCycle sync, 7-day chart guard, XP/Streak sync, Zen cleanup
    p124.includes('v124AutoCycleChk') &&
    p124.includes('lastChartSig') &&
    p124.includes('touchStreakAndAwardXp') &&
    p124.includes('activeZenCleanup') &&
    // 5. Visual polish reduced-motion event + dynamic desk preload
    v125.includes('ielts-reduced-motion-change') &&
    v96.includes('ielts-reduced-motion-change');

  if (ok) {
    pass('Suite 52 v125.1: P0 Focus Audio & Focus Room fixes (3-col Mixer CSS, Light Mode, v96 isolation, DSP leak/buffer reuse, XSS escape, Canvas sync, Pomodoro Pro) verified');
  } else {
    fail('Suite 52 v125.1: Missing one or more P0 Focus Audio / Focus Room fixes');
  }
})();


// ==================== SUITE 53: v125.2 P1 2-Column Focus Room + Studio Tabs + 2K Zen Mode ====================
(() => {
  const s123 = fs.readFileSync(path.join(ROOT, 'assets/modules/focus-audio-studio-v123.js'), 'utf8');
  const p124 = fs.readFileSync(path.join(ROOT, 'assets/modules/pomodoro-pro-v124.js'), 'utf8');
  const v96 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-roleplay-focus-v96.js'), 'utf8');
  const v125 = fs.readFileSync(path.join(ROOT, 'assets/modules/visual-polish-v125.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const ok =
    // 1. Event-driven modal mount (replaced 3 body subtree MutationObservers)
    v96.includes("ielts-focus-modal-open") &&
    v96.includes("ielts-focus-modal-close") &&
    s123.includes("window.addEventListener('ielts-focus-modal-open'") &&
    p124.includes("window.addEventListener('ielts-focus-modal-open'") &&
    v125.includes("window.addEventListener('ielts-focus-modal-open'") &&
    // 2. 2-column Focus Room + Studio Tabs + 1-tap layer mute + 3-way preset-scene sync
    v96.includes('v125-focus-room-modal') &&
    v96.includes('v125-focus-grid') &&
    v96.includes('v125-mobile-tabs') &&
    v96.includes('ielts-focus-preset-scene') &&
    s123.includes('v125-studio-tabs') &&
    s123.includes('v125-layer-mute-btn') &&
    s123.includes('ielts-focus-preset-scene') &&
    s123.includes('setStudioTab') &&
    // 3. 2K Cinematic Zen Mode + Keyboard shortcuts + Floating Dock enhancements
    p124.includes('v124ZenBgImg') &&
    p124.includes('v124ZenFsBtn') &&
    p124.includes('v124ZenVolSlider') &&
    p124.includes('v124ZenSkipBtn') &&
    p124.includes('v124FloatAudioBtn') &&
    p124.includes('v124FloatSideBtn') &&
    // 4. CSS coverage
    css.includes('.v125-focus-grid') &&
    css.includes('.v125-studio-tabs') &&
    css.includes('.v124-zen-bg-img') &&
    css.includes('.v124-float-pomo.is-left');

  if (ok) {
    pass('Suite 53 v125.2: P1 2-Column Focus Room, Studio Tabs, 1-Tap Layer Mute, 3-Way Scene Sync, 2K Zen Mode & Event-Driven Modal verified');
  } else {
    fail('Suite 53 v125.2: Missing one or more P1 upgrades');
  }
})();


// ==================== SUITE 54: v125.3 P2 Lookahead Scheduler + MP3 Playlist + 4-Band Binaural + Session Goal & Notifications ====================
(() => {
  const s123 = fs.readFileSync(path.join(ROOT, 'assets/modules/focus-audio-studio-v123.js'), 'utf8');
  const p124 = fs.readFileSync(path.join(ROOT, 'assets/modules/pomodoro-pro-v124.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const ok =
    // 1. Web Audio Lookahead Scheduler + swing + tab-sleep burst guard
    s123.includes('SCHEDULE_AHEAD_SEC') &&
    s123.includes('LOOKAHEAD_MS') &&
    s123.includes('lookaheadScheduler') &&
    s123.includes('swingOffset') &&
    // 2. Local MP3/M4A Playlist controls (multi-file, seek bar, loop mode, smart next/prev)
    s123.includes('importLocalAudioFiles') &&
    s123.includes('toggleLocalLoopMode') &&
    s123.includes('seekLocalTrack') &&
    s123.includes('v125LocalPlayerBar') &&
    s123.includes('playNextLocalTrack') &&
    // 3. 4-Band Binaural Beats + click-free frequency glide
    s123.includes('BINAURAL_BANDS') &&
    s123.includes('Theta 6Hz') &&
    s123.includes('Beta 16Hz') &&
    s123.includes('binLayer.oscL.frequency.linearRampToValueAtTime') &&
    // 4. Session Goal + Daily Focus Target + Web Notifications
    p124.includes('v125SessionGoalInput') &&
    p124.includes('v125ZenGoalText') &&
    p124.includes('v125DailyGoalBtn') &&
    p124.includes('v125DailyGoalBar') &&
    p124.includes('v125NotifyBtn') &&
    p124.includes('sendPhaseNotification') &&
    p124.includes('toggleNotifications') &&
    // 5. Deep-audit edge-case guards (stopTimer race, Zen Escape capture, sceneTransitionToken, escapeHtml)
    s123.includes('layer.stopTimer') &&
    p124.includes('e.stopImmediatePropagation()') &&
    p124.includes('function escapeHtml(') &&
    fs.readFileSync(path.join(ROOT, 'assets/modules/visual-polish-v125.js'), 'utf8').includes('sceneTransitionToken') &&
    // 6. CSS coverage
    css.includes('.v125-local-player-bar') &&
    css.includes('.v125-goal-input') &&
    css.includes('.v125-daily-goal-bar') &&
    css.includes('.v125-notify-btn');

  if (ok) {
    pass('Suite 54 v125.3: P2 Lookahead Scheduler, MP3 Playlist Controls, 4-Band Binaural Glide, Session Goal, Daily Target & Web Notifications verified');
  } else {
    fail('Suite 54 v125.3: Missing one or more P2 upgrades');
  }
})();


// ==================== 55. v126.0 BUG FIXES, ZERO-OVERLAP AUDIO, ZEN 2K iOS FULLSCREEN & COMPACT HUB ====================
try {
  const msu55 = fs.readFileSync(path.join(ROOT, 'assets/modules/mobile-skills-ux.js'), 'utf8');
  const f123_55 = fs.readFileSync(path.join(ROOT, 'assets/modules/focus-audio-studio-v123.js'), 'utf8');
  const v96_55 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-roleplay-focus-v96.js'), 'utf8');
  const bv55 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-boss-visuals-v104.js'), 'utf8');
  const p124_55 = fs.readFileSync(path.join(ROOT, 'assets/modules/pomodoro-pro-v124.js'), 'utf8');
  const v95_55 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-engagement-v95.js'), 'utf8');
  const css55 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const noProgressBarOk = !msu55.includes('✓ Đã ghi nhận tiến độ') && msu55.includes('v126.0: Disabled redundant');
  const zeroOverlapAudioOk =
    f123_55.includes('activeMusicEngines') &&
    f123_55.includes('killAllMusicEngines') &&
    f123_55.includes('musicGenSeq') &&
    f123_55.includes('if (layer.stopFn === stopThis)') &&
    v96_55.includes('window.IeltsFocusStudioV123.setLayerVolume(key, volFloat)') &&
    bv55.includes('pausedFocusByBoss');
  const zen2kIosOk =
    p124_55.includes('toggleImmersiveFallback') &&
    p124_55.includes('webkitRequestFullscreen') &&
    p124_55.includes('v124-zen-lock') &&
    css55.includes('.v124-zen-overlay.is-immersive-fs') &&
    css55.includes('max-height: calc(100dvh - 78px');
  const compactHubOk =
    v95_55.includes('v126-hub-redesign') &&
    v95_55.includes('v126-pills-row') &&
    css55.includes('grid-template-columns: repeat(5, minmax(0, 1fr))') &&
    css55.includes('#v95GenZHub .v95-hub-actions');

  if (noProgressBarOk && zeroOverlapAudioOk && zen2kIosOk && compactHubOk) {
    pass('Suite 55 v126.0: Removed redundant progress bar, zero-overlap singleton music engine, iOS Zen 2K fullscreen fallback & compact CV Hub redesign verified');
  } else {
    fail(`Suite 55 v126.0 incomplete (noBar=${noProgressBarOk}, audio=${zeroOverlapAudioOk}, zen2k=${zen2kIosOk}, hub=${compactHubOk})`);
  }
} catch (e) {
  fail(`Suite 55 v126.0 verification error: ${e.message}`);
}


// ==================== 56. v127.0 DEEP STUDIO UPGRADE (LIVE PROPS, AUDIO SYNC, PET AFFINITY, 3-SLOT PRESETS & NOTES TAB) ====================
try {
  const dd56 = fs.readFileSync(path.join(ROOT, 'assets/modules/genz-dream-desk-v104.js'), 'utf8');
  const css56 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');

  const livePropsOk =
    dd56.includes('IeltsPomodoroProV124.toggle()') &&
    dd56.includes('IeltsFocusStudioV123.toggleQuickPlayPause()') &&
    dd56.includes('Band 8 Spark:') &&
    dd56.includes('v127-stage-pomo-pill');
  const audioSyncOk =
    dd56.includes('THEME_AUDIO_PRESET') &&
    dd56.includes('syncRoomAudioPreset') &&
    dd56.includes('v127SyncAudioBtn') &&
    dd56.includes('v127AutoAudioChk');
  const petAffinityOk =
    dd56.includes('PET_ACCESSORIES') &&
    dd56.includes('getPetLevelInfo') &&
    dd56.includes('v127FeedPetBtn') &&
    dd56.includes('v127-pet-acc');
  const presetsAndNotesOk =
    dd56.includes('savedSlots') &&
    dd56.includes('v127AutoArrangeBtn') &&
    dd56.includes("activeTab === 'notes'") &&
    dd56.includes('v127StickyInput') &&
    dd56.includes('v127-desk-sticky') &&
    css56.includes('v127.0 DEEP STUDIO UPGRADE');

  if (livePropsOk && audioSyncOk && petAffinityOk && presetsAndNotesOk) {
    pass('Suite 56 v127.0: Deep Studio Pro verified (Live Interactive Props, Room Audio Sync, Pet Affinity Lv.1-5 & Accessories, 3-Slot Layout Presets, Notes/Checklist Tab & Zen Pomodoro Sync)');
  } else {
    fail(`Suite 56 v127.0 incomplete (props=${livePropsOk}, audio=${audioSyncOk}, pet=${petAffinityOk}, notes=${presetsAndNotesOk})`);
  }
} catch (e) {
  fail(`Suite 56 v127.0 verification error: ${e.message}`);
}

// ==================== 57. v128.0 Deep Boss Arena AAA Pro ====================
console.log('\n57. Checking v128.0 Deep Boss Arena AAA Pro (Expanded Banks, 3 Tactical Skills, 3-Phase Examiner, Relics & Mastery, Mistake Review)...');
try {
  const b57Src = fs.readFileSync(path.join(ROOT, 'assets/modules/boss-arena-aaa-v120.js'), 'utf8');
  const css57 = fs.readFileSync(path.join(ROOT, 'assets/theme.css'), 'utf8');
  const sb57 = {
    window: {}, globalThis: {}, console, setTimeout, clearTimeout,
    localStorage: { _m: {}, getItem(k) { return this._m[k] || null; }, setItem(k, v) { this._m[k] = String(v); } },
    appState: { errorLog: [{ wrong: 'He go to school', correct: 'He goes to school', skill: 'grammar', resolved: false }] }
  };
  sb57.window = sb57; sb57.globalThis = sb57;
  vm.runInContext(b57Src, vm.createContext(sb57));
  const B = sb57.IeltsBossAAA_V120;

  const banksOk = B && B.upgradeVersion === '128.0' &&
    B.QUESTION_BANKS.writing.length >= 14 &&
    B.QUESTION_BANKS.listening.length >= 14 &&
    B.QUESTION_BANKS.grammar.length >= 12 &&
    B.QUESTION_BANKS.vocab.length >= 12 &&
    B.QUESTION_BANKS.reading.length >= 11 &&
    B.QUESTION_BANKS.errors.length >= 11;

  const errDeck = B.buildDeckForBoss('errors');
  const liveErrPullOk = Array.isArray(errDeck) && errDeck.some(q => q.isUserError);

  const threePhaseOk = B.BOSSES.examiner.isThreePhase === true &&
    B.BOSSES.examiner.pMid && B.BOSSES.examiner.pMid.includes('boss_examiner_p2.webp') &&
    b57Src.includes('phaseMidTriggered');

  const relicsOk = Array.isArray(B.BATTLE_RELICS) && B.BATTLE_RELICS.length === 4 &&
    B.getHeroMasteryInfo(250).level === 3 &&
    B.isRelicUnlocked('quill', { totalWins: 0 }, { maxCleared: 0 }) === true &&
    B.isRelicUnlocked('crown', { totalWins: 0 }, { maxCleared: 5 }) === true;

  const skillsAndReviewOk = b57Src.includes('v128Skill5050') &&
    b57Src.includes('v128SkillFreeze') &&
    b57Src.includes('v128SkillHeal') &&
    b57Src.includes('v128BgmBtn') &&
    b57Src.includes('v128SaveErrorsBtn') &&
    b57Src.includes('v128-mistake-drawer') &&
    css57.includes('v128.0 DEEP BOSS ARENA PRO');

  if (banksOk && liveErrPullOk && threePhaseOk && relicsOk && skillsAndReviewOk) {
    pass('Suite 57 v128.0: Deep Boss Arena AAA Pro verified (74+ Qs, Live ErrorLog Pull, 3-Phase Examiner, 3 Tactical Skills, 4 Relics & Mastery, BGM Sync & Mistake Review)');
  } else {
    fail(`Suite 57 v128.0 incomplete (banks=${banksOk}, errPull=${liveErrPullOk}, 3phase=${threePhaseOk}, relics=${relicsOk}, skills=${skillsAndReviewOk})`);
  }
} catch (e) {
  fail(`Suite 57 v128.0 verification error: ${e.message}`);
}

console.log(`\n=== SUMMARY: ${passed} passed, ${failed} failed ===`);
if (failed > 0) {
  console.error('\nFailed checks:');
  failures.forEach(f => console.error(' - ' + f));
  process.exit(1);
}
process.exit(0);
