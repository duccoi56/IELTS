/* IELTS Mastery Studio v66.0 — Pre-IELTS Zero-to-4.5 & Adaptive Placement UI Runtime */
(function initPreIeltsV66() {
  if (window.__PRE_IELTS_V66_BOOTED__) return;
  window.__PRE_IELTS_V66_BOOTED__ = true;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normText(s) {
    return String(s || '').toLowerCase()
      .replace(/[.,!?;:"'()—–-]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function ttsSpeak(text, rate) {
    try {
      if (typeof speakText === 'function') {
        speakText(text, (getAppState() && getAppState().preferredAccent) || 'en-GB', rate || 0.9);
        return;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-GB';
        u.rate = rate || 0.9;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  function getAppState() {
    if (typeof appState !== 'undefined' && appState && typeof appState === 'object') return appState;
    if (!window.appState || typeof window.appState !== 'object') window.appState = {};
    return window.appState;
  }

  function ensureV66State() {
    const s = getAppState();
    if (!Array.isArray(s.v66DictationDone)) s.v66DictationDone = [];
    if (!Array.isArray(s.v66BuilderDone)) s.v66BuilderDone = [];
    if (!Array.isArray(s.v66IpaDone)) s.v66IpaDone = [];
    if (s.v66Placement === undefined) s.v66Placement = null;
    if (!s.grammarDone || typeof s.grammarDone !== 'object') s.grammarDone = {};
    return s;
  }

  function persistState() {
    try {
      if (typeof saveState === 'function') saveState();
      else if (typeof saveStateDebounced === 'function') saveStateDebounced();
      else localStorage.setItem('ielts_v66_standalone_state', JSON.stringify(getAppState()));
    } catch (e) {}
  }

  function notify(msg, type) {
    if (typeof showToast === 'function') showToast(msg, type || 'info');
  }

  function pushToErrorLog(category, itemText, fixText, note) {
    try {
      if (typeof logMistake === 'function') {
        logMistake({
          id: 'err-v66-' + Date.now(),
          skill: category || 'Listening',
          type: 'Micro-Dictation Pre-IELTS',
          prompt: fixText,
          userAns: itemText || '(Chưa nghe ra)',
          correctAns: fixText,
          explain: note || ''
        });
        notify('Đã lưu vào Sổ lỗi SM-2 SRS!', 'success');
        return;
      }
      const s = getAppState();
      if (!Array.isArray(s.errorLog)) s.errorLog = [];
      s.errorLog.unshift({
        id: 'err-v66-' + Date.now(),
        skill: category || 'Listening',
        type: 'Micro-Dictation Pre-IELTS',
        prompt: fixText,
        userAns: itemText || '(Chưa nghe ra)',
        correctAns: fixText,
        explain: note || '',
        resolved: false
      });
      persistState();
      notify('Đã lưu vào Sổ lỗi SM-2 SRS!', 'success');
    } catch (e) {}
  }

  // 1. Merge 8 new Grammar Modules (g0e..g0l) into GRAMMAR_MODULES
  function mergeGrammarV66() {
    if (!Array.isArray(window.GRAMMAR_PRE_V66_EXTRA)) return;
    if (typeof GRAMMAR_MODULES !== 'undefined' && Array.isArray(GRAMMAR_MODULES)) {
      const existingIds = new Set(GRAMMAR_MODULES.map(m => m.id));
      const toAdd = window.GRAMMAR_PRE_V66_EXTRA.filter(m => !existingIds.has(m.id));
      if (toAdd.length) {
        // Insert right at the beginning before g0a so Stage 0A modules appear first
        GRAMMAR_MODULES.unshift(...toAdd);
      }
      try {
        if (typeof renderGrammarLevelFilters === 'function') renderGrammarLevelFilters();
        if (typeof renderGrammarSelect === 'function') renderGrammarSelect();
        if (typeof renderGrammarModule === 'function') renderGrammarModule();
        if (typeof updateGrammarProgressUI === 'function') updateGrammarProgressUI();
      } catch (e) {}
    }
  }

  // 2. Register 12-week Roadmap tracks (pre0a & pre0b)
  function mergeRoadmapV66() {
    if (!window.ROADMAP_PRE_V66 || typeof ROADMAP_TRACKS === 'undefined') return;
    const old = Object.assign({}, ROADMAP_TRACKS);
    Object.keys(ROADMAP_TRACKS).forEach(k => delete ROADMAP_TRACKS[k]);
    ROADMAP_TRACKS.pre0a = window.ROADMAP_PRE_V66.pre0a;
    ROADMAP_TRACKS.pre0b = window.ROADMAP_PRE_V66.pre0b;
    Object.keys(old).forEach(k => {
      if (k !== 'pre0a' && k !== 'pre0b') ROADMAP_TRACKS[k] = old[k];
    });

    // Hook global executeRoadmapAction to support type: 'preHub'
    if (typeof executeRoadmapAction === 'function' && !window.__v66WrappedExecAction) {
      const origExec = executeRoadmapAction;
      window.__v66WrappedExecAction = true;
      executeRoadmapAction = function executeRoadmapActionV66(action) {
        if (action && action.type === 'preHub') {
          window.openPreIeltsHubV66(action.sub || 'placement', action);
          return;
        }
        return origExec(action);
      };
    }
    try {
      if (typeof renderRoadmap === 'function') renderRoadmap();
    } catch (e) {}
  }

  // Word-by-word diff for Micro-Dictation
  function gradeDictationDiff(userInput, targetText) {
    const uWords = normText(userInput).split(' ').filter(Boolean);
    const tWords = normText(targetText).split(' ').filter(Boolean);
    let matched = 0;
    const htmlParts = tWords.map((tw, idx) => {
      const ok = uWords[idx] === tw || (uWords.includes(tw) && Math.abs(uWords.indexOf(tw) - idx) <= 1);
      if (ok) matched++;
      return ok
        ? `<span class="inline-block px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold">${esc(tw)}</span>`
        : `<span class="inline-block px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 font-bold underline decoration-wavy">${esc(tw)}</span>`;
    });
    const pct = tWords.length ? Math.round((matched / tWords.length) * 100) : 0;
    return { pct, matched, total: tWords.length, diffHtml: htmlParts.join(' ') };
  }

  // Compute Mastery Gates progress
  function computeGatesProgress() {
    ensureV66State();
    const s = getAppState();
    const gDone = s.grammarDone || {};
    const stage0aGramIds = ['g0e', 'g0f', 'g0a', 'g0b', 'g0g', 'g0h', 'g0i', 'g0c'];
    const stage0AllGramIds = ['g0e', 'g0f', 'g0a', 'g0b', 'g0g', 'g0h', 'g0i', 'g0c', 'g0j', 'g0k', 'g0d', 'g0l'];
    const comp = s.completedItems || {};
    const gScores = s.grammarScores || {};
    const countGram = ids => ids.filter(id => Boolean(gDone[id] || comp['grammar:' + id] || (Number(gScores[id] || 0) >= 5))).length;
    const dictCount = s.v66DictationDone.length;
    const builder0aCount = s.v66BuilderDone.filter(id => id.startsWith('sb-')).length;
    const builder0bCount = s.v66BuilderDone.filter(id => id.startsWith('pb-')).length;
    const ipaCount = s.v66IpaDone.length;
    const placementPct = s.v66Placement ? (s.v66Placement.pct || 0) : 0;

    return {
      pre0a: {
        gram: countGram(stage0aGramIds),
        dict: dictCount,
        builder: builder0aCount,
        ipa: ipaCount
      },
      pre0b: {
        gram: countGram(stage0AllGramIds),
        dict: dictCount,
        builder: builder0bCount,
        placement: placementPct
      }
    };
  }

  // Renderers for the 5 Hub Tabs
  let activeSubTab = 'placement';
  let activeDictLevel = 1;
  let activeDictIdx = 0;
  let activeBuilderMode = 'stage0a';
  let activeBuilderIdx = 0;
  let assembledChunks = [];
  let p1State = {};
  let activeRecorder = null;

  function renderPlacementTab(container) {
    const items = window.PLACEMENT_TIER1_V66 || [];
    const readingItem = items.find(x => x.passage);
    const saved = getAppState().v66Placement;

    let html = `
      <div class="space-y-4">
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="text-base font-extrabold text-emerald-950">🧭 Test Đầu vào Đa tầng — Tầng 1: Sàng lọc Nền tảng (A0–A2 · 15 câu · ~8 phút)</h3>
            <p class="text-xs text-emerald-900 mt-0.5">Tự động phân luồng: <strong>&lt;50%</strong> dừng sớm vào Chặng 0A (0→3.0) • <strong>50–79%</strong> vào Chặng 0B (3.0→4.5) • <strong>≥80%</strong> mở khóa Tầng 2 (Band 5.5–8.0).</p>
          </div>
          ${saved ? `<span class="px-3 py-1 rounded-full bg-white border border-emerald-300 text-xs font-extrabold text-emerald-800">Lần gần nhất: ${saved.score}/${saved.total} (${saved.pct}%) → ${esc(saved.trackLabel)}</span>` : ''}
        </div>
        <div id="v66PlacementResultBox" class="${saved ? '' : 'hidden'} rounded-2xl border border-indigo-200 bg-indigo-50/80 p-4 space-y-2"></div>
        <div class="space-y-3" id="v66PlacementForm">
    `;

    items.forEach((it, idx) => {
      if (it.passage) {
        html += `
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
            <p class="font-extrabold text-emerald-800 mb-1">📖 Đoạn đọc ngắn (105 từ — dùng cho câu 11–13):</p>
            <p>${esc(it.passage)}</p>
          </div>`;
      }
      html += `<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2" data-p1-id="${esc(it.id)}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-emerald-700">Câu ${idx + 1}/15 • ${esc(it.skill)}</span>
          <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">${esc(it.level)}</span>
        </div>
        <p class="text-sm font-bold text-slate-900">${esc(it.q)}</p>`;

      if (it.audio) {
        html += `<div class="flex flex-wrap items-center gap-2">
          <button type="button" class="v66-tts-btn px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold" data-text="${esc(it.audio)}" data-rate="0.88">🔊 Nghe chuẩn (0.9x)</button>
          <button type="button" class="v66-tts-btn px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold" data-text="${esc(it.audio)}" data-rate="0.72">🐢 Nghe chậm (0.7x)</button>
        </div>`;
      }

      if (it.kind === 'mcq') {
        html += `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">`;
        (it.opts || []).forEach((opt, oi) => {
          const checked = p1State[it.id] === oi ? 'checked' : '';
          html += `<label class="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:border-emerald-400 cursor-pointer text-xs sm:text-sm">
            <input type="radio" name="p1_${esc(it.id)}" value="${oi}" ${checked} class="accent-emerald-600" />
            <span>${esc(opt)}</span>
          </label>`;
        });
        html += `</div>`;
      } else if (it.kind === 'dictation' || it.kind === 'fill') {
        html += `<input type="text" data-p1-input="${esc(it.id)}" value="${esc(p1State[it.id] || '')}" placeholder="Gõ câu trả lời tiếng Anh của bạn tại đây..." class="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />`;
      } else if (it.kind === 'short_write') {
        html += `<textarea rows="3" data-p1-write="${esc(it.id)}" placeholder="Viết 3–4 câu tiếng Anh (tối thiểu 25 từ)..." class="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">${esc(p1State[it.id] || '')}</textarea>
          <div class="flex flex-wrap items-center justify-between text-xs text-slate-500">
            <span id="v66P1WriteCount">Số từ: ${(String(p1State[it.id] || '').trim().split(/\s+/).filter(Boolean)).length} / 25+ từ</span>
            <span>Tự kiểm nhanh theo 4 tiêu chí cơ bản khi nộp bài</span>
          </div>`;
      } else if (it.kind === 'short_speak') {
        html += `<div class="space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="v66P1SpeakRecBtn" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">🎙️ Bấm ghi âm 20 giây</button>
            <span id="v66P1SpeakStatus" class="text-xs text-slate-600">Hoặc chọn mức tự đánh giá sát khả năng nói thực tế của bạn:</span>
          </div>
          <audio id="v66P1SpeakAudio" controls class="hidden w-full h-9"></audio>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <label class="p-2 rounded-lg border border-slate-200 cursor-pointer"><input type="radio" name="p1_speak_lvl" value="0" ${p1State[it.id] === 0 ? 'checked' : ''} class="mr-1.5 accent-emerald-600" /><strong>Mức A0–A1:</strong> Mới nói rời từng từ / ngập ngừng dài</label>
            <label class="p-2 rounded-lg border border-slate-200 cursor-pointer"><input type="radio" name="p1_speak_lvl" value="0.5" ${p1State[it.id] === 0.5 ? 'checked' : ''} class="mr-1.5 accent-emerald-600" /><strong>Mức A2:</strong> Nói được 2–3 câu đơn có lý do ngắn</label>
            <label class="p-2 rounded-lg border border-slate-200 cursor-pointer"><input type="radio" name="p1_speak_lvl" value="1" ${p1State[it.id] === 1 ? 'checked' : ''} class="mr-1.5 accent-emerald-600" /><strong>Mức B1+:</strong> Nói trôi chảy ≥20 giây, có liên từ &amp; ví dụ</label>
          </div>
        </div>`;
      }
      html += `<div class="v66-p1-fb hidden text-xs p-2.5 rounded-lg"></div></div>`;
    });

    html += `</div>
      <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button type="button" id="v66SubmitPlacementBtn" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-sm">✅ Chấm điểm &amp; Phân luồng Lộ trình</button>
        <button type="button" id="v66JumpTier2DirectBtn" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">Đã có nền ≥5.0? Mở thẳng Test Tầng 2 (24 câu) →</button>
      </div>
    </div>`;

    container.innerHTML = html;

    // Bind TTS
    container.querySelectorAll('.v66-tts-btn').forEach(btn => {
      btn.addEventListener('click', () => ttsSpeak(btn.dataset.text, parseFloat(btn.dataset.rate || '0.9')));
    });

    // Bind Write counter
    const wArea = container.querySelector('[data-p1-write]');
    if (wArea) {
      wArea.addEventListener('input', () => {
        p1State[wArea.dataset.p1Write] = wArea.value;
        const wc = wArea.value.trim().split(/\s+/).filter(Boolean).length;
        const el = container.querySelector('#v66P1WriteCount');
        if (el) el.textContent = `Số từ: ${wc} / 25+ từ`;
      });
    }

    // Bind Speaking Recorder
    const recBtn = container.querySelector('#v66P1SpeakRecBtn');
    if (recBtn) {
      recBtn.addEventListener('click', async () => {
        const st = container.querySelector('#v66P1SpeakStatus');
        const aud = container.querySelector('#v66P1SpeakAudio');
        if (activeRecorder && activeRecorder.state === 'recording') {
          activeRecorder.stop();
          recBtn.textContent = '🎙️ Bấm ghi âm lại (20s)';
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const chunks = [];
          activeRecorder = new MediaRecorder(stream);
          activeRecorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
          activeRecorder.onstop = () => {
            stream.getTracks().forEach(t => t.stop());
            const blob = new Blob(chunks, { type: activeRecorder.mimeType || 'audio/webm' });
            if (aud) { aud.src = URL.createObjectURL(blob); aud.classList.remove('hidden'); }
            if (st) st.textContent = 'Đã ghi âm xong! Nghe lại và chọn mức sát nhất bên dưới.';
          };
          activeRecorder.start();
          recBtn.textContent = '⏹️ Dừng ghi âm';
          if (st) st.textContent = 'Đang ghi âm... Hãy trả lời tự nhiên trong 15–25 giây.';
        } catch (err) {
          if (st) st.textContent = 'Không truy cập được micro — bạn vẫn có thể chọn mức tự đánh giá bên dưới.';
        }
      });
    }

    // Direct Tier 2 button
    container.querySelector('#v66JumpTier2DirectBtn')?.addEventListener('click', () => {
      closePreHub();
      if (typeof openDiagnosticModal === 'function') openDiagnosticModal(24);
      else notify('Đang ở chế độ xem trước Pre-IELTS (Tầng 2 có trong gói đầy đủ).', 'info');
    });

    // Submit & Grade Tier 1
    container.querySelector('#v66SubmitPlacementBtn')?.addEventListener('click', () => {
      let score = 0;
      const total = items.length;
      const domainStats = { L: [0, 0], G: [0, 0], V: [0, 0], R: [0, 0], W: [0, 0], S: [0, 0] };

      items.forEach(it => {
        const card = container.querySelector(`[data-p1-id="${it.id}"]`);
        const fb = card?.querySelector('.v66-p1-fb');
        let pts = 0;
        domainStats[it.domain][1] += 1;

        if (it.kind === 'mcq') {
          const picked = card?.querySelector(`input[name="p1_${it.id}"]:checked`);
          const val = picked ? Number(picked.value) : -1;
          p1State[it.id] = val;
          pts = val === it.ans ? 1 : 0;
        } else if (it.kind === 'dictation' || it.kind === 'fill') {
          const inp = card?.querySelector(`[data-p1-input="${it.id}"]`);
          const val = inp ? inp.value.trim() : '';
          p1State[it.id] = val;
          const nVal = normText(val);
          const ok = (it.answers || []).some(a => normText(a) === nVal);
          pts = ok ? 1 : 0;
        } else if (it.kind === 'short_write') {
          const ta = card?.querySelector(`[data-p1-write="${it.id}"]`);
          const val = ta ? ta.value.trim() : '';
          p1State[it.id] = val;
          const wc = val.split(/\s+/).filter(Boolean).length;
          const hasConn = /\b(and|but|because|so|although|when)\b/i.test(val);
          const hasBasicErr = /\b(i very like|have many|i am live|i am work)\b/i.test(val);
          if (wc >= 25 && hasConn && !hasBasicErr) pts = 1;
          else if (wc >= 15) pts = 0.5;
        } else if (it.kind === 'short_speak') {
          const picked = card?.querySelector('input[name="p1_speak_lvl"]:checked');
          const val = picked ? parseFloat(picked.value) : 0;
          p1State[it.id] = val;
          pts = val;
        }

        score += pts;
        domainStats[it.domain][0] += pts;
        if (fb) {
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-900', 'bg-rose-50', 'text-rose-900', 'bg-amber-50', 'text-amber-900');
          if (pts >= 1) {
            fb.classList.add('bg-emerald-50', 'text-emerald-900');
            fb.innerHTML = `<strong>✓ Đạt (${pts}/1):</strong> ${esc(it.explain)}`;
          } else if (pts > 0) {
            fb.classList.add('bg-amber-50', 'text-amber-900');
            fb.innerHTML = `<strong>◐ Đạt một phần (${pts}/1):</strong> ${esc(it.explain)}`;
          } else {
            fb.classList.add('bg-rose-50', 'text-rose-900');
            const ansHint = it.answers ? ` Đáp án chuẩn: <em>${esc(it.answers[0])}</em>.` : '';
            fb.innerHTML = `<strong>✗ Chưa đạt (0/1):</strong>${ansHint} ${esc(it.explain)}`;
          }
        }
      });

      const pct = Math.round((score / total) * 100);
      let trackId = 'pre0a', trackLabel = 'Chặng 0A: Mất gốc (0 → 3.0)', estBand = '2.0–3.0', advice = '';
      if (pct < 50) {
        trackId = 'pre0a';
        trackLabel = 'Chặng 0A: Mất gốc (0 → 3.0)';
        estBand = pct < 25 ? '1.5–2.5' : '2.5–3.0';
        advice = 'Hệ thống <strong>dừng bài Test tại đây</strong> để bạn không phải khoanh bừa đề 5.5–8.0. Hãy bắt đầu từ Tuần 1 Chặng 0A (IPA 2.0 + Ngữ pháp To be + Micro-Dictation Bậc 1).';
      } else if (pct < 80) {
        trackId = 'pre0b';
        trackLabel = 'Chặng 0B: Cầu nối Tiền IELTS (3.0 → 4.5)';
        estBand = pct < 65 ? '3.5' : '4.0';
        advice = 'Bạn đã có gốc câu đơn cơ bản! Hệ thống xếp bạn thẳng vào <strong>Chặng 0B (Tuần 7–12)</strong> để hoàn thiện viết đoạn 5 câu, hội thoại Dictation Bậc 3 và Guided Reading.';
      } else {
        trackId = 'foundation';
        trackLabel = 'Vượt Tầng 1 → Mở khóa Test Tầng 2 (Band 5.5–8.0)';
        estBand = '≥4.5–5.0+';
        advice = 'Xuất sắc! Bạn đã nắm vững toàn bộ nền tảng A0–A2. Bấm nút bên dưới để làm tiếp <strong>Test Tầng 2 (24 câu chuẩn IELTS)</strong> nhằm xác định chính xác Band 5.0–8.0+ của bạn.';
      }

      getAppState().v66Placement = { score, total, pct, trackId, trackLabel, estBand, date: new Date().toISOString().slice(0, 10) };
      if (trackId === 'pre0a' || trackId === 'pre0b') {
        getAppState().roadmapTrack = trackId;
        if (typeof window.setFocusModeV61 === 'function') window.setFocusModeV61(true, true, true);
        if (typeof renderRoadmap === 'function') renderRoadmap();
      }
      persistState();

      const rBox = container.querySelector('#v66PlacementResultBox');
      if (rBox) {
        rBox.classList.remove('hidden');
        rBox.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p class="text-xs font-extrabold uppercase text-indigo-700">Kết quả Phân luồng Đa tầng</p>
              <h4 class="text-lg font-extrabold text-slate-900">${score} / ${total} điểm (${pct}%) • Ước lượng Band ${estBand}</h4>
            </div>
            <span class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">${esc(trackLabel)}</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-700">${advice}</p>
          <div class="flex flex-wrap gap-2 pt-1">
            ${pct >= 80
              ? `<button type="button" id="v66LaunchTier2Btn" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">🚀 Làm tiếp Test Tầng 2 (24 câu Band 5.5–8.0) →</button>`
              : `<button type="button" id="v66StartTrackNowBtn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">🎯 Bắt đầu ngay ${esc(trackLabel)} →</button>`}
          </div>`;
        rBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        rBox.querySelector('#v66LaunchTier2Btn')?.addEventListener('click', () => {
          closePreHub();
          if (typeof openDiagnosticModal === 'function') openDiagnosticModal(24);
        });
        rBox.querySelector('#v66StartTrackNowBtn')?.addEventListener('click', () => {
          activeSubTab = trackId === 'pre0a' ? 'dictation' : 'builder';
          renderHubBody();
        });
      }
    });
  }

  function renderDictationTab(container) {
    const all = window.MICRO_DICTATION_V66 || [];
    const list = all.filter(x => x.level === activeDictLevel);
    if (activeDictIdx >= list.length) activeDictIdx = 0;
    const item = list[activeDictIdx] || all[0];
    const doneSet = new Set(getAppState().v66DictationDone);

    container.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="inline-flex rounded-xl bg-slate-100 p-1 gap-1">
            <button type="button" data-dlvl="1" class="v66-dlvl px-3 py-1.5 rounded-lg text-xs font-extrabold ${activeDictLevel === 1 ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'}">Bậc 1 (5–8 từ)</button>
            <button type="button" data-dlvl="2" class="v66-dlvl px-3 py-1.5 rounded-lg text-xs font-extrabold ${activeDictLevel === 2 ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'}">Bậc 2 (9–14 từ)</button>
            <button type="button" data-dlvl="3" class="v66-dlvl px-3 py-1.5 rounded-lg text-xs font-extrabold ${activeDictLevel === 3 ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'}">Bậc 3 (Hội thoại S1)</button>
          </div>
          <span class="text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">Hoàn thành: ${doneSet.size} / ${all.length} bài</span>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-emerald-700 uppercase">Bài ${activeDictIdx + 1}/${list.length} • ${esc(item.topic)} ${doneSet.has(item.id) ? '• ✅ Đã đạt' : ''}</span>
            <div class="flex items-center gap-1.5">
              <button type="button" id="v66DictPrev" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50">← Trước</button>
              <button type="button" id="v66DictNext" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50">Tiếp →</button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="v66DictPlayNorm" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold">🔊 Nghe tốc độ chuẩn (1.0x)</button>
            <button type="button" id="v66DictPlaySlow" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold">🐢 Nghe chậm tách âm (0.78x)</button>
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-bold text-slate-600">Gõ chính xác câu tiếng Anh bạn vừa nghe (không cần quan tâm dấu câu):</label>
            <textarea id="v66DictInput" rows="2" placeholder="Nhập câu bạn nghe được..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="v66DictCheckBtn" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold">✅ Chấm từng từ (Word Diff)</button>
            <button type="button" id="v66DictRevealBtn" class="px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50">👁 Hiện đáp án &amp; giải thích âm</button>
          </div>

          <div id="v66DictResult" class="hidden rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs sm:text-sm"></div>
        </div>
      </div>`;

    container.querySelectorAll('.v66-dlvl').forEach(b => b.addEventListener('click', () => {
      activeDictLevel = Number(b.dataset.dlvl);
      activeDictIdx = 0;
      renderDictationTab(container);
    }));
    container.querySelector('#v66DictPrev')?.addEventListener('click', () => {
      activeDictIdx = (activeDictIdx - 1 + list.length) % list.length;
      renderDictationTab(container);
    });
    container.querySelector('#v66DictNext')?.addEventListener('click', () => {
      activeDictIdx = (activeDictIdx + 1) % list.length;
      renderDictationTab(container);
    });
    container.querySelector('#v66DictPlayNorm')?.addEventListener('click', () => ttsSpeak(item.text, 0.96));
    container.querySelector('#v66DictPlaySlow')?.addEventListener('click', () => ttsSpeak(item.text, 0.76));

    function showDictFeedback(isRevealOnly) {
      const inp = container.querySelector('#v66DictInput')?.value || '';
      const res = gradeDictationDiff(inp, item.text);
      const box = container.querySelector('#v66DictResult');
      if (!box) return;
      box.classList.remove('hidden');
      if (!isRevealOnly && res.pct >= 80 && !getAppState().v66DictationDone.includes(item.id)) {
        getAppState().v66DictationDone.push(item.id);
        persistState();
      }
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <strong class="${res.pct >= 80 ? 'text-emerald-800' : 'text-rose-700'}">${isRevealOnly ? 'Đáp án mẫu:' : `Độ chính xác: ${res.pct}% (${res.matched}/${res.total} từ)`}</strong>
          <button type="button" id="v66DictSaveErrBtn" class="text-xs font-extrabold text-rose-700 hover:underline">+ Lưu vào Sổ lỗi SM-2</button>
        </div>
        <div class="flex flex-wrap gap-1 leading-relaxed">${isRevealOnly ? `<span class="font-bold text-slate-900">${esc(item.text)}</span>` : res.diffHtml}</div>
        <p class="text-slate-700"><strong>🇻🇳 Nghĩa:</strong> ${esc(item.vi)}</p>
        <p class="text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-2"><strong>🎧 Điểm nghe cần chú ý:</strong> ${esc(item.focusSound)}</p>`;
      box.querySelector('#v66DictSaveErrBtn')?.addEventListener('click', () => {
        pushToErrorLog('Listening', inp || '(Chưa nghe ra)', item.text, item.focusSound);
      });
    }

    container.querySelector('#v66DictCheckBtn')?.addEventListener('click', () => showDictFeedback(false));
    container.querySelector('#v66DictRevealBtn')?.addEventListener('click', () => showDictFeedback(true));
  }

  function renderBuilderTab(container) {
    const data = window.SENTENCE_BUILDER_V66 || { stage0a: [], stage0b: [] };
    const list = data[activeBuilderMode] || [];
    if (activeBuilderIdx >= list.length) activeBuilderIdx = 0;
    const item = list[activeBuilderIdx];
    const doneSet = new Set(getAppState().v66BuilderDone);

    let bodyHtml = '';
    if (activeBuilderMode === 'stage0a' && item) {
      const shuffled = [...item.chunks].sort((a, b) => a.length - b.length);
      bodyHtml = `
        <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-emerald-700">Câu ${activeBuilderIdx + 1}/${list.length} ${doneSet.has(item.id) ? '• ✅ Đã hoàn thành' : ''}</span>
            <div class="flex gap-1.5">
              <button type="button" id="v66BldPrev" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold">← Trước</button>
              <button type="button" id="v66BldNext" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold">Tiếp →</button>
            </div>
          </div>
          <p class="text-sm sm:text-base font-extrabold text-slate-900">🇻🇳 Dịch sang câu tiếng Anh chuẩn: “${esc(item.vi)}”</p>
          <div id="v66BldTarget" class="min-h-[52px] p-3 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 flex flex-wrap gap-2 items-center text-sm font-bold text-emerald-950">
            ${assembledChunks.length ? assembledChunks.map(c => `<span class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white">${esc(c)}</span>`).join('') : '<span class="text-xs text-slate-400 font-normal">Bấm lần lượt vào các cụm từ bên dưới để ghép thành câu hoàn chỉnh...</span>'}
          </div>
          <div class="flex flex-wrap gap-2" id="v66BldPool">
            ${shuffled.map((c, i) => `<button type="button" data-chunk="${esc(c)}" class="v66-chunk-btn px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:border-emerald-500 text-xs sm:text-sm font-bold text-slate-800 ${assembledChunks.includes(c) ? 'opacity-40 pointer-events-none' : ''}">${esc(c)}</button>`).join('')}
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="v66BldCheck" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold">✅ Kiểm tra câu</button>
            <button type="button" id="v66BldReset" class="px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold">↺ Xếp lại</button>
          </div>
          <div id="v66BldFb" class="hidden rounded-xl p-3 text-xs sm:text-sm"></div>
        </div>`;
    } else if (activeBuilderMode === 'stage0b' && item) {
      bodyHtml = `
        <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-indigo-700">Đoạn ${activeBuilderIdx + 1}/${list.length} • ${esc(item.topic)} ${doneSet.has(item.id) ? '• ✅ Đã hoàn thành' : ''}</span>
            <div class="flex gap-1.5">
              <button type="button" id="v66BldPrev" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold">← Trước</button>
              <button type="button" id="v66BldNext" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold">Tiếp →</button>
            </div>
          </div>
          <p class="text-sm font-extrabold text-slate-900">${esc(item.prompt)}</p>
          <p class="text-xs text-indigo-900 bg-indigo-50 border border-indigo-200 rounded-lg p-2.5"><strong>Khung gợi ý:</strong> ${esc(item.frame)}</p>
          <textarea id="v66ParaArea" rows="4" placeholder="Viết đoạn văn 5 câu (70–90 từ) của bạn tại đây..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span id="v66ParaWc" class="text-xs font-bold text-slate-600">Số từ: 0 / 70–90 từ</span>
            <div class="flex gap-2">
              <button type="button" id="v66ParaSaveDone" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">✅ Đánh dấu hoàn thành đoạn</button>
              <button type="button" id="v66ParaToggleModel" class="px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold">👁 Xem đoạn mẫu Band 4.5–5.0</button>
            </div>
          </div>
          <div id="v66ParaModelBox" class="hidden rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
            <p class="font-extrabold text-emerald-900 mb-1">✨ Đoạn mẫu tham khảo (Band 4.5–5.0 rõ ý, tự nhiên):</p>
            <p>${esc(item.model)}</p>
          </div>
        </div>`;
    }

    container.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="inline-flex rounded-xl bg-slate-100 p-1 gap-1">
            <button type="button" data-bmode="stage0a" class="v66-bmode px-3 py-1.5 rounded-lg text-xs font-extrabold ${activeBuilderMode === 'stage0a' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'}">Chặng 0A: Ghép câu đơn (12 bài)</button>
            <button type="button" data-bmode="stage0b" class="v66-bmode px-3 py-1.5 rounded-lg text-xs font-extrabold ${activeBuilderMode === 'stage0b' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'}">Chặng 0B: Viết đoạn 5 câu (12 bài)</button>
          </div>
          <span class="text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">Đã hoàn thành: ${doneSet.size} / 24 bài</span>
        </div>
        ${bodyHtml}
      </div>`;

    container.querySelectorAll('.v66-bmode').forEach(b => b.addEventListener('click', () => {
      activeBuilderMode = b.dataset.bmode;
      activeBuilderIdx = 0;
      assembledChunks = [];
      renderBuilderTab(container);
    }));
    container.querySelector('#v66BldPrev')?.addEventListener('click', () => {
      activeBuilderIdx = (activeBuilderIdx - 1 + list.length) % list.length;
      assembledChunks = [];
      renderBuilderTab(container);
    });
    container.querySelector('#v66BldNext')?.addEventListener('click', () => {
      activeBuilderIdx = (activeBuilderIdx + 1) % list.length;
      assembledChunks = [];
      renderBuilderTab(container);
    });

    container.querySelectorAll('.v66-chunk-btn').forEach(btn => btn.addEventListener('click', () => {
      assembledChunks.push(btn.dataset.chunk);
      renderBuilderTab(container);
    }));
    container.querySelector('#v66BldReset')?.addEventListener('click', () => {
      assembledChunks = [];
      renderBuilderTab(container);
    });
    container.querySelector('#v66BldCheck')?.addEventListener('click', () => {
      const built = assembledChunks.join(' ').trim();
      const ok = normText(built) === normText(item.answer);
      const fb = container.querySelector('#v66BldFb');
      if (ok && !getAppState().v66BuilderDone.includes(item.id)) {
        getAppState().v66BuilderDone.push(item.id);
        persistState();
      }
      if (fb) {
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-900', 'bg-rose-50', 'text-rose-900');
        fb.classList.add(ok ? 'bg-emerald-50' : 'bg-rose-50', ok ? 'text-emerald-900' : 'text-rose-900');
        fb.innerHTML = ok
          ? `<strong>✓ Chính xác!</strong> "${esc(item.answer)}"<br/><span class="text-xs">💡 Mẹo tránh bẫy: ${esc(item.trap)}</span>`
          : `<strong>✗ Chưa đúng trật tự.</strong> Đáp án chuẩn: <strong>${esc(item.answer)}</strong><br/><span class="text-xs">💡 Mẹo: ${esc(item.trap)}</span>`;
      }
    });

    const pArea = container.querySelector('#v66ParaArea');
    if (pArea) {
      pArea.addEventListener('input', () => {
        const wc = pArea.value.trim().split(/\s+/).filter(Boolean).length;
        const el = container.querySelector('#v66ParaWc');
        if (el) el.textContent = `Số từ: ${wc} / 70–90 từ`;
      });
    }
    container.querySelector('#v66ParaToggleModel')?.addEventListener('click', () => {
      container.querySelector('#v66ParaModelBox')?.classList.toggle('hidden');
    });
    container.querySelector('#v66ParaSaveDone')?.addEventListener('click', () => {
      const wc = (pArea?.value || '').trim().split(/\s+/).filter(Boolean).length;
      if (wc < 45) {
        notify('Hãy viết ít nhất 45 từ (khoảng 4–5 câu) trước khi đánh dấu hoàn thành!', 'warn');
        return;
      }
      if (!getAppState().v66BuilderDone.includes(item.id)) {
        getAppState().v66BuilderDone.push(item.id);
        persistState();
      }
      notify('Đã lưu hoàn thành bài viết đoạn 5 câu!', 'success');
      renderBuilderTab(container);
    });
  }

  function renderIpaTab(container) {
    const groups = window.IPA_GROUPS_V66 || [];
    const doneSet = new Set(getAppState().v66IpaDone);

    container.innerHTML = `
      <div class="space-y-4">
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm sm:text-base font-extrabold text-emerald-950">🗣️ IPA 2.0 — 6 Cụm Lỗi Phát âm Kinh điển của Người Việt</h3>
            <p class="text-xs text-emerald-900">Nghe từ mẫu chậm 0.85x, đọc theo đúng vị trí khẩu hình rồi đánh dấu đã luyện sau khi đọc rõ từng âm cuối.</p>
          </div>
          <span class="px-3 py-1 rounded-full bg-white border border-emerald-300 text-xs font-extrabold text-emerald-800">Đã luyện: ${doneSet.size} / ${groups.length} nhóm</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${groups.map(g => `
            <div class="rounded-2xl border ${doneSet.has(g.id) ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200 bg-white'} p-4 space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <h4 class="text-sm font-extrabold text-slate-900">${esc(g.title)}</h4>
                <button type="button" data-ipa-done="${esc(g.id)}" class="v66-ipa-toggle shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${doneSet.has(g.id) ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-emerald-100'}">${doneSet.has(g.id) ? '✓ Đã luyện' : 'Đánh dấu đã luyện'}</button>
              </div>
              <p class="text-xs text-rose-800"><strong>Vì sao hay sai:</strong> ${esc(g.why)}</p>
              <p class="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2.5"><strong>👄 Khẩu hình:</strong> ${esc(g.mouthTip)}</p>
              <div class="flex flex-wrap gap-1.5 pt-1">
                ${g.words.map(w => {
                  const cleanSpeak = w.replace(/\/[^/]+\//g, '').replace(/—/g, ', ').replace(/\([nv]\)/g, '').trim();
                  return `<button type="button" class="v66-ipa-speak px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold" data-text="${esc(cleanSpeak)}">🔊 ${esc(w)}</button>`;
                }).join('')}
              </div>
            </div>`).join('')}
        </div>
      </div>`;

    container.querySelectorAll('.v66-ipa-speak').forEach(b => b.addEventListener('click', () => ttsSpeak(b.dataset.text, 0.82)));
    container.querySelectorAll('.v66-ipa-toggle').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.ipaDone;
      const idx = getAppState().v66IpaDone.indexOf(id);
      if (idx >= 0) getAppState().v66IpaDone.splice(idx, 1);
      else getAppState().v66IpaDone.push(id);
      persistState();
      renderIpaTab(container);
    }));
  }

  function renderGatesTab(container) {
    const gates = window.MASTERY_GATES_V66 || {};
    const prog = computeGatesProgress();

    function renderGateCard(key, cfg, actual) {
      const rows = cfg.criteria.map(c => {
        const val = actual[c.key] || 0;
        const ok = val >= c.target;
        const pct = Math.min(100, Math.round((val / c.target) * 100));
        return `<div class="space-y-1">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-slate-800">${esc(c.label)}</span>
            <span class="font-extrabold ${ok ? 'text-emerald-700' : 'text-amber-700'}">${val} / ${c.target} ${ok ? '✅ ĐẠT' : '⏳'}</span>
          </div>
          <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div class="h-full ${ok ? 'bg-emerald-600' : 'bg-amber-500'}" style="width:${pct}%"></div>
          </div>
        </div>`;
      }).join('');
      const allPassed = cfg.criteria.every(c => (actual[c.key] || 0) >= c.target);
      return `<div class="rounded-2xl border ${allPassed ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'} p-4 sm:p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h4 class="text-sm sm:text-base font-extrabold text-slate-900">${esc(cfg.title)}</h4>
          <span class="px-3 py-1 rounded-full text-xs font-extrabold ${allPassed ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-900'}">${allPassed ? '🎉 ĐỦ ĐIỀU KIỆN QUA CHẶNG' : 'Đang tích lũy'}</span>
        </div>
        <div class="space-y-2.5">${rows}</div>
      </div>`;
    }

    container.innerHTML = `
      <div class="space-y-4">
        <p class="text-xs sm:text-sm text-slate-700">Hai Cổng kiểm định dưới đây đo tự động từ tiến độ học thực tế của bạn (không cho tự tích hoàn thành ảo), giúp đảm bảo nền tảng vững chắc trước khi bước vào luyện đề IELTS 4.5–6.5.</p>
        ${renderGateCard('pre0a', gates.pre0a, prog.pre0a)}
        ${renderGateCard('pre0b', gates.pre0b, prog.pre0b)}
      </div>`;
  }

  function renderHubBody() {
    const body = window.__v66InlineContainer || document.getElementById('preIeltsHubBodyV66');
    if (!body) return;
    document.querySelectorAll('.v66-hub-tab').forEach(btn => {
      const on = btn.dataset.sub === activeSubTab;
      btn.className = `v66-hub-tab px-3 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition-colors ${on ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/70'}`;
    });
    if (activeSubTab === 'placement') renderPlacementTab(body);
    else if (activeSubTab === 'dictation') renderDictationTab(body);
    else if (activeSubTab === 'builder') renderBuilderTab(body);
    else if (activeSubTab === 'ipa') renderIpaTab(body);
    else if (activeSubTab === 'gates') renderGatesTab(body);
  }

  function closePreHub() {
    const m = document.getElementById('preIeltsHubModalV66');
    if (m) m.classList.add('hidden');
  }

  function mountPreHubModal() {
    if (document.getElementById('preIeltsHubModalV66')) return;
    const modal = document.createElement('div');
    modal.id = 'preIeltsHubModalV66';
    modal.className = 'hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4';
    modal.innerHTML = `
      <div class="bg-slate-50 rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
        <div class="bg-white border-b border-slate-200 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900">🌱 Trung tâm Pre-IELTS Mất gốc (0 → 4.5) • v66.0</h2>
            <p class="text-[11px] sm:text-xs text-slate-500">Test đầu vào đa tầng • 60 bài Micro-Dictation • 24 bài Xây câu/Đoạn • IPA 2.0 • Cổng kiểm định</p>
          </div>
          <button type="button" id="closePreHubV66Btn" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold">✕ Đóng</button>
        </div>
        <div class="bg-slate-100 border-b border-slate-200 px-3 sm:px-5 py-2 flex flex-wrap gap-1.5">
          <button type="button" data-sub="placement" class="v66-hub-tab">🧭 Test Đầu vào Đa tầng</button>
          <button type="button" data-sub="dictation" class="v66-hub-tab">🎧 Micro-Dictation (60)</button>
          <button type="button" data-sub="builder" class="v66-hub-tab">🧱 Xây câu &amp; Đoạn (24)</button>
          <button type="button" data-sub="ipa" class="v66-hub-tab">🗣️ IPA 2.0 (6 nhóm)</button>
          <button type="button" data-sub="gates" class="v66-hub-tab">🛡️ Cổng Kiểm định 0A/0B</button>
        </div>
        <div id="preIeltsHubBodyV66" class="flex-1 overflow-y-auto p-4 sm:p-5"></div>
      </div>`;
    document.body.appendChild(modal);

    modal.querySelector('#closePreHubV66Btn')?.addEventListener('click', closePreHub);
    modal.addEventListener('click', e => { if (e.target === modal) closePreHub(); });
    modal.querySelectorAll('.v66-hub-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSubTab = btn.dataset.sub;
        renderHubBody();
      });
    });
  }

  function injectDashboardEntryButton() {
    const obBtn = document.getElementById('openOnboardingV64Btn');
    if (obBtn && !document.getElementById('openPreIeltsHubV66Btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'openPreIeltsHubV66Btn';
      btn.className = 'px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition-colors';
      btn.textContent = '🌱 Pre-IELTS (0→4.5) & Test Đa tầng';
      btn.addEventListener('click', () => window.openPreIeltsHubV66('placement'));
      obBtn.parentElement.insertBefore(btn, obBtn);
    }
  }

  window.mountPreIeltsInlineV66 = function (el, sub, opts) {
    ensureV66State();
    window.__v66InlineContainer = el;
    activeSubTab = sub || 'placement';
    if (opts && opts.level) activeDictLevel = opts.level;
    if (opts && opts.subMode) activeBuilderMode = opts.subMode;
    renderHubBody();
  };

  window.openPreIeltsHubV66 = function (sub, opts) {
    window.__v66InlineContainer = null;
    ensureV66State();
    mountPreHubModal();
    activeSubTab = sub || 'placement';
    if (opts && opts.level) activeDictLevel = opts.level;
    if (opts && opts.subMode) activeBuilderMode = opts.subMode;
    const modal = document.getElementById('preIeltsHubModalV66');
    if (modal) modal.classList.remove('hidden');
    renderHubBody();
  };

  function bootV66() {
    ensureV66State();
    mergeGrammarV66();
    mergeRoadmapV66();
    mountPreHubModal();
    injectDashboardEntryButton();
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootV66);
  } else {
    bootV66();
  }
})();
