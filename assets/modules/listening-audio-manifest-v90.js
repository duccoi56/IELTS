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
  const DB_NAME = 'ielts_audio_cache_v90';
  const DB_VERSION = 1;
  const STORE_NAME = 'tracks';

  // Memory fallback when IndexedDB is unavailable (private browsing / headless tests)
  const memStore = new Map();
  let dbPromise = null;
  let activeObjectUrl = null;
  let activeTrackId = '';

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
    return clean;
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
    const record = {
      id: key,
      blob: blob,
      size: Number(blob.size || 0),
      mimeType: String(blob.type || (meta && meta.mimeType) || 'audio/mpeg'),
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
  function resolveCloudUrl(id, cfg) {
    const key = String(id || '').trim().toLowerCase();
    const config = cfg || loadConfig();
    if (config.entries) {
      const direct = config.entries[id] || config.entries[key];
      if (direct && typeof direct === 'string' && direct.trim()) return direct.trim();
      if (direct && typeof direct === 'object' && direct.url && String(direct.url).trim()) return String(direct.url).trim();
    }
    if (config.baseUrl) {
      return config.baseUrl + '/' + encodeURIComponent(id) + config.ext;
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
          if (resp.ok) {
            const blob = await resp.blob();
            if (cfg.autoCache && blob && blob.size > 0) {
              await putTrack(key, blob, { fileName: id + cfg.ext, source: 'cloud', mimeType: blob.type || 'audio/mpeg' });
              return { tier: 'offline', source: 'cloud-cached', blob, fileName: id + cfg.ext, size: blob.size, cached: true };
            }
            return { tier: 'cloud', source: 'cloud', blob, url: cloudUrl, fileName: id + cfg.ext, cached: false };
          }
        } catch (_) {
          // Network/CORS failure -> gracefully fall back to Tier 3 TTS
        }
      } else {
        return { tier: 'cloud', source: 'cloud-url', url: cloudUrl, fileName: id + cfg.ext, cached: false };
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

  async function updateVaultButtonCounter() {
    const btn = document.getElementById('v90AudioVaultBtn');
    if (!btn) return;
    const meta = await listTrackMeta();
    const catalog = getCanonicalCatalog();
    btn.textContent = '📦 Kho Audio (' + meta.length + '/' + catalog.all.length + ')';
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
        await putTrack(target.id, file, { fileName: file.name, source: 'local', mimeType: file.type || 'audio/mpeg' });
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
            '<label class="v90-audio-btn is-primary cursor-pointer">📂 Chọn nhiều file MP3/M4A<input id="v90BulkAudioInput" type="file" accept="audio/*" multiple class="hidden" /></label>' +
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
      setTimeout(() => { wrapLegacySyncHook(); syncActiveExerciseAudioV90(); }, 600);
    } else {
      syncActiveExerciseAudioV90();
    }
  }

  // Always re-attach offline MP3 whenever user switches Listening exercise
  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'listeningExerciseSelect') {
      setTimeout(() => syncActiveExerciseAudioV90(e.target.value), 0);
    }
  });

  // Capture-phase guard on #listenPlayBtn: ensure bundled offline MP3 is attached before legacy TTS fallback can fire
  document.addEventListener('click', (e) => {
    const playBtn = e.target && e.target.closest ? e.target.closest('#listenPlayBtn') : null;
    if (playBtn) {
      const audioEl = document.getElementById('customListenAudioEl');
      const wrap = document.getElementById('customListenAudioWrap');
      const sel = document.getElementById('listeningExerciseSelect');
      const curId = String((sel && sel.value) || activeTrackId || '').trim();
      if (audioEl && wrap && curId && (!audioEl.src || wrap.classList.contains('hidden'))) {
        const cfg = loadConfig();
        const url = resolveCloudUrl(curId, cfg);
        if (url) {
          audioEl.src = url;
          audioEl.dataset.source = 'v90-offline';
          wrap.classList.remove('hidden');
          const metaEl = document.getElementById('customListenAudioMeta');
          if (metaEl) metaEl.textContent = '💾 Audio Offline (MP3 tích hợp): ' + curId + cfg.ext;
          updateSourceBadge('offline', url);
        }
      }
      return;
    }

    // Capture-phase guard on #listenPauseBtn: pause/resume HTML5 MP3 audio cleanly
    const pauseBtn = e.target && e.target.closest ? e.target.closest('#listenPauseBtn') : null;
    if (pauseBtn) {
      const audioEl = document.getElementById('customListenAudioEl');
      const wrap = document.getElementById('customListenAudioWrap');
      if (audioEl && audioEl.src && wrap && !wrap.classList.contains('hidden') && (audioEl.dataset.source === 'v90-offline' || audioEl.dataset.source === 'v90-cloud')) {
        e.stopImmediatePropagation();
        const badge = document.getElementById('listeningStatusBadge');
        if (!audioEl.paused) {
          audioEl.pause();
          if (badge) badge.textContent = 'Đã tạm dừng';
          pauseBtn.textContent = '▶ Tiếp tục';
        } else {
          audioEl.play().catch(() => {});
          if (badge) badge.textContent = 'Đang phát Audio MP3...';
          pauseBtn.textContent = '⏸ Tạm dừng';
        }
      }
    }
  }, true);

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
    openAudioVaultModalV90
  };
})();
