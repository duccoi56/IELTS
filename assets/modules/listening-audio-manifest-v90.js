/* ==================== V90.17 GÓI 4 — ĐỢT 4A: EXTERNAL AUDIO MANIFEST + INDEXEDDB OFFLINE CACHE ====================
 * Hạ tầng audio thật cho toàn bộ 47 bài Listening (23 bài luyện + 24 section thuộc 6 Full Test):
 *   1) External Audio Manifest (Base URL / JSON Manifest / Bulk Local MP3 -> IndexedDB bền vững)
 *   2) Lazy-load & Cache Offline qua IndexedDB (ielts_audio_cache_v90) kèm thống kê dung lượng (MB)
 *   3) Fallback 3 tầng tự động: IndexedDB Offline -> Cloud URL -> Web Speech / AI TTS
 *   4) 0 sửa legacy-runtime.js & skill-data.js; 0 MutationObserver; 0 setInterval; dọn ObjectURL an toàn trên Safari/iOS.
 * ============================================================================================================== */
(function () {
  if (window.__LISTENING_AUDIO_MANIFEST_V90__) return;
  window.__LISTENING_AUDIO_MANIFEST_V90__ = true;

  const CONFIG_KEY = 'ielts_audio_manifest_v90';
  const CUE_TIMES_V90 = {"l-full-s1":[0.4,5.82,15.73,25.17,37.86,48.15,56.84,73.26,84.72,105.31,113.83,127.44,137.05,161.28,171.4,188.83,198.87,219.4,229.66,244.02,255.28,272.83],"l-full-s2":[0.4,25.23,52.56,84.72,111.33,143.59,164.14,184.61,203.34,222.22,244.36,259.69],"l-full-s3":[0.4,9.74,27.95,33.99,51.08,64.35,82.92,103.97,117.77,131.73,146.92,162.08,180.06,195.97,205.68,216.04,225.97,240.22,254.12,262.67],"l-full-s4":[0.4,18.64,45.07,65.13,91.8,125.63,159.02,192.85,221.47,258.5,276.24],"l-full2-s1":[0.4,6.31,16.3,26.23,33.16,42.24,49.91,72.21,82.06,100.51,110.82,125.03,133.69,153.42,161.55,178.65,183.37,203.11,208.0,229.44],"l-full2-s2":[0.4,18.21,41.34,70.08,92.76,113.79,141.45,161.65,177.88,194.82,214.55,229.93],"l-full2-s3":[0.4,12.79,35.0,61.23,84.53,109.21,126.69,137.41,157.26,169.01,193.21,205.25,213.28,224.9,230.47,248.83,255.66,267.69],"l-full2-s4":[0.4,23.64,59.66,89.04,118.91,149.25,181.89,207.73,238.53,270.25],"l-full3-s1":[0.4,8.94,23.32,40.38,50.42,69.01,82.53,96.95,105.75,137.11,150.7,176.75,191.03,205.62,215.94,251.01,259.76,278.26,285.62],"l-full3-s2":[0.4,21.23,58.47,86.11,129.33,155.6,187.34,208.05],"l-full3-s3":[0.4,21.37,40.64,68.48,81.63,98.85,119.32,133.8,153.86,175.48,190.35,206.73,225.75,239.56],"l-full3-s4":[0.4,31.64,72.38,105.22,150.77,198.18,229.46,272.06],"l-full4-s1":[0.4,11.41,25.03,43.72,50.87,79.34,91.92,113.64,122.1,142.92,147.26,163.13,165.75,183.83,193.41,204.44,219.24],"l-full4-s2":[0.4,20.97,52.02,89.61,120.55,150.29,188.49],"l-full4-s3":[0.4,11.95,33.18,43.98,65.48,83.78,105.84,124.89,140.16,155.83,169.28,189.94,207.77,223.2],"l-full4-s4":[0.4,34.46,70.0,108.06,150.38,193.05,224.94,254.21],"l-full5-s1":[0.4,5.09,15.75,30.33,40.15,47.87,56.25,82.82,88.7,110.71,115.75,136.43,141.21,162.26,171.75,184.26,188.98,205.82,214.22],"l-full5-s2":[0.4,25.9,59.74,85.78,119.83,144.49,160.3,174.41,190.37,204.56],"l-full5-s3":[0.4,28.59,44.57,58.84,90.39,108.87,128.41,135.09,152.13,165.52,187.13,202.91,218.54,236.63,251.3],"l-full5-s4":[0.4,33.64,68.56,114.44,149.35,186.55,215.81,252.03,279.08],"l-full6-s1":[0.4,8.32,16.4,35.45,38.38,53.32,66.37,81.4,88.44,118.32,124.97,140.57,148.46,170.7,175.12,190.42,200.56,208.05,214.08],"l-full6-s2":[0.4,32.69,64.19,98.59,129.2,150.81,167.12,192.64,225.42,251.87],"l-full6-s3":[0.4,21.75,41.04,74.15,86.99,106.35,127.13,147.98,170.82,196.76,215.66,239.76],"l-full6-s4":[0.4,36.38,75.44,120.47,161.51,211.14,244.15,272.34],"l0-sec1f":[0.4,3.55,8.97,17.6,21.84,30.82,37.47,42.05,47.93],"l10-sec1c":[0.4,3.89,10.26,21.48,26.71],"l12-sec1d":[0.4,4.06,9.4,19.81,25.6],"l7-sec2b":[0.4,9.37,20.14,33.8,45.71],"l2-sec2":[0.4,8.66,22.98,38.08,50.5],"l14-sec2c":[0.4,12.13,31.7,46.6,58.85,72.53],"l3-sec3":[0.4,9.01,18.65,30.34,35.27,44.95,56.22,63.94],"l8-sec3b":[0.4,5.89,16.2,25.53,33.13],"l11-sec3c":[0.4,6.56,17.15,28.8],"l2":[0.4,9.75,24.15,42.81,53.37],"l6-sec4b":[0.4,19.64,38.71,60.78],"l9-sec4b":[0.4,12.94,26.67,45.44],"l13-sec4c":[0.4,15.47,31.56,48.27],"l-b1-1":[0.4,4.35,11.62,14.18,19.01,28.17,34.83,37.38,43.79,50.08,53.83,60.83,65.65,74.67,78.04,83.53],"l-b1-2":[0.4,4.01,8.7,16.3,20.31,24.86,27.36,30.93,33.16,41.5,45.32,54.07,58.19,64.77,69.23,71.01,75.35],"l-b1-3":[0.4,5.6,11.87,14.48,22.13,25.83,30.28,34.97,46.03,47.17,58.45,61.57,67.52,73.15,77.99,80.7],"l-b1-4":[0.4,2.87,8.3,11.55,16.58,19.69,25.62,29.4,37.13,41.97,44.85,48.27,54.64,61.74,68.08],"l-b1-5":[0.4,3.13,10.17,13.74,17.01,21.38,23.83,30.22,32.55,42.63,47.3,54.97,59.63,65.48,69.62],"l-b1-6":[0.4,5.14,10.47,17.47,20.27,29.77,36.44,40.71,48.83,55.65,59.55,67.43,70.4],"l-b1-7":[0.4,3.62,7.68,12.74,19.93,25.33,27.84,32.14,33.81,39.02,41.71,46.64,50.97,56.91,62.63],"l-b1-8":[0.4,3.15,8.16,9.94,12.84,15.62,20.95,22.18,26.2,28.27,36.16,47.02,49.14,57.83,59.59],"l-b1-9":[0.4,3.37,12.45,14.96,17.22,26.38,28.68,33.03,37.35,43.13,44.99,51.3,53.71,59.46,60.79,64.76,72.18,78.77],"l-b1-10":[0.4,3.09,7.61,10.78,15.17,24.24,30.19,36.9,40.44,49.38,51.24,59.09,61.97,66.2,70.26]};
  const DB_NAME = 'ielts_audio_cache_v90';
  const DB_VERSION = 1;
  const STORE_NAME = 'tracks';

  // Memory fallback when IndexedDB is unavailable (private browsing / headless tests)
  const memStore = new Map();
  let dbPromise = null;
  let activeObjectUrl = null;
  let activeTrackId = '';
  const failedAudioTracks = new Set();
  function isTrackFailed(id) { return failedAudioTracks.has(String(id || '').trim().toLowerCase()); }
  function markTrackFailed(id) { const k = String(id || '').trim().toLowerCase(); if (k) failedAudioTracks.add(k); }
  function clearFailedTracks() { failedAudioTracks.clear(); }

  function safeParse(raw, fallback) {
    try { return JSON.parse(raw); } catch (_) { return fallback; }
  }

  function loadConfig() {
    const def = { baseUrl: './audio', ext: '.mp3', autoCache: true, entries: {} };
    try {
      const saved = safeParse(localStorage.getItem(CONFIG_KEY) || '{}', {});
      return {
        baseUrl: typeof saved.baseUrl === 'string' ? saved.baseUrl.trim().replace(/\/+$/, '') : def.baseUrl,
        ext: typeof saved.ext === 'string' && saved.ext.startsWith('.') ? saved.ext : '.mp3',
        autoCache: saved.autoCache !== false,
        entries: saved.entries && typeof saved.entries === 'object' ? saved.entries : {}
      };
    } catch (_) {
      return def;
    }
  }

  function saveConfig(cfg) {
    const clean = {
      baseUrl: String(cfg.baseUrl || '').trim().replace(/\/+$/, ''),
      ext: String(cfg.ext || '.mp3').startsWith('.') ? String(cfg.ext) : '.' + String(cfg.ext || 'mp3'),
      autoCache: cfg.autoCache !== false,
      entries: cfg.entries && typeof cfg.entries === 'object' ? cfg.entries : {}
    };
    try { localStorage.setItem(CONFIG_KEY, JSON.stringify(clean)); } catch (_) {}
    clearFailedTracks();
    return clean;
  }

  const runtimeAudioEntries = Object.create(null);

  function normalizeAudioExt(ext, fallback) {
    const raw = String(ext || fallback || '.mp3').trim().toLowerCase();
    if (!raw) return '.mp3';
    return raw.startsWith('.') ? raw : ('.' + raw);
  }

  function inferAudioExt(urlOrName, fallbackExt) {
    const clean = String(urlOrName || '').split('#')[0].split('?')[0].trim().toLowerCase();
    const m = clean.match(/\.(m4a|mp4|mp3|ogg|wav|aac|webm)$/);
    if (m) return '.' + (m[1] === 'mp4' ? 'm4a' : m[1]);
    return normalizeAudioExt(fallbackExt, '.mp3');
  }

  function inferAudioMime(extOrName) {
    const ext = inferAudioExt(extOrName, '.mp3');
    if (ext === '.m4a' || ext === '.mp4' || ext === '.aac') return 'audio/mp4';
    if (ext === '.ogg') return 'audio/ogg';
    if (ext === '.wav') return 'audio/wav';
    if (ext === '.webm') return 'audio/webm';
    return 'audio/mpeg';
  }

  function registerRuntimeAudioEntries(entriesMap) {
    if (!entriesMap || typeof entriesMap !== 'object') return 0;
    let count = 0;
    Object.keys(entriesMap).forEach(k => {
      const key = String(k || '').trim().toLowerCase();
      if (!key) return;
      runtimeAudioEntries[key] = entriesMap[k];
      count++;
    });
    return count;
  }

  function getCanonicalCatalog() {
    const data = window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.listening === 'function'
      ? window.__INLINE_SKILL_DATA__.listening()
      : null;
    const exercises = (data && Array.isArray(data.LISTENING_EXERCISES) ? data.LISTENING_EXERCISES : []).map(ex => ({
      id: String(ex.id || '').trim(),
      title: String(ex.title || ex.id || ''),
      part: String(ex.part || ''),
      group: 'practice',
      turnsCount: Array.isArray(ex.turns) ? ex.turns.length : 0
    }));
    const sections = (data && Array.isArray(data.FULL_LISTENING_SECTIONS) ? data.FULL_LISTENING_SECTIONS : []).map(sec => ({
      id: String(sec.id || '').trim(),
      title: String(sec.title || sec.id || ''),
      part: String(sec.part || ''),
      group: 'fulltest',
      turnsCount: Array.isArray(sec.turns) ? sec.turns.length : 0
    }));
    const fullTests = (data && Array.isArray(data.FULL_LISTENING_TESTS) ? data.FULL_LISTENING_TESTS : []).map(ft => ({
      id: String(ft.id || ''),
      name: String(ft.name || ft.id || ''),
      sectionIds: Array.isArray(ft.sectionIds) ? ft.sectionIds.slice() : []
    }));
    const seenSec = new Set(sections.map(s => s.id.toLowerCase()));
    const runtimeSections = (typeof FULL_LISTENING_SECTIONS !== 'undefined' && Array.isArray(FULL_LISTENING_SECTIONS))
      ? FULL_LISTENING_SECTIONS
      : (Array.isArray(window.FULL_LISTENING_SECTIONS) ? window.FULL_LISTENING_SECTIONS : []);
    if (runtimeSections.length) {
      runtimeSections.forEach(sec => {
        const sid = String((sec && sec.id) || '').trim();
        if (!sid || seenSec.has(sid.toLowerCase())) return;
        seenSec.add(sid.toLowerCase());
        sections.push({
          id: sid,
          title: String(sec.title || sid),
          part: String(sec.part || ''),
          group: sec._sourceType === 'cambridge' ? 'cambridge' : 'fulltest',
          turnsCount: Array.isArray(sec.turns) ? sec.turns.length : 0
        });
      });
    }
    const seenFt = new Set(fullTests.map(ft => ft.id.toLowerCase()));
    const runtimeFullTests = (typeof FULL_LISTENING_TESTS !== 'undefined' && Array.isArray(FULL_LISTENING_TESTS))
      ? FULL_LISTENING_TESTS
      : (Array.isArray(window.FULL_LISTENING_TESTS) ? window.FULL_LISTENING_TESTS : []);
    if (runtimeFullTests.length) {
      runtimeFullTests.forEach(ft => {
        const fid = String((ft && ft.id) || '').trim();
        if (!fid || seenFt.has(fid.toLowerCase())) return;
        seenFt.add(fid.toLowerCase());
        fullTests.push({
          id: fid,
          name: String(ft.name || fid),
          sectionIds: Array.isArray(ft.sectionIds) ? ft.sectionIds.slice() : []
        });
      });
    }
    const all = sections.concat(exercises);
    const byId = Object.create(null);
    all.forEach(item => { byId[item.id.toLowerCase()] = item; });
    return { all, sections, exercises, fullTests, byId };
  }

  // ==================== INDEXEDDB CACHE ENGINE ====================
  function openDb() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === 'undefined') {
      dbPromise = Promise.resolve(null);
      return dbPromise;
    }
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function putTrack(id, blob, meta) {
    const key = String(id || '').trim().toLowerCase();
    if (!key || !blob) throw new Error('Invalid track id or blob');
    failedAudioTracks.delete(key);
    const record = {
      id: key,
      blob: blob,
      size: Number(blob.size || 0),
      mimeType: String(blob.type || (meta && meta.mimeType) || inferAudioMime((meta && meta.fileName) || '.mp3')),
      fileName: String((meta && meta.fileName) || (key + '.mp3')),
      source: String((meta && meta.source) || 'local'),
      savedAt: Date.now()
    };
    const db = await openDb();
    if (!db) {
      memStore.set(key, record);
      return record;
    }
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => reject(tx.error || new Error('IndexedDB put failed'));
    });
  }

  async function getTrack(id) {
    const key = String(id || '').trim().toLowerCase();
    if (!key) return null;
    const db = await openDb();
    if (!db) return memStore.get(key) || null;
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  }

  async function deleteTrack(id) {
    const key = String(id || '').trim().toLowerCase();
    if (!key) return false;
    const db = await openDb();
    if (!db) return memStore.delete(key);
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  async function clearAllTracks() {
    const db = await openDb();
    if (!db) {
      memStore.clear();
      return true;
    }
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  async function listTrackMeta() {
    const db = await openDb();
    if (!db) {
      return Array.from(memStore.values()).map(r => ({
        id: r.id, size: r.size, fileName: r.fileName, source: r.source, savedAt: r.savedAt
      }));
    }
    return new Promise((resolve) => {
      const out = [];
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).openCursor();
      req.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          const r = cursor.value;
          out.push({ id: r.id, size: r.size || 0, fileName: r.fileName || r.id, source: r.source || 'local', savedAt: r.savedAt || 0 });
          cursor.continue();
        } else {
          resolve(out);
        }
      };
      req.onerror = () => resolve([]);
    });
  }

  function formatBytes(bytes) {
    const b = Number(bytes) || 0;
    if (b < 1024) return b + ' B';
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
    return (b / (1024 * 1024)).toFixed(2) + ' MB';
  }

  // ==================== 3-TIER AUDIO RESOLUTION ====================
  function resolveEntryToUrl(entry, id, config) {
    if (!entry) return '';
    if (typeof entry === 'string') {
      const s = entry.trim();
      if (!s) return '';
      if (/^(https?:\/\/|\.{1,2}\/|\/)/i.test(s)) return s;
      return config.baseUrl ? (config.baseUrl + '/' + s.replace(/^\/+/, '')) : s;
    }
    if (typeof entry === 'object') {
      if (entry.url && String(entry.url).trim()) return String(entry.url).trim();
      const base = String(entry.baseUrl || config.baseUrl || '').replace(/\/+$/, '');
      if (entry.file && String(entry.file).trim()) {
        const f = String(entry.file).trim();
        if (/^(https?:\/\/|\.{1,2}\/|\/)/i.test(f)) return f;
        return base ? (base + '/' + f.replace(/^\/+/, '')) : f;
      }
      if (entry.ext && String(entry.ext).trim() && base) {
        return base + '/' + encodeURIComponent(id) + normalizeAudioExt(entry.ext, config.ext);
      }
    }
    return '';
  }

  function resolveCloudUrl(id, cfg) {
    const key = String(id || '').trim().toLowerCase();
    const config = cfg || loadConfig();
    if (config.entries) {
      const direct = config.entries[id] || config.entries[key];
      const resolved = resolveEntryToUrl(direct, id, config);
      if (resolved) return resolved;
    }
    if (runtimeAudioEntries[key]) {
      const rtResolved = resolveEntryToUrl(runtimeAudioEntries[key], id, config);
      if (rtResolved) return rtResolved;
    }
    if (config.baseUrl) {
      return config.baseUrl + '/' + encodeURIComponent(id) + normalizeAudioExt(config.ext, '.mp3');
    }
    return '';
  }

  async function resolveTrackV90(id, opts) {
    const options = opts || {};
    const key = String(id || '').trim().toLowerCase();
    if (!key) return { tier: 'tts', source: 'tts', url: '', cached: false };

    // Tier 1: IndexedDB Offline Cache
    const cached = await getTrack(key);
    if (cached && cached.blob) {
      return {
        tier: 'offline',
        source: 'indexeddb',
        blob: cached.blob,
        fileName: cached.fileName || (id + '.mp3'),
        size: cached.size || 0,
        cached: true
      };
    }

    // Tier 2: Cloud / External Manifest URL (lazy-fetch if requested)
    const cfg = loadConfig();
    const cloudUrl = resolveCloudUrl(id, cfg);
    if (cloudUrl) {
      if (options.fetchCloud && typeof fetch === 'function') {
        try {
          const resp = await fetch(cloudUrl, { mode: 'cors' });
          const ct = String((resp.headers && resp.headers.get && resp.headers.get('content-type')) || '').toLowerCase();
          const isBadMime = ct.includes('text/html') || ct.includes('text/plain') || ct.includes('application/json') || ct.includes('application/xml');
          if (resp.ok && !isBadMime) {
            const blob = await resp.blob();
            const blobMime = String((blob && blob.type) || '').toLowerCase();
            const isValidAudio = blob && blob.size > 512 && !blobMime.includes('text/html') && !blobMime.includes('text/plain');
            if (isValidAudio) {
              const resolvedExt = inferAudioExt(cloudUrl, cfg.ext);
              const resolvedMime = blob.type || inferAudioMime(resolvedExt);
              if (cfg.autoCache) {
                await putTrack(key, blob, { fileName: id + resolvedExt, source: 'cloud', mimeType: resolvedMime });
                return { tier: 'offline', source: 'cloud-cached', blob, fileName: id + resolvedExt, size: blob.size, cached: true };
              }
              return { tier: 'cloud', source: 'cloud', blob, url: cloudUrl, fileName: id + resolvedExt, cached: false };
            }
          }
          markTrackFailed(key);
        } catch (_) {
          // Network/CORS failure -> gracefully fall back to Tier 3 TTS
        }
      } else if (!isTrackFailed(key)) {
        return { tier: 'cloud', source: 'cloud-url', url: cloudUrl, fileName: id + inferAudioExt(cloudUrl, cfg.ext), cached: false };
      }
    }

    // Tier 3: Built-in Web Speech / AI TTS Fallback
    return { tier: 'tts', source: 'tts', url: '', cached: false };
  }

  function revokeActiveObjectUrl() {
    if (activeObjectUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      try { URL.revokeObjectURL(activeObjectUrl); } catch (_) {}
    }
    activeObjectUrl = null;
  }

  function updateSourceBadge(tier, detailText) {
    const badge = document.getElementById('v90AudioSourceBadge');
    if (!badge) return;
    badge.classList.remove('is-offline', 'is-cloud', 'is-tts');
    if (tier === 'offline') {
      badge.classList.add('is-offline');
      badge.textContent = '💾 Offline Audio';
      badge.title = detailText || 'Đang phát file audio đã lưu trong IndexedDB (hoạt động 100% offline)';
    } else if (tier === 'cloud') {
      badge.classList.add('is-cloud');
      badge.textContent = '☁️ Cloud Audio';
      badge.title = detailText || 'Sẵn sàng phát từ External Audio Manifest URL';
    } else {
      badge.classList.add('is-tts');
      badge.textContent = '🗣️ Web Speech / AI TTS';
      badge.title = 'Chưa gắn file MP3 cho bài này — đang dùng giọng trình duyệt hoặc nút Nghe bằng AI';
    }
  }


  // ==================== v90.22 COMPACT HEADER + SCRUBBER + FULL MP3 SYNC ====================
  function injectV922Styles() {
    if (document.getElementById('v922ListeningSyncStyles')) return;
    const st = document.createElement('style');
    st.id = 'v922ListeningSyncStyles';
    st.textContent = `
      .v922-header-brand-row {
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: nowrap !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 8px !important;
        width: 100% !important;
      }
      .v922-header-mode-row {
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: nowrap !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 6px !important;
        width: 100% !important;
      }
      #v90AudioSourceBadge.is-offline {
        background: #d1fae5 !important;
        color: #065f46 !important;
        border: 1px solid #6ee7b7 !important;
        font-weight: 700 !important;
        font-size: 11px !important;
        padding: 3px 9px !important;
        border-radius: 9999px !important;
        white-space: nowrap !important;
      }
      html.dark #v90AudioSourceBadge.is-offline {
        background: rgba(16, 185, 129, 0.2) !important;
        color: #6ee7b7 !important;
        border-color: rgba(52, 211, 153, 0.45) !important;
      }
      #v90AudioVaultBtn {
        white-space: nowrap !important;
        flex-shrink: 0 !important;
        padding: 4px 9px !important;
        font-size: 11.5px !important;
      }
      @media (max-width: 430px) {
        .v922-header-mode-row button {
          font-size: 11px !important;
          padding-left: 7px !important;
          padding-right: 7px !important;
        }
        #v90AudioVaultBtn {
          padding: 4px 8px !important;
          font-size: 11px !important;
        }
      }
      #v90ScrubberWrap {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 2px 0;
      }
      #v90ScrubberWrap .v90-time {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 11px;
        font-weight: 600;
        min-width: 36px;
        text-align: center;
        color: #475569;
        user-select: none;
      }
      html.dark #v90ScrubberWrap .v90-time {
        color: #cbd5e1;
      }
      #v90ScrubberInput {
        flex: 1 1 auto;
        min-width: 0;
        height: 6px;
        accent-color: #c26a4a;
        cursor: pointer;
      }
      #v90ScrubberInput:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .transcript-turn.v922-active-turn {
        background: rgba(251, 191, 36, 0.24) !important;
        box-shadow: inset 3px 0 0 #d97706;
        transition: background 0.18s ease;
      }
      html.dark .transcript-turn.v922-active-turn {
        background: rgba(245, 158, 11, 0.22) !important;
      }
    `;
    document.head.appendChild(st);
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function getActiveExerciseTurnsV90(id) {
    const key = String(id || '').trim().toLowerCase();
    const data = window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.listening === 'function'
      ? window.__INLINE_SKILL_DATA__.listening()
      : null;
    if (!data) return [];
    const list = Array.isArray(data.LISTENING_EXERCISES) ? data.LISTENING_EXERCISES : [];
    const found = list.find(e => String(e.id || '').trim().toLowerCase() === key);
    if (found && Array.isArray(found.turns)) return found.turns;
    const fts = Array.isArray(data.FULL_LISTENING_TESTS) ? data.FULL_LISTENING_TESTS : [];
    for (const ft of fts) {
      const secs = Array.isArray(ft.sections) ? ft.sections : [];
      const sec = secs.find(s => String(s.id || '').trim().toLowerCase() === key);
      if (sec && Array.isArray(sec.turns)) return sec.turns;
    }
    return [];
  }

  function getTurnCuesV90(id, durationSec, turns) {
    const list = Array.isArray(turns) ? turns : getActiveExerciseTurnsV90(id);
    const n = list.length;
    if (n <= 0) return [];
    const exact = CUE_TIMES_V90[id] || CUE_TIMES_V90[String(id || '').trim()];
    if (Array.isArray(exact) && exact.length === n) {
      return exact;
    }
    // Fallback Method A: weighted word/punctuation proportional timeline
    const dur = Number(durationSec) > 2 ? Number(durationSec) : (n * 5);
    const head = 0.4;
    const usable = Math.max(1, dur - 1.0);
    const weights = list.map(t => {
      const txt = String((t && t.text) || '');
      const words = Math.max(1, (txt.match(/[A-Za-z0-9']+/g) || []).length);
      const punct = (txt.match(/[.,!?;:—–-]/g) || []).length;
      return words + punct * 0.45 + 1.2;
    });
    const totalW = weights.reduce((a, b) => a + b, 0) || 1;
    const cues = [head];
    let acc = 0;
    for (let i = 0; i < n - 1; i++) {
      acc += weights[i];
      cues.push(Number((head + usable * (acc / totalW)).toFixed(2)));
    }
    return cues;
  }

  function findTurnIndexAtTimeV90(cues, curTime) {
    if (!cues || !cues.length) return -1;
    const t = Number(curTime) || 0;
    let idx = 0;
    for (let i = 0; i < cues.length; i++) {
      if (t + 0.12 >= cues[i]) idx = i;
      else break;
    }
    return idx;
  }

  function isExamStrictActiveV90() {
    const examBtn = document.getElementById('listenExamModeBtn');
    return Boolean(examBtn && (examBtn.classList.contains('bg-white') || examBtn.classList.contains('is-active')));
  }

  function ensureCompactScrubberV90() {
    const wrap = document.getElementById('customListenAudioWrap');
    const audioEl = document.getElementById('customListenAudioEl');
    if (!wrap || !audioEl) return null;
    let scrubWrap = document.getElementById('v90ScrubberWrap');
    if (!scrubWrap) {
      scrubWrap = document.createElement('div');
      scrubWrap.id = 'v90ScrubberWrap';
      scrubWrap.innerHTML =
        '<span id="v90TimeCur" class="v90-time">00:00</span>' +
        '<input id="v90ScrubberInput" type="range" min="0" max="100" step="0.1" value="0" aria-label="Tiến độ bài nghe" />' +
        '<span id="v90TimeDur" class="v90-time">00:00</span>';
      wrap.appendChild(scrubWrap);
      const inp = scrubWrap.querySelector('#v90ScrubberInput');
      if (inp) {
        inp.addEventListener('input', () => {
          const d = Number(audioEl.duration) || 0;
          if (d > 0 && !inp.disabled) {
            audioEl.currentTime = Math.max(0, Math.min(d, (parseFloat(inp.value) / 100) * d));
            syncMp3UiStateV90(audioEl);
          }
        });
      }
    }
    // Hide bulky meta row + native Safari <audio controls> when v90 MP3 is active
    const metaRow = document.getElementById('customListenAudioMeta')?.parentElement;
    if (audioEl.dataset.source === 'v90-offline' || audioEl.dataset.source === 'v90-cloud') {
      audioEl.classList.add('hidden');
      if (metaRow) metaRow.classList.add('hidden');
      scrubWrap.classList.remove('hidden');
    } else {
      audioEl.classList.remove('hidden');
      if (metaRow) metaRow.classList.remove('hidden');
      scrubWrap.classList.add('hidden');
    }
    return scrubWrap;
  }

  function setPlayBtnVisualV90(state) {
    const playBtn = document.getElementById('listenPlayBtn');
    if (!playBtn) return;
    if (state === 'playing') {
      playBtn.innerHTML = '<span>⏸</span> <span>Tạm dừng</span>';
    } else if (state === 'paused') {
      playBtn.innerHTML = '<span>▶</span> <span>Tiếp tục</span>';
    } else {
      playBtn.innerHTML = '<span>▶</span> <span>Nghe bài</span>';
    }
  }

  function syncMp3UiStateV90(audioEl) {
    if (!audioEl || (audioEl.dataset.source !== 'v90-offline' && audioEl.dataset.source !== 'v90-cloud')) return;
    const dur = Number(audioEl.duration) || 0;
    const cur = Number(audioEl.currentTime) || 0;
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;

    const timeCur = document.getElementById('v90TimeCur');
    const timeDur = document.getElementById('v90TimeDur');
    const scrub = document.getElementById('v90ScrubberInput');
    if (timeCur) timeCur.textContent = formatMmSs(cur);
    if (timeDur) timeDur.textContent = dur > 0 ? formatMmSs(dur) : '--:--';
    if (scrub) {
      scrub.value = String(pct.toFixed(1));
      scrub.disabled = isExamStrictActiveV90() && (!audioEl.paused || cur > 0.2);
    }

    const progBar = document.getElementById('listeningProgressBar');
    if (progBar) progBar.style.width = pct.toFixed(1) + '%';

    const sel = document.getElementById('listeningExerciseSelect');
    const curId = String((sel && sel.value) || activeTrackId || '').trim();
    const turns = getActiveExerciseTurnsV90(curId);
    const total = turns.length;
    const speakerEl = document.getElementById('listeningActiveSpeaker');
    const counterEl = document.getElementById('listeningTurnCounter');

    if (total > 0 && (cur > 0.05 || !audioEl.paused)) {
      const cues = getTurnCuesV90(curId, dur, turns);
      const tIdx = findTurnIndexAtTimeV90(cues, cur);
      if (tIdx >= 0 && tIdx < total) {
        const turn = turns[tIdx];
        if (speakerEl) speakerEl.textContent = 'Đang nói: ' + (turn.speaker || 'Speaker');
        if (counterEl) counterEl.textContent = (tIdx + 1) + ' / ' + total + ' lượt thoại';

        // Highlight matching transcript paragraph if rendered
        const tWrap = document.getElementById('listeningTranscriptWrap');
        if (tWrap) {
          const prev = tWrap.querySelector('.transcript-turn.v922-active-turn');
          const next = tWrap.querySelector('.transcript-turn[data-turn-idx="' + tIdx + '"]');
          if (prev && prev !== next) prev.classList.remove('v922-active-turn');
          if (next && !next.classList.contains('v922-active-turn')) {
            next.classList.add('v922-active-turn');
            if (!tWrap.classList.contains('hidden')) {
              try { next.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
            }
          }
        }
      }
    } else if (total > 0 && cur <= 0.05 && audioEl.paused) {
      if (speakerEl) speakerEl.textContent = 'Nhân vật đang nói: —';
      if (counterEl) counterEl.textContent = '0 / ' + total + ' lượt thoại';
    }

    if (typeof window.syncListeningMiniPlayerV90 === 'function') {
      window.syncListeningMiniPlayerV90();
    }
  }

  function bindAudioElementEventsV90(audioEl) {
    if (!audioEl || audioEl.dataset.v922Synced) return;
    audioEl.dataset.v922Synced = '1';

    audioEl.addEventListener('loadedmetadata', () => syncMp3UiStateV90(audioEl));
    audioEl.addEventListener('timeupdate', () => syncMp3UiStateV90(audioEl));
    audioEl.addEventListener('seeked', () => syncMp3UiStateV90(audioEl));
    audioEl.addEventListener('play', () => {
      if (audioEl.dataset.source !== 'v90-offline' && audioEl.dataset.source !== 'v90-cloud') return;
      const selSpeed = document.getElementById('listenSpeedSelect');
      if (selSpeed) {
        const rate = parseFloat(selSpeed.value) || 1.0;
        audioEl.playbackRate = isExamStrictActiveV90() ? Math.max(1.0, rate) : rate;
      }
      const badge = document.getElementById('listeningStatusBadge');
      if (badge) badge.textContent = 'Đang phát MP3';
      setPlayBtnVisualV90('playing');
      syncMp3UiStateV90(audioEl);
    });
    audioEl.addEventListener('pause', () => {
      if (audioEl.dataset.source !== 'v90-offline' && audioEl.dataset.source !== 'v90-cloud') return;
      if (audioEl.ended) return;
      const badge = document.getElementById('listeningStatusBadge');
      if (badge) badge.textContent = audioEl.currentTime > 0.1 ? 'Đã tạm dừng' : 'Sẵn sàng';
      setPlayBtnVisualV90(audioEl.currentTime > 0.1 ? 'paused' : 'idle');
      syncMp3UiStateV90(audioEl);
    });
    audioEl.addEventListener('ended', () => {
      if (audioEl.dataset.source !== 'v90-offline' && audioEl.dataset.source !== 'v90-cloud') return;
      const badge = document.getElementById('listeningStatusBadge');
      if (badge) badge.textContent = 'Đã phát xong';
      const speakerEl = document.getElementById('listeningActiveSpeaker');
      if (speakerEl) speakerEl.textContent = 'Hoàn tất bài nghe';
      const progBar = document.getElementById('listeningProgressBar');
      if (progBar) progBar.style.width = '100%';
      setPlayBtnVisualV90('idle');
      const tWrap = document.getElementById('listeningTranscriptWrap');
      if (tWrap) tWrap.querySelectorAll('.v922-active-turn').forEach(el => el.classList.remove('v922-active-turn'));
      if (typeof window.syncListeningMiniPlayerV90 === 'function') window.syncListeningMiniPlayerV90();
    });
    audioEl.addEventListener('error', () => {
      if (audioEl.dataset.source !== 'v90-offline' && audioEl.dataset.source !== 'v90-cloud') return;
      const sel = document.getElementById('listeningExerciseSelect');
      const curId = String((sel && sel.value) || activeTrackId || '').trim();
      const shouldAutoFallback = audioEl.dataset.v90PlayRequested === '1';
      audioEl.dataset.v90PlayRequested = '';
      fallbackMissingAudioToTtsV90(audioEl, curId, shouldAutoFallback);
    });
  }

  function fallbackMissingAudioToTtsV90(audioEl, trackId, triggerLegacyPlay) {
    if (trackId) markTrackFailed(trackId);
    if (audioEl) {
      revokeActiveObjectUrl();
      try { audioEl.pause(); } catch (_) {}
      audioEl.removeAttribute('src');
      try { audioEl.load(); } catch (_) {}
      audioEl.dataset.source = '';
      audioEl.dataset.v90PlayRequested = '';
    }
    const wrap = document.getElementById('customListenAudioWrap');
    if (wrap) wrap.classList.add('hidden');
    const scrubWrap = document.getElementById('v90ScrubberWrap');
    if (scrubWrap) scrubWrap.classList.add('hidden');
    updateSourceBadge('tts');
    setPlayBtnVisualV90('idle');
    const badge = document.getElementById('listeningStatusBadge');
    if (badge) badge.textContent = 'Chế độ Web Speech / AI TTS';
    if (triggerLegacyPlay && typeof window.showToast === 'function') {
      window.showToast('Không tìm thấy file MP3 — tự động chuyển sang giọng đọc Web Speech / AI TTS.', 'info');
    }
    if (triggerLegacyPlay) {
      const playBtn = document.getElementById('listenPlayBtn');
      if (playBtn) {
        setTimeout(() => {
          if (!audioEl || !audioEl.dataset.source) {
            playBtn.click();
          }
        }, 30);
      }
    }
  }

  function arrangeCompactHeaderV90() {
    injectV922Styles();
    const bar = document.getElementById('listeningAudioControlBar');
    const srcBadge = document.getElementById('v90AudioSourceBadge');
    const vaultBtn = document.getElementById('v90AudioVaultBtn');
    if (!bar || !srcBadge || !vaultBtn) return;

    // 1. Place #v90AudioSourceBadge on the same row as "IELTS Listening" label
    const brandLabel = Array.from(bar.querySelectorAll('span')).find(s => /^IELTS\s+LISTENING$/i.test((s.textContent || '').trim()));
    if (brandLabel && brandLabel.parentElement) {
      let brandRow = bar.querySelector('.v922-header-brand-row');
      if (!brandRow) {
        brandRow = document.createElement('div');
        brandRow.className = 'v922-header-brand-row';
        brandLabel.parentElement.insertBefore(brandRow, brandLabel);
      }
      if (brandLabel.parentElement !== brandRow) brandRow.appendChild(brandLabel);
      if (srcBadge.parentElement !== brandRow) brandRow.appendChild(srcBadge);
    }

    // 2. Place #v90AudioVaultBtn on the same horizontal row as "Luyện sâu / Thi thật (1 lượt)"
    const studyBtn = document.getElementById('listenStudyModeBtn');
    const modeToggle = studyBtn && studyBtn.parentElement ? studyBtn.parentElement : null;
    if (modeToggle && modeToggle.parentElement) {
      let modeRow = bar.querySelector('.v922-header-mode-row');
      if (!modeRow) {
        modeRow = document.createElement('div');
        modeRow.className = 'v922-header-mode-row';
        modeToggle.parentElement.insertBefore(modeRow, modeToggle);
      }
      if (modeToggle.parentElement !== modeRow) modeRow.appendChild(modeToggle);
      if (vaultBtn.parentElement !== modeRow) modeRow.appendChild(vaultBtn);
    }
  }

  async function updateVaultButtonCounter() {
    const btn = document.getElementById('v90AudioVaultBtn');
    if (!btn) return;
    const meta = await listTrackMeta();
    const catalog = getCanonicalCatalog();
    const isCompactMob = typeof window !== 'undefined' && window.innerWidth <= 430;
    btn.textContent = (isCompactMob ? '📦 Kho (' : '📦 Kho Audio (') + meta.length + '/' + catalog.all.length + ')';
  }

  async function syncActiveExerciseAudioV90(explicitId) {
    const select = document.getElementById('listeningExerciseSelect');
    const id = String(explicitId || (select && select.value) || '').trim();
    if (!id) {
      updateSourceBadge('tts');
      return { tier: 'tts' };
    }
    activeTrackId = id;
    const res = await resolveTrackV90(id, { fetchCloud: false });
    const audioEl = document.getElementById('customListenAudioEl');
    const wrap = document.getElementById('customListenAudioWrap');
    const metaEl = document.getElementById('customListenAudioMeta');

    if (res.tier === 'offline' && res.blob && audioEl && wrap) {
      revokeActiveObjectUrl();
      activeObjectUrl = URL.createObjectURL(res.blob);
      audioEl.src = activeObjectUrl;
      audioEl.dataset.source = 'v90-offline';
      wrap.classList.remove('hidden');
      if (metaEl) metaEl.textContent = '💾 Offline Audio: ' + res.fileName + ' (' + formatBytes(res.size) + ')';
      updateSourceBadge('offline', 'Offline IndexedDB: ' + res.fileName);
      bindAudioElementEventsV90(audioEl);
      ensureCompactScrubberV90();
      setPlayBtnVisualV90('idle');
      syncMp3UiStateV90(audioEl);
      return res;
    }

    if (res.tier === 'cloud' && res.url && audioEl && wrap) {
      revokeActiveObjectUrl();
      const isBundledLocal = /^\.\//.test(res.url) || res.url.startsWith('./audio');
      audioEl.src = res.url;
      audioEl.dataset.source = isBundledLocal ? 'v90-offline' : 'v90-cloud';
      wrap.classList.remove('hidden');
      if (metaEl) {
        metaEl.textContent = isBundledLocal
          ? ('💾 Audio Offline (MP3 tích hợp): ' + res.fileName)
          : ('☁️ Cloud Audio: ' + res.fileName + ' (tự lưu offline khi tải)');
      }
      updateSourceBadge(isBundledLocal ? 'offline' : 'cloud', res.url);
      bindAudioElementEventsV90(audioEl);
      ensureCompactScrubberV90();
      setPlayBtnVisualV90('idle');
      syncMp3UiStateV90(audioEl);
      // Lazy cache in background only if user clicks play
      if (!audioEl.dataset.v90LazyBound) {
        audioEl.dataset.v90LazyBound = '1';
        audioEl.addEventListener('play', () => {
          const cfg = loadConfig();
          if ((audioEl.dataset.source === 'v90-cloud' || audioEl.dataset.source === 'v90-offline') && cfg.autoCache && activeTrackId) {
            resolveTrackV90(activeTrackId, { fetchCloud: true }).then(() => updateVaultButtonCounter());
          }
        });
      }
      return res;
    }

    // Tier 3: Fallback cleanly — only clear if previous source was v90-managed
    if (audioEl && (audioEl.dataset.source === 'v90-offline' || audioEl.dataset.source === 'v90-cloud')) {
      revokeActiveObjectUrl();
      audioEl.removeAttribute('src');
      audioEl.dataset.source = '';
      if (wrap) wrap.classList.add('hidden');
    }
    updateSourceBadge('tts');
    return res;
  }

  // ==================== BULK LOCAL MP3 & MANIFEST IMPORT/EXPORT ====================
  async function importLocalAudioFilesV90(fileList) {
    const files = Array.from(fileList || []);
    const catalog = getCanonicalCatalog();
    const select = document.getElementById('listeningExerciseSelect');
    const currentId = select ? String(select.value || '').trim() : '';
    let matched = 0;
    const unmatched = [];

    for (const file of files) {
      const stem = String(file.name || '').replace(/\.[^.]+$/, '').trim().toLowerCase();
      let target = catalog.byId[stem];
      // If user uploads exactly 1 file and filename doesn't match any ID, bind it to current active exercise
      if (!target && files.length === 1 && currentId && catalog.byId[currentId.toLowerCase()]) {
        target = catalog.byId[currentId.toLowerCase()];
      }
      if (target) {
        await putTrack(target.id, file, { fileName: file.name, source: 'local', mimeType: file.type || inferAudioMime(file.name) });
        matched++;
      } else {
        unmatched.push(file.name);
      }
    }
    await updateVaultButtonCounter();
    await syncActiveExerciseAudioV90();
    return { total: files.length, matched, unmatched };
  }

  function inferVoiceRole(speaker, pitch, accentCode) {
    const sp = String(speaker || '').toLowerCase();
    const isFemale = /nữ|female|woman|girl|ms\.|mrs\.|tessa|sarah|emily|claire|anna|lisa|tutor/i.test(sp)
      ? true
      : (/nam|male|man|boy|mr\.|tom|david|mark|james|ben|alex/i.test(sp) ? false : (Number(pitch) || 1.0) >= 1.0);
    const region = accentCode || 'uk';
    return (isFemale ? 'female_' : 'male_') + region;
  }

  function exportAllScriptsBundleV90() {
    const data = window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.listening === 'function'
      ? window.__INLINE_SKILL_DATA__.listening()
      : null;
    const sections = (data && Array.isArray(data.FULL_LISTENING_SECTIONS) ? data.FULL_LISTENING_SECTIONS : []).map(x => Object.assign({ _group: 'fulltest' }, x));
    const exercises = (data && Array.isArray(data.LISTENING_EXERCISES) ? data.LISTENING_EXERCISES : []).map(x => Object.assign({ _group: 'practice' }, x));
    const all = sections.concat(exercises);
    const regions = ['uk', 'au', 'uk', 'us'];
    const tracks = all.map((item, idx) => {
      const accent = regions[idx % regions.length];
      const turns = (Array.isArray(item.turns) ? item.turns : []).map((t, ti) => ({
        index: ti + 1,
        speaker: String(t.speaker || 'Speaker'),
        pitch: Number(t.pitch) || 1.0,
        voiceRole: inferVoiceRole(t.speaker, t.pitch, accent),
        text: String(t.text || '').trim()
      }));
      const totalWords = turns.reduce((s, t) => s + (t.text ? t.text.split(/\s+/).length : 0), 0);
      const estDurationSec = Math.max(25, Math.round((totalWords / 2.4) + turns.length * 0.5));
      return {
        id: String(item.id || ''),
        group: item._group,
        part: String(item.part || ''),
        title: String(item.title || ''),
        accent: accent.toUpperCase(),
        wordCount: totalWords,
        estDurationSec: estDurationSec,
        turns: turns
      };
    });
    return {
      schema: 'ielts-listening-scripts-v90',
      version: 'v90.18',
      totalTracks: tracks.length,
      totalTurns: tracks.reduce((s, t) => s + t.turns.length, 0),
      tracks: tracks
    };
  }

  function exportManifestTemplateV90() {
    const catalog = getCanonicalCatalog();
    const cfg = loadConfig();
    const payload = {
      schema: 'ielts-audio-manifest-v90',
      version: 'v90.18',
      baseUrl: cfg.baseUrl || './audio',
      ext: cfg.ext || '.mp3',
      totalTracks: catalog.all.length,
      entries: {}
    };
    catalog.all.forEach(item => {
      const existing = cfg.entries[item.id] || cfg.entries[item.id.toLowerCase()];
      payload.entries[item.id] = {
        title: item.title,
        part: item.part,
        url: typeof existing === 'string' ? existing : (existing && existing.url ? existing.url : '')
      };
    });
    return payload;
  }

  function importManifestJsonV90(jsonObj) {
    if (!jsonObj || typeof jsonObj !== 'object') throw new Error('Tệp JSON không hợp lệ.');
    const cfg = loadConfig();
    if (typeof jsonObj.baseUrl === 'string') cfg.baseUrl = jsonObj.baseUrl.trim().replace(/\/+$/, '');
    if (typeof jsonObj.ext === 'string' && jsonObj.ext.trim()) {
      cfg.ext = jsonObj.ext.trim().startsWith('.') ? jsonObj.ext.trim() : '.' + jsonObj.ext.trim();
    }
    let importedCount = 0;
    if (jsonObj.entries && typeof jsonObj.entries === 'object') {
      const catalog = getCanonicalCatalog();
      Object.keys(jsonObj.entries).forEach(rawId => {
        const key = String(rawId || '').trim().toLowerCase();
        if (!catalog.byId[key]) return;
        const val = jsonObj.entries[rawId];
        const url = typeof val === 'string' ? val.trim() : (val && typeof val.url === 'string' ? val.url.trim() : '');
        if (url) {
          cfg.entries[catalog.byId[key].id] = { url };
          importedCount++;
        }
      });
    }
    saveConfig(cfg);
    return { baseUrl: cfg.baseUrl, importedCount };
  }

  // ==================== MINIMALIST UI: VAULT MODAL & TOOLBAR MOUNT ====================
  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  async function renderVaultModalContent(modal, statusMessage) {
    const catalog = getCanonicalCatalog();
    const cfg = loadConfig();
    const cachedMeta = await listTrackMeta();
    const cachedMap = Object.create(null);
    let totalBytes = 0;
    cachedMeta.forEach(m => { cachedMap[m.id] = m; totalBytes += (m.size || 0); });

    const cloudConfiguredCount = catalog.all.filter(item => Boolean(resolveCloudUrl(item.id, cfg))).length;

    const fullTestHtml = catalog.fullTests.map(ft => {
      const secs = ft.sectionIds.map(sid => catalog.byId[sid.toLowerCase()]).filter(Boolean);
      const cachedInTest = secs.filter(s => Boolean(cachedMap[s.id.toLowerCase()])).length;
      const canDownloadTest = secs.some(s => Boolean(resolveCloudUrl(s.id, cfg)) && !cachedMap[s.id.toLowerCase()]);
      return '<div class="v90-audio-group">' +
        '<div class="v90-audio-group-head">' +
          '<div class="min-w-0">' +
            '<div class="v90-audio-group-title">' + escapeHtml(ft.name) + '</div>' +
            '<div class="v90-audio-group-sub">Đã lưu offline: <strong>' + cachedInTest + '/' + secs.length + '</strong> section</div>' +
          '</div>' +
          (canDownloadTest
            ? '<button type="button" data-v90-prefetch-group="' + escapeHtml(ft.sectionIds.join(',')) + '" class="v90-audio-mini-btn is-primary">⬇ Tải 4 section</button>'
            : '<span class="v90-audio-pill ' + (cachedInTest === secs.length ? 'is-offline' : 'is-tts') + '">' + (cachedInTest === secs.length ? '💾 Đủ 4/4' : 'Chưa gắn URL') + '</span>') +
        '</div>' +
        '<div class="v90-audio-rows">' +
          secs.map(s => renderTrackRow(s, cachedMap[s.id.toLowerCase()], resolveCloudUrl(s.id, cfg))).join('') +
        '</div>' +
      '</div>';
    }).join('');

    const practiceHtml = catalog.exercises.map(ex => renderTrackRow(ex, cachedMap[ex.id.toLowerCase()], resolveCloudUrl(ex.id, cfg))).join('');

    modal.innerHTML =
      '<div class="v87-modal-card v90-audio-modal p-4 sm:p-5 space-y-4 text-xs">' +
        '<div class="flex items-start justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-2.5">' +
          '<div>' +
            '<div class="text-[10.5px] font-extrabold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">Listening Audio Manifest • v90.18</div>' +
            '<h3 class="text-sm sm:text-base font-extrabold mt-0.5">Kho Audio Listening &amp; Lưu Offline (47 bài)</h3>' +
          '</div>' +
          '<button type="button" id="v90CloseAudioVault" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 font-extrabold shrink-0" aria-label="Đóng">✕</button>' +
        '</div>' +

        (statusMessage ? '<div class="v90-audio-toast">' + escapeHtml(statusMessage) + '</div>' : '') +

        '<div class="v90-audio-stats">' +
          '<div class="v90-audio-stat">' +
            '<div class="v90-audio-stat-lbl">Đã lưu Offline (IndexedDB)</div>' +
            '<div class="v90-audio-stat-val">' + cachedMeta.length + ' / ' + catalog.all.length + ' bài</div>' +
          '</div>' +
          '<div class="v90-audio-stat">' +
            '<div class="v90-audio-stat-lbl">Dung lượng Cache</div>' +
            '<div class="v90-audio-stat-val">' + formatBytes(totalBytes) + '</div>' +
          '</div>' +
          '<div class="v90-audio-stat">' +
            '<div class="v90-audio-stat-lbl">Gắn nguồn Cloud / CDN</div>' +
            '<div class="v90-audio-stat-val">' + cloudConfiguredCount + ' / ' + catalog.all.length + ' bài</div>' +
          '</div>' +
        '</div>' +

        '<div class="v90-audio-panel space-y-2.5">' +
          '<div class="font-extrabold">1. Nạp hàng loạt MP3/M4A từ thiết bị (Lưu bền vững trong IndexedDB)</div>' +
          '<div class="text-[11px] opacity-80">Đặt tên file trùng ID bài (vd: <code>l-full-s1.mp3</code>, <code>l0-sec1f.mp3</code>) để tự khớp hàng loạt; hoặc chọn 1 file để gắn cho bài đang mở. Không bị mất sau khi tải lại trang.</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<label class="v90-audio-btn is-primary cursor-pointer">📂 Chọn nhiều file MP3/M4A<input id="v90BulkAudioInput" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg" multiple class="hidden" /></label>' +
            (cachedMeta.length ? '<button type="button" id="v90ClearAudioCacheBtn" class="v90-audio-btn is-danger">🗑 Xóa toàn bộ cache (' + formatBytes(totalBytes) + ')</button>' : '') +
          '</div>' +
        '</div>' +

        '<div class="v90-audio-panel space-y-2.5">' +
          '<div class="font-extrabold">2. Gắn nguồn External Audio (Base URL / CDN hoặc file Manifest JSON)</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<input id="v90AudioBaseUrlInput" type="url" value="' + escapeHtml(cfg.baseUrl) + '" placeholder="https://cdn-cua-ban.example/audio hoặc ./audio" class="v90-audio-input flex-1 min-w-[200px]" />' +
            '<select id="v90AudioExtSelect" class="v90-audio-input w-24">' +
              ['.mp3', '.m4a', '.ogg', '.wav'].map(ext => '<option value="' + ext + '"' + (cfg.ext === ext ? ' selected' : '') + '>' + ext + '</option>').join('') +
            '</select>' +
            '<button type="button" id="v90SaveAudioBaseUrlBtn" class="v90-audio-btn is-primary">Lưu URL</button>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-2 pt-1">' +
            '<label class="inline-flex items-center gap-1.5 text-[11.5px] cursor-pointer"><input type="checkbox" id="v90AudioAutoCacheChk" ' + (cfg.autoCache ? 'checked' : '') + ' /> Tự động lưu vào IndexedDB sau khi phát từ Cloud</label>' +
            '<div class="flex flex-wrap items-center gap-1.5">' +
              '<label class="v90-audio-mini-btn cursor-pointer">📥 Nạp JSON Manifest<input id="v90ImportManifestInput" type="file" accept="application/json,.json" class="hidden" /></label>' +
              '<button type="button" id="v90ExportManifestBtn" class="v90-audio-mini-btn">📤 Xuất mẫu 47 ID</button><button type="button" id="v90ExportScriptsBtn" class="v90-audio-mini-btn">📝 Xuất kịch bản 47 bài (TTS)</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<details class="v90-audio-fold" open>' +
          '<summary class="cursor-pointer font-extrabold">🎧 6 Bộ Full Test Academic (24 Section)</summary>' +
          '<div class="space-y-2.5 mt-2.5">' + fullTestHtml + '</div>' +
        '</details>' +

        '<details class="v90-audio-fold">' +
          '<summary class="cursor-pointer font-extrabold">📚 23 Bài Luyện Tập theo Kỹ năng &amp; Band</summary>' +
          '<div class="v90-audio-rows mt-2.5">' + practiceHtml + '</div>' +
        '</details>' +
      '</div>';
  }

  function renderTrackRow(item, cachedMeta, cloudUrl) {
    const statusPill = cachedMeta
      ? '<span class="v90-audio-pill is-offline">💾 Offline (' + formatBytes(cachedMeta.size) + ')</span>'
      : (cloudUrl
          ? '<span class="v90-audio-pill is-cloud">☁️ Cloud</span>'
          : '<span class="v90-audio-pill is-tts">🗣️ TTS</span>');
    const actionBtn = cachedMeta
      ? '<button type="button" data-v90-del-track="' + escapeHtml(item.id) + '" class="v90-audio-mini-btn is-danger" title="Xóa bản lưu offline">✕</button>'
      : (cloudUrl
          ? '<button type="button" data-v90-fetch-track="' + escapeHtml(item.id) + '" class="v90-audio-mini-btn is-primary" title="Tải về lưu offline">⬇</button>'
          : '');
    return '<div class="v90-audio-row">' +
      '<div class="min-w-0 flex-1">' +
        '<div class="v90-audio-row-title truncate"><code>' + escapeHtml(item.id) + '</code> · ' + escapeHtml(item.title) + '</div>' +
      '</div>' +
      '<div class="flex items-center gap-1.5 shrink-0">' + statusPill + actionBtn + '</div>' +
    '</div>';
  }

  async function openAudioVaultModalV90(statusMessage) {
    let modal = document.getElementById('v90AudioVaultModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'v90AudioVaultModal';
      modal.className = 'v87-modal-backdrop';
      document.body.appendChild(modal);
    }
    await renderVaultModalContent(modal, statusMessage);
    modal.classList.remove('hidden');
  }

  function mountListeningVaultControls() {
    const bar = document.getElementById('listeningAudioControlBar');
    if (!bar || document.getElementById('v90AudioVaultBtn')) return;
    const statusBadge = document.getElementById('listeningStatusBadge');
    const host = statusBadge && statusBadge.parentElement ? statusBadge.parentElement : bar;

    const srcBadge = document.createElement('span');
    srcBadge.id = 'v90AudioSourceBadge';
    srcBadge.className = 'v90-audio-src-badge is-tts';
    srcBadge.textContent = '🗣️ Web Speech / AI TTS';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'v90AudioVaultBtn';
    btn.className = 'v90-audio-vault-trigger';
    btn.textContent = '📦 Kho Audio (0/47)';
    btn.title = 'Quản lý External Audio Manifest & lưu MP3 offline trong IndexedDB';

    host.appendChild(srcBadge);
    host.appendChild(btn);
    arrangeCompactHeaderV90();
    updateVaultButtonCounter();
    syncActiveExerciseAudioV90();
  }

  // ==================== EVENT DELEGATION (ZERO MUTATIONOBSERVERS) ====================
  document.addEventListener('click', async (e) => {
    const target = e.target;
    if (!target || !target.closest) return;

    if (target.closest('#v90AudioVaultBtn')) {
      openAudioVaultModalV90();
      return;
    }
    if (target.closest('#v90CloseAudioVault') || target.id === 'v90AudioVaultModal') {
      const m = document.getElementById('v90AudioVaultModal');
      if (m) m.classList.add('hidden');
      return;
    }
    if (target.closest('#v90SaveAudioBaseUrlBtn')) {
      const inp = document.getElementById('v90AudioBaseUrlInput');
      const extSel = document.getElementById('v90AudioExtSelect');
      const chk = document.getElementById('v90AudioAutoCacheChk');
      const cfg = loadConfig();
      cfg.baseUrl = inp ? inp.value : '';
      cfg.ext = extSel ? extSel.value : '.mp3';
      cfg.autoCache = chk ? chk.checked : true;
      saveConfig(cfg);
      await syncActiveExerciseAudioV90();
      await openAudioVaultModalV90(cfg.baseUrl ? 'Đã lưu Base URL: ' + cfg.baseUrl : 'Đã xóa Base URL (chỉ dùng file offline & TTS).');
      return;
    }
    if (target.closest('#v90ExportScriptsBtn')) {
      const bundle = exportAllScriptsBundleV90();
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'listening-scripts-47-v90.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
    if (target.closest('#v90ExportManifestBtn')) {
      const payload = exportManifestTemplateV90();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'audio-manifest-v90.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
    if (target.closest('#v90ClearAudioCacheBtn')) {
      await clearAllTracks();
      await updateVaultButtonCounter();
      await syncActiveExerciseAudioV90();
      await openAudioVaultModalV90('Đã dọn sạch toàn bộ cache audio trong IndexedDB.');
      return;
    }
    const delBtn = target.closest('[data-v90-del-track]');
    if (delBtn) {
      const tid = delBtn.getAttribute('data-v90-del-track');
      await deleteTrack(tid);
      await updateVaultButtonCounter();
      await syncActiveExerciseAudioV90();
      await openAudioVaultModalV90('Đã xóa bản offline của bài ' + tid + '.');
      return;
    }
    const fetchBtn = target.closest('[data-v90-fetch-track]');
    if (fetchBtn) {
      const tid = fetchBtn.getAttribute('data-v90-fetch-track');
      fetchBtn.disabled = true;
      fetchBtn.textContent = '…';
      const r = await resolveTrackV90(tid, { fetchCloud: true });
      await updateVaultButtonCounter();
      await syncActiveExerciseAudioV90();
      await openAudioVaultModalV90(r.cached ? 'Đã tải và lưu offline bài ' + tid + '.' : 'Không thể tải bài ' + tid + ' — kiểm tra lại URL/CORS.');
      return;
    }
    const groupBtn = target.closest('[data-v90-prefetch-group]');
    if (groupBtn) {
      const ids = String(groupBtn.getAttribute('data-v90-prefetch-group') || '').split(',').filter(Boolean);
      groupBtn.disabled = true;
      groupBtn.textContent = 'Đang tải…';
      let ok = 0;
      for (const sid of ids) {
        const r = await resolveTrackV90(sid, { fetchCloud: true });
        if (r.cached) ok++;
      }
      await updateVaultButtonCounter();
      await syncActiveExerciseAudioV90();
      await openAudioVaultModalV90('Đã lưu offline ' + ok + '/' + ids.length + ' section.');
      return;
    }
  });

  document.addEventListener('change', async (e) => {
    const target = e.target;
    if (!target) return;
    if (target.id === 'listeningExerciseSelect') {
      setTimeout(() => syncActiveExerciseAudioV90(target.value), 0);
      return;
    }
    if (target.id === 'v90BulkAudioInput' && target.files && target.files.length) {
      const res = await importLocalAudioFilesV90(target.files);
      const msg = 'Đã lưu offline ' + res.matched + '/' + res.total + ' file vào IndexedDB.' +
        (res.unmatched.length ? ' Chưa khớp tên ID: ' + res.unmatched.slice(0, 4).join(', ') + (res.unmatched.length > 4 ? '…' : '') : '');
      await openAudioVaultModalV90(msg);
      return;
    }
    if (target.id === 'v90ImportManifestInput' && target.files && target.files[0]) {
      try {
        const text = await target.files[0].text();
        const res = importManifestJsonV90(JSON.parse(text));
        await syncActiveExerciseAudioV90();
        await openAudioVaultModalV90('Đã nạp manifest JSON: ' + res.importedCount + ' link lẻ' + (res.baseUrl ? ' • Base URL: ' + res.baseUrl : '') + '.');
      } catch (err) {
        await openAudioVaultModalV90('Lỗi nạp JSON manifest: ' + (err && err.message ? err.message : 'Định dạng không hợp lệ.'));
      }
    }
  });

  // Wrap existing syncV59LocalAudioToPlayer cleanly when available
  function wrapLegacySyncHook() {
    if (typeof window.syncV59LocalAudioToPlayer === 'function' && !window.syncV59LocalAudioToPlayer.__v90Wrapped) {
      const orig = window.syncV59LocalAudioToPlayer;
      const wrapped = function () {
        const out = orig.apply(this, arguments);
        syncActiveExerciseAudioV90();
        return out;
      };
      wrapped.__v90Wrapped = true;
      window.syncV59LocalAudioToPlayer = wrapped;
    }
  }

  function ensureLegacySyncWrapped() {
    wrapLegacySyncHook();
    if (typeof window.syncV59LocalAudioToPlayer !== 'function' || !window.syncV59LocalAudioToPlayer.__v90Wrapped) {
      setTimeout(wrapLegacySyncHook, 150);
      setTimeout(() => { wrapLegacySyncHook(); arrangeCompactHeaderV90(); syncActiveExerciseAudioV90(); }, 600);
    } else {
      syncActiveExerciseAudioV90();
    }
  }

  // Live speed sync whenever #listenSpeedSelect changes
  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'listenSpeedSelect') {
      const audioEl = document.getElementById('customListenAudioEl');
      if (audioEl && (audioEl.dataset.source === 'v90-offline' || audioEl.dataset.source === 'v90-cloud')) {
        const rate = parseFloat(e.target.value) || 1.0;
        audioEl.playbackRate = isExamStrictActiveV90() ? Math.max(1.0, rate) : rate;
      }
    }
  });

  // Capture-phase controller for #listenPlayBtn, #listenPauseBtn, #listenStopBtn & Transcript turn clicks
  document.addEventListener('click', (e) => {
    const audioEl = document.getElementById('customListenAudioEl');
    const wrap = document.getElementById('customListenAudioWrap');
    const sel = document.getElementById('listeningExerciseSelect');
    const curId = String((sel && sel.value) || activeTrackId || '').trim();

    // 1. Main Play/Pause button (#listenPlayBtn)
    const playBtn = e.target && e.target.closest ? e.target.closest('#listenPlayBtn') : null;
    if (playBtn && audioEl && wrap && curId) {
      if ((!audioEl.src || wrap.classList.contains('hidden')) && !isTrackFailed(curId)) {
        const cfg = loadConfig();
        const url = resolveCloudUrl(curId, cfg);
        if (url) {
          const isBundledLocal = /^\.\//.test(url) || url.startsWith('./audio');
          audioEl.src = url;
          audioEl.dataset.source = isBundledLocal ? 'v90-offline' : 'v90-cloud';
          wrap.classList.remove('hidden');
          updateSourceBadge(isBundledLocal ? 'offline' : 'cloud', url);
          bindAudioElementEventsV90(audioEl);
          ensureCompactScrubberV90();
        }
      }
      if (audioEl.src && (audioEl.dataset.source === 'v90-offline' || audioEl.dataset.source === 'v90-cloud')) {
        e.stopImmediatePropagation();
        bindAudioElementEventsV90(audioEl);
        ensureCompactScrubberV90();
        if (!audioEl.paused && !audioEl.ended) {
          if (!isExamStrictActiveV90()) {
            audioEl.pause();
          }
          return;
        }
        const rate = parseFloat(document.getElementById('listenSpeedSelect')?.value || '1') || 1.0;
        audioEl.playbackRate = isExamStrictActiveV90() ? Math.max(1.0, rate) : rate;
        if (audioEl.ended) audioEl.currentTime = 0;
        audioEl.dataset.v90PlayRequested = '1';
        audioEl.play().then(() => {
          audioEl.dataset.v90PlayRequested = '';
        }).catch((err) => {
          const errName = err && err.name ? String(err.name) : '';
          if (errName === 'AbortError' || errName === 'NotAllowedError') {
            audioEl.dataset.v90PlayRequested = '';
            return;
          }
          fallbackMissingAudioToTtsV90(audioEl, curId, true);
        });
        return;
      }
    }

    // 2. Legacy #listenPauseBtn
    const pauseBtn = e.target && e.target.closest ? e.target.closest('#listenPauseBtn') : null;
    if (pauseBtn && audioEl && audioEl.src && (audioEl.dataset.source === 'v90-offline' || audioEl.dataset.source === 'v90-cloud')) {
      e.stopImmediatePropagation();
      if (!audioEl.paused) audioEl.pause();
      else audioEl.play().catch(() => {});
      return;
    }

    // 3. Stop button (#listenStopBtn)
    const stopBtn = e.target && e.target.closest ? e.target.closest('#listenStopBtn') : null;
    if (stopBtn && audioEl && (audioEl.dataset.source === 'v90-offline' || audioEl.dataset.source === 'v90-cloud')) {
      audioEl.pause();
      audioEl.currentTime = 0;
      setPlayBtnVisualV90('idle');
      const tWrap = document.getElementById('listeningTranscriptWrap');
      if (tWrap) tWrap.querySelectorAll('.v922-active-turn').forEach(el => el.classList.remove('v922-active-turn'));
      setTimeout(() => syncMp3UiStateV90(audioEl), 20);
      return;
    }

    // 4. Click any turn in Transcript -> seek MP3 directly to that turn's cue time
    const turnEl = e.target && e.target.closest ? e.target.closest('#listeningTranscriptWrap .transcript-turn[data-turn-idx]') : null;
    if (turnEl && audioEl && audioEl.src && (audioEl.dataset.source === 'v90-offline' || audioEl.dataset.source === 'v90-cloud')) {
      const tIdx = parseInt(turnEl.getAttribute('data-turn-idx'), 10);
      if (Number.isFinite(tIdx) && !isExamStrictActiveV90()) {
        e.stopImmediatePropagation();
        const turns = getActiveExerciseTurnsV90(curId);
        const cues = getTurnCuesV90(curId, audioEl.duration, turns);
        if (cues[tIdx] !== undefined) {
          audioEl.currentTime = cues[tIdx];
          audioEl.play().catch((err) => {
            const errName = err && err.name ? String(err.name) : '';
            if (errName !== 'AbortError' && errName !== 'NotAllowedError') {
              fallbackMissingAudioToTtsV90(audioEl, curId, false);
            }
          });
          syncMp3UiStateV90(audioEl);
        }
      }
      return;
    }

    // 5. Re-arrange compact header after mode switches / resize
    if (e.target && e.target.closest && (e.target.closest('#listenStudyModeBtn') || e.target.closest('#listenExamModeBtn'))) {
      setTimeout(() => {
        arrangeCompactHeaderV90();
        if (audioEl) syncMp3UiStateV90(audioEl);
      }, 30);
    }
  }, true);

  window.addEventListener('resize', () => {
    arrangeCompactHeaderV90();
    updateVaultButtonCounter();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountListeningVaultControls();
      ensureLegacySyncWrapped();
    });
  } else {
    mountListeningVaultControls();
    ensureLegacySyncWrapped();
  }
  window.addEventListener('load', () => {
    mountListeningVaultControls();
    arrangeCompactHeaderV90();
    ensureLegacySyncWrapped();
  });

  // Public API for unit testing & Đợt 4B tooling
  window.LISTENING_AUDIO_V90 = {
    DB_NAME,
    CONFIG_KEY,
    loadConfig,
    saveConfig,
    getCanonicalCatalog,
    resolveCloudUrl,
    resolveTrackV90,
    registerRuntimeAudioEntries,
    inferAudioExt,
    inferAudioMime,
    putTrack,
    getTrack,
    deleteTrack,
    clearAllTracks,
    listTrackMeta,
    importLocalAudioFilesV90,
    importManifestJsonV90,
    exportManifestTemplateV90,
    exportAllScriptsBundleV90,
    syncActiveExerciseAudioV90,
    openAudioVaultModalV90,
    isTrackFailed,
    markTrackFailed,
    clearFailedTracks
  };
})();
