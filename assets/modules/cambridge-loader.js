/* ============================================================================
 * IELTS MASTERY STUDIO — CAMBRIDGE MODULAR LOADER FRAMEWORK (ĐỢT 0 / v1.0)
 * ============================================================================
 * Cho phép nạp các cuốn Cambridge IELTS theo từng mô-đun độc lập
 * (assets/modules/cambridge-20.js, cambridge-19.js, ... hoặc tệp JSON cục bộ)
 * mà KHÔNG làm phình hay sửa mã lõi skill-data.js / legacy-runtime.js.
 *
 * Tính năng:
 *  1. window.registerCambridgeBook(bookSpec) + hàng đợi __CAMBRIDGE_BOOKS_QUEUE__
 *  2. Chống trùng ID tuyệt đối với 12 bộ đề Studio (mock1..mock12) và bài đọc/nghe sẵn có
 *  3. Tự động nối dữ liệu vào READING_PASSAGES, FULL_LISTENING_SECTIONS,
 *     FULL_LISTENING_TESTS, MOCK_TESTS, MOCK_WRITING_PROMPTS_V82, SPEAKING_TOPICS
 *     và đăng ký metadata audio (.m4a / .mp3) vào LISTENING_AUDIO_V90
 *  4. Bộ lọc nguồn đề trong Mock Center: Tất cả | Kho đề Studio | Bộ Cambridge
 *     + Nạp gói Cambridge cục bộ (.json) không cần sửa mã nguồn
 * ============================================================================ */
