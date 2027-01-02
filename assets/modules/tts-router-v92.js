/**
 * IELTS Mastery Studio v92.2 — Multi-Tier Neural TTS Router
 * Scope: Vocabulary, example sentences, Speaking examiner, Shadowing, Dictation,
 *        Pre-IELTS, and Listening fallback when no offline MP3 file exists.
 *
 * Priority chain:
 *   1. IndexedDB Audio Cache (ielts_tts_cache_v92, LRU cap 40MB / 600 clips)
 *   2. Edge-TTS Proxy (default when online & proxy URL configured) -> cached to IDB
 *      + Circuit Breaker (2 consecutive errors -> skip Edge-TTS for 5 min -> 0ms fallback to Piper)
 *   3. Piper TTS WASM (dedicated Web Worker with timeout & seamless main-thread fallback) -> cached to IDB
 *   4. System Web Speech API (window.speechSynthesis) as final safety net
 *
 * v92.2 Hardening & Optimizations:
 *   - Sentence-level streaming chunker for long texts (>500 chars) with automatic next-chunk prefetch
 *     (eliminates 1500-char truncation & slashes time-to-first-audio on Speaking Part 2 samples)
 *   - Lightweight cached IDB stats (zero full-store Blob getAll() on every word tap)
 *   - Clean separation of synthesis vs playback errors (autoplay NotAllowedError never wastes Piper CPU)
 *   - 30s stall timeout on Piper Worker (auto-reset on download progress)
 */
