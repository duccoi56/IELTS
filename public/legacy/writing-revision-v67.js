/* IELTS Mastery Studio v67.1 — Hybrid AI + Offline Mandatory Writing Revision Loop (Draft 1 -> Draft 2) */
(function initWritingRevisionV67() {
  if (window.__WRITING_REV_V67_BOOTED__) return;
  window.__WRITING_REV_V67_BOOTED__ = true;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getAppState() {
    if (typeof appState !== 'undefined' && appState && typeof appState === 'object') return appState;
    if (!window.appState || typeof window.appState !== 'object') window.appState = {};
    return window.appState;
  }

  function ensureRevState() {
    const s = getAppState();
    if (!s.v67Drafts || typeof s.v67Drafts !== 'object') s.v67Drafts = {};
    if (!Array.isArray(s.v67RevisionHistory)) s.v67RevisionHistory = [];
    return s;
  }

  function persist() {
    try {
      if (typeof saveState === 'function') saveState();
      else if (typeof saveStateDebounced === 'function') saveStateDebounced();
    } catch (e) {}
  }

  function notify(msg, type) {
    if (typeof showToast === 'function') showToast(msg, type || 'info');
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

  function getActivePromptMeta() {
    try {
      const id = (typeof activeWritingId !== 'undefined' && activeWritingId) ? activeWritingId : 'default';
      const list = (typeof getActiveWritingList === 'function') ? getActiveWritingList() : [];
      return list.find(p => p.id === id) || list[0] || { id, task: 2, minWords: 250, type: 'Writing', prompt: '' };
    } catch (e) {
      return { id: 'default', task: 2, minWords: 250, type: 'Writing', prompt: '' };
    }
  }

  function roundHalf(n) {
    const v = Number(n);
    if (isNaN(v)) return 6.0;
    return Math.max(0, Math.min(9.0, Math.round(v * 2) / 2));
  }

  function calcOverall4(a, b, c, d) {
    if (typeof calcComponentBand === 'function') return calcComponentBand(a, b, c, d);
    return roundHalf((a + b + c + d) / 4);
  }

  function estimateBandOffline(raw, minW, isTask1) {
    if (typeof quickScoreEssayBand === 'function') {
      try { return Math.min(6.5, quickScoreEssayBand(raw, minW, isTask1)); } catch (e) {}
    }
    const words = (raw.match(/[a-zA-Z'-]+/g) || []);
    if (words.length < 30) return 3.0;
    const lower = raw.toLowerCase();
    let b = 4.5;
    if (words.length >= minW) b += 0.5;
    if (/\b(however|although|whereas|furthermore|consequently|moreover)\b/i.test(lower)) b += 0.5;
    if (/\b(which|whose|whereby|not only)\b/i.test(lower)) b += 0.5;
    if (!/\b(don't|can't|won't|isn't|aren't|i very like|have many)\b/i.test(lower)) b += 0.5;
    return Math.min(6.5, roundHalf(b));
  }

  // Offline diagnostic scanner (fallback when no AI key is configured)
  function scanWritingIssuesOffline(raw, item) {
    const issues = [];
    const text = String(raw || '').trim();
    const lower = text.toLowerCase();
    const words = text.match(/[a-zA-Z'-]+/g) || [];
    const wc = words.length;
    const minW = item.minWords || (item.task === 1 ? 150 : 250);

    const contractions = text.match(/\b(don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't|weren't|it's|that's|i'm|they're|we're)\b/gi) || [];
    if (contractions.length) {
      const uniq = [...new Set(contractions.map(c => c.toLowerCase()))].slice(0, 3);
      issues.push({
        id: 'iss-contraction', criterion: 'LR',
        original: uniq.join(', '),
        fix: 'Viết đầy đủ dạng học thuật (do not, cannot, will not, it is...)',
        reason: 'Văn phong IELTS Academic không dùng dạng viết tắt thân mật.',
        matchMode: 'regex_absent', pattern: "\\b(don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't|weren't|it's|that's|i'm|they're|we're)\\b"
      });
    }

    const vnTraps = text.match(/\b(i very like|have many|more cheaper|more faster|more better|very convenience|must to|should to|can to)\b/gi) || [];
    if (vnTraps.length) {
      issues.push({
        id: 'iss-vntrap', criterion: 'GRA',
        original: vnTraps[0],
        fix: 'Đổi sang cấu trúc tiếng Anh chuẩn (there are, really enjoy, cheaper, very convenient, must + V...)',
        reason: 'Lỗi dịch từng chữ (Word-by-Word) từ tiếng Việt làm tụt mạnh điểm GRA.',
        matchMode: 'regex_absent', pattern: "\\b(i very like|have many|more cheaper|more faster|more better|very convenience|must to|should to|can to)\\b"
      });
    }

    if (item.task === 1 && !/\b(overall|in general|broadly speaking|as an overall trend)\b/i.test(lower)) {
      issues.push({
        id: 'iss-overview', criterion: 'TA',
        original: '(Thiếu đoạn Overview)',
        fix: 'Thêm 1 đoạn Overview bắt đầu bằng "Overall, ..." nêu 2 xu hướng lớn nhất, không liệt kê số liệu chi tiết.',
        reason: 'Thiếu Overview sẽ khóa trần Task Achievement ở Band 5.0.',
        matchMode: 'regex_present', pattern: "\\b(overall|in general|broadly speaking|as an overall trend)\\b"
      });
    }

    if (wc < minW) {
      issues.push({
        id: 'iss-wc', criterion: item.task === 1 ? 'TA' : 'TR',
        original: `Độ dài mới đạt ${wc}/${minW} từ`,
        fix: `Phát triển thêm giải thích hoặc ví dụ cụ thể để đạt tối thiểu ${minW} từ.`,
        reason: 'Thiếu độ dài chuẩn thường kéo theo lập luận mỏng, chưa trả lời trọn vẹn yêu cầu đề.',
        matchMode: 'min_words', minW
      });
    }

    if (!/\b(although|whereas|while|despite|even though|provided that)\b/i.test(lower)) {
      issues.push({
        id: 'iss-complex', criterion: 'GRA',
        original: '(Chưa có mệnh đề nhượng bộ / tương phản)',
        fix: 'Gộp 2 câu đơn có ý đối lập bằng Although / Whereas / While / Despite.',
        reason: 'Cấu trúc phức tự nhiên là điều kiện cần để vượt ngưỡng Band 6.5 GRA.',
        matchMode: 'regex_present', pattern: "\\b(although|whereas|while|despite|even though|provided that)\\b"
      });
    }

    if (!/\b(which|whose|whereby|who)\b/i.test(lower)) {
      issues.push({
        id: 'iss-rel', criterion: 'GRA',
        original: '(Chưa có mệnh đề quan hệ)',
        fix: 'Mở rộng ít nhất 1 danh từ bằng mệnh đề quan hệ (which / who / whose / whereby).',
        reason: 'Giúp tăng độ mạch lạc (CC) và đa dạng cấu trúc câu (GRA).',
        matchMode: 'regex_present', pattern: "\\b(which|whose|whereby|who)\\b"
      });
    }

    const paras = text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
    if (paras < 3) {
      issues.push({
        id: 'iss-para', criterion: 'CC',
        original: `Mới chia ${paras} đoạn văn`,
        fix: 'Tách rõ tối thiểu 3–4 đoạn: Mở bài • Thân bài 1 (hoặc Overview) • Thân bài 2 • Kết bài.',
        reason: 'Chia đoạn rõ ý là nền tảng bắt buộc của tiêu chí Coherence & Cohesion.',
        matchMode: 'min_paras', minParas: 3
      });
    }

    const casual = text.match(/\b(a lot of|very good|very bad|things|stuff|kids|big problem)\b/gi) || [];
    if (casual.length) {
      issues.push({
        id: 'iss-lex', criterion: 'LR',
        original: casual.slice(0, 2).join(', '),
        fix: 'Thay bằng cụm học thuật chính xác (numerous, beneficial, detrimental, children, pressing issue).',
        reason: 'Nâng sắc thái từ vựng (Academic Register) để vượt trần Band 6.0 LR.',
        matchMode: 'regex_absent', pattern: "\\b(a lot of|very good|very bad|things|stuff|kids|big problem)\\b"
      });
    }

    if (issues.length < 3) {
      issues.push({
        id: 'iss-polish', criterion: 'LR/GRA',
        original: '(Nâng cấp diễn đạt & độ chính xác)',
        fix: 'Viết lại ít nhất 2 câu chưa tự nhiên bằng Collocation học thuật và rà soát mạo từ + hòa hợp chủ–vị.',
        reason: 'Hậu kiểm chủ động giúp triệt tiêu lỗi nhỏ và nâng mạch văn lên 7.5+.',
        matchMode: 'substantive_edit', baseLen: text.length
      });
    }
    return issues.slice(0, 5);
  }

  // Evaluate whether a stored issue (from AI or Offline) has been addressed in Draft 2
  function isIssueAddressed(issue, d1Text, d2Text) {
    const d2 = String(d2Text || '');
    if (issue.matchMode === 'ai_phrase') {
      const orig = String(issue.original || '').trim();
      if (!orig || orig.startsWith('(')) return d2.trim() !== String(d1Text || '').trim();
      return !d2.toLowerCase().includes(orig.toLowerCase());
    }
    if (issue.matchMode === 'regex_absent') {
      return !(new RegExp(issue.pattern, 'i')).test(d2);
    }
    if (issue.matchMode === 'regex_present') {
      return (new RegExp(issue.pattern, 'i')).test(d2);
    }
    if (issue.matchMode === 'min_words') {
      return (d2.match(/[a-zA-Z'-]+/g) || []).length >= (issue.minW || 150);
    }
    if (issue.matchMode === 'min_paras') {
      return d2.split(/\n\s*\n/).filter(p => p.trim().length > 0).length >= (issue.minParas || 3);
    }
    return d2.trim() !== String(d1Text || '').trim() && Math.abs(d2.length - (issue.baseLen || 0)) >= 25;
  }

  // Word-level LCS Diff between Draft 1 and Draft 2
  function computeWordDiff(d1Text, d2Text) {
    const a = String(d1Text || '').trim().split(/\s+/).filter(Boolean);
    const b = String(d2Text || '').trim().split(/\s+/).filter(Boolean);
    const n = Math.min(a.length, 420), m = Math.min(b.length, 420);
    const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
        else dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }
    let i = 0, j = 0, added = 0, removed = 0, kept = 0;
    const parts = [];
    while (i < n && j < m) {
      if (a[i] === b[j]) {
        parts.push(`<span>${esc(a[i])}</span>`);
        kept++; i++; j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        parts.push(`<del class="bg-rose-100 text-rose-800 px-1 rounded line-through">${esc(a[i])}</del>`);
        removed++; i++;
      } else {
        parts.push(`<ins class="bg-emerald-100 text-emerald-900 px-1 rounded no-underline font-bold">${esc(b[j])}</ins>`);
        added++; j++;
      }
    }
    while (i < n) { parts.push(`<del class="bg-rose-100 text-rose-800 px-1 rounded line-through">${esc(a[i++])}</del>`); removed++; }
    while (j < m) { parts.push(`<ins class="bg-emerald-100 text-emerald-900 px-1 rounded no-underline font-bold">${esc(b[j++])}</ins>`); added++; }

    const changePct = (a.length + b.length) ? Math.round(((added + removed) / (a.length + b.length)) * 100) : 0;
    return { html: parts.join(' '), added, removed, kept, changePct };
  }

  // Build AI prompt for Draft 1 diagnostic locking
  function buildDraft1AiPrompt(item, raw) {
    return `Bạn là giám khảo IELTS Writing chính thức chấm khắt khe. Hãy chấm Draft 1 của bài IELTS Writing Task ${item.task} sau theo 4 tiêu chí (mốc 0.5 từ 4.0 đến 9.0) và chỉ ra ĐÚNG 4 lỗi hoặc điểm yếu kìm Band quan trọng nhất (ưu tiên lỗi thực chất về ${item.task === 1 ? 'TA' : 'TR'}, CC, LR, GRA — không chỉ bắt lỗi chính tả nhỏ).
Trả về DUY NHẤT JSON hợp lệ:
{"ta_tr": 6.0, "cc": 6.0, "lr": 5.5, "gra": 5.5, "summary": "Nhận xét 1-2 câu tiếng Việt về điểm nghẽn lớn nhất của Draft 1", "errors": [{"criterion": "GRA", "original": "trích nguyên văn cụm/câu yếu trong bài", "reason": "giải thích ngắn vì sao bị trừ điểm (KHÔNG viết sẵn câu sửa ở đây)", "fix": "gợi ý cách sửa chuẩn +1.0 Band"}]}

Đề bài: ${item.prompt || item.type}${item.task === 1 && typeof window.serializeTask1VisualDataForAI === 'function' ? '\n\nDỮ LIỆU BIỂU ĐỒ GỐC ĐỂ ĐỐI CHIẾU SỐ LIỆU (bắt lỗi sai số liệu/xu hướng/Overview trong Task Achievement):\n' + window.serializeTask1VisualDataForAI(item) : ''}

Draft 1:
${raw}`;
  }

  // Build AI prompt for Draft 1 vs Draft 2 Comparative Verification
  function buildDraft2ComparePrompt(item, draftRec, d2Text) {
    const errList = (draftRec.issues || []).map((e, i) => `${i + 1}. [${e.criterion}] "${e.original}" (Vấn đề: ${e.reason})`).join('\n');
    return `Bạn là giám khảo IELTS Writing chính thức. Thí sinh vừa tự sửa bài từ Draft 1 sang Draft 2 cho đề IELTS Writing Task ${item.task}.
Hãy ĐỐI CHIẾU Draft 1 và Draft 2 thật khách quan:
1) Kiểm chứng từng lỗi trong danh sách Draft 1 xem thí sinh đã sửa đạt yêu cầu chưa ("fixed" = Đã sửa tốt, "partial" = Sửa chưa tới/còn gượng, "missed" = Chưa sửa hoặc chỉ đổi hình thức đối phó).
2) Chấm lại 4 tiêu chí cho Draft 2 (mốc 0.5 từ 4.0 đến 9.0). Không cộng điểm ảo nếu Draft 2 không thực sự tốt hơn.
3) Chỉ ra tối đa 2 lỗi mới phát sinh trong Draft 2 (nếu có).

Trả về DUY NHẤT JSON hợp lệ:
{"ta_tr": 6.5, "cc": 6.5, "lr": 6.5, "gra": 6.0, "verdict": "Nhận xét 2 câu tiếng Việt về mức độ tiến bộ thực chất giữa Draft 1 và Draft 2", "issue_checks": [{"index": 1, "status": "fixed", "note": "nhận xét ngắn 1 câu"}], "new_regressions": ["lỗi mới phát sinh nếu có (để mảng rỗng nếu không có)"]}

Đề bài: ${item.prompt || item.type}${item.task === 1 && typeof window.serializeTask1VisualDataForAI === 'function' ? '\n\nDỮ LIỆU BIỂU ĐỒ GỐC ĐỂ ĐỐI CHIẾU SỐ LIỆU (kiểm tra Draft 2 đã sửa đúng số liệu/xu hướng chưa):\n' + window.serializeTask1VisualDataForAI(item) : ''}

Danh sách lỗi Draft 1:
${errList}

Draft 1 (Band ${draftRec.draft1Band.toFixed(1)}):
${draftRec.draft1Text}

Draft 2:
${d2Text}`;
  }

  // Export engine for automated testing
  window.WritingRevisionEngineV67 = {
    scanWritingIssuesOffline,
    isIssueAddressed,
    computeWordDiff,
    estimateBandOffline,
    buildDraft1AiPrompt,
    buildDraft2ComparePrompt,
    calcOverall4
  };

  let busyMessage = '';
  let revealedHints = {};

  function renderRevisionPanel() {
    const panel = document.getElementById('v67RevisionLoopBox');
    const ta = document.getElementById('writingTextarea');
    if (!panel || !ta) return;
    ensureRevState();

    const item = getActivePromptMeta();
    const draftRec = getAppState().v67Drafts[item.id] || null;
    const curText = ta.value.trim();
    const aiReady = hasAiKey();

    if (busyMessage) {
      panel.innerHTML = `<div class="rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-xs sm:text-sm font-bold text-indigo-900 animate-pulse">⏳ ${esc(busyMessage)}</div>`;
      return;
    }

    if (!draftRec) {
      panel.innerHTML = `
        <div class="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-sm font-extrabold text-indigo-950">🔄 Vòng lặp Sửa bài Bắt buộc (Draft 1 → Draft 2) • v67.1</h3>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold ${aiReady ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'}">${aiReady ? '✨ Chế độ AI Examiner (4 tiêu chí)' : 'Offline (Ước lượng cơ cấu ≤6.5)'}</span>
              </div>
              <p class="text-xs text-slate-700 leading-relaxed">Viết xong bản nháp đầu (≥40 từ) rồi bấm <strong>Khóa Draft 1</strong>. Hệ thống sẽ chỉ rõ lỗi cần sửa (ẩn đáp án để bạn tự động não trước), mở cổng sửa <strong>Draft 2</strong> và đối chiếu trực tiếp mức tăng Band.</p>
            </div>
            <div class="flex flex-wrap gap-1.5 shrink-0">
              ${aiReady
                ? `<button type="button" id="v67LockAiBtn" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm">✨ Khóa Draft 1 &amp; Chấm AI</button>
                   <button type="button" id="v67LockOfflineBtn" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">📌 Khóa Offline</button>`
                : `<button type="button" id="v67LockOfflineBtn" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm">📌 Khóa Draft 1 (Offline)</button>
                   <button type="button" id="v67OpenAiCfgBtn" class="px-3 py-2 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-extrabold">✨ Gắn AI Key để chấm 8.5+</button>`}
            </div>
          </div>
          ${getAppState().v67RevisionHistory.length ? `<p class="text-[11px] font-bold text-emerald-800">🏆 Đã hoàn tất ${getAppState().v67RevisionHistory.length} vòng sửa bài Draft 1 → Draft 2.</p>` : ''}
        </div>`;

      panel.querySelector('#v67OpenAiCfgBtn')?.addEventListener('click', () => {
        if (typeof openAiSettingsModal === 'function') openAiSettingsModal();
      });

      panel.querySelector('#v67LockOfflineBtn')?.addEventListener('click', () => {
        const raw = ta.value.trim();
        const wc = (raw.match(/[a-zA-Z'-]+/g) || []).length;
        if (wc < 40) { notify('Hãy viết ít nhất 40 từ cho Draft 1 trước khi khóa!', 'warn'); return; }
        const issues = scanWritingIssuesOffline(raw, item);
        const band1 = estimateBandOffline(raw, item.minWords || 150, item.task === 1);
        getAppState().v67Drafts[item.id] = {
          promptId: item.id, task: item.task, mode: 'OFFLINE',
          draft1Text: raw, draft1Band: band1, draft1Criteria: null, draft1Words: wc,
          draft1Summary: 'Quét lỗi cơ cấu Offline (giới hạn trần 6.5 — gắn Gemini API Key để chấm sâu TR/CC/LR/GRA).',
          lockedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          issues, completedDraft2: null
        };
        revealedHints = {};
        persist();
        notify('Đã khóa Draft 1 (Offline). Sửa trực tiếp trên ô viết để mở khóa Draft 2!', 'success');
        renderRevisionPanel();
      });

      panel.querySelector('#v67LockAiBtn')?.addEventListener('click', async () => {
        const raw = ta.value.trim();
        const wc = (raw.match(/[a-zA-Z'-]+/g) || []).length;
        if (wc < 40) { notify('Hãy viết ít nhất 40 từ cho Draft 1 trước khi khóa!', 'warn'); return; }
        if (typeof callConfiguredAIJson !== 'function') { notify('Không tìm thấy bộ gọi AI.', 'warn'); return; }
        busyMessage = 'Giám khảo AI đang chấm Draft 1 theo 4 tiêu chí & rút danh sách lỗi cần sửa...';
        renderRevisionPanel();
        try {
          const { parsed, usedModel } = await callConfiguredAIJson(buildDraft1AiPrompt(item, raw));
          const taS = roundHalf(parsed.ta_tr), ccS = roundHalf(parsed.cc), lrS = roundHalf(parsed.lr), graS = roundHalf(parsed.gra);
          const overall = calcOverall4(taS, ccS, lrS, graS);
          const aiIssues = (Array.isArray(parsed.errors) ? parsed.errors : []).slice(0, 5).map((e, idx) => ({
            id: `ai-iss-${idx}`,
            criterion: e.criterion || 'GRA',
            original: e.original || '(Đoạn cần nâng cấp)',
            reason: e.reason || 'Cần cải thiện độ chính xác/mạch lạc.',
            fix: e.fix || 'Viết lại tự nhiên và chính xác hơn.',
            matchMode: 'ai_phrase'
          }));
          getAppState().v67Drafts[item.id] = {
            promptId: item.id, task: item.task, mode: 'AI', usedModel,
            draft1Text: raw, draft1Band: overall,
            draft1Criteria: { ta: taS, cc: ccS, lr: lrS, gra: graS },
            draft1Words: wc,
            draft1Summary: parsed.summary || '',
            lockedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
            issues: aiIssues.length ? aiIssues : scanWritingIssuesOffline(raw, item),
            completedDraft2: null
          };
          revealedHints = {};
          persist();
          notify(`AI đã khóa Draft 1 (Band ${overall.toFixed(1)}). Hãy tự sửa các lỗi trên ô viết!`, 'success');
        } catch (err) {
          notify('Lỗi chấm AI Draft 1: ' + err.message + ' — bạn có thể thử lại hoặc dùng Khóa Offline.', 'warn');
        } finally {
          busyMessage = '';
          renderRevisionPanel();
        }
      });
      return;
    }

    // Draft 1 is locked -> evaluate anti-gaming gate for Draft 2
    const storedIssues = draftRec.issues || [];
    const checkedIssues = storedIssues.map(iss => ({
      ...iss,
      addressed: isIssueAddressed(iss, draftRec.draft1Text, curText)
    }));
    const addressedCount = checkedIssues.filter(x => x.addressed).length;
    const minRequired = Math.min(3, checkedIssues.length);
    const diffPreview = computeWordDiff(draftRec.draft1Text, curText);
    const substantiveChange = diffPreview.changePct >= 10 || (diffPreview.added + diffPreview.removed) >= 15;
    // Anti-gaming: MUST both fix issues AND make substantive edit (>=10% or >=15 words changed)
    const canSubmitD2 = addressedCount >= minRequired && substantiveChange;

    const comp = draftRec.completedDraft2;
    const isAiDraft = draftRec.mode === 'AI';
    const d1Label = isAiDraft ? `AI Band ${draftRec.draft1Band.toFixed(1)}` : `Ước lượng Offline ${draftRec.draft1Band.toFixed(1)} (≤6.5)`;

    panel.innerHTML = `
      <div class="rounded-2xl border ${comp ? 'border-emerald-300 bg-emerald-50/40' : 'border-amber-300 bg-amber-50/40'} p-4 space-y-3">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[11px] font-extrabold uppercase ${comp ? 'text-emerald-800' : 'text-amber-800'}">${comp ? '✅ HOÀN TẤT VÒNG SỬA DRAFT 1 → DRAFT 2' : '🔒 CỔNG SỬA BÀI DRAFT 2 (CHỐNG SỬA ĐỐI PHÓ)'}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${isAiDraft ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}">${isAiDraft ? 'AI Examiner' : 'Offline Heuristic'}</span>
            </div>
            <h3 class="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
              Draft 1: ${d1Label} (${draftRec.draft1Words} từ)
              ${comp ? ` → Draft 2: ${comp.mode === 'AI' ? 'AI Band' : 'Offline'} ${comp.draft2Band.toFixed(1)} (${comp.delta >= 0 ? '+' : ''}${comp.delta.toFixed(1)} Band)` : ''}
            </h3>
            ${draftRec.draft1Summary ? `<p class="text-xs text-slate-700 mt-0.5">${esc(draftRec.draft1Summary)}</p>` : ''}
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button type="button" id="v67RestoreD1Btn" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-bold">↺ Xem Draft 1</button>
            <button type="button" id="v67ResetLoopBtn" class="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-white text-rose-700 text-xs font-bold">✕ Vòng mới</button>
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-extrabold text-slate-800">Checklist lỗi Draft 1 (Đã xử lý ${addressedCount}/${checkedIssues.length} • Cần ≥${minRequired} &amp; sửa thực chất ≥10%):</span>
            <span class="font-mono font-bold ${substantiveChange ? 'text-emerald-700' : 'text-amber-700'}">Mức thay đổi: ${diffPreview.changePct}% (${diffPreview.added + diffPreview.removed} từ)</span>
          </div>
          <ul class="space-y-1.5">
            ${checkedIssues.map((f, idx) => {
              const showHint = Boolean(revealedHints[f.id]);
              return `
                <li class="p-2.5 rounded-xl border ${f.addressed ? 'border-emerald-200 bg-emerald-50/70' : 'border-rose-200 bg-white'} text-xs space-y-1">
                  <div class="flex items-start justify-between gap-2">
                    <div class="space-y-0.5">
                      <p class="font-bold ${f.addressed ? 'text-emerald-900 line-through' : 'text-rose-800'}">
                        ${f.addressed ? '✅' : '⬜'} <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] mr-1">${esc(f.criterion || 'WR')}</span>${esc(f.original)}
                      </p>
                      <p class="text-slate-600"><strong>Vì sao bị trừ điểm:</strong> ${esc(f.reason)}</p>
                    </div>
                    <button type="button" data-hint-id="${esc(f.id)}" class="v67-hint-btn shrink-0 px-2 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-[11px] font-bold">${showHint ? '🙈 Ẩn gợi ý' : '👁 Xem gợi ý sửa'}</button>
                  </div>
                  ${showHint ? `<p class="text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-2"><strong>💡 Gợi ý sửa:</strong> ${esc(f.fix)}</p>` : ''}
                </li>`;
            }).join('')}
          </ul>
        </div>

        <div class="flex flex-wrap items-center gap-2 pt-1">
          ${aiReady
            ? `<button type="button" id="v67SubmitD2AiBtn" ${canSubmitD2 ? '' : 'disabled'} class="px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors ${canSubmitD2 ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}">
                 ${canSubmitD2 ? '✨ Nộp Draft 2 &amp; AI Đối chiếu Chấm lại Band' : `🔒 Cần sửa ≥${minRequired} lỗi &amp; thay đổi ≥10% để mở khóa`}
               </button>`
            : ''}
          <button type="button" id="v67SubmitD2OfflineBtn" ${canSubmitD2 ? '' : 'disabled'} class="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors ${canSubmitD2 ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}">
            ${canSubmitD2 ? '✅ Nộp Draft 2 (So sánh Diff Offline)' : '🔒 Đang khóa nút Nộp Offline'}
          </button>
          <button type="button" id="v67SaveErrorsSrsBtn" class="px-3 py-2 rounded-xl border border-rose-200 bg-white hover:bg-rose-50 text-rose-700 text-xs font-bold">+ Lưu lỗi vào Sổ SM-2</button>
        </div>

        ${comp ? `
          <div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
            ${comp.criteriaHtml || ''}
            ${comp.verdict ? `<p class="text-xs sm:text-sm font-semibold text-slate-800 bg-emerald-50/70 border border-emerald-200 rounded-lg p-2.5">🎓 <strong>Giám khảo AI đối chiếu:</strong> ${esc(comp.verdict)}</p>` : ''}
            ${comp.checksHtml || ''}
            ${comp.regressionsHtml || ''}
            <div class="space-y-1.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <p class="text-xs font-extrabold uppercase text-indigo-800">So sánh trực quan Draft 1 → Draft 2 (Đỏ: bỏ • Xanh: mới nâng cấp)</p>
                <span class="text-xs font-mono font-bold text-slate-600">+${comp.added} từ mới · -${comp.removed} từ cũ</span>
              </div>
              <div class="text-xs sm:text-sm leading-relaxed text-slate-800">${comp.diffHtml}</div>
            </div>
          </div>` : ''}
      </div>`;

    panel.querySelectorAll('.v67-hint-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const hid = btn.dataset.hintId;
        revealedHints[hid] = !revealedHints[hid];
        renderRevisionPanel();
      });
    });

    panel.querySelector('#v67RestoreD1Btn')?.addEventListener('click', () => {
      ta.value = draftRec.draft1Text;
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      notify('Đã khôi phục nội dung Draft 1 lên khung viết.', 'info');
    });

    panel.querySelector('#v67ResetLoopBtn')?.addEventListener('click', () => {
      delete getAppState().v67Drafts[item.id];
      revealedHints = {};
      persist();
      renderRevisionPanel();
    });

    panel.querySelector('#v67SaveErrorsSrsBtn')?.addEventListener('click', () => {
      let savedN = 0;
      (draftRec.issues || []).forEach((e, i) => {
        if (typeof logMistake === 'function') {
          logMistake({
            id: `err-v67-${item.id}-${Date.now()}-${i}`,
            skill: 'Writing',
            type: `Draft 1→2 (${e.criterion || 'WR'})`,
            prompt: `${item.type}: ${e.original}`,
            userAns: e.original,
            correctAns: e.fix,
            explain: e.reason
          });
          savedN++;
        }
      });
      notify(savedN ? `Đã đẩy ${savedN} lỗi Draft 1 vào Sổ lỗi SM-2 SRS!` : 'Đã ghi nhận vào Sổ lỗi.', 'success');
    });

    // Offline Draft 2 submit
    panel.querySelector('#v67SubmitD2OfflineBtn')?.addEventListener('click', () => {
      if (!canSubmitD2) return;
      const d2Text = ta.value.trim();
      const band2 = estimateBandOffline(d2Text, item.minWords || 150, item.task === 1);
      const diff = computeWordDiff(draftRec.draft1Text, d2Text);
      const delta = Math.round((band2 - draftRec.draft1Band) * 10) / 10;
      draftRec.completedDraft2 = {
        mode: 'OFFLINE', draft2Text: d2Text, draft2Band: band2, delta,
        added: diff.added, removed: diff.removed, changePct: diff.changePct, diffHtml: diff.html,
        verdict: '', criteriaHtml: '', checksHtml: '', regressionsHtml: ''
      };
      getAppState().v67RevisionHistory.unshift({ promptId: item.id, mode: 'OFFLINE', d1Band: draftRec.draft1Band, d2Band: band2, delta, date: new Date().toISOString().slice(0, 10) });
      if (typeof addDailyXp === 'function') addDailyXp(25);
      persist();
      notify(`Đã chốt Draft 2 (Offline ${band2.toFixed(1)}) • +25 XP!`, 'success');
      renderRevisionPanel();
    });

    // AI Comparative Draft 2 submit
    panel.querySelector('#v67SubmitD2AiBtn')?.addEventListener('click', async () => {
      if (!canSubmitD2 || typeof callConfiguredAIJson !== 'function') return;
      const d2Text = ta.value.trim();
      busyMessage = 'Giám khảo AI đang đối chiếu Draft 1 vs Draft 2, kiểm chứng từng lỗi và chấm lại 4 tiêu chí...';
      renderRevisionPanel();
      try {
        const { parsed } = await callConfiguredAIJson(buildDraft2ComparePrompt(item, draftRec, d2Text));
        const ta2 = roundHalf(parsed.ta_tr), cc2 = roundHalf(parsed.cc), lr2 = roundHalf(parsed.lr), gra2 = roundHalf(parsed.gra);
        const band2 = calcOverall4(ta2, cc2, lr2, gra2);
        const delta = Math.round((band2 - draftRec.draft1Band) * 10) / 10;
        const diff = computeWordDiff(draftRec.draft1Text, d2Text);
        const c1 = draftRec.draft1Criteria;

        const fmtDelta = (v1, v2) => c1 ? `${v1.toFixed(1)} → <strong>${v2.toFixed(1)}</strong>` : `<strong>${v2.toFixed(1)}</strong>`;
        const criteriaHtml = `
          <div class="grid grid-cols-4 gap-1.5 text-center text-[11px]">
            <div class="bg-slate-50 rounded-lg p-2 border border-slate-200"><span class="text-slate-500 block">${item.task === 1 ? 'TA' : 'TR'}</span>${fmtDelta(c1?.ta || 0, ta2)}</div>
            <div class="bg-slate-50 rounded-lg p-2 border border-slate-200"><span class="text-slate-500 block">CC</span>${fmtDelta(c1?.cc || 0, cc2)}</div>
            <div class="bg-slate-50 rounded-lg p-2 border border-slate-200"><span class="text-slate-500 block">LR</span>${fmtDelta(c1?.lr || 0, lr2)}</div>
            <div class="bg-slate-50 rounded-lg p-2 border border-slate-200"><span class="text-slate-500 block">GRA</span>${fmtDelta(c1?.gra || 0, gra2)}</div>
          </div>`;

        const checks = Array.isArray(parsed.issue_checks) ? parsed.issue_checks : [];
        const checksHtml = checks.length ? `
          <div class="space-y-1 text-xs">
            <p class="font-extrabold text-slate-800">Kiểm chứng sửa lỗi của AI:</p>
            <ul class="space-y-1">${checks.map(c => {
              const badge = c.status === 'fixed' ? '<span class="text-emerald-700 font-extrabold">✅ Đã sửa tốt</span>'
                : (c.status === 'partial' ? '<span class="text-amber-700 font-extrabold">◐ Sửa chưa tới</span>' : '<span class="text-rose-700 font-extrabold">✗ Chưa sửa</span>');
              return `<li class="p-2 rounded-lg bg-slate-50 border border-slate-200">Lỗi #${esc(c.index)} • ${badge}: ${esc(c.note)}</li>`;
            }).join('')}</ul>
          </div>` : '';

        const regs = Array.isArray(parsed.new_regressions) ? parsed.new_regressions.filter(Boolean) : [];
        const regressionsHtml = regs.length ? `
          <div class="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-900">
            <strong>⚠️ Lỗi mới phát sinh ở Draft 2:</strong> ${regs.map(r => esc(r)).join(' • ')}
          </div>` : '';

        draftRec.completedDraft2 = {
          mode: 'AI', draft2Text: d2Text, draft2Band: band2, delta,
          added: diff.added, removed: diff.removed, changePct: diff.changePct, diffHtml: diff.html,
          verdict: parsed.verdict || '', criteriaHtml, checksHtml, regressionsHtml
        };
        getAppState().v67RevisionHistory.unshift({ promptId: item.id, mode: 'AI', d1Band: draftRec.draft1Band, d2Band: band2, delta, date: new Date().toISOString().slice(0, 10) });
        if (typeof saveWritingRevision === 'function') {
          saveWritingRevision(item.id, { mode: 'AI-Draft2', overall: band2, ta: ta2, cc: cc2, lr: lr2, gra: gra2, words: d2Text.split(/\s+/).filter(Boolean).length, text: d2Text });
        }
        if (typeof addDailyXp === 'function') addDailyXp(40);
        persist();
        notify(`AI xác nhận Draft 2 đạt Band ${band2.toFixed(1)} (${delta >= 0 ? '+' : ''}${delta.toFixed(1)} Band) • +40 XP!`, 'success');
      } catch (err) {
        notify('Lỗi đối chiếu AI: ' + err.message, 'warn');
      } finally {
        busyMessage = '';
        renderRevisionPanel();
      }
    });
  }

  function mountRevisionPanel() {
    ensureRevState();
    const fbPanel = document.getElementById('writingFeedbackPanel');
    const ta = document.getElementById('writingTextarea');
    if (!fbPanel || !ta) return;
    if (!document.getElementById('v67RevisionLoopBox')) {
      const box = document.createElement('div');
      box.id = 'v67RevisionLoopBox';
      box.className = 'mb-3';
      fbPanel.parentElement.insertBefore(box, fbPanel);
    }
    let debounceTimer = null;
    ta.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(renderRevisionPanel, 250);
    });
    document.getElementById('writingPromptSelect')?.addEventListener('change', () => setTimeout(renderRevisionPanel, 100));
    document.getElementById('writingTask1ModeBtn')?.addEventListener('click', () => setTimeout(renderRevisionPanel, 120));
    document.getElementById('writingTask2ModeBtn')?.addEventListener('click', () => setTimeout(renderRevisionPanel, 120));
    document.getElementById('clearWritingBtn')?.addEventListener('click', () => setTimeout(renderRevisionPanel, 120));
    renderRevisionPanel();
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', mountRevisionPanel);
  } else {
    mountRevisionPanel();
  }
})();