(function (root) {
  'use strict';

  const STUDIO_MOCK_RE = /^mock([1-9]|1[0-2])$/i;
  const LOCAL_PACKS_KEY = 'ielts_cambridge_local_packs_v1';
  const FILTER_STATE_KEY = 'ielts_mock_source_filter_v1';

  const state = {
    books: Object.create(null),
    bookOrder: [],
    pendingQueue: [],
    filter: 'all',        // 'all' | 'studio' | 'cambridge'
    selectedBook: 'all',  // 'all' | 'cam20' | ...
    stylesInjected: false,
    uiMounted: false
  };

  // ==================== HELPERS ====================
  function safeStorageGet(key) {
    try {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(key, val);
      return true;
    } catch (_) {
      return false;
    }
  }

  function normalizeTextForQuote(str) {
    return String(str || '')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function getRuntimeTargets() {
    const readingPassages = (typeof READING_PASSAGES !== 'undefined' && Array.isArray(READING_PASSAGES))
      ? READING_PASSAGES
      : (Array.isArray(root.READING_PASSAGES) ? root.READING_PASSAGES : null);

    const listeningSections = (typeof FULL_LISTENING_SECTIONS !== 'undefined' && Array.isArray(FULL_LISTENING_SECTIONS))
      ? FULL_LISTENING_SECTIONS
      : (Array.isArray(root.FULL_LISTENING_SECTIONS) ? root.FULL_LISTENING_SECTIONS : null);

    const listeningTests = (typeof FULL_LISTENING_TESTS !== 'undefined' && Array.isArray(FULL_LISTENING_TESTS))
      ? FULL_LISTENING_TESTS
      : (Array.isArray(root.FULL_LISTENING_TESTS) ? root.FULL_LISTENING_TESTS : null);

    const speakingTopics = (typeof SPEAKING_TOPICS !== 'undefined' && Array.isArray(SPEAKING_TOPICS))
      ? SPEAKING_TOPICS
      : (Array.isArray(root.SPEAKING_TOPICS) ? root.SPEAKING_TOPICS : null);

    const mockTests = (typeof MOCK_TESTS !== 'undefined' && MOCK_TESTS && typeof MOCK_TESTS === 'object')
      ? MOCK_TESTS
      : (root.MOCK_TESTS && typeof root.MOCK_TESTS === 'object' ? root.MOCK_TESTS : null);

    const writingPrompts = (root.MOCK_WRITING_PROMPTS_V82 && typeof root.MOCK_WRITING_PROMPTS_V82 === 'object')
      ? root.MOCK_WRITING_PROMPTS_V82
      : null;

    return {
      readingPassages,
      listeningSections,
      listeningTests,
      speakingTopics,
      mockTests,
      writingPrompts
    };
  }

  // ==================== VALIDATOR ====================
  function validateBookSpec(bookSpec, opts) {
    const options = opts || {};
    const errors = [];
    const warnings = [];

    if (!bookSpec || typeof bookSpec !== 'object') {
      return { valid: false, errors: ['bookSpec phải là object hợp lệ'], warnings };
    }

    const bookId = String(bookSpec.id || '').trim();
    const bookNumber = Number(bookSpec.bookNumber);
    const title = String(bookSpec.title || '').trim();

    if (!bookId || !/^[a-z0-9_-]{3,40}$/i.test(bookId)) {
      errors.push('id cuốn sách không hợp lệ (ví dụ: "cam20")');
    }
    if (!Number.isInteger(bookNumber) || bookNumber < 1 || bookNumber > 99) {
      errors.push('bookNumber phải là số nguyên (ví dụ: 20)');
    }
    if (!title) {
      errors.push('Thiếu title cuốn sách (ví dụ: "Cambridge IELTS 20")');
    }

    const readingPassages = Array.isArray(bookSpec.readingPassages) ? bookSpec.readingPassages : [];
    const listeningSections = Array.isArray(bookSpec.listeningSections) ? bookSpec.listeningSections : [];
    const listeningTests = Array.isArray(bookSpec.listeningTests) ? bookSpec.listeningTests : [];
    const mockTests = Array.isArray(bookSpec.mockTests) ? bookSpec.mockTests : [];
    const writingTask1 = Array.isArray(bookSpec.writingTask1) ? bookSpec.writingTask1 : [];
    const writingTask2 = Array.isArray(bookSpec.writingTask2) ? bookSpec.writingTask2 : [];
    const speakingTopics = Array.isArray(bookSpec.speakingTopics) ? bookSpec.speakingTopics : [];

    // Check internal duplicate IDs + passage evidenceQuote integrity
    const rMap = Object.create(null);
    for (const p of readingPassages) {
      if (!p || !p.id || !p.title || !Array.isArray(p.paragraphs) || !Array.isArray(p.questions)) {
        errors.push(`Reading passage thiếu trường bắt buộc (id/title/paragraphs/questions): ${p && p.id}`);
        continue;
      }
      if (rMap[p.id]) errors.push(`Trùng Reading passage id trong cùng gói: ${p.id}`);
      rMap[p.id] = p;

      const joinedText = normalizeTextForQuote(
        p.paragraphs.map(par => (typeof par === 'string' ? par : (par && (par.text || par.body || par.content)) || '')).join(' ')
      );
      for (const q of p.questions) {
        if (!q || !q.id) {
          errors.push(`Reading ${p.id} có câu hỏi thiếu id`);
          continue;
        }
        if (q.evidenceQuote && joinedText) {
          const normQuote = normalizeTextForQuote(q.evidenceQuote);
          if (normQuote && !joinedText.includes(normQuote)) {
            errors.push(`Reading ${p.id}/${q.id}: evidenceQuote không khớp nguyên văn trong paragraphs`);
          }
        }
      }
    }

    const lMap = Object.create(null);
    for (const sec of listeningSections) {
      if (!sec || !sec.id || !Array.isArray(sec.questions)) {
        errors.push(`Listening section thiếu trường bắt buộc (id/questions): ${sec && sec.id}`);
        continue;
      }
      if (lMap[sec.id]) errors.push(`Trùng Listening section id trong cùng gói: ${sec.id}`);
      lMap[sec.id] = sec;
    }

    // Validate mock tests & Studio ID collision guard
    const targets = getRuntimeTargets();
    const seenMocks = new Set();
    for (const m of mockTests) {
      if (!m || !m.id || !m.name) {
        errors.push(`Mock test thiếu id hoặc name: ${m && m.id}`);
        continue;
      }
      if (STUDIO_MOCK_RE.test(m.id)) {
        errors.push(`Xung đột ID với Kho đề Studio (${m.id}): đề Cambridge phải dùng tiền tố riêng như "cam20-t1"`);
        continue;
      }
      if (seenMocks.has(m.id)) {
        errors.push(`Trùng Mock test id trong cùng gói: ${m.id}`);
      }
      seenMocks.add(m.id);

      if (
        !options.allowOverwriteSameBook &&
        targets.mockTests &&
        targets.mockTests[m.id] &&
        targets.mockTests[m.id]._cambridgeId !== bookId
      ) {
        errors.push(`Xung đột Mock test id "${m.id}" với đề đã đăng ký trước đó`);
      }

      const rIds = Array.isArray(m.readingIds) ? m.readingIds : [];
      const lIds = Array.isArray(m.listeningIds) ? m.listeningIds : [];

      if (options.strictCounts) {
        let rTotal = 0;
        for (const rid of rIds) {
          const p = rMap[rid] || (targets.readingPassages && targets.readingPassages.find(x => x && x.id === rid));
          if (!p) errors.push(`Mock ${m.id} tham chiếu Reading id không tồn tại: ${rid}`);
          else rTotal += Array.isArray(p.questions) ? p.questions.length : 0;
        }
        if (rIds.length > 0 && rTotal !== 40) {
          errors.push(`Mock ${m.id} có tổng số câu Reading = ${rTotal} (chuẩn Cambridge phải = 40)`);
        }

        let lTotal = 0;
        for (const lid of lIds) {
          const s = lMap[lid] || (targets.listeningSections && targets.listeningSections.find(x => x && x.id === lid));
          if (!s) errors.push(`Mock ${m.id} tham chiếu Listening id không tồn tại: ${lid}`);
          else lTotal += Array.isArray(s.questions) ? s.questions.length : 0;
        }
        if (lIds.length > 0 && lTotal !== 40) {
          errors.push(`Mock ${m.id} có tổng số câu Listening = ${lTotal} (chuẩn Cambridge phải = 40)`);
        }
      }
    }

    // Validate audioEntries format if provided
    if (bookSpec.audioEntries && typeof bookSpec.audioEntries === 'object') {
      for (const [trackId, entry] of Object.entries(bookSpec.audioEntries)) {
        if (typeof entry === 'string') {
          if (!/\.(mp3|m4a|wav|ogg)(\?.*)?$/i.test(entry) && !/^https?:\/\//i.test(entry)) {
            warnings.push(`audioEntries["${trackId}"] không có đuôi .mp3/.m4a rõ ràng`);
          }
        } else if (entry && typeof entry === 'object') {
          if (!entry.url && !entry.file && !entry.ext) {
            errors.push(`audioEntries["${trackId}"] phải có ít nhất 1 trường url, file hoặc ext`);
          }
        } else {
          errors.push(`audioEntries["${trackId}"] không hợp lệ`);
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      stats: {
        bookId,
        bookNumber,
        readingPassages: readingPassages.length,
        listeningSections: listeningSections.length,
        listeningTests: listeningTests.length,
        writingTask1: writingTask1.length,
        writingTask2: writingTask2.length,
        speakingTopics: speakingTopics.length,
        mockTests: mockTests.length
      }
    };
  }

  // ==================== MERGE INTO RUNTIME ====================
  function mergeArrayUnique(targetArr, items, idKey) {
    if (!Array.isArray(targetArr) || !Array.isArray(items) || !items.length) return 0;
    const key = idKey || 'id';
    const existing = new Set(targetArr.filter(Boolean).map(x => String(x[key] || '')));
    let added = 0;
    for (const item of items) {
      if (!item || !item[key]) continue;
      const itemId = String(item[key]);
      if (!existing.has(itemId)) {
        targetArr.push(item);
        existing.add(itemId);
        added++;
      }
    }
    return added;
  }

  function applyBookToRuntime(bookSpec) {
    const targets = getRuntimeTargets();
    const bookId = String(bookSpec.id).trim();
    const bookNumber = Number(bookSpec.bookNumber);
    const added = {
      readingPassages: 0,
      listeningSections: 0,
      listeningTests: 0,
      writingTask1: 0,
      writingTask2: 0,
      speakingTopics: 0,
      mockTests: 0,
      audioEntries: 0
    };

    if (targets.readingPassages && Array.isArray(bookSpec.readingPassages)) {
      const taggedR = bookSpec.readingPassages.map(p => Object.assign({}, p, {
        _cambridgeBook: bookNumber,
        _cambridgeId: bookId,
        _sourceType: 'cambridge'
      }));
      added.readingPassages = mergeArrayUnique(targets.readingPassages, taggedR, 'id');
      try { if (typeof renderReadingSelect === 'function') renderReadingSelect(); } catch (_) {}
    }

    if (targets.listeningSections && Array.isArray(bookSpec.listeningSections)) {
      const taggedL = bookSpec.listeningSections.map(s => Object.assign({}, s, {
        _cambridgeBook: bookNumber,
        _cambridgeId: bookId,
        _sourceType: 'cambridge'
      }));
      added.listeningSections = mergeArrayUnique(targets.listeningSections, taggedL, 'id');
    }

    if (targets.listeningTests && Array.isArray(bookSpec.listeningTests)) {
      const taggedLT = bookSpec.listeningTests.map(t => Object.assign({}, t, {
        _cambridgeBook: bookNumber,
        _cambridgeId: bookId,
        _sourceType: 'cambridge'
      }));
      added.listeningTests = mergeArrayUnique(targets.listeningTests, taggedLT, 'id');
      try { if (typeof renderListeningSelect === 'function') renderListeningSelect(); } catch (_) {}
    }

    if (targets.writingPrompts) {
      if (Array.isArray(bookSpec.writingTask1) && Array.isArray(targets.writingPrompts.t1)) {
        added.writingTask1 = mergeArrayUnique(targets.writingPrompts.t1, bookSpec.writingTask1, 'id');
      }
      if (Array.isArray(bookSpec.writingTask2) && Array.isArray(targets.writingPrompts.t2)) {
        added.writingTask2 = mergeArrayUnique(targets.writingPrompts.t2, bookSpec.writingTask2, 'id');
      }
    }

    if (targets.speakingTopics && Array.isArray(bookSpec.speakingTopics)) {
      const taggedS = bookSpec.speakingTopics.map(t => Object.assign({}, t, {
        _cambridgeBook: bookNumber,
        _cambridgeId: bookId,
        _sourceType: 'cambridge'
      }));
      added.speakingTopics = mergeArrayUnique(targets.speakingTopics, taggedS, 'id');
      try { if (typeof renderSpeakingSelect === 'function') renderSpeakingSelect(); } catch (_) {}
    }

    if (targets.mockTests && Array.isArray(bookSpec.mockTests)) {
      for (const m of bookSpec.mockTests) {
        if (!m || !m.id || STUDIO_MOCK_RE.test(m.id)) continue;
        targets.mockTests[m.id] = {
          id: m.id,
          name: m.name,
          readingIds: Array.isArray(m.readingIds) ? m.readingIds.slice() : [],
          readingMinutes: Number(m.readingMinutes) || 60,
          listeningIds: Array.isArray(m.listeningIds) ? m.listeningIds.slice() : [],
          listeningMinutes: Number(m.listeningMinutes) || 30,
          writingT1Id: m.writingT1Id || m.writingTask1Id || '',
          writingTask1Id: m.writingTask1Id || m.writingT1Id || '',
          writingT2Id: m.writingT2Id || m.writingTask2Id || '',
          writingTask2Id: m.writingTask2Id || m.writingT2Id || '',
          writingMinutes: Number(m.writingMinutes) || 60,
          speakingTopicIds: Array.isArray(m.speakingTopicIds) ? m.speakingTopicIds.slice() : [],
          _cambridgeBook: bookNumber,
          _cambridgeId: bookId,
          _sourceType: 'cambridge'
        };
        added.mockTests++;
      }
    }

    // Register per-track audio manifest metadata (.m4a / .mp3)
    if (bookSpec.audioEntries && typeof bookSpec.audioEntries === 'object') {
      const audioApi = root.LISTENING_AUDIO_V90;
      if (audioApi && typeof audioApi.registerRuntimeAudioEntries === 'function') {
        added.audioEntries = audioApi.registerRuntimeAudioEntries(bookSpec.audioEntries);
      }
    }

    return added;
  }

  function registerCambridgeBook(bookSpec, opts) {
    const check = validateBookSpec(bookSpec, opts);
    if (!check.valid) {
      const msg = '[CambridgeLoader] Từ chối nạp gói sách: ' + check.errors.join(' | ');
      if (typeof console !== 'undefined' && console.error) console.error(msg);
      return { ok: false, errors: check.errors, warnings: check.warnings };
    }

    const bookId = String(bookSpec.id).trim();
    const record = {
      id: bookId,
      bookNumber: Number(bookSpec.bookNumber),
      title: String(bookSpec.title).trim(),
      audioFormat: String(bookSpec.audioFormat || '.mp3'),
      version: String(bookSpec.version || '1.0'),
      source: (opts && opts.source) || 'module',
      spec: bookSpec,
      mockIds: (bookSpec.mockTests || []).map(m => m.id)
    };

    state.books[bookId] = record;
    if (!state.bookOrder.includes(bookId)) {
      state.bookOrder.push(bookId);
      state.bookOrder.sort((a, b) => (state.books[b].bookNumber || 0) - (state.books[a].bookNumber || 0));
    }

    const targets = getRuntimeTargets();
    let merged = null;
    if (targets.mockTests || targets.readingPassages || targets.listeningSections || targets.writingPrompts) {
      merged = applyBookToRuntime(bookSpec);
    }
    // Always keep bookId queued until ALL runtime targets (including lazy-hydrated
    // MOCK_TESTS, READING_PASSAGES, FULL_LISTENING_SECTIONS, SPEAKING_TOPICS) are synced.
    if (!isBookFullyHydrated(bookSpec)) {
      if (!state.pendingQueue.includes(bookId)) state.pendingQueue.push(bookId);
      startHydrationWatcher();
    }

    syncMockCenterUI();
    dispatchBooksUpdated(bookId);

    return {
      ok: true,
      bookId,
      stats: check.stats,
      merged,
      warnings: check.warnings
    };
  }

  function isBookFullyHydrated(bookSpec) {
    if (!bookSpec) return true;
    const targets = getRuntimeTargets();
    const needMocks = Array.isArray(bookSpec.mockTests) && bookSpec.mockTests.length > 0;
    const needReading = Array.isArray(bookSpec.readingPassages) && bookSpec.readingPassages.length > 0;
    const needListening = Array.isArray(bookSpec.listeningSections) && bookSpec.listeningSections.length > 0;
    const needSpeaking = Array.isArray(bookSpec.speakingTopics) && bookSpec.speakingTopics.length > 0;
    const needWriting = (Array.isArray(bookSpec.writingTask1) && bookSpec.writingTask1.length > 0)
      || (Array.isArray(bookSpec.writingTask2) && bookSpec.writingTask2.length > 0);

    if (needMocks && (!targets.mockTests || !bookSpec.mockTests.every(m => targets.mockTests[m.id]))) return false;
    if (needReading && (!targets.readingPassages || !bookSpec.readingPassages.every(p => targets.readingPassages.some(x => x && x.id === p.id)))) return false;
    if (needListening && (!targets.listeningSections || !bookSpec.listeningSections.every(s => targets.listeningSections.some(x => x && x.id === s.id)))) return false;
    if (needSpeaking && (!targets.speakingTopics || !bookSpec.speakingTopics.every(t => targets.speakingTopics.some(x => x && x.id === t.id)))) return false;
    if (needWriting && (!targets.writingPrompts || !Array.isArray(targets.writingPrompts.t1))) return false;
    return true;
  }

  function ensureAllBooksHydrated() {
    let anyChanged = false;
    state.bookOrder.forEach(id => {
      const rec = state.books[id];
      if (!rec || !rec.spec) return;
      if (!isBookFullyHydrated(rec.spec)) {
        const res = applyBookToRuntime(rec.spec);
        if (res && Object.values(res).some(v => v > 0)) anyChanged = true;
      }
    });
    state.pendingQueue = state.bookOrder.filter(id => state.books[id] && !isBookFullyHydrated(state.books[id].spec));
    if (anyChanged) {
      syncMockCenterUI();
      dispatchBooksUpdated(null);
    } else if (typeof document !== 'undefined') {
      updateFilterBarCountsAndActiveState();
    }
    return state.pendingQueue.length === 0;
  }

  let hydrationTimer = null;
  let hydrationTicks = 0;
  function startHydrationWatcher() {
    if (typeof setInterval !== 'function' || hydrationTimer) return;
    hydrationTicks = 0;
    hydrationTimer = setInterval(() => {
      hydrationTicks++;
      const allDone = ensureAllBooksHydrated();
      if (allDone || hydrationTicks >= 80) {
        clearInterval(hydrationTimer);
        hydrationTimer = null;
      }
    }, 150);
  }

  function flushPendingBooks() {
    ensureAllBooksHydrated();
    syncMockCenterUI();
  }

  function dispatchBooksUpdated(bookId) {
    if (typeof root.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
      try {
        root.dispatchEvent(new CustomEvent('cambridge:books-updated', {
          detail: {
            bookId: bookId || null,
            books: listBooks()
          }
        }));
      } catch (_) {}
    }
  }

  function listBooks() {
    return state.bookOrder.map(id => {
      const b = state.books[id];
      return {
        id: b.id,
        bookNumber: b.bookNumber,
        title: b.title,
        audioFormat: b.audioFormat,
        version: b.version,
        source: b.source,
        mockCount: b.mockIds.length,
        mockIds: b.mockIds.slice()
      };
    });
  }

  function getBook(bookId) {
    return state.books[String(bookId || '').trim()] || null;
  }

  // ==================== LOCAL JSON PACK IMPORT ====================
  function importPackFromJson(jsonTextOrObj, opts) {
    const options = Object.assign({ persist: true }, opts || {});
    let parsed = jsonTextOrObj;
    if (typeof jsonTextOrObj === 'string') {
      try {
        parsed = JSON.parse(jsonTextOrObj);
      } catch (e) {
        return { ok: false, errors: ['File JSON không hợp lệ: ' + e.message] };
      }
    }

    const packs = Array.isArray(parsed)
      ? parsed
      : (parsed && Array.isArray(parsed.books) ? parsed.books : [parsed]);

    const results = [];
    for (const pack of packs) {
      const res = registerCambridgeBook(pack, { source: 'local-json', allowOverwriteSameBook: true });
      results.push(res);
      if (res.ok && options.persist) {
        persistLocalPack(pack);
      }
    }
    const okCount = results.filter(r => r.ok).length;
    return {
      ok: okCount > 0 && okCount === results.length,
      imported: okCount,
      total: results.length,
      results
    };
  }

  function persistLocalPack(pack) {
    try {
      const raw = safeStorageGet(LOCAL_PACKS_KEY);
      const map = raw ? JSON.parse(raw) : {};
      map[String(pack.id)] = pack;
      safeStorageSet(LOCAL_PACKS_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function restoreLocalPacks() {
    const raw = safeStorageGet(LOCAL_PACKS_KEY);
    if (!raw) return;
    try {
      const map = JSON.parse(raw);
      if (map && typeof map === 'object') {
        Object.values(map).forEach(pack => {
          if (pack && pack.id) registerCambridgeBook(pack, { source: 'local-json', allowOverwriteSameBook: true });
        });
      }
    } catch (_) {}
  }

  function clearLocalPacks() {
    try {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(LOCAL_PACKS_KEY);
    } catch (_) {}
    return true;
  }

  // ==================== MOCK CENTER SOURCE FILTER UI ====================
  function injectFilterStyles() {
    if (state.stylesInjected || typeof document === 'undefined') return;
    if (document.getElementById('cambridgeLoaderStylesV1')) {
      state.stylesInjected = true;
      return;
    }
    const style = document.createElement('style');
    style.id = 'cambridgeLoaderStylesV1';
    style.textContent = `
      #cambridgeSourceFilterBar {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding-top: 8px;
        margin-top: 2px;
        border-top: 1px solid rgba(148, 163, 184, 0.22);
      }
      .cam-filter-pills {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px;
      }
      .cam-filter-pill {
        appearance: none;
        border: 1px solid rgba(148, 163, 184, 0.35);
        background: rgba(30, 41, 59, 0.85);
        color: #cbd5e1;
        font-size: 11.5px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 9999px;
        cursor: pointer;
        transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        white-space: nowrap;
      }
      .cam-filter-pill:hover {
        background: rgba(51, 65, 85, 0.95);
        color: #ffffff;
      }
      .cam-filter-pill.is-active {
        background: #ffffff;
        color: #0f172a;
        border-color: #ffffff;
      }
      .cam-filter-pill.is-cambridge.is-active {
        background: #fbbf24;
        color: #0f172a;
        border-color: #fbbf24;
      }
      .cam-filter-actions {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }
      #cambridgeBookFilterSelect {
        background: rgba(30, 41, 59, 0.95);
        color: #f8fafc;
        border: 1px solid rgba(251, 191, 36, 0.45);
        border-radius: 8px;
        font-size: 11.5px;
        font-weight: 700;
        padding: 4px 8px;
        max-width: 190px;
      }
      .cam-import-pack-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border: 1px dashed rgba(148, 163, 184, 0.55);
        background: rgba(15, 23, 42, 0.65);
        color: #e2e8f0;
        font-size: 11px;
        font-weight: 700;
        padding: 4px 9px;
        border-radius: 8px;
        cursor: pointer;
        white-space: nowrap;
      }
      .cam-import-pack-btn:hover {
        border-color: #fbbf24;
        color: #fde68a;
      }
      #cambridgeFilterEmptyNotice {
        width: 100%;
        font-size: 11.5px;
        color: #fde68a;
        background: rgba(251, 191, 36, 0.12);
        border: 1px solid rgba(251, 191, 36, 0.3);
        border-radius: 8px;
        padding: 6px 10px;
        margin-top: 2px;
      }
      @media (max-width: 430px) {
        .cam-filter-pill {
          font-size: 11px;
          padding: 4px 8px;
        }
        .cam-import-pack-btn {
          font-size: 10.5px;
          padding: 4px 7px;
        }
      }
    `;
    document.head.appendChild(style);
    state.stylesInjected = true;
  }

  function countStudioMocks(sel) {
    const mockMap = (typeof root !== 'undefined' && root.MOCK_TESTS) || (typeof window !== 'undefined' && window.MOCK_TESTS);
    const fromData = mockMap ? Object.keys(mockMap).filter(k => STUDIO_MOCK_RE.test(k)).length : 0;
    const fromSel = sel ? Array.from(sel.querySelectorAll('option')).filter(o => STUDIO_MOCK_RE.test(o.value)).length : 0;
    return Math.max(fromData, fromSel) || 12;
  }

  function countCambridgeMocks() {
    return state.bookOrder.reduce((sum, id) => sum + (state.books[id] ? state.books[id].mockIds.length : 0), 0);
  }

  function syncSelectOptionsWithBooks() {
    if (typeof document === 'undefined') return;
    const sel = document.getElementById('mockTestSelect');
    if (!sel) return;

    // Ensure every registered Cambridge book has its own <optgroup data-cambridge-book="...">
    // NEVER touch the 2 existing Studio <optgroup> buckets!
    state.bookOrder.forEach(bookId => {
      const book = state.books[bookId];
      if (!book || !book.spec || !Array.isArray(book.spec.mockTests)) return;
      let grp = sel.querySelector(`optgroup[data-cambridge-book="${bookId}"]`);
      if (!grp) {
        grp = document.createElement('optgroup');
        grp.setAttribute('data-cambridge-book', bookId);
        sel.appendChild(grp);
      }
      const hasAudioFiles = book.spec && book.spec.audioEntries && Object.keys(book.spec.audioEntries).length > 0;
        const audioTag = hasAudioFiles ? book.audioFormat.toUpperCase() : 'Audioscript • TTS';
        grp.label = `${book.title} — ${book.spec.mockTests.length} đề chuẩn (${audioTag})`;

      book.spec.mockTests.forEach(m => {
        if (!m || !m.id || STUDIO_MOCK_RE.test(m.id)) return;
        let opt = grp.querySelector(`option[value="${m.id}"]`);
        if (!opt) {
          opt = document.createElement('option');
          opt.value = m.id;
          opt.setAttribute('data-source-type', 'cambridge');
          opt.setAttribute('data-cambridge-book', bookId);
          grp.appendChild(opt);
        }
        opt.textContent = m.name;
      });
    });
  }

  function applySourceFilterToSelect() {
    if (typeof document === 'undefined') return;
    const sel = document.getElementById('mockTestSelect');
    if (!sel) return;

    const camCount = countCambridgeMocks();
    const effectiveFilter = (state.filter === 'cambridge' && camCount === 0) ? 'cambridge-empty' : state.filter;

    const groups = Array.from(sel.querySelectorAll('optgroup'));
    groups.forEach(grp => {
      const camBookId = grp.getAttribute('data-cambridge-book');
      const isCam = Boolean(camBookId);
      let visible = true;

      if (effectiveFilter === 'studio') {
        visible = !isCam;
      } else if (effectiveFilter === 'cambridge') {
        visible = isCam && (state.selectedBook === 'all' || state.selectedBook === camBookId);
      } else if (effectiveFilter === 'cambridge-empty') {
        // Keep Studio options usable so active exam doesn't break while showing empty notice
        visible = true;
      }

      grp.hidden = !visible;
      Array.from(grp.querySelectorAll('option')).forEach(opt => {
        opt.hidden = !visible;
        opt.disabled = !visible;
      });
    });

    // Ensure currently selected option is visible
    const activeOpt = sel.options[sel.selectedIndex];
    if (activeOpt && (activeOpt.hidden || activeOpt.disabled)) {
      const firstVisible = Array.from(sel.options).find(o => !o.hidden && !o.disabled);
      if (firstVisible) {
        sel.value = firstVisible.value;
        sel.dispatchEvent(new Event('change'));
      }
    }

    // Update empty notice
    const notice = document.getElementById('cambridgeFilterEmptyNotice');
    if (notice) {
      if (state.filter === 'cambridge' && camCount === 0) {
        notice.hidden = false;
      } else {
        notice.hidden = true;
      }
    }
  }

  function mountMockCenterFilterUI() {
    if (typeof document === 'undefined') return false;
    const sel = document.getElementById('mockTestSelect');
    const strip = document.getElementById('mock8ProgressStrip');
    const examBar = sel ? sel.closest('.ielts-exam-bar') : null;
    if (!sel || !examBar) return false;

    injectFilterStyles();

    let bar = document.getElementById('cambridgeSourceFilterBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'cambridgeSourceFilterBar';
      bar.setAttribute('role', 'region');
      bar.setAttribute('aria-label', 'Bộ lọc nguồn đề Mock Test');
      bar.innerHTML = `
        <div class="cam-filter-pills" role="tablist" aria-label="Nguồn đề thi thử">
          <button type="button" class="cam-filter-pill" data-cam-filter="all" role="tab">Tất cả</button>
          <button type="button" class="cam-filter-pill" data-cam-filter="studio" role="tab">Kho đề Studio</button>
          <button type="button" class="cam-filter-pill is-cambridge" data-cam-filter="cambridge" role="tab">Bộ Cambridge</button>
        </div>
        <div class="cam-filter-actions">
          <select id="cambridgeBookFilterSelect" aria-label="Chọn cuốn Cambridge" hidden>
            <option value="all">Tất cả cuốn Cambridge</option>
          </select>
          <label class="cam-import-pack-btn" title="Nạp gói đề Cambridge dạng JSON cục bộ">
            📥 Nạp gói Cambridge (.json)
            <input id="cambridgeLocalPackInput" type="file" accept="application/json,.json" hidden />
          </label>
        </div>
        <div id="cambridgeFilterEmptyNotice" hidden>
          Chưa có cuốn Cambridge nào được nạp (0 đề). Hệ thống đã sẵn sàng cho Đợt 1 (Cambridge 20) hoặc bạn có thể bấm <strong>Nạp gói Cambridge (.json)</strong>.
        </div>
      `;

      if (strip && strip.parentNode === examBar) {
        examBar.insertBefore(bar, strip);
      } else {
        examBar.appendChild(bar);
      }

      // Wire filter pill clicks
      bar.querySelectorAll('[data-cam-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          setSourceFilter(btn.getAttribute('data-cam-filter'), state.selectedBook);
        });
      });

      // Wire book selector
      const bookSel = document.getElementById('cambridgeBookFilterSelect');
      if (bookSel) {
        bookSel.addEventListener('change', () => {
          setSourceFilter('cambridge', bookSel.value || 'all');
        });
      }

      // Wire local JSON pack import
      const fileInput = document.getElementById('cambridgeLocalPackInput');
      if (fileInput) {
        fileInput.addEventListener('change', (e) => {
          const file = e.target && e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            const res = importPackFromJson(String(reader.result || ''), { persist: true });
            if (res.ok) {
              setSourceFilter('cambridge', 'all');
              if (typeof showToast === 'function') {
                showToast(`✅ Đã nạp ${res.imported} gói Cambridge thành công!`, 'success');
              }
            } else {
              const firstErr = (res.results && res.results[0] && res.results[0].errors && res.results[0].errors[0]) || (res.errors && res.errors[0]) || 'Gói JSON không đúng chuẩn';
              if (typeof showToast === 'function') showToast('❌ ' + firstErr, 'error');
              else if (typeof alert === 'function') alert('Lỗi nạp gói Cambridge: ' + firstErr);
            }
            fileInput.value = '';
          };
          reader.readAsText(file, 'utf-8');
        });
      }
    }

    state.uiMounted = true;
    return true;
  }

  function updateFilterBarCountsAndActiveState() {
    if (typeof document === 'undefined') return;
    const bar = document.getElementById('cambridgeSourceFilterBar');
    const sel = document.getElementById('mockTestSelect');
    if (!bar) return;

    const studioCount = countStudioMocks(sel);
    const camCount = countCambridgeMocks();
    const totalCount = studioCount + camCount;

    const btnAll = bar.querySelector('[data-cam-filter="all"]');
    const btnStudio = bar.querySelector('[data-cam-filter="studio"]');
    const btnCam = bar.querySelector('[data-cam-filter="cambridge"]');

    if (btnAll) btnAll.textContent = `Tất cả (${totalCount})`;
    if (btnStudio) btnStudio.textContent = `Kho đề Studio (${studioCount})`;
    if (btnCam) btnCam.textContent = `Bộ Cambridge (${camCount})`;

    bar.querySelectorAll('[data-cam-filter]').forEach(btn => {
      const isActive = btn.getAttribute('data-cam-filter') === state.filter;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    const bookSel = document.getElementById('cambridgeBookFilterSelect');
    if (bookSel) {
      if (state.bookOrder.length > 0 && (state.filter === 'cambridge' || state.filter === 'all')) {
        bookSel.hidden = state.filter !== 'cambridge';
        const curVal = state.selectedBook;
        bookSel.innerHTML = '<option value="all">Tất cả cuốn Cambridge (' + state.bookOrder.length + ')</option>' +
          state.bookOrder.map(id => {
            const b = state.books[id];
            return `<option value="${b.id}">${b.title} (${b.mockIds.length} đề)</option>`;
          }).join('');
        bookSel.value = state.books[curVal] ? curVal : 'all';
      } else {
        bookSel.hidden = true;
      }
    }
  }

  function setSourceFilter(filterKey, bookId) {
    const allowed = ['all', 'studio', 'cambridge'];
    state.filter = allowed.includes(filterKey) ? filterKey : 'all';
    state.selectedBook = (bookId && state.books[bookId]) ? bookId : 'all';
    safeStorageSet(FILTER_STATE_KEY, JSON.stringify({ filter: state.filter, selectedBook: state.selectedBook }));
    syncMockCenterUI();
    return { filter: state.filter, selectedBook: state.selectedBook };
  }

  function getSourceFilter() {
    return { filter: state.filter, selectedBook: state.selectedBook };
  }

  function syncMockCenterUI() {
    if (typeof document === 'undefined') return;
    mountMockCenterFilterUI();
    syncSelectOptionsWithBooks();
    updateFilterBarCountsAndActiveState();
    applySourceFilterToSelect();
    if (typeof root.renderMock8Strip === 'function') {
      try { root.renderMock8Strip(); } catch (_) {}
    }
  }

  // ==================== BOOTSTRAP ====================
  function initCambridgeLoader() {
    // Restore saved filter preference
    const savedFilter = safeStorageGet(FILTER_STATE_KEY);
    if (savedFilter) {
      try {
        const parsed = JSON.parse(savedFilter);
        if (parsed && ['all', 'studio', 'cambridge'].includes(parsed.filter)) {
          state.filter = parsed.filter;
        }
      } catch (_) {}
    }

    // Drain any books queued before loader script ran
    if (Array.isArray(root.__CAMBRIDGE_BOOKS_QUEUE__) && root.__CAMBRIDGE_BOOKS_QUEUE__.length) {
      const queued = root.__CAMBRIDGE_BOOKS_QUEUE__.splice(0, root.__CAMBRIDGE_BOOKS_QUEUE__.length);
      queued.forEach(spec => registerCambridgeBook(spec));
    }

    // Restore any locally imported JSON packs
    restoreLocalPacks();
    flushPendingBooks();
    syncMockCenterUI();
  }

  // Expose public API
  const API = {
    version: '1.0.0',
    STUDIO_MOCK_RE,
    LOCAL_PACKS_KEY,
    registerBook: registerCambridgeBook,
    validateBookSpec,
    listBooks,
    getBook,
    importPackFromJson,
    clearLocalPacks,
    setSourceFilter,
    getSourceFilter,
    syncMockCenterUI,
    flushPendingBooks
  };

  root.CAMBRIDGE_REGISTRY_V1 = API;
  root.registerCambridgeBook = registerCambridgeBook;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        initCambridgeLoader();
        setTimeout(syncMockCenterUI, 120);
      });
    } else {
      initCambridgeLoader();
      setTimeout(syncMockCenterUI, 120);
    }
    if (typeof root.addEventListener === 'function') {
      root.addEventListener('load', () => {
        flushPendingBooks();
        startHydrationWatcher();
        syncMockCenterUI();
      });
    }
    document.addEventListener('click', (e) => {
      if (state.bookOrder.length > 0 && e.target && e.target.closest && e.target.closest('[data-tab], [data-sheet-tab], #mockTestSelect, [onclick*="mock"], [onclick*="reading"], [onclick*="listening"], [onclick*="writing"], [onclick*="speaking"]')) {
        setTimeout(() => ensureAllBooksHydrated(), 60);
      }
    }, true);
  } else {
    initCambridgeLoader();
  }
})(typeof window !== 'undefined' ? window : globalThis);
