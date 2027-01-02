/**
 * IELTS Mastery Studio v101.0 — Đợt 2: Skill Arcade 4 Kỹ Năng
 *   1. 🎧 Minimal Pairs Audio Rush (40 cặp IPA · Phát âm 0ms qua IeltsTtsRouterV92, 0 gọi trùng)
 *   2. 🔍 Bắt bẫy Reading 30s (60 câu TFNG / Paraphrase / Hedging / Đại từ / Từ nối · có lọc chặng)
 *   3. ⚡ C1 Sentence Upgrade Blitz (50 câu Đảo ngữ / Phân từ / Câu chẻ / Danh từ hóa · 60 giây)
 *   4. ⚔️ Boss Fight 4 Kỹ năng (Boss Ngữ pháp · Boss Từ vựng · Boss Reading · Boss Sổ lỗi sai)
 */
(function initGenZSkillArcadeV101() {
  'use strict';

  if (window.IeltsSkillArcadeV101) return;

  let activeRng = Math.random;

  function shuffle(arr, rng) {
    const r = typeof rng === 'function' ? rng : activeRng;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function safeToast(msg, type) {
    try {
      if (typeof window.showToast === 'function') { window.showToast(msg, type || 'info'); return; }
    } catch (_) {}
    console.log('[v101]', msg);
  }

  function awardArcadeXp(xpGain, label) {
    try {
      if (window.appState) {
        window.appState.xp = (Number(window.appState.xp) || 0) + xpGain;
        if (typeof window.saveState === 'function') window.saveState();
        if (typeof window.updateHeaderStats === 'function') window.updateHeaderStats();
      }
      safeToast(`🎉 +${xpGain} XP · ${label}`, 'success');
    } catch (_) {}
  }

  function getActiveStage() {
    try {
      if (window.IeltsGenZEngagementV95 && typeof window.IeltsGenZEngagementV95.getEffectiveGameStage === 'function') {
        return window.IeltsGenZEngagementV95.getEffectiveGameStage();
      }
    } catch (_) {}
    return 'all';
  }

  function speakWordSafely(word, lang) {
    const text = String(word || '').trim();
    if (!text) return;
    const accent = lang || 'en-GB';
    const router = window.IeltsTtsRouterV92;
    if (router && typeof router.speak === 'function') {
      router.speak({ text, lang: accent, rate: 0.94 });
      return;
    }
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined') {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = accent;
        u.rate = 0.94;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
    } catch (_) {}
  }

  function prefetchPairWords(pair, lang) {
    const router = window.IeltsTtsRouterV92;
    if (!router || typeof router.prefetch !== 'function' || !pair) return;
    try {
      router.prefetch({ text: pair.a, lang: lang || 'en-GB' });
      router.prefetch({ text: pair.b, lang: lang || 'en-GB' });
    } catch (_) {}
  }

  // ==================== DATA COLLECTORS ====================
  const _v103SkillCache = {};
  function getLazySkillData(key) {
    if (_v103SkillCache[key]) return _v103SkillCache[key];
    try {
      if (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__[key] === 'function') {
        _v103SkillCache[key] = window.__INLINE_SKILL_DATA__[key]() || {};
        return _v103SkillCache[key];
      }
    } catch (_) {}
    return {};
  }

  function collectMinimalPairs() {
    const raw = [];
    const seen = new Set();
    const pushPair = (p) => {
      if (!p) return;
      const a = Array.isArray(p) ? p[0] : p.a;
      const b = Array.isArray(p) ? p[1] : p.b;
      const contrast = Array.isArray(p) ? p[2] : (p.contrast || '');
      if (!a || !b) return;
      const k = `${a}|${b}`.toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      raw.push({ a: String(a).trim(), b: String(b).trim(), contrast: String(contrast || '').trim() });
    };
    const mpList = Array.isArray(window.MINIMAL_PAIRS) && window.MINIMAL_PAIRS.length ? window.MINIMAL_PAIRS : (getLazySkillData('listening').MINIMAL_PAIRS || getLazySkillData('vocab').MINIMAL_PAIRS || []);
    if (Array.isArray(mpList)) mpList.forEach(pushPair);
    if (window.IeltsSkillGamesBankV101 && Array.isArray(window.IeltsSkillGamesBankV101.MINIMAL_PAIRS_V101_EXTRA)) {
      window.IeltsSkillGamesBankV101.MINIMAL_PAIRS_V101_EXTRA.forEach(pushPair);
    }
    if (!raw.length) {
      [['sheep', 'ship', '/iː/ vs /ɪ/'], ['bad', 'bed', '/æ/ vs /e/'], ['think', 'sink', '/θ/ vs /s/']].forEach(pushPair);
    }
    return raw;
  }

  function collectReadingTrapItems(catFilter, stageFilter) {
    const drills = (window.READING_MICRO_DRILLS && Object.keys(window.READING_MICRO_DRILLS).length) ? window.READING_MICRO_DRILLS : (getLazySkillData('reading').READING_MICRO_DRILLS || {});
    const extra = (window.IeltsSkillGamesBankV101 && window.IeltsSkillGamesBankV101.READING_DRILLS_V101_EXTRA) || {};
    const catLabels = {
      tfng: 'TFNG',
      paraphrase: 'Paraphrase',
      hedging: 'Hedging',
      reference: 'Đại từ quy chiếu',
      contrast: 'Từ nối đảo chiều'
    };
    const out = [];
    const seen = new Set();

    const addFrom = (cat, arr) => {
      if (catFilter && catFilter !== 'all' && cat !== catFilter) return;
      (arr || []).forEach(it => {
        if (!it || !it.answer || !Array.isArray(it.options)) return;
        const promptKey = String(it.statement || it.questionPhrase || it.passage || '').toLowerCase().trim();
        if (!promptKey || seen.has(promptKey)) return;
        seen.add(promptKey);
        out.push({
          cat,
          catLabel: catLabels[cat] || cat,
          stage: it.stage || (cat === 'reference' ? 'starter' : (cat === 'hedging' || cat === 'contrast' ? 'advanced' : 'bridge')),
          passage: it.passage || '',
          statement: it.statement || (it.questionPhrase ? `Chọn cách Paraphrase chuẩn của: "${it.questionPhrase}"` : 'Chọn nhận định chính xác nhất với sắc thái đoạn văn:'),
          options: it.options.slice(),
          answer: it.answer,
          explain: it.explain || ''
        });
      });
    };

    Object.keys(catLabels).forEach(cat => {
      if (drills[cat] && Array.isArray(drills[cat].items)) addFrom(cat, drills[cat].items);
      if (Array.isArray(extra[cat])) addFrom(cat, extra[cat]);
    });

    if (stageFilter && stageFilter !== 'all') {
      const filtered = out.filter(x => x.stage === stageFilter);
      if (filtered.length >= 4) return filtered;
    }
    return out;
  }

  function collectGrammarUpgrades() {
    const out = [];
    const seen = new Set();
    const pushItem = (it) => {
      if (!it || !it.source || !it.model) return;
      const k = String(it.id || it.source).toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      out.push(it);
    };
    const gramList = Array.isArray(window.GRAMMAR_UPGRADE_LAB) && window.GRAMMAR_UPGRADE_LAB.length ? window.GRAMMAR_UPGRADE_LAB : (getLazySkillData('grammar').GRAMMAR_UPGRADE_LAB || []);
    if (Array.isArray(gramList)) gramList.forEach(pushItem);
    if (window.IeltsSkillGamesBankV101 && Array.isArray(window.IeltsSkillGamesBankV101.GRAMMAR_UPGRADE_V101_EXTRA)) {
      window.IeltsSkillGamesBankV101.GRAMMAR_UPGRADE_V101_EXTRA.forEach(pushItem);
    }
    return out;
  }

  // ==================== BUILDERS (TESTABLE IN NODE VM) ====================
  function buildMinimalPairsDeck(count) {
    const pairs = shuffle(collectMinimalPairs()).slice(0, count || 10);
    return pairs.map(p => {
      const pickA = activeRng() < 0.5;
      return {
        a: p.a,
        b: p.b,
        contrast: p.contrast,
        target: pickA ? p.a : p.b,
        other: pickA ? p.b : p.a
      };
    });
  }

  function buildReadingTrapDeck(count, catFilter, stageFilter) {
    const pool = shuffle(collectReadingTrapItems(catFilter || 'all', stageFilter || 'all'));
    return pool.slice(0, count || 8);
  }

  function buildGrammarBlitzDeck(count) {
    const all = shuffle(collectGrammarUpgrades());
    const picks = all.slice(0, count || 8);
    return picks.map(item => {
      // Build 2 plausible non-model distractors (Band 5.5 literal / broken grammar)
      const weak1 = item.source.replace(/\.$/, '') + ', so this is very important nowadays.';
      const weak2 = 'Although ' + item.source.charAt(0).toLowerCase() + item.source.slice(1).replace(/\.$/, '') + ', but it still happens.';
      return {
        id: item.id,
        targetBand: item.targetBand || 'Band 7.5 → 8.5 (C1 Upgrade)',
        source: item.source,
        task: item.task || 'Chọn câu nâng cấp chuẩn học thuật C1–C2:',
        options: shuffle([item.model, weak1, weak2]),
        correctOption: item.model,
        tip: item.tip || 'Chú ý cấu trúc đảo ngữ, phân từ và tránh lỗi kép "Although ... but".'
      };
    });
  }

  const ERROR_BOSS_FALLBACK_V105 = [
    {
      tag: '👻 Boss Sổ lỗi (Band 7.5 Trap)',
      prompt: 'Chọn câu KHÔNG mắc lỗi kép liên từ (Double Conjunction):',
      options: [
        'Although the policy was costly, it significantly reduced urban emissions.',
        'Although the policy was costly, but it significantly reduced urban emissions.',
        'Despite the policy was costly, it significantly reduced urban emissions.'
      ],
      correctOption: 'Although the policy was costly, it significantly reduced urban emissions.',
      finisher: 'Although + Clause, Clause (không dùng "but" đi kèm "Although")',
      hint: 'Loại ngay câu có "Although… but" và "Despite + Clause".',
      explain: 'Không dùng "Although" đi kèm "but", và sau "Despite" phải là danh từ/V-ing.'
    },
    {
      tag: '👻 Boss Sổ lỗi (Subject–Verb Agreement)',
      prompt: 'Chọn câu chia động từ đúng chuẩn IELTS Writing Task 2:',
      options: [
        'The number of remote workers has risen sharply since 2020.',
        'The number of remote workers have risen sharply since 2020.',
        'A number of remote workers has risen sharply since 2020.'
      ],
      correctOption: 'The number of remote workers has risen sharply since 2020.',
      finisher: 'The number of + N(s) + V(số ít) vs. A number of + N(s) + V(số nhiều)',
      hint: '"The number of" luôn đi với động từ số ít (has).',
      explain: '"The number of + danh từ số nhiều" đi với động từ số ít ("has risen").'
    },
    {
      tag: '👻 Boss Sổ lỗi (Collocation Trap)',
      prompt: 'Chọn cụm từ học thuật tự nhiên (Band 8.0 Lexical Resource):',
      options: [
        'Governments should take decisive measures to curb air pollution.',
        'Governments should do decisive measures to stop air pollution.',
        'Governments should make heavy measures for curbing air pollution.'
      ],
      correctOption: 'Governments should take decisive measures to curb air pollution.',
      finisher: 'take decisive measures to curb sth',
      hint: 'Động từ chuẩn đi với "measures" là "take", không phải "do/make".',
      explain: 'Collocation chuẩn: "take decisive measures to curb…".'
    },
    {
      tag: '👻 Boss Sổ lỗi (Inversion C1)',
      prompt: 'Chọn câu đảo ngữ đúng ngữ pháp:',
      options: [
        'Not only does public transport cut congestion, but it also lowers emissions.',
        'Not only public transport cuts congestion, but it also lowers emissions.',
        'Not only does public transport cuts congestion, but it also lowers emissions.'
      ],
      correctOption: 'Not only does public transport cut congestion, but it also lowers emissions.',
      finisher: 'Not only + trợ động từ + S + V(nguyên mẫu), but … also …',
      hint: 'Sau trợ động từ "does", động từ chính phải ở dạng nguyên mẫu ("cut").',
      explain: 'Đảo ngữ với "Not only": trợ động từ đứng trước chủ ngữ và động từ chính nguyên mẫu.'
    },
    {
      tag: '👻 Boss Sổ lỗi (UnCountable Noun)',
      prompt: 'Chọn câu dùng danh từ không đếm được chính xác:',
      options: [
        'The study provides compelling evidence regarding sleep deprivation.',
        'The study provides many compelling evidences regarding sleep deprivation.',
        'The study provides a compelling evidence regarding sleep deprivation.'
      ],
      correctOption: 'The study provides compelling evidence regarding sleep deprivation.',
      finisher: 'provide compelling evidence (uncountable)',
      hint: '"Evidence" là danh từ không đếm được — không thêm "s" hay "a".',
      explain: '"Evidence" không đếm được nên không dùng "evidences" hay "a evidence".'
    },
    {
      tag: '👻 Boss Sổ lỗi (Relative Clause)',
      prompt: 'Chọn mệnh đề quan hệ không xác định viết đúng:',
      options: [
        'Renewable energy, which is becoming more affordable, attracts vast investment.',
        'Renewable energy, that is becoming more affordable, attracts vast investment.',
        'Renewable energy, which becoming more affordable, attracts vast investment.'
      ],
      correctOption: 'Renewable energy, which is becoming more affordable, attracts vast investment.',
      finisher: 'Non-defining relative clause: , which + V,',
      hint: 'Không dùng "that" sau dấu phẩy trong mệnh đề quan hệ không xác định.',
      explain: 'Sau dấu phẩy chỉ dùng "which" (không dùng "that") và phải có động từ chia đầy đủ.'
    }
  ];

  function buildSkillBossDeck(skillType, count, rngFn) {
    const prevRng = activeRng;
    if (typeof rngFn === 'function') activeRng = rngFn;
    try {
    const kind = skillType || 'grammar';
    const targetCount = Math.max(5, Number(count || 5));
    const deck = [];

    if (kind === 'grammar') {
      const passages = (Array.isArray(window.GRAMMAR_PROOFREADING_LAB) && window.GRAMMAR_PROOFREADING_LAB.length)
        ? window.GRAMMAR_PROOFREADING_LAB
        : (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.grammar === 'function'
            ? (window.__INLINE_SKILL_DATA__.grammar().GRAMMAR_PROOFREADING_LAB || [])
            : []);
      const allErrs = [];
      passages.forEach(p => {
        (p && Array.isArray(p.errors) ? p.errors : []).forEach(err => {
          if (err && err.wrong && err.fix) allErrs.push(err);
        });
      });
      shuffle(allErrs).slice(0, targetCount).forEach(err => {
        const extraWrong = err.wrong.endsWith('.') ? err.wrong.slice(0, -1) + ' very much.' : err.wrong + ' (keep original)';
        const opts = shuffle([err.fix, err.wrong, extraWrong]);
        deck.push({
          tag: '🗿 Boss Ngữ pháp (Proofreading)',
          prompt: `Sửa lỗi ngữ pháp trong cụm: "${err.wrong}"`,
          options: opts,
          correctOption: err.fix,
          finisher: `${err.fix} (sửa từ: ${err.wrong})`,
          hint: err.reason ? err.reason.slice(0, 72) : 'Kiểm tra thì, hòa hợp chủ–vị và cấu trúc mệnh đề.',
          explain: err.reason || `Cách viết chuẩn: "${err.fix}".`
        });
      });
    } else if (kind === 'vocab') {
      const fills = (Array.isArray(window.VOCAB_FILL_DRILLS) && window.VOCAB_FILL_DRILLS.length)
        ? window.VOCAB_FILL_DRILLS
        : (window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.vocab === 'function'
            ? (window.__INLINE_SKILL_DATA__.vocab().VOCAB_FILL_DRILLS || [])
            : []);
      const allAnswers = fills.map(f => f && f.answer).filter(Boolean);
      shuffle(fills).slice(0, targetCount).forEach(f => {
        if (!f || !f.sentence || !f.answer) return;
        const dist = shuffle(allAnswers.filter(a => a !== f.answer)).slice(0, 2);
        deck.push({
          tag: `🦊 Boss Từ vựng (${f.meaning || 'Academic'})`,
          prompt: f.sentence,
          options: shuffle([f.answer, ...(dist.length >= 2 ? dist : ['outdated approach', 'minor drawback'])]),
          correctOption: f.answer,
          finisher: `${f.answer}${f.meaning ? ' — ' + f.meaning : ''}`,
          hint: f.meaning ? `Nghĩa gợi ý: "${f.meaning}"` : 'Chọn collocation học thuật chuẩn C1.',
          explain: f.explain || `Đáp án đúng: "${f.answer}".`
        });
      });
    } else if (kind === 'reading') {
      const traps = buildReadingTrapDeck(targetCount, 'all', 'all');
      traps.forEach(t => {
        deck.push({
          tag: `🦉 Boss Reading (${t.catLabel})`,
          prompt: (t.passage ? `"${t.passage}"\n→ ` : '') + t.statement,
          options: t.options.slice(),
          correctOption: t.answer,
          finisher: `${t.catLabel}: ${t.answer}`,
          hint: 'Đối chiếu chặt chữ trong câu trích dẫn, tuyệt đối không suy diễn thêm.',
          explain: t.explain
        });
      });
    } else if (kind === 'errors') {
      const userErrs = (window.appState && Array.isArray(window.appState.errorLog))
        ? window.appState.errorLog.filter(e => e && !e.mastered && (e.fix || e.correction || e.note))
        : [];
      shuffle(userErrs).slice(0, 3).forEach(e => {
        const fix = String(e.fix || e.correction || e.note).trim();
        const wrong = String(e.mistake || e.wrong || e.title || 'Lỗi cần tránh').trim();
        if (fix && wrong && fix !== wrong) {
          deck.push({
            tag: '👻 Sổ lỗi cá nhân (SRS)',
            prompt: `Khắc phục lỗi cũ của bạn: "${wrong}"`,
            options: shuffle([fix, wrong, wrong + ' (giữ nguyên)']),
            correctOption: fix,
            errorId: e.id || null,
            finisher: fix,
            hint: 'Đây là lỗi bạn từng ghi vào Sổ lỗi sai — nhớ quy tắc sửa chuẩn!',
            explain: e.note || `Cách sửa chuẩn: "${fix}".`
          });
        }
      });
      shuffle(ERROR_BOSS_FALLBACK_V105).forEach(item => {
        if (deck.length < targetCount) {
          deck.push({ ...item, options: shuffle(item.options.slice()) });
        }
      });
    } else if (kind === 'examiner') {
      // Band 9.0 Hidden Raid Boss: mixes Grammar + Vocab + Reading + UK/US Audio Traps (Minimal Pairs)
      const gDeck = buildSkillBossDeck('grammar', 5);
      const vDeck = buildSkillBossDeck('vocab', 5);
      const rDeck = buildSkillBossDeck('reading', 5);
      const mpDeck = buildMinimalPairsDeck(6);
      const audioCards = mpDeck.map((mp, i) => {
        const acc = i % 2 === 0 ? 'en-GB' : 'en-US';
        const accLbl = acc === 'en-GB' ? '🇬🇧 UK' : '🇺🇸 US';
        return {
          tag: `🎧 Bẫy Nghe Band 9.0 (${accLbl} · ${mp.contrast})`,
          prompt: `🎧 Nghe Giám Khảo đọc (${accLbl}) và chọn đúng từ (${mp.contrast}):`,
          options: shuffle([mp.a, mp.b]),
          correctOption: mp.target,
          isAudioTrap: true,
          audioTarget: mp.target,
          audioAccent: acc,
          finisher: `${mp.target} vs ${mp.target === mp.a ? mp.b : mp.a} (${mp.contrast})`,
          hint: `Chú ý cặp âm ${mp.contrast} — nhấn nút Nghe lại để bắt âm cuối!`,
          explain: `Từ Giám Khảo đọc là "${mp.target}" (cặp âm ${mp.a} vs ${mp.b} · ${mp.contrast}).`
        };
      });
      // Interleave: G, V, Audio, R, Audio, G, V, Audio, R, Audio...
      const pools = [gDeck, vDeck, audioCards, rDeck];
      let pIdx = 0;
      while (deck.length < targetCount && pools.some(pl => pl.length > 0)) {
        const pl = pools[pIdx % pools.length];
        if (pl.length > 0) deck.push(pl.shift());
        pIdx++;
      }
    }

    // Fallback padding so Hard/Nightmare always have enough cards
    if (deck.length < targetCount) {
      const extraGrammar = buildGrammarBlitzDeck(targetCount - deck.length);
      extraGrammar.forEach(g => {
        deck.push({
          tag: '⚔️ Boss Thử thách C1',
          prompt: `Nâng cấp câu: "${g.source}"`,
          options: g.options,
          correctOption: g.correctOption,
          finisher: g.correctOption,
          hint: g.tip || 'Chú ý cấu trúc học thuật C1 và tránh lỗi kép.',
          explain: g.tip
        });
      });
    }
    return deck.slice(0, targetCount);
    } finally {
      activeRng = prevRng;
    }
  }

  // ==================== MODAL INFRASTRUCTURE ====================
  function createModalShell(id, titleHtml) {
    if (window.IeltsGenZEngagementV95 && typeof window.IeltsGenZEngagementV95.closeModal === 'function') {
      try { window.IeltsGenZEngagementV95.closeModal(); } catch (_) {}
    }
    document.querySelectorAll('.v101-modal-overlay').forEach(el => {
      if (el._cleanup) { try { el._cleanup(); } catch (_) {} }
      el.remove();
    });
    const wrap = document.createElement('div');
    wrap.id = id;
    wrap.className = 'v95-modal-overlay v101-modal-overlay';
    wrap.innerHTML =
      '<div class="v95-modal-card v101-modal-wide" role="dialog" aria-modal="true">' +
        '<div class="v95-modal-header">' +
          `<h3 class="v95-modal-title">${titleHtml}</h3>` +
          '<button type="button" class="v95-icon-btn v95-modal-close" aria-label="Đóng">✕</button>' +
        '</div>' +
        '<div class="v95-modal-body" id="' + id + '_body"></div>' +
      '</div>';
    document.body.appendChild(wrap);
    const onEsc = (e) => { if (e.key === 'Escape') closeFn(); };
    document.addEventListener('keydown', onEsc);
    const closeFn = () => {
      document.removeEventListener('keydown', onEsc);
      if (wrap._cleanup) { try { wrap._cleanup(); } catch (_) {} }
      wrap.remove();
    };
    wrap.querySelector('.v95-modal-close').addEventListener('click', closeFn);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) closeFn(); });
    return { wrap, body: wrap.querySelector('#' + id + '_body'), close: closeFn };
  }

  const LABS_ART_V116 = {
    forensicDesk: './assets/art/labs/forensic_desk.webp',
    forensicStamp: './assets/art/labs/forensic_stamp.webp',
    alchemistForge: './assets/art/labs/alchemist_forge.webp',
    alchemistCrucible: './assets/art/labs/alchemist_crucible.webp',
    acousticStudio: './assets/art/labs/acoustic_studio.webp',
    acousticMic: './assets/art/labs/acoustic_mic.webp'
  };

  // ==================== 1. MINIMAL PAIRS AUDIO RUSH MODAL ====================
  function openMinimalPairsRushModal() {
    if (typeof document === 'undefined') return;
    const deck = buildMinimalPairsDeck(10);
    let idx = 0, score = 0, streak = 0, accent = 'en-GB', locked = false, closed = false;
    let speakTimer = null, nextTimer = null;
    const clearMpTimers = () => {
      if (speakTimer) { clearTimeout(speakTimer); speakTimer = null; }
      if (nextTimer) { clearTimeout(nextTimer); nextTimer = null; }
    };
    const { wrap, body, close } = createModalShell('v101MinimalPairsModal', '🎙️ Minimal Pairs · London Sound Studio 2K');

    function onKey(e) {
      if (closed || !document.getElementById('v101MinimalPairsModal')) return;
      if (e.key === '1') { const b = body.querySelector('[data-mp-idx="0"]'); if (b) b.click(); }
      else if (e.key === '2') { const b = body.querySelector('[data-mp-idx="1"]'); if (b) b.click(); }
      else if (e.key.toLowerCase() === 'r') { const r = body.querySelector('#v101MpReplay'); if (r) r.click(); }
    }
    document.addEventListener('keydown', onKey);
    wrap._cleanup = () => {
      closed = true;
      clearMpTimers();
      document.removeEventListener('keydown', onKey);
      try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
    };

    function renderRound() {
      if (idx >= deck.length) {
        const xp = 15 + score * 2;
        awardArcadeXp(xp, `Minimal Pairs Rush (${score}/${deck.length})`);
        body.innerHTML =
          '<div class="v101-finish-box">' +
            `<div class="v101-finish-emoji">${score >= 8 ? '🏆' : '🎧'}</div>` +
            `<h3>Hoàn thành ${score}/${deck.length} cặp âm!</h3>` +
            `<p>Bạn đã nhận <strong>+${xp} XP</strong>. Luyện đều 2 phút/ngày giúp Listening Part 1 bắt âm cuối cực nhạy.</p>` +
            '<div class="v101-finish-actions">' +
              '<button type="button" id="v101MpAgain" class="v95-btn-primary">🔄 Chơi lượt mới (10 cặp khác)</button>' +
              '<button type="button" id="v101MpDone" class="v95-btn-ghost">Đóng</button>' +
            '</div>' +
          '</div>';
        body.querySelector('#v101MpAgain').addEventListener('click', () => { close(); openMinimalPairsRushModal(); });
        body.querySelector('#v101MpDone').addEventListener('click', close);
        return;
      }

      locked = false;
      const item = deck[idx];
      prefetchPairWords(item, accent);
      if (deck[idx + 1]) prefetchPairWords(deck[idx + 1], accent);

      body.innerHTML =
        '<div class="v116-lab-stage is-acoustic">' +
          `<img class="v116-lab-bg" src="${LABS_ART_V116.acousticStudio}" alt="Acoustic Studio" decoding="async" />` +
          '<div class="v116-lab-fg">' +
            '<div class="v116-lab-head">' +
              `<img id="v116AcousticEmblem" class="v116-lab-emblem" src="${LABS_ART_V116.acousticMic}" alt="Broadcast Mic" decoding="async" />` +
              '<div class="v116-lab-head-txt">' +
                '<strong>BBC Acoustic Lab · 0ms Audio Rush</strong>' +
                `<small>Cặp âm mục tiêu: ${escapeHtml(item.contrast)}</small>` +
              '</div>' +
              '<div id="v116EqBars" class="v116-eq-bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>' +
            '</div>' +
            '<div class="v101-top-meta">' +
              `<span class="v101-pill-tag">Câu ${idx + 1}/${deck.length}</span>` +
              `<span class="v101-pill-tag">🔥 Chuỗi: ${streak}</span>` +
              `<button type="button" id="v101MpAccent" class="v101-pill-btn">${accent === 'en-GB' ? '🇬🇧 UK' : '🇺🇸 US'}</button>` +
            '</div>' +
            '<div class="v101-mp-stage v116-glass-panel">' +
              `<div class="v101-mp-contrast">Phân biệt cặp âm: <strong>${escapeHtml(item.contrast)}</strong></div>` +
              '<button type="button" id="v101MpReplay" class="v101-mp-play-btn">🔊 Nghe từ mục tiêu <small>(phím R)</small></button>' +
              '<div class="v101-mp-choices">' +
                `<button type="button" class="v101-mp-choice" data-mp-idx="0" data-word="${escapeHtml(item.a)}"><span class="v101-kbd">1</span><strong>${escapeHtml(item.a)}</strong></button>` +
                `<button type="button" class="v101-mp-choice" data-mp-idx="1" data-word="${escapeHtml(item.b)}"><span class="v101-kbd">2</span><strong>${escapeHtml(item.b)}</strong></button>` +
              '</div>' +
              '<div id="v101MpFeedback" class="v101-feedback"></div>' +
            '</div>' +
          '</div>' +
        '</div>';

      const triggerAcousticPlay = () => {
        const eq = body.querySelector('#v116EqBars');
        const emb = body.querySelector('#v116AcousticEmblem');
        if (eq) { eq.classList.remove('is-live'); void eq.offsetWidth; eq.classList.add('is-live'); }
        if (emb) { emb.classList.remove('is-pulse'); void emb.offsetWidth; emb.classList.add('is-pulse'); }
        speakWordSafely(item.target, accent);
      };
      clearMpTimers();
      speakTimer = setTimeout(() => { speakTimer = null; if (!closed) triggerAcousticPlay(); }, 120);

      body.querySelector('#v101MpReplay').addEventListener('click', triggerAcousticPlay);
      body.querySelector('#v101MpAccent').addEventListener('click', () => {
        accent = accent === 'en-GB' ? 'en-US' : 'en-GB';
        renderRound();
      });

      body.querySelectorAll('.v101-mp-choice').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          locked = true;
          const chosen = btn.getAttribute('data-word');
          const ok = chosen === item.target;
          if (ok) { score++; streak++; btn.classList.add('is-correct'); }
          else { streak = 0; btn.classList.add('is-wrong'); }
          body.querySelectorAll('.v101-mp-choice').forEach(b => {
            if (b.getAttribute('data-word') === item.target) b.classList.add('is-correct');
          });
          const fb = body.querySelector('#v101MpFeedback');
          fb.innerHTML = (ok ? '✅ Chính xác! ' : `❌ Từ vừa đọc là <strong>${escapeHtml(item.target)}</strong>. `) +
            `Cặp âm <strong>${escapeHtml(item.a)}</strong> vs <strong>${escapeHtml(item.b)}</strong> (${escapeHtml(item.contrast)}).`;
          fb.className = 'v101-feedback ' + (ok ? 'is-ok' : 'is-err');
          if (nextTimer) clearTimeout(nextTimer);
          nextTimer = setTimeout(() => { nextTimer = null; if (!closed) { idx++; renderRound(); } }, 1050);
        });
      });
    }
    renderRound();
  }

  // ==================== 2. READING TRAP BLITZ 30s MODAL ====================
  function openReadingTrapBlitzModal(initialCat) {
    if (typeof document === 'undefined') return;
    let catFilter = initialCat || 'all';
    let deck = buildReadingTrapDeck(8, catFilter, getActiveStage());
    let idx = 0, score = 0, timeLeft = 30, timer = null, locked = false;
    const { wrap, body, close } = createModalShell('v101ReadingTrapModal', '🕵️ Reading Trap Blitz · Forensic Desk 2K');

    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    wrap._cleanup = stopTimer;

    function renderRound() {
      stopTimer();
      if (idx >= deck.length) {
        const xp = 20 + score * 3;
        awardArcadeXp(xp, `Bắt bẫy Reading (${score}/${deck.length})`);
        body.innerHTML =
          '<div class="v101-finish-box">' +
            `<div class="v101-finish-emoji">${score >= 6 ? '🎯' : '🔍'}</div>` +
            `<h3>Bắt trúng ${score}/${deck.length} bẫy Reading!</h3>` +
            `<p>Nhận <strong>+${xp} XP</strong>. Tiếp tục giữ tốc độ đọc dưới 30 giây/câu để tối ưu Passage 2 & 3.</p>` +
            '<div class="v101-finish-actions">' +
              '<button type="button" id="v101RtAgain" class="v95-btn-primary">🔄 Bộ 8 câu bẫy mới</button>' +
              '<button type="button" id="v101RtDone" class="v95-btn-ghost">Đóng</button>' +
            '</div>' +
          '</div>';
        body.querySelector('#v101RtAgain').addEventListener('click', () => { close(); openReadingTrapBlitzModal(catFilter); });
        body.querySelector('#v101RtDone').addEventListener('click', close);
        return;
      }

      locked = false;
      timeLeft = 30;
      const item = deck[idx];
      const cats = [
        { id: 'all', label: 'Tất cả (60)' },
        { id: 'tfng', label: 'TFNG' },
        { id: 'paraphrase', label: 'Paraphrase' },
        { id: 'hedging', label: 'Hedging' },
        { id: 'reference', label: 'Đại từ' },
        { id: 'contrast', label: 'Từ nối' }
      ];

      body.innerHTML =
        '<div class="v116-lab-stage is-forensic">' +
          `<img class="v116-lab-bg" src="${LABS_ART_V116.forensicDesk}" alt="Forensic Desk" decoding="async" />` +
          '<div class="v116-lab-fg">' +
            '<div class="v116-lab-head">' +
              `<img class="v116-lab-emblem" src="${LABS_ART_V116.forensicStamp}" alt="Forensic Seal" decoding="async" />` +
              '<div class="v116-lab-head-txt">' +
                `<strong>HỒ SƠ BẪY READING #${idx + 1} · ${escapeHtml(item.catLabel)}</strong>` +
                `<small>Phát hiện distractor trong 30 giây · Đã phá án: ${score}/${idx}</small>` +
              '</div>' +
              '<span id="v116ForensicBadge" class="v116-case-stamp">CASE OPEN</span>' +
            '</div>' +
            '<div class="v101-cat-pills">' +
              cats.map(c => `<button type="button" class="v100-stage-chip${catFilter === c.id ? ' is-active' : ''}" data-rt-cat="${c.id}">${c.label}</button>`).join('') +
            '</div>' +
            '<div class="v101-top-meta">' +
              `<span class="v101-pill-tag">${escapeHtml(item.catLabel)} · Câu ${idx + 1}/${deck.length}</span>` +
              `<span class="v101-pill-tag is-timer" id="v101RtTimer">⏱ ${timeLeft}s</span>` +
            '</div>' +
            '<div class="v101-timer-bar"><div class="v101-timer-fill" id="v101RtBar" style="width:100%"></div></div>' +
            '<div class="v116-dossier-card">' +
              (item.passage ? `<div class="v101-passage-box v116-dossier-passage">${escapeHtml(item.passage)}</div>` : '') +
              `<div class="v101-q-prompt">${escapeHtml(item.statement)}</div>` +
              '<div class="v101-opt-list">' +
                item.options.map((opt, i) => `<button type="button" class="v101-opt-btn" data-opt-idx="${i}">${escapeHtml(opt)}</button>`).join('') +
              '</div>' +
              '<div id="v101RtFeedback" class="v101-feedback"></div>' +
            '</div>' +
          '</div>' +
        '</div>';

      body.querySelectorAll('[data-rt-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          catFilter = btn.getAttribute('data-rt-cat');
          deck = buildReadingTrapDeck(8, catFilter, 'all');
          idx = 0; score = 0;
          renderRound();
        });
      });

      const timerEl = body.querySelector('#v101RtTimer');
      const barEl = body.querySelector('#v101RtBar');
      timer = setInterval(() => {
        timeLeft--;
        if (timerEl) timerEl.textContent = `⏱ ${Math.max(0, timeLeft)}s`;
        if (barEl) barEl.style.width = `${Math.max(0, (timeLeft / 30) * 100)}%`;
        if (timeLeft <= 0) {
          stopTimer();
          handlePick(-1);
        }
      }, 1000);

      function handlePick(optIdx) {
        if (locked) return;
        locked = true;
        stopTimer();
        const chosen = optIdx >= 0 ? item.options[optIdx] : '';
        const ok = chosen === item.answer;
        if (ok) score++;
        body.querySelectorAll('.v101-opt-btn').forEach((b, i) => {
          if (item.options[i] === item.answer) b.classList.add('is-correct');
          else if (i === optIdx) b.classList.add('is-wrong');
        });
        const stamp = body.querySelector('#v116ForensicBadge');
        if (stamp) {
          stamp.textContent = ok ? '✓ CASE SOLVED' : '✕ TRAP HIT';
          stamp.className = 'v116-case-stamp ' + (ok ? 'is-solved' : 'is-trapped');
        }
        const fb = body.querySelector('#v101RtFeedback');
        fb.innerHTML = (ok ? '✅ Chính xác! ' : (optIdx < 0 ? '⏰ Hết giờ! ' : '❌ Chưa chuẩn! ')) +
          escapeHtml(item.explain) +
          ' <button type="button" id="v101RtNext" class="v101-inline-next">Tiếp theo →</button>';
        fb.className = 'v101-feedback ' + (ok ? 'is-ok' : 'is-err');
        fb.querySelector('#v101RtNext').addEventListener('click', () => { idx++; renderRound(); });
      }

      body.querySelectorAll('.v101-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => handlePick(Number(btn.getAttribute('data-opt-idx'))));
      });
    }
    renderRound();
  }

  // ==================== 3. C1 SENTENCE UPGRADE BLITZ MODAL ====================
  function openGrammarBlitzModal() {
    if (typeof document === 'undefined') return;
    const deck = buildGrammarBlitzDeck(8);
    let idx = 0, score = 0, timeLeft = 60, timer = null, nextTimer = null, locked = false, finished = false, closed = false;
    const { wrap, body, close } = createModalShell('v101GrammarBlitzModal', '⚗️ C1 Grammar · Alchemist Forge 2K');

    function stopTimer() {
      if (timer) { clearInterval(timer); timer = null; }
      if (nextTimer) { clearTimeout(nextTimer); nextTimer = null; }
    }
    wrap._cleanup = () => { closed = true; finished = true; stopTimer(); };

    function finishGame() {
      if (finished || closed) return;
      finished = true;
      stopTimer();
      const xp = 20 + score * 3;
      awardArcadeXp(xp, `C1 Upgrade Blitz (${score}/${deck.length})`);
      body.innerHTML =
        '<div class="v101-finish-box">' +
          `<div class="v101-finish-emoji">${score >= 6 ? '⚡' : '✍️'}</div>` +
          `<h3>Nâng cấp chuẩn ${score}/${deck.length} câu C1–C2!</h3>` +
          `<p>Nhận <strong>+${xp} XP</strong>. Áp dụng ngay 1–2 cấu trúc Đảo ngữ / Phân từ vào bài Writing Task 2 sắp tới.</p>` +
          '<div class="v101-finish-actions">' +
            '<button type="button" id="v101GbAgain" class="v95-btn-primary">🔄 Thử thách 60s mới</button>' +
            '<button type="button" id="v101GbDone" class="v95-btn-ghost">Đóng</button>' +
          '</div>' +
        '</div>';
      body.querySelector('#v101GbAgain').addEventListener('click', () => { close(); openGrammarBlitzModal(); });
      body.querySelector('#v101GbDone').addEventListener('click', close);
    }

    timer = setInterval(() => {
      timeLeft--;
      const tEl = body.querySelector('#v101GbTimer');
      if (tEl) tEl.textContent = `⏱ ${Math.max(0, timeLeft)}s`;
      if (timeLeft <= 0) finishGame();
    }, 1000);

    function renderRound() {
      if (idx >= deck.length || timeLeft <= 0) { finishGame(); return; }
      locked = false;
      const item = deck[idx];
      const purityPct = Math.round((score / deck.length) * 100);
      body.innerHTML =
        '<div class="v116-lab-stage is-alchemist">' +
          `<img class="v116-lab-bg" src="${LABS_ART_V116.alchemistForge}" alt="Alchemist Forge" decoding="async" />` +
          '<div class="v116-lab-fg">' +
            '<div class="v116-lab-head">' +
              `<img id="v116CrucibleEmblem" class="v116-lab-emblem" src="${LABS_ART_V116.alchemistCrucible}" alt="Alchemist Crucible" decoding="async" />` +
              '<div class="v116-lab-head-txt">' +
                '<strong>LÒ LUYỆN CÂU C1–C2 · ALCHEMIST FORGE</strong>' +
                `<small>Độ tinh khiết Band 8.5+: ${purityPct}% (${score}/${deck.length} câu đã tinh luyện)</small>` +
              '</div>' +
            '</div>' +
            `<div class="v116-purity-track"><div class="v116-purity-fill" style="width:${purityPct}%"></div></div>` +
            '<div class="v101-top-meta">' +
              `<span class="v101-pill-tag">${escapeHtml(item.targetBand)} · ${idx + 1}/${deck.length}</span>` +
              `<span class="v101-pill-tag is-timer" id="v101GbTimer">⏱ ${timeLeft}s</span>` +
            '</div>' +
            '<div class="v116-glass-panel">' +
              `<div class="v101-passage-box v116-forge-source"><strong>Quặng câu gốc:</strong> ${escapeHtml(item.source)}</div>` +
              `<div class="v101-q-prompt">${escapeHtml(item.task)}</div>` +
              '<div class="v101-opt-list">' +
                item.options.map((opt, i) => `<button type="button" class="v101-opt-btn" data-opt-idx="${i}">${escapeHtml(opt)}</button>`).join('') +
              '</div>' +
              '<div id="v101GbFeedback" class="v101-feedback"></div>' +
            '</div>' +
          '</div>' +
        '</div>';

      body.querySelectorAll('.v101-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          locked = true;
          const optIdx = Number(btn.getAttribute('data-opt-idx'));
          const ok = item.options[optIdx] === item.correctOption;
          if (ok) {
            score++;
            const cr = body.querySelector('#v116CrucibleEmblem');
            if (cr) { cr.classList.remove('is-transmuted'); void cr.offsetWidth; cr.classList.add('is-transmuted'); }
          }
          body.querySelectorAll('.v101-opt-btn').forEach((b, i) => {
            if (item.options[i] === item.correctOption) b.classList.add('is-correct');
            else if (i === optIdx) b.classList.add('is-wrong');
          });
          const fb = body.querySelector('#v101GbFeedback');
          fb.innerHTML = (ok ? '✅ Chuẩn Band 8.0+! ' : '❌ Chưa đạt chuẩn C1! ') + escapeHtml(item.tip);
          fb.className = 'v101-feedback ' + (ok ? 'is-ok' : 'is-err');
          if (nextTimer) clearTimeout(nextTimer);
          nextTimer = setTimeout(() => { nextTimer = null; if (!finished && !closed) { idx++; renderRound(); } }, 1150);
        });
      });
    }
    renderRound();
  }

  // ==================== 4. FLAGSHIP RPG BOSS ARENA MODAL (v105.0) ====================
  function openSkillBossModal(initialSkill, initialOpts) {
    if (typeof document === 'undefined') return;
    const opts = initialOpts || {};
    const RUSH_ORDER = ['grammar', 'vocab', 'reading', 'errors'];

    let isRush = !!opts.rush;
    let isDaily = !!opts.daily || initialSkill === 'daily';
    let rushStep = 0;
    let diffId = opts.difficulty || 'normal';
    function getDailyInfo() {
      const vis = getVis();
      return (vis && vis.getDailySeedInfo) ? vis.getDailySeedInfo() : { dateKey: '2027-01-01', seed: 20270101, bossKey: 'grammar', bossName: 'Boss Ngữ pháp', challengeCode: 'DAILY-20270101-001' };
    }
    let dailyInfo = getDailyInfo();
    let skill = isDaily ? dailyInfo.bossKey : (isRush ? RUSH_ORDER[0] : (initialSkill === 'errorlog' ? 'errors' : (initialSkill || 'grammar')));

    function getVis() { return window.IeltsBossArenaV105 || window.IeltsBossVisualsV104 || null; }
    function getDiff() {
      const vis = getVis();
      return (vis && vis.getDifficulty) ? vis.getDifficulty(diffId) : { id: 'normal', label: 'Thường', emoji: '⚔️', bossHp: 100, shields: 3, critSec: 3.5, limitSec: 8.5, rewardMult: 1, baseCoins: 25, baseXp: 45 };
    }
    function getSfx() {
      const vis = getVis();
      return (vis && vis.BossSfx) ? vis.BossSfx : null;
    }
    function getBgm() {
      const vis = getVis();
      return (vis && vis.BossBgm) ? vis.BossBgm : null;
    }

    // v111.0-v112.0 Hero Passives, Relic Loadout & Finisher Foil Codex state
    let heroId = (getVis() && getVis().loadHeroAvatar) ? getVis().loadHeroAvatar().id : 'mage';
    let relicDrawerOpen = false;
    let codexDrawerOpen = false;
    let codexFilter = 'all';
    let detachCodexFoils = [];
    let codexSavedThisWin = false;
    let dailyResultThisWin = null;
    function getHeroObj() {
      const vis = getVis();
      return (vis && vis.getHeroAvatar) ? vis.getHeroAvatar(heroId) : { id: 'mage', short: 'Pháp sư', name: 'Pháp sư Từ vựng', passiveTitle: '', passiveDesc: '', passiveEffects: {} };
    }
    function getHeroFx() { return getHeroObj().passiveEffects || {}; }
    function getEquippedRelics() {
      const vis = getVis();
      return (vis && vis.loadRelicState) ? vis.loadRelicState().equipped : [];
    }
    function hasRelic(id) { return getEquippedRelics().includes(id); }
    function calcMaxHp(sk, df) {
      if (sk === 'examiner') return df.id === 'nightmare' ? 320 : (df.id === 'hard' ? 280 : 250);
      return df.bossHp;
    }
    function calcMaxShields(df) {
      return (isRush ? 4 : df.shields) + (Number(getHeroFx().bonusShields) || 0);
    }
    function calcCritSec(df) {
      return Number((df.critSec + (Number(getHeroFx().critSecBonus) || 0) + (hasRelic('gold_hourglass') ? 1.2 : 0)).toFixed(2));
    }
    function getP2Cut(sk) { return sk === 'examiner' ? 65 : 40; }

    let diff = getDiff();
    let maxHp = calcMaxHp(skill, diff);
    let maxShields = calcMaxShields(diff);
    function buildActiveDeck(sk, hp) {
      const cnt = Math.max(7, Math.ceil(hp / 18) + 3);
      if (isDaily) {
        const vis = getVis();
        const rng = (vis && vis.createSeededRng) ? vis.createSeededRng(dailyInfo.seed) : null;
        return buildSkillBossDeck(sk, cnt, rng);
      }
      return buildSkillBossDeck(sk, cnt);
    }
    let deck = buildActiveDeck(skill, maxHp);
    let idx = 0, turnNum = 0;
    let bossHp = maxHp;
    let playerShields = maxShields;
    let combo = 0, maxCombo = 0;
    let rage = hasRelic('rage_quill') ? 55 : 25;
    let freePurgeAvailable = hasRelic('oxford_lens');
    let aegisAvailable = hasRelic('aegis_charm');
    let ultimateArmed = false;
    let purgeUsedThisTurn = false;
    let frozenUntil = 0;
    let hintText = '';
    let locked = false;
    let lastTaunt = '';
    let bossState = 'idle';
    let phase2Triggered = false;
    let phase3Triggered = false;
    let entranceShownForKey = "";
    let cancelSplash = null;
    let totalAnswers = 0, totalCrits = 0, totalDmgDealt = 0;
    let runStartMs = Date.now();
    let lastFinisher = '';
    let masteredErrorIds = [];

    // Live per-question timers & Canvas FX handle
    let turnStartMs = Date.now();
    let turnTimerId = null;
    let illusionTimerId = null;
    let timeoutPunished = false;
    let canvasFx = null;
    let detachParallax = null;
    let activeTrapIdx = -1;

    // Stage 3-5 (v111.0): Foil cleanup + Loot chest state
    let detachFoil = null;
    let chestOpened = false;
    let finisherSaved = false;

    let modalClosed = false;
    const pendingTimeouts = new Set();
    function scheduleBossTimeout(fn, ms) {
      const id = setTimeout(() => {
        pendingTimeouts.delete(id);
        if (!modalClosed) fn();
      }, ms);
      pendingTimeouts.add(id);
      return id;
    }
    function clearPendingTimeouts() {
      pendingTimeouts.forEach(id => clearTimeout(id));
      pendingTimeouts.clear();
    }

    const { wrap, body, close } = createModalShell('v101SkillBossModal', '⚔️ Đấu trường Boss High-Art · 2K');

    function stopTimers() {
      if (turnTimerId) { clearInterval(turnTimerId); turnTimerId = null; }
      if (illusionTimerId) { clearTimeout(illusionTimerId); illusionTimerId = null; }
      clearPendingTimeouts();
    }
    function destroyFx() {
      if (canvasFx && typeof canvasFx.destroy === 'function') {
        try { canvasFx.destroy(); } catch (_) {}
      }
      canvasFx = null;
      if (typeof detachParallax === 'function') { try { detachParallax(); } catch (_) {} detachParallax = null; }
      if (typeof cancelSplash === 'function') { try { cancelSplash(); } catch (_) {} cancelSplash = null; }
      if (typeof detachFoil === 'function') { try { detachFoil(); } catch (_) {} detachFoil = null; }
      if (detachCodexFoils.length) { detachCodexFoils.forEach(fn => { try { fn(); } catch (_) {} }); detachCodexFoils = []; }
    }
    wrap._cleanup = () => { modalClosed = true; stopTimers(); destroyFx(); const bgm = getBgm(); if (bgm) bgm.stop(); };

    function awardMatchaCoins(amount) {
      if (!amount || amount <= 0) return 0;
      try {
        if (window.IeltsDreamDeskV104 && typeof window.IeltsDreamDeskV104.loadState === 'function') {
          const st = window.IeltsDreamDeskV104.loadState();
          st.coins = (Number(st.coins) || 0) + amount;
          window.IeltsDreamDeskV104.saveState(st);
          return st.coins;
        }
      } catch (_) {}
      return 0;
    }

    function awardFreezeShard() {
      try {
        if (window.appState) {
          if (!window.appState.streakFreeze) window.appState.streakFreeze = { count: 0, usedDates: [] };
          window.appState.streakFreeze.count = (Number(window.appState.streakFreeze.count) || 0) + 1;
          if (typeof window.saveState === 'function') window.saveState();
          return true;
        }
      } catch (_) {}
      return false;
    }

    function saveFinisherToSrs(text, explain) {
      try {
        if (window.appState) {
          if (!Array.isArray(window.appState.customVocab)) window.appState.customVocab = [];
          window.appState.customVocab.unshift({
            id: 'boss_' + Date.now(),
            word: String(text || '').slice(0, 120),
            meaning: String(explain || 'Cấu trúc Finisher từ Đấu trường Boss v105.0').slice(0, 180),
            band: diffId === 'nightmare' ? 'Band 8.0+' : 'Band 7.5',
            topic: 'Boss Arena',
            addedAt: Date.now()
          });
          if (typeof window.saveState === 'function') window.saveState();
          return true;
        }
      } catch (_) {}
      return false;
    }

    function resetRun(nextSkill, nextDiff, nextRush, nextDaily) {
      stopTimers();
      destroyFx();
      isRush = !!nextRush;
      isDaily = !!nextDaily;
      rushStep = 0;
      diffId = nextDiff || diffId;
      diff = getDiff();
      if (isDaily) dailyInfo = getDailyInfo();
      skill = isDaily ? dailyInfo.bossKey : (isRush ? RUSH_ORDER[0] : (nextSkill || skill));
      maxHp = calcMaxHp(skill, diff);
      maxShields = calcMaxShields(diff);
      deck = buildActiveDeck(skill, maxHp);
      idx = 0; turnNum = 0;
      bossHp = maxHp;
      playerShields = maxShields;
      combo = 0; maxCombo = 0;
      rage = hasRelic('rage_quill') ? 55 : 25;
      freePurgeAvailable = hasRelic('oxford_lens');
      aegisAvailable = hasRelic('aegis_charm');
      ultimateArmed = false;
      purgeUsedThisTurn = false;
      frozenUntil = 0;
      hintText = '';
      locked = false;
      lastTaunt = '';
      bossState = 'idle';
      phase2Triggered = false;
      phase3Triggered = false;
      entranceShownForKey = "";
      totalAnswers = 0; totalCrits = 0; totalDmgDealt = 0;
      runStartMs = Date.now();
      lastFinisher = '';
      masteredErrorIds = [];
      chestOpened = false;
      finisherSaved = false;
      codexSavedThisWin = false;
      dailyResultThisWin = null;
      renderBoss();
    }

    function advanceRushBoss() {
      stopTimers();
      destroyFx();
      rushStep++;
      skill = RUSH_ORDER[rushStep];
      maxHp = calcMaxHp(skill, diff);
      bossHp = maxHp;
      deck = buildActiveDeck(skill, maxHp);
      idx = 0; turnNum = 0;
      locked = false;
      timeoutPunished = false;
      phase2Triggered = false;
      phase3Triggered = false;
      entranceShownForKey = "";
      bossState = 'idle';
      ultimateArmed = false;
      purgeUsedThisTurn = false;
      freePurgeAvailable = hasRelic('oxford_lens');
      aegisAvailable = hasRelic('aegis_charm');
      frozenUntil = 0;
      hintText = '';
      lastTaunt = `⚔️ Boss ${rushStep + 1}/4 xuất chiến! Sẵn sàng nghênh chiến!`;
      renderBoss();
    }

    function isStoneArmorActive() {
      if (skill === 'grammar') return (turnNum % 3 === 2) && bossHp > 0;
      if (skill === 'examiner' && Math.round((bossHp / maxHp) * 100) <= 33) return (turnNum % 2 === 1) && bossHp > 0;
      return false;
    }

    function mountCanvas() {
      destroyFx();
      const vis = getVis();
      const prof = vis && vis.getProfile ? vis.getProfile(skill) : { accent2: '#f59e0b' };
      const cv = body.querySelector('#v105ArenaCanvas');
      if (cv && vis && typeof vis.createCanvasFx === 'function') {
        canvasFx = vis.createCanvasFx(cv, prof.accent2 || '#f59e0b');
      }
      const arenaEl = body.querySelector('#v104BossArenaStage');
      if (arenaEl && vis && typeof vis.attachParallax === 'function') {
        detachParallax = vis.attachParallax(arenaEl);
      }
      if (vis && typeof vis.preloadBossArtSmart === 'function') vis.preloadBossArtSmart(skill); else if (vis && typeof vis.preloadBossArt === 'function') vis.preloadBossArt(skill);
    }

    function startSpeedCritTimer() {
      stopTimers();
      turnStartMs = Date.now();
      let lastTickMs = turnStartMs;
      timeoutPunished = false;
      const barFill = body.querySelector('#v105SpeedFill');
      const barLabel = body.querySelector('#v105SpeedLabel');
      const barWrap = body.querySelector('#v105SpeedBar');

      turnTimerId = setInterval(() => {
        if (locked || modalClosed) { stopTimers(); return; }
        const now = Date.now();
        const deltaMs = Math.max(0, now - lastTickMs);
        lastTickMs = now;
        if (frozenUntil > now) {
          const remFreeze = ((frozenUntil - now) / 1000).toFixed(1);
          if (barWrap) barWrap.className = 'v105-speed-bar is-frozen';
          if (barLabel) barLabel.textContent = `⏳ NGƯNG ĐỌNG THỜI GIAN (${remFreeze}s) — Giữ nguyên hệ số Crit!`;
          turnStartMs += deltaMs; // accurately pause elapsed clock even on throttled mobile tabs
          return;
        }
        const elapsed = (now - turnStartMs) / 1000;
        const pctLeft = Math.max(0, 100 - (elapsed / diff.limitSec) * 100);
        if (barFill) barFill.style.width = `${pctLeft}%`;

        const effCritSec = calcCritSec(diff);
        if (elapsed <= effCritSec) {
          if (barWrap) barWrap.className = 'v105-speed-bar is-crit';
          if (barLabel) barLabel.textContent = `⚡ SPEED-CRIT ×1.5 DMG (${(effCritSec - elapsed).toFixed(1)}s)`;
        } else if (elapsed <= diff.limitSec) {
          if (barWrap) barWrap.className = 'v105-speed-bar is-normal';
          if (barLabel) barLabel.textContent = `⚔️ Sát thương chuẩn 100% (${(diff.limitSec - elapsed).toFixed(1)}s)`;
          if (elapsed >= diff.limitSec - 1.8 && bossState !== 'charge') {
            bossState = 'charge';
            const vis = getVis();
            const fig = body.querySelector('#v104BossFigure');
            if (fig && vis) fig.innerHTML = vis.getBossArtHtml ? vis.getBossArtHtml(skill, Math.round((bossHp / maxHp) * 100), 'charge') : (vis.getBossSvg ? vis.getBossSvg(skill, Math.round((bossHp / maxHp) * 100), 'charge') : fig.innerHTML);
          }
        } else if (!timeoutPunished) {
          timeoutPunished = true;
          combo = 0;
          let timeoutBlocked = false;
          if (aegisAvailable) {
            aegisAvailable = false;
            timeoutBlocked = true;
          } else {
            playerShields = Math.max(0, Number((playerShields - 0.5).toFixed(1)));
          }
          if (barWrap) barWrap.className = 'v105-speed-bar is-danger';
          if (barLabel) barLabel.textContent = timeoutBlocked
            ? '🛡️ HẾT GIỜ! Bùa Chặn Lỗi đã đỡ sát thương (0 mất Khiên)'
            : '🔥 HẾT GIỜ! Boss phản công (−0.5 Khiên · Mất Combo)';
          const heroPip = body.querySelector('#v109HeroBadge .v109-hero-shield-pip');
          if (heroPip) heroPip.textContent = `🛡️${playerShields}`;
          const heroBadgeEl = body.querySelector('#v109HeroBadge');
          if (heroBadgeEl) heroBadgeEl.classList.toggle('is-low', playerShields <= 1);
          const hudShieldChip = body.querySelector('.v104-player-hud .v104-hud-chip');
          if (hudShieldChip) {
            const fS = Math.floor(playerShields);
            const hS = (playerShields - fS) >= 0.4 ? 1 : 0;
            const eS = Math.max(0, maxShields - fS - hS);
            hudShieldChip.textContent = '🛡️'.repeat(fS) + (hS ? '💔' : '') + '🤍'.repeat(eS);
          }
          const sfx = getSfx(); if (sfx) sfx.shieldHit();
          if (canvasFx && !timeoutBlocked) canvasFx.playShieldShatter();
          const vis = getVis();
          if (vis && vis.triggerCombatFx) vis.triggerCombatFx(body, timeoutBlocked, timeoutBlocked ? '🛡️ Bùa Chặn Lỗi đỡ đòn!' : '⏱️ -0.5 Khiên!');
          if (playerShields <= 0) {
            locked = true;
            stopTimers();
            scheduleBossTimeout(() => renderBoss(), 750);
          }
        }
      }, 50);

      // Vocab Phase 2 Mechanic: Huyễn Ảnh (blur 1 option after 4.5s hesitation)
      const hpPct = Math.round((bossHp / maxHp) * 100);
      if (skill === 'vocab' && hpPct <= 40 && bossHp > 0 && !getHeroFx().illusionImmune) {
        illusionTimerId = setTimeout(() => {
          if (locked || Date.now() < frozenUntil) return;
          const btns = Array.from(body.querySelectorAll('.v101-opt-btn:not(.is-eliminated)'));
          if (btns.length > 1) {
            const pick = btns[Math.floor(Math.random() * btns.length)];
            pick.classList.add('v105-illusion-blur');
            pick.title = '🌀 Huyễn Ảnh của Boss — di chuột hoặc chạm để nhìn rõ!';
          }
        }, 4500);
      }
    }

    function renderVictoryOrDefeat(won, outOfShields) {
      stopTimers();
      const bgmEnd = getBgm(); if (bgmEnd) bgmEnd.stop();
      const vis = getVis();
      const sfx = getSfx();
      const prof = vis && vis.getProfile ? vis.getProfile(skill) : { name: 'Boss IELTS' };
      const clearSec = Math.max(1, Math.round((Date.now() - runStartMs) / 1000));
      const critRate = totalAnswers > 0 ? Math.round((totalCrits / totalAnswers) * 100) : 0;
      const isExaminerWin = won && skill === 'examiner';
      const rushBonus = isExaminerWin ? 2.5 : (isRush ? 2 : 1);
      const crownMult = hasRelic('band_crown') ? 1.2 : 1;
      const xpReward = won ? Math.round(diff.baseXp * rushBonus) : 18;
      const coinReward = won ? Math.round(diff.baseCoins * rushBonus * crownMult) : 5;
      const gotFreeze = won && (isRush || isExaminerWin || diffId === 'nightmare');
      const speedRank = (vis && vis.computeSpeedRank) ? vis.computeSpeedRank(clearSec, maxHp) : { rank: 'S', label: '✨ S · Chuẩn Band 8+', color: '#38bdf8' };
      const cardRarity = isExaminerWin ? 'mythic' : ((isRush || diffId !== 'normal') ? 'ssr' : 'rare');

      if (won && !codexSavedThisWin) {
        codexSavedThisWin = true;
        if (lastFinisher && vis && typeof vis.saveFinisherCard === 'function') {
          const curH = (vis.getHeroAvatar) ? vis.getHeroAvatar(heroId) : { id: heroId, name: 'Học giả IELTS', img: '' };
          vis.saveFinisherCard({
            text: lastFinisher,
            bossKey: skill,
            bossName: prof.name,
            heroId: curH.id,
            heroName: curH.name,
            heroImg: curH.img,
            rarity: cardRarity,
            diffLabel: diff.label
          });
        }
        if (isDaily && vis && typeof vis.saveDailyClear === 'function') {
          dailyResultThisWin = vis.saveDailyClear(dailyInfo.dateKey, clearSec, speedRank, skill, maxCombo, critRate);
        }
      }

      if (!chestOpened && won) {
        if (sfx) sfx.victoryFanfare(); if (window.IeltsAtmosphereV118 && typeof window.IeltsAtmosphereV118.celebrate === 'function') window.IeltsAtmosphereV118.celebrate('aurora');
        if (vis && typeof vis.saveBadgeWin === 'function') {
          if (isRush) {
            RUSH_ORDER.forEach(k => vis.saveBadgeWin(k, Math.ceil(playerShields), maxCombo));
            if (vis.saveBossRushWin) vis.saveBossRushWin(clearSec, maxCombo, critRate);
          } else {
            vis.saveBadgeWin(skill, Math.ceil(playerShields), maxCombo);
          }
        }
        // Mark mastered errors if errors boss defeated
        if (masteredErrorIds.length && window.appState && Array.isArray(window.appState.errorLog)) {
          window.appState.errorLog.forEach(e => {
            if (e && masteredErrorIds.includes(e.id)) e.mastered = true;
          });
          if (typeof window.saveState === 'function') window.saveState();
        }
      } else if (!won) {
        if (sfx) sfx.defeat();
        awardArcadeXp(xpReward, `${prof.name} (luyện tập)`);
      }

      const badges = vis && vis.loadBadges ? vis.loadBadges() : {};
      const badgeStrip = vis && vis.BOSS_PROFILES
        ? '<div class="v104-badge-strip">' +
            Object.keys(vis.BOSS_PROFILES).map(k => {
              const b = badges[k] || { wins: 0, tier: 'none' };
              const w = Number(b.wins) || 0;
              const p = vis.BOSS_PROFILES[k];
              const t = vis.getTierLabel ? vis.getTierLabel(b.tier) : '';
              return `<span class="v104-badge-chip ${w > 0 ? '' : 'is-locked'}">${escapeHtml(p.name)}: ${w > 0 ? escapeHtml(t) + ' (' + w + ')' : 'Chưa mở'}</span>`;
            }).join('') +
          '</div>'
        : '';

      if (!won) {
        body.innerHTML =
          '<div class="v101-finish-box v104-boss-finish">' +
            `<div class="v101-finish-emoji">${outOfShields ? '🛡️' : '⚔️'}</div>` +
            `<h3>${outOfShields ? 'Khiên bảo vệ đã vỡ!' : 'Boss vẫn còn trụ được!'}</h3>` +
            `<p>Tổng sát thương: <strong>${totalDmgDealt} HP</strong> · Max Combo: <strong>🔥 x${maxCombo}</strong> · Speed-Crit: <strong>${critRate}%</strong> · Nhận <strong>+${xpReward} XP</strong>.</p>` +
            (badgeStrip ? `<div class="v104-badge-strip-wrap">${badgeStrip}</div>` : '') +
            '<div class="v101-finish-actions">' +
              '<button type="button" id="v101SbAgain" class="v95-btn-primary">⚔️ Tái đấu ngay</button>' +
              '<button type="button" id="v101SbDone" class="v95-btn-ghost">Đóng</button>' +
            '</div>' +
          '</div>';
        body.querySelector('#v101SbAgain').addEventListener('click', () => resetRun(skill, diffId, isRush, isDaily));
        body.querySelector('#v101SbDone').addEventListener('click', close);
        return;
      }

      const chestArt = (vis && vis.CHEST_ART) ? vis.CHEST_ART : { closed: './assets/boss-art/chest_closed.webp', open: './assets/boss-art/chest_open.webp' };
      const curHero = (vis && vis.getHeroAvatar) ? vis.getHeroAvatar(heroId) : { name: 'Học giả IELTS', img: './assets/boss-art/avatar_mage.webp' };
      const chestHtml = !chestOpened
        ? '<div class="v105-chest-stage v109-chest-stage">' +
            '<button type="button" id="v105OpenChestBtn" class="v105-chest-btn v109-chest-btn">' +
              '<div class="v109-chest-visual-wrap">' +
                '<span class="v109-chest-aura" aria-hidden="true"></span>' +
                `<img class="v109-chest-img is-closed" src="${chestArt.closed}" alt="Rương kho báu khóa vàng" decoding="async" />` +
              '</div>' +
              '<strong>✨ Nhấn để mở Rương Chiến Lợi Phẩm!</strong>' +
              `<small>Chứa XP, Matcha Coins 🪙${gotFreeze ? ', Mảnh Đóng Băng ❄️' : ''} & Thẻ Finisher Foil 3D</small>` +
            '</button>' +
          '</div>'
        : '<div class="v105-loot-revealed v109-loot-revealed">' +
            '<div class="v109-chest-opened-hero">' +
              '<span class="v109-chest-burst-glow" aria-hidden="true"></span>' +
              `<img class="v109-chest-img is-open" src="${chestArt.open}" alt="Rương kho báu mở tung" decoding="async" />` +
            '</div>' +
            '<div class="v105-loot-grid">' +
              `<div class="v105-loot-item"><span>⭐</span><strong>+${xpReward} XP</strong><small>Kinh nghiệm</small></div>` +
              `<div class="v105-loot-item is-coins"><span>🪙</span><strong>+${coinReward} Xu</strong><small>Matcha Coins</small></div>` +
              `<div class="v105-loot-item"><span>${gotFreeze ? '❄️' : '⚡'}</span><strong>${gotFreeze ? '+1 Freeze' : critRate + '%'}</strong><small>${gotFreeze ? 'Mảnh Streak' : 'Speed-Crit'}</small></div>` +
            '</div>' +
            (lastFinisher
              ? `<div class="v105-finisher-card v109-foil-card ${cardRarity === 'mythic' ? 'v111-foil-mythic' : ('is-' + cardRarity)} v115-foil-frame is-frame-${skill === 'examiner' ? 'examiner' : cardRarity}" id="v109FoilCard">` +
                  '<div class="v109-foil-sheen" aria-hidden="true"></div>' +
                  '<div class="v105-finisher-head v109-foil-head">' +
                    `<span>${cardRarity === 'mythic' ? '👑 THẺ FINISHER BAND 9.0 · PHÁN QUYẾT' : '🗡️ THẺ FINISHER · ĐÒN KẾT LIỄU'}</span>` +
                    `<span class="v109-foil-rarity is-${cardRarity}">${cardRarity === 'mythic' ? '✦ MYTHIC FOIL' : (cardRarity === 'ssr' ? '★ SSR FOIL' : '◆ RARE FOIL')}</span>` +
                  '</div>' +
                  `<div class="v105-finisher-txt v109-foil-txt">${escapeHtml(lastFinisher)}</div>` +
                  '<div class="v109-foil-meta">' +
                    `<img class="v109-foil-hero-mini" src="${curHero.img}" alt="" />` +
                    `<span>${escapeHtml(curHero.name)} · ${escapeHtml(prof.name)}</span>` +
                  '</div>' +
                  `<button type="button" id="v105SaveFinisherBtn" class="v105-finisher-save-btn" ${finisherSaved ? 'disabled' : ''}>${finisherSaved ? '✅ Đã lưu vào Sổ từ vựng SRS!' : '📌 Lưu 1-chạm vào Sổ SRS'}</button>` +
                '</div>'
              : '') +
          '</div>';

      body.innerHTML =
        '<div class="v101-finish-box v104-boss-finish v105-victory-box">' +
          `<div class="v101-finish-emoji">${isRush ? '👑' : '🏆'}</div>` +
          `<h3>${isRush ? 'CHINH PHỤC BOSS RUSH 4-IN-1!' : `Hạ gục ${escapeHtml(prof.name)} thành công!`}</h3>` +
          '<div class="v112-victory-badges">' +
            `<span class="v112-rank-badge" style="--rank-col:${speedRank.color}">${escapeHtml(speedRank.label)}</span>` +
            (isDaily ? `<span class="v112-daily-win-pill">📅 ${escapeHtml(dailyInfo.challengeCode)}${dailyResultThisWin && dailyResultThisWin.isNewPb ? ' · 🔥 KỶ LỤC MỚI!' : ''}</span>` : '') +
            (lastFinisher ? '<span class="v112-codex-saved-pill">🃏 Đã lưu vào Album Foil 3D</span>' : '') +
          '</div>' +
          (isExaminerWin ? '<div class="v105-slayer-pill v111-mythic-pill">👑 Danh hiệu tối thượng: Band 9.0 Grandmaster</div>' : (isRush ? '<div class="v105-slayer-pill">👑 Danh hiệu mở khóa: IELTS Boss Slayer</div>' : '')) +
          `<p>Độ khó: <strong>${diff.emoji} ${diff.label}</strong> · Max Combo: <strong>🔥 x${maxCombo}</strong> · Speed-Crit: <strong>${critRate}%</strong> · Thời gian: <strong>${clearSec}s</strong></p>` +
          chestHtml +
          (badgeStrip ? `<div class="v104-badge-strip-wrap">${badgeStrip}</div>` : '') +
          '<div class="v101-finish-actions">' +
            '<button type="button" id="v105ExportStoryBtn" class="v105-story-btn">📸 Xuất thẻ Story 9:16</button>' +
            (isDaily ? '<button type="button" id="v112CopyDailyBtn" class="v112-copy-daily-btn">📋 Copy mã Thử thách</button>' : '') +
            '<button type="button" id="v101SbAgain" class="v95-btn-primary">⚔️ Đánh tiếp</button>' +
            '<button type="button" id="v101SbDone" class="v95-btn-ghost">Đóng</button>' +
          '</div>' +
        '</div>';

      const chestBtn = body.querySelector('#v105OpenChestBtn');
      if (chestBtn) {
        chestBtn.addEventListener('click', () => {
          chestOpened = true;
          if (sfx) sfx.chestOpen();
          awardArcadeXp(xpReward, isRush ? 'Boss Rush 4-in-1' : `${prof.name} (${diff.label})`);
          awardMatchaCoins(coinReward);
          if (gotFreeze) awardFreezeShard();
          renderVictoryOrDefeat(true, false);
        });
      }
      const saveFinBtn = body.querySelector('#v105SaveFinisherBtn');
      if (saveFinBtn) {
        saveFinBtn.addEventListener('click', () => {
          if (finisherSaved) return;
          finisherSaved = saveFinisherToSrs(lastFinisher, `Finisher từ ${prof.name} (${diff.label})`);
          saveFinBtn.disabled = true;
          saveFinBtn.textContent = '✅ Đã lưu vào Sổ từ vựng SRS!';
          if (typeof window.showToast === 'function') window.showToast('Đã lưu Thẻ Finisher vào Sổ từ vựng SRS!', 'success');
        });
      }
      if (typeof detachFoil === 'function') { try { detachFoil(); } catch (_) {} detachFoil = null; }
      const foilCardEl = body.querySelector('#v109FoilCard');
      if (foilCardEl && vis && typeof vis.attachFoilTilt === 'function') {
        detachFoil = vis.attachFoilTilt(foilCardEl);
      }
      const storyBtn = body.querySelector('#v105ExportStoryBtn');
      if (storyBtn) {
        storyBtn.addEventListener('click', () => {
          if (vis && typeof vis.exportBossSlayerCard === 'function') {
            vis.exportBossSlayerCard({
              isRush,
              bossKey: skill,
              heroId,
              subtitle: isRush ? 'Hạ gục trọn bộ 4 Boss IELTS' : `${prof.name} · ${prof.arenaName}`,
              diffLabel: `${diff.emoji} ${diff.label}`,
              maxCombo,
              critRate,
              clearSec,
              xp: xpReward,
              coins: coinReward,
              speedRank: speedRank.rank,
              speedRankColor: speedRank.color,
              dailyCode: isDaily ? dailyInfo.challengeCode : ''
            });
            if (typeof window.showToast === 'function') window.showToast('Đã tải thẻ Story 9:16 Boss Slayer!', 'success');
          }
        });
      }
      const copyDailyBtn = body.querySelector('#v112CopyDailyBtn');
      if (copyDailyBtn && isDaily) {
        copyDailyBtn.addEventListener('click', () => {
          const shareTxt = `⚔️ IELTS Daily Boss (${dailyInfo.challengeCode}) · ${prof.name} · Hạng ${speedRank.rank} (${clearSec}s · Combo x${maxCombo} · Crit ${critRate}%)`;
          try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareTxt); } catch (_) {}
          copyDailyBtn.textContent = '✅ Đã copy mã!';
          if (typeof window.showToast === 'function') window.showToast('Đã copy kết quả Daily Boss để thách đấu bạn bè!', 'success');
        });
      }
      body.querySelector('#v101SbAgain').addEventListener('click', () => resetRun(skill, diffId, isRush, isDaily));
      body.querySelector('#v101SbDone').addEventListener('click', close);
    }

    function renderBoss() {
      stopTimers();
      const vis = getVis();
      const sfx = getSfx();
      const prof = vis && vis.getProfile ? vis.getProfile(skill) : { name: 'Boss IELTS', arenaName: 'Đấu trường', mechanicIcon: '⚔️', mechanicName: '', taunts: [''] };
      const totalDefeated = bossHp <= 0;
      const outOfShields = playerShields <= 0;
      const outOfCards = idx >= deck.length;

      if (totalDefeated) {
        if (isRush && rushStep < RUSH_ORDER.length - 1) {
          advanceRushBoss();
          return;
        }
        renderVictoryOrDefeat(true, false);
        return;
      }
      if (outOfShields || outOfCards) {
        const won = !outOfShields && Math.round((bossHp / maxHp) * 100) <= 35;
        renderVictoryOrDefeat(won, outOfShields);
        return;
      }

      locked = false;
      purgeUsedThisTurn = false;
      hintText = '';
      const item = deck[idx];
      const hpPct = Math.round((bossHp / maxHp) * 100);
      bossState = hpPct <= getP2Cut(skill) ? 'enraged' : 'idle';

      // Reading Boss Mechanic: pick 1 wrong option as Poison Trap
      activeTrapIdx = -1;
      if (skill === 'reading') {
        const wrongIndices = item.options.map((o, i) => (o !== item.correctOption ? i : -1)).filter(i => i >= 0);
        if (wrongIndices.length) activeTrapIdx = wrongIndices[turnNum % wrongIndices.length];
      }

      const stoneArmor = isStoneArmorActive();
      let mechanicBadge = `${prof.mechanicIcon} ${prof.mechanicName}`;
      let mechanicActive = false;
      if (skill === 'grammar') {
        mechanicBadge = stoneArmor ? '🪨 GIÁP ĐÁ BẬT (-50% DMG · Phá bằng Combo ≥ 2 hoặc Tất Sát!)' : '🪨 Giáp Đá: Nghỉ (Bật mỗi 3 lượt)';
        mechanicActive = stoneArmor;
      } else if (skill === 'vocab') {
        mechanicBadge = hpPct <= 40 ? '🌀 HUYỄN ẢNH KÍCH HOẠT (Do dự >4.5s sẽ mờ đáp án!)' : '🌀 Huyễn Ảnh: Chờ Phase 2 (HP ≤ 40%)';
        mechanicActive = hpPct <= 40;
      } else if (skill === 'reading') {
        mechanicBadge = '☠️ BẪY CHỮ ĐỘC: Né trúng +30% Nộ · Đạp nhầm −1.5 Khiên!';
        mechanicActive = true;
      } else if (skill === 'errors') {
        mechanicBadge = '🩸 HÚT MÁU KÝ ỨC: Sai hồi +15 HP · Thắng thanh tẩy Sổ lỗi!';
        mechanicActive = true;
      } else if (skill === 'examiner') {
        if (hpPct <= 33) {
          mechanicBadge = stoneArmor ? '⚡ PHASE 3 · GIÁP PHÁN QUYẾT 9.0 (-50% DMG)' : '⚡ PHASE 3 PHÁN QUYẾT 9.0 · TỔNG LỰC!';
          mechanicActive = true;
        } else if (hpPct <= 65) {
          mechanicBadge = '🎧 PHASE 2 THÍNH GIÁC: Bẫy Nghe UK/US 0ms + 4 Kỹ năng!';
          mechanicActive = true;
        } else {
          mechanicBadge = '👑 PHASE 1 SƠ KHẢO (250 HP · 3 Phase · Rớt Thẻ Mythic)';
          mechanicActive = false;
        }
      }

      const tauntText = lastTaunt || (prof.taunts && prof.taunts[idx % prof.taunts.length]) || '';
      const arenaHtml = vis && typeof vis.renderArenaHtml === 'function'
        ? vis.renderArenaHtml({
            bossKey: skill,
            heroId,
            hp: bossHp,
            maxHp,
            shields: playerShields,
            maxShields,
            combo,
            rage,
            taunt: tauntText,
            bossState,
            mechanicBadge,
            mechanicActive,
            ultimateArmed,
            frozen: Date.now() < frozenUntil,
            rushInfo: isRush ? { step: rushStep + 1, total: RUSH_ORDER.length, arenaLabel: prof.arenaName } : null
          })
        : `<div class="v101-boss-bar-wrap"><div class="v101-boss-head"><span>${escapeHtml(prof.name)}</span><strong>HP ${bossHp}/${maxHp}</strong></div></div>`;

      const muted = sfx && sfx.isMuted ? sfx.isMuted() : false;

      body.innerHTML =
        '<div class="v105-topbar">' +
          '<div class="v101-cat-pills v105-boss-tabs">' +
            `<button type="button" class="v100-stage-chip${!isRush && !isDaily && skill === 'grammar' ? ' is-active' : ''}" data-sb="grammar">🗿 Ngữ pháp</button>` +
            `<button type="button" class="v100-stage-chip${!isRush && !isDaily && skill === 'vocab' ? ' is-active' : ''}" data-sb="vocab">🦊 Từ vựng</button>` +
            `<button type="button" class="v100-stage-chip${!isRush && !isDaily && skill === 'reading' ? ' is-active' : ''}" data-sb="reading">🦉 Reading</button>` +
            `<button type="button" class="v100-stage-chip${!isRush && !isDaily && skill === 'errors' ? ' is-active' : ''}" data-sb="errors">👻 Sổ lỗi</button>` +
            `<button type="button" class="v100-stage-chip v111-examiner-tab${!isRush && !isDaily && skill === 'examiner' ? ' is-active' : ''}" data-sb="examiner">✨ Band 9.0</button>` +
            `<button type="button" class="v100-stage-chip v112-daily-tab${isDaily ? ' is-active' : ''}" data-sb="daily">📅 Daily Boss</button>` +
            `<button type="button" class="v100-stage-chip v105-rush-tab${isRush ? ' is-active' : ''}" data-sb="rush">👑 Boss Rush</button>` +
          '</div>' +
          '<div class="v105-controls-row">' +
            '<div class="v105-diff-pills">' +
              `<button type="button" class="v105-diff-btn${diffId === 'normal' ? ' is-active' : ''}" data-diff="normal">⚔️ Thường</button>` +
              `<button type="button" class="v105-diff-btn${diffId === 'hard' ? ' is-active' : ''}" data-diff="hard">🔥 Thử Thách</button>` +
              `<button type="button" class="v105-diff-btn is-nightmare${diffId === 'nightmare' ? ' is-active' : ''}" data-diff="nightmare">💀 Ác Mộng 8.0+</button>` +
            '</div>' +
            '<div class="v110-audio-group">' +
              `<button type="button" id="v105SfxToggle" class="v105-sfx-btn" title="Bật/Tắt hiệu ứng SFX">${muted ? '🔇 SFX' : '🔊 SFX'}</button>` +
              (function () {
                const bgm = getBgm();
                const bMuted = bgm && bgm.isMuted ? bgm.isMuted() : false;
                const bVol = bgm && bgm.getVolume ? Math.round(bgm.getVolume() * 100) : 45;
                const p2Now = hpPct <= getP2Cut(skill);
                return (
                  `<div class="v110-bgm-ctrl ${bMuted ? 'is-muted' : 'is-playing'} ${p2Now ? 'is-phase2' : ''}" id="v110BgmCtrl">` +
                    `<button type="button" id="v110BgmToggle" class="v110-bgm-btn" title="Bật/Tắt nhạc nền chiến đấu 2 tầng">` +
                      `<span class="v110-eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>` +
                      `<span class="v110-bgm-lbl">${bMuted ? '🔇 BGM' : (p2Now ? '🔥 P2 BGM' : '🎵 BGM')}</span>` +
                    '</button>' +
                    `<input type="range" id="v110BgmVol" class="v110-bgm-slider" min="0" max="100" value="${bMuted ? 0 : bVol}" aria-label="Âm lượng nhạc nền Boss" title="Âm lượng nhạc nền (${bMuted ? 0 : bVol}%)" />` +
                  '</div>'
                );
              })() +
            '</div>' +
          '</div>' +
          (vis && Array.isArray(vis.HERO_AVATARS)
            ? '<div class="v109-avatar-strip" role="radiogroup" aria-label="Chọn Học giả chiến đấu">' +
                '<span class="v109-avatar-label">🎭 Học giả:</span>' +
                vis.HERO_AVATARS.map(h =>
                  `<button type="button" class="v109-avatar-chip${heroId === h.id ? ' is-active' : ''}" data-hero-id="${h.id}" title="${escapeHtml(h.name)} (${escapeHtml(h.role)})">` +
                    `<img src="${h.img}" alt="${escapeHtml(h.short)}" />` +
                    `<span>${escapeHtml(h.short)}</span>` +
                  '</button>'
                ).join('') +
              '</div>'
            : '') +
'<div id="v112BuildHost"></div>' +
        '</div>' +
        arenaHtml +
        '<div class="v105-skills-bar">' +
          `<button type="button" id="v105SkillUlt" class="v105-skill-btn is-ult ${ultimateArmed ? 'is-armed' : ''}" ${(rage < 100 || ultimateArmed) ? 'disabled' : ''}>` +
            `<img class="v108-skill-ico" src="./assets/boss-art/skill_ultimate.webp" alt="" /><span class="v105-sk-name">Tất Sát ×${getHeroFx().ultMult || 2.5}</span><span class="v105-sk-cost">100% Nộ</span>` +
          '</button>' +
          `<button type="button" id="v105SkillPurge" class="v105-skill-btn is-purge" ${((rage < 50 && !freePurgeAvailable) || purgeUsedThisTurn || item.options.length <= 2) ? 'disabled' : ''}>` +
            `<img class="v108-skill-ico" src="./assets/boss-art/skill_purge.webp" alt="" /><span class="v105-sk-name">Tẩy Nhiễu 50/50</span><span class="v105-sk-cost">${freePurgeAvailable ? '🔍 Miễn phí!' : '50% Nộ'}</span>` +
          '</button>' +
          `<button type="button" id="v105SkillFreeze" class="v105-skill-btn is-freeze" ${(rage < 40 || Date.now() < frozenUntil) ? 'disabled' : ''}>` +
            '<img class="v108-skill-ico" src="./assets/boss-art/skill_freeze.webp" alt="" /><span class="v105-sk-name">Ngưng Đọng</span><span class="v105-sk-cost">40% Nộ</span>' +
          '</button>' +
        '</div>' +
        '<div id="v105SpeedBar" class="v105-speed-bar is-crit">' +
          '<div class="v105-speed-track"><div id="v105SpeedFill" class="v105-speed-fill" style="width:100%"></div></div>' +
          `<span id="v105SpeedLabel" class="v105-speed-label">⚡ SPEED-CRIT ×1.5 DMG (${calcCritSec(diff).toFixed(1)}s)</span>` +
        '</div>' +
        '<div id="v105HintBox" class="v105-hint-box hidden"></div>' +
        `<div class="v101-q-prompt v105-q-prompt" style="white-space:pre-line">${escapeHtml(item.prompt)}` +(item.isAudioTrap ? `<div class="v111-audio-trap-row"><button type="button" id="v111PlayAudioTrap" class="v111-audio-btn">🔊 Nghe Giám Khảo đọc (${item.audioAccent === 'en-GB' ? '🇬🇧 UK' : '🇺🇸 US'})</button></div>` : '') +'</div>' +
        '<div class="v101-opt-list">' +
          item.options.map((opt, i) => {
            const isTrap = (i === activeTrapIdx);
            return `<button type="button" class="v101-opt-btn${isTrap ? ' v105-trap-aura' : ''}" data-opt-idx="${i}">${isTrap ? '<span class="v105-trap-tag">☠️ Bẫy?</span> ' : ''}${escapeHtml(opt)}</button>`;
          }).join('') +
        '</div>' +
        '<div id="v101SbFeedback" class="v101-feedback"></div>';

      mountCanvas();
      const splashKey = `${skill}_${diffId}_${isRush ? rushStep : 's'}`;
      const arenaStageEl = body.querySelector('#v104BossArenaStage');
      if (entranceShownForKey !== splashKey && arenaStageEl && vis && typeof vis.showBossEntranceSplash === 'function') {
        entranceShownForKey = splashKey;
        if (sfx) sfx.phase2Horn();
        cancelSplash = vis.showBossEntranceSplash(arenaStageEl, skill, {
          isRush,
          rushStep: rushStep + 1,
          diffLabel: diff.label
        }, () => {
          cancelSplash = null;
          if (!locked) startSpeedCritTimer();
        });
      } else {
        startSpeedCritTimer();
      }

      // Switch Boss / Daily / Rush
      body.querySelectorAll('[data-sb]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-sb');
          if (next === 'rush') resetRun('grammar', diffId, true, false);
          else if (next === 'daily') resetRun('daily', diffId, false, true);
          else resetRun(next, diffId, false, false);
        });
      });

      // Switch Difficulty
      body.querySelectorAll('[data-diff]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextD = btn.getAttribute('data-diff');
          if (nextD && nextD !== diffId) resetRun(skill, nextD, isRush, isDaily);
        });
      });

      // Start or sync 2-tier Battle BGM
      const bgm = getBgm();
      if (bgm) {
        const p2Init = hpPct <= getP2Cut(skill) ? 2 : 1;
        if (!bgm.isMuted()) bgm.start(skill, p2Init);
        else bgm.setPhase(p2Init);
      }

      // SFX toggle
      const sfxBtn = body.querySelector('#v105SfxToggle');
      if (sfxBtn && sfx) {
        sfxBtn.addEventListener('click', () => {
          const m = sfx.toggleMute();
          sfxBtn.textContent = m ? '🔇 SFX' : '🔊 SFX';
        });
      }

      // v110.0 BGM Toggle & Volume Slider
      const bgmCtrl = body.querySelector('#v110BgmCtrl');
      const bgmBtn = body.querySelector('#v110BgmToggle');
      const bgmVol = body.querySelector('#v110BgmVol');
      const syncBgmUi = () => {
        if (!bgm || !bgmCtrl) return;
        const m = bgm.isMuted();
        const vPct = Math.round(bgm.getVolume() * 100);
        const p2Now = Math.round((bossHp / maxHp) * 100) <= getP2Cut(skill);
        bgmCtrl.classList.toggle('is-muted', m);
        bgmCtrl.classList.toggle('is-playing', !m);
        bgmCtrl.classList.toggle('is-phase2', p2Now);
        const lbl = bgmCtrl.querySelector('.v110-bgm-lbl');
        if (lbl) lbl.textContent = m ? '🔇 BGM' : (p2Now ? '🔥 P2 BGM' : '🎵 BGM');
        if (bgmVol) {
          bgmVol.value = String(m ? 0 : vPct);
          bgmVol.title = `Âm lượng nhạc nền (${m ? 0 : vPct}%)`;
        }
      };
      if (bgmBtn && bgm) {
        bgmBtn.addEventListener('click', () => {
          const m = bgm.toggleMute();
          if (!m) bgm.start(skill, Math.round((bossHp / maxHp) * 100) <= getP2Cut(skill) ? 2 : 1);
          syncBgmUi();
        });
      }
      if (bgmVol && bgm) {
        bgmVol.addEventListener('input', () => {
          const pct = Number(bgmVol.value) || 0;
          if (pct <= 0) {
            bgm.setMuted(true);
          } else {
            bgm.setVolume(pct / 100);
            bgm.start(skill, Math.round((bossHp / maxHp) * 100) <= getP2Cut(skill) ? 2 : 1);
          }
          syncBgmUi();
        });
      }

      // v109.0 Hero Avatar Switcher (instant live update on arena badge)
      body.querySelectorAll('[data-hero-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextHeroId = btn.getAttribute('data-hero-id');
          if (!nextHeroId || nextHeroId === heroId) return;
          const saved = (vis && vis.saveHeroAvatar) ? vis.saveHeroAvatar(nextHeroId) : { id: nextHeroId, short: nextHeroId, name: nextHeroId, img: '', accent: '#10b981' };
          heroId = saved.id;
          body.querySelectorAll('[data-hero-id]').forEach(b => b.classList.toggle('is-active', b.getAttribute('data-hero-id') === heroId));
          const badge = body.querySelector('#v109HeroBadge');
          if (badge) {
            badge.style.setProperty('--hero-accent', saved.accent || '#10b981');
            badge.title = `${saved.name} (${saved.role || ''})`;
            const img = badge.querySelector('.v109-hero-avatar-img');
            const nm = badge.querySelector('.v109-hero-name');
            if (img && saved.img) { img.src = saved.img; img.alt = saved.name; }
            if (nm) nm.textContent = saved.short || saved.name;
          }
          const pb = body.querySelector('#v111PassiveBar');
          if (pb) pb.innerHTML = `<strong>✦ ${escapeHtml(saved.passiveTitle || 'Nội tại')}:</strong> <span>${escapeHtml(saved.passiveDesc || '')}</span>`;
          const ultName = body.querySelector('#v105SkillUlt .v105-sk-name');
          if (ultName) ultName.textContent = `Tất Sát ×${getHeroFx().ultMult || 2.5}`;
          const spLbl = body.querySelector('#v105SpeedLabel');
          if (spLbl && !locked) spLbl.textContent = `⚡ SPEED-CRIT ×1.5 DMG (${calcCritSec(diff).toFixed(1)}s)`;
        });
      });

      // v111.0 Audio Trap TTS button (0ms UK/US Smart Hybrid TTS)
      const audioTrapBtn = body.querySelector('#v111PlayAudioTrap');
      if (audioTrapBtn && item.isAudioTrap && item.audioTarget) {
        const playTrap = () => speakWordSafely(item.audioTarget, item.audioAccent || 'en-GB');
        audioTrapBtn.addEventListener('click', playTrap);
        setTimeout(playTrap, 260);
      }

      // v112.1 In-place Build Row + Relic/Codex Drawers (zero timer reset, zero canvas flicker)
      function cleanCodexSpeakText(raw) {
        const s = String(raw || '').split(/[—(]/)[0].trim();
        const noLabel = s.includes(':') ? s.split(':').slice(1).join(':').trim() : s;
        return (noLabel || s).slice(0, 80);
      }

      function renderBuildHost() {
        const host = body.querySelector('#v112BuildHost');
        if (!host) return;
        const hObj = getHeroObj();
        const rSt = (vis && vis.loadRelicState) ? vis.loadRelicState() : { owned: [], equipped: [] };
        const coinsNow = (vis && vis.getMatchaCoins) ? vis.getMatchaCoins() : 0;
        const eqIcons = (vis && Array.isArray(vis.RELIC_CATALOG))
          ? vis.RELIC_CATALOG.filter(r => rSt.equipped.includes(r.id)).map(r => r.icon).join('')
          : '';
        const drawerHtml = (relicDrawerOpen && vis && Array.isArray(vis.RELIC_CATALOG))
          ? '<div class="v111-relic-drawer" id="v111RelicDrawer">' +
              '<div class="v111-relic-head">' +
                `<strong>🎒 Kho Cổ Vật Học Thuật (Mang tối đa 2 · Đang có 🪙 ${coinsNow} Xu)</strong>` +
                '<button type="button" id="v111CloseRelicBtn" class="v111-relic-close">Thu gọn ▴</button>' +
              '</div>' +
              '<div class="v111-relic-grid">' +
                vis.RELIC_CATALOG.map(r => {
                  const owned = rSt.owned.includes(r.id);
                  const eq = rSt.equipped.includes(r.id);
                  const btnLbl = eq ? '✅ Đang mang' : (owned ? 'Trang bị' : `🪙 Mua (${r.cost} Xu)`);
                  return (
                    `<div class="v111-relic-card ${eq ? 'is-equipped' : (owned ? 'is-owned' : '')}">` +
                      `<div class="v111-relic-top">${r.img ? `<img class="v115-relic-medallion" src="${r.img}" alt="${escapeHtml(r.name)}" loading="lazy" decoding="async" />` : `<span class="v111-relic-ico">${r.icon}</span>`}<strong>${escapeHtml(r.name)}</strong></div>` +
                      `<p class="v111-relic-desc">${escapeHtml(r.desc)}</p>` +
                      `<button type="button" class="v111-relic-act-btn ${eq ? 'is-eq' : ''}" data-relic-id="${r.id}">${btnLbl}</button>` +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</div>'
          : '';
        const codexAll = (vis && vis.loadFinisherCodex) ? vis.loadFinisherCodex() : [];
        const codexFiltered = codexFilter === 'all' ? codexAll : codexAll.filter(c => c && c.rarity === codexFilter);
        const dailyRec = (isDaily && vis && vis.loadDailyRecord) ? vis.loadDailyRecord() : null;
        const dailyBestToday = (dailyRec && dailyRec.byDate && dailyRec.byDate[dailyInfo.dateKey]) ? dailyRec.byDate[dailyInfo.dateKey] : null;
        const dailyBannerHtml = isDaily
          ? '<div class="v112-daily-banner" id="v112DailyBanner">' +
              `<span class="v112-daily-code">📅 DAILY SEED: <strong>${escapeHtml(dailyInfo.challengeCode)}</strong></span>` +
              `<span>Boss hôm nay: <strong>${escapeHtml(dailyInfo.bossName)}</strong></span>` +
              `<span class="v112-daily-pb">${dailyBestToday ? `🏆 Kỷ lục hôm nay: <strong>${escapeHtml(dailyBestToday.bestRank)} · ${dailyBestToday.bestSec}s</strong>` : '🔥 Chưa phá đảo hôm nay — Cùng lập kỷ lục SSS!'}</span>` +
            '</div>'
          : '';
        const codexDrawerHtml = codexDrawerOpen
          ? '<div class="v112-codex-drawer" id="v112CodexDrawer">' +
              '<div class="v111-relic-head">' +
                `<strong>🃏 Album Thẻ Finisher Foil 3D (${codexAll.length} thẻ đã sưu tầm)</strong>` +
                '<button type="button" id="v112CloseCodexBtn" class="v111-relic-close">Thu gọn ▴</button>' +
              '</div>' +
              '<div class="v112-codex-filters">' +
                `<button type="button" class="v112-cf-btn${codexFilter === 'all' ? ' is-active' : ''}" data-cf="all">Tất cả (${codexAll.length})</button>` +
                `<button type="button" class="v112-cf-btn is-mythic${codexFilter === 'mythic' ? ' is-active' : ''}" data-cf="mythic">✦ Mythic (${codexAll.filter(c => c.rarity === 'mythic').length})</button>` +
                `<button type="button" class="v112-cf-btn is-ssr${codexFilter === 'ssr' ? ' is-active' : ''}" data-cf="ssr">★ SSR (${codexAll.filter(c => c.rarity === 'ssr').length})</button>` +
                `<button type="button" class="v112-cf-btn is-rare${codexFilter === 'rare' ? ' is-active' : ''}" data-cf="rare">◆ Rare (${codexAll.filter(c => c.rarity === 'rare').length})</button>` +
              '</div>' +
              (codexFiltered.length === 0
                ? '<div class="v112-codex-empty">Chưa có Thẻ Finisher nào ở mục này. Hạ gục Boss để sưu tầm thẻ Foil 3D phát sáng!</div>'
                : '<div class="v112-codex-grid">' +
                    codexFiltered.slice(0, 18).map((c, ci) => {
                      const rLbl = c.rarity === 'mythic' ? '✦ MYTHIC' : (c.rarity === 'ssr' ? '★ SSR' : '◆ RARE');
                      const speakTerm = cleanCodexSpeakText(c.text);
                      return (
                        `<div class="v112-codex-card is-${escapeHtml(c.rarity || 'rare')} v115-foil-frame is-frame-${c.bossKey === 'examiner' ? 'examiner' : escapeHtml(c.rarity || 'rare')}" data-codex-idx="${ci}">` +
                          '<div class="v109-foil-sheen" aria-hidden="true"></div>' +
                          `<div class="v112-cc-head"><span class="v112-cc-rarity is-${escapeHtml(c.rarity || 'rare')}">${rLbl}</span><span class="v112-cc-boss">${escapeHtml(c.bossName || '')}</span></div>` +
                          `<div class="v112-cc-txt">${escapeHtml(c.text)}</div>` +
                          '<div class="v112-codex-tts-row">' +
                            `<button type="button" class="v112-tts-btn" data-speak-word="${escapeHtml(speakTerm)}" data-speak-acc="en-GB" aria-label="Nghe giọng Anh-Anh" title="Phát âm chuẩn Anh-Anh 0ms">🔊 UK</button>` +
                            `<button type="button" class="v112-tts-btn" data-speak-word="${escapeHtml(speakTerm)}" data-speak-acc="en-US" aria-label="Nghe giọng Anh-Mỹ" title="Phát âm chuẩn Anh-Mỹ 0ms">🔊 US</button>` +
                            `<button type="button" class="v112-srs-btn" data-codex-srs="${escapeHtml(c.text)}" data-codex-boss="${escapeHtml(c.bossName || 'Boss')}">📌 SRS</button>` +
                          '</div>' +
                        '</div>'
                      );
                    }).join('') +
                  '</div>') +
            '</div>'
          : '';
        host.innerHTML =
          dailyBannerHtml +
          '<div class="v111-build-row">' +
            `<div class="v111-passive-bar" id="v111PassiveBar"><strong>✦ ${escapeHtml(hObj.passiveTitle || 'Nội tại')}:</strong> <span>${escapeHtml(hObj.passiveDesc || '')}</span></div>` +
            '<div class="v112-build-btns">' +
              `<button type="button" id="v111RelicToggleBtn" class="v111-relic-pill ${relicDrawerOpen ? 'is-open' : ''}">🎒 Cổ vật ${eqIcons} (${rSt.equipped.length}/2) · 🪙${coinsNow}</button>` +
              `<button type="button" id="v112CodexToggleBtn" class="v112-codex-pill ${codexDrawerOpen ? 'is-open' : ''}">🃏 Album Foil (${codexAll.length})</button>` +
            '</div>' +
          '</div>' +
          drawerHtml +
          codexDrawerHtml;

        const relicToggle = host.querySelector('#v111RelicToggleBtn');
        const closeRelicBtn = host.querySelector('#v111CloseRelicBtn');
        if (relicToggle) relicToggle.addEventListener('click', () => { relicDrawerOpen = !relicDrawerOpen; if (relicDrawerOpen) codexDrawerOpen = false; renderBuildHost(); });
        if (closeRelicBtn) closeRelicBtn.addEventListener('click', () => { relicDrawerOpen = false; renderBuildHost(); });

        const codexToggle = host.querySelector('#v112CodexToggleBtn');
        const closeCodexBtn = host.querySelector('#v112CloseCodexBtn');
        if (codexToggle) codexToggle.addEventListener('click', () => { codexDrawerOpen = !codexDrawerOpen; if (codexDrawerOpen) relicDrawerOpen = false; renderBuildHost(); });
        if (closeCodexBtn) closeCodexBtn.addEventListener('click', () => { codexDrawerOpen = false; renderBuildHost(); });
        host.querySelectorAll('[data-cf]').forEach(btn => {
          btn.addEventListener('click', () => { codexFilter = btn.getAttribute('data-cf') || 'all'; renderBuildHost(); });
        });
        host.querySelectorAll('[data-speak-word]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const w = btn.getAttribute('data-speak-word');
            const acc = btn.getAttribute('data-speak-acc') || 'en-GB';
            if (w) speakWordSafely(w, acc);
          });
        });
        host.querySelectorAll('[data-codex-srs]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const txt = btn.getAttribute('data-codex-srs');
            const bName = btn.getAttribute('data-codex-boss') || 'Boss';
            if (txt && saveFinisherToSrs(txt, `Thẻ Foil từ ${bName}`)) {
              btn.textContent = '✅ SRS';
              btn.disabled = true;
              if (typeof window.showToast === 'function') window.showToast('Đã lưu thẻ vào Sổ từ vựng SRS!', 'success');
            }
          });
        });
        if (detachCodexFoils.length) { detachCodexFoils.forEach(fn => { try { fn(); } catch (_) {} }); detachCodexFoils = []; }
        if (codexDrawerOpen && vis && typeof vis.attachFoilTilt === 'function') {
          host.querySelectorAll('.v112-codex-card').forEach(cardEl => {
            detachCodexFoils.push(vis.attachFoilTilt(cardEl));
          });
        }
        host.querySelectorAll('[data-relic-id]').forEach(btn => {
          btn.addEventListener('click', () => {
            const rid = btn.getAttribute('data-relic-id');
            if (!rid || !vis) return;
            const st = vis.loadRelicState();
            const syncRelicSkills = () => {
              freePurgeAvailable = hasRelic('oxford_lens') && !purgeUsedThisTurn;
              aegisAvailable = hasRelic('aegis_charm');
              const pBtn = body.querySelector('#v105SkillPurge');
              if (pBtn) {
                pBtn.disabled = ((rage < 50 && !freePurgeAvailable) || purgeUsedThisTurn || item.options.length <= 2);
                const pCost = pBtn.querySelector('.v105-sk-cost');
                if (pCost) pCost.textContent = freePurgeAvailable ? '🔍 Miễn phí!' : '50% Nộ';
              }
              const spLbl = body.querySelector('#v105SpeedLabel');
              if (spLbl && !locked) spLbl.textContent = `⚡ SPEED-CRIT ×1.5 DMG (${calcCritSec(diff).toFixed(1)}s)`;
            };
            if (st.owned.includes(rid)) {
              vis.toggleEquipRelic(rid);
              syncRelicSkills();
              renderBuildHost();
            } else {
              const res = vis.buyRelic(rid);
              if (res.ok) {
                syncRelicSkills();
                if (typeof window.showToast === 'function') window.showToast('Đã mở khóa & trang bị Cổ vật mới!', 'success');
                renderBuildHost();
              } else if (typeof window.showToast === 'function') {
                window.showToast(`Cần ${res.need || 0} Matcha Coins (hiện có ${res.have || 0} Xu). Thắng Boss để kiếm thêm nhé!`, 'warning');
              }
            }
          });
        });
      }
      renderBuildHost();

      // Active Skill 1: Ultimate Slash (100% Rage)
      const ultBtn = body.querySelector('#v105SkillUlt');
      if (ultBtn) {
        ultBtn.addEventListener('click', () => {
          if (locked || rage < 100 || ultimateArmed) return;
          rage = 0;
          ultimateArmed = true;
          if (sfx) sfx.ultimate();
          if (canvasFx) canvasFx.playCritBurst();
          ultBtn.disabled = true;
          ultBtn.classList.add('is-armed');
          const rf = body.querySelector('.v105-rage-fill');
          const rt = body.querySelector('.v105-rage-txt');
          if (rf) { rf.style.width = '0%'; rf.classList.remove('is-full'); }
          if (rt) rt.textContent = '⚡ Nộ 0%';
          const fb = body.querySelector('#v101SbFeedback');
          if (fb) {
            fb.className = 'v101-feedback is-ok';
            fb.textContent = '⚡ TẤT SÁT ĐÃ NẠP! Trả lời đúng câu này để tung đòn ×2.5 DMG xuyên Giáp Đá!';
          }
        });
      }

      // Active Skill 2: Purge 50/50 (50% Rage)
      const purgeBtn = body.querySelector('#v105SkillPurge');
      if (purgeBtn) {
        purgeBtn.addEventListener('click', () => {
          if (locked || (rage < 50 && !freePurgeAvailable) || purgeUsedThisTurn) return;
          const wrongBtns = Array.from(body.querySelectorAll('.v101-opt-btn')).filter(b => {
            const oi = Number(b.getAttribute('data-opt-idx'));
            return item.options[oi] !== item.correctOption && !b.classList.contains('is-eliminated');
          });
          if (!wrongBtns.length) return;
          if (freePurgeAvailable) {
            freePurgeAvailable = false;
            if (vis && vis.triggerCombatFx) vis.triggerCombatFx(body, true, '🔍 Kính Lúp Oxford: Tẩy Nhiễu miễn phí!');
          } else {
            rage = Math.max(0, rage - 50);
          }
          purgeUsedThisTurn = true;
          if (sfx) sfx.purge();
          const dropCount = wrongBtns.length >= 3 ? 2 : 1;
          wrongBtns.slice(0, dropCount).forEach(b => {
            b.classList.add('is-eliminated');
            b.disabled = true;
          });
          purgeBtn.disabled = true;
          const rf = body.querySelector('.v105-rage-fill');
          const rt = body.querySelector('.v105-rage-txt');
          if (rf) { rf.style.width = `${rage}%`; rf.classList.remove('is-full'); }
          if (rt) rt.textContent = `⚡ Nộ ${rage}%`;
          if (body.querySelector('#v105SkillUlt')) body.querySelector('#v105SkillUlt').disabled = rage < 100;
          if (body.querySelector('#v105SkillFreeze')) body.querySelector('#v105SkillFreeze').disabled = rage < 40;
        });
      }

      // Active Skill 3: Chrono Freeze + Hint (40% Rage)
      const freezeBtn = body.querySelector('#v105SkillFreeze');
      if (freezeBtn) {
        freezeBtn.addEventListener('click', () => {
          if (locked || rage < 40) return;
          rage = Math.max(0, rage - 40);
          frozenUntil = Date.now() + 8000;
          hintText = item.hint || item.explain || 'Tập trung vào từ khóa chính và ngữ pháp chuẩn C1.';
          if (sfx) sfx.freeze();
          if (canvasFx) canvasFx.playFreezeAura();
          const arenaEl = body.querySelector('#v104BossArenaStage');
          if (arenaEl) arenaEl.classList.add('is-frozen');
          body.querySelectorAll('.v105-illusion-blur').forEach(el => el.classList.remove('v105-illusion-blur'));
          const hb = body.querySelector('#v105HintBox');
          if (hb) {
            hb.classList.remove('hidden');
            hb.innerHTML = `⏳ <strong>Ngưng Đọng (8s) · Gợi ý chiến thuật:</strong> ${escapeHtml(hintText)}`;
          }
          freezeBtn.disabled = true;
          const rf = body.querySelector('.v105-rage-fill');
          const rt = body.querySelector('.v105-rage-txt');
          if (rf) { rf.style.width = `${rage}%`; rf.classList.remove('is-full'); }
          if (rt) rt.textContent = `⚡ Nộ ${rage}%`;
          if (body.querySelector('#v105SkillUlt')) body.querySelector('#v105SkillUlt').disabled = rage < 100;
          if (body.querySelector('#v105SkillPurge')) body.querySelector('#v105SkillPurge').disabled = rage < 50;
        });
      }

      // Answer Option Click
      body.querySelectorAll('.v101-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked || btn.classList.contains('is-eliminated')) return;
          locked = true;
          stopTimers();
          totalAnswers++;

          const elapsed = (Date.now() - turnStartMs) / 1000;
          const optIdx = Number(btn.getAttribute('data-opt-idx'));
          const ok = item.options[optIdx] === item.correctOption;
          const wasPhase2 = Math.round((bossHp / maxHp) * 100) <= getP2Cut(skill);

          if (ok) {
            combo++;
            if (combo > maxCombo) maxCombo = combo;
            const hFx = getHeroFx();
            const speedCrit = elapsed <= calcCritSec(diff);
            if (speedCrit) totalCrits++;

            let dmg = 24 + (Number(hFx.baseDmgBonus) || 0);
            if (speedCrit) dmg = Math.round(dmg * 1.5);
            if (combo >= 3) dmg = Math.round((dmg + 6) * (hasRelic('band_crown') ? 1.25 : 1));
            if (item.isAudioTrap && hasRelic('echo_crystal')) dmg = Math.round(dmg * 1.3);
            const usedUlt = ultimateArmed;
            const pierceNeed = Number(hFx.armorPierceCombo) || 2;
            if (usedUlt) {
              dmg = Math.round(26 * (Number(hFx.ultMult) || 2.5));
              ultimateArmed = false;
            } else if (stoneArmor && combo < pierceNeed) {
              dmg = Math.round(dmg * 0.5);
            }

            bossHp = Math.max(0, bossHp - dmg);
            totalDmgDealt += dmg;
            lastFinisher = item.finisher || item.correctOption;
            if (item.errorId) masteredErrorIds.push(item.errorId);

            // Rage gain (Hero Passive + Reading trap dodge + Echo Crystal)
            let rageGain = speedCrit ? 35 : 22;
            if (skill === 'reading' && activeTrapIdx >= 0) rageGain += 15 + (Number(hFx.trapDodgeRageBonus) || 0);
            if (item.isAudioTrap && hasRelic('echo_crystal')) rageGain += 15;
            rageGain = Math.round(rageGain * (Number(hFx.rageMult) || 1));
            rage = Math.min(100, rage + rageGain);

            // FX & SFX + v108.0 Ultimate Cut-in & 80ms Hit-Stop
            const prevPct = Math.round(((bossHp + dmg) / maxHp) * 100);
            const newPct = Math.round((bossHp / maxHp) * 100);
            const arenaElHit = body.querySelector('#v104BossArenaStage');
            if (usedUlt && arenaElHit && vis && typeof vis.playUltimateCutIn === 'function') {
              vis.playUltimateCutIn(arenaElHit, skill, activeHero ? activeHero.id : null);
            }
            if (bossHp <= 0) {
              if (canvasFx) canvasFx.playDefeatDissolve();
              if (sfx) sfx.ultimate();
            } else if (usedUlt) {
              scheduleBossTimeout(() => { if (canvasFx) canvasFx.playSlash(true); }, 80);
              if (sfx) sfx.ultimate();
            } else if (speedCrit || combo >= 3) {
              if (canvasFx) { canvasFx.playSlash(false); canvasFx.playCritBurst(); }
              if (sfx) { sfx.crit(); sfx.combo(combo); }
            } else {
              if (canvasFx) canvasFx.playSlash(false);
              if (sfx) { sfx.slash(); sfx.combo(combo); }
            }

            // Phase 2 transition horn
            const p2Cut = skill === 'examiner' ? 65 : 40;
            if (skill === 'examiner' && newPct <= 33 && bossHp > 0 && !phase3Triggered) {
              phase3Triggered = true;
              if (sfx) sfx.phase2Horn();
              if (bgm) { bgm.setPhase(2); syncBgmUi(); }
              const ar3 = body.querySelector('#v104BossArenaStage');
              if (ar3) { ar3.classList.add('is-phase3', 'is-p2-flash'); scheduleBossTimeout(() => ar3.classList.remove('is-p2-flash'), 700); }
            }
            if (!wasPhase2 && newPct <= p2Cut && bossHp > 0 && !phase2Triggered) {
              phase2Triggered = true;
              if (sfx) sfx.phase2Horn();
              if (bgm) { bgm.setPhase(2); syncBgmUi(); }
              if (canvasFx) canvasFx.playCritBurst();
              const ar = body.querySelector('#v104BossArenaStage');
              if (ar) { ar.classList.add('is-phase2', 'is-p2-flash'); scheduleBossTimeout(() => ar.classList.remove('is-p2-flash'), 700); }
            }

            // Update Boss SVG to stagger/defeated immediately
            const fig = body.querySelector('#v104BossFigure');
            if (fig && vis) {
              const hitState = bossHp <= 0 ? 'defeated' : ((usedUlt || speedCrit) ? 'stagger' : (newPct <= getP2Cut(skill) ? 'enraged' : 'idle'));
              fig.innerHTML = vis.getBossArtHtml ? vis.getBossArtHtml(skill, newPct, hitState) : (vis.getBossSvg ? vis.getBossSvg(skill, newPct, hitState) : fig.innerHTML);
            }
            const hpTxt = body.querySelector('.v104-hp-txt');
            if (vis && typeof vis.animateHpDamage === 'function') {
              vis.animateHpDamage(body, prevPct, newPct);
            } else {
              const hpFill = body.querySelector('.v104-hp-fill');
              if (hpFill) hpFill.style.width = `${newPct}%`;
            }
            if (hpTxt) hpTxt.textContent = `HP ${bossHp}/${maxHp}`;

            const popLabel = usedUlt
              ? `⚡ TẤT SÁT -${dmg} HP!`
              : (speedCrit ? `⚡ SPEED-CRIT -${dmg} HP!` : (stoneArmor && combo < pierceNeed ? `🪨 Giáp cản -${dmg} HP` : `💥 -${dmg} HP`));
            if (vis && vis.triggerCombatFx) vis.triggerCombatFx(body, true, popLabel);
            lastTaunt = usedUlt ? 'Không thể nào! Đòn Tất Sát phá nát phòng tuyến của ta!' : (speedCrit ? 'Phản xạ Band 8.5+! Đòn chí mạng quá nhanh!' : 'Khá lắm! Nhưng trận chiến chưa kết thúc!');
          } else {
            combo = 0;
            const hitTrap = (skill === 'reading' && optIdx === activeTrapIdx);
            let shieldLoss = hitTrap ? 1.5 : 1;
            let aegisBlocked = false;
            if (aegisAvailable) {
              aegisAvailable = false;
              shieldLoss = 0;
              aegisBlocked = true;
            }
            playerShields = Math.max(0, Number((playerShields - shieldLoss).toFixed(1)));
            const heroPipW = body.querySelector('#v109HeroBadge .v109-hero-shield-pip');
            if (heroPipW) heroPipW.textContent = `🛡️${playerShields}`;
            const heroBadgeW = body.querySelector('#v109HeroBadge');
            if (heroBadgeW) heroBadgeW.classList.toggle('is-low', playerShields <= 1);
            const hudShieldW = body.querySelector('.v104-player-hud .v104-hud-chip');
            if (hudShieldW) {
              const fS = Math.floor(playerShields);
              const hS = (playerShields - fS) >= 0.4 ? 1 : 0;
              const eS = Math.max(0, maxShields - fS - hS);
              hudShieldW.textContent = '🛡️'.repeat(fS) + (hS ? '💔' : '') + '🤍'.repeat(eS);
            }
            rage = Math.min(100, rage + 15); // minor comeback rage

            // Errors Boss Mechanic: Hút Máu Ký Ức (+15 HP)
            let healMsg = '';
            if (skill === 'errors' && bossHp > 0) {
              bossHp = Math.min(maxHp, bossHp + 15);
              healMsg = ' · Boss hồi +15 HP!';
              const healedPct = Math.round((bossHp / maxHp) * 100);
              const hpFill = body.querySelector('.v104-hp-fill');
              const hpTrail = body.querySelector('.v108-hp-trail');
              const hpTxt = body.querySelector('.v104-hp-txt');
              if (hpFill) hpFill.style.width = `${healedPct}%`;
              if (hpTrail) hpTrail.style.width = `${healedPct}%`;
              if (hpTxt) hpTxt.textContent = `HP ${bossHp}/${maxHp}`;
            }

            if (canvasFx) canvasFx.playShieldShatter();
            if (sfx) sfx.shieldHit();
            if (vis && vis.triggerCombatFx) vis.triggerCombatFx(body, aegisBlocked, aegisBlocked ? '🛡️ Bùa Chặn Lỗi đỡ đòn!' : (hitTrap ? '☠️ Bẫy -1.5 Khiên!' : '🛡️ -1 Khiên!'));
            lastTaunt = hitTrap ? 'Haha! Ngươi đạp trúng Bẫy Chữ Độc rồi!' : `Sập bẫy Band 6 rồi!${healMsg}`;
          }

          body.querySelectorAll('.v101-opt-btn').forEach((b, i) => {
            b.classList.remove('v105-illusion-blur');
            if (item.options[i] === item.correctOption) b.classList.add('is-correct');
            else if (i === optIdx) b.classList.add('is-wrong');
          });
          const fb = body.querySelector('#v101SbFeedback');
          fb.innerHTML = (ok ? '⚡ Chuẩn xác! ' : '🛡️ Boss phản đòn! ') + escapeHtml(item.explain);
          fb.className = 'v101-feedback ' + (ok ? 'is-ok' : 'is-err');
          scheduleBossTimeout(() => { idx++; turnNum++; renderBoss(); }, 1150);
        });
      });
    }
    renderBoss();
  }

  // ==================== HUB & SETTINGS MOUNTING ====================
  function mountSkillArcadeBar() {
    if (typeof document === 'undefined') return;
    const hub = document.getElementById('v95GenZHub');
    if (!hub || hub.querySelector('#v101ArcadeRow')) return;

    const row = document.createElement('div');
    row.id = 'v101ArcadeRow';
    row.className = 'v101-arcade-row';
    row.innerHTML =
      '<button type="button" id="v101OpenMpBtn" class="v101-skill-card">' +
        '<span class="v101-sk-ico">🎧</span><span class="v101-sk-txt"><strong>Nghe âm 0ms</strong><small>40 Minimal Pairs</small></span>' +
      '</button>' +
      '<button type="button" id="v101OpenRtBtn" class="v101-skill-card">' +
        '<span class="v101-sk-ico">🔍</span><span class="v101-sk-txt"><strong>Bẫy Reading 30s</strong><small>60 câu TFNG/Hedge</small></span>' +
      '</button>' +
      '<button type="button" id="v101OpenGbBtn" class="v101-skill-card">' +
        '<span class="v101-sk-ico">⚡</span><span class="v101-sk-txt"><strong>C1 Upgrade 60s</strong><small>50 cấu trúc Band 8</small></span>' +
      '</button>' +
      '<button type="button" id="v101OpenSbBtn" class="v101-skill-card">' +
        '<span class="v101-sk-ico">⚔️</span><span class="v101-sk-txt"><strong>Boss Arena AAA</strong><small>7 Boss 2K · Tháp 10 Tầng</small></span>' +
      '</button>';

    hub.appendChild(row);
    row.querySelector('#v101OpenMpBtn').addEventListener('click', openMinimalPairsRushModal);
    row.querySelector('#v101OpenRtBtn').addEventListener('click', () => openReadingTrapBlitzModal('all'));
    row.querySelector('#v101OpenGbBtn').addEventListener('click', openGrammarBlitzModal);
    row.querySelector('#v101OpenSbBtn').addEventListener('click', () => { if (window.IeltsBossAAA_V120 && window.IeltsBossAAA_V120.openLobby) window.IeltsBossAAA_V120.openLobby('bosses'); else openSkillBossModal('grammar'); });
  }

  function boot() {
    mountSkillArcadeBar();
    setTimeout(mountSkillArcadeBar, 400);
    setTimeout(mountSkillArcadeBar, 1400);
    if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.body) {
      let busy = false;
      const obs = new MutationObserver(() => {
        if (busy) return;
        const hub = document.getElementById('v95GenZHub');
        if (hub && !hub.querySelector('#v101ArcadeRow')) {
          busy = true;
          try { mountSkillArcadeBar(); } finally { busy = false; }
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }

  window.IeltsSkillArcadeV101 = {
    version: '118.0',
    LABS_ART_V116,
    collectMinimalPairs,
    collectReadingTrapItems,
    collectGrammarUpgrades,
    buildMinimalPairsDeck,
    buildReadingTrapDeck,
    buildGrammarBlitzDeck,
    buildSkillBossDeck,
    openMinimalPairsRushModal,
    openReadingTrapBlitzModal,
    openGrammarBlitzModal,
    openSkillBossModal,
    mountSkillArcadeBar
  };
})();