(function initIeltsTtsRouterV92() {
  'use strict';

  if (window.IeltsTtsRouterV92) return;

  const CFG_KEY = 'ielts_tts_router_cfg_v92';
  const DB_NAME = 'ielts_tts_cache_v92';
  const DB_VERSION = 1;
  const STORE_NAME = 'clips';
  const MAX_CACHE_BYTES = 40 * 1024 * 1024; // 40 MB LRU cap (iOS Safari safe)
  const MAX_CACHE_ITEMS = 600;
  const EDGE_TIMEOUT_MS = 7500;
  const DICT_FAST_FAIL_MS = 1200;
  const SHORT_EDGE_TIMEOUT_MS = 1800;
  const dictMissSet = new Set();
  const PIPER_WORKER_TIMEOUT_MS = 30000;
  const CHUNK_TARGET_LEN = 480;
  const CB_FAIL_THRESHOLD = 2;
  const CB_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes
  const PIPER_CDN_ESM = 'https://cdn.jsdelivr.net/npm/@mintplex-labs/piper-tts-web@1.0.4/+esm';
  const PIPER_WORKER_URL = './assets/modules/tts-piper-worker.js';
  const SILENT_WAV_DATA_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  const EDGE_VOICES = {
    'en-GB': { female: 'en-GB-SoniaNeural', male: 'en-GB-RyanNeural' },
    'en-US': { female: 'en-US-JennyNeural', male: 'en-US-GuyNeural' },
    'en-AU': { female: 'en-AU-NatashaNeural', male: 'en-AU-WilliamNeural' },
  };

  const PIPER_VOICES = {
    'en-GB': { female: 'en_GB-alba-medium', male: 'en_GB-alan-medium' },
    'en-US': { female: 'en_US-lessac-medium', male: 'en_US-ryan-medium' },
    'en-AU': { female: 'en_GB-alba-medium', male: 'en_GB-alan-medium' },
  };

  const DEFAULT_PRIORITY = ['dict-native', 'edge-tts', 'piper', 'system'];
  function normalizePriorityOrder(arr) {
    const out = [];
    if (Array.isArray(arr)) {
      for (const id of arr) {
        if (DEFAULT_PRIORITY.includes(id) && !out.includes(id)) out.push(id);
      }
    }
    for (const id of DEFAULT_PRIORITY) {
      if (!out.includes(id)) out.push(id);
    }
    return out;
  }

  const DEFAULT_CFG = {
    mode: 'auto', // 'auto' (Priority queue) | 'piper' (Piper -> System) | 'system'
    proxyUrl: (typeof window.IELTS_EDGE_TTS_PROXY_URL === 'string' && window.IELTS_EDGE_TTS_PROXY_URL.trim())
      ? window.IELTS_EDGE_TTS_PROXY_URL.trim()
      : '',
    dictEnabled: true,
    edgeEnabled: true,
    piperEnabled: true,
    cacheEnabled: true,
    priorityOrder: DEFAULT_PRIORITY.slice(),
  };

  function loadCfg() {
    try {
      const raw = localStorage.getItem(CFG_KEY);
      if (!raw) return { ...DEFAULT_CFG, priorityOrder: DEFAULT_PRIORITY.slice() };
      const parsed = JSON.parse(raw);
      return {
        mode: ['auto', 'piper', 'system'].includes(parsed.mode) ? parsed.mode : DEFAULT_CFG.mode,
        proxyUrl: typeof parsed.proxyUrl === 'string' ? parsed.proxyUrl.trim() : DEFAULT_CFG.proxyUrl,
        dictEnabled: parsed.dictEnabled !== false,
        edgeEnabled: parsed.edgeEnabled !== false,
        piperEnabled: parsed.piperEnabled !== false,
        cacheEnabled: parsed.cacheEnabled !== false,
        priorityOrder: normalizePriorityOrder(parsed.priorityOrder),
      };
    } catch {
      return { ...DEFAULT_CFG, priorityOrder: DEFAULT_PRIORITY.slice() };
    }
  }

  let cfg = loadCfg();
  let lastUsedEngine = 'idle'; // 'cache' | 'edge-tts' | 'piper' | 'system' | 'idle'
  let activeToken = 0;
  let activeAudio = null;
  let activeObjectUrl = null;
  let activeAbort = null;
  let audioUnlocked = false;
  let dbPromise = null;
  let piperModPromise = null;
  let piperWorker = null;
  let piperWorkerFailed = false;
  let piperReqSeq = 0;
  const piperPending = new Map();
  const piperReadyVoices = new Set();
  const prefetchInFlight = new Set();

  // Lightweight cached IDB stats (avoids loading 40MB of Blobs into RAM on every word tap)
  let cachedStats = { count: 0, bytes: 0, dirty: true };

  // Circuit breaker state for Edge-TTS Proxy
  let edgeFailCount = 0;
  let edgeCircuitOpenUntil = 0;

  function emitTtsState(state, detail) {
    try {
      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
        window.dispatchEvent(new CustomEvent('ielts-tts-state', {
          detail: { state, engine: lastUsedEngine || 'system', ...(detail || {}) }
        }));
      }
    } catch (_) {}
  }

  function isEdgeCircuitOpen() {
    return edgeCircuitOpenUntil > Date.now();
  }

  function recordEdgeSuccess() {
    edgeFailCount = 0;
    edgeCircuitOpenUntil = 0;
  }

  function recordEdgeFailure() {
    edgeFailCount += 1;
    if (edgeFailCount >= CB_FAIL_THRESHOLD) {
      edgeCircuitOpenUntil = Date.now() + CB_COOLDOWN_MS;
    }
    syncUiStatus();
  }

  function resetCircuitBreaker() {
    edgeFailCount = 0;
    edgeCircuitOpenUntil = 0;
    syncUiStatus();
  }

  function saveCfg(next) {
    const prevUrl = cfg.proxyUrl;
    const n = next || {};
    cfg = {
      mode: ['auto', 'piper', 'system'].includes(n.mode) ? n.mode : cfg.mode,
      proxyUrl: typeof n.proxyUrl === 'string' ? n.proxyUrl.trim().replace(/\/+$/, '') : cfg.proxyUrl,
      dictEnabled: typeof n.dictEnabled === 'boolean' ? n.dictEnabled : cfg.dictEnabled,
      edgeEnabled: typeof n.edgeEnabled === 'boolean' ? n.edgeEnabled : cfg.edgeEnabled,
      piperEnabled: typeof n.piperEnabled === 'boolean' ? n.piperEnabled : cfg.piperEnabled,
      cacheEnabled: typeof n.cacheEnabled === 'boolean' ? n.cacheEnabled : cfg.cacheEnabled,
      priorityOrder: Array.isArray(n.priorityOrder) ? normalizePriorityOrder(n.priorityOrder) : normalizePriorityOrder(cfg.priorityOrder),
    };
    if (cfg.proxyUrl !== prevUrl || n.resetCircuit) {
      edgeFailCount = 0;
      edgeCircuitOpenUntil = 0;
    }
    try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch {}
    syncUiStatus();
    updateGearTtsIndicator();
    return cfg;
  }

  // ==================== 1. HELPERS, VOICE MAPPING & CHUNKING ====================
  function normalizeAccent(lang) {
    const raw = String(lang || 'en-GB').replace('_', '-').toLowerCase();
    if (raw.startsWith('en-us')) return 'en-US';
    if (raw.startsWith('en-au')) return 'en-AU';
    return 'en-GB';
  }

  function resolveGender(pitch) {
    return (typeof pitch === 'number' && pitch < 0.96) ? 'male' : 'female';
  }

  function resolveEdgeVoice(lang, pitch) {
    const acc = normalizeAccent(lang);
    const g = resolveGender(pitch);
    return (EDGE_VOICES[acc] || EDGE_VOICES['en-GB'])[g];
  }

  function resolvePiperVoice(lang, pitch) {
    const acc = normalizeAccent(lang);
    const g = resolveGender(pitch);
    return (PIPER_VOICES[acc] || PIPER_VOICES['en-GB'])[g];
  }

  function rateToEdgePct(rate) {
    const r = Number(rate);
    if (!Number.isFinite(r) || r <= 0) return '+0%';
    const pct = Math.max(-40, Math.min(40, Math.round((r - 1) * 100)));
    return (pct >= 0 ? '+' : '') + pct + '%';
  }

  function splitIntoTtsChunks(text, maxLen = CHUNK_TARGET_LEN) {
    const clean = String(text || '').trim().replace(/\s+/g, ' ');
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const sentences = clean.match(/[^.!?;]+[.!?;]*\s*/g) || [clean];
    const chunks = [];
    let buf = '';
    for (const rawS of sentences) {
      const s = rawS.trim();
      if (!s) continue;
      if (buf && (buf.length + 1 + s.length) > maxLen) {
        chunks.push(buf);
        buf = s;
      } else {
        buf = buf ? `${buf} ${s}` : s;
      }
      while (buf.length > maxLen * 1.4) {
        let cut = buf.lastIndexOf(' ', maxLen);
        if (cut < Math.floor(maxLen * 0.4)) cut = maxLen;
        chunks.push(buf.slice(0, cut).trim());
        buf = buf.slice(cut).trim();
      }
    }
    if (buf) chunks.push(buf);
    return chunks;
  }

  function hashKey(str) {
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= c + i;
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    return ((h1 >>> 0).toString(16).padStart(8, '0')) + ((h2 >>> 0).toString(16).padStart(8, '0')) + '-' + str.length;
  }

  function buildCacheKey(text, accent, gender, rate) {
    const normText = String(text || '').trim().replace(/\s+/g, ' ');
    const rateBucket = Math.round((Number(rate) || 0.96) * 20) / 20;
    return `v92|${accent}|${gender}|${rateBucket.toFixed(2)}|${hashKey(normText)}`;
  }

  // ==================== 2. INDEXEDDB AUDIO CACHE (LRU) ====================
  function openDb() {
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            const store = db.createObjectStore(STORE_NAME, { keyPath: 'key' });
            store.createIndex('lastUsedAt', 'lastUsedAt', { unique: false });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function idbGet(key) {
    if (!cfg.cacheEnabled) return null;
    const db = await openDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(key);
        req.onsuccess = () => {
          const rec = req.result;
          if (rec && rec.blob) {
            rec.lastUsedAt = Date.now();
            try { store.put(rec); } catch {}
            resolve(rec);
          } else {
            resolve(null);
          }
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function idbPut(key, blob, meta) {
    if (!cfg.cacheEnabled || !blob || !blob.size) return false;
    const db = await openDb();
    if (!db) return false;
    const record = {
      key,
      blob,
      mime: blob.type || meta.mime || 'audio/mpeg',
      engine: meta.engine || 'edge-tts',
      voice: meta.voice || '',
      textPreview: String(meta.text || '').slice(0, 60),
      size: blob.size,
      createdAt: Date.now(),
      lastUsedAt: Date.now(),
    };
    const ok = await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
    if (ok) {
      cachedStats.dirty = true;
      pruneCacheIfNeeded().catch(() => {});
    }
    return ok;
  }

  async function pruneCacheIfNeeded() {
    const db = await openDb();
    if (!db) return;
    const items = await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        if (typeof store.openCursor === 'function') {
          const metaRows = [];
          const req = store.openCursor();
          req.onsuccess = (ev) => {
            const cur = ev.target.result;
            if (cur) {
              const v = cur.value || {};
              metaRows.push({ key: v.key, size: v.size || 0, lastUsedAt: v.lastUsedAt || 0 });
              cur.continue();
            } else {
              resolve(metaRows);
            }
          };
          req.onerror = () => resolve([]);
        } else {
          const req = store.getAll();
          req.onsuccess = () => resolve((req.result || []).map((v) => ({ key: v.key, size: v.size || 0, lastUsedAt: v.lastUsedAt || 0 })));
          req.onerror = () => resolve([]);
        }
      } catch {
        resolve([]);
      }
    });
    let totalBytes = items.reduce((sum, x) => sum + (x.size || 0), 0);
    cachedStats = { count: items.length, bytes: totalBytes, dirty: false };
    if (items.length <= MAX_CACHE_ITEMS && totalBytes <= MAX_CACHE_BYTES) return;
    items.sort((a, b) => (a.lastUsedAt || 0) - (b.lastUsedAt || 0));
    const toDelete = [];
    let count = items.length;
    for (const item of items) {
      if (count <= MAX_CACHE_ITEMS * 0.85 && totalBytes <= MAX_CACHE_BYTES * 0.85) break;
      toDelete.push(item.key);
      totalBytes -= (item.size || 0);
      count--;
    }
    if (!toDelete.length) return;
    await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        toDelete.forEach((k) => store.delete(k));
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
    cachedStats = { count, bytes: Math.max(0, totalBytes), dirty: false };
  }

  async function getCacheStats(forceRefresh = false) {
    if (!forceRefresh && !cachedStats.dirty) {
      return { count: cachedStats.count, bytes: cachedStats.bytes };
    }
    const db = await openDb();
    if (!db) return { count: 0, bytes: 0 };
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        if (typeof store.openCursor === 'function') {
          let count = 0;
          let bytes = 0;
          const req = store.openCursor();
          req.onsuccess = (ev) => {
            const cur = ev.target.result;
            if (cur) {
              count += 1;
              bytes += (cur.value && cur.value.size) || 0;
              cur.continue();
            } else {
              cachedStats = { count, bytes, dirty: false };
              resolve({ count, bytes });
            }
          };
          req.onerror = () => resolve({ count: 0, bytes: 0 });
        } else {
          const req = store.getAll();
          req.onsuccess = () => {
            const rows = req.result || [];
            const bytes = rows.reduce((s, r) => s + (r.size || 0), 0);
            cachedStats = { count: rows.length, bytes, dirty: false };
            resolve({ count: rows.length, bytes });
          };
          req.onerror = () => resolve({ count: 0, bytes: 0 });
        }
      } catch {
        resolve({ count: 0, bytes: 0 });
      }
    });
  }

  async function clearCache() {
    const db = await openDb();
    if (!db) return false;
    const ok = await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
    if (ok) cachedStats = { count: 0, bytes: 0, dirty: false };
    syncUiStatus();
    return ok;
  }

  // ==================== 3. TIER 2: EDGE-TTS PROXY + CIRCUIT BREAKER ====================
  async function fetchEdgeTtsBlob(text, lang, rate, pitch, signal) {
    const url = cfg.proxyUrl;
    if (!url) throw new Error('Edge-TTS proxy URL not configured');
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new Error('Offline');
    }
    const voice = resolveEdgeVoice(lang, pitch);
    const rateStr = rateToEdgePct(rate);
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, EDGE_TIMEOUT_MS);
    const onParentAbort = () => controller.abort();
    if (signal) {
      if (signal.aborted) {
        clearTimeout(timer);
        const abErr = new Error('Aborted');
        abErr.isUserAbort = true;
        throw abErr;
      }
      signal.addEventListener('abort', onParentAbort, { once: true });
    }
    try {
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice, rate: rateStr }),
        signal: controller.signal,
      });
      if (!resp.ok) throw new Error(`Edge-TTS HTTP ${resp.status}`);
      const ct = (resp.headers.get('content-type') || '').toLowerCase();
      const blob = await resp.blob();
      if (!blob || blob.size < 256 || (ct && !ct.includes('audio') && !ct.includes('octet-stream'))) {
        throw new Error('Invalid audio payload from Edge-TTS proxy');
      }
      recordEdgeSuccess();
      return { blob, voice, engine: 'edge-tts' };
    } catch (err) {
      const userAborted = !!(err && err.isUserAbort) || (signal && signal.aborted && !timedOut);
      if (!userAborted) recordEdgeFailure();
      throw err;
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener('abort', onParentAbort);
    }
  }

  // ==================== 4. TIER 3: PIPER TTS WASM (WORKER + TIMEOUT + FALLBACK) ====================
  function getPiperWorker() {
    if (piperWorkerFailed || window.__IELTS_PIPER_MOCK__ || typeof Worker !== 'function') return null;
    if (piperWorker) return piperWorker;
    try {
      const w = new Worker(PIPER_WORKER_URL, { type: 'module' });
      w.addEventListener('message', (ev) => {
        const msg = ev && ev.data ? ev.data : {};
        const pending = piperPending.get(msg.id);
        if (!pending) return;
        if (msg.type === 'progress') {
          if (pending.resetTimer) pending.resetTimer();
          if (pending.onProgress) pending.onProgress(msg.pct);
          return;
        }
        piperPending.delete(msg.id);
        if (pending.timer) clearTimeout(pending.timer);
        if (msg.ok) pending.resolve(msg);
        else pending.reject(new Error(msg.error || 'Piper worker failed'));
      });
      w.addEventListener('error', () => {
        piperWorkerFailed = true;
        try { w.terminate(); } catch {}
        piperWorker = null;
        piperPending.forEach((p) => {
          if (p.timer) clearTimeout(p.timer);
          p.reject(new Error('Piper worker runtime error'));
        });
        piperPending.clear();
      });
      piperWorker = w;
      return w;
    } catch {
      piperWorkerFailed = true;
      return null;
    }
  }

  function callPiperWorker(payload, onProgress) {
    const w = getPiperWorker();
    if (!w) return Promise.reject(new Error('Piper worker unavailable'));
    return new Promise((resolve, reject) => {
      const id = ++piperReqSeq;
      const entry = { resolve, reject, onProgress, timer: null, resetTimer: null };
      entry.resetTimer = () => {
        if (entry.timer) clearTimeout(entry.timer);
        entry.timer = setTimeout(() => {
          if (piperPending.has(id)) {
            piperPending.delete(id);
            reject(new Error('Piper worker timeout'));
          }
        }, PIPER_WORKER_TIMEOUT_MS);
      };
      entry.resetTimer();
      piperPending.set(id, entry);
      try {
        w.postMessage({ ...payload, id });
      } catch (err) {
        if (entry.timer) clearTimeout(entry.timer);
        piperPending.delete(id);
        piperWorkerFailed = true;
        reject(err);
      }
    });
  }

  async function loadPiperModule() {
    if (window.__IELTS_PIPER_MOCK__) return window.__IELTS_PIPER_MOCK__;
    if (!piperModPromise) {
      piperModPromise = import(PIPER_CDN_ESM).catch((err) => {
        piperModPromise = null;
        throw err;
      });
    }
    return piperModPromise;
  }

  async function synthesizePiperBlob(text, lang, pitch) {
    if (!cfg.piperEnabled) throw new Error('Piper fallback disabled');
    const voiceId = resolvePiperVoice(lang, pitch);

    if (!piperWorkerFailed && !window.__IELTS_PIPER_MOCK__ && typeof Worker === 'function') {
      try {
        const res = await callPiperWorker({ type: 'predict', text, voiceId });
        const wavBlob = new Blob([res.buffer], { type: res.mime || 'audio/wav' });
        if (wavBlob.size >= 256) {
          piperReadyVoices.add(voiceId);
          return { blob: wavBlob, voice: voiceId, engine: 'piper' };
        }
      } catch {
        // Seamlessly fall back to main-thread Piper below
      }
    }

    const piper = await loadPiperModule();
    if (!piper || typeof piper.predict !== 'function') {
      throw new Error('Piper predict API unavailable');
    }
    const wavBlob = await piper.predict({ text, voiceId });
    if (!wavBlob || wavBlob.size < 256) throw new Error('Empty Piper WAV output');
    piperReadyVoices.add(voiceId);
    return { blob: wavBlob, voice: voiceId, engine: 'piper' };
  }

  async function preloadPiperVoice(lang = 'en-GB', onProgress = null) {
    const voiceId = resolvePiperVoice(lang, 1.0);
    if (!piperWorkerFailed && !window.__IELTS_PIPER_MOCK__ && typeof Worker === 'function') {
      try {
        await callPiperWorker({ type: 'preload', voiceId }, onProgress);
        piperReadyVoices.add(voiceId);
        syncUiStatus();
        return voiceId;
      } catch {
        // Fall back to main-thread preload
      }
    }
    const piper = await loadPiperModule();
    if (typeof piper.download === 'function') {
      await piper.download(voiceId, (p) => {
        if (onProgress && p && p.total) {
          onProgress(Math.min(100, Math.round((p.loaded / p.total) * 100)));
        }
      });
    } else if (typeof piper.predict === 'function') {
      await piper.predict({ text: 'Ready.', voiceId });
    }
    piperReadyVoices.add(voiceId);
    syncUiStatus();
    return voiceId;
  }

  // ==================== 5. AUDIO PLAYBACK ENGINE (iOS ONE-TAP UNLOCK) ====================
  function ensureSharedAudio() {
    if (!activeAudio && typeof Audio !== 'undefined') {
      activeAudio = new Audio();
      activeAudio.preload = 'auto';
      activeAudio.setAttribute('playsinline', '');
    }
    return activeAudio;
  }

  const memBlobCache = new Map(); // v123.0: 0ms RAM cache so playBlob stays inside synchronous user gesture
  let synthUnlocked = false;
  let synthSpeakDelayTimer = null;
  let synthWatchdogTimer = null;

  function unlockSpeechSynthesisOnGesture() {
    if (synthUnlocked || typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) return;
    synthUnlocked = true;
    try {
      const synth = window.speechSynthesis;
      if (synth.paused && typeof synth.resume === 'function') synth.resume();
      if (!synth.speaking && !synth.pending && typeof SpeechSynthesisUtterance === 'function') {
        const u = new SpeechSynthesisUtterance(' ');
        u.__ieltsSystemOnly = true;
        u.volume = 0;
        u.rate = 10;
        const nativeSpeak = window.__ieltsNativeSpeakV92 || synth.speak.bind(synth);
        nativeSpeak(u);
      }
    } catch {}
  }

  function unlockAudioOnFirstGesture() {
    unlockSpeechSynthesisOnGesture();
    if (audioUnlocked || typeof Audio === 'undefined') return;
    audioUnlocked = true;
    try {
      const el = ensureSharedAudio();
      if (!el || (el.src && el.src !== SILENT_WAV_DATA_URI && !el.paused)) return;
      el.muted = true;
      el.src = SILENT_WAV_DATA_URI;
      const p = el.play();
      const finish = () => {
        try {
          // v123.0 FIX: NEVER pause if real TTS audio already replaced the silent WAV!
          if (el.src === SILENT_WAV_DATA_URI) {
            el.pause();
            el.muted = false;
            el.removeAttribute('src');
          } else {
            el.muted = false;
          }
        } catch {}
      };
      if (p && typeof p.then === 'function') p.then(finish).catch(finish);
      else finish();
    } catch {}
  }

  // v123.0 Bulletproof System Web Speech fallback (fixes cancel()+0ms race, Chrome paused bug, GC drop, silent voice watchdog)
  function safeSystemSpeak(opts) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis || typeof SpeechSynthesisUtterance !== 'function') {
      if (opts && opts.onError) opts.onError(new Error('speechSynthesis unavailable'));
      return false;
    }
    const synth = window.speechSynthesis;
    const nativeSpeak = window.__ieltsNativeSpeakV92 || synth.speak.bind(synth);
    const nativeCancel = window.__ieltsNativeCancelV92 || synth.cancel.bind(synth);
    const text = String((opts && opts.text) || '').trim();
    if (!text) {
      if (opts && opts.onDone) opts.onDone();
      return true;
    }
    const lang = (opts && opts.lang) || 'en-GB';
    const rate = (opts && Number.isFinite(Number(opts.rate))) ? Math.max(0.5, Math.min(2.0, Number(opts.rate))) : 0.94;
    const pitch = (opts && Number.isFinite(Number(opts.pitch))) ? Math.max(0.5, Math.min(2.0, Number(opts.pitch))) : 1.0;

    if (synthSpeakDelayTimer) { clearTimeout(synthSpeakDelayTimer); synthSpeakDelayTimer = null; }
    if (synthWatchdogTimer) { clearTimeout(synthWatchdogTimer); synthWatchdogTimer = null; }

    const runSpeak = (useDefaultVoiceOnly) => {
      try {
        if (synth.paused && typeof synth.resume === 'function') synth.resume();
        const u = new SpeechSynthesisUtterance(text);
        u.__ieltsSystemOnly = true;
        u.lang = lang;
        u.rate = rate;
        u.pitch = pitch;
        u.volume = 1.0;
        if (!useDefaultVoiceOnly) {
          const v = (opts && opts.voice) || pickLocalFirstVoice(lang);
          if (v) u.voice = v;
        }
        // Hold strong global reference to prevent Chrome/Safari mid-speech GC
        window.__ieltsActiveUtteranceV123 = u;

        let started = false;
        let finished = false;
        const clearWd = () => {
          if (synthWatchdogTimer) { clearTimeout(synthWatchdogTimer); synthWatchdogTimer = null; }
        };

        u.onstart = () => {
          started = true;
          clearWd();
          emitTtsState('playing');
          if (opts && opts.onStart) opts.onStart();
        };
        u.onend = () => {
          if (finished) return;
          finished = true;
          clearWd();
          emitTtsState('ready');
          if (opts && opts.onDone) opts.onDone();
        };
        u.onerror = (ev) => {
          if (finished) return;
          clearWd();
          if (!useDefaultVoiceOnly && ev && ev.error !== 'canceled' && ev.error !== 'interrupted') {
            try { nativeCancel(); } catch {}
            synthSpeakDelayTimer = setTimeout(() => runSpeak(true), 55);
            return;
          }
          finished = true;
          emitTtsState('ready');
          if (opts && opts.onError) opts.onError(ev);
        };

        nativeSpeak(u);
        // Kick Chrome if it silently stays paused after speak()
        if (synth.paused && typeof synth.resume === 'function') synth.resume();

        // Watchdog: if voice silently fails to start within 850ms, retry once with OS default voice
        if (!useDefaultVoiceOnly) {
          synthWatchdogTimer = setTimeout(() => {
            if (!started && !finished) {
              try { nativeCancel(); } catch {}
              synthSpeakDelayTimer = setTimeout(() => runSpeak(true), 55);
            }
          }, 850);
        } else {
          // Final safety net so UI never stays stuck in 'loading'
          synthWatchdogTimer = setTimeout(() => {
            if (!started && !finished) {
              finished = true;
              emitTtsState('ready');
            }
          }, 2200);
        }
      } catch (err) {
        emitTtsState('ready');
        if (opts && opts.onError) opts.onError(err);
      }
    };

    const needCancel = Boolean((opts && opts.cancelPrev !== false) && (synth.speaking || synth.pending));
    if (needCancel) {
      try { nativeCancel(); } catch {}
      // 45ms delay prevents Chromium/Safari async cancel() from wiping the new utterance
      synthSpeakDelayTimer = setTimeout(() => runSpeak(false), 45);
    } else {
      // Synchronous call preserves iOS/Safari user-gesture activation!
      runSpeak(false);
    }
    return true;
  }

  function stopActiveAudio() {
    activeToken++;
    if (activeAbort) {
      try { activeAbort.abort(); } catch {}
      activeAbort = null;
    }
    if (activeAudio) {
      try {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.onplay = null;
        activeAudio.pause();
        activeAudio.removeAttribute('src');
        activeAudio.load();
      } catch {}
    }
    if (activeObjectUrl) {
      try { URL.revokeObjectURL(activeObjectUrl); } catch {}
      activeObjectUrl = null;
    }
  }

  function playBlob(blob, token, rate, callbacks) {
    return new Promise((resolve, reject) => {
      if (token !== activeToken || (callbacks.isCancelled && callbacks.isCancelled())) {
        resolve(false);
        return;
      }
      if (typeof Audio === 'undefined') {
        reject(new Error('Audio element unavailable'));
        return;
      }
      const el = ensureSharedAudio();
      if (activeObjectUrl) {
        try { URL.revokeObjectURL(activeObjectUrl); } catch {}
        activeObjectUrl = null;
      }
      const objUrl = URL.createObjectURL(blob);
      activeObjectUrl = objUrl;
      el.muted = false;
      el.src = objUrl;
      if (callbacks.applyPlaybackRate && Number.isFinite(Number(rate))) {
        el.playbackRate = Math.max(0.6, Math.min(1.6, Number(rate)));
      } else {
        el.playbackRate = 1.0;
      }

      const cleanup = () => {
        if (activeAudio) {
          activeAudio.onplay = null;
          activeAudio.onended = null;
          activeAudio.onerror = null;
        }
        if (activeObjectUrl === objUrl) {
          try { URL.revokeObjectURL(objUrl); } catch {}
          activeObjectUrl = null;
        }
      };

      el.onplay = () => {
        if (token === activeToken && callbacks.onStart) callbacks.onStart();
      };
      el.onended = () => {
        cleanup();
        resolve(true);
      };
      el.onerror = () => {
        cleanup();
        reject(new Error('Audio playback failed'));
      };

      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          cleanup();
          reject(err);
        });
      }
    });
  }

  // ==================== 5B. v106.0 SMART HYBRID VOCAB TTS (DICTIONARY MP3 + LOCAL-FIRST) ====================
  function isShortVocabWord(text) {
    const clean = String(text || '').trim().replace(/\s+/g, ' ');
    if (!clean || clean.length > 38) return false;
    if (/[.?!;:,]/.test(clean)) return false;
    const words = clean.split(' ');
    return words.length >= 1 && words.length <= 3 && /^[a-zA-Z' -]+$/.test(clean);
  }

  function pickLocalFirstVoice(lang, voicesList) {
    const normLang = String(lang || 'en-GB').replace('_', '-').toLowerCase();
    const voices = Array.isArray(voicesList)
      ? voicesList
      : ((typeof window !== 'undefined' && window.speechSynthesis && typeof window.speechSynthesis.getVoices === 'function')
          ? window.speechSynthesis.getVoices()
          : []);
    if (!voices || !voices.length) return null;
    return (
      voices.find(v => v && v.localService && v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(normLang)) ||
      voices.find(v => v && v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(normLang)) ||
      voices.find(v => v && v.localService && v.lang && v.lang.toLowerCase().startsWith('en')) ||
      voices.find(v => v && v.lang && v.lang.toLowerCase().startsWith('en')) ||
      null
    );
  }

  async function fetchDictionaryAudioBlob(word, lang, externalSignal) {
    const clean = String(word || '').trim().toLowerCase();
    if (!clean || clean.includes(' ') || !/^[a-z'-]{2,32}$/.test(clean)) return null;
    const acc = normalizeAccent(lang);
    const missKey = `${acc}:${clean}`;
    if (dictMissSet.has(missKey)) return null;
    if (typeof fetch !== 'function') return null;

    const ctrl = new AbortController();
    const timer = setTimeout(() => { try { ctrl.abort(); } catch {} }, DICT_FAST_FAIL_MS);
    const onExtAbort = () => { try { ctrl.abort(); } catch {} };
    if (externalSignal) {
      if (externalSignal.aborted) { clearTimeout(timer); return null; }
      externalSignal.addEventListener('abort', onExtAbort, { once: true });
    }
    try {
      const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`;
      const resp = await fetch(apiUrl, { signal: ctrl.signal });
      if (!resp.ok) { dictMissSet.add(missKey); return null; }
      const entries = await resp.json();
      const urls = [];
      (Array.isArray(entries) ? entries : []).forEach(ent => {
        (ent && Array.isArray(ent.phonetics) ? ent.phonetics : []).forEach(p => {
          const u = p && typeof p.audio === 'string' ? p.audio.trim() : '';
          if (u && /^https?:\/\//i.test(u)) urls.push(u);
        });
      });
      if (!urls.length) { dictMissSet.add(missKey); return null; }

      const isUs = acc === 'en-US';
      const picked =
        urls.find(u => isUs ? /[-_/]us\.mp3/i.test(u) : /[-_/]uk\.mp3/i.test(u)) ||
        urls.find(u => isUs ? /\bus\b/i.test(u) : /\buk\b|\bgb\b/i.test(u)) ||
        urls[0];
      if (!picked) { dictMissSet.add(missKey); return null; }

      const audioResp = await fetch(picked, { signal: ctrl.signal });
      if (!audioResp.ok) { dictMissSet.add(missKey); return null; }
      const blob = await audioResp.blob();
      if (!blob || blob.size < 256 || (blob.type && /^text\/|application\/json/i.test(blob.type))) {
        dictMissSet.add(missKey);
        return null;
      }
      return { blob, voice: isUs ? 'dict-en-US' : 'dict-en-GB', engine: 'dict-native' };
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      if (externalSignal) externalSignal.removeEventListener('abort', onExtAbort);
    }
  }

  // ==================== 6. SYNTHESIS RESOLUTION & SILENT PRE-FETCH ====================
  async function resolveChunkAudio(chunkText, lang, rate, pitch, signal) {
    const accent = normalizeAccent(lang);
    const gender = resolveGender(pitch);
    const cacheKey = buildCacheKey(chunkText, accent, gender, rate);
    const shortWord = isShortVocabWord(chunkText);

    // TIER 1: IndexedDB Cache (0ms)
    try {
      if (memBlobCache.has(cacheKey)) {
        const mc = memBlobCache.get(cacheKey);
        return {
          blob: mc.blob,
          engine: `cache (${mc.engine || 'dict-native'})`,
          applyPlaybackRate: mc.engine === 'piper' || mc.engine === 'dict-native',
        };
      }
      const cached = await idbGet(cacheKey);
      if (cached && cached.blob) {
        memBlobCache.set(cacheKey, { blob: cached.blob, engine: cached.engine || 'edge-tts' });
        return {
          blob: cached.blob,
          engine: `cache (${cached.engine || 'edge-tts'})`,
          applyPlaybackRate: cached.engine === 'piper' || cached.engine === 'dict-native',
        };
      }
    } catch {}

    const order = cfg.mode === 'piper'
      ? ['piper', 'system']
      : normalizePriorityOrder(cfg.priorityOrder);

    for (const eng of order) {
      if (eng === 'system') {
        // User prioritized OS Web Speech ahead of remaining engines -> return null so speak() uses safeSystemSpeak
        return null;
      }
      if (eng === 'dict-native') {
        if (shortWord && cfg.mode === 'auto' && cfg.dictEnabled !== false) {
          const dictRes = await fetchDictionaryAudioBlob(chunkText, lang, signal);
          if (dictRes && dictRes.blob) {
            memBlobCache.set(cacheKey, { blob: dictRes.blob, engine: 'dict-native' });
            idbPut(cacheKey, dictRes.blob, { engine: 'dict-native', voice: dictRes.voice, text: chunkText, mime: 'audio/mpeg' }).catch(() => {});
            return { blob: dictRes.blob, engine: 'dict-native', applyPlaybackRate: true };
          }
        }
        continue;
      }
      if (eng === 'edge-tts') {
        if (cfg.mode === 'auto' && cfg.edgeEnabled !== false && cfg.proxyUrl && !isEdgeCircuitOpen()) {
          try {
            const res = await fetchEdgeTtsBlob(chunkText, lang, rate, pitch, signal);
            idbPut(cacheKey, res.blob, { engine: 'edge-tts', voice: res.voice, text: chunkText, mime: 'audio/mpeg' }).catch(() => {});
            return { blob: res.blob, engine: 'edge-tts', applyPlaybackRate: false };
          } catch (err) {
            if (signal && signal.aborted) throw err;
          }
        }
        continue;
      }
      if (eng === 'piper') {
        const targetPiperVoice = resolvePiperVoice(lang, pitch);
        const allowPiper = cfg.piperEnabled !== false && (
          cfg.mode === 'piper' ||
          (cfg.mode === 'auto' && (!shortWord || piperReadyVoices.has(targetPiperVoice)))
        );
        if (allowPiper) {
          try {
            const res = await synthesizePiperBlob(chunkText, lang, pitch);
            idbPut(cacheKey, res.blob, { engine: 'piper', voice: res.voice, text: chunkText, mime: 'audio/wav' }).catch(() => {});
            return { blob: res.blob, engine: 'piper', applyPlaybackRate: true };
          } catch {}
        }
      }
    }

    return null;
  }

  async function prefetch(opts) {
    if (!opts || cfg.mode === 'system' || !cfg.cacheEnabled) return false;
    const chunks = splitIntoTtsChunks(opts.text, CHUNK_TARGET_LEN);
    if (!chunks.length) return false;
    const text = chunks[0];
    const lang = opts.lang || 'en-GB';
    const rate = Number.isFinite(Number(opts.rate)) ? Number(opts.rate) : 0.96;
    const pitch = Number.isFinite(Number(opts.pitch)) ? Number(opts.pitch) : 1.0;
    const accent = normalizeAccent(lang);
    const gender = resolveGender(pitch);
    const cacheKey = buildCacheKey(text, accent, gender, rate);

    if (prefetchInFlight.has(cacheKey)) return false;
    prefetchInFlight.add(cacheKey);
    try {
      const existing = await idbGet(cacheKey);
      if (existing && existing.blob) return true;

      const shortWord = isShortVocabWord(text);
      if (shortWord && cfg.mode === 'auto') {
        const dictRes = await fetchDictionaryAudioBlob(text, lang, null);
        if (dictRes && dictRes.blob) {
          memBlobCache.set(cacheKey, { blob: dictRes.blob, engine: 'dict-native' });
          await idbPut(cacheKey, dictRes.blob, { engine: 'dict-native', voice: dictRes.voice, text, mime: 'audio/mpeg' });
          return true;
        }
      }

      if (cfg.mode === 'auto' && cfg.proxyUrl && !isEdgeCircuitOpen()) {
        try {
          const res = await fetchEdgeTtsBlob(text, lang, rate, pitch, null);
          await idbPut(cacheKey, res.blob, { engine: 'edge-tts', voice: res.voice, text, mime: 'audio/mpeg' });
          return true;
        } catch {}
      }

      const targetPiperVoice = resolvePiperVoice(lang, pitch);
      const allowPiperPrefetch = cfg.piperEnabled && (
        cfg.mode === 'piper' ||
        (cfg.mode === 'auto' && (!cfg.proxyUrl || isEdgeCircuitOpen()) && (!shortWord || piperReadyVoices.has(targetPiperVoice)))
      );
      if (allowPiperPrefetch) {
        try {
          const res = await synthesizePiperBlob(text, lang, pitch);
          await idbPut(cacheKey, res.blob, { engine: 'piper', voice: res.voice, text, mime: 'audio/wav' });
          return true;
        } catch {}
      }
      return false;
    } finally {
      prefetchInFlight.delete(cacheKey);
    }
  }

  // ==================== 7. CORE ROUTER ENTRYPOINT (STREAMING CHUNKS) ====================
  function speak(opts) {
    const chunks = splitIntoTtsChunks(opts && opts.text, CHUNK_TARGET_LEN);
    if (!chunks.length) {
      if (opts && opts.onDone) opts.onDone();
      return true;
    }
    emitTtsState('loading');
    const lang = (opts && opts.lang) || 'en-GB';
    const rate = (opts && Number.isFinite(Number(opts.rate))) ? Number(opts.rate) : 0.96;
    const pitch = (opts && Number.isFinite(Number(opts.pitch))) ? Number(opts.pitch) : 1.0;
    const systemFallback = opts && opts.systemFallback;
    const isCancelled = opts && opts.isCancelled;

    unlockSpeechSynthesisOnGesture();

    if (cfg.mode === 'system') {
      lastUsedEngine = 'system';
      syncUiStatus();
      return safeSystemSpeak({
        text: chunks.join(' '),
        lang, rate, pitch,
        voice: opts && opts.voice,
        cancelPrev: !opts || opts.cancelPrev !== false,
        onStart: opts && opts.onStart,
        onDone: opts && opts.onDone,
        onError: opts && opts.onError,
      });
    }

    if (!opts || opts.cancelPrev !== false) {
      stopActiveAudio();
    }
    const token = ++activeToken;
    const abortCtrl = new AbortController();
    activeAbort = abortCtrl;

    // v123.0 SYNC-SAFE FAST PATH:
    // If single short chunk is a multi-word phrase (no dictionary MP3) or offline/unproxied and NOT in RAM cache,
    // speak SYNCHRONOUSLY inside the user's tap gesture via safeSystemSpeak (prevents iOS/Safari silent drop!)
    // while silently prefetching dictionary MP3 in background for single words.
    if (chunks.length === 1) {
      const c0 = chunks[0];
      const accent0 = normalizeAccent(lang);
      const gender0 = resolveGender(pitch);
      const key0 = buildCacheKey(c0, accent0, gender0, rate);
      const inRam = memBlobCache.has(key0);
      const hasProxy = Boolean(cfg.proxyUrl && !isEdgeCircuitOpen());
      const hasWarmPiper = Boolean(cfg.piperEnabled && piperReadyVoices.has(resolvePiperVoice(lang, pitch)));
      const isSingleDictWord = /^[a-zA-Z'-]{2,32}$/.test(c0.trim());
      const isOffline = (typeof navigator !== 'undefined' && navigator.onLine === false);
      if (!inRam && !hasProxy && !hasWarmPiper && (!isSingleDictWord || isOffline || dictMissSet.has(`${accent0}:${c0.trim().toLowerCase()}`))) {
        lastUsedEngine = 'system';
        syncUiStatus();
        safeSystemSpeak({
          text: c0,
          lang, rate, pitch,
          voice: opts && opts.voice,
          cancelPrev: !opts || opts.cancelPrev !== false,
          onStart: opts && opts.onStart,
          onDone: opts && opts.onDone,
          onError: opts && opts.onError,
        });
        return true;
      }
    }

    (async () => {
      const stillValid = () => token === activeToken && (!isCancelled || !isCancelled());
      let startedNotified = false;

      for (let i = 0; i < chunks.length; i++) {
        if (!stillValid()) return;
        const chunkText = chunks[i];

        // Prefetch next sentence chunk silently in background while current chunk plays
        if (i + 1 < chunks.length) {
          prefetch({ text: chunks[i + 1], lang, rate, pitch }).catch(() => {});
        }

        let audioResult = null;
        try {
          audioResult = await resolveChunkAudio(chunkText, lang, rate, pitch, abortCtrl.signal);
        } catch {
          if (!stillValid()) return;
        }
        if (!stillValid()) return;

        if (!audioResult || !audioResult.blob) {
          // No neural tier available -> fall back cleanly to Tier 4 System Web Speech API
          lastUsedEngine = 'system';
          syncUiStatus();
          if (typeof systemFallback === 'function') {
            systemFallback();
          } else {
            safeSystemSpeak({
              text: chunkText, lang, rate, pitch,
              voice: opts && opts.voice,
              cancelPrev: false,
              onStart: opts && opts.onStart,
              onDone: opts && opts.onDone,
              onError: opts && opts.onError,
            });
          }
          return;
        }

        lastUsedEngine = audioResult.engine;
        syncUiStatus();

        try {
          const played = await playBlob(audioResult.blob, token, rate, {
            onStart: () => {
              if (!startedNotified) {
                startedNotified = true;
                emitTtsState('playing');
                if (opts && opts.onStart) opts.onStart();
              }
            },
            isCancelled,
            applyPlaybackRate: audioResult.applyPlaybackRate,
          });
          if (!played || !stillValid()) return;
        } catch (playErr) {
          // Playback failed (e.g. autoplay NotAllowedError) — skip Piper, go straight to system fallback
          if (!stillValid()) return;
          lastUsedEngine = 'system';
          syncUiStatus();
          if (typeof systemFallback === 'function') {
            systemFallback();
          } else if (opts && opts.onError) {
            opts.onError(playErr);
          }
          return;
        }
      }

      if (stillValid()) {
        emitTtsState('ready');
        if (opts && opts.onDone) opts.onDone();
      }
    })();

    return true;
  }

  // ==================== 8. HOOK speechSynthesis.speak & cancel ====================
  function hookNativeSpeechSynthesis() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) return;
    const synth = window.speechSynthesis;
    if (synth.__v92Hooked) return;
    try {
      const nativeSpeak = synth.speak.bind(synth);
      const nativeCancel = synth.cancel.bind(synth);
      window.__ieltsNativeSpeakV92 = nativeSpeak;
      window.__ieltsNativeCancelV92 = nativeCancel;

      synth.cancel = function cancelPatchedV92() {
        stopActiveAudio();
        return nativeCancel();
      };

      synth.speak = function speakPatchedV92(utterance) {
        if (!utterance || utterance.__ieltsSystemOnly || cfg.mode === 'system') {
          return nativeSpeak(utterance);
        }
        const handled = speak({
          text: utterance.text,
          lang: utterance.lang || 'en-GB',
          rate: utterance.rate || 0.96,
          pitch: utterance.pitch || 1.0,
          cancelPrev: false,
          onStart: () => { emitTtsState('playing'); if (typeof utterance.onstart === 'function') utterance.onstart({ target: utterance }); },
          onDone: () => { emitTtsState('ready'); if (typeof utterance.onend === 'function') utterance.onend({ target: utterance }); },
          onError: (e) => { emitTtsState('ready'); if (typeof utterance.onerror === 'function') utterance.onerror(e); },
          systemFallback: () => {
            safeSystemSpeak({
              text: utterance.text,
              lang: utterance.lang || 'en-GB',
              rate: utterance.rate || 0.96,
              pitch: utterance.pitch || 1.0,
              voice: utterance.voice || null,
              cancelPrev: true,
              onStart: () => { if (typeof utterance.onstart === 'function') utterance.onstart({ target: utterance }); },
              onDone: () => { if (typeof utterance.onend === 'function') utterance.onend({ target: utterance }); },
              onError: (e) => { if (typeof utterance.onerror === 'function') utterance.onerror(e); },
            });
          },
        });
        if (!handled) nativeSpeak(utterance);
      };
      synth.__v92Hooked = true;
    } catch {}
  }

  // ==================== 9. FLOATING TTS POPOVER SETTINGS UI ====================
  function syncUiStatus() {
    const badge = document.getElementById('v92TtsEngineBadge');
    if (badge) {
      if (isEdgeCircuitOpen() && cfg.mode === 'auto' && cfg.proxyUrl) {
        badge.textContent = '⏸ Edge tạm nghỉ → Piper';
      } else {
        const labelMap = {
          'dict-native': '🎙️ Từ điển Bản xứ (UK/US)',
          'edge-tts': '⚡ Edge-TTS Proxy',
          'piper': '🧠 Piper Offline',
          'system': '🔊 Hệ thống',
          'idle': cfg.proxyUrl ? '⚡ Edge-TTS → Piper' : '🧠 Piper → Hệ thống',
        };
        badge.textContent = labelMap[lastUsedEngine] || (lastUsedEngine.startsWith('cache') ? '💾 Cache IDB' : lastUsedEngine);
      }
    }
    const modeSel = document.getElementById('v92TtsModeSelect');
    if (modeSel && modeSel.value !== cfg.mode) modeSel.value = cfg.mode;

    const cacheEl = document.getElementById('v92TtsCacheStats');
    if (cacheEl) {
      getCacheStats(false).then(({ count, bytes }) => {
        const mb = (bytes / (1024 * 1024)).toFixed(1);
        cacheEl.textContent = `Cache IDB: ${count} clip (${mb} MB)`;
      }).catch(() => {});
    }
  }

  function mountTtsSettingsUi() {
    const pop = document.getElementById('floatingTtsAccentPopover');
    if (!pop || document.getElementById('v92TtsRouterPanel')) return;

    pop.classList.remove('w-56');
    pop.classList.add('w-72');

    const panel = document.createElement('div');
    panel.id = 'v92TtsRouterPanel';
    panel.className = 'v93-tts-panel';
    panel.innerHTML = `
      <div class="v93-tts-row">
        <span class="v93-tts-title">Nguồn đọc Neural TTS</span>
        <span id="v92TtsEngineBadge" class="v93-tts-badge">Edge-TTS → Piper</span>
      </div>
      <div class="v93-tts-row">
        <select id="v92TtsModeSelect" aria-label="Chế độ nguồn TTS" class="v93-tts-select">
          <option value="auto">Tự động: Edge-TTS → Piper → Hệ thống</option>
          <option value="piper">Chỉ Piper Offline (WASM)</option>
          <option value="system">Mặc định trình duyệt (Web Speech)</option>
        </select>
      </div>
      <div class="px-1">
        <label for="v92EdgeProxyInput" class="v93-tts-label">Edge-TTS Proxy URL (Cloudflare Worker)</label>
        <div class="flex items-center gap-1">
          <input id="v92EdgeProxyInput" type="url" placeholder="https://your-worker.workers.dev/tts" class="v93-tts-input" />
          <button type="button" id="v92EdgeProxySaveBtn" class="v93-tts-btn v93-tts-btn-primary">Lưu</button>
        </div>
      </div>
      <div class="v93-tts-row">
        <button type="button" id="v92PiperPreloadBtn" class="v93-tts-btn v93-tts-btn-emerald">⬇ Tải Piper Offline</button>
        <button type="button" id="v92TtsTestBtn" class="v93-tts-btn v93-tts-btn-soft">▶ Thử giọng</button>
      </div>
      <div class="v93-tts-row v93-tts-meta">
        <span id="v92TtsCacheStats">Cache IDB: 0 clip (0.0 MB)</span>
        <button type="button" id="v92TtsClearCacheBtn" class="v93-tts-clear">Xóa cache</button>
      </div>
    `;
    pop.appendChild(panel);

    const modeSel = document.getElementById('v92TtsModeSelect');
    const urlInput = document.getElementById('v92EdgeProxyInput');
    const saveBtn = document.getElementById('v92EdgeProxySaveBtn');
    const preloadBtn = document.getElementById('v92PiperPreloadBtn');
    const testBtn = document.getElementById('v92TtsTestBtn');
    const clearBtn = document.getElementById('v92TtsClearCacheBtn');

    if (modeSel) {
      modeSel.value = cfg.mode;
      modeSel.addEventListener('change', () => {
        saveCfg({ ...cfg, mode: modeSel.value, resetCircuit: true });
      });
    }
    if (urlInput) urlInput.value = cfg.proxyUrl || '';
    if (saveBtn && urlInput) {
      saveBtn.addEventListener('click', () => {
        saveCfg({ ...cfg, proxyUrl: urlInput.value.trim(), resetCircuit: true });
        if (typeof window.showToast === 'function') {
          window.showToast(urlInput.value.trim() ? 'Đã lưu Edge-TTS Proxy URL.' : 'Đã xóa Proxy URL — sẽ dùng Piper/Hệ thống.', 'success');
        }
      });
    }
    if (preloadBtn) {
      preloadBtn.addEventListener('click', async () => {
        const acc = (window.appState && window.appState.preferredAccent) || 'en-GB';
        preloadBtn.disabled = true;
        preloadBtn.textContent = 'Đang tải Piper…';
        try {
          await preloadPiperVoice(acc, (pct) => {
            preloadBtn.textContent = `Tải Piper ${pct}%`;
          });
          preloadBtn.textContent = '✓ Piper sẵn sàng';
        } catch {
          preloadBtn.textContent = '⚠ Thử lại Piper';
        } finally {
          preloadBtn.disabled = false;
        }
      });
    }
    if (testBtn) {
      testBtn.addEventListener('click', () => {
        resetCircuitBreaker();
        const acc = (window.appState && window.appState.preferredAccent) || 'en-GB';
        speak({
          text: 'Good morning. Let us begin your IELTS speaking practice.',
          lang: acc,
          rate: 0.96,
          pitch: 1.0,
          cancelPrev: true,
        });
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', async () => {
        await clearCache();
        if (typeof window.showToast === 'function') window.showToast('Đã xóa cache âm thanh TTS.', 'success');
      });
    }

    syncUiStatus();
  }

  // ==================== 10. PUBLIC API & BOOT ====================

  // ==================== 8. v128.2 TTS API & PRIORITY MANAGER MODAL ====================
  function getEnSystemVoiceCount() {
    try {
      if (typeof window === 'undefined' || !window.speechSynthesis) return 0;
      const vs = window.speechSynthesis.getVoices() || [];
      return vs.filter(v => /^en[-_]/i.test(v.lang || '')).length;
    } catch { return 0; }
  }

  function getEngineStatuses() {
    const online = typeof navigator === 'undefined' ? true : navigator.onLine !== false;
    const circuitOpen = isEdgeCircuitOpen();
    const cooldownSec = circuitOpen ? Math.max(1, Math.ceil((edgeCircuitOpenUntil - Date.now()) / 1000)) : 0;
    const enVoices = getEnSystemVoiceCount();
    const warmPiper = piperReadyVoices.size;

    const meta = {
      'dict-native': {
        id: 'dict-native',
        icon: '🎙️',
        name: 'Từ điển Bản xứ UK/US',
        typeTag: 'Human MP3 • Từ đơn',
        desc: 'Âm thanh người thật cho từ vựng & cụm ngắn (0đ, siêu nét, fast-fail 1.2s).',
        enabled: cfg.dictEnabled !== false,
        canDisable: true,
        readiness: cfg.dictEnabled === false
          ? { level: 'off', label: 'Đang tắt' }
          : (online ? { level: 'ready', label: 'Sẵn sàng • Online' } : { level: 'warn', label: 'Cần mạng (Offline)' }),
      },
      'edge-tts': {
        id: 'edge-tts',
        icon: '☁️',
        name: 'Edge-TTS Neural Proxy',
        typeTag: 'Cloud Neural HD',
        desc: 'Giọng đọc AI Neural chất lượng cao cho cả câu dài & bài Listening/Reading.',
        enabled: cfg.edgeEnabled !== false,
        canDisable: true,
        readiness: cfg.edgeEnabled === false
          ? { level: 'off', label: 'Đang tắt' }
          : !cfg.proxyUrl
            ? { level: 'needs-config', label: 'Chưa gắn Proxy URL' }
            : circuitOpen
              ? { level: 'error', label: `Tạm nghỉ (${cooldownSec}s)` }
              : (online ? { level: 'ready', label: 'Sẵn sàng • Cloud HD' } : { level: 'warn', label: 'Đang Offline' }),
      },
      'piper': {
        id: 'piper',
        icon: '⚡',
        name: 'Piper Neural WASM',
        typeTag: 'Offline Neural',
        desc: 'Chạy AI giọng đọc ngay trong trình duyệt — không cần API key hay Internet sau khi tải.',
        enabled: cfg.piperEnabled !== false,
        canDisable: true,
        readiness: cfg.piperEnabled === false
          ? { level: 'off', label: 'Đang tắt' }
          : (warmPiper > 0
              ? { level: 'ready', label: `Đã nạp RAM (${warmPiper} giọng)` }
              : { level: 'standby', label: 'Sẵn sàng tải khi dùng' }),
      },
      'system': {
        id: 'system',
        icon: '🖥️',
        name: 'Giọng Trình duyệt / OS',
        typeTag: 'Web Speech • 0ms',
        desc: 'Lớp dự phòng tức thì 0ms luôn hoạt động trên iPhone, iPad và máy tính.',
        enabled: true,
        canDisable: false,
        readiness: enVoices > 0
          ? { level: 'ready', label: `Sẵn sàng (${enVoices} giọng EN)` }
          : { level: 'standby', label: 'Sẵn sàng (Mặc định OS)' },
      },
    };

    return normalizePriorityOrder(cfg.priorityOrder).map((id, idx) => ({
      ...meta[id],
      priority: idx + 1,
    }));
  }

  function updateGearTtsIndicator() {
    try {
      if (typeof document === 'undefined') return;
      const dot = document.getElementById('ttsStatusDot');
      const badge = document.getElementById('ttsGearReadyBadge');
      const sub = document.getElementById('ttsGearSubLabel');
      const statuses = getEngineStatuses();
      const readyCount = statuses.filter(s => s.enabled && (s.readiness.level === 'ready' || s.readiness.level === 'standby')).length;
      const modeLabel = cfg.mode === 'auto' ? 'Tự động' : (cfg.mode === 'piper' ? 'Piper Offline' : 'Giọng OS');
      const topEng = statuses.find(s => s.enabled) || statuses[statuses.length - 1];
      const shortNames = { 'dict-native': 'Từ điển', 'edge-tts': 'Edge HD', 'piper': 'Piper AI', 'system': 'Giọng OS' };
      if (sub) {
        sub.textContent = `${modeLabel} • #1: ${topEng ? (shortNames[topEng.id] || topEng.name) : 'Giọng OS'}`;
      }
      if (badge) {
        badge.textContent = `${readyCount}/${statuses.length} sẵn sàng`;
        badge.className = 'text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ' + (
          readyCount >= 2 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
        );
      }
      if (dot) {
        dot.className = 'w-2.5 h-2.5 rounded-full ring-2 ring-white shrink-0 ' + (
          readyCount >= 2 ? 'bg-emerald-500' : 'bg-amber-500'
        );
      }
    } catch {}
  }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function closeTtsApiSettingsModal() {
    const m = document.getElementById('v128TtsSettingsModal');
    if (m) m.remove();
  }

  async function renderTtsModalContent(modal) {
    const body = modal.querySelector('#v128TtsModalBody');
    if (!body) return;
    const statuses = getEngineStatuses();
    const stats = await getCacheStats().catch(() => ({ count: 0, bytes: 0 }));
    const mb = (stats.bytes / (1024 * 1024)).toFixed(2);
    const circuitOpen = isEdgeCircuitOpen();

    const levelBadge = (r) => {
      const map = {
        ready: 'v128-tts-pill-ready',
        standby: 'v128-tts-pill-standby',
        'needs-config': 'v128-tts-pill-warn',
        warn: 'v128-tts-pill-warn',
        error: 'v128-tts-pill-err',
        off: 'v128-tts-pill-off',
      };
      return `<span class="v128-tts-pill ${map[r.level] || 'v128-tts-pill-off'}"><span class="v128-tts-dot"></span>${escHtml(r.label)}</span>`;
    };

    const modeOptions = [
      { id: 'auto', icon: '✨', title: 'Tự động theo ưu tiên', sub: 'Chạy lần lượt #1 → #4' },
      { id: 'piper', icon: '⚡', title: 'Piper Offline', sub: 'Ưu tiên AI không cần mạng' },
      { id: 'system', icon: '🖥️', title: 'Chỉ giọng OS', sub: 'Tức thì 0ms, siêu nhẹ' },
    ];

    body.innerHTML = `
      <div class="v128-tts-section">
        <div class="v128-tts-label-row">
          <span class="v128-tts-label">🎛️ Chế độ định tuyến giọng đọc</span>
          <span class="v128-tts-meta">Gần nhất: <strong>${escHtml(lastUsedEngine || 'chưa đọc')}</strong></span>
        </div>
        <div class="v128-tts-mode-grid">
          ${modeOptions.map(m => `
            <button type="button" class="v128-tts-mode-btn ${cfg.mode === m.id ? 'is-active' : ''}" data-tts-mode="${m.id}">
              <span class="v128-tts-mode-ico">${m.icon}</span>
              <span class="v128-tts-mode-title">${m.title}</span>
              <span class="v128-tts-mode-sub">${m.sub}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="v128-tts-section">
        <div class="v128-tts-label-row">
          <span class="v128-tts-label">📊 Loại API, Mức độ sẵn sàng &amp; Thứ tự ưu tiên</span>
          <span class="v128-tts-meta">Bấm ▲/▼ để đổi độ ưu tiên</span>
        </div>
        <div class="v128-tts-queue">
          ${statuses.map((eng, idx) => `
            <div class="v128-tts-card ${!eng.enabled ? 'is-disabled' : ''} ${cfg.mode !== 'auto' && eng.id !== cfg.mode && eng.id !== 'system' ? 'is-dimmed' : ''}" data-eng="${eng.id}">
              <div class="v128-tts-card-top">
                <div class="v128-tts-card-left">
                  <span class="v128-tts-rank">#${eng.priority}</span>
                  <span class="v128-tts-ico">${eng.icon}</span>
                  <div class="v128-tts-info">
                    <div class="v128-tts-name-row">
                      <span class="v128-tts-name">${escHtml(eng.name)}</span>
                      <span class="v128-tts-type">${escHtml(eng.typeTag)}</span>
                    </div>
                    <p class="v128-tts-desc">${escHtml(eng.desc)}</p>
                  </div>
                </div>
                <div class="v128-tts-controls">
                  <button type="button" class="v128-tts-order-btn" data-tts-move="up" data-eng="${eng.id}" ${idx === 0 ? 'disabled' : ''} title="Tăng ưu tiên">▲</button>
                  <button type="button" class="v128-tts-order-btn" data-tts-move="down" data-eng="${eng.id}" ${idx === statuses.length - 1 ? 'disabled' : ''} title="Giảm ưu tiên">▼</button>
                  ${eng.canDisable ? `
                    <label class="v128-tts-switch" title="Bật/tắt nguồn này">
                      <input type="checkbox" data-tts-toggle="${eng.id}" ${eng.enabled ? 'checked' : ''} />
                      <span class="v128-tts-slider"></span>
                    </label>
                  ` : `<span class="v128-tts-lock" title="Lớp dự phòng luôn sẵn sàng">Luôn bật</span>`}
                </div>
              </div>
              <div class="v128-tts-card-foot">
                ${levelBadge(eng.readiness)}
                ${eng.id === 'piper' && eng.enabled ? `<button type="button" class="v128-tts-mini-act" data-tts-action="preload-piper">⬇️ Nạp sẵn giọng Piper</button>` : ''}
                ${eng.id === 'edge-tts' && circuitOpen ? `<button type="button" class="v128-tts-mini-act" data-tts-action="reset-cb">🔄 Mở lại kết nối</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="v128-tts-section v128-tts-advanced">
        <div class="v128-tts-adv-row">
          <label class="v128-tts-label" for="v128TtsProxyInput">🔗 Edge-TTS Cloud Proxy URL (tùy chọn)</label>
          <input id="v128TtsProxyInput" type="url" class="v128-tts-input" placeholder="https://your-edge-tts-proxy.workers.dev" value="${escHtml(cfg.proxyUrl || '')}" />
        </div>
        <div class="v128-tts-cache-bar">
          <label class="v128-tts-check-inline">
            <input type="checkbox" id="v128TtsCacheCheck" ${cfg.cacheEnabled ? 'checked' : ''} />
            <span>Lưu đệm âm thanh offline (<strong>${stats.count}</strong> câu • <strong>${mb} MB</strong>)</span>
          </label>
          <button type="button" class="v128-tts-mini-act is-danger" data-tts-action="clear-cache">🗑️ Xóa cache</button>
        </div>
      </div>

      <div id="v128TtsTestResult" class="v128-tts-test-log hidden"></div>
    `;

    // Bind events inside modal body
    body.querySelectorAll('[data-tts-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        saveCfg({ mode: btn.dataset.ttsMode });
        renderTtsModalContent(modal);
      });
    });

    body.querySelectorAll('[data-tts-move]').forEach(btn => {
      btn.addEventListener('click', () => {
        const eng = btn.dataset.eng;
        const dir = btn.dataset.ttsMove;
        const nextOrder = normalizePriorityOrder(cfg.priorityOrder);
        const i = nextOrder.indexOf(eng);
        if (i < 0) return;
        const j = dir === 'up' ? i - 1 : i + 1;
        if (j < 0 || j >= nextOrder.length) return;
        [nextOrder[i], nextOrder[j]] = [nextOrder[j], nextOrder[i]];
        saveCfg({ priorityOrder: nextOrder });
        renderTtsModalContent(modal);
      });
    });

    body.querySelectorAll('[data-tts-toggle]').forEach(chk => {
      chk.addEventListener('change', () => {
        const eng = chk.dataset.ttsToggle;
        if (eng === 'dict-native') saveCfg({ dictEnabled: chk.checked });
        if (eng === 'edge-tts') saveCfg({ edgeEnabled: chk.checked });
        if (eng === 'piper') saveCfg({ piperEnabled: chk.checked });
        renderTtsModalContent(modal);
      });
    });

    const proxyInp = body.querySelector('#v128TtsProxyInput');
    if (proxyInp) {
      proxyInp.addEventListener('change', () => {
        saveCfg({ proxyUrl: proxyInp.value.trim(), resetCircuit: true });
        renderTtsModalContent(modal);
      });
    }

    const cacheChk = body.querySelector('#v128TtsCacheCheck');
    if (cacheChk) {
      cacheChk.addEventListener('change', () => {
        saveCfg({ cacheEnabled: cacheChk.checked });
      });
    }

    body.querySelectorAll('[data-tts-action]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const act = btn.dataset.ttsAction;
        if (act === 'clear-cache') {
          await clearCache();
          renderTtsModalContent(modal);
          if (typeof window.showToast === 'function') window.showToast('Đã xóa bộ đệm giọng đọc TTS.', 'info');
        } else if (act === 'reset-cb') {
          resetCircuitBreaker();
          renderTtsModalContent(modal);
        } else if (act === 'preload-piper') {
          btn.disabled = true;
          btn.textContent = '⏳ Đang nạp giọng Piper...';
          try {
            await preloadPiperVoice('en-GB', 1.0);
            if (typeof window.showToast === 'function') window.showToast('Đã nạp sẵn giọng Piper Neural EN-GB!', 'success');
          } catch {
            if (typeof window.showToast === 'function') window.showToast('Không thể nạp Piper ngay lúc này, sẽ tự dự phòng OS.', 'warning');
          }
          renderTtsModalContent(modal);
        }
      });
    });
  }

  function openTtsApiSettingsModal() {
    if (typeof document === 'undefined') return;
    // Close utility gear menu if open
    const utilMenu = document.getElementById('headerUtilityMenu');
    if (utilMenu) utilMenu.classList.add('hidden');
    closeTtsApiSettingsModal();

    const modal = document.createElement('div');
    modal.id = 'v128TtsSettingsModal';
    modal.className = 'v128-tts-backdrop';
    modal.innerHTML = `
      <div class="v128-tts-dialog" role="dialog" aria-modal="true" aria-labelledby="v128TtsModalTitle">
        <div class="v128-tts-header">
          <div class="v128-tts-header-left">
            <span class="v128-tts-header-ico">🔊</span>
            <div>
              <h3 id="v128TtsModalTitle" class="v128-tts-title">Cài đặt API Giọng đọc (TTS)</h3>
              <p class="v128-tts-subtitle">Chọn nguồn API, kiểm tra mức độ sẵn sàng &amp; sắp xếp thứ tự ưu tiên</p>
            </div>
          </div>
          <button type="button" id="v128TtsCloseBtn" class="v128-tts-close" aria-label="Đóng">✕</button>
        </div>

        <div id="v128TtsModalBody" class="v128-tts-body"></div>

        <div class="v128-tts-footer">
          <div class="v128-tts-footer-left">
            <button type="button" id="v128TtsTestBtn" class="v128-tts-btn v128-tts-btn-test">🔊 Nghe thử UK</button>
            <button type="button" id="v128TtsResetBtn" class="v128-tts-btn v128-tts-btn-ghost">↺ Mặc định</button>
          </div>
          <button type="button" id="v128TtsSaveBtn" class="v128-tts-btn v128-tts-btn-primary">Lưu &amp; Đóng</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeTtsApiSettingsModal();
    });
    modal.querySelector('#v128TtsCloseBtn').addEventListener('click', closeTtsApiSettingsModal);
    modal.querySelector('#v128TtsSaveBtn').addEventListener('click', () => {
      const proxyInp = modal.querySelector('#v128TtsProxyInput');
      if (proxyInp) saveCfg({ proxyUrl: proxyInp.value.trim() });
      closeTtsApiSettingsModal();
      if (typeof window.showToast === 'function') window.showToast('Đã lưu cấu hình API Giọng đọc (TTS)!', 'success');
    });
    modal.querySelector('#v128TtsResetBtn').addEventListener('click', () => {
      saveCfg({
        mode: 'auto',
        dictEnabled: true,
        edgeEnabled: true,
        piperEnabled: true,
        cacheEnabled: true,
        priorityOrder: DEFAULT_PRIORITY.slice(),
        resetCircuit: true,
      });
      renderTtsModalContent(modal);
    });
    modal.querySelector('#v128TtsTestBtn').addEventListener('click', () => {
      const log = modal.querySelector('#v128TtsTestResult');
      const t0 = performance.now();
      if (log) {
        log.classList.remove('hidden');
        log.textContent = '⏳ Đang phát thử câu mẫu IELTS (en-GB)...';
      }
      speak({
        text: 'Welcome to IELTS Mastery Studio. Your voice engine is ready.',
        lang: 'en-GB',
        rate: 0.96,
        onStart: (eng) => {
          const ms = Math.round(performance.now() - t0);
          if (log) log.innerHTML = `✅ Đang phát bằng nguồn: <strong>${escHtml(eng || lastUsedEngine)}</strong> (${ms}ms)`;
        },
        onDone: () => {
          renderTtsModalContent(modal);
        },
        onError: () => {
          if (log) log.textContent = '⚠️ Trình duyệt chặn tự phát hoặc không có giọng khả dụng.';
        },
      });
    });

    renderTtsModalContent(modal);
  }

  function bindGearTtsButton() {
    if (typeof document === 'undefined') return;
    if (document.body && document.body.dataset.v128TtsBound === '1') return;
    if (document.body) document.body.dataset.v128TtsBound = '1';
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('#openTtsApiSettingsBtn') : null;
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        openTtsApiSettingsModal();
      }
    });
    updateGearTtsIndicator();
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.addEventListener('voiceschanged', updateGearTtsIndicator);
      }
    } catch {}
  }

  window.IeltsTtsRouterV92 = {
    version: 'v92.2',
    speak,
    prefetch,
    stop: stopActiveAudio,
    getConfig: () => ({ ...cfg }),
    setConfig: saveCfg,
    getCacheStats,
    clearCache,
    preloadPiperVoice,
    isShortVocabWord,
    pickLocalFirstVoice,
    fetchDictionaryAudioBlob,
    DICT_FAST_FAIL_MS,
    resolveEdgeVoice,
    resolvePiperVoice,
    rateToEdgePct,
    buildCacheKey,
    splitIntoTtsChunks,
    getLastEngine: () => lastUsedEngine,
    isPlaying: () => Boolean(activeAudio && !activeAudio.paused && !activeAudio.ended),
    getCircuitState: () => ({
      open: isEdgeCircuitOpen(),
      failCount: edgeFailCount,
      openUntil: edgeCircuitOpenUntil,
    }),
    resetCircuitBreaker,
    unlockAudioOnFirstGesture,
    safeSystemSpeak,
    getEngineStatuses,
    openSettingsModal: openTtsApiSettingsModal,
    updateGearIndicator: updateGearTtsIndicator,
  };

  if (typeof window !== 'undefined' && typeof window.safeSpeakUtteranceV843 !== 'function') {
    window.safeSpeakUtteranceV843 = function safeSpeakUtteranceV843(u) {
      if (!u) return;
      safeSystemSpeak({
        text: u.text,
        lang: u.lang || 'en-GB',
        rate: u.rate || 0.96,
        pitch: u.pitch || 1.0,
        voice: u.voice || null,
        cancelPrev: false,
        onStart: () => { if (typeof u.onstart === 'function') u.onstart({ target: u }); },
        onDone: () => { if (typeof u.onend === 'function') u.onend({ target: u }); },
        onError: (e) => { if (typeof u.onerror === 'function') u.onerror(e); },
      });
    };
  }

  hookNativeSpeechSynthesis();

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('online', () => { resetCircuitBreaker(); updateGearTtsIndicator(); });
    window.addEventListener('offline', updateGearTtsIndicator);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bindGearTtsButton, { once: true });
    } else {
      bindGearTtsButton();
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', unlockAudioOnFirstGesture, { once: true, passive: true });
    document.addEventListener('touchstart', unlockAudioOnFirstGesture, { once: true, passive: true });
    document.addEventListener('click', unlockAudioOnFirstGesture, { once: true, passive: true });
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try { window.speechSynthesis.getVoices(); } catch {}
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', mountTtsSettingsUi, { once: true });
    } else {
      mountTtsSettingsUi();
    }
  }
})();
