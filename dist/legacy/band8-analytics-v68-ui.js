/* IELTS Mastery Studio v68.0 — P1 Band 8.0+ Pro Lab (Multi-turn Part 3 AI Examiner, Shadowing, Active SRS Production, Writing Logic Lab) & P2 Systematic Error Heatmap */
(function initBand8AnalyticsV68() {
  if (window.__BAND8_V68_BOOTED__) return;
  window.__BAND8_V68_BOOTED__ = true;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function ttsSpeak(text, rate) {
    try {
      const clean = String(text || '').replace(/\//g, ' ').replace(/\s+/g, ' ').trim();
      if (typeof window.speakText === 'function') {
        window.speakText(clean, (window.appState && window.appState.preferredAccent) || 'en-GB', rate || 0.92);
        return;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = 'en-GB'; u.rate = rate || 0.92;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  function hasAiKey() {
    try {
      if (typeof getAiConfig === 'function') {
        const cfg = getAiConfig();
        return Boolean(cfg && cfg.apiKey && cfg.apiKey.trim().length > 5);
      }
    } catch (e) {}
    return false;
  }

  function ensureV68State() {
    if (typeof window.appState !== 'object' || !window.appState) window.appState = {};
    if (!Array.isArray(window.appState.v68ShadowDone)) window.appState.v68ShadowDone = [];
    if (!Array.isArray(window.appState.v68LogicDone)) window.appState.v68LogicDone = [];
    if (!Array.isArray(window.appState.v68ActiveSrsDone)) window.appState.v68ActiveSrsDone = [];
    if (!Array.isArray(window.appState.v68Part3Sessions)) window.appState.v68Part3Sessions = [];
  }

  function persist() {
    try {
      if (typeof window.saveState === 'function') window.saveState();
      else if (typeof window.saveStateDebounced === 'function') window.saveStateDebounced();
    } catch (e) {}
  }

  function notify(msg, type) {
    if (typeof window.showToast === 'function') window.showToast(msg, type || 'info');
  }

  // Wire Mock Test 4 option into Mock Test selector if present
  function wireMockTest4Option() {
    const sel = document.getElementById('mockTestSelect');
    if (sel && typeof MOCK_TESTS !== 'undefined' && MOCK_TESTS.mock4 && !sel.querySelector('option[value="mock4"]')) {
      const opt = document.createElement('option');
      opt.value = 'mock4';
      opt.textContent = MOCK_TESTS.mock4.name;
      sel.appendChild(opt);
    }
  }

  // P2: Systematic Error Heatmap Analyzer
  function analyzeErrorHeatmap() {
    ensureV68State();
    const s = window.appState;
    const errs = Array.isArray(s.errorLog) ? s.errorLog : [];
    const buckets = {
      listening: { label: 'Listening • Bẫy tự sửa & Chép âm', count: 0, action: 'dictation', tip: 'Luyện thêm Micro-Dictation Bậc 3 và Full Test 3–4 Authentic để bắt tín hiệu tự sửa.' },
      reading: { label: 'Reading • Suy luận (YNNG/TFNG) & Paraphrase', count: 0, action: 'reading', tip: 'Luyện Micro-Drills TFNG/YNNG và Mock Test 4 Reading (2.124 từ).' },
      writing_gra: { label: 'Writing • Ngữ pháp (GRA) & Văn phong', count: 0, action: 'writing', tip: 'Dùng Vòng lặp Draft 1 → Draft 2 (v67.1) và 12 bài Ngữ pháp Chặng 0/3.' },
      writing_tr: { label: 'Writing • Tư duy Lập luận (TR/CC)', count: 0, action: 'logic', tip: 'Luyện phòng Writing Idea & Logic Lab (nhượng bộ, phản biện, Hedging Band 8.0+).' },
      speaking: { label: 'Speaking • Phản xạ Part 3 & Ngữ điệu', count: 0, action: 'part3', tip: 'Luyện Đối thoại Đa lượt Part 3 và 10 bài Shadowing nhấn trọng âm.' },
      vocab: { label: 'Từ vựng • Collocation & Active Production', count: 0, action: 'srs_prod', tip: 'Luyện Active SRS Production để ép não dùng từ vào câu thật.' }
    };

    errs.forEach(e => {
      const sk = String(e.skill || e.type || '').toLowerCase();
      if (sk.includes('listen')) buckets.listening.count++;
      else if (sk.includes('read')) buckets.reading.count++;
      else if (sk.includes('writ')) {
        const txt = String(e.type || e.explain || '').toLowerCase();
        if (txt.includes('tr') || txt.includes('overview') || txt.includes('cc')) buckets.writing_tr.count++;
        else buckets.writing_gra.count++;
      }
      else if (sk.includes('speak') || sk.includes('ipa')) buckets.speaking.count++;
      else if (sk.includes('vocab') || sk.includes('colloc')) buckets.vocab.count++;
      else buckets.writing_gra.count++;
    });

    // Fold in open uncompleted Writing drafts as signal
    const drafts = s.v67Drafts || {};
    Object.values(drafts).forEach(d => {
      if (d && !d.completedDraft2 && Array.isArray(d.issues)) {
        d.issues.forEach(iss => {
          const c = String(iss.criterion || '').toUpperCase();
          if (c.includes('TR') || c.includes('TA') || c.includes('CC')) buckets.writing_tr.count++;
          else buckets.writing_gra.count++;
        });
      }
    });

    const list = Object.entries(buckets).map(([key, b]) => ({ key, ...b })).sort((a, b) => b.count - a.count);
    const total = list.reduce((sum, x) => sum + x.count, 0);
    return { list, total, top: list[0] };
  }

  // Export engine for automated testing
  window.Band8ProEngineV68 = {
    analyzeErrorHeatmap,
    buildPart3FollowUpPrompt(topicTitle, history) {
      const transcript = history.map((h, i) => `Turn ${i + 1}\nExaminer: ${h.q}\nCandidate: ${h.a}`).join('\n\n');
      const isFinal = history.length >= 3;
      if (isFinal) {
        return `Bạn là giám khảo IELTS Speaking Part 3 chính thức. Dưới đây là 3 lượt đối thoại hỏi vặn (probing) về chủ đề "${topicTitle}". Hãy chấm tổng hợp đủ 4 tiêu chí (FC, LR, GRA, PR — nếu chỉ có văn bản thì ước lượng PR dựa trên độ tự nhiên/nhịp câu và ghi chú rõ) mốc 0.5 từ 4.0–9.0. Trả về DUY NHẤT JSON hợp lệ:\n{"fc": 7.0, "lr": 7.0, "gra": 6.5, "pr": 6.5, "summary": "Nhận xét 2 câu tiếng Việt về khả năng phản biện & đào sâu ý khi bị hỏi vặn", "strength": "Điểm mạnh nổi bật nhất", "fix": "Điểm yếu cần sửa ngay để lên +1.0 Band"}\n\n${transcript}`;
      }
      return `Bạn là giám khảo IELTS Speaking Part 3 chính thức. Chủ đề: "${topicTitle}". Dựa trực tiếp vào câu trả lời gần nhất của thí sinh bên dưới, hãy đặt ĐÚNG 1 câu hỏi vặn/đào sâu tự nhiên bằng tiếng Anh (1–2 câu, lịch sự nhưng thách thức lập luận giống thi thật Band 7.5–8.5) và 1 dòng gợi ý ngắn bằng tiếng Việt về góc nhìn nên mở rộng. Trả về DUY NHẤT JSON hợp lệ:\n{"followup_q": "Câu hỏi vặn tiếng Anh...", "hint_vi": "Gợi ý hướng lập luận 1 câu tiếng Việt"}\n\n${transcript}`;
    },
    evaluateActiveSentence(word, sentence) {
      const s = String(sentence || '').trim();
      const wc = (s.match(/[a-zA-Z'-]+/g) || []).length;
      const root = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
      const stem = root.length > 5 ? root.slice(0, root.length - 2) : root;
      const hasWord = stem && s.toLowerCase().includes(stem);
      const hasTrap = /\b(i very like|have many|more cheaper|more faster|very convenience)\b/i.test(s);
      return {
        ok: hasWord && wc >= 8 && !hasTrap,
        wc, hasWord, hasTrap,
        feedback: !hasWord ? `Câu chưa chứa từ mục tiêu "${word}".`
          : wc < 8 ? `Câu còn ngắn (${wc}/8 từ) — hãy thêm lý do hoặc ngữ cảnh cụ thể.`
          : hasTrap ? 'Phát hiện lỗi dịch Word-by-Word — hãy sửa lại cấu trúc câu.'
          : 'Đạt chuẩn Active Production! Câu đủ ngữ cảnh và đúng từ mục tiêu.'
      };
    }
  };

  // Interactive Hub State
  let activeProTab = 'part3';
  let p3TopicIdx = 0;
  let p3History = [];
  let p3CurrentQ = '';
  let p3HintVi = 'Mở đầu bằng quan điểm trực tiếp, nêu 1 cơ chế nguyên nhân và 1 ví dụ cụ thể.';
  let p3FinalReport = null;
  let p3Busy = false;

  let shIdx = 0;
  let shRecorder = null;
  let logicIdx = 0;
  let srsPoolIdx = 0;

  function getSpeakingPool() {
    if (typeof SPEAKING_TOPICS !== 'undefined' && Array.isArray(SPEAKING_TOPICS) && SPEAKING_TOPICS.length) return SPEAKING_TOPICS;
    return window.SPEAKING_V68_EXTRA || [];
  }

  function initPart3Topic(idx) {
    const pool = getSpeakingPool();
    p3TopicIdx = idx % Math.max(1, pool.length);
    const t = pool[p3TopicIdx];
    p3History = [];
    p3FinalReport = null;
    p3CurrentQ = (t && t.part3 && t.part3[0]) ? (t.part3[0].q || t.part3[0]) : 'How has technology changed the way people work in your country?';
    p3HintVi = 'Lượt 1/3: Trả lời trực tiếp → Giải thích cơ chế → Nêu 1 ví dụ thực tế (40–60 từ).';
  }

  function renderPart3Tab(body) {
    const pool = getSpeakingPool();
    if (!p3CurrentQ && pool.length) initPart3Topic(0);
    const t = pool[p3TopicIdx] || { title: 'Part 3 Topic', part3: [] };
    const aiReady = hasAiKey();

    body.innerHTML = `
      <div class="space-y-4">
        <div class="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm sm:text-base font-extrabold text-indigo-950">🎙️ Giám khảo AI Đối thoại Đa lượt Part 3 (3 lượt hỏi vặn liên hoàn)</h3>
            <p class="text-xs text-indigo-900">${aiReady ? 'Chế độ AI Examiner ĐANG BẬT: AI đọc ý bạn vừa trả lời để đặt câu hỏi vặn sát thực tế phòng thi Band 7.5–8.5+.' : 'Chế độ Mô phỏng Offline (gắn Gemini API Key để AI tự động hỏi vặn theo đúng lập luận của bạn).'}</p>
          </div>
          <select id="v68P3TopicSel" class="px-3 py-1.5 rounded-xl border border-indigo-200 bg-white text-xs font-bold max-w-xs">
            ${pool.map((x, i) => `<option value="${i}" ${i === p3TopicIdx ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}
          </select>
        </div>

        <div class="space-y-2.5" id="v68P3Thread">
          ${p3History.map((h, i) => `
            <div class="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5 text-xs sm:text-sm">
              <p class="font-extrabold text-indigo-900">🎓 Giám khảo (Lượt ${i + 1}): ${esc(h.q)}</p>
              <p class="text-slate-700 bg-slate-50 p-2 rounded-lg"><strong>🗣️ Bạn trả lời:</strong> ${esc(h.a)}</p>
            </div>`).join('')}
        </div>

        ${p3FinalReport ? `
          <div class="rounded-2xl border border-emerald-300 bg-emerald-50/70 p-4 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="text-sm sm:text-base font-extrabold text-emerald-950">🏆 Báo cáo Tổng hợp 3 Lượt Đối thoại Part 3</h4>
              <span class="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold">Band ${p3FinalReport.overall.toFixed(1)}</span>
            </div>
            <div class="grid grid-cols-4 gap-2 text-center text-xs">
              <div class="bg-white rounded-lg p-2 border border-emerald-200">FC<br/><strong>${p3FinalReport.fc.toFixed(1)}</strong></div>
              <div class="bg-white rounded-lg p-2 border border-emerald-200">LR<br/><strong>${p3FinalReport.lr.toFixed(1)}</strong></div>
              <div class="bg-white rounded-lg p-2 border border-emerald-200">GRA<br/><strong>${p3FinalReport.gra.toFixed(1)}</strong></div>
              <div class="bg-white rounded-lg p-2 border border-emerald-200">PR<br/><strong>${p3FinalReport.pr.toFixed(1)}</strong></div>
            </div>
            <p class="text-xs sm:text-sm text-slate-800">${esc(p3FinalReport.summary)}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 rounded-xl bg-white border border-emerald-200"><strong>✓ Điểm mạnh:</strong> ${esc(p3FinalReport.strength)}</div>
              <div class="p-2.5 rounded-xl bg-white border border-rose-200"><strong>🎯 Cần sửa ngay:</strong> ${esc(p3FinalReport.fix)}</div>
            </div>
            <button type="button" id="v68P3RestartBtn" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">↺ Luyện phiên đối thoại mới</button>
          </div>` : `
          <div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-extrabold text-indigo-700 uppercase">Lượt ${p3History.length + 1} / 3 • Câu hỏi Giám khảo</span>
              <button type="button" id="v68P3SpeakQBtn" class="px-3 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold">🔊 Nghe giám khảo hỏi</button>
            </div>
            <p class="text-sm sm:text-base font-extrabold text-slate-900">“${esc(p3CurrentQ)}”</p>
            <p class="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-2"><strong>💡 Gợi ý hướng triển khai:</strong> ${esc(p3HintVi)}</p>
            <textarea id="v68P3AnsBox" rows="3" placeholder="Nói to rồi gõ lại (hoặc dán transcript) câu trả lời Part 3 của bạn (3–4 câu)..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" id="v68P3SendBtn" ${p3Busy ? 'disabled' : ''} class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold">${p3Busy ? '⏳ Giám khảo đang phản hồi...' : (p3History.length >= 2 ? '✅ Gửi lượt cuối &amp; Chấm tổng hợp 4 tiêu chí' : '💬 Gửi câu trả lời &amp; Nhận câu hỏi vặn tiếp →')}</button>
            </div>
          </div>`}
      </div>`;

    body.querySelector('#v68P3TopicSel')?.addEventListener('change', e => {
      initPart3Topic(Number(e.target.value));
      renderPart3Tab(body);
    });
    body.querySelector('#v68P3SpeakQBtn')?.addEventListener('click', () => ttsSpeak(p3CurrentQ, 0.94));
    body.querySelector('#v68P3RestartBtn')?.addEventListener('click', () => {
      initPart3Topic(p3TopicIdx);
      renderPart3Tab(body);
    });
    body.querySelector('#v68P3SendBtn')?.addEventListener('click', async () => {
      const ans = (body.querySelector('#v68P3AnsBox')?.value || '').trim();
      if (ans.split(/\s+/).filter(Boolean).length < 10) {
        notify('Hãy trả lời ít nhất 10 từ (2–3 câu) để giám khảo có ý hỏi vặn!', 'warn');
        return;
      }
      p3History.push({ q: p3CurrentQ, a: ans });
      if (hasAiKey() && typeof callConfiguredAIJson === 'function') {
        p3Busy = true;
        renderPart3Tab(body);
        try {
          const { parsed } = await callConfiguredAIJson(window.Band8ProEngineV68.buildPart3FollowUpPrompt(t.title, p3History));
          if (p3History.length >= 3) {
            const fc = Number(parsed.fc) || 6.5, lr = Number(parsed.lr) || 6.5, gra = Number(parsed.gra) || 6.5, pr = Number(parsed.pr) || 6.5;
            const overall = Math.round(((fc + lr + gra + pr) / 4) * 2) / 2;
            p3FinalReport = { fc, lr, gra, pr, overall, summary: parsed.summary || '', strength: parsed.strength || '', fix: parsed.fix || '' };
            window.appState.v68Part3Sessions.unshift({ topic: t.title, overall, date: new Date().toISOString().slice(0, 10) });
            persist();
          } else {
            p3CurrentQ = parsed.followup_q || 'Could you give a concrete example to support that point?';
            p3HintVi = parsed.hint_vi || 'Đưa ví dụ thực tế và xét thêm góc nhìn đối lập (However / On the other hand).';
          }
        } catch (err) {
          notify('AI tạm gián đoạn — chuyển sang câu hỏi dự phòng của chủ đề.', 'warn');
          fallbackNextTurn(t);
        } finally {
          p3Busy = false;
          renderPart3Tab(body);
        }
      } else {
        fallbackNextTurn(t);
        renderPart3Tab(body);
      }
    });
  }

  function fallbackNextTurn(t) {
    if (p3History.length >= 3) {
      const avgW = Math.round(p3History.reduce((s, h) => s + h.a.split(/\s+/).length, 0) / 3);
      const base = avgW >= 40 ? 7.0 : avgW >= 25 ? 6.5 : 5.5;
      p3FinalReport = {
        fc: base, lr: base, gra: Math.max(5.5, base - 0.5), pr: base, overall: base,
        summary: `Bạn đã hoàn thành trọn vẹn 3 lượt trả lời Part 3 (trung bình ${avgW} từ/lượt). Gắn Gemini API Key để nhận câu hỏi vặn động và chấm sâu 4 tiêu chí lên 8.5+.`,
        strength: 'Duy trì được mạch phản hồi đủ 3 lượt liên tiếp không bỏ cuộc.',
        fix: 'Thêm câu nhượng bộ (Admittedly / While...) trước khi phản biện để tăng tính học thuật Band 7.5+.'
      };
      window.appState.v68Part3Sessions.unshift({ topic: t.title, overall: base, date: new Date().toISOString().slice(0, 10) });
      persist();
    } else {
      const nextQ = (t.part3 && t.part3[p3History.length]) ? (t.part3[p3History.length].q || t.part3[p3History.length]) : 'What might be the main drawback of that approach in the long run?';
      p3CurrentQ = nextQ;
      p3HintVi = `Lượt ${p3History.length + 1}/3: Đào sâu góc nhìn đối lập hoặc hệ quả dài hạn (40–60 từ).`;
    }
  }

  function renderShadowingTab(body) {
    const list = window.SHADOWING_SCRIPTS_V68 || [];
    const item = list[shIdx % list.length];
    const doneSet = new Set(window.appState.v68ShadowDone);
    const styledText = esc(item.text)
      .replace(/\//g, '<span class="text-indigo-500 font-extrabold mx-1">/</span>')
      .replace(/\b([A-Z]{2,}[a-z]*)\b/g, '<strong class="text-emerald-800 bg-emerald-100 px-1 rounded">$1</strong>');

    body.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-indigo-800">🎵 Phòng Shadowing Nhịp &amp; Trọng âm Band 7.5–8.5 • Bài ${shIdx + 1}/${list.length} (${esc(item.topic)})</span>
          <span class="text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">Đã luyện: ${doneSet.size}/${list.length}</span>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold">Mục tiêu Band ${esc(item.band)}</span>
            <div class="flex gap-1.5">
              <button type="button" id="v68ShPrev" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold">← Trước</button>
              <button type="button" id="v68ShNext" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold">Tiếp →</button>
            </div>
          </div>
          <p class="text-base sm:text-lg leading-loose text-slate-900 font-medium">${styledText}</p>
          <p class="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl p-3"><strong>🎯 Kỹ thuật nhấn nhịp:</strong> ${esc(item.focus)}</p>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="v68ShPlayNorm" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">🔊 Nghe chuẩn (1.0x)</button>
            <button type="button" id="v68ShPlaySlow" class="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold">🐢 Nghe tách nhịp (0.82x)</button>
            <button type="button" id="v68ShRecBtn" class="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-extrabold">🎙️ Ghi âm nói đuổi theo</button>
            <button type="button" id="v68ShDoneBtn" class="px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 text-xs font-extrabold">${doneSet.has(item.id) ? '✅ Đã luyện xong' : 'Đánh dấu hoàn thành'}</button>
          </div>
          <audio id="v68ShAudio" controls class="hidden w-full h-9"></audio>
        </div>
      </div>`;

    body.querySelector('#v68ShPrev')?.addEventListener('click', () => { shIdx = (shIdx - 1 + list.length) % list.length; renderShadowingTab(body); });
    body.querySelector('#v68ShNext')?.addEventListener('click', () => { shIdx = (shIdx + 1) % list.length; renderShadowingTab(body); });
    body.querySelector('#v68ShPlayNorm')?.addEventListener('click', () => ttsSpeak(item.text, 0.96));
    body.querySelector('#v68ShPlaySlow')?.addEventListener('click', () => ttsSpeak(item.text, 0.80));
    body.querySelector('#v68ShDoneBtn')?.addEventListener('click', () => {
      if (!window.appState.v68ShadowDone.includes(item.id)) { window.appState.v68ShadowDone.push(item.id); persist(); }
      renderShadowingTab(body);
    });
    body.querySelector('#v68ShRecBtn')?.addEventListener('click', async e => {
      const btn = e.currentTarget;
      const aud = body.querySelector('#v68ShAudio');
      if (shRecorder && shRecorder.state === 'recording') { shRecorder.stop(); btn.textContent = '🎙️ Ghi âm lại'; return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        shRecorder = new MediaRecorder(stream);
        shRecorder.ondataavailable = ev => { if (ev.data.size) chunks.push(ev.data); };
        shRecorder.onstop = () => {
          stream.getTracks().forEach(tr => tr.stop());
          if (aud) { aud.src = URL.createObjectURL(new Blob(chunks)); aud.classList.remove('hidden'); }
        };
        shRecorder.start();
        btn.textContent = '⏹️ Dừng ghi âm';
      } catch (err) { notify('Không mở được micro trong môi trường hiện tại.', 'warn'); }
    });
  }

  function renderActiveSrsTab(body) {
    const pool = (window.B1_B2_AWL_BRIDGE_V65 && window.B1_B2_AWL_BRIDGE_V65.length)
      ? window.B1_B2_AWL_BRIDGE_V65.slice(0, 60)
      : [{ word: 'mitigate', pos: 'v', vi: 'giảm thiểu (rủi ro/tác động xấu)', cefr: 'C1' }, { word: 'viable', pos: 'adj', vi: 'khả thi', cefr: 'C1' }];
    const item = pool[srsPoolIdx % pool.length];
    const doneSet = new Set(window.appState.v68ActiveSrsDone);

    body.innerHTML = `
      <div class="space-y-4">
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm sm:text-base font-extrabold text-emerald-950">🧠 Active SRS Production Gate — Ép dùng từ vựng vào câu thật</h3>
            <p class="text-xs text-emerald-900">Lật thẻ chỉ tạo trí nhớ nhận diện (Passive). Hãy tự viết 1 câu hoàn chỉnh (≥8 từ) chứa từ mục tiêu bên dưới để chuyển hóa sang trí nhớ sử dụng (Active).</p>
          </div>
          <span class="px-3 py-1 rounded-full bg-white border border-emerald-300 text-xs font-extrabold text-emerald-800">Đã sản xuất: ${doneSet.size} từ</span>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">${esc(item.cefr || 'AWL')} • ${esc(item.pos || '')}</span>
              <h4 class="text-xl font-extrabold text-slate-900 mt-1">${esc(item.word)} <span class="text-sm font-medium text-slate-500">— ${esc(item.vi || '')}</span></h4>
            </div>
            <button type="button" id="v68SrsNextBtn" class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50">Đổi từ khác →</button>
          </div>
          <textarea id="v68SrsInput" rows="2" placeholder="Đặt 1 câu tiếng Anh học thuật hoàn chỉnh (≥8 từ) sử dụng từ '${esc(item.word)}'..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="v68SrsCheckBtn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">✅ Kiểm tra Active Production</button>
          </div>
          <div id="v68SrsFb" class="hidden rounded-xl p-3 text-xs sm:text-sm"></div>
        </div>
      </div>`;

    body.querySelector('#v68SrsNextBtn')?.addEventListener('click', () => { srsPoolIdx = (srsPoolIdx + 1) % pool.length; renderActiveSrsTab(body); });
    body.querySelector('#v68SrsCheckBtn')?.addEventListener('click', () => {
      const sent = body.querySelector('#v68SrsInput')?.value || '';
      const res = window.Band8ProEngineV68.evaluateActiveSentence(item.word, sent);
      const fb = body.querySelector('#v68SrsFb');
      if (res.ok && !window.appState.v68ActiveSrsDone.includes(item.word)) {
        window.appState.v68ActiveSrsDone.push(item.word);
        persist();
      }
      if (fb) {
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-900', 'bg-rose-50', 'text-rose-900');
        fb.classList.add(res.ok ? 'bg-emerald-50' : 'bg-rose-50', res.ok ? 'text-emerald-900' : 'text-rose-900');
        fb.innerHTML = `<strong>${res.ok ? '✓ Đạt!' : '✗ Chưa đạt:'}</strong> ${esc(res.feedback)}`;
      }
    });
  }

  function renderLogicLabTab(body) {
    const list = window.WRITING_LOGIC_LAB_V68 || [];
    const item = list[logicIdx % list.length];
    const doneSet = new Set(window.appState.v68LogicDone);

    body.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-indigo-800">💡 Writing Idea &amp; Logic Lab (Band 8.0+ • Phá khung PEEL cứng nhắc) • Đề ${logicIdx + 1}/${list.length}</span>
          <div class="flex gap-1.5">
            <button type="button" id="v68LogPrev" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold">← Trước</button>
            <button type="button" id="v68LogNext" class="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold">Tiếp →</button>
          </div>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5">
          <h4 class="text-sm sm:text-base font-extrabold text-slate-900">${esc(item.topic)}: “${esc(item.prompt)}”</h4>
          <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs space-y-1">
            <p class="font-extrabold text-rose-800">❌ Đoạn lập luận hời hợt điển hình Band 6.0:</p>
            <p class="italic text-slate-700">“${esc(item.weakBand6)}”</p>
            <p class="text-rose-900"><strong>Lỗi tư duy:</strong> ${esc(item.flaw)}</p>
          </div>
          <textarea id="v68LogWrite" rows="3" placeholder="Thử tự viết lại đoạn trên theo tư duy Band 8.0+ (có nhượng bộ Although/While, điều kiện phạm vi hoặc cơ chế cụ thể)..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="v68LogRevealBtn" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">👁 Mở Chiến lược &amp; Đoạn mẫu Band 8.0+</button>
          </div>
          <div id="v68LogModel" class="hidden rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2 text-xs sm:text-sm">
            <p class="text-emerald-950"><strong>🧠 Chiến lược lập luận Band 8.0+:</strong> ${esc(item.band8Move)}</p>
            <p class="text-slate-900 leading-relaxed bg-white p-3 rounded-lg border border-emerald-200">${esc(item.band8Paragraph)}</p>
          </div>
        </div>
      </div>`;

    body.querySelector('#v68LogPrev')?.addEventListener('click', () => { logicIdx = (logicIdx - 1 + list.length) % list.length; renderLogicLabTab(body); });
    body.querySelector('#v68LogNext')?.addEventListener('click', () => { logicIdx = (logicIdx + 1) % list.length; renderLogicLabTab(body); });
    body.querySelector('#v68LogRevealBtn')?.addEventListener('click', () => {
      body.querySelector('#v68LogModel')?.classList.toggle('hidden');
      if (!window.appState.v68LogicDone.includes(item.id)) { window.appState.v68LogicDone.push(item.id); persist(); }
    });
  }

  function renderHeatmapTab(body) {
    const hm = analyzeErrorHeatmap();
    const maxC = Math.max(1, hm.top ? hm.top.count : 1);

    body.innerHTML = `
      <div class="space-y-4">
        <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-extrabold text-slate-900">📊 Bản đồ Nhiệt Lỗi Hệ thống (P2 Analytics)</h3>
              <p class="text-xs text-slate-600">Tổng hợp tự động từ Sổ lỗi SM-2 và Vòng sửa bài Writing để chỉ rõ lỗ hổng đang kìm Band lớn nhất của bạn.</p>
            </div>
            <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold">Tổng tín hiệu lỗi: ${hm.total}</span>
          </div>

          <div class="space-y-2.5 pt-1">
            ${hm.list.map(b => {
              const pct = hm.total ? Math.round((b.count / hm.total) * 100) : 0;
              const barW = hm.total ? Math.max(4, Math.round((b.count / maxC) * 100)) : 0;
              return `
                <div class="space-y-1">
                  <div class="flex items-center justify-between text-xs">
                    <span class="font-bold text-slate-800">${esc(b.label)}</span>
                    <span class="font-mono font-extrabold ${pct >= 30 ? 'text-rose-700' : 'text-slate-600'}">${b.count} lỗi (${pct}%)</span>
                  </div>
                  <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div class="h-full ${pct >= 30 ? 'bg-rose-500' : 'bg-indigo-500'}" style="width:${barW}%"></div>
                  </div>
                </div>`;
            }).join('')}
          </div>

          <div class="rounded-xl border border-amber-200 bg-amber-50 p-3.5 flex flex-wrap items-center justify-between gap-3 mt-2">
            <div class="text-xs sm:text-sm text-amber-950">
              <strong>🎯 Đơn thuốc ưu tiên hôm nay:</strong> ${hm.total > 0 ? esc(hm.top.tip) : 'Bạn chưa có lỗi tồn đọng! Hãy làm Mock Test 4 (Reading/Listening chuẩn thi thật) hoặc Đối thoại Part 3 để hệ thống đo chính xác lỗ hổng Band 7.5–8.5.'}
            </div>
            <button type="button" id="v68PrescribeBtn" class="shrink-0 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold">Vá lỗ hổng ngay →</button>
          </div>
        </div>
      </div>`;

    body.querySelector('#v68PrescribeBtn')?.addEventListener('click', () => {
      const act = hm.total > 0 ? hm.top.action : 'part3';
      if (act === 'dictation' && typeof window.openPreIeltsHubV66 === 'function') { closeProModal(); window.openPreIeltsHubV66('dictation', { level: 3 }); }
      else if (act === 'logic' || act === 'part3' || act === 'srs_prod') { activeProTab = act; renderProBody(); }
      else if (typeof switchTab === 'function') { closeProModal(); switchTab(act === 'reading' ? 'reading' : 'writing'); }
    });
  }

  function renderProBody() {
    const body = document.getElementById('v68ProModalBody');
    if (!body) return;
    document.querySelectorAll('.v68-pro-tab').forEach(btn => {
      const on = btn.dataset.pro === activeProTab;
      btn.className = `v68-pro-tab px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${on ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-200/70'}`;
    });
    if (activeProTab === 'part3') renderPart3Tab(body);
    else if (activeProTab === 'shadow') renderShadowingTab(body);
    else if (activeProTab === 'srs_prod') renderActiveSrsTab(body);
    else if (activeProTab === 'logic') renderLogicLabTab(body);
    else if (activeProTab === 'heatmap') renderHeatmapTab(body);
  }

  function closeProModal() {
    document.getElementById('v68ProLabModal')?.classList.add('hidden');
  }

  function mountProModal() {
    if (document.getElementById('v68ProLabModal')) return;
    const modal = document.createElement('div');
    modal.id = 'v68ProLabModal';
    modal.className = 'hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4';
    modal.innerHTML = `
      <div class="bg-slate-50 rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
        <div class="bg-white border-b border-slate-200 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900">🚀 Band 8.0+ Pro Lab &amp; Phân tích Lỗi Hệ thống • v68.0</h2>
            <p class="text-[11px] sm:text-xs text-slate-500">AI Examiner Part 3 Đa lượt • Shadowing 7.5–8.5 • Active SRS Production • Writing Logic Lab • Bản đồ nhiệt lỗi P2</p>
          </div>
          <button type="button" id="closeV68ProBtn" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold">✕ Đóng</button>
        </div>
        <div class="bg-slate-100 border-b border-slate-200 px-3 sm:px-5 py-2 flex flex-wrap gap-1.5">
          <button type="button" data-pro="part3" class="v68-pro-tab">🎙️ Part 3 Đa lượt AI</button>
          <button type="button" data-pro="shadow" class="v68-pro-tab">🎵 Shadowing (10)</button>
          <button type="button" data-pro="srs_prod" class="v68-pro-tab">🧠 Active SRS</button>
          <button type="button" data-pro="logic" class="v68-pro-tab">💡 Writing Logic 8.0+ (10)</button>
          <button type="button" data-pro="heatmap" class="v68-pro-tab">📊 Bản đồ Nhiệt Lỗi (P2)</button>
        </div>
        <div id="v68ProModalBody" class="flex-1 overflow-y-auto p-4 sm:p-5"></div>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector('#closeV68ProBtn')?.addEventListener('click', closeProModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeProModal(); });
    modal.querySelectorAll('.v68-pro-tab').forEach(btn => btn.addEventListener('click', () => {
      activeProTab = btn.dataset.pro;
      renderProBody();
    }));
  }

  function injectDashboardProButton() {
    const obBtn = document.getElementById('openOnboardingV64Btn');
    if (obBtn && !document.getElementById('openBand8ProV68Btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'openBand8ProV68Btn';
      btn.className = 'px-3 py-1.5 rounded-xl border border-indigo-300 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm transition-colors';
      btn.textContent = '🚀 Band 8.0+ Pro & Phân tích lỗi';
      btn.addEventListener('click', () => window.openBand8ProV68('part3'));
      obBtn.parentElement.insertBefore(btn, obBtn);
    }
  }

  window.openBand8ProV68 = function (tab) {
    ensureV68State();
    mountProModal();
    activeProTab = tab || 'part3';
    document.getElementById('v68ProLabModal')?.classList.remove('hidden');
    renderProBody();
  };

  function bootV68() {
    ensureV68State();
    wireMockTest4Option();
    mountProModal();
    injectDashboardProButton();
  }

  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', bootV68);
  else bootV68();
})();
