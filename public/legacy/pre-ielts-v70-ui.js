/* ============================================================================
 * IELTS MASTERY STUDIO v70.0 — A0 -> B1 BRIDGE UI & MASTERY GATE ENGINE
 * Mounts an interactive 4-module A0->B1 Bridge Studio inside tab-dashboard:
 *   1. 30 Phonics Decoding Lessons (audio + quiz + mastery tracking)
 *   2. 50 Graded A1-A2 Readers/Listening (50-150w, slow/normal TTS, 3 Qs)
 *   3. Scaffolded Paragraph Writing Lab (50 -> 100 -> 150w TEE checker)
 *   4. Realistic 28-Week A0->B1 Roadmap + Live Pre-IELTS Readiness Gate
 * ============================================================================ */
(function () {
  'use strict';

  if (window.__PRE_IELTS_V70_BOOTED__) return;
  window.__PRE_IELTS_V70_BOOTED__ = true;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getState() {
    try { if (typeof appState !== 'undefined' && appState) return appState; } catch (e) {}
    return window.appState || (window.appState = {});
  }

  function ensureV70State() {
    const st = getState();
    if (!st.v70A0) {
      st.v70A0 = {
        phonicsDone: {},     // id -> scorePct
        readersDone: {},     // id -> { level, scorePct }
        paragraphsDone: {},  // id -> { tier, words, passed, text }
        weeksDone: {}        // weekNum -> true
      };
    }
    return st.v70A0;
  }

  function persist() {
    try {
      if (typeof saveState === 'function') saveState();
      else if (typeof saveStateDebounced === 'function') saveStateDebounced();
    } catch (e) {}
  }

  function speak(text, rate) {
    try {
      if (typeof speakText === 'function') { speakText(text, 'en-GB', rate || 0.9, 1.0); return; }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text || ''));
        u.lang = 'en-GB';
        u.rate = rate || 0.9;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  function countWords(txt) {
    return (String(txt || '').trim().match(/[a-zA-Z0-9'-]+/g) || []).length;
  }

  function computePreIeltsGateStatus() {
    const s = ensureV70State();
    const phonicsPassed = Object.values(s.phonicsDone).filter(pct => pct >= 66).length;
    const a2Passed = Object.values(s.readersDone).filter(r => r && r.level === 'A2' && r.scorePct >= 80).length;
    const para120Passed = Object.values(s.paragraphsDone).filter(p => p && p.words >= 120 && p.passed).length;
    const gate = (window.ROADMAP_A0_B1_28W_V70 && window.ROADMAP_A0_B1_28W_V70.gateCriteria) || { phonicsMin: 20, a2ReadersMin: 10, paragraphMinWords: 120 };
    return {
      phonicsPassed,
      phonicsTarget: gate.phonicsMin,
      a2Passed,
      a2Target: gate.a2ReadersMin,
      para120Passed,
      para120Target: 1,
      isReadyForIelts: phonicsPassed >= gate.phonicsMin && a2Passed >= gate.a2ReadersMin && para120Passed >= 1
    };
  }

  // Evaluate scaffolded paragraph (50 -> 100 -> 150w)
  function evaluateParagraph(promptObj, topicTxt, explainTxt, exampleTxt, concludeTxt) {
    const combined = [topicTxt, explainTxt, exampleTxt, concludeTxt].map(x => String(x || '').trim()).filter(Boolean).join(' ');
    const wc = countWords(combined);
    const hasTopic = countWords(topicTxt) >= 6;
    const hasExplain = countWords(explainTxt) >= 8;
    const hasExample = countWords(exampleTxt) >= 8;
    const hasConnector = /\b(because|first|second|for example|for instance|therefore|however|moreover|in addition|as a result|consequently|unlike|despite|overall|in short)\b/i.test(combined);
    const minOk = wc >= promptObj.targetMin;
    const passed = minOk && hasTopic && hasExplain && hasExample && hasConnector;
    const tips = [];
    if (!hasTopic) tips.push('Câu chủ đề (Topic Sentence) cần ít nhất 6 từ nêu rõ ý chính.');
    if (!hasExplain) tips.push('Phần Giải thích (Explain) cần triển khai nguyên nhân/cơ chế (≥8 từ).');
    if (!hasExample) tips.push('Phần Ví dụ (Example) cần tình huống cụ thể (≥8 từ).');
    if (!hasConnector) tips.push('Hãy thêm ít nhất 1 từ nối logic (because, for example, therefore, however...).');
    if (!minOk) tips.push(`Chưa đủ độ dài mục tiêu: hiện ${wc}/${promptObj.targetMin} từ.`);
    return { combined, wc, hasTopic, hasExplain, hasExample, hasConnector, minOk, passed, tips };
  }

  let activeSubTab = 'phonics';
  let activePhonicsIdx = 0;
  let activeReaderLevel = 'A1';
  let activeReaderIdx = 0;
  let activeParaIdx = 0;

  function renderStudioModal() {
    let modal = document.getElementById('preIeltsV70Modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'preIeltsV70Modal';
      modal.className = 'fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm hidden overflow-y-auto p-3 sm:p-6';
      document.body.appendChild(modal);
    }
    const gate = computePreIeltsGateStatus();
    const tabs = [
      { id: 'phonics', label: '1. 30 Bài Phonics' },
      { id: 'readers', label: '2. 50 Đọc/Nghe A1–A2' },
      { id: 'paragraph', label: '3. Viết đoạn 50→150t' },
      { id: 'roadmap', label: '4. Lộ trình 28 Tuần & Cổng IELTS' }
    ];

    let bodyHtml = '';
    if (activeSubTab === 'phonics') bodyHtml = renderPhonicsView();
    else if (activeSubTab === 'readers') bodyHtml = renderReadersView();
    else if (activeSubTab === 'paragraph') bodyHtml = renderParagraphView();
    else bodyHtml = renderRoadmapView(gate);

    modal.innerHTML = `
      <div class="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-4">
        <div class="bg-slate-900 text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg font-extrabold">Cầu nối Mất gốc A0 → B1 (v70.0)</h2>
            <p class="text-xs text-slate-300">Phonics giải mã âm–chữ • 50 bài đọc/nghe A1–A2 • Viết đoạn có giàn giáo 50→150 từ • Lộ trình 28 tuần</p>
          </div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold ${gate.isReadyForIelts ? 'bg-emerald-500 text-white' : 'bg-amber-400 text-slate-900'}">
              ${gate.isReadyForIelts ? 'Đạt chuẩn vào IELTS 5.0+' : `Cổng B1: Phonics ${gate.phonicsPassed}/${gate.phonicsTarget} • A2 ${gate.a2Passed}/${gate.a2Target} • Đoạn ≥120t: ${gate.para120Passed}/1`}
            </span>
            <button type="button" id="v70CloseModalBtn" class="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs font-bold">Đóng ✕</button>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5 px-5 py-3 bg-slate-100 border-b border-slate-200">
          ${tabs.map(t => `<button type="button" data-v70-tab="${t.id}" class="v70-subtab-btn px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${activeSubTab === t.id ? 'bg-teal-700 text-white shadow-sm' : 'bg-white text-slate-700 hover:bg-slate-200'}">${esc(t.label)}</button>`).join('')}
        </div>
        <div class="p-5">${bodyHtml}</div>
      </div>
    `;

    modal.classList.remove('hidden');
    document.getElementById('v70CloseModalBtn')?.addEventListener('click', () => modal.classList.add('hidden'));
    modal.querySelectorAll('.v70-subtab-btn').forEach(b => {
      b.addEventListener('click', () => {
        activeSubTab = b.getAttribute('data-v70-tab');
        renderStudioModal();
      });
    });
    wireSubTabEvents(modal);
  }

  function renderPhonicsView() {
    const list = window.PHONICS_30_V70 || [];
    const cur = list[activePhonicsIdx] || list[0];
    if (!cur) return '';
    const st = ensureV70State();
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <label class="text-xs font-bold text-slate-600">Chọn bài Phonics (30 bài):</label>
          <select id="v70PhonicsSelect" class="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white">
            ${list.map((p, i) => `<option value="${i}" ${i === activePhonicsIdx ? 'selected' : ''}>Bài ${p.num}: ${esc(p.title)} ${st.phonicsDone[p.id] >= 66 ? '✓' : ''}</option>`).join('')}
          </select>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">${esc(cur.group)}</span>
            <span class="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800 text-xs font-mono font-bold">${esc(cur.pattern)} → ${esc(cur.ipa)}</span>
          </div>
          <h3 class="text-base font-extrabold text-slate-900">Bài ${cur.num}/30: ${esc(cur.title)}</h3>
          <p class="text-sm text-slate-700"><strong>Quy tắc giải mã:</strong> ${esc(cur.rule)}</p>
          <p class="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2"><strong>Bẫy người Việt:</strong> ${esc(cur.vnTrap)}</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${cur.words.map(w => `
              <button type="button" data-v70-speak="${esc(w[0])}" class="v70-speak-btn text-left p-2.5 rounded-lg bg-white border border-slate-200 hover:border-teal-500 transition-colors">
                <div class="font-bold text-sm text-slate-900">🔊 ${esc(w[0])}</div>
                <div class="text-xs font-mono text-teal-700">${esc(w[1])}</div>
                <div class="text-xs text-slate-500">${esc(w[2])}</div>
              </button>
            `).join('')}
          </div>
          <div class="pt-3 border-t border-slate-200 space-y-2.5">
            <div class="text-xs font-bold text-slate-700 uppercase">Kiểm tra giải mã (3 câu)</div>
            ${cur.quiz.map((q, qi) => `
              <div class="bg-white p-3 rounded-lg border border-slate-200 space-y-1.5">
                <div class="text-xs font-bold text-slate-800">${qi + 1}. ${esc(q.q)}</div>
                <div class="flex flex-wrap gap-2">
                  ${q.opts.map(op => `<label class="inline-flex items-center gap-1 text-xs cursor-pointer"><input type="radio" name="v70-ph-q-${qi}" value="${esc(op)}"> <span>${esc(op)}</span></label>`).join('')}
                </div>
              </div>
            `).join('')}
            <div class="flex items-center gap-3">
              <button type="button" id="v70GradePhonicsBtn" class="px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Chấm bài Phonics</button>
              <span id="v70PhonicsResult" class="text-xs font-bold"></span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderReadersView() {
    const all = window.GRADED_READERS_50_V70 || [];
    const filtered = all.filter(r => r.level === activeReaderLevel);
    if (activeReaderIdx >= filtered.length) activeReaderIdx = 0;
    const cur = filtered[activeReaderIdx] || filtered[0];
    if (!cur) return '';
    const st = ensureV70State();
    const wc = countWords(cur.text);
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" data-v70-rlvl="A1" class="v70-rlvl-btn px-3 py-1.5 rounded-lg text-xs font-bold ${activeReaderLevel === 'A1' ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'}">Trình độ A1 (25 bài • 55–95 từ)</button>
          <button type="button" data-v70-rlvl="A2" class="v70-rlvl-btn px-3 py-1.5 rounded-lg text-xs font-bold ${activeReaderLevel === 'A2' ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'}">Trình độ A2 (25 bài • 100–150 từ)</button>
          <select id="v70ReaderSelect" class="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white">
            ${filtered.map((r, i) => `<option value="${i}" ${i === activeReaderIdx ? 'selected' : ''}>${r.level} #${i + 1}: ${esc(r.title)} ${st.readersDone[r.id]?.scorePct >= 80 ? '✓' : ''}</option>`).join('')}
          </select>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">${cur.level} • ${esc(cur.topic)} • ${wc} từ</span>
              <h3 class="text-base font-extrabold text-slate-900 mt-1">${esc(cur.title)}</h3>
            </div>
            <div class="flex gap-1.5">
              <button type="button" id="v70ReadSlowBtn" class="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-xs font-bold">🔊 Nghe chậm (0.8×)</button>
              <button type="button" id="v70ReadNormBtn" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">🔊 Nghe chuẩn (0.95×)</button>
            </div>
          </div>
          <p class="text-sm leading-relaxed text-slate-800 bg-white p-4 rounded-xl border border-slate-200">${esc(cur.text)}</p>
          <div class="flex flex-wrap gap-2 text-xs">
            ${(cur.gloss || []).map(g => `<span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 font-medium">${esc(g)}</span>`).join('')}
          </div>
          <div class="pt-3 border-t border-slate-200 space-y-2.5">
            ${cur.qs.map((q, qi) => `
              <div class="bg-white p-3 rounded-lg border border-slate-200 space-y-1.5">
                <div class="text-xs font-bold text-slate-800">${qi + 1}. ${esc(q.q)}</div>
                <div class="flex flex-wrap gap-2">
                  ${q.opts.map(op => `<label class="inline-flex items-center gap-1 text-xs cursor-pointer"><input type="radio" name="v70-rd-q-${qi}" value="${esc(op)}"> <span>${esc(op)}</span></label>`).join('')}
                </div>
              </div>
            `).join('')}
            <div class="flex items-center gap-3">
              <button type="button" id="v70GradeReaderBtn" class="px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Chấm Đọc–Nghe</button>
              <span id="v70ReaderResult" class="text-xs font-bold"></span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderParagraphView() {
    const list = window.PARAGRAPH_LAB_V70 || [];
    const cur = list[activeParaIdx] || list[0];
    if (!cur) return '';
    const st = ensureV70State();
    const saved = st.paragraphsDone[cur.id];
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <label class="text-xs font-bold text-slate-600">Chọn bài Viết đoạn (50 → 100 → 150 từ):</label>
          <select id="v70ParaSelect" class="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white">
            ${list.map((p, i) => `<option value="${i}" ${i === activeParaIdx ? 'selected' : ''}>${esc(p.label)} — ${esc(p.title)} ${st.paragraphsDone[p.id]?.passed ? '✓' : ''}</option>`).join('')}
          </select>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">${esc(cur.label)} (Mục tiêu ≥${cur.targetMin} từ)</span>
            <span id="v70LiveWc" class="text-xs font-mono font-bold text-slate-700">0 / ${cur.targetMin} từ</span>
          </div>
          <p class="text-sm font-bold text-slate-900">${esc(cur.prompt)}</p>
          <div class="flex flex-wrap gap-1.5 text-xs">
            <span class="font-semibold text-slate-500">Từ nối gợi ý:</span>
            ${cur.connectors.map(c => `<span class="px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-mono">${esc(c)}</span>`).join('')}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-teal-800 mb-1">1. Topic Sentence (Câu chủ đề)</label>
              <textarea id="v70ParaTopic" rows="2" placeholder="${esc(cur.frames.topic)}" class="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"></textarea>
            </div>
            <div>
              <label class="block text-xs font-bold text-teal-800 mb-1">2. Explain (Giải thích nguyên nhân / cơ chế)</label>
              <textarea id="v70ParaExplain" rows="2" placeholder="${esc(cur.frames.explain)}" class="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"></textarea>
            </div>
            <div>
              <label class="block text-xs font-bold text-teal-800 mb-1">3. Example (Ví dụ cụ thể)</label>
              <textarea id="v70ParaExample" rows="2" placeholder="${esc(cur.frames.example)}" class="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"></textarea>
            </div>
            <div>
              <label class="block text-xs font-bold text-teal-800 mb-1">4. Concluding / Link Sentence (Câu chốt — bắt buộc ở Bậc 2–3)</label>
              <textarea id="v70ParaConclude" rows="2" placeholder="${esc(cur.frames.conclude || 'Therefore, ...')}" class="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"></textarea>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="v70CheckParaBtn" class="px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Kiểm tra Cấu trúc &amp; Số từ</button>
            <button type="button" id="v70ShowModelBtn" class="px-3 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold">Xem bài mẫu chuẩn</button>
            ${saved && saved.passed ? `<span class="text-xs font-bold text-emerald-700">Đã đạt (${saved.words} từ) ✓</span>` : ''}
          </div>
          <div id="v70ParaFeedback" class="hidden rounded-lg p-3 text-xs"></div>
          <div id="v70ParaModel" class="hidden rounded-lg p-3 bg-indigo-50 border border-indigo-200 text-xs text-slate-800">
            <strong>Bài mẫu (${countWords(cur.model)} từ):</strong> ${esc(cur.model)}
          </div>
        </div>
      </div>
    `;
  }

  function renderRoadmapView(gate) {
    const rm = window.ROADMAP_A0_B1_28W_V70;
    if (!rm) return '';
    return `
      <div class="space-y-4">
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <h3 class="text-base font-extrabold text-slate-900">${esc(rm.title)}</h3>
          <p class="text-xs text-slate-600 mt-1">Thời lượng thực tế chuẩn Cambridge: <strong>${esc(rm.estimatedHours)}</strong></p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3 text-xs">
            <div class="p-3 rounded-lg bg-white border border-slate-200">
              <div class="font-bold text-slate-700">Cổng 1: Phonics Giải mã</div>
              <div class="text-lg font-extrabold text-teal-700 mt-0.5">${gate.phonicsPassed} / ${gate.phonicsTarget} bài</div>
            </div>
            <div class="p-3 rounded-lg bg-white border border-slate-200">
              <div class="font-bold text-slate-700">Cổng 2: Đọc–Nghe A2 (≥80%)</div>
              <div class="text-lg font-extrabold text-teal-700 mt-0.5">${gate.a2Passed} / ${gate.a2Target} bài</div>
            </div>
            <div class="p-3 rounded-lg bg-white border border-slate-200">
              <div class="font-bold text-slate-700">Cổng 3: Viết đoạn ≥120 từ</div>
              <div class="text-lg font-extrabold text-teal-700 mt-0.5">${gate.para120Passed} / ${gate.para120Target} đoạn</div>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${rm.phases.map(ph => `
            <div class="p-4 rounded-xl border border-slate-200 bg-white space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-extrabold text-teal-800">${esc(ph.name)}</span>
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-mono">${esc(ph.targetBand)}</span>
              </div>
              <p class="text-xs text-slate-600">${esc(ph.focus)}</p>
              <ul class="list-disc pl-4 text-xs text-slate-700 space-y-0.5">
                ${ph.milestones.map(m => `<li>${esc(m)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function wireSubTabEvents(modal) {
    // Phonics events
    document.getElementById('v70PhonicsSelect')?.addEventListener('change', (e) => {
      activePhonicsIdx = Number(e.target.value) || 0;
      renderStudioModal();
    });
    modal.querySelectorAll('.v70-speak-btn').forEach(btn => {
      btn.addEventListener('click', () => speak(btn.getAttribute('data-v70-speak'), 0.85));
    });
    document.getElementById('v70GradePhonicsBtn')?.addEventListener('click', () => {
      const cur = (window.PHONICS_30_V70 || [])[activePhonicsIdx];
      if (!cur) return;
      let ok = 0;
      cur.quiz.forEach((q, qi) => {
        const sel = modal.querySelector(`input[name="v70-ph-q-${qi}"]:checked`);
        if (sel && sel.value === q.ans) ok++;
      });
      const pct = Math.round((ok / cur.quiz.length) * 100);
      ensureV70State().phonicsDone[cur.id] = pct;
      persist();
      const out = document.getElementById('v70PhonicsResult');
      if (out) out.textContent = `Đúng ${ok}/${cur.quiz.length} (${pct}%) ${pct >= 66 ? '— Đạt ✓' : '— Hãy nghe lại các từ ví dụ'}`;
    });

    // Readers events
    modal.querySelectorAll('.v70-rlvl-btn').forEach(b => {
      b.addEventListener('click', () => {
        activeReaderLevel = b.getAttribute('data-v70-rlvl');
        activeReaderIdx = 0;
        renderStudioModal();
      });
    });
    document.getElementById('v70ReaderSelect')?.addEventListener('change', (e) => {
      activeReaderIdx = Number(e.target.value) || 0;
      renderStudioModal();
    });
    const curReader = (window.GRADED_READERS_50_V70 || []).filter(r => r.level === activeReaderLevel)[activeReaderIdx];
    document.getElementById('v70ReadSlowBtn')?.addEventListener('click', () => curReader && speak(curReader.text, 0.8));
    document.getElementById('v70ReadNormBtn')?.addEventListener('click', () => curReader && speak(curReader.text, 0.95));
    document.getElementById('v70GradeReaderBtn')?.addEventListener('click', () => {
      if (!curReader) return;
      let ok = 0;
      curReader.qs.forEach((q, qi) => {
        const sel = modal.querySelector(`input[name="v70-rd-q-${qi}"]:checked`);
        if (sel && sel.value === q.ans) ok++;
      });
      const pct = Math.round((ok / curReader.qs.length) * 100);
      ensureV70State().readersDone[curReader.id] = { level: curReader.level, scorePct: pct };
      persist();
      const out = document.getElementById('v70ReaderResult');
      if (out) out.textContent = `Đúng ${ok}/${curReader.qs.length} (${pct}%) ${pct >= 80 ? '— Đạt chuẩn đọc hiểu ✓' : '— Ôn lại từ vựng rồi làm lại'}`;
    });

    // Paragraph lab events
    document.getElementById('v70ParaSelect')?.addEventListener('change', (e) => {
      activeParaIdx = Number(e.target.value) || 0;
      renderStudioModal();
    });
    const curPara = (window.PARAGRAPH_LAB_V70 || [])[activeParaIdx];
    const boxes = ['v70ParaTopic', 'v70ParaExplain', 'v70ParaExample', 'v70ParaConclude'].map(id => document.getElementById(id));
    const updateWc = () => {
      const total = countWords(boxes.map(b => b ? b.value : '').join(' '));
      const el = document.getElementById('v70LiveWc');
      if (el && curPara) el.textContent = `${total} / ${curPara.targetMin} từ`;
    };
    boxes.forEach(b => b && b.addEventListener('input', updateWc));

    document.getElementById('v70CheckParaBtn')?.addEventListener('click', () => {
      if (!curPara) return;
      const res = evaluateParagraph(curPara, boxes[0]?.value, boxes[1]?.value, boxes[2]?.value, boxes[3]?.value);
      ensureV70State().paragraphsDone[curPara.id] = { tier: curPara.tier, words: res.wc, passed: res.passed, text: res.combined };
      persist();
      const fb = document.getElementById('v70ParaFeedback');
      if (fb) {
        fb.classList.remove('hidden');
        fb.className = `rounded-lg p-3 text-xs border ${res.passed ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900'}`;
        fb.innerHTML = res.passed
          ? `<strong>Đạt chuẩn đoạn văn (${res.wc} từ)!</strong> Đủ Topic Sentence + Explain + Example + từ nối logic.`
          : `<strong>Chưa đạt (${res.wc}/${curPara.targetMin} từ):</strong><ul class="list-disc pl-4 mt-1">${res.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
      }
    });
    document.getElementById('v70ShowModelBtn')?.addEventListener('click', () => {
      document.getElementById('v70ParaModel')?.classList.toggle('hidden');
    });
  }

  function mountLauncherButton() {
    const dash = document.getElementById('tab-dashboard');
    if (!dash || document.getElementById('v70A0BridgeBanner')) return;
    const banner = document.createElement('div');
    banner.id = 'v70A0BridgeBanner';
    banner.className = 'bg-teal-900 text-white rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
    banner.innerHTML = `
      <div>
        <div class="text-sm font-extrabold">🌱 Cầu nối Mất gốc A0 → B1 (v70.0 · Lộ trình thực tế 28 tuần)</div>
        <div class="text-xs text-teal-100 mt-0.5">30 bài Phonics giải mã âm–chữ • 50 bài Đọc–Nghe A1–A2 (50–150 từ) • Phòng viết đoạn có giàn giáo 50 → 100 → 150 từ</div>
      </div>
      <button type="button" id="v70OpenA0BridgeBtn" class="px-4 py-2 rounded-xl bg-white text-teal-900 hover:bg-teal-50 text-xs font-extrabold whitespace-nowrap">Mở Phòng Cầu nối A0 → B1</button>
    `;
    dash.insertBefore(banner, dash.firstElementChild);
    document.getElementById('v70OpenA0BridgeBtn')?.addEventListener('click', renderStudioModal);
  }

  window.PreIeltsBridgeV70 = {
    open: renderStudioModal,
    evaluateParagraph,
    computePreIeltsGateStatus
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountLauncherButton, 80));
  } else {
    setTimeout(mountLauncherButton, 80);
  }
})();
