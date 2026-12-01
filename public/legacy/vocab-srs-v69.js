/* ============================================================================
 * IELTS MASTERY STUDIO v69.0 — UNIFIED 100% VOCABULARY ACTIVE-RECALL SRS ENGINE
 * Connects 100% of ALL vocabulary banks into appState.vocabSrs (SM-2):
 *   1. VOCAB_DATA (IELTS Band 5.0–8.5+, ~281 items)
 *   2. CORE_800_UPGRADED_V65 (800 foundation words)
 *   3. B1_B2_AWL_BRIDGE_V65 (638 root words / 1,507 forms)
 * Provides Active Recall Context-Fill (Cloze) testing with progressive hints,
 * automatic SM-2 scheduling, and live SRS badges across all Vocab sub-views.
 * ============================================================================ */
(function () {
  'use strict';

  if (window.__VOCAB_SRS_V69_BOOTED__) return;
  window.__VOCAB_SRS_V69_BOOTED__ = true;

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripMarkdownBold(s) {
    return String(s || '').replace(/\*\*/g, '').trim();
  }

  function normAnswer(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[^a-z0-9'\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getStateSafe() {
    try {
      if (typeof appState !== 'undefined' && appState) return appState;
    } catch (e) {}
    return window.appState || null;
  }

  function persistSafe() {
    try {
      if (typeof saveState === 'function') { saveState(); return; }
      if (typeof saveStateDebounced === 'function') { saveStateDebounced(); return; }
    } catch (e) {}
  }

  function speakSafe(txt) {
    try {
      if (typeof speakText === 'function') { speakText(txt, 'en-GB', 0.94, 1.0); return; }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(txt || ''));
        u.lang = 'en-GB';
        u.rate = 0.94;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  // Build unified catalog of 100% of vocabulary items across all 3 banks
  function buildUnifiedVocabCatalog() {
    const items = [];
    const seen = new Set();

    // 1. IELTS Band 5.0–8.5+ (VOCAB_DATA)
    let vData = [];
    try { if (typeof VOCAB_DATA !== 'undefined' && Array.isArray(VOCAB_DATA)) vData = VOCAB_DATA; } catch (e) {}
    vData.forEach((v, idx) => {
      const id = v.id || `v-ielts-${idx + 1}`;
      if (seen.has(id)) return;
      seen.add(id);
      const ctx = stripMarkdownBold(v.band8 || v.ex || v.example || `In academic writing, we often use "${v.word}".`);
      items.push({
        id,
        bank: 'ielts',
        bankLabel: 'IELTS Band 5.0–8.5+',
        word: String(v.word || '').trim(),
        ipa: v.ipa || '',
        pos: v.band || 'IELTS',
        vi: v.meaning || v.vi || '',
        family: v.wordFamily || '',
        example: ctx,
        exampleVi: v.band5 ? `Câu Band 5: ${v.band5}` : (v.exVi || ''),
        tip: v.commonMistake || ''
      });
    });

    // 2. Core 800 Foundation (CORE_800_UPGRADED_V65 or CORE_800_WORDS_V58)
    const coreArr = (Array.isArray(window.CORE_800_UPGRADED_V65) && window.CORE_800_UPGRADED_V65.length)
      ? window.CORE_800_UPGRADED_V65
      : (typeof CORE_800_WORDS_V58 !== 'undefined' && Array.isArray(CORE_800_WORDS_V58) ? CORE_800_WORDS_V58 : []);
    coreArr.forEach((c, idx) => {
      const id = c.id || `c0-${String(idx + 1).padStart(3, '0')}`;
      if (seen.has(id)) return;
      seen.add(id);
      items.push({
        id,
        bank: 'core800',
        bankLabel: 'Core 800 (<5.0)',
        word: String(c.word || '').trim(),
        ipa: c.ipa || '',
        pos: c.pos || '',
        vi: c.vi || '',
        family: c.theme || '',
        example: stripMarkdownBold(c.ex || `We use the word "${c.word}" in daily English.`),
        exampleVi: c.exVi || '',
        tip: c.theme ? `Chủ đề: ${c.theme}` : ''
      });
    });

    // 3. B1–B2 & Academic Word List Bridge (B1_B2_AWL_BRIDGE_V65 — 638 roots)
    const bridgeArr = Array.isArray(window.B1_B2_AWL_BRIDGE_V65) ? window.B1_B2_AWL_BRIDGE_V65 : [];
    const bridgeThemes = Array.isArray(window.BRIDGE_THEMES_V65) ? window.BRIDGE_THEMES_V65 : [];
    bridgeArr.forEach((row, idx) => {
      if (!Array.isArray(row) || !row[0]) return;
      const id = `b65-${String(idx + 1).padStart(3, '0')}`;
      if (seen.has(id)) return;
      seen.add(id);
      const word = String(row[0] || '').trim();
      const ipa = row[1] || '';
      const pos = row[2] || '';
      const cefr = row[3] || 'B2';
      const themeName = bridgeThemes[row[4]] || '';
      const vi = row[6] || '';
      const family = row[7] || '';
      const ex = stripMarkdownBold(row[8] || `Academic context: ${word}.`);
      const exVi = row[9] || '';
      const trap = row[10] || '';
      items.push({
        id,
        bank: 'bridge65',
        bankLabel: `B1–B2 / AWL (${cefr})`,
        word,
        ipa,
        pos: pos ? `${pos} • ${cefr}` : cefr,
        vi,
        family,
        example: ex,
        exampleVi: exVi,
        tip: trap || (themeName ? `Chủ đề: ${themeName}` : '')
      });
    });

    return items;
  }

  // Create a context-fill cloze sentence blanking out the target word (or inflected form)
  function buildClozePrompt(item) {
    const sentence = item.example || '';
    const target = item.word || '';
    if (!target) return { masked: sentence, expected: target, accepted: [target] };

    const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Match exact phrase or root with common English inflections (s, es, ed, ing, d, ly, ies, ied)
    const stem = target.length >= 4 && !target.includes(' ')
      ? target.replace(/(e|y)$/, '')
      : target;
    const escapedStem = stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    let matchFound = null;
    const exactRe = new RegExp(`\\b(${escaped}(?:s|es|ed|ing|d)?)\\b`, 'i');
    const m1 = sentence.match(exactRe);
    if (m1) {
      matchFound = m1[1];
    } else if (!target.includes(' ') && stem.length >= 3) {
      const stemRe = new RegExp(`\\b(${escapedStem}[a-z]{0,5})\\b`, 'i');
      const m2 = sentence.match(stemRe);
      if (m2) matchFound = m2[1];
    }

    const acceptedSet = new Set([normAnswer(target)]);
    if (matchFound) acceptedSet.add(normAnswer(matchFound));

    // Also accept first-level family variants if exact match wasn't found in sentence
    let masked = sentence;
    if (matchFound) {
      const repRe = new RegExp(`\\b${matchFound.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      masked = sentence.replace(repRe, '________');
    } else {
      masked = `${sentence} → [Điền từ phù hợp: ________]`;
    }

    return {
      masked,
      expected: matchFound || target,
      rootWord: target,
      accepted: Array.from(acceptedSet).filter(Boolean)
    };
  }

  function updateSrsSafe(vocabId, rate) {
    if (typeof updateVocabSrsRecord === 'function') {
      const rec = updateVocabSrsRecord(vocabId, rate);
      persistSafe();
      return rec;
    }
    const st = getStateSafe();
    if (!st) return null;
    if (!st.vocabSrs) st.vocabSrs = {};
    const now = Date.now();
    const dayMs = 86400000;
    const prev = st.vocabSrs[vocabId] || { interval: 0, ease: 2.5, reps: 0, nextReviewAt: now };
    let interval = prev.interval || 0;
    let ease = prev.ease || 2.5;
    let reps = prev.reps || 0;
    if (rate === 'new') {
      reps = 0; interval = 0; ease = Math.max(1.3, ease - 0.2);
    } else if (rate === 'learning') {
      reps += 1; interval = reps === 1 ? 1 : Math.max(2, Math.round(interval * 1.5)); ease = Math.max(1.5, ease - 0.05);
    } else {
      reps += 1; interval = reps === 1 ? 3 : reps === 2 ? 7 : Math.max(7, Math.round(interval * ease)); ease = Math.min(2.8, ease + 0.1);
    }
    st.vocabSrs[vocabId] = { interval, ease: Number(ease.toFixed(2)), reps, lastRatedAt: now, nextReviewAt: now + interval * dayMs };
    persistSafe();
    return st.vocabSrs[vocabId];
  }

  function getSrsStats(catalog, bankFilter) {
    const st = getStateSafe();
    const srs = (st && st.vocabSrs) || {};
    const now = Date.now();
    const pool = bankFilter === 'all' ? catalog : catalog.filter(x => x.bank === bankFilter);
    let due = 0, mastered = 0, learning = 0, unseen = 0;
    pool.forEach(item => {
      const rec = srs[item.id];
      if (!rec) {
        unseen++;
        due++;
      } else {
        if (rec.nextReviewAt <= now) due++;
        if (rec.interval >= 7) mastered++;
        else learning++;
      }
    });
    return { total: pool.length, due, mastered, learning, unseen };
  }

  function buildQueue(catalog, bankFilter, limit) {
    const st = getStateSafe();
    const srs = (st && st.vocabSrs) || {};
    const now = Date.now();
    const pool = bankFilter === 'all' ? catalog : catalog.filter(x => x.bank === bankFilter);

    const overdue = [];
    const unseen = [];
    const upcoming = [];

    pool.forEach(item => {
      const rec = srs[item.id];
      if (!rec) unseen.push(item);
      else if (rec.nextReviewAt <= now) overdue.push({ item, dueAt: rec.nextReviewAt });
      else upcoming.push({ item, dueAt: rec.nextReviewAt });
    });

    overdue.sort((a, b) => a.dueAt - b.dueAt);
    upcoming.sort((a, b) => a.dueAt - b.dueAt);

    const ordered = [
      ...overdue.map(x => x.item),
      ...unseen,
      ...upcoming.map(x => x.item)
    ];
    return ordered.slice(0, limit || 20);
  }

  // Runtime UI State for Active Recall SRS Panel
  let v69Catalog = [];
  let v69Bank = 'bridge65';
  let v69Queue = [];
  let v69Idx = 0;
  let v69HintLevel = 0;
  let v69Checked = false;
  let v69SessionCorrect = 0;
  let v69SessionDone = 0;

  function renderActiveRecallPanel() {
    const host = document.getElementById('vocabSrsActiveRecallPanel');
    if (!host) return;
    if (!v69Catalog.length) v69Catalog = buildUnifiedVocabCatalog();
    if (!v69Queue.length) {
      v69Queue = buildQueue(v69Catalog, v69Bank, 25);
      v69Idx = 0;
    }

    const statsAll = getSrsStats(v69Catalog, 'all');
    const statsCur = getSrsStats(v69Catalog, v69Bank);
    const cur = v69Queue[v69Idx] || v69Queue[0];

    const bankBtns = [
      { id: 'bridge65', label: `Cầu nối B1–B2 & AWL (${v69Catalog.filter(x => x.bank === 'bridge65').length})` },
      { id: 'core800', label: `Core 800 (${v69Catalog.filter(x => x.bank === 'core800').length})` },
      { id: 'ielts', label: `IELTS 5.0–8.5+ (${v69Catalog.filter(x => x.bank === 'ielts').length})` },
      { id: 'all', label: `Tất cả 100% (${v69Catalog.length})` }
    ];

    let cardHtml = '';
    if (!cur) {
      cardHtml = `<div class="p-6 text-center text-sm text-slate-600">Không có mục từ vựng nào trong bộ lọc này.</div>`;
    } else {
      const cloze = buildClozePrompt(cur);
      const st = getStateSafe();
      const srsRec = (st && st.vocabSrs && st.vocabSrs[cur.id]) || null;
      const srsBadge = srsRec
        ? `SM-2: lặp ${srsRec.reps} lần • hẹn ${srsRec.interval} ngày`
        : 'Từ mới (chưa vào SRS)';

      let hintText = '';
      if (v69HintLevel === 1) {
        hintText = `Gợi ý 1: Bắt đầu bằng chữ "${cloze.expected.slice(0, 1).toUpperCase()}", gồm ${cloze.expected.length} ký tự.`;
      } else if (v69HintLevel >= 2) {
        const half = Math.max(2, Math.ceil(cloze.expected.length / 2));
        hintText = `Gợi ý 2: "${cloze.expected.slice(0, half)}${'•'.repeat(Math.max(1, cloze.expected.length - half))}" ${cur.ipa ? '(' + cur.ipa + ')' : ''}`;
      }

      cardHtml = `
        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 font-bold">${escHtml(cur.bankLabel)}</span>
              ${cur.pos ? `<span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-semibold">${escHtml(cur.pos)}</span>` : ''}
              <span class="text-slate-500 font-medium">${escHtml(srsBadge)}</span>
            </div>
            <span class="font-mono text-slate-500">Thẻ ${v69Idx + 1} / ${v69Queue.length} • Đúng phiên này: ${v69SessionCorrect}/${v69SessionDone}</span>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Điền từ đúng vào ngữ cảnh (Active Recall)</p>
            <p class="text-lg font-semibold text-slate-900 leading-relaxed">${escHtml(cloze.masked)}</p>
            <p class="text-sm text-teal-800 font-medium">Nghĩa cần diễn đạt: <strong>${escHtml(cur.vi)}</strong></p>
            ${cur.exampleVi ? `<p class="text-xs text-slate-500 italic">${escHtml(cur.exampleVi)}</p>` : ''}
            ${hintText ? `<p class="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">${escHtml(hintText)}</p>` : ''}
          </div>

          <div class="flex flex-col sm:flex-row gap-2">
            <input type="text" id="v69ClozeInput" autocomplete="off" spellcheck="false"
              placeholder="Gõ từ tiếng Anh cần điền rồi nhấn Enter..."
              class="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500" />
            <button type="button" id="v69CheckBtn" class="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold transition-colors">Kiểm tra &amp; Chấm SRS</button>
            <button type="button" id="v69HintBtn" class="px-3 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-colors">Gợi ý</button>
            <button type="button" id="v69AudioBtn" class="px-3 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors">🔊 Nghe câu</button>
          </div>

          <div id="v69FeedbackBox" class="hidden rounded-xl p-3.5 text-sm"></div>
        </div>
      `;
    }

    host.innerHTML = `
      <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 class="text-lg font-extrabold text-slate-900">SRS Chủ động — Điền Ngữ Cảnh (100% Kho Từ vựng)</h3>
            <p class="text-xs text-slate-600 mt-0.5">Toàn bộ <strong>${statsAll.total.toLocaleString('vi-VN')} từ</strong> (IELTS + Core 800 + 638 từ gốc Cầu nối B1–B2/AWL) đều kết nối trực tiếp lịch ôn SM-2.</p>
          </div>
          <div class="flex flex-wrap gap-2 text-xs font-semibold">
            <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">Cần ôn bộ này: <strong>${statsCur.due}</strong></span>
            <span class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800">Đã thuộc (≥7 ngày): <strong>${statsCur.mastered}</strong></span>
            <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800">Đang ôn: <strong>${statsCur.learning}</strong></span>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${bankBtns.map(b => `
            <button type="button" data-v69-bank="${b.id}" class="v69-bank-btn px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${v69Bank === b.id ? 'bg-teal-700 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">${escHtml(b.label)}</button>
          `).join('')}
        </div>

        ${cardHtml}
      </div>
    `;

    // Wire bank switcher
    host.querySelectorAll('.v69-bank-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        v69Bank = btn.getAttribute('data-v69-bank') || 'all';
        v69Queue = buildQueue(v69Catalog, v69Bank, 25);
        v69Idx = 0;
        v69HintLevel = 0;
        v69Checked = false;
        renderActiveRecallPanel();
      });
    });

    if (!cur) return;
    const cloze = buildClozePrompt(cur);
    const inp = document.getElementById('v69ClozeInput');
    const checkBtn = document.getElementById('v69CheckBtn');
    const hintBtn = document.getElementById('v69HintBtn');
    const audioBtn = document.getElementById('v69AudioBtn');
    const fb = document.getElementById('v69FeedbackBox');

    function handleEvaluate() {
      if (v69Checked) {
        v69Idx = (v69Idx + 1) % v69Queue.length;
        v69HintLevel = 0;
        v69Checked = false;
        renderActiveRecallPanel();
        return;
      }
      const userVal = normAnswer(inp ? inp.value : '');
      const isRight = userVal.length > 0 && cloze.accepted.includes(userVal);
      const rate = isRight ? (v69HintLevel === 0 ? 'mastered' : 'learning') : 'new';
      const rec = updateSrsSafe(cur.id, rate);

      v69Checked = true;
      v69SessionDone++;
      if (isRight) v69SessionCorrect++;

      if (fb) {
        fb.classList.remove('hidden');
        fb.className = `rounded-xl p-3.5 text-sm border ${isRight ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`;
        fb.innerHTML = `
          <div class="font-bold mb-1">${isRight ? 'Chính xác!' : 'Chưa khớp — đã xếp ôn lại sớm hơn.'} Đáp án: <span class="underline">${escHtml(cloze.expected)}</span> ${cur.word !== cloze.expected ? `(từ gốc: ${escHtml(cur.word)})` : ''} ${cur.ipa ? escHtml(cur.ipa) : ''}</div>
          <div class="text-xs opacity-90">Câu đầy đủ: "${escHtml(cur.example)}"</div>
          ${cur.family ? `<div class="text-xs mt-1">Họ từ: ${escHtml(cur.family)}</div>` : ''}
          ${cur.tip ? `<div class="text-xs mt-1">Lưu ý: ${escHtml(cur.tip)}</div>` : ''}
          <div class="flex flex-wrap items-center justify-between gap-2 mt-2.5 pt-2 border-t border-black/10 text-xs">
            <span>Lịch SM-2 mới: ôn lại sau <strong>${rec ? rec.interval : 1} ngày</strong> (ease ${rec ? rec.ease : 2.5}).</span>
            <button type="button" id="v69NextBtn" class="px-3 py-1 rounded-lg bg-slate-900 text-white font-bold hover:bg-slate-800">Câu tiếp theo →</button>
          </div>
        `;
        const nextBtn = document.getElementById('v69NextBtn');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            v69Idx = (v69Idx + 1) % v69Queue.length;
            v69HintLevel = 0;
            v69Checked = false;
            renderActiveRecallPanel();
          });
        }
      }
      if (checkBtn) checkBtn.textContent = 'Câu tiếp theo →';
    }

    if (checkBtn) checkBtn.addEventListener('click', handleEvaluate);
    if (inp) {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); handleEvaluate(); }
      });
    }
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        v69HintLevel = Math.min(2, v69HintLevel + 1);
        renderActiveRecallPanel();
      });
    }
    if (audioBtn) {
      audioBtn.addEventListener('click', () => speakSafe(cur.example));
    }
  }

  function mountVocabSrsV69() {
    const tab = document.getElementById('tab-vocab');
    if (!tab) return;

    v69Catalog = buildUnifiedVocabCatalog();

    // 1. Add mode button inside the Vocab pill bar
    const bridgeBtn = document.getElementById('vocabModeBridgeBtn');
    const pillBar = bridgeBtn ? bridgeBtn.parentElement : tab.querySelector('.pill-scroll-bar');
    if (pillBar && !document.getElementById('vocabModeSrsActiveBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'vocabModeSrsActiveBtn';
      btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 transition-colors';
      btn.textContent = '🧠 SRS Điền ngữ cảnh (100%)';
      pillBar.appendChild(btn);

      // Create panel container right after the header box of tab-vocab
      let panel = document.getElementById('vocabSrsActiveRecallPanel');
      if (!panel) {
        panel = document.createElement('div');
        panel.id = 'vocabSrsActiveRecallPanel';
        panel.className = 'hidden';
        const firstChild = tab.firstElementChild;
        if (firstChild && firstChild.nextSibling) {
          tab.insertBefore(panel, firstChild.nextSibling);
        } else {
          tab.appendChild(panel);
        }
      }

      btn.addEventListener('click', () => {
        // Hide sibling vocab mode panels cleanly without breaking them
        Array.from(tab.children).forEach((el, idx) => {
          if (idx === 0) return; // keep header
          if (el.id === 'vocabSrsActiveRecallPanel') el.classList.remove('hidden');
          else el.classList.add('hidden');
        });
        pillBar.querySelectorAll('button').forEach(b => {
          b.classList.remove('bg-white', 'text-brand-700', 'shadow-sm');
        });
        btn.classList.add('bg-white', 'text-brand-700', 'shadow-sm');
        renderActiveRecallPanel();
      });

      // When user clicks any other vocab mode button, hide the v69 SRS panel
      pillBar.querySelectorAll('button').forEach(other => {
        if (other.id === 'vocabModeSrsActiveBtn') return;
        other.addEventListener('click', () => {
          panel.classList.add('hidden');
        });
      });
    }
  }

  // Export clean API for verification & external calls
  window.VocabSrsV69 = {
    getCatalog: () => (v69Catalog.length ? v69Catalog : (v69Catalog = buildUnifiedVocabCatalog())),
    buildClozePrompt,
    getSrsStats: (bankFilter) => getSrsStats(window.VocabSrsV69.getCatalog(), bankFilter || 'all'),
    reviewItem: (vocabId, userAnswer) => {
      const cat = window.VocabSrsV69.getCatalog();
      const item = cat.find(x => x.id === vocabId);
      if (!item) return { ok: false, error: 'not_found' };
      const cloze = buildClozePrompt(item);
      const isRight = cloze.accepted.includes(normAnswer(userAnswer));
      const rec = updateSrsSafe(item.id, isRight ? 'mastered' : 'new');
      return { ok: true, isRight, expected: cloze.expected, srs: rec };
    },
    openPanel: () => {
      const btn = document.getElementById('vocabModeSrsActiveBtn');
      if (btn) btn.click();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountVocabSrsV69, 60));
  } else {
    setTimeout(mountVocabSrsV69, 60);
  }
})();
