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

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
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
      const pickA = Math.random() < 0.5;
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

  function buildSkillBossDeck(skillType) {
    const kind = skillType || 'grammar';
    const deck = [];

    if (kind === 'grammar') {
      const passages = Array.isArray(window.GRAMMAR_PROOFREADING_LAB) ? window.GRAMMAR_PROOFREADING_LAB : [];
      const allErrs = [];
      passages.forEach(p => {
        (p && Array.isArray(p.errors) ? p.errors : []).forEach(err => {
          if (err && err.wrong && err.fix) allErrs.push(err);
        });
      });
      shuffle(allErrs).slice(0, 5).forEach(err => {
        deck.push({
          tag: '📘 Boss Ngữ pháp (Proofreading)',
          prompt: `Sửa lỗi ngữ pháp trong cụm: "${err.wrong}"`,
          options: shuffle([err.fix, err.wrong]),
          correctOption: err.fix,
          explain: err.reason || `Cách viết chuẩn: "${err.fix}".`
        });
      });
    } else if (kind === 'vocab') {
      const fills = Array.isArray(window.VOCAB_FILL_DRILLS) ? window.VOCAB_FILL_DRILLS : [];
      const allAnswers = fills.map(f => f && f.answer).filter(Boolean);
      shuffle(fills).slice(0, 5).forEach(f => {
        if (!f || !f.sentence || !f.answer) return;
        const dist = shuffle(allAnswers.filter(a => a !== f.answer)).slice(0, 2);
        deck.push({
          tag: `📗 Boss Từ vựng (${f.meaning || 'Academic'})`,
          prompt: f.sentence,
          options: shuffle([f.answer, ...(dist.length ? dist : ['outdated approach', 'minor drawback'])]),
          correctOption: f.answer,
          explain: f.explain || `Đáp án đúng: "${f.answer}".`
        });
      });
    } else if (kind === 'reading') {
      const traps = buildReadingTrapDeck(5, 'all', 'all');
      traps.forEach(t => {
        deck.push({
          tag: `📕 Boss Reading (${t.catLabel})`,
          prompt: (t.passage ? `"${t.passage}"\n→ ` : '') + t.statement,
          options: t.options.slice(),
          correctOption: t.answer,
          explain: t.explain
        });
      });
    }

    // Fallback padding if a skill bank wasn't loaded in isolation
    if (deck.length < 5) {
      const extraGrammar = buildGrammarBlitzDeck(5 - deck.length);
      extraGrammar.forEach(g => {
        deck.push({
          tag: '⚔️ Boss Thử thách C1',
          prompt: `Nâng cấp câu: "${g.source}"`,
          options: g.options,
          correctOption: g.correctOption,
          explain: g.tip
        });
      });
    }
    return deck.slice(0, 5);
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

  // ==================== 1. MINIMAL PAIRS AUDIO RUSH MODAL ====================
  function openMinimalPairsRushModal() {
    if (typeof document === 'undefined') return;
    const deck = buildMinimalPairsDeck(10);
    let idx = 0, score = 0, streak = 0, accent = 'en-GB', locked = false;
    const { wrap, body, close } = createModalShell('v101MinimalPairsModal', '🎧 Minimal Pairs Audio Rush (0ms)');

    function onKey(e) {
      if (!document.getElementById('v101MinimalPairsModal')) return;
      if (e.key === '1') { const b = body.querySelector('[data-mp-idx="0"]'); if (b) b.click(); }
      else if (e.key === '2') { const b = body.querySelector('[data-mp-idx="1"]'); if (b) b.click(); }
      else if (e.key.toLowerCase() === 'r') { const r = body.querySelector('#v101MpReplay'); if (r) r.click(); }
    }
    document.addEventListener('keydown', onKey);
    wrap._cleanup = () => document.removeEventListener('keydown', onKey);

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
        '<div class="v101-top-meta">' +
          `<span class="v101-pill-tag">Câu ${idx + 1}/${deck.length}</span>` +
          `<span class="v101-pill-tag">🔥 Chuỗi: ${streak}</span>` +
          `<button type="button" id="v101MpAccent" class="v101-pill-btn">${accent === 'en-GB' ? '🇬🇧 UK' : '🇺🇸 US'}</button>` +
        '</div>' +
        '<div class="v101-mp-stage">' +
          `<div class="v101-mp-contrast">Phân biệt cặp âm: <strong>${escapeHtml(item.contrast)}</strong></div>` +
          '<button type="button" id="v101MpReplay" class="v101-mp-play-btn">🔊 Nghe từ mục tiêu <small>(phím R)</small></button>' +
          '<div class="v101-mp-choices">' +
            `<button type="button" class="v101-mp-choice" data-mp-idx="0" data-word="${escapeHtml(item.a)}"><span class="v101-kbd">1</span><strong>${escapeHtml(item.a)}</strong></button>` +
            `<button type="button" class="v101-mp-choice" data-mp-idx="1" data-word="${escapeHtml(item.b)}"><span class="v101-kbd">2</span><strong>${escapeHtml(item.b)}</strong></button>` +
          '</div>' +
          '<div id="v101MpFeedback" class="v101-feedback"></div>' +
        '</div>';

      setTimeout(() => speakWordSafely(item.target, accent), 120);

      body.querySelector('#v101MpReplay').addEventListener('click', () => speakWordSafely(item.target, accent));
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
          setTimeout(() => { idx++; renderRound(); }, 1050);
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
    const { wrap, body, close } = createModalShell('v101ReadingTrapModal', '🔍 Bắt bẫy Reading 30s');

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
        '<div class="v101-cat-pills">' +
          cats.map(c => `<button type="button" class="v100-stage-chip${catFilter === c.id ? ' is-active' : ''}" data-rt-cat="${c.id}">${c.label}</button>`).join('') +
        '</div>' +
        '<div class="v101-top-meta">' +
          `<span class="v101-pill-tag">${escapeHtml(item.catLabel)} · Câu ${idx + 1}/${deck.length}</span>` +
          `<span class="v101-pill-tag is-timer" id="v101RtTimer">⏱ ${timeLeft}s</span>` +
        '</div>' +
        '<div class="v101-timer-bar"><div class="v101-timer-fill" id="v101RtBar" style="width:100%"></div></div>' +
        (item.passage ? `<div class="v101-passage-box">${escapeHtml(item.passage)}</div>` : '') +
        `<div class="v101-q-prompt">${escapeHtml(item.statement)}</div>` +
        '<div class="v101-opt-list">' +
          item.options.map((opt, i) => `<button type="button" class="v101-opt-btn" data-opt-idx="${i}">${escapeHtml(opt)}</button>`).join('') +
        '</div>' +
        '<div id="v101RtFeedback" class="v101-feedback"></div>';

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
    let idx = 0, score = 0, timeLeft = 60, timer = null, locked = false;
    const { wrap, body, close } = createModalShell('v101GrammarBlitzModal', '⚡ C1 Sentence Upgrade Blitz (60s)');

    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    wrap._cleanup = stopTimer;

    function finishGame() {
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
      body.innerHTML =
        '<div class="v101-top-meta">' +
          `<span class="v101-pill-tag">${escapeHtml(item.targetBand)} · ${idx + 1}/${deck.length}</span>` +
          `<span class="v101-pill-tag is-timer" id="v101GbTimer">⏱ ${timeLeft}s</span>` +
        '</div>' +
        `<div class="v101-passage-box"><strong>Câu gốc:</strong> ${escapeHtml(item.source)}</div>` +
        `<div class="v101-q-prompt">${escapeHtml(item.task)}</div>` +
        '<div class="v101-opt-list">' +
          item.options.map((opt, i) => `<button type="button" class="v101-opt-btn" data-opt-idx="${i}">${escapeHtml(opt)}</button>`).join('') +
        '</div>' +
        '<div id="v101GbFeedback" class="v101-feedback"></div>';

      body.querySelectorAll('.v101-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          locked = true;
          const optIdx = Number(btn.getAttribute('data-opt-idx'));
          const ok = item.options[optIdx] === item.correctOption;
          if (ok) score++;
          body.querySelectorAll('.v101-opt-btn').forEach((b, i) => {
            if (item.options[i] === item.correctOption) b.classList.add('is-correct');
            else if (i === optIdx) b.classList.add('is-wrong');
          });
          const fb = body.querySelector('#v101GbFeedback');
          fb.innerHTML = (ok ? '✅ Chuẩn Band 8.0+! ' : '❌ Chưa đạt chuẩn C1! ') + escapeHtml(item.tip);
          fb.className = 'v101-feedback ' + (ok ? 'is-ok' : 'is-err');
          setTimeout(() => { idx++; renderRound(); }, 1150);
        });
      });
    }
    renderRound();
  }

  // ==================== 4. SKILL-SPECIFIC BOSS ARENA MODAL (v104.0 VISUAL EDITION) ====================
  function openSkillBossModal(initialSkill) {
    if (typeof document === 'undefined') return;
    let skill = initialSkill || 'grammar';
    let deck = buildSkillBossDeck(skill);
    let idx = 0, bossHp = 100, playerShields = 3, combo = 0, maxCombo = 0, locked = false;
    let lastTaunt = '';
    const { body, close } = createModalShell('v101SkillBossModal', '⚔️ Đấu trường Boss 4 Kỹ năng');

    function getVis() { return window.IeltsBossVisualsV104 || null; }

    function renderBoss() {
      const vis = getVis();
      const prof = vis && vis.getProfile ? vis.getProfile(skill) : { name: 'Boss IELTS', taunts: [''] };
      const totalDefeated = bossHp <= 0;
      const outOfShields = playerShields <= 0;
      const outOfCards = idx >= deck.length;

      if (totalDefeated || outOfShields || outOfCards) {
        const won = !outOfShields && bossHp <= 40;
        const damageDealt = 100 - bossHp;
        const xp = won ? (bossHp <= 0 ? 45 : 35) : 15;
        let winsCount = 0;
        let tierLbl = '';
        if (won && vis && typeof vis.saveBadgeWin === 'function') {
          const rec = vis.saveBadgeWin(skill, playerShields, maxCombo);
          winsCount = rec && rec.wins ? rec.wins : 1;
          tierLbl = vis.getTierLabel && rec ? vis.getTierLabel(rec.tier) : '';
        }
        awardArcadeXp(xp, `${prof.name} (${damageDealt}% sát thương)`);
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

        body.innerHTML =
          '<div class="v101-finish-box v104-boss-finish">' +
            `<div class="v101-finish-emoji">${won ? '🏆' : (outOfShields ? '🛡️' : '⚔️')}</div>` +
            `<h3>${won ? 'Hạ gục Boss thành công!' : (outOfShields ? 'Hết Khiên bảo vệ rồi!' : 'Boss vẫn còn trụ được!')}</h3>` +
            `<p>Sát thương gây ra: <strong>${damageDealt} HP</strong> · Max Combo: <strong>🔥 x${maxCombo}</strong> · Thưởng <strong>+${xp} XP</strong>.</p>` +
            (tierLbl ? `<div class="v104-badge-earned">Huy hiệu hiện tại: <strong>${escapeHtml(tierLbl)}</strong> (Thắng ${winsCount} lần)</div>` : '') +
            (badgeStrip ? `<div class="v104-badge-strip-wrap">${badgeStrip}</div>` : '') +
            '<div class="v101-finish-actions">' +
              '<button type="button" id="v101SbAgain" class="v95-btn-primary">⚔️ Đánh lại Boss này</button>' +
              '<button type="button" id="v101SbDone" class="v95-btn-ghost">Đóng</button>' +
            '</div>' +
          '</div>';
        body.querySelector('#v101SbAgain').addEventListener('click', () => { close(); openSkillBossModal(skill); });
        body.querySelector('#v101SbDone').addEventListener('click', close);
        return;
      }

      locked = false;
      const item = deck[idx];
      const tauntText = lastTaunt || (prof.taunts && prof.taunts[idx % prof.taunts.length]) || '';
      const arenaHtml = vis && typeof vis.renderArenaHtml === 'function'
        ? vis.renderArenaHtml({ bossKey: skill, hp: bossHp, shields: playerShields, combo, taunt: tauntText })
        : `<div class="v101-boss-bar-wrap"><div class="v101-boss-head"><span>${escapeHtml(prof.name)}</span><strong>HP ${bossHp}/100</strong></div></div>`;

      body.innerHTML =
        '<div class="v101-cat-pills">' +
          `<button type="button" class="v100-stage-chip${skill === 'grammar' ? ' is-active' : ''}" data-sb="grammar">🗿 Ngữ pháp</button>` +
          `<button type="button" class="v100-stage-chip${skill === 'vocab' ? ' is-active' : ''}" data-sb="vocab">🦊 Từ vựng</button>` +
          `<button type="button" class="v100-stage-chip${skill === 'reading' ? ' is-active' : ''}" data-sb="reading">🦉 Reading</button>` +
          '<button type="button" class="v100-stage-chip" data-sb="errorlog">👻 Sổ lỗi sai</button>' +
        '</div>' +
        arenaHtml +
        `<div class="v101-q-prompt" style="white-space:pre-line">${escapeHtml(item.prompt)}</div>` +
        '<div class="v101-opt-list">' +
          item.options.map((opt, i) => `<button type="button" class="v101-opt-btn" data-opt-idx="${i}">${escapeHtml(opt)}</button>`).join('') +
        '</div>' +
        '<div id="v101SbFeedback" class="v101-feedback"></div>';

      body.querySelectorAll('[data-sb]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-sb');
          if (next === 'errorlog') {
            close();
            if (window.IeltsGenZEngagementV95 && window.IeltsGenZEngagementV95.openBossFightModal) {
              window.IeltsGenZEngagementV95.openBossFightModal();
            }
            return;
          }
          skill = next;
          deck = buildSkillBossDeck(skill);
          idx = 0; bossHp = 100; playerShields = 3; combo = 0; maxCombo = 0; lastTaunt = '';
          renderBoss();
        });
      });

      body.querySelectorAll('.v101-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          locked = true;
          const optIdx = Number(btn.getAttribute('data-opt-idx'));
          const ok = item.options[optIdx] === item.correctOption;

          if (ok) {
            combo++;
            if (combo > maxCombo) maxCombo = combo;
            const isCrit = combo >= 3;
            const dmg = isCrit ? 30 : 20;
            bossHp = Math.max(0, bossHp - dmg);
            lastTaunt = isCrit ? 'Critical hit! My IELTS armor is cracking!' : 'Ugh! Solid Band 8 accuracy!';
            const hpFill = body.querySelector('.v104-hp-fill');
            const hpTxt = body.querySelector('.v104-hp-txt');
            if (hpFill) hpFill.style.width = `${bossHp}%`;
            if (hpTxt) hpTxt.textContent = `HP ${bossHp}/100`;
            if (vis && vis.triggerCombatFx) vis.triggerCombatFx(body, true, isCrit ? `⚡ CRIT -${dmg} HP!` : `💥 -${dmg} HP`);
          } else {
            combo = 0;
            playerShields = Math.max(0, playerShields - 1);
            lastTaunt = 'Ha! Caught you with a classic Band 6 trap!';
            if (vis && vis.triggerCombatFx) vis.triggerCombatFx(body, false, '🛡️ -1 Khiên!');
          }

          body.querySelectorAll('.v101-opt-btn').forEach((b, i) => {
            if (item.options[i] === item.correctOption) b.classList.add('is-correct');
            else if (i === optIdx) b.classList.add('is-wrong');
          });
          const fb = body.querySelector('#v101SbFeedback');
          fb.innerHTML = (ok ? (combo >= 3 ? '⚡ ĐÒN CHÍ MẠNG! ' : '💥 Trúng điểm yếu Boss! ') : '🛡️ Boss phản đòn (-1 Khiên)! ') + escapeHtml(item.explain);
          fb.className = 'v101-feedback ' + (ok ? 'is-ok' : 'is-err');
          setTimeout(() => { idx++; renderBoss(); }, 1150);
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
        '<span class="v101-sk-ico">⚔️</span><span class="v101-sk-txt"><strong>Boss 4 Kỹ năng</strong><small>Ngữ pháp · Từ · Đọc</small></span>' +
      '</button>';

    hub.appendChild(row);
    row.querySelector('#v101OpenMpBtn').addEventListener('click', openMinimalPairsRushModal);
    row.querySelector('#v101OpenRtBtn').addEventListener('click', () => openReadingTrapBlitzModal('all'));
    row.querySelector('#v101OpenGbBtn').addEventListener('click', openGrammarBlitzModal);
    row.querySelector('#v101OpenSbBtn').addEventListener('click', () => openSkillBossModal('grammar'));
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
    version: '101.0',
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
