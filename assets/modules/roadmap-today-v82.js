
/* ==================== v756BeginnerGuideSuite ==================== */
(function () {
  'use strict';
  if (window.__V756_BEGINNER_SUITE_INIT__) return;
  window.__V756_BEGINNER_SUITE_INIT__ = true;

  const LS_TOUR_SEEN = 'ielts_tour_v756_seen';
  const LS_GUIDE_SEEN = 'ielts_guide_v756_seen';
  const LS_CHECKLIST_DISMISSED = 'ielts_day1_checklist_dismissed_v756';
  const LS_SHOW_FULL_KPI = 'ielts_v756_show_full_kpi';
  const LS_BACKUP_DONE = 'ielts_backup_exported_v756';

  function getSt() {
    return (typeof appState !== 'undefined' && appState) || window.appState || {};
  }
  function getTier() {
    if (typeof window.getLearningTierV75 === 'function') {
      try { return window.getLearningTierV75(); } catch (e) {}
    }
    if (document.body.classList.contains('foundation-mode-v728')) return 'foundation';
    if (document.body.classList.contains('bridge-mode-v75')) return 'bridge';
    return 'full';
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function refreshIcons() {
    try { if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons(); } catch (e) {}
  }
  function closeUtilityMenu() {
    const m = document.getElementById('headerUtilityMenu');
    const b = document.getElementById('headerMoreMenuBtn');
    if (m) m.classList.add('hidden');
    if (b) b.setAttribute('aria-expanded', 'false');
  }
  function hideHelpDot() {
    try { localStorage.setItem(LS_GUIDE_SEEN, '1'); } catch (e) {}
    const dot = document.getElementById('helpGuideNewDotV756');
    if (dot) dot.classList.add('hidden');
  }

  // ==================== OPTION 1: SMART 3-MODE RESET MODAL ====================
  function ensureSmartResetModal() {
    let modal = document.getElementById('smartResetModalV756');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'smartResetModalV756';
    modal.className = 'hidden fixed inset-0 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4';
    modal.innerHTML =
      '<div class="v756-modal-panel bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto p-5 sm:p-6 space-y-4">' +
        '<div class="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">' +
          '<div>' +
            '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-extrabold">🔄 ĐẶT LẠI TIẾN ĐỘ THÔNG MINH</span>' +
            '<h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-1">Chọn cách đặt lại phù hợp với bạn</h3>' +
            '<p class="text-xs text-slate-500 mt-0.5">Không còn xóa mù 1 nút — bạn có thể sao lưu trước hoặc giữ lại vốn từ vựng SRS &amp; Sổ lỗi sai.</p>' +
          '</div>' +
          '<button type="button" id="closeSmartResetBtnV756" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 text-sm font-bold" aria-label="Đóng">✕</button>' +
        '</div>' +

        '<div id="smartResetCloudNoticeV756" class="hidden rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 font-semibold"></div>' +

        // Step 0: Optional Safe JSON Backup
        '<div class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 flex flex-wrap items-center justify-between gap-2">' +
          '<div class="text-xs text-emerald-900">' +
            '<p class="font-extrabold">💾 Khuyên dùng: Tải bản sao lưu (.json) trước khi xóa</p>' +
            '<p class="text-[11px] text-emerald-800/80">Lỡ đổi ý có thể nhập lại 100% tiến độ bất cứ lúc nào.</p>' +
          '</div>' +
          '<button type="button" id="smartResetBackupBtnV756" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold whitespace-nowrap">Tải sao lưu .json</button>' +
        '</div>' +

        // 3 Mode Cards
        '<div class="space-y-2.5" id="smartResetModeListV756">' +
          '<label data-reset-mode="full" class="v756-reset-card is-selected block rounded-xl border-2 border-slate-200 bg-white p-3.5">' +
            '<div class="flex items-start gap-3">' +
              '<input type="radio" name="smartResetModeV756" value="full" checked class="mt-1 accent-indigo-600">' +
              '<div class="space-y-1">' +
                '<div class="flex flex-wrap items-center gap-1.5">' +
                  '<span class="text-xs sm:text-sm font-extrabold text-slate-900">🌱 Chế độ A: Học lại từ đầu (Mới hoàn toàn)</span>' +
                  '<span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-extrabold">Khuyên dùng cho người mất gốc</span>' +
                '</div>' +
                '<p class="text-xs text-slate-600">Xóa toàn bộ điểm, SRS, Sổ lỗi &amp; bản nháp, sau đó <strong>mở lại ngay bảng Chọn lộ trình 3 bước + Hướng dẫn Ngày 1</strong> để bắt đầu gọn gàng.</p>' +
              '</div>' +
            '</div>' +
          '</label>' +

          '<label data-reset-mode="soft" class="v756-reset-card block rounded-xl border-2 border-slate-200 bg-white p-3.5">' +
            '<div class="flex items-start gap-3">' +
              '<input type="radio" name="smartResetModeV756" value="soft" class="mt-1 accent-indigo-600">' +
              '<div class="space-y-1">' +
                '<div class="flex flex-wrap items-center gap-1.5">' +
                  '<span class="text-xs sm:text-sm font-extrabold text-slate-900">🔁 Chế độ B: Reset điểm &amp; bài luyện (Giữ Từ vựng SRS + Sổ lỗi)</span>' +
                '</div>' +
                '<p class="text-xs text-slate-600">Xóa điểm bài tập, đề thi thử, bản nháp &amp; XP để cày lại sạch sẽ, nhưng <strong>giữ nguyên 100% Từ vựng SRS, từ tự thêm và Sổ lỗi sai</strong>.</p>' +
              '</div>' +
            '</div>' +
          '</label>' +

          '<label data-reset-mode="foundation" class="v756-reset-card block rounded-xl border-2 border-slate-200 bg-white p-3.5">' +
            '<div class="flex items-start gap-3">' +
              '<input type="radio" name="smartResetModeV756" value="foundation" class="mt-1 accent-indigo-600">' +
              '<div class="space-y-1">' +
                '<div class="flex flex-wrap items-center gap-1.5">' +
                  '<span class="text-xs sm:text-sm font-extrabold text-slate-900">🛡️ Chế độ C: Chỉ thu gọn về Chế độ Nền tảng (&lt;4.5)</span>' +
                  '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">Không xóa dữ liệu</span>' +
                '</div>' +
                '<p class="text-xs text-slate-600">An toàn tuyệt đối: giữ nguyên mọi dữ liệu, chỉ bật giao diện 5 tab tối giản + Đường ray 8 chặng + Checklist Ngày 1.</p>' +
              '</div>' +
            '</div>' +
          '</label>' +
        '</div>' +

        // Inline 2-step confirmation bar (no window.confirm!)
        '<div id="smartResetConfirmBarV756" class="hidden rounded-xl border-2 border-rose-300 bg-rose-50 p-3.5 space-y-2.5">' +
          '<p id="smartResetConfirmTextV756" class="text-xs font-extrabold text-rose-900"></p>' +
          '<div class="flex flex-wrap items-center justify-end gap-2">' +
            '<button type="button" id="smartResetCancelConfirmBtnV756" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-bold">Quay lại</button>' +
            '<button type="button" id="smartResetFinalExecBtnV756" class="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs">✓ Xác nhận thực hiện ngay</button>' +
          '</div>' +
        '</div>' +

        '<div id="smartResetActionRowV756" class="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100">' +
          '<button type="button" id="smartResetCloseFooterBtnV756" class="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">Hủy</button>' +
          '<button type="button" id="smartResetPrimaryBtnV756" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm">Tiếp tục →</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);

    function getSelectedMode() {
      const checked = modal.querySelector('input[name="smartResetModeV756"]:checked');
      return checked ? checked.value : 'full';
    }
    function syncSelectionUI() {
      const mode = getSelectedMode();
      modal.querySelectorAll('.v756-reset-card').forEach(card => {
        card.classList.toggle('is-selected', card.dataset.resetMode === mode);
      });
      const prim = modal.querySelector('#smartResetPrimaryBtnV756');
      if (prim) {
        prim.textContent = mode === 'foundation'
          ? '🛡️ Chuyển về Chế độ Nền tảng ngay'
          : (mode === 'soft' ? '🔁 Reset điểm (Giữ SRS & Sổ lỗi)' : '🌱 Đặt lại mới hoàn toàn...');
      }
      modal.querySelector('#smartResetConfirmBarV756')?.classList.add('hidden');
      modal.querySelector('#smartResetActionRowV756')?.classList.remove('hidden');
    }

    modal.querySelectorAll('input[name="smartResetModeV756"]').forEach(inp => {
      inp.addEventListener('change', syncSelectionUI);
    });
    modal.querySelector('#smartResetBackupBtnV756').addEventListener('click', () => {
      const expBtn = document.getElementById('exportProgressJsonBtn');
      if (expBtn) expBtn.click();
      const b = modal.querySelector('#smartResetBackupBtnV756');
      if (b) b.textContent = '✓ Đã tải sao lưu .json';
    });
    const closeFn = () => {
      modal.classList.add('hidden');
      modal.querySelector('#smartResetConfirmBarV756')?.classList.add('hidden');
      modal.querySelector('#smartResetActionRowV756')?.classList.remove('hidden');
    };
    modal.querySelector('#closeSmartResetBtnV756').addEventListener('click', closeFn);
    modal.querySelector('#smartResetCloseFooterBtnV756').addEventListener('click', closeFn);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeFn(); });

    modal.querySelector('#smartResetPrimaryBtnV756').addEventListener('click', () => {
      const mode = getSelectedMode();
      if (mode === 'foundation') {
        closeFn();
        if (typeof window.__executeLearnerResetV756 === 'function') window.__executeLearnerResetV756('foundation');
        return;
      }
      const isCloud = Boolean(window.__firebaseCloudBridge && window.__firebaseCloudBridge.getUser && window.__firebaseCloudBridge.getUser());
      const cText = modal.querySelector('#smartResetConfirmTextV756');
      if (cText) {
        cText.textContent = mode === 'full'
          ? ('⚠️ Xác nhận xóa toàn bộ tiến độ, SRS, Sổ lỗi & bản nháp để làm lại từ đầu?' + (isCloud ? ' (Sẽ đồng bộ lên Firebase Cloud)' : ''))
          : ('⚠️ Xác nhận xóa điểm bài tập, đề thi thử & XP nhưng GIỮ NGUYÊN Từ vựng SRS và Sổ lỗi sai?' + (isCloud ? ' (Sẽ đồng bộ lên Firebase Cloud)' : ''));
      }
      modal.querySelector('#smartResetConfirmBarV756')?.classList.remove('hidden');
      modal.querySelector('#smartResetActionRowV756')?.classList.add('hidden');
    });

    modal.querySelector('#smartResetCancelConfirmBtnV756').addEventListener('click', () => {
      modal.querySelector('#smartResetConfirmBarV756')?.classList.add('hidden');
      modal.querySelector('#smartResetActionRowV756')?.classList.remove('hidden');
    });

    modal.querySelector('#smartResetFinalExecBtnV756').addEventListener('click', () => {
      const mode = getSelectedMode();
      closeFn();
      if (typeof window.__executeLearnerResetV756 === 'function') window.__executeLearnerResetV756(mode);
    });

    return modal;
  }

  function openSmartResetModalV756() {
    closeUtilityMenu();
    const modal = ensureSmartResetModal();
    const isCloud = Boolean(window.__firebaseCloudBridge && window.__firebaseCloudBridge.getUser && window.__firebaseCloudBridge.getUser());
    const cloudBox = modal.querySelector('#smartResetCloudNoticeV756');
    if (cloudBox) {
      if (isCloud) {
        cloudBox.textContent = '☁️ Bạn đang đăng nhập Firebase Cloud: Chế độ A và B sẽ tự đồng bộ trạng thái mới lên tài khoản Cloud của bạn.';
        cloudBox.classList.remove('hidden');
      } else {
        cloudBox.classList.add('hidden');
      }
    }
    const bBtn = modal.querySelector('#smartResetBackupBtnV756');
    if (bBtn) bBtn.textContent = 'Tải sao lưu .json';
    modal.querySelector('#smartResetConfirmBarV756')?.classList.add('hidden');
    modal.querySelector('#smartResetActionRowV756')?.classList.remove('hidden');
    modal.classList.remove('hidden');
  }
  window.openSmartResetModalV756 = openSmartResetModalV756;

  // ==================== OPTION 4: WEEK-1 MINIMALIST KPI BAR ====================
  function renderWeek1MiniKpiV756() {
    const dash = document.getElementById('tab-dashboard');
    if (!dash) return;
    const st = getSt();
    const tier = getTier();
    const steps = (typeof window.computeFoundationRailStepsV728 === 'function') ? window.computeFoundationRailStepsV728() : [];
    const passedCount = steps.filter(s => s && s.passed).length;
    const totalXp = Number(st.xp) || 0;
    const dailyXp = (st.dailyXp && typeof st.dailyXp === 'object') ? (Number(st.dailyXp.xp) || 0) : (Number(st.dailyXp) || 0);
    const streak = (st.streak && typeof st.streak === 'object') ? (Number(st.streak.count) || 0) : (Number(st.streak) || 0);
    const srsCount = st.vocabSrs && typeof st.vocabSrs === 'object' ? Object.keys(st.vocabSrs).length : 0;

    let userWantsFull = false;
    try { userWantsFull = localStorage.getItem(LS_SHOW_FULL_KPI) === '1'; } catch (e) {}

    const shouldSimplify = (tier === 'foundation') && (totalXp < 100) && (passedCount === 0) && !userWantsFull;
    document.body.classList.toggle('v756-week1-simple-kpi', shouldSimplify);

    let bar = document.getElementById('week1MiniKpiBarV756');
    if (!shouldSimplify) {
      if (bar) bar.classList.add('hidden');
      return;
    }

    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'week1MiniKpiBarV756';
      bar.className = 'rounded-2xl border border-emerald-200 bg-white p-4 shadow-2xs';
      const kpiRow = document.getElementById('dashKpiCompactRow');
      if (kpiRow && kpiRow.parentNode === dash) {
        dash.insertBefore(bar, kpiRow);
      } else {
        dash.appendChild(bar);
      }
    }
    bar.classList.remove('hidden');

    const goalXp = 50;
    const pct = Math.min(100, Math.round((dailyXp / goalXp) * 100));
    const stMinsV79 = getSt();
    const goalMinV79 = Number((stMinsV79.roadmapPrefs && stMinsV79.roadmapPrefs.mins) || (stMinsV79.roadmapPace && stMinsV79.roadmapPace.dailyMins) || 30) || 30;
    const estMin = Math.min(goalMinV79, Math.round((dailyXp / goalXp) * goalMinV79));

    bar.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">' +
        '<div class="flex flex-wrap items-center gap-2">' +
          '<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">🌱 Tuần 1 Xây gốc • Giao diện tối giản</span>' +
          '<span class="text-xs font-bold text-slate-600">Mục tiêu mỗi ngày: <strong>' + goalMinV79 + ' phút (50 XP)</strong></span>' +
        '</div>' +
        '<button type="button" id="week1ShowFullKpiBtnV756" class="text-[11px] font-bold text-indigo-700 hover:underline">📊 Xem đủ 4 chỉ số Band</button>' +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">' +
        '<div class="md:col-span-7 space-y-1">' +
          '<div class="flex justify-between text-xs font-extrabold text-slate-700">' +
            '<span>🎯 Tiến độ hôm nay: ' + estMin + ' / ' + goalMinV79 + ' phút (' + dailyXp + ' / ' + goalXp + ' XP)</span>' +
            '<span class="text-emerald-700">' + pct + '%</span>' +
          '</div>' +
          '<div class="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">' +
            '<div class="h-full rounded-full bg-emerald-500 transition-all" style="width:' + pct + '%"></div>' +
          '</div>' +
        '</div>' +
        '<div class="md:col-span-5 flex flex-wrap items-center justify-start md:justify-end gap-2 text-xs font-bold">' +
          '<span class="px-2.5 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-800">🔥 Chuỗi: ' + streak + ' ngày</span>' +
          '<span class="px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800">📚 Đã lưu: ' + srsCount + ' từ</span>' +
          '<span class="px-2.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800">✨ ' + totalXp + ' XP</span>' +
        '</div>' +
      '</div>';

    bar.querySelector('#week1ShowFullKpiBtnV756')?.addEventListener('click', () => {
      try { localStorage.setItem(LS_SHOW_FULL_KPI, '1'); } catch (e) {}
      renderWeek1MiniKpiV756();
      if (typeof showToast === 'function') showToast('Đã mở lại đầy đủ 4 thẻ chỉ số Band.', 'info');
    });
  }

  // ==================== OPTION 3A: DAY-1 GETTING STARTED CHECKLIST ====================
  function computeDay1Checklist() {
    const st = getSt();
    let obFlag = '';
    let savedTier = '';
    try {
      obFlag = localStorage.getItem('ielts_v64_onboarded') || '';
      savedTier = localStorage.getItem('ielts_learning_tier_v75') || '';
    } catch (e) {}
    const step1Done = obFlag === 'skipped'
      ? Boolean(savedTier || st.learningTierV75 || st.adaptivePlacementEstimateV80 || st.v66Placement || (Array.isArray(st.diagnosticHistory) && st.diagnosticHistory.length))
      : Boolean(obFlag || savedTier || st.learningTierV75 || st.adaptivePlacementEstimateV80 || st.v66Placement);

    const v70 = (st.v70A0 && typeof st.v70A0 === 'object') ? st.v70A0 : {};
    const phonicsDone = Object.keys(v70.phonicsDone || {}).length;
    const srsCount = st.vocabSrs && typeof st.vocabSrs === 'object' ? Object.keys(st.vocabSrs).length : 0;
    const step2Done = phonicsDone >= 1 || srsCount >= 5 || (Number(st.xp) || 0) >= 15;

    const microDictDone = Array.isArray(st.v66DictationDone) ? st.v66DictationDone.length : Object.keys(v70.microDictDone || {}).length;
    const sttPhonicsV79 = (st.v757SttDone && st.v757SttDone.phonics && typeof st.v757SttDone.phonics === 'object') ? Object.keys(st.v757SttDone.phonics).length : 0;
    const gramDone = st.grammarScores && typeof st.grammarScores === 'object' ? Object.keys(st.grammarScores).length : 0;
    const listDone = st.listeningScores && typeof st.listeningScores === 'object' ? Object.keys(st.listeningScores).length : 0;
    const readDone = st.readingScores && typeof st.readingScores === 'object' ? Object.keys(st.readingScores).length : 0;
    const step3Done = microDictDone >= 1 || gramDone >= 1 || listDone >= 1 || readDone >= 1 || sttPhonicsV79 >= 1 || phonicsDone >= 2;

    const cloudSignedIn = Boolean(window.__firebaseCloudBridge && window.__firebaseCloudBridge.getUser && window.__firebaseCloudBridge.getUser());
    let backupExported = false;
    try { backupExported = localStorage.getItem(LS_BACKUP_DONE) === '1'; } catch (e) {}
    const step4Done = cloudSignedIn || backupExported;

    const tier = getTier();
    return [
      {
        id: 'ob',
        done: step1Done,
        title: '1. Chọn lộ trình phù hợp',
        sub: tier === 'foundation' ? 'Đang ở Nền tảng <4.5' : (tier === 'bridge' ? 'Đang ở Cầu nối 4.5–6.5' : 'Đang ở Toàn phần 6.5–8.5+'),
        action: () => { if (typeof window.openOnboardingModalV64 === 'function') window.openOnboardingModalV64(1); }
      },
      {
        id: 'first_lesson',
        done: step2Done,
        title: tier === 'foundation' ? '2. Học 1 bài Phonics (đạt ≥ 66%)' : '2. Học 5 từ vựng đầu tiên vào thẻ ôn (SRS)',
        sub: step2Done ? 'Đã ghi nhận tiến độ từ vựng/âm' : 'Chỉ mất 3 phút • Bấm để học ngay',
        action: () => {
          if (tier === 'foundation' && window.PreIeltsBridgeV70 && typeof window.PreIeltsBridgeV70.open === 'function') {
            window.PreIeltsBridgeV70.open('phonics');
          } else {
            if (typeof switchTab === 'function') switchTab('vocab');
          }
        }
      },
      {
        id: 'listen_gram',
        done: step3Done,
        title: tier === 'foundation' ? '3. Đọc to & chấm phát âm 1 bài Phonics (hoặc học bài thứ 2)' : '3. Làm 1 bài Nghe / Đọc / Ngữ pháp',
        sub: step3Done ? 'Tuyệt vời! Bạn đã luyện kỹ năng' : 'Làm quen giao diện làm bài & chấm điểm',
        action: () => {
          if (tier === 'foundation' && window.PreIeltsBridgeV70 && typeof window.PreIeltsBridgeV70.open === 'function') {
            window.PreIeltsBridgeV70.open('phonics');
          } else {
            if (typeof switchTab === 'function') switchTab('listening');
          }
        }
      },
      {
        id: 'cloud',
        done: step4Done,
        title: '4. Đăng nhập Cloud hoặc Sao lưu .json',
        sub: step4Done ? 'Đã bảo vệ an toàn dữ liệu học' : 'Để đổi máy / xóa cache không mất bài',
        action: () => {
          const btn = document.getElementById('openCloudSyncBtn');
          if (btn) btn.click();
        }
      }
    ];
  }

  function renderDay1ChecklistV756() {
    const dash = document.getElementById('tab-dashboard');
    if (!dash) return;
    let dismissed = false;
    try { dismissed = localStorage.getItem(LS_CHECKLIST_DISMISSED) === '1'; } catch (e) {}

    const st = getSt();
    const totalXp = Number(st.xp) || 0;
    const compCnt = st.completedItems && typeof st.completedItems === 'object' ? Object.keys(st.completedItems).length : 0;
    const isVeteran = totalXp >= 200 || compCnt >= 10;

    let box = document.getElementById('day1ChecklistBannerV756');
    if (dismissed || isVeteran) {
      if (box) box.classList.add('hidden');
      return;
    }

    const items = computeDay1Checklist();
    const doneCnt = items.filter(i => i.done).length;
    const pct = Math.round((doneCnt / items.length) * 100);

    if (!box) {
      box = document.createElement('section');
      box.id = 'day1ChecklistBannerV756';
      box.className = 'rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/80 via-white to-emerald-50/70 p-4 shadow-2xs space-y-3';
      const anchor = document.getElementById('dashSubTabsBar');
      if (anchor && anchor.nextSibling) {
        dash.insertBefore(box, anchor.nextSibling);
      } else {
        dash.prepend(box);
      }
    }
    box.classList.remove('hidden');

    box.className = 'v88-day1-compact rounded-2xl border px-3.5 py-2.5 shadow-2xs';
    box.innerHTML =
      '<details class="group">' +
        '<summary class="flex flex-wrap items-center justify-between gap-2 cursor-pointer list-none select-none">' +
          '<div class="flex flex-wrap items-center gap-2 min-w-0">' +
            '<span class="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10.5px] font-extrabold">🚀 Ngày đầu • ' + doneCnt + '/4</span>' +
            '<span class="text-xs font-bold text-slate-700 truncate">' + (doneCnt === 4 ? '🎉 Đã hoàn tất 4 bước làm quen!' : '4 bước làm quen nhanh (chạm để mở)') + '</span>' +
          '</div>' +
          '<div class="flex items-center gap-2">' +
            '<span class="text-[11px] font-bold text-indigo-600">' + pct + '%</span>' +
            '<button type="button" id="clDismissBtnV756" class="px-1.5 py-0.5 rounded-md text-slate-400 hover:text-slate-700 text-[11px] font-bold" title="Ẩn checklist này">✕</button>' +
          '</div>' +
        '</summary>' +
        '<div class="pt-3 mt-2.5 border-t border-slate-200/70 space-y-2.5">' +
          '<div class="w-full h-1.5 rounded-full bg-slate-200/80 overflow-hidden"><div class="h-full rounded-full bg-indigo-600 transition-all" style="width:' + pct + '%"></div></div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">' +
            items.map((it, i) =>
              '<button type="button" data-cl-idx="' + i + '" class="v756-check-item text-left rounded-xl border ' + (it.done ? 'border-emerald-200 bg-emerald-50/70' : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40') + ' px-3 py-2 transition-all flex items-start gap-2">' +
                '<span class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-extrabold shrink-0 mt-0.5 ' + (it.done ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 border border-slate-300') + '">' + (it.done ? '✓' : (i + 1)) + '</span>' +
                '<div class="min-w-0">' +
                  '<p class="text-xs font-extrabold ' + (it.done ? 'text-emerald-900 line-through opacity-80' : 'text-slate-900') + ' leading-snug">' + esc(it.title) + '</p>' +
                  '<p class="text-[11px] text-slate-500 truncate mt-0.5">' + esc(it.sub) + '</p>' +
                '</div>' +
              '</button>'
            ).join('') +
          '</div>' +
        '</div>' +
      '</details>';

    box.querySelector('#clDismissBtnV756')?.addEventListener('click', (ev) => {
      ev.preventDefault(); ev.stopPropagation();
      try { localStorage.setItem(LS_CHECKLIST_DISMISSED, '1'); } catch (e) {}
      box.classList.add('hidden');
      if (typeof showToast === 'function') showToast('Đã ẩn Checklist Ngày 1. Bạn luôn có thể mở lại trong nút ❓ Hướng dẫn.', 'info');
    });
    box.querySelectorAll('[data-cl-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.clIdx);
        if (items[idx] && typeof items[idx].action === 'function') items[idx].action();
      });
    });
  }

  // ==================== OPTION 3B: INTERACTIVE 6-STEP SPOTLIGHT TOUR ====================
  let _tourActive = false;
  let _tourIdx = 0;
  let _tourSteps = [];

  function isElemVisible(el) {
    if (!el) return false;
    const cs = window.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4;
  }

  function buildTourSteps() {
    const rawV79 = buildTourStepsRawV79();
    const visV79 = rawV79.filter(stp => {
      try { return Array.from(document.querySelectorAll(stp.selector)).some(el => el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'); } catch (e) { return true; }
    });
    const listV79 = visV79.length ? visV79 : rawV79;
    return listV79.map((stp, i) => Object.assign({}, stp, { badge: String(stp.badge || '').replace(/Bước \d+ \/ \d+/, 'Bước ' + (i + 1) + ' / ' + listV79.length) }));
  }
  function buildTourStepsRawV79() {
    const tier = getTier();
    const isMobile = window.innerWidth <= 768;
    const mainRailSelector = tier === 'foundation'
      ? '#foundationDay1HeroV756, #foundationRailV728'
      : (tier === 'bridge' ? '#bridgeRailV75' : '#dashDaily3StepCard');
    const navSelector = isMobile ? '#iphoneBottomNav' : '#desktopNavBar';

    return [
      {
        selector: '#tierSwitcherBarV75',
        badge: 'Bước 1 / 6 • Chống ngợp',
        title: 'Thanh chọn 3 Tầng học thông minh',
        body: 'Web chia sẵn 3 cấp độ để bạn không bị choáng ngợp: <strong>🌱 Nền tảng (&lt;4.5)</strong> chỉ mở 5 tab cốt lõi; <strong>🌉 Cầu nối (4.5–6.5)</strong> mở dần Reading/Listening trước; <strong>🏆 Toàn phần (6.5–8.5+)</strong> mở đủ 10 tab &amp; 12 đề Thi thử.',
        tip: 'Mẹo: Muốn nhảy tầng sớm, chỉ cần làm bài Mini-Test 10 câu (đạt ≥ 8/10).'
      },
      {
        selector: mainRailSelector,
        badge: 'Bước 2 / 6 • Học mỗi ngày',
        title: tier === 'foundation' ? 'Đường ray 8 Chặng Xây gốc (Mỗi ngày 1 bước)' : 'Bảng Nhiệm vụ ưu tiên hôm nay',
        body: tier === 'foundation'
          ? 'Mỗi ngày mở web, bạn chỉ cần bấm đúng <strong>nút xanh Bắt đầu / Học tiếp</strong> tại đây. Đạt từ 80% mỗi chặng, hệ thống tự mở khóa chặng tiếp theo từ Phonics → IPA → Core 800 → Nghe chép → Đọc → Ngữ pháp → Viết câu → Nói A0–A2.'
          : 'Mỗi ngày vào tab Tổng quan → <strong>🎯 Hôm nay</strong>, hệ thống đã sắp sẵn đúng bài cần ưu tiên nhất theo Band mục tiêu của bạn.',
        tip: 'Mẹo: Chỉ cần duy trì 15–30 phút/ngày đều đặn quan trọng hơn học dồn 4 tiếng rồi bỏ!'
      },
      {
        selector: navSelector,
        badge: 'Bước 3 / 6 • Các phòng học',
        title: isMobile ? 'Thanh điều hướng 4 nút tiện tay trên điện thoại' : 'Thanh điều hướng các Phòng chức năng',
        body: isMobile
          ? 'Trên điện thoại, thanh đáy luôn có sẵn 4 nút lớn: <strong>Tổng quan</strong>, <strong>Từ vựng</strong>, <strong>Nghe–Nói</strong> và <strong>Ngữ pháp</strong> (hoặc đủ kỹ năng ở tầng cao hơn).'
          : 'Mỗi tab là một phòng luyện chuyên sâu: <strong>Từ vựng</strong> (Phonics, IPA 44, Core 800, SRS), <strong>Ngữ pháp</strong>, <strong>Nghe/Đọc/Viết/Nói</strong>, <strong>Thi thử 12 đề</strong>, <strong>Sổ lỗi sai</strong> và <strong>Cẩm nang</strong>.',
        tip: 'Mẹo: Bấm vào logo góc trái (hoặc phím Alt+H) bất kỳ lúc nào để quay về Tổng quan.'
      },
      {
        selector: '#openCloudSyncBtn',
        badge: 'Bước 4 / 6 • Bảo vệ dữ liệu',
        title: 'Đồng bộ Cloud & Không lo mất tiến độ',
        body: 'Web tự lưu offline trên máy bạn. Nhưng nếu bấm vào <strong>biểu tượng Đám mây (☁️)</strong> để đăng nhập bằng Email / tên đăng nhập, toàn bộ từ vựng SRS, điểm bài tập và Sổ lỗi sẽ tự đồng bộ giữa PC, iPad và iPhone.',
        tip: 'Mẹo: Dấu chấm xanh lá ở biểu tượng đám mây nghĩa là dữ liệu đã được đồng bộ an toàn.'
      },
      {
        selector: '#openDictBtn, #headerMoreMenuBtn',
        badge: 'Bước 5 / 6 • Tiện ích & AI',
        title: 'Từ điển nhanh (Alt+D) & Cài đặt AI (⚙️)',
        body: 'Bấm <strong>kính lúp 🔍</strong> để tra từ + nghe phát âm ngay khi đang làm bài. Bấm <strong>bánh răng ⚙️</strong> để đổi giao diện PC/iPad/iPhone, đặt lại tiến độ 3 chế độ, hoặc nhập khóa AI.',
        tip: 'Quan trọng: App học 100% miễn phí & offline! Chỉ khi bấm "Chấm bài bằng AI" trong Writing/Speaking mới cần mở khóa AI trong mục ⚙️.'
      },
      {
        selector: '#openHelpGuideBtnV756',
        badge: 'Bước 6 / 6 • Luôn sẵn sàng hỗ trợ',
        title: 'Nút ❓ Hướng dẫn Web & Đặt lại thông minh',
        body: 'Bất cứ khi nào quên tính năng, muốn xem <strong>Lịch học mẫu 30–90 phút/ngày</strong>, tra <strong>Hỏi đáp sự cố</strong> hoặc chạy lại Tour này, hãy bấm vào nút <strong>❓ màu xanh</strong> trên thanh tiêu đề!',
        tip: 'Chúc bạn học tập thật hứng khởi và sớm chạm mốc Band mục tiêu! 🚀'
      }
    ];
  }

  function findFirstVisible(selectorStr) {
    if (!selectorStr) return null;
    const parts = selectorStr.split(',').map(s => s.trim()).filter(Boolean);
    for (const sel of parts) {
      const el = document.querySelector(sel);
      if (isElemVisible(el)) return el;
    }
    return null;
  }

  function ensureTourDom() {
    let overlay = document.getElementById('guidedTourOverlayV756');
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.id = 'guidedTourOverlayV756';
    overlay.className = 'hidden';
    overlay.innerHTML =
      '<div id="guidedTourSpotlightV756"></div>' +
      '<div id="guidedTourCardV756" class="bg-white rounded-2xl border-2 border-emerald-400 shadow-2xl p-4 sm:p-5 space-y-3">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span id="tourStepBadgeV756" class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold"></span>' +
          '<button type="button" id="tourSkipBtnV756" class="text-xs font-bold text-slate-400 hover:text-slate-700 px-1.5 py-0.5 rounded-md">✕ Bỏ qua</button>' +
        '</div>' +
        '<h3 id="tourStepTitleV756" class="text-base font-extrabold text-slate-900 leading-snug"></h3>' +
        '<p id="tourStepBodyV756" class="text-xs sm:text-sm text-slate-600 leading-relaxed"></p>' +
        '<div id="tourStepTipV756" class="rounded-xl bg-indigo-50/80 border border-indigo-200/70 px-3 py-2 text-[11px] font-semibold text-indigo-900"></div>' +
        '<div class="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-100">' +
          '<div id="tourDotsV756" class="flex items-center gap-1.5"></div>' +
          '<div class="flex items-center gap-1.5">' +
            '<button type="button" id="tourPrevBtnV756" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">← Trước</button>' +
            '<button type="button" id="tourNextBtnV756" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs">Tiếp →</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
    overlay.querySelector('#tourSkipBtnV756').addEventListener('click', () => endGuidedTourV756(false));
    overlay.querySelector('#tourPrevBtnV756').addEventListener('click', () => {
      if (_tourIdx > 0) { _tourIdx--; positionTourStep(true); }
    });
    overlay.querySelector('#tourNextBtnV756').addEventListener('click', () => {
      if (_tourIdx < _tourSteps.length - 1) { _tourIdx++; positionTourStep(true); }
      else endGuidedTourV756(true);
    });
    return overlay;
  }

  function positionTourStep(shouldScroll) {
    if (!_tourActive) return;
    const overlay = ensureTourDom();
    const spot = document.getElementById('guidedTourSpotlightV756');
    const card = document.getElementById('guidedTourCardV756');
    const step = _tourSteps[_tourIdx];
    if (!step || !spot || !card) return;

    document.getElementById('tourStepBadgeV756').textContent = step.badge;
    document.getElementById('tourStepTitleV756').textContent = step.title;
    document.getElementById('tourStepBodyV756').innerHTML = step.body;
    const tipEl = document.getElementById('tourStepTipV756');
    tipEl.textContent = step.tip || '';
    tipEl.classList.toggle('hidden', !step.tip);

    const prevBtn = document.getElementById('tourPrevBtnV756');
    const nextBtn = document.getElementById('tourNextBtnV756');
    prevBtn.disabled = _tourIdx === 0;
    prevBtn.classList.toggle('opacity-40', _tourIdx === 0);
    nextBtn.textContent = _tourIdx === _tourSteps.length - 1 ? '🚀 Bắt đầu học ngay!' : 'Tiếp theo →';

    const dotsWrap = document.getElementById('tourDotsV756');
    dotsWrap.innerHTML = _tourSteps.map((_, idx) =>
      '<span class="inline-block h-2 rounded-full transition-all ' + (idx === _tourIdx ? 'w-5 bg-emerald-600' : 'w-2 bg-slate-300') + '"></span>'
    ).join('');

    const target = findFirstVisible(step.selector);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const place = () => {
      if (!_tourActive) return;
      const cw = Math.min(390, vw - 24);
      card.style.width = cw + 'px';
      const ch = Math.min(card.offsetHeight || 260, vh - 24);

      if (target && isElemVisible(target)) {
        const r = target.getBoundingClientRect();
        const pad = 6;
        const sTop = Math.max(4, r.top - pad);
        const sLeft = Math.max(4, r.left - pad);
        const sW = Math.min(vw - 8, r.width + pad * 2);
        const sH = Math.min(vh - 8, r.height + pad * 2);

        spot.style.display = 'block';
        spot.style.top = sTop + 'px';
        spot.style.left = sLeft + 'px';
        spot.style.width = sW + 'px';
        spot.style.height = sH + 'px';

        // Place card below target if room, else above, else centered vertically
        let cTop = sTop + sH + 12;
        if (cTop + ch > vh - 12) {
          cTop = sTop - ch - 12;
        }
        if (cTop < 12 || cTop + ch > vh - 12) {
          cTop = Math.max(12, Math.min(vh - ch - 12, Math.round((vh - ch) / 2)));
        }
        let cLeft = sLeft + (sW / 2) - (cw / 2);
        cLeft = Math.max(12, Math.min(vw - cw - 12, Math.round(cLeft)));
        card.style.top = cTop + 'px';
        card.style.left = cLeft + 'px';
      } else {
        // Fallback: subtle centered spotlight + centered card
        spot.style.display = 'block';
        spot.style.top = '-20px';
        spot.style.left = '-20px';
        spot.style.width = '1px';
        spot.style.height = '1px';
        card.style.top = Math.max(12, Math.round((vh - ch) / 2)) + 'px';
        card.style.left = Math.max(12, Math.round((vw - cw) / 2)) + 'px';
      }
    };

    if (shouldScroll && target) {
      const r = target.getBoundingClientRect();
      if (r.top < 72 || r.bottom > vh - 96) {
        try { const absY = target.getBoundingClientRect().top + window.scrollY; window.scrollTo({ top: Math.max(0, Math.round(absY - Math.min(180, vh * 0.25))), behavior: 'instant' }); } catch (e) { try { target.scrollIntoView({ behavior: 'instant', block: 'center' }); } catch (e2) {} }
        requestAnimationFrame(() => { place(); setTimeout(place, 120); });
        return;
      }
    }
    requestAnimationFrame(place);
  }

  function startGuidedTourV756() {
    closeUtilityMenu();
    hideHelpDot();
    ['webUserGuideModalV756', 'smartResetModalV756', 'v64OnboardingModal', 'cloudSyncModal'].forEach(id => {
      const m = document.getElementById(id);
      if (m && !m.classList.contains('hidden')) m.classList.add('hidden');
    });
    try {
      if (typeof switchTab === 'function') switchTab('dashboard', { silent: true });
      const todayBtn = document.getElementById('dashSubTodayBtn');
      if (todayBtn) todayBtn.click();
    } catch (e) {}

    setTimeout(() => {
      _tourSteps = buildTourSteps();
      _tourIdx = 0;
      _tourActive = true;
      const overlay = ensureTourDom();
      overlay.classList.remove('hidden');
      positionTourStep(true);
    }, 120);
  }

  function endGuidedTourV756(completed) {
    _tourActive = false;
    try { localStorage.setItem(LS_TOUR_SEEN, '1'); } catch (e) {}
    const overlay = document.getElementById('guidedTourOverlayV756');
    if (overlay) overlay.classList.add('hidden');
    if (completed && typeof showToast === 'function') {
      showToast('🎉 Tuyệt vời! Bạn đã nắm rõ toàn bộ tính năng. Chúc bạn học thật hiệu quả!', 'success');
    }
  }

  window.startGuidedTourV756 = startGuidedTourV756;
  window.endGuidedTourV756 = endGuidedTourV756;

  // ==================== OPTION 3C: COMPREHENSIVE WEB USER GUIDE MODAL ====================
  const GUIDE_TABS = [
    { id: 'quickstart', label: '🚀 Bắt đầu nhanh' },
    { id: 'map', label: '🗺️ 3 Tầng & 10 Phòng' },
    { id: 'schedule', label: '📅 Lịch học mẫu' },
    { id: 'sync', label: '☁️ Lưu & Reset' },
    { id: 'ai_audio', label: '🤖 AI & Phím tắt' },
    { id: 'faq', label: '❓ Hỏi đáp nhanh' }
  ];

  const GUIDE_FAQS = [
    {
      q: 'Tại sao tôi chỉ thấy 5 tab thay vì 10 tab (không thấy Reading, Writing, Speaking, Thi thử)?',
      a: 'Bạn đang ở <strong>🌱 Chế độ Nền tảng (&lt;4.5)</strong> — app chủ động ẩn 5 tab nâng cao để người mới không bị choáng ngợp và học chắc gốc theo Đường ray 8 chặng. Khi đạt cổng hoặc vượt <strong>Mini-Test 10 câu (≥ 8/10)</strong>, bạn sẽ lên Cầu nối (4.5–6.5) và Toàn phần (10 tab).'
    },
    {
      q: 'Tôi có trình độ khá sẵn, làm sao mở khóa nhanh toàn bộ 10 tab?',
      a: 'Trên thanh Tổng quan, bấm vào <strong>🌉 Cầu nối 4.5–6.5</strong> hoặc <strong>🏆 Toàn phần 6.5–8.5+</strong> rồi làm nhanh bài <strong>Mini-Test 10 câu</strong> (chỉ mất 2 phút, đạt ≥ 8/10 sẽ mở khóa ngay lập tức).'
    },
    {
      q: 'Bấm "Chấm bài bằng AI" trong Writing/Speaking mà hiện cửa sổ Cài đặt AI?',
      a: 'Mọi tính năng học tập trên web đều chạy <strong>100% miễn phí &amp; offline</strong> (kể cả chấm Writing cơ bản). Riêng nút <strong>Chấm bài bằng AI (chuẩn giám khảo Band 7.0–8.5+)</strong> cần bạn nhập Gemini/OpenAI API Key cá nhân hoặc <strong>Mật khẩu Thành viên</strong> ngay trong cửa sổ Cài đặt AI (⚙️).'
    },
    {
      q: 'Làm sao để học trên điện thoại mà không bị mất tiến độ khi sang máy tính?',
      a: 'Bấm vào biểu tượng <strong>Đám mây (☁️)</strong> trên thanh tiêu đề để đăng nhập bằng tài khoản Google hoặc Email. Mọi điểm số, từ vựng SRS và Sổ lỗi sai sẽ tự động đồng bộ qua Firebase Cloud.'
    },
    {
      q: 'Tôi muốn học lại từ đầu nhưng tiếc hàng trăm từ vựng SRS và Sổ lỗi sai đã lưu?',
      a: 'Hãy mở <strong>🔄 Đặt lại tiến độ thông minh</strong> (trong nút ⚙️ hoặc tab Thống kê &amp; Cài đặt) và chọn <strong>Chế độ B (Reset điểm &amp; bài luyện — Giữ SRS + Sổ lỗi)</strong>. Bạn cũng nên bấm tải file <code>.json</code> sao lưu trước cho chắc chắn.'
    },
    {
      q: 'Không nghe thấy âm thanh đọc tiếng Anh trên điện thoại iPhone / trình duyệt?',
      a: 'Kiểm tra nút gạt im lặng bên hông iPhone, tăng âm lượng media, và chọn lại giọng đọc trong mục <strong>🎧 Chọn giọng đọc (UK/US/AU)</strong>. Trình duyệt Safari/Chrome yêu cầu bạn chạm trực tiếp vào nút 🔊 Loa lần đầu để mở khóa âm thanh.'
    },
    {
      q: 'Hệ thống lặp lại ngắt quãng SRS (1–3–7–14 ngày) hoạt động thế nào?',
      a: 'Mỗi khi bạn bấm <strong>+ Lưu SRS</strong> ở Từ vựng Core 800/IELTS hoặc làm sai một câu trong Sổ lỗi, app tự tính lịch ôn đúng thời điểm não sắp quên (sau 1 ngày → 3 ngày → 7 ngày → 14 ngày). Mỗi ngày chỉ cần xử lý hết mục <strong>Đến hạn ôn</strong> là nhớ lâu dài.'
    },
    {
      q: 'Vì sao cần hàng trăm giờ nghe – đọc tiếng Anh thật ngoài app? (Nhật ký Input)',
      a: 'Trong app có khoảng <strong>3 giờ audio (giọng đọc máy TTS)</strong> và <strong>≈ 45.000 từ bài đọc</strong> — đủ để học <em>kỹ năng và chiến thuật</em>, nhưng <strong>chưa đủ lượng input</strong> để lên 7.0–8.0+. Người đạt 8.0 thường đã nghe/đọc tiếng Anh thật hàng trăm giờ (podcast, tin tức, bài giảng, sách). Hãy dùng thẻ <strong>📥 Nhật ký Input</strong> ở tab 🎯 Hôm nay: mỗi ngày nghe hoặc đọc 15–30 phút từ nguồn miễn phí đúng trình độ (VOA Learning English, BBC 6 Minute English, TED-Ed, Breaking News English…) rồi ghi số phút. Mục tiêu tuần: <strong>Nền tảng 120 phút • Cầu nối 210 phút • Toàn phần ≥ 300 phút</strong>. XP cho input tối đa 30/ngày để khuyến khích đều đặn chứ không “cày” số.'
    },
    {
      q: 'CEFR A0–C2, SRS, Band là gì? (Giải thích thuật ngữ cho người mới)',
      a: '<strong>CEFR</strong> là khung trình độ châu Âu: A0–A1 (mới bắt đầu) → A2 (sơ cấp) → B1 (trung cấp, ≈ IELTS 4.0–5.0) → B2 (≈ 5.5–6.5) → C1 (≈ 7.0–8.0) → C2 (≈ 8.5–9.0). <strong>Band</strong> là thang điểm IELTS 0–9. <strong>SRS (ôn lặp ngắt quãng)</strong> là thẻ ôn tự hẹn lịch: nhớ tốt thì lâu mới hỏi lại, quên thì hỏi lại sớm. <strong>Cổng qua chặng (Mastery Gate)</strong> nghĩa là phải đạt ≥ 80% mới mở chặng sau. <strong>Shadowing</strong> là nói đuổi theo giọng mẫu. <strong>TRF</strong> là Phiếu báo điểm.'
    },
    {
      q: 'Người mất gốc hoàn toàn (0 điểm) có thật sự tự học lên 8.0+ trên web này được không?',
      a: 'Có, nếu bạn kiên trì đủ quỹ giờ. Lộ trình trong app khớp Bản đồ giờ học ở Cẩm nang (~45–90 phút/ngày, tổng ≈ <strong>200 giờ thực hành trên app • ~530 giờ tổng kèm tự nghe/đọc</strong>): <strong>Tầng 1 Nền tảng (90h app / ~220h tổng, nhịp tham chiếu 28 tuần, A0 → B1)</strong> đi hết Đường ray 8 chặng Nền tảng (Phonics → IPA → Core 800 → Micro-Dictation → Graded Readers → Grammar 0 → Viết câu → 15 bài Nói A0–A2). <strong>Tầng 2 Cầu nối (65h app / ~180h tổng, 4.5 → 6.5)</strong> luyện Reading/Listening rồi Writing/Speaking qua Cổng B1/B2. <strong>Tầng 3 Toàn phần (45h app / ~130h tổng, 6.5 → 8.0+)</strong> đi Đường ray 7 chặng đích, làm 12 đề Thi thử, xử lý Sổ lỗi và chấm Writing/Speaking (AI hoặc giáo viên). Nhớ kết hợp Input ngoài app mỗi ngày (📥 Nhật ký Input).'
    }
  ];

  function renderGuideTabBody(tabId) {
    const tier = getTier();
    const tierName = tier === 'foundation' ? '🌱 Nền tảng (<4.5)' : (tier === 'bridge' ? '🌉 Cầu nối (4.5–6.5)' : '🏆 Toàn phần (6.5–8.5+)');

    if (tabId === 'quickstart') {
      return (
        '<div class="space-y-4">' +
          '<div class="rounded-2xl border-2 border-emerald-200 bg-gradient-to-r from-emerald-50 to-indigo-50/70 p-4 flex flex-wrap items-center justify-between gap-3">' +
            '<div class="space-y-1">' +
              '<p class="text-xs font-extrabold text-emerald-800 uppercase">Chế độ hiện tại của bạn: ' + tierName + '</p>' +
              '<h4 class="text-sm sm:text-base font-extrabold text-slate-900">Muốn xem chỉ dẫn trực tiếp trên từng nút bấm?</h4>' +
              '<p class="text-xs text-slate-600">Tour tương tác 6 bước sẽ chiếu đèn spotlight trực tiếp vào các nút quan trọng nhất trong 60 giây.</p>' +
            '</div>' +
            '<button type="button" data-guide-act="tour" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm whitespace-nowrap">✨ Chạy Tour 6 bước ngay</button>' +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
            '<div class="v756-guide-subcard rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1.5">' +
              '<span class="inline-block px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">Bước 1 • Định vị</span>' +
              '<h5 class="text-xs sm:text-sm font-extrabold text-slate-900">Chọn đúng Tầng học</h5>' +
              '<p class="text-xs text-slate-600 leading-relaxed">Chưa biết trình độ? Làm bài <strong>Test Tầng 1 (15 câu • 8p)</strong> hoặc <strong>Test đầu vào 24 câu</strong> để web tự xếp đúng lộ trình.</p>' +
            '</div>' +
            '<div class="v756-guide-subcard rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1.5">' +
              '<span class="inline-block px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 text-[11px] font-extrabold">Bước 2 • Hành động</span>' +
              '<h5 class="text-xs sm:text-sm font-extrabold text-slate-900">Học đúng 1 bước/ngày</h5>' +
              '<p class="text-xs text-slate-600 leading-relaxed">Mở Tổng quan → <strong>🎯 Hôm nay</strong>, chỉ cần bấm nút chính để học 10 từ + 1 bài kỹ năng (15–30 phút). Không cần nhảy lung tung.</p>' +
            '</div>' +
            '<div class="v756-guide-subcard rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1.5">' +
              '<span class="inline-block px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[11px] font-extrabold">Bước 3 • Lưu &amp; Ôn</span>' +
              '<h5 class="text-xs sm:text-sm font-extrabold text-slate-900">SRS + Sổ lỗi + Cloud</h5>' +
              '<p class="text-xs text-slate-600 leading-relaxed">Đăng nhập <strong>☁️ Cloud</strong> để lưu tiến độ vĩnh viễn. Hôm sau vào ôn thẻ SRS đến hạn &amp; xử lý Sổ lỗi sai trước khi học bài mới.</p>' +
            '</div>' +
          '</div>' +

          '<div class="flex flex-wrap items-center gap-2 pt-1">' +
            '<button type="button" data-guide-act="onboarding" class="px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-extrabold">🧭 Chạy lại Chọn lộ trình 3 bước</button>' +
            '<button type="button" data-guide-act="reset" class="px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-extrabold">🔄 Mở Đặt lại tiến độ thông minh</button>' +
            '<button type="button" data-guide-act="restore_checklist" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">✅ Hiện lại Checklist Ngày 1</button>' +
          '</div>' +
        '</div>'
      );
    }

    if (tabId === 'map') {
      const rooms = [
        { tab: 'dashboard', icon: '🎯', name: 'Tổng quan', desc: 'Đường ray 8 chặng / Cầu nối / 3 Nhiệm vụ hôm nay, Lộ trình 4 gói & Biểu đồ Radar Band.' },
        { tab: 'vocab', icon: '📚', name: 'Từ vựng', desc: '30 bài Phonics, 44 âm IPA, Core 800 (Phiên 10 từ/ngày + Quiz 10 câu), B1–B2 Bridge (858 từ, 40 trạng từ nền B1), 1.939 từ IELTS + SM-2 SRS.' },
        { tab: 'grammar', icon: '📐', name: 'Ngữ pháp', desc: 'Từ Grammar 0 (48 câu Dịch ngược Việt→Anh) → 27 chuyên đề IELTS, 22 bài Nâng cấp câu & 10 đoạn Proofreading.' },
        { tab: 'listening', icon: '🎧', name: 'Listening', desc: 'Micro-Dictation cho người mới, Luyện Tên/Số Section 1, 37 bài Part 1–4 & Full Test 40 câu.' },
        { tab: 'reading', icon: '📖', name: 'Reading', desc: 'Graded Readers A1–A2, Luyện đọc có dẫn dắt, 9 Bộ Drills (gồm 4 dạng khó 8.0+: Matching Info, Sơ đồ SVG, Short Answer, Chọn 2) & Phòng thi CD-IELTS.' },
        { tab: 'writing', icon: '✍️', name: 'Writing', desc: 'Task 1 (Bản đồ & Quy trình SVG) & Task 2, Phòng So sánh trực diện Band 6.0→7.0→8.0+, Active Output Loop, Revision v67 & Chấm AI.' },
        { tab: 'speaking', icon: '🗣️', name: 'Speaking', desc: '15 bài Nói sinh tồn A0–A2 & 30 bài Phonics có Chấm phát âm STT Offline + Kho đề Part 1–2–3 chuẩn Band 7.5–8.5+ & Chấm AI.' },
        { tab: 'mocktest', icon: '🏆', name: 'Thi thử 12 Đề', desc: '12 bộ Đề Full-Length chuẩn CD-IELTS (6 bộ Audio Listening độc lập; Mock 7–12 Reading/Writing mới, dùng chung Audio Bộ 1–6), bấm giờ thật & xuất Phiếu Báo Điểm TRF.' },
        { tab: 'errorlog', icon: '🩹', name: 'Sổ lỗi sai', desc: 'Tự động gom câu sai từ mọi phòng học vào lịch ôn 1–3–7–14 ngày để triệt tiêu lỗi lặp lại.' },
        { tab: 'handbook', icon: '🧭', name: 'Cẩm nang', desc: 'Bản đồ giờ học 0 → 8.0+, chiến lược làm từng dạng đề IELTS và tiêu chí chấm điểm giám khảo.' }
      ];
      return (
        '<div class="space-y-4">' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">' +
            '<div class="v756-guide-subcard rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 space-y-1">' +
              '<p class="text-xs font-extrabold text-emerald-900">🌱 Tầng 1: Nền tảng (&lt;4.5)</p>' +
              '<p class="text-[11px] text-slate-600">Mở <strong>5 tab gọn nhẹ</strong> (Tổng quan, Từ vựng, Ngữ pháp, Nghe chép, Sổ lỗi) + Đường ray 8 chặng tuần tự (đạt ≥80% tự mở chặng sau).</p>' +
            '</div>' +
            '<div class="v756-guide-subcard rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 space-y-1">' +
              '<p class="text-xs font-extrabold text-indigo-900">🌉 Tầng 2: Cầu nối (4.5–6.5)</p>' +
              '<p class="text-[11px] text-slate-600">Pha 2A mở <strong>Reading &amp; Listening</strong> trước (xong 3+3 bài). Pha 2B mở tiếp <strong>Writing &amp; Speaking</strong> để không bị sốc kiến thức.</p>' +
            '</div>' +
            '<div class="v756-guide-subcard rounded-xl border border-amber-200 bg-amber-50/50 p-3 space-y-1">' +
              '<p class="text-xs font-extrabold text-amber-900">🏆 Tầng 3: Toàn phần (6.5–8.5+)</p>' +
              '<p class="text-[11px] text-slate-600">Mở đủ <strong>10 tab</strong>, 12 đề Full Mock CD-IELTS, từ vựng Band 7.5–8.5+, Proofreading và phân tích lỗi sâu.</p>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
            rooms.map(r =>
              '<div class="v756-guide-subcard rounded-xl border border-slate-200 bg-white p-3 flex items-start justify-between gap-2">' +
                '<div class="space-y-0.5">' +
                  '<p class="text-xs font-extrabold text-slate-900">' + r.icon + ' ' + r.name + '</p>' +
                  '<p class="text-[11px] text-slate-600 leading-relaxed">' + r.desc + '</p>' +
                '</div>' +
                '<button type="button" data-guide-tab="' + r.tab + '" class="shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-800 text-[11px] font-bold">Mở →</button>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</div>'
      );
    }

    if (tabId === 'schedule') {
      return (
        '<div class="space-y-3.5">' +
          '<p class="text-xs text-slate-600">Công thức tự học bền vững theo nguyên tắc <strong>Ít nhưng đều mỗi ngày</strong> (dùng kèm đồng hồ Pomodoro 25 phút ở góc trên màn hình):</p>' +
          '<div class="v756-guide-subcard rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-1.5">' +
            '<div class="flex items-center justify-between"><h5 class="text-xs sm:text-sm font-extrabold text-emerald-900">🌱 Gói 30 phút/ngày — Dành cho người Mất gốc (&lt;4.5)</h5><span class="text-[11px] font-bold text-emerald-700">Mục tiêu: +50 XP/ngày</span></div>' +
            '<ul class="text-xs text-slate-700 space-y-1 list-disc pl-4">' +
              '<li><strong>10 phút:</strong> Mở <em>Từ vựng → Core 800 → Phiên 10 từ hôm nay</em> (nghe loa, nhại theo, bấm + Lưu SRS).</li>' +
              '<li><strong>15 phút:</strong> Làm đúng <strong>1 bài</strong> trong chặng đang mở của Đường ray 8 chặng (Phonics / IPA / Micro-Dictation / Grammar 0).</li>' +
              '<li><strong>5 phút:</strong> Làm 1 lượt <em>Quiz 10 câu</em> hoặc xử lý thẻ đến hạn trong <em>Sổ lỗi sai</em>.</li>' +
            '</ul>' +
          '</div>' +
          '<div class="v756-guide-subcard rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 space-y-1.5">' +
            '<div class="flex items-center justify-between"><h5 class="text-xs sm:text-sm font-extrabold text-indigo-900">🌉 Gói 60 phút/ngày — Dành cho Cầu nối (4.5 → 6.5)</h5><span class="text-[11px] font-bold text-indigo-700">Mục tiêu: +100 XP/ngày</span></div>' +
            '<ul class="text-xs text-slate-700 space-y-1 list-disc pl-4">' +
              '<li><strong>15 phút:</strong> Ôn hết thẻ <em>Từ vựng SRS đến hạn</em> + học 10 cụm B1–B2 Bridge.</li>' +
              '<li><strong>25 phút:</strong> Xen kẽ ngày chẵn <em>Reading (1 Passage)</em> — ngày lẻ <em>Listening (1 Part + Dictation)</em>.</li>' +
              '<li><strong>15 phút:</strong> Mở <em>Writing / Speaking</em> (Pha 2B), áp dụng 3 từ gợi ý trong hộp <strong>Active Output Loop</strong>.</li>' +
              '<li><strong>5 phút:</strong> Ghi chú lỗi sai vào <em>Sổ lỗi</em> để lịch 1-3-7-14 ngày tự nhắc ôn.</li>' +
            '</ul>' +
          '</div>' +
          '<div class="v756-guide-subcard rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 space-y-1.5">' +
            '<div class="flex items-center justify-between"><h5 class="text-xs sm:text-sm font-extrabold text-amber-900">🏆 Gói 90 phút/ngày — Bứt phá Band 7.0 → 8.0+</h5><span class="text-[11px] font-bold text-amber-700">Cuối tuần: 1 Đề Full Mock</span></div>' +
            '<ul class="text-xs text-slate-700 space-y-1 list-disc pl-4">' +
              '<li><strong>20 phút:</strong> Từ vựng Band 7.5–8.5+ (Collocations, Paraphrase) + Sổ lỗi SRS.</li>' +
              '<li><strong>35 phút:</strong> Luyện chuyên sâu kỹ năng yếu nhất (Reading Drills / Listening Part 3–4 / Ngữ pháp nâng cao).</li>' +
              '<li><strong>35 phút:</strong> Viết 1 bài Writing Task 1/2 hoặc luyện Speaking 3 Parts → bấm <strong>Chấm AI</strong> → sửa bản nháp lần 2 theo góp ý giám khảo.</li>' +
            '</ul>' +
          '</div>' +
        '</div>'
      );
    }

    if (tabId === 'sync') {
      return (
        '<div class="space-y-3.5">' +
          '<div class="v756-guide-subcard rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-2">' +
            '<h5 class="text-xs sm:text-sm font-extrabold text-sky-900">☁️ 1. Đồng bộ Firebase Cloud (Khuyên dùng)</h5>' +
            '<p class="text-xs text-slate-700 leading-relaxed">Bấm vào biểu tượng <strong>Đám mây (☁️)</strong> ở góc trên cùng để đăng nhập bằng Google hoặc Email. Tiến độ tự động lưu lên mây sau mỗi bài học, giúp bạn học liền mạch trên điện thoại và máy tính.</p>' +
            '<button type="button" data-guide-act="cloud" class="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold">☁️ Mở Tài khoản Cloud ngay</button>' +
          '</div>' +
          '<div class="v756-guide-subcard rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">' +
            '<h5 class="text-xs sm:text-sm font-extrabold text-emerald-900">💾 2. Sao lưu &amp; Khôi phục bằng file .json (Không cần tài khoản)</h5>' +
            '<p class="text-xs text-slate-700 leading-relaxed">Nếu chỉ học offline không đăng nhập, bạn nên định kỳ tải file sao lưu <code>.json</code> về máy (trong Tổng quan → <strong>📊 Thống kê &amp; Cài đặt</strong>) để phòng trường hợp xóa dữ liệu trình duyệt.</p>' +
            '<button type="button" data-guide-act="backup" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">💾 Tải file sao lưu .json ngay</button>' +
          '</div>' +
          '<div class="v756-guide-subcard rounded-xl border border-rose-200 bg-rose-50/50 p-4 space-y-2">' +
            '<h5 class="text-xs sm:text-sm font-extrabold text-rose-900">🔄 3. Đặt lại tiến độ thông minh (3 chế độ an toàn)</h5>' +
            '<p class="text-xs text-slate-700 leading-relaxed">Khi muốn làm lại từ đầu hoặc học lại sạch sẽ, bạn có 3 lựa chọn: <strong>(A) Làm mới 100% &amp; mở lại Chọn lộ trình</strong>, <strong>(B) Reset điểm nhưng GIỮ SRS + Sổ lỗi</strong>, hoặc <strong>(C) Chỉ chuyển về Chế độ Nền tảng không xóa dữ liệu</strong>.</p>' +
            '<button type="button" data-guide-act="reset" class="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">🔄 Mở Đặt lại tiến độ thông minh</button>' +
          '</div>' +
        '</div>'
      );
    }

    if (tabId === 'ai_audio') {
      return (
        '<div class="space-y-3.5">' +
          '<div class="v756-guide-subcard rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2">' +
            '<h5 class="text-xs sm:text-sm font-extrabold text-indigo-900">🤖 Chấm bài bằng AI &amp; Chế độ Offline</h5>' +
            '<p class="text-xs text-slate-700 leading-relaxed"><strong>95% tính năng học tập hoạt động miễn phí 100% không cần mật khẩu hay API key</strong> (Phonics, IPA, Core 800, SRS, Ngữ pháp, Reading, Listening, 12 Đề Thi thử, Chấm Writing nhanh offline). Chỉ khi bạn bấm <strong>Chấm bài bằng AI</strong> trong Writing/Speaking để nhận nhận xét 4 tiêu chí Band 7.0–8.5+, hãy mở <strong>⚙️ Cài đặt AI API</strong> để nhập Gemini/OpenAI API Key hoặc Mật khẩu Thành viên.</p>' +
            '<button type="button" data-guide-act="ai" class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">⚙️ Mở Cài đặt AI API</button>' +
          '</div>' +
          '<div class="v756-guide-subcard rounded-xl border border-slate-200 bg-white p-4 space-y-2">' +
            '<h5 class="text-xs sm:text-sm font-extrabold text-slate-900">🔊 Mẹo luyện Nghe &amp; Giọng đọc chuẩn</h5>' +
            '<ul class="text-xs text-slate-700 space-y-1 list-disc pl-4">' +
              '<li>Đổi linh hoạt giọng đọc <strong>Anh-Anh (UK)</strong>, <strong>Anh-Mỹ (US)</strong>, <strong>Anh-Úc (AU)</strong> bằng nút giọng đọc nổi góc dưới màn hình.</li>' +
              '<li>Người mới nên đặt tốc độ <strong>0.85x</strong> ở phòng Micro-Dictation rồi nâng dần lên <strong>1.0x</strong>.</li>' +
              '<li>Trong phòng Listening, bạn cũng có thể tải lên file MP3/M4A thật từ sách Cambridge nếu muốn luyện thêm.</li>' +
            '</ul>' +
          '</div>' +
          '<div class="v756-guide-subcard rounded-xl border border-slate-200 bg-white p-4 space-y-2">' +
            '<h5 class="text-xs sm:text-sm font-extrabold text-slate-900">⌨️ Phím tắt tăng tốc trên máy tính</h5>' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">' +
              '<div class="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2"><kbd class="px-1.5 py-0.5 rounded bg-white border font-mono font-bold">Alt + H</kbd> <span class="text-slate-600 ml-1">Về Tổng quan</span></div>' +
              '<div class="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2"><kbd class="px-1.5 py-0.5 rounded bg-white border font-mono font-bold">Alt + D</kbd> <span class="text-slate-600 ml-1">Mở Mini Từ điển</span></div>' +
              '<div class="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2"><kbd class="px-1.5 py-0.5 rounded bg-white border font-mono font-bold">Esc</kbd> <span class="text-slate-600 ml-1">Đóng cửa sổ / Focus</span></div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // FAQ tab
    return (
      '<div class="space-y-3">' +
        '<input type="search" id="guideFaqSearchV756" placeholder="🔍 Tìm nhanh câu hỏi (vd: 5 tab, AI, mất dữ liệu, reset, iPhone)..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 text-xs sm:text-sm outline-none" />' +
        '<div id="guideFaqListV756" class="space-y-2">' +
          GUIDE_FAQS.map((f, idx) =>
            '<details class="v756-guide-subcard rounded-xl border border-slate-200 bg-white px-3.5 py-2.5" data-faq-text="' + esc((f.q + ' ' + f.a).toLowerCase()) + '"' + (idx < 2 ? ' open' : '') + '>' +
              '<summary class="cursor-pointer text-xs sm:text-sm font-extrabold text-slate-900 list-none flex items-center justify-between gap-2">' +
                '<span>' + esc(f.q) + '</span>' +
                '<span class="text-slate-400 text-xs shrink-0">▾</span>' +
              '</summary>' +
              '<p class="text-xs text-slate-600 leading-relaxed mt-2 pt-2 border-t border-slate-100">' + f.a + '</p>' +
            '</details>'
          ).join('') +
        '</div>' +
      '</div>'
    );
  }

  function ensureWebUserGuideModal() {
    let modal = document.getElementById('webUserGuideModalV756');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'webUserGuideModalV756';
    modal.className = 'hidden fixed inset-0 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4';
    modal.innerHTML =
      '<div class="v756-modal-panel bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">' +
        '<div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">' +
          '<div>' +
            '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">📖 TRUNG TÂM HƯỚNG DẪN SỬ DỤNG WEB</span>' +
            '<h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">Làm chủ IELTS Mastery Studio trong 3 phút</h3>' +
          '</div>' +
          '<button type="button" id="closeWebGuideBtnV756" class="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 font-bold text-sm" aria-label="Đóng hướng dẫn">✕</button>' +
        '</div>' +
        '<div id="guideTabsBarV756" class="px-4 py-2.5 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center gap-1.5 shrink-0"></div>' +
        '<div id="guideContentBodyV756" class="p-4 sm:p-5 overflow-y-auto flex-1"></div>' +
      '</div>';

    document.body.appendChild(modal);
    const closeFn = () => modal.classList.add('hidden');
    modal.querySelector('#closeWebGuideBtnV756').addEventListener('click', closeFn);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeFn(); });
    return modal;
  }

  function openWebUserGuideV756(activeTab) {
    closeUtilityMenu();
    hideHelpDot();
    const modal = ensureWebUserGuideModal();
    const tabId = GUIDE_TABS.some(t => t.id === activeTab) ? activeTab : 'quickstart';
    const tabsBar = modal.querySelector('#guideTabsBarV756');
    const body = modal.querySelector('#guideContentBodyV756');

    function renderActive(id) {
      tabsBar.innerHTML = GUIDE_TABS.map(t => {
        const on = t.id === id;
        return '<button type="button" data-gtab="' + t.id + '" class="whitespace-nowrap px-3 py-1.5 rounded-xl text-xs transition-all ' + (on ? 'bg-slate-900 text-white font-extrabold shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 font-bold') + '">' + t.label + '</button>';
      }).join('');
      tabsBar.querySelectorAll('[data-gtab]').forEach(b => {
        b.addEventListener('click', () => renderActive(b.dataset.gtab));
      });

      body.innerHTML = renderGuideTabBody(id);
      body.scrollTop = 0;

      // Bind interactive shortcuts inside Guide
      body.querySelectorAll('[data-guide-act]').forEach(btn => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.guideAct;
          modal.classList.add('hidden');
          if (act === 'tour') startGuidedTourV756();
          else if (act === 'onboarding' && typeof window.openOnboardingModalV64 === 'function') window.openOnboardingModalV64(1);
          else if (act === 'reset') openSmartResetModalV756();
          else if (act === 'cloud') document.getElementById('openCloudSyncBtn')?.click();
          else if (act === 'backup') document.getElementById('exportProgressJsonBtn')?.click();
          else if (act === 'ai') document.getElementById('openAiSettingsBtn')?.click();
          else if (act === 'restore_checklist') {
            try { localStorage.removeItem(LS_CHECKLIST_DISMISSED); } catch (e) {}
            if (typeof switchTab === 'function') switchTab('dashboard');
            document.getElementById('dashSubTodayBtn')?.click();
            refreshBeginnerUXV756();
            if (typeof showToast === 'function') showToast('Đã hiện lại Checklist Ngày 1 trên Tổng quan.', 'success');
          }
        });
      });

      body.querySelectorAll('[data-guide-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetTab = btn.dataset.guideTab;
          modal.classList.add('hidden');
          if (typeof switchTab === 'function') switchTab(targetTab);
        });
      });

      const faqSearch = body.querySelector('#guideFaqSearchV756');
      if (faqSearch) {
        faqSearch.addEventListener('input', () => {
          const q = faqSearch.value.trim().toLowerCase();
          body.querySelectorAll('#guideFaqListV756 details').forEach(d => {
            const hay = d.dataset.faqText || '';
            const match = !q || hay.includes(q);
            d.classList.toggle('hidden', !match);
            if (q && match) d.open = true;
          });
        });
      }
    }

    renderActive(tabId);
    modal.classList.remove('hidden');
  }
  window.openWebUserGuideV756 = openWebUserGuideV756;

  // ==================== MASTER REFRESH & EVENT BINDING ====================
  function refreshBeginnerUXV756() {
    renderDay1ChecklistV756();
    renderWeek1MiniKpiV756();
    let seen = false;
    try { seen = localStorage.getItem(LS_GUIDE_SEEN) === '1' || localStorage.getItem(LS_TOUR_SEEN) === '1'; } catch (e) {}
    const dot = document.getElementById('helpGuideNewDotV756');
    if (dot) dot.classList.toggle('hidden', seen);
  }
  window.refreshBeginnerUXV756 = refreshBeginnerUXV756;

  function bootV756() {
    document.getElementById('openHelpGuideBtnV756')?.addEventListener('click', () => openWebUserGuideV756('quickstart'));
    document.getElementById('dashOpenGuideBtnV756')?.addEventListener('click', () => openWebUserGuideV756('quickstart'));
    document.getElementById('menuStartTourBtnV756')?.addEventListener('click', () => startGuidedTourV756());
    document.getElementById('menuOpenGuideBtnV756')?.addEventListener('click', () => openWebUserGuideV756('quickstart'));
    document.getElementById('menuSmartResetBtnV756')?.addEventListener('click', () => openSmartResetModalV756());

    // Keep checklist & minimalist KPI live-synced on saveState
    if (typeof window.saveState === 'function' && !window.__saveStateWrappedV756) {
      window.__saveStateWrappedV756 = true;
      const _origSaveV756 = window.saveState;
      let _uxTimer = null;
      window.saveState = function wrappedSaveStateV756() {
        const ret = _origSaveV756.apply(this, arguments);
        clearTimeout(_uxTimer);
        _uxTimer = setTimeout(refreshBeginnerUXV756, 180);
        return ret;
      };
    }

    // Wrap syncLearningTierUIV75 so tier switches immediately update Checklist & Week-1 KPI
    if (typeof window.syncLearningTierUIV75 === 'function' && !window.__tierWrappedV756) {
      window.__tierWrappedV756 = true;
      const _origSyncTier = window.syncLearningTierUIV75;
      window.syncLearningTierUIV75 = function wrappedSyncTierV756() {
        const ret = _origSyncTier.apply(this, arguments);
        setTimeout(refreshBeginnerUXV756, 60);
        return ret;
      };
    }

    // Keyboard support for Tour & v75.6 Modals
    document.addEventListener('keydown', (e) => {
      if (_tourActive) {
        if (e.key === 'Escape') { endGuidedTourV756(false); return; }
        if (e.key === 'ArrowRight') {
          if (_tourIdx < _tourSteps.length - 1) { _tourIdx++; positionTourStep(true); }
          else endGuidedTourV756(true);
          return;
        }
        if (e.key === 'ArrowLeft' && _tourIdx > 0) {
          _tourIdx--; positionTourStep(true);
          return;
        }
      }
      if (e.key === 'Escape') {
        const gm = document.getElementById('webUserGuideModalV756');
        if (gm && !gm.classList.contains('hidden')) { gm.classList.add('hidden'); return; }
        const rm = document.getElementById('smartResetModalV756');
        if (rm && !rm.classList.contains('hidden')) { rm.classList.add('hidden'); return; }
      }
    });

    window.addEventListener('resize', () => { if (_tourActive) positionTourStep(false); });
    window.addEventListener('scroll', () => { if (_tourActive) positionTourStep(false); }, { passive: true });

    refreshBeginnerUXV756();
    refreshIcons();
  }

  if (window.__IELTS_RUNTIME_READY__) {
    setTimeout(bootV756, 110);
  } else {
    window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV756, 110), { once: true });
  }
})();
;

/* ==================== v757Band8BreakthroughSuite ==================== */
(function () {
  'use strict';
  if (window.__V757_BAND8_SUITE_INIT__) return;
  window.__V757_BAND8_SUITE_INIT__ = true;

  function getSt() {
    return (typeof appState !== 'undefined' && appState) || window.appState || {};
  }
  function saveSt() {
    try {
      if (typeof window.saveState === 'function') window.saveState();
      else if (typeof saveState === 'function') saveState();
      if (typeof updateHeaderAndKPIs === 'function') updateHeaderAndKPIs();
    } catch (e) {}
  }
  function awardXpOnce(key, amount, label) {
    const st = getSt();
    if (!st.completedItems || typeof st.completedItems !== 'object') st.completedItems = {};
    if (st.completedItems[key]) return false;
    // v79.0: dùng bộ cộng XP chuẩn (ngày theo giờ địa phương + cập nhật Chuỗi ngày học)
    if (typeof awardUniqueCompletion === 'function') {
      const okV79 = awardUniqueCompletion(key, amount, label || 'Hoàn thành bài', false);
      if (typeof window.refreshBeginnerUXV756 === 'function') { try { window.refreshBeginnerUXV756(); } catch (e) {} }
      return okV79;
    }
    st.completedItems[key] = true;
    try {
      if (typeof addXp === 'function') {
        addXp(amount, label || 'Hoàn thành bài v75.7');
      } else {
        st.xp = (Number(st.xp) || 0) + amount;
        const today = (typeof getLocalDateStr === 'function') ? getLocalDateStr() : new Date().toISOString().slice(0, 10);
        try { if (typeof touchStudyStreak === 'function') touchStudyStreak(); } catch (e) {}
        if (!st.dailyXp || typeof st.dailyXp !== 'object') st.dailyXp = { date: today, xp: 0 };
        if (st.dailyXp.date !== today) st.dailyXp = { date: today, xp: 0 };
        st.dailyXp.xp = (Number(st.dailyXp.xp) || 0) + amount;
      }
    } catch (e) {}
    saveSt();
    if (typeof window.refreshBeginnerUXV756 === 'function') {
      try { window.refreshBeginnerUXV756(); } catch (e) {}
    }
    return true;
  }
  function pushErrorToSrs(entry) {
    const st = getSt();
    if (!Array.isArray(st.errorLog)) st.errorLog = [];
    const exists = st.errorLog.some(x => x && x.id === entry.id);
    if (!exists) {
      st.errorLog.unshift({
        id: entry.id,
        skill: entry.skill || 'Reading',
        type: entry.type || 'Band 8.0+ Drill',
        prompt: entry.prompt || '',
        userAns: entry.userAns || '(chưa nhập)',
        correctAns: entry.correctAns || '',
        explain: entry.explain || '',
        resolved: false,
        createdAt: Date.now()
      });
      saveSt();
      if (typeof window.__refreshErrorSrsV64 === 'function') {
        try { window.__refreshErrorSrsV64(); } catch (e) {}
      }
      if (typeof showToast === 'function') showToast('📌 Đã lưu câu sai vào Sổ lỗi SRS (ôn lại theo lịch 1–3–7–14 ngày).', 'info');
    } else if (typeof showToast === 'function') {
      showToast('Câu này đã có sẵn trong Sổ lỗi SRS của bạn.', 'info');
    }
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function speakSlow(text, rate) {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text || ''));
        const st = getSt();
        u.lang = st.preferredAccent || st.ttsAccent || 'en-GB';
        u.rate = rate || 0.78;
        (window.safeSpeakUtteranceV843 ? window.safeSpeakUtteranceV843(u) : window.speechSynthesis.speak(u));
      }
    } catch (e) {}
  }

  // =========================================================================
  // PILLAR 1: 4 BAND 7.5-8.5+ READING KILLER DRILLS
  // =========================================================================
  const READING_KILLER_DRILLS_V757 = {
    matchingInfo: {
      title: '6. Matching Information — Định vị Chi tiết Ẩn (Band 7.5–8.5+)',
      subtitle: 'Khác với Matching Headings (ý chính cả đoạn), Matching Information thường giấu 1 chi tiết nhỏ ở giữa hoặc cuối đoạn và đổi toàn bộ từ vựng (Paraphrase).',
      items: [
        {
          id: 'r8_mi_1',
          topic: 'Urban Heat Islands & Cool Pavements',
          paragraphs: [
            { label: 'A', text: 'Asphalt absorbs up to 90 percent of incoming solar radiation, raising nighttime city temperatures by as much as 4°C compared with surrounding rural farmland.' },
            { label: 'B', text: 'In Phoenix, municipal engineers coated 58 kilometres of residential roads with a grey titanium-dioxide sealant; surface sensors recorded a 6°C drop at midday.' },
            { label: 'C', text: 'However, pedestrian comfort did not improve uniformly: because reflective surfaces bounced ultraviolet rays upward, walkers experienced higher heat load at chest height on shadeless avenues.' },
            { label: 'D', text: 'Planners now advocate pairing high-albedo coatings with street-tree canopies rather than treating reflective paint as a standalone silver bullet.' }
          ],
          statement: 'Tìm đoạn chứa: "một tác dụng phụ ngoài ý muốn lên người đi bộ do ánh nắng bị hắt ngược lên"',
          ans: 'C',
          explain: 'Đoạn C dùng "bounced ultraviolet rays upward" (= hắt ngược lên) và "walkers experienced higher heat load" (= tác dụng phụ lên người đi bộ). Bẫy: Đoạn B nói về thí nghiệm ở Phoenix nhưng chỉ nêu kết quả mặt đường giảm nhiệt.'
        },
        {
          id: 'r8_mi_2',
          topic: 'Polynesian Non-Instrument Wayfinding',
          paragraphs: [
            { label: 'A', text: 'Long before magnetic compasses reached the Pacific, Polynesian navigators crossed thousands of kilometres of open ocean in double-hulled canoes.' },
            { label: 'B', text: 'Rather than relying on stars alone—which disappear under tropical storms—wayfinders lay flat against the hull to feel subtle pitch-and-roll rhythms created when ocean swells refracted around unseen atolls.' },
            { label: 'C', text: 'By the mid-twentieth century, colonial schooling and motorised vessels had reduced master navigators to fewer than a dozen elders across Micronesia.' },
            { label: 'D', text: 'In 1976, the replica canoe Hokulea sailed from Hawaii to Tahiti without modern instruments, proving the system was deliberate science rather than accidental drift.' }
          ],
          statement: 'Tìm đoạn chứa: "lý do khiến đội ngũ hoa tiêu truyền thống suy giảm nghiêm trọng trong thế kỷ 20"',
          ans: 'C',
          explain: 'Đoạn C nêu rõ 2 nguyên nhân ("colonial schooling and motorised vessels") khiến số lượng hoa tiêu giảm xuống dưới 12 người ("fewer than a dozen elders").'
        },
        {
          id: 'r8_mi_3',
          topic: 'Mycelium-Based Packaging Materials',
          paragraphs: [
            { label: 'A', text: 'Fungal mycelium—the root-like web beneath mushrooms—binds agricultural husks such as hemp and sawdust into lightweight protective blocks within seven days.' },
            { label: 'B', text: 'Once baked in low-temperature ovens to halt biological growth, the finished foam decomposes in backyard soil in roughly 45 days, leaving zero microplastics.' },
            { label: 'C', text: 'Despite environmental appeal, large electronics brands remain cautious because mycelium absorbs ambient moisture during humid sea voyages unless sealed with costly plant waxes.' },
            { label: 'D', text: 'Several European startups are experimenting with genetically selected strains whose denser outer skins resist water vapour naturally.' }
          ],
          statement: 'Tìm đoạn chứa: "rào cản thương mại khi vận chuyển hàng hóa qua đường biển có độ ẩm cao"',
          ans: 'C',
          explain: 'Đoạn C nói rõ lý do các hãng điện tử còn e ngại ("remain cautious"): hút ẩm trong chuyến tàu biển ẩm ướt ("absorbs ambient moisture during humid sea voyages").'
        },
        {
          id: 'r8_mi_4',
          topic: 'Circadian Chronobiology in Hospitals',
          paragraphs: [
            { label: 'A', text: 'Intensive care units traditionally keep fluorescent lights burning round the clock so nurses can monitor patients continuously.' },
            { label: 'B', text: 'Yet disrupting melatonin cycles elevates delirium rates and slows tissue repair, adding an average of 1.8 days to post-surgical stays.' },
            { label: 'C', text: 'A Copenhagen neurology ward installed tunable LED ceilings that mimic dawn blue wavelengths at 7 a.m. and shift to amber tones after dusk.' },
            { label: 'D', text: 'Interestingly, staff initially feared the dim amber setting would hinder chart reading, yet error logs showed no rise in medication mistakes over twelve months.' }
          ],
          statement: 'Tìm đoạn chứa: "một lo ngại ban đầu của nhân viên y tế nhưng thực tế không xảy ra"',
          ans: 'D',
          explain: 'Đoạn D: "staff initially feared ... would hinder chart reading" (= lo ngại ban đầu), "yet error logs showed no rise in medication mistakes" (= thực tế không xảy ra).'
        },
        {
          id: 'r8_mi_5',
          topic: 'Algorithmic Screening in Recruitment',
          paragraphs: [
            { label: 'A', text: 'Multinational employers facing thousands of online applications per vacancy increasingly deploy machine-learning filters to rank CVs within seconds.' },
            { label: 'B', text: 'When trained on a decade of past hiring records from male-dominated departments, one prototype downgraded resumes containing phrases such as "women’s chess club captain".' },
            { label: 'C', text: 'Removing explicit gender labels failed to eliminate the skew because zip codes, hobby lists and wording styles acted as statistical proxies.' },
            { label: 'D', text: 'Labour economists recommend auditing algorithms against blind human shortlists twice a year rather than abandoning automation altogether.' }
          ],
          statement: 'Tìm đoạn chứa: "giải thích vì sao chỉ xóa thông tin giới tính vẫn không giải quyết được thiên vị"',
          ans: 'C',
          explain: 'Đoạn C dùng "Removing explicit gender labels failed to eliminate the skew" vì các yếu tố gián tiếp đóng vai trò "statistical proxies" (biến đại diện ngầm).'
        }
      ]
    },

    diagram: {
      title: '7. Diagram / Flowchart Completion — Hoàn thiện Sơ đồ SVG (NO MORE THAN TWO WORDS)',
      subtitle: 'Kỹ năng cốt lõi: Đọc trình tự mũi tên từ đầu vào → đầu ra, xác định loại từ cần điền (Danh từ/Cụm danh từ) và chép đúng từ gốc trong bài (tối đa 2 từ).',
      sets: [
        {
          id: 'r8_dg_1',
          name: 'Sơ đồ 1: Nhà máy Khử mặn Nước biển Thẩm thấu ngược (Reverse Osmosis)',
          limitText: 'NO MORE THAN TWO WORDS',
          passage: 'Seawater desalination begins when ocean water is drawn through a submerged intake screen designed to block seaweed and marine life. Next, the water passes through a multi-layer sand filter that removes suspended silt and microscopic algae. To overcome natural osmotic pressure, a high-pressure pump accelerates the pre-treated seawater toward cylinders containing semi-permeable membranes. While pure freshwater passes through these pores to reach a storage tank, the leftover concentrated brine is routed into an energy recovery turbine, which recaptures hydraulic force to cut electricity demand by up to 40 percent.',
          svgHtml: '<svg viewBox="0 0 760 215" class="w-full h-auto" role="img" aria-label="Reverse Osmosis Desalination Diagram"><rect x="10" y="55" width="120" height="62" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="70" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">1. Intake Screen</text><text x="70" y="100" text-anchor="middle" font-size="10" fill="#1e40af">Blocks [Q1]</text><line x1="130" y1="86" x2="162" y2="86" stroke="#475569" stroke-width="2.5"/><polygon points="162,81 172,86 162,91" fill="#475569"/><rect x="172" y="55" width="128" height="62" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="236" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">2. [Q2]</text><text x="236" y="100" text-anchor="middle" font-size="10" fill="#b45309">Removes silt &amp; algae</text><line x1="300" y1="86" x2="332" y2="86" stroke="#475569" stroke-width="2.5"/><polygon points="332,81 342,86 332,91" fill="#475569"/><rect x="342" y="55" width="126" height="62" rx="10" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="405" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#312e81">3. High-Pressure</text><text x="405" y="100" text-anchor="middle" font-size="10" fill="#3730a3">Pump → Membranes</text><line x1="468" y1="74" x2="515" y2="44" stroke="#059669" stroke-width="2.5"/><polygon points="512,40 523,39 517,49" fill="#059669"/><rect x="525" y="16" width="215" height="48" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="632" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Pure Freshwater → [Q3]</text><text x="632" y="54" text-anchor="middle" font-size="10" fill="#047857">(Ready for city supply)</text><line x1="468" y1="100" x2="515" y2="145" stroke="#e11d48" stroke-width="2.5"/><polygon points="511,148 522,151 518,140" fill="#e11d48"/><rect x="525" y="128" width="215" height="66" rx="10" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/><text x="632" y="152" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">Leftover [Q4] → Turbine</text><text x="632" y="170" text-anchor="middle" font-size="10" fill="#be123c">Recaptures hydraulic force</text><text x="632" y="184" text-anchor="middle" font-size="10" fill="#be123c">(Cuts power use 40%)</text></svg>',
          blanks: [
            { id: 'dg1_1', label: 'Q1: Intake screen blocks seaweed and _____', accepted: ['marine life'], explain: 'Bài viết ghi "designed to block seaweed and marine life" (đúng 2 từ).' },
            { id: 'dg1_2', label: 'Q2: Multi-layer _____ removes silt & algae', accepted: ['sand filter'], explain: 'Bài viết ghi "passes through a multi-layer sand filter" (2 từ).' },
            { id: 'dg1_3', label: 'Q3: Pure freshwater reaches a _____', accepted: ['storage tank'], explain: 'Bài viết ghi "to reach a storage tank" (2 từ).' },
            { id: 'dg1_4', label: 'Q4: Leftover _____ goes to energy recovery turbine', accepted: ['concentrated brine', 'brine'], explain: 'Bài viết ghi "leftover concentrated brine is routed into an energy recovery turbine" (tối đa 2 từ).' }
          ]
        },
        {
          id: 'r8_dg_2',
          name: 'Sơ đồ 2: Hệ thống Thủy điện Tích năng (Pumped-Storage Hydro)',
          limitText: 'NO MORE THAN TWO WORDS',
          passage: 'Pumped-storage stations act like giant rechargeable batteries for renewable grids. During sunny afternoons when solar electricity is cheap and abundant, electric pumps push water uphill from a lower reservoir into an upper basin. When evening electricity demand peaks, sluice gates open so gravity drives water downward through a reinforced steel tunnel known as a penstock. At the base, rushing water spins a reversible turbine connected to a generator, feeding instant power into transmission lines within ninety seconds.',
          svgHtml: '<svg viewBox="0 0 760 205" class="w-full h-auto" role="img" aria-label="Pumped Storage Hydroelectric Diagram"><rect x="20" y="22" width="165" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="102" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Upper Basin</text><text x="102" y="64" text-anchor="middle" font-size="10" fill="#1e40af">Filled during [Q5]</text><path d="M185 52 L310 112" stroke="#0284c7" stroke-width="5" fill="none"/><text x="278" y="66" text-anchor="middle" font-size="10" font-weight="800" class="svg-lbl" fill="#0f172a">Steel tunnel: [Q6]</text><rect x="310" y="96" width="165" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="392" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">[Q7]</text><text x="392" y="142" text-anchor="middle" font-size="10" fill="#b45309">+ Generator (90s startup)</text><line x1="475" y1="126" x2="555" y2="126" stroke="#059669" stroke-width="2.5"/><polygon points="555,121 565,126 555,131" fill="#059669"/><rect x="568" y="98" width="170" height="56" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="2"/><text x="653" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Power → [Q8]</text><text x="653" y="140" text-anchor="middle" font-size="10" fill="#047857">Peak evening demand</text></svg>',
          blanks: [
            { id: 'dg2_1', label: 'Q5: Water pumped uphill during _____', accepted: ['sunny afternoons', 'afternoons'], explain: 'Bài viết ghi "During sunny afternoons when solar electricity is cheap..." (2 từ).' },
            { id: 'dg2_2', label: 'Q6: Reinforced steel tunnel known as a _____', accepted: ['penstock'], explain: 'Bài viết ghi "reinforced steel tunnel known as a penstock" (1 từ).' },
            { id: 'dg2_3', label: 'Q7: Water spins a _____ connected to generator', accepted: ['reversible turbine', 'turbine'], explain: 'Bài viết ghi "spins a reversible turbine connected to a generator" (2 từ).' },
            { id: 'dg2_4', label: 'Q8: Feeds instant power into _____', accepted: ['transmission lines'], explain: 'Bài viết ghi "feeding instant power into transmission lines" (2 từ).' }
          ]
        }
      ]
    },

    shortAnswer: {
      title: '8. Short Answer Questions — Trả lời Ngắn giới hạn từ (Band 7.5–8.5+)',
      subtitle: 'Quy tắc sống còn: Bắt buộc kiểm đếm đúng giới hạn từ (NO MORE THAN TWO WORDS AND/OR A NUMBER) và chép chính xác từ trong đoạn gốc — không tự chế thêm mạo từ thừa.',
      items: [
        {
          id: 'r8_sa_1',
          limit: 2,
          limitLabel: 'NO MORE THAN TWO WORDS',
          passage: 'Although medieval glassmakers in Venice guarded their recipes under penalty of death, their celebrated cristallo owed its clarity mainly to soda ash imported from Levantine coastal plants.',
          question: 'Which imported ingredient gave Venetian cristallo its transparency?',
          accepted: ['soda ash'],
          explain: 'Đáp án chuẩn là "soda ash" (2 từ). Nếu viết "the soda ash" (3 từ) sẽ bị tính SAI vì vượt quá giới hạn 2 từ!'
        },
        {
          id: 'r8_sa_2',
          limit: 2,
          limitLabel: 'NO MORE THAN ONE WORD AND/OR A NUMBER',
          passage: 'Field ornithologists tagged 240 Arctic terns in Greenland and discovered that individual birds logged an average round-trip migration of 71,000 kilometres each year, nearly double earlier estimates.',
          question: 'How far do Arctic terns travel on average in a single annual round trip?',
          accepted: ['71,000 kilometres', '71000 kilometres', '71,000 km', '71000 km'],
          explain: 'Chuẩn định dạng số + 1 từ: "71,000 kilometres" (hoặc 71,000 km). Không nhầm với số 240 (số chim gắn thẻ).'
        },
        {
          id: 'r8_sa_3',
          limit: 2,
          limitLabel: 'NO MORE THAN TWO WORDS',
          passage: 'When acoustic engineers renovated the concert hall in 2019, they replaced plush velvet curtains with angled birch panels so high-frequency violin overtones would reach upper balconies cleanly.',
          question: 'What material replaced the velvet curtains during the 2019 renovation?',
          accepted: ['birch panels', 'angled birch'],
          explain: '"birch panels" (2 từ). Bẫy: "angled birch panels" có 3 từ nên bị loại ngay bởi giới hạn NO MORE THAN TWO WORDS!'
        },
        {
          id: 'r8_sa_4',
          limit: 2,
          limitLabel: 'NO MORE THAN TWO WORDS',
          passage: 'Deep-sea hydrothermal vents support thriving ecosystems without sunlight; instead of photosynthesis, resident bacteria derive chemical energy by oxidising hydrogen sulphide escaping from crustal fissures.',
          question: 'Which chemical compound provides energy for bacteria near hydrothermal vents?',
          accepted: ['hydrogen sulphide', 'hydrogen sulfide'],
          explain: '"hydrogen sulphide" (2 từ) — chép nguyên văn từ bài đọc (chấp nhận cả chính tả Anh-Mỹ sulfide).'
        },
        {
          id: 'r8_sa_5',
          limit: 2,
          limitLabel: 'NO MORE THAN TWO WORDS',
          passage: 'Early bicycle designers struggled with bone-rattling iron rims until Scottish veterinarian John Dunlop wrapped a garden hose around his son’s tricycle wheel, inventing the pneumatic tyre in 1888.',
          question: 'What everyday household item did John Dunlop use for his first tyre prototype?',
          accepted: ['garden hose'],
          explain: '"garden hose" (2 từ). Không viết "a garden hose" (3 từ).'
        },
        {
          id: 'r8_sa_6',
          limit: 2,
          limitLabel: 'NO MORE THAN TWO WORDS',
          passage: 'In drought-prone parts of Chile, coastal communities harvest drinking water by stretching fine polypropylene mesh across hillsides to intercept droplets from dense morning fog known locally as camanchaca.',
          question: 'What weather phenomenon supplies the moisture collected by the hillside mesh?',
          accepted: ['morning fog', 'dense fog', 'camanchaca', 'fog'],
          explain: '"morning fog" (2 từ) hoặc tên địa phương "camanchaca" (1 từ). Đều nằm trong giới hạn tối đa 2 từ.'
        }
      ]
    },

    chooseTwo: {
      title: '9. Multiple Choice: Choose TWO Letters (A–E) — Diệt bẫy 3 phương án nhiễu',
      subtitle: 'Trong đề thi thật, chọn đúng cả 2 đáp án mới ăn trọn 2 điểm. Hãy gạch loại từng phương án sai (nói quá mức / ngược nhân quả / không nhắc tới) trước khi chốt.',
      items: [
        {
          id: 'r8_c2_1',
          passage: 'Remote work initially reduced commuter emissions by 18 percent in major capitals. Yet longitudinal household surveys reveal two counterbalancing effects: employees living further from city centres take longer non-work car errands during weekdays, and heating individual homes throughout winter days consumes substantially more gas than warming a single shared office floor. Meanwhile, public transit agencies suffered revenue shortfalls, though cycling infrastructure budgets actually expanded.',
          question: 'Choose TWO factors that offset the initial drop in commuter emissions:',
          opts: [
            { k: 'A', t: 'Higher fuel taxes introduced by municipal governments.' },
            { k: 'B', t: 'Extra weekday driving for personal errands from outer suburbs.' },
            { k: 'C', t: 'Greater daytime energy use to heat separate residences in winter.' },
            { k: 'D', t: 'Reduced investment in urban cycling lanes.' },
            { k: 'E', t: 'Employees flying more frequently to attend annual conferences.' }
          ],
          ans: ['B', 'C'],
          explain: 'Đúng: B ("longer non-work car errands during weekdays") & C ("heating individual homes throughout winter days consumes substantially more gas"). Loại: A & E (không nhắc tới), D (ngược bài: cycling budgets expanded).'
        },
        {
          id: 'r8_c2_2',
          passage: 'Seagrass meadows cover less than 0.2 percent of the seafloor yet sequester carbon up to 35 times faster per hectare than tropical rainforests. Unlike terrestrial trees, whose carbon is released during wildfires, seagrass locks organic matter in oxygen-poor seabed sediment for millennia. However, coastal dredging and fertiliser runoff from inland farms have wiped out nearly a third of global meadows since 1980.',
          question: 'Choose TWO threats currently destroying seagrass meadows according to the passage:',
          opts: [
            { k: 'A', t: 'Underwater volcanic wildfires.' },
            { k: 'B', t: 'Sediment disturbance caused by coastal dredging.' },
            { k: 'C', t: 'Agricultural nutrients washing off inland farms.' },
            { k: 'D', t: 'Competition from fast-growing tropical rainforests.' },
            { k: 'E', t: 'Commercial harvesting of seagrass for human food.' }
          ],
          ans: ['B', 'C'],
          explain: 'Đúng: B ("coastal dredging") & C ("fertiliser runoff from inland farms"). Loại: A (cháy rừng chỉ nói cho cây trên cạn), D & E (không có trong bài).'
        },
        {
          id: 'r8_c2_3',
          passage: 'When psychologists compared handwritten lecture notes with laptop transcripts, typists captured significantly more verbatim words. Paradoxically, longhand note-takers outperformed laptop users on conceptual synthesis questions a week later. Because writing by hand is slower, students are forced to summarise ideas in their own words immediately, deepening memory encoding; laptops, by contrast, invite mindless transcription and frequent browser distractions.',
          question: 'Choose TWO reasons why handwritten notes improved conceptual exam scores:',
          opts: [
            { k: 'A', t: 'Handwriters recorded every word spoken by the lecturer.' },
            { k: 'B', t: 'Slower writing speed compelled active paraphrasing on the spot.' },
            { k: 'C', t: 'Paper notebooks avoided multitasking distractions from web browsers.' },
            { k: 'D', t: 'Lecturers spoke more slowly when students used pens.' },
            { k: 'E', t: 'Students reviewed handwritten pages twice as often before exams.' }
          ],
          ans: ['B', 'C'],
          explain: 'Đúng: B ("forced to summarise ideas in their own words immediately") & C (tránh "frequent browser distractions"). Loại: A (ngược — typists mới chép nguyên văn), D & E (không nhắc).'
        },
        {
          id: 'r8_c2_4',
          passage: 'Vertical indoor farms grow leafy greens using 95 percent less water than open fields and require zero chemical pesticides because insects cannot breach sealed grow rooms. Nevertheless, economists caution that high electricity bills for artificial LED lighting make staple calorie crops like wheat and rice financially unviable indoors; at present, vertical farms thrive mainly on perishable herbs sold near wealthy metropolitan markets.',
          question: 'Choose TWO advantages of vertical indoor farms mentioned by the writer:',
          opts: [
            { k: 'A', t: 'Dramatically lower water consumption than conventional farming.' },
            { k: 'B', t: 'Ability to produce cheap wheat and rice year-round.' },
            { k: 'C', t: 'Elimination of chemical pesticide sprays inside sealed rooms.' },
            { k: 'D', t: 'Negligible electricity costs due to modern LED technology.' },
            { k: 'E', t: 'Higher vitamin levels than all outdoor crops.' }
          ],
          ans: ['A', 'C'],
          explain: 'Đúng: A ("95 percent less water") & C ("zero chemical pesticides"). Loại: B & D (ngược hoàn toàn với cảnh báo chi phí điện cao & không trồng được lúa mì/gạo), E (không nhắc).'
        },
        {
          id: 'r8_c2_5',
          passage: 'Ancient Roman concrete harbours have survived two millennia of saltwater pounding, whereas modern Portland cement often cracks within decades. Materials scientists recently found that Romans mixed quicklime at high temperatures, leaving tiny white lime clasts throughout the mortar. Whenever hairline fissures form and seawater seeps in, these lime pockets dissolve and recrystallise to seal the crack automatically. Adding volcanic ash from Pozzuoli also strengthened the mineral bonds.',
          question: 'Choose TWO features that explain the exceptional durability of Roman marine concrete:',
          opts: [
            { k: 'A', t: 'Reinforcement with stainless steel rods inside harbour walls.' },
            { k: 'B', t: 'Self-healing lime clasts that dissolve to fill microscopic cracks.' },
            { k: 'C', t: 'Incorporation of volcanic ash that fortified mineral bonding.' },
            { k: 'D', t: 'Regular resurfacing of harbours every twenty years.' },
            { k: 'E', t: 'Use of modern Portland cement blended with freshwater.' }
          ],
          ans: ['B', 'C'],
          explain: 'Đúng: B ("lime pockets dissolve and recrystallise to seal the crack automatically") & C ("Adding volcanic ash... strengthened the mineral bonds"). Loại: A, D, E (sai/không có trong bài).'
        }
      ]
    }
  };

  let activeKillerKeyV757 = null;

  function updateReadingV757ProgressPill() {
    const pill = document.getElementById('readingV757ProgressPill');
    if (!pill) return;
    const st = getSt();
    const map = (st.v757ReadDrills && typeof st.v757ReadDrills === 'object') ? st.v757ReadDrills : {};
    const keys = ['matchingInfo', 'diagram', 'shortAnswer', 'chooseTwo'];
    const passed = keys.filter(k => Number(map[k]) >= 80).length;
    pill.textContent = passed + ' / 4 bộ đạt ≥ 80%';
    pill.className = passed === 4
      ? 'px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold'
      : 'px-2.5 py-0.5 rounded-full bg-white border border-indigo-200 text-[11px] font-extrabold text-indigo-800';
  }

  function hideReadingV757KillerStage() {
    activeKillerKeyV757 = null;
    document.getElementById('readingV757KillerStage')?.classList.add('hidden');
    document.getElementById('readingDrillContent')?.classList.remove('hidden');
    document.querySelectorAll('.r-drill-v757-tab').forEach(b => {
      b.className = 'r-drill-v757-tab px-3 py-1.5 rounded-lg bg-white border border-indigo-200 text-indigo-900 hover:bg-indigo-100 text-xs font-extrabold transition-colors';
    });
  }
  window.hideReadingV757KillerStage = hideReadingV757KillerStage;

  function normText(s) {
    return String(s || '').toLowerCase().replace(/[.,!?;:'"()\-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function renderReadingKillerDrillV757(key) {
    const stage = document.getElementById('readingV757KillerStage');
    const oldBox = document.getElementById('readingDrillContent');
    if (!stage) return;
    activeKillerKeyV757 = key;

    // Deactivate classic 1-5 tabs & highlight active 6-9 tab
    document.querySelectorAll('.r-drill-tab').forEach(x => {
      x.className = 'r-drill-tab px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold';
    });
    document.querySelectorAll('.r-drill-v757-tab').forEach(b => {
      const on = b.dataset.rdrillV757 === key;
      b.className = on
        ? 'r-drill-v757-tab px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-extrabold shadow-xs transition-colors'
        : 'r-drill-v757-tab px-3 py-1.5 rounded-lg bg-white border border-indigo-200 text-indigo-900 hover:bg-indigo-100 text-xs font-extrabold transition-colors';
    });

    if (oldBox) oldBox.classList.add('hidden');
    stage.classList.remove('hidden');

    const data = READING_KILLER_DRILLS_V757[key];
    if (!data) return;

    const headerHtml =
      '<div class="v757-inner-box rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-2">' +
        '<div>' +
          '<h4 class="text-sm font-extrabold text-slate-900">' + esc(data.title) + '</h4>' +
          '<p class="text-xs text-slate-600 mt-0.5">' + esc(data.subtitle) + '</p>' +
        '</div>' +
        '<span id="r757LiveScoreBadge" class="hidden px-3 py-1 rounded-full text-xs font-extrabold"></span>' +
      '</div>';

    let bodyHtml = '';

    if (key === 'matchingInfo') {
      bodyHtml = data.items.map((it, idx) =>
        '<div class="v757-subcard rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="text-xs font-extrabold text-indigo-700 uppercase">Bài ' + (idx + 1) + '/5 • ' + esc(it.topic) + '</span>' +
            '<span class="text-[11px] font-bold text-slate-400">Chọn đoạn A / B / C / D</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">' +
            it.paragraphs.map(p =>
              '<div class="v757-inner-box rounded-lg border border-slate-200 bg-slate-50/80 p-2.5 leading-relaxed">' +
                '<strong class="inline-block px-1.5 py-0.5 rounded bg-slate-900 text-white text-[10px] mr-1.5">' + p.label + '</strong>' + esc(p.text) +
              '</div>'
            ).join('') +
          '</div>' +
          '<p class="text-xs sm:text-sm font-extrabold text-slate-900 pt-1">' + esc(it.statement) + '</p>' +
          '<div class="flex flex-wrap gap-2">' +
            ['A', 'B', 'C', 'D'].map(ltr =>
              '<label class="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-indigo-400 text-xs font-extrabold">' +
                '<input type="radio" name="r757_mi_' + it.id + '" value="' + ltr + '" class="accent-indigo-600"> Đoạn ' + ltr +
              '</label>'
            ).join('') +
          '</div>' +
          '<div id="r757_fb_' + it.id + '" class="hidden rounded-lg p-2.5 text-xs"></div>' +
        '</div>'
      ).join('');
    } else if (key === 'diagram') {
      bodyHtml = data.sets.map(set =>
        '<div class="v757-subcard rounded-xl border border-slate-200 bg-white p-4 space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<h5 class="text-sm font-extrabold text-slate-900">' + esc(set.name) + '</h5>' +
            '<span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-extrabold">' + esc(set.limitText) + '</span>' +
          '</div>' +
          '<div class="v757-svg-wrap rounded-xl border border-slate-200 bg-slate-50 p-3 overflow-x-auto">' + set.svgHtml + '</div>' +
          '<div class="v757-inner-box rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm text-slate-700 leading-relaxed"><strong>Đoạn mô tả quy trình:</strong> ' + esc(set.passage) + '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
            set.blanks.map(b =>
              '<div class="v757-inner-box rounded-lg border border-slate-200 bg-white p-3 space-y-1.5">' +
                '<label for="r757_inp_' + b.id + '" class="block text-xs font-bold text-slate-800">' + esc(b.label) + '</label>' +
                '<input id="r757_inp_' + b.id + '" type="text" placeholder="Tối đa 2 từ..." class="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500">' +
                '<div id="r757_fb_' + b.id + '" class="hidden text-[11px] rounded-md p-2"></div>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</div>'
      ).join('');
    } else if (key === 'shortAnswer') {
      bodyHtml = data.items.map((it, idx) =>
        '<div class="v757-subcard rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="text-xs font-extrabold text-indigo-700">Câu ' + (idx + 1) + '/6</span>' +
            '<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-extrabold">' + esc(it.limitLabel) + '</span>' +
          '</div>' +
          '<p class="v757-inner-box rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">' + esc(it.passage) + '</p>' +
          '<label for="r757_inp_' + it.id + '" class="block text-xs sm:text-sm font-extrabold text-slate-900">' + esc(it.question) + '</label>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<input id="r757_inp_' + it.id + '" data-word-limit="' + it.limit + '" type="text" placeholder="Nhập đáp án ngắn (chép đúng từ trong bài)..." class="flex-1 min-w-[220px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-900">' +
            '<span id="r757_wc_' + it.id + '" class="text-[11px] font-bold text-slate-500">0 / ' + it.limit + ' từ</span>' +
          '</div>' +
          '<div id="r757_fb_' + it.id + '" class="hidden rounded-lg p-2.5 text-xs"></div>' +
        '</div>'
      ).join('');
    } else if (key === 'chooseTwo') {
      bodyHtml = data.items.map((it, idx) =>
        '<div class="v757-subcard rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="text-xs font-extrabold text-indigo-700">Bộ ' + (idx + 1) + '/5 • Chọn ĐÚNG 2 phương án</span>' +
            '<span id="r757_c2cnt_' + it.id + '" class="text-[11px] font-bold text-slate-500">Đã chọn: 0 / 2</span>' +
          '</div>' +
          '<p class="v757-inner-box rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs sm:text-sm text-slate-700 leading-relaxed">' + esc(it.passage) + '</p>' +
          '<p class="text-xs sm:text-sm font-extrabold text-slate-900">' + esc(it.question) + '</p>' +
          '<div class="space-y-1.5">' +
            it.opts.map(o =>
              '<label class="cursor-pointer flex items-start gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/70 hover:border-indigo-400 text-xs sm:text-sm">' +
                '<input type="checkbox" name="r757_c2_' + it.id + '" value="' + o.k + '" class="mt-0.5 accent-indigo-600">' +
                '<span><strong>' + o.k + '.</strong> ' + esc(o.t) + '</span>' +
              '</label>'
            ).join('') +
          '</div>' +
          '<div id="r757_fb_' + it.id + '" class="hidden rounded-lg p-2.5 text-xs"></div>' +
        '</div>'
      ).join('');
    }

    stage.innerHTML = headerHtml + bodyHtml +
      '<div class="flex flex-wrap items-center justify-between gap-2 pt-2">' +
        '<button type="button" id="r757CheckDrillBtn" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm">✓ Chấm điểm bộ Drill này</button>' +
        '<button type="button" id="r757ResetDrillBtn" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">↺ Làm lại</button>' +
      '</div>';

    // Live word count for Short Answer
    if (key === 'shortAnswer') {
      data.items.forEach(it => {
        const inp = document.getElementById('r757_inp_' + it.id);
        const wc = document.getElementById('r757_wc_' + it.id);
        if (inp && wc) {
          inp.addEventListener('input', () => {
            const words = inp.value.trim() ? inp.value.trim().split(/\s+/).length : 0;
            wc.textContent = words + ' / ' + it.limit + ' từ';
            wc.className = words > it.limit ? 'text-[11px] font-extrabold text-rose-600' : 'text-[11px] font-bold text-slate-500';
          });
        }
      });
    }

    // Cap Choose TWO to max 2 selections
    if (key === 'chooseTwo') {
      data.items.forEach(it => {
        const boxes = Array.from(stage.querySelectorAll('input[name="r757_c2_' + it.id + '"]'));
        const cntEl = document.getElementById('r757_c2cnt_' + it.id);
        boxes.forEach(cb => {
          cb.addEventListener('change', () => {
            const checked = boxes.filter(x => x.checked);
            if (checked.length > 2) {
              cb.checked = false;
              if (typeof showToast === 'function') showToast('Chỉ được chọn tối đa 2 phương án cho mỗi câu!', 'info');
            }
            const cur = boxes.filter(x => x.checked).length;
            if (cntEl) cntEl.textContent = 'Đã chọn: ' + cur + ' / 2';
          });
        });
      });
    }

    document.getElementById('r757ResetDrillBtn')?.addEventListener('click', () => renderReadingKillerDrillV757(key));
    document.getElementById('r757CheckDrillBtn')?.addEventListener('click', () => gradeReadingKillerDrillV757(key));
  }

  function gradeReadingKillerDrillV757(key) {
    const data = READING_KILLER_DRILLS_V757[key];
    if (!data) return;
    let total = 0;
    let correct = 0;

    function showFb(id, ok, msg, errEntry) {
      const el = document.getElementById('r757_fb_' + id);
      if (!el) return;
      el.classList.remove('hidden');
      el.className = ok
        ? 'rounded-lg p-2.5 text-xs bg-emerald-50 border border-emerald-200 text-emerald-900'
        : 'rounded-lg p-2.5 text-xs bg-rose-50 border border-rose-200 text-rose-900 space-y-1.5';
      el.innerHTML = '<div>' + (ok ? '✅ <strong>Chính xác!</strong> ' : '❌ <strong>Chưa đúng.</strong> ') + esc(msg) + '</div>' +
        (!ok && errEntry ? '<button type="button" data-save-err-v757="' + esc(id) + '" class="px-2.5 py-1 rounded-md bg-white border border-rose-300 text-rose-800 hover:bg-rose-100 text-[11px] font-extrabold">+ Lưu vào Sổ lỗi SRS</button>' : '');
      if (!ok && errEntry) {
        el.querySelector('[data-save-err-v757]')?.addEventListener('click', (e) => {
          pushErrorToSrs(errEntry);
          e.currentTarget.textContent = '✓ Đã lưu vào Sổ lỗi SRS';
          e.currentTarget.disabled = true;
        });
      }
    }

    if (key === 'matchingInfo') {
      data.items.forEach(it => {
        total++;
        const sel = document.querySelector('input[name="r757_mi_' + it.id + '"]:checked');
        const val = sel ? sel.value : '';
        const ok = val === it.ans;
        if (ok) correct++;
        showFb(it.id, ok, 'Đáp án: Đoạn ' + it.ans + '. ' + it.explain, {
          id: 'err_' + it.id, skill: 'Reading', type: 'Matching Information (8.0+)',
          prompt: it.statement, userAns: val ? 'Đoạn ' + val : '(bỏ trống)', correctAns: 'Đoạn ' + it.ans, explain: it.explain
        });
      });
    } else if (key === 'diagram') {
      data.sets.forEach(set => {
        set.blanks.forEach(b => {
          total++;
          const raw = (document.getElementById('r757_inp_' + b.id)?.value || '').trim();
          const wc = raw ? raw.split(/\s+/).length : 0;
          const ok = wc <= 2 && b.accepted.some(a => normText(a) === normText(raw));
          if (ok) correct++;
          const extra = wc > 2 ? ' (⚠️ Vượt quá giới hạn 2 từ!)' : '';
          showFb(b.id, ok, 'Đáp án chuẩn: "' + b.accepted[0] + '".' + extra + ' ' + b.explain, {
            id: 'err_' + b.id, skill: 'Reading', type: 'Diagram Completion (8.0+)',
            prompt: set.name + ' — ' + b.label, userAns: raw || '(bỏ trống)', correctAns: b.accepted[0], explain: b.explain
          });
        });
      });
    } else if (key === 'shortAnswer') {
      data.items.forEach(it => {
        total++;
        const raw = (document.getElementById('r757_inp_' + it.id)?.value || '').trim();
        const wc = raw ? raw.split(/\s+/).length : 0;
        const ok = wc <= it.limit && it.accepted.some(a => normText(a) === normText(raw));
        if (ok) correct++;
        const extra = wc > it.limit ? ' (⚠️ Vượt quá giới hạn ' + it.limit + ' từ!)' : '';
        showFb(it.id, ok, 'Đáp án chuẩn: "' + it.accepted[0] + '".' + extra + ' ' + it.explain, {
          id: 'err_' + it.id, skill: 'Reading', type: 'Short Answer (8.0+)',
          prompt: it.question, userAns: raw || '(bỏ trống)', correctAns: it.accepted[0], explain: it.explain
        });
      });
    } else if (key === 'chooseTwo') {
      data.items.forEach(it => {
        total++;
        const picked = Array.from(document.querySelectorAll('input[name="r757_c2_' + it.id + '"]:checked')).map(x => x.value).sort();
        const target = it.ans.slice().sort();
        const ok = picked.length === 2 && picked[0] === target[0] && picked[1] === target[1];
        if (ok) correct++;
        showFb(it.id, ok, 'Đáp án đúng: ' + target.join(' & ') + '. ' + it.explain, {
          id: 'err_' + it.id, skill: 'Reading', type: 'Choose TWO (8.0+)',
          prompt: it.question, userAns: picked.length ? picked.join(' & ') : '(chưa chọn)', correctAns: target.join(' & '), explain: it.explain
        });
      });
    }

    const pct = total ? Math.round((correct / total) * 100) : 0;
    const st = getSt();
    if (!st.v757ReadDrills || typeof st.v757ReadDrills !== 'object') st.v757ReadDrills = {};
    st.v757ReadDrills[key] = Math.max(Number(st.v757ReadDrills[key]) || 0, pct);
    saveSt();
    updateReadingV757ProgressPill();

    const badge = document.getElementById('r757LiveScoreBadge');
    if (badge) {
      badge.classList.remove('hidden');
      badge.textContent = 'Kết quả: ' + correct + '/' + total + ' (' + pct + '%)';
      badge.className = pct >= 80
        ? 'px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800'
        : 'px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900';
    }
    if (pct >= 80) {
      const gained = awardXpOnce('v757_rdrill_' + key, 15, 'Hoàn thành Reading 8.0+ Drill');
      if (typeof showToast === 'function') {
        showToast(gained ? '🏆 Xuất sắc (' + pct + '%)! +15 XP & Đã ghi nhận vượt bộ Reading 8.0+!' : '🏆 Đạt ' + pct + '% bộ Reading 8.0+!', 'success');
      }
    }
  }

  // =========================================================================
  // PILLAR 2: OFFLINE WEB SPEECH STT PRONUNCIATION CHECKER (PHONICS + SPEAKING A0)
  // =========================================================================
  const CONTRACTIONS = {
    "i'm": 'i am', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
    "can't": 'cannot', "won't": 'will not', "it's": 'it is', "that's": 'that is',
    "there's": 'there is', "we're": 'we are', "they're": 'they are', "you're": 'you are',
    "he's": 'he is', "she's": 'she is', "i've": 'i have', "i'd": 'i would', "i'll": 'i will'
  };

  function tokenizeSpeech(text) {
    let s = String(text || '').toLowerCase().replace(/[’‘]/g, "'");
    Object.keys(CONTRACTIONS).forEach(k => {
      s = s.split(k).join(CONTRACTIONS[k]);
    });
    s = s.replace(/\bcan\s+not\b/g, 'cannot');
    return s.replace(/[^a-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean);
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  function evaluatePronunciation(targetText, spokenText) {
    const rawTargets = String(targetText || '').replace(/[.,!?;:"()]/g, ' ').split(/\s+/).filter(Boolean);
    const spokenTokens = tokenizeSpeech(spokenText);
    const used = new Set();
    const results = [];
    let exactCnt = 0;
    let closeCnt = 0;
    let missingEndingTrap = false;
    let cursor = 0; // Order-preserving lookahead pointer

    rawTargets.forEach(origWord => {
      const cleanArr = tokenizeSpeech(origWord);
      const clean = cleanArr.join('') || origWord.toLowerCase();
      let bestStatus = 'miss';
      let bestIdx = -1;
      const winEnd = Math.min(spokenTokens.length, cursor + 4);

      // 1) Order-preserving exact match in lookahead window
      for (let i = cursor; i < winEnd; i++) {
        if (used.has(i)) continue;
        if (spokenTokens[i] === clean || (cleanArr.length > 1 && cleanArr.every((part, pi) => spokenTokens[i + pi] === part))) {
          bestStatus = 'ok';
          bestIdx = i;
          break;
        }
      }
      // 2) Order-preserving close match in lookahead window
      if (bestStatus !== 'ok') {
        for (let i = cursor; i < winEnd; i++) {
          if (used.has(i)) continue;
          const dist = levenshtein(clean, spokenTokens[i]);
          if ((clean.length >= 4 && dist === 1) || (clean.length >= 7 && dist === 2)) {
            bestStatus = 'close';
            bestIdx = i;
            if (/[sztde]$/.test(clean) && !spokenTokens[i].endsWith(clean.slice(-1))) missingEndingTrap = true;
            break;
          }
        }
      }
      if (bestIdx >= 0) {
        used.add(bestIdx);
        cursor = bestIdx + 1;
      }
      if (bestStatus === 'ok') exactCnt++;
      else if (bestStatus === 'close') closeCnt++;
      results.push({ word: origWord, status: bestStatus });
    });

    const total = Math.max(1, rawTargets.length);
    const score = Math.round(((exactCnt + closeCnt * 0.5) / total) * 100);
    return { score, exactCnt, closeCnt, total, results, missingEndingTrap };
  }

  let _activeSttRec = null;

  function mountPronunciationStt(hostId, cfg) {
    const host = document.getElementById(hostId);
    if (!host || !cfg || !cfg.targetText) return;
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    const st = getSt();
    const doneMap = (st.v757SttDone && st.v757SttDone[cfg.kind]) || {};
    const prevBest = Number(doneMap[cfg.itemId]) || 0;

    host.innerHTML =
      '<div class="v757-stt-box rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 space-y-2.5">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div class="flex items-center gap-1.5">' +
            '<span class="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold">🎤 WEB SPEECH (CẦN MẠNG)</span>' +
            '<span class="text-xs font-extrabold text-indigo-950">' + esc(cfg.label || 'Kiểm tra độ rõ từ (A0–A2)') + '</span>' +
          '</div>' +
          (prevBest > 0 ? '<span class="text-[11px] font-extrabold text-emerald-700">Cao nhất: ' + prevBest + '%</span>' : '') +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          '<button type="button" data-stt-mic="1" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-xs">' +
            (SpeechRec ? '🎙 Bấm nói &amp; Chấm độ rõ từ ngay' : '🎙 Trình duyệt chưa hỗ trợ Web Speech Mic') +
          '</button>' +
          '<span data-stt-status="1" class="text-[11px] font-semibold text-slate-600">' +
            (SpeechRec ? 'Miễn phí (cần kết nối mạng) — kiểm tra độ rõ từng từ theo đúng thứ tự. Lên Band 7.5–8.5+ hãy kết hợp Shadowing &amp; nghe lại bản ghi âm để chỉnh trọng âm/ngữ điệu.' : 'Gợi ý: Mở trên Chrome / Edge / Safari có mạng để dùng micro Web Speech miễn phí.') +
          '</span>' +
        '</div>' +
        '<div data-stt-result="1" class="hidden v757-inner-box rounded-xl border border-slate-200 bg-white p-3 space-y-2"></div>' +
      '</div>';

    const micBtn = host.querySelector('[data-stt-mic]');
    const statusEl = host.querySelector('[data-stt-status]');
    const resEl = host.querySelector('[data-stt-result]');

    function renderEvaluation(transcript) {
      const ev = evaluatePronunciation(cfg.targetText, transcript);
      resEl.classList.remove('hidden');
      const pillsHtml = ev.results.map(r => {
        if (r.status === 'ok') return '<span class="v757-stt-word bg-emerald-100 text-emerald-900">✓ ' + esc(r.word) + '</span>';
        if (r.status === 'close') return '<button type="button" data-stt-play="' + esc(r.word) + '" class="v757-stt-word is-miss bg-amber-100 text-amber-900 border border-amber-300" title="Bấm để nghe phát âm chậm 0.75x">~ ' + esc(r.word) + ' 🔊</button>';
        return '<button type="button" data-stt-play="' + esc(r.word) + '" class="v757-stt-word is-miss bg-rose-100 text-rose-900 border border-rose-300" title="Bấm để nghe phát âm chậm 0.75x">✗ ' + esc(r.word) + ' 🔊</button>';
      }).join('');

      resEl.innerHTML =
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<span class="text-xs font-extrabold ' + (ev.score >= 75 ? 'text-emerald-700' : 'text-amber-800') + '">Độ khớp phát âm: ' + ev.score + '% (' + ev.exactCnt + '/' + ev.total + ' từ rõ chuẩn)</span>' +
          '<span class="text-[11px] text-slate-500">Chạm vào từ màu đỏ/vàng để nghe đọc chậm 0.75x</span>' +
        '</div>' +
        '<div class="flex flex-wrap">' + pillsHtml + '</div>' +
        '<p class="text-[11px] text-slate-500"><strong>Máy nghe được:</strong> "' + esc(transcript) + '"</p>' +
        (ev.missingEndingTrap ? '<p class="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">⚠️ Chú ý bẫy người Việt: Có từ bị rơi âm cuối (-s/-z/-t/-d). Hãy bật rõ âm cuối rồi thử lại!</p>' : '') +
        (cfg.vnHint && ev.score < 85 ? '<p class="text-[11px] text-slate-600">💡 <strong>Nhắc khẩu hình:</strong> ' + esc(cfg.vnHint) + '</p>' : '');

      resEl.querySelectorAll('[data-stt-play]').forEach(b => {
        b.addEventListener('click', () => speakSlow(b.getAttribute('data-stt-play'), 0.74));
      });

      const curSt = getSt();
      if (!curSt.v757SttDone || typeof curSt.v757SttDone !== 'object') curSt.v757SttDone = { phonics: {}, speakingA0: {} };
      if (!curSt.v757SttDone[cfg.kind]) curSt.v757SttDone[cfg.kind] = {};
      curSt.v757SttDone[cfg.kind][cfg.itemId] = Math.max(Number(curSt.v757SttDone[cfg.kind][cfg.itemId]) || 0, ev.score);
      saveSt();

      if (ev.score >= 75) {
        const xpAmt = cfg.kind === 'speakingA0' ? 15 : 10;
        const gained = awardXpOnce('v757_stt_' + cfg.kind + '_' + cfg.itemId, xpAmt, 'Đạt phát âm STT Offline');
        if (gained && typeof showToast === 'function') {
          showToast('🎉 Phát âm rõ ' + ev.score + '%! +' + xpAmt + ' XP!', 'success');
        }
      }
    }

    // Expose programmatic test helper for verification & fallback
    host.__evaluatePronunciationV757 = renderEvaluation;

    micBtn?.addEventListener('click', () => {
      if (!SpeechRec) {
        if (typeof showToast === 'function') showToast('Trình duyệt hiện tại không hỗ trợ Web Speech API. Hãy mở bằng Chrome/Edge/Safari để dùng chấm phát âm micro trực tiếp.', 'info');
        return;
      }
      if (_activeSttRec) {
        try { _activeSttRec.stop(); } catch (e) {}
        _activeSttRec = null;
        micBtn.textContent = '🎙 Bấm nói & Chấm phát âm ngay';
        return;
      }
      try {
        const rec = new SpeechRec();
        const curSt = getSt();
        rec.lang = curSt.preferredAccent || curSt.ttsAccent || 'en-US';
        rec.interimResults = true;
        rec.continuous = false;
        rec.maxAlternatives = 1;
        _activeSttRec = rec;
        let finalTranscript = '';

        micBtn.textContent = '⏹ Đang nghe... (Bấm để dừng)';
        statusEl.textContent = '🎙 Hãy đọc to, chậm và bật rõ âm cuối...';

        rec.onresult = (ev) => {
          let txt = '';
          for (let i = 0; i < ev.results.length; i++) {
            txt += ev.results[i][0].transcript + ' ';
          }
          finalTranscript = txt.trim();
          statusEl.textContent = 'Đang nhận diện: "' + finalTranscript + '"';
        };
        rec.onerror = (err) => {
          _activeSttRec = null;
          micBtn.textContent = '🎙 Thử nói lại';
          statusEl.textContent = 'Không thu được giọng nói (' + (err.error || 'micro bị chặn') + '). Kiểm tra quyền micro rồi thử lại.';
        };
        rec.onend = () => {
          _activeSttRec = null;
          micBtn.textContent = '🎙 Nói lại lượt mới';
          if (finalTranscript) {
            statusEl.textContent = '✓ Đã chấm xong! Xem chi tiết từng từ bên dưới.';
            renderEvaluation(finalTranscript);
          } else {
            statusEl.textContent = 'Chưa nghe thấy giọng nói rõ. Hãy đưa micro lại gần và thử lại.';
          }
        };
        rec.start();
      } catch (e) {
        _activeSttRec = null;
        statusEl.textContent = 'Không thể khởi động nhận diện giọng nói trên thiết bị này.';
      }
    });
  }

  window.PronunciationSttV757 = { mount: mountPronunciationStt, evaluate: evaluatePronunciation };

  // =========================================================================
  // PILLAR 3: WRITING BAND 6.0 -> 7.0 -> 8.0+ ANNOTATED COMPARISON LAB
  // =========================================================================
  const WRITING_BAND_LAB_V757 = [
    {
      id: 'bl_t2_ai',
      task: 2,
      title: 'Task 2 (Opinion) — AI Tools Replacing Human Teachers',
      prompt: 'Some people believe that artificial intelligence tools will eventually replace human teachers in schools. To what extent do you agree or disagree?',
      bands: {
        '6.0': {
          scoreTag: 'Band 6.0 • Mắc lỗi lập luận chung chung & từ sáo rỗng',
          html: '<p><span class="v757-band-hl-err">Nowadays, AI plays a vital role in our modern society.</span> Many people think AI can replace teachers, while others disagree. In my opinion, I partly agree with this view.</p><p>Firstly, AI is very useful because it can give students answers quickly. <span class="v757-band-hl-err">For example, students can ask AI anything at home and get good results.</span> However, AI cannot understand feelings. Teachers can help students when they feel sad or stressed, <span class="v757-band-hl-err">so teachers are very important and cannot be replaced completely.</span></p>',
          critique: [
            'TR (6.0): Mở bài sáo rỗng ("Nowadays... plays a vital role"), lập trường "partly agree" mơ hồ, thiếu giải thích sâu *vì sao* cảm xúc ảnh hưởng tới năng lực học.',
            'LR (6.0): Từ vựng lặp & quá phổ thông ("very useful", "good results", "very important").',
            'GRA (6.0): Chủ yếu câu đơn/ghép cơ bản ("because", "so"), thiếu mệnh đề nhượng bộ và danh từ hóa.'
          ]
        },
        '7.0': {
          scoreTag: 'Band 7.0 • Quan điểm rõ, phát triển ý mạch lạc, từ vựng học thuật chắc',
          html: '<p>While artificial intelligence is transforming how learners access information, I disagree with the view that it will replace classroom teachers.</p><p>Admittedly, <span class="v757-band-hl-mid">adaptive algorithms excel at personalising drills</span> and delivering immediate feedback on grammar or mathematics. Nevertheless, genuine education extends far beyond content delivery. <span class="v757-band-hl-mid">Human educators cultivate social skills, ethical judgment and resilience</span> through live mentorship—qualities that software cannot authentically replicate.</p>',
          critique: [
            'TR (7.0): Lập trường dứt khoát, thừa nhận điểm mạnh của AI (concession) rồi phản biện có cơ sở.',
            'LR (7.0): Dùng cụm tự nhiên chính xác ("adaptive algorithms", "content delivery", "live mentorship").',
            'GRA (7.0): Kiểm soát tốt mệnh đề nhượng bộ ("While...", "Nevertheless...") và dấu gạch ngang nhấn mạnh.'
          ]
        },
        '8.0': {
          scoreTag: 'Band 8.0+ • Tư duy sắc bén, phát triển cơ chế nhân-quả sâu & C2 Precision',
          html: '<p>Although generative AI has rapidly automated routine instruction, predicting the obsolescence of human teachers <span class="v757-band-hl-pro">conflates information transmission with genuine pedagogy</span>. I therefore strongly disagree that algorithms will displace educators.</p><p>Granted, intelligent tutoring platforms can diagnose knowledge gaps at scale and tailor practice exercises to each pupil’s pace. Yet <span class="v757-band-hl-pro">this efficiency addresses only the cognitive surface of learning</span>. When an adolescent loses motivation due to family instability or self-doubt, an algorithm can only issue generic prompts; <span class="v757-band-hl-pro">a perceptive teacher, by contrast, reads subtle body language, recalibrates expectations, and models intellectual curiosity</span>. Rather than rendering teachers redundant, AI is far more likely to free them from administrative drudgery so they can focus on high-value mentoring.</p>',
          critique: [
            'TR (8.5): Chỉ thẳng lõi ngụy biện của đề ("conflates information transmission with genuine pedagogy"), ví dụ cụ thể về tâm lý học sinh và chốt vai trò bổ trợ sắc bén.',
            'CC (8.5): Liên kết bằng logic ý nghĩa ("this efficiency", "by contrast", "Rather than rendering..."), không phụ thuộc máy móc vào "Firstly/Secondly".',
            'LR & GRA (8.5): Collocations C1–C2 cực tự nhiên ("diagnose knowledge gaps at scale", "administrative drudgery", "recalibrates expectations"), cấu trúc đảo/phân từ linh hoạt.'
          ]
        }
      },
      upgrades: [
        { from: 'Nowadays, AI plays a vital role in our modern society.', to: 'Although generative AI has rapidly automated routine instruction...', why: 'Bỏ câu sáo rỗng, vào thẳng trọng tâm đề ngay câu đầu.' },
        { from: 'AI is very useful because it can give answers quickly.', to: 'Intelligent tutoring platforms can diagnose knowledge gaps at scale and tailor exercises.', why: 'Thay tính từ chung chung ("useful") bằng động từ mô tả cơ chế cụ thể.' },
        { from: 'Teachers can help students when they feel sad.', to: 'A perceptive teacher reads subtle body language and recalibrates expectations.', why: 'Biến ý đời thường thành dẫn chứng giàu sắc thái học thuật.' }
      ],
      skeleton: 'Although [automated tool] has rapidly transformed [routine task], predicting that it will replace [human role] conflates [narrow function] with [deeper purpose].\n\nGranted, [concession: what technology does well]. Yet this efficiency addresses only the surface of [issue]. When [concrete human scenario], [human expert], by contrast, [specific irreplaceable action].'
    },
    {
      id: 'bl_t2_traffic',
      task: 2,
      title: 'Task 2 (Problem & Solution) — Worsening Urban Traffic Congestion',
      prompt: 'Traffic congestion in major cities is becoming increasingly severe. What are the main causes of this problem, and what measures can governments take to tackle it?',
      bands: {
        '6.0': {
          scoreTag: 'Band 6.0 • Liệt kê giải pháp chung chung, thiếu cơ chế thực thi',
          html: '<p>Traffic jams are a big problem in many cities today. <span class="v757-band-hl-err">The main reason is that there are too many private cars on the road.</span> People buy cars because public buses are dirty and slow.</p><p>To solve this problem, <span class="v757-band-hl-err">the government should raise public awareness and build more roads.</span> Also, they should make buses better so more people will use them instead of driving.</p>',
          critique: [
            'TR (6.0): Đề xuất "build more roads" thiếu tư duy phản biện (thực tế dễ gây nghịch lý đường rộng thêm → xe đông thêm) và "raise public awareness" quá sáo rỗng.',
            'LR (6.0): Từ vựng đơn giản ("big problem", "dirty and slow", "make buses better").'
          ]
        },
        '7.0': {
          scoreTag: 'Band 7.0 • Phân tích nguyên nhân rõ ràng & giải pháp có tính khả thi',
          html: '<p>Severe gridlock in metropolitan areas stems primarily from <span class="v757-band-hl-mid">underfunded public transit networks coupled with rapid suburban sprawl</span>. Because outer suburbs lack reliable rail links, commuters have little realistic choice but to rely on private vehicles.</p><p>An effective response requires combining disincentives with viable alternatives. Introducing <span class="v757-band-hl-mid">peak-hour congestion charges</span> discourages unnecessary solo driving, provided that the revenue is ring-fenced to expand high-frequency metro lines.</p>',
          critique: [
            'TR (7.0): Gắn kết chặt chẽ giải pháp thu phí giờ cao điểm với việc tái đầu tư tàu điện (không chỉ phạt suông).',
            'LR (7.0): "gridlock", "suburban sprawl", "peak-hour congestion charges", "ring-fenced".'
          ]
        },
        '8.0': {
          scoreTag: 'Band 8.0+ • Mổ xẻ nguyên nhân cấu trúc (Induced Demand) & chính sách đồng bộ',
          html: '<p>Chronic urban gridlock rarely results merely from inadequate road width; rather, it reflects <span class="v757-band-hl-pro">car-centric zoning policies that divorce residential suburbs from employment hubs</span>. Widening motorways frequently backfires through induced demand, as extra lanes swiftly attract additional private vehicles.</p><p>Sustainable relief therefore hinges on a coordinated push-and-pull strategy. On the deterrent side, <span class="v757-band-hl-pro">dynamic congestion pricing calibrated to real-time traffic volume</span> curbs peak-hour car dependency far more equitably than blanket bans. Simultaneously, earmarking those proceeds for dedicated bus rapid transit corridors and mixed-use neighbourhoods ensures that commuters can abandon cars without sacrificing mobility.</p>',
          critique: [
            'TR (8.5): Dùng khái niệm quy hoạch thực tế ("car-centric zoning", "induced demand", "push-and-pull strategy") thuyết phục hoàn toàn giám khảo.',
            'CC & GRA (8.5): Mạch chuyển mượt mà ("rather, it reflects...", "On the deterrent side...", "Simultaneously, earmarking...").'
          ]
        }
      },
      upgrades: [
        { from: 'The main reason is there are too many cars.', to: 'It reflects car-centric zoning policies that divorce suburbs from employment hubs.', why: 'Đi vào gốc rễ quy hoạch thay vì nói điều hiển nhiên.' },
        { from: 'Governments should raise public awareness and build more roads.', to: 'Sustainable relief hinges on dynamic congestion pricing earmarked for dedicated transit corridors.', why: 'Giải pháp có cơ chế tài chính và thực thi rõ ràng.' }
      ],
      skeleton: 'Chronic [urban issue] rarely results merely from [surface cause]; rather, it reflects [structural root cause].\n\nSustainable relief therefore hinges on a coordinated push-and-pull strategy. On the deterrent side, [targeted policy]. Simultaneously, earmarking those proceeds for [viable public alternative] ensures that residents can shift habits without sacrificing convenience.'
    },
    {
      id: 'bl_t1_line',
      task: 1,
      title: 'Task 1 (Line Graph) — Renewable vs Fossil Energy Trends (2000–2025)',
      prompt: 'The line graph illustrates the share of electricity generated from solar, wind, and coal in a European nation between 2000 and 2025.',
      bands: {
        '6.0': {
          scoreTag: 'Band 6.0 • Kể số liệu máy móc từng năm, Overview dính số liệu & suy diễn',
          html: '<p>In 2000, coal was 62%, then in 2010 it went down to 45%, and in 2025 it was 14%. Wind was 5% in 2000 and increased to 38% in 2025. Solar also went up to 24%. <span class="v757-band-hl-err">Overall, coal fell to 14% because the government wanted to protect the environment.</span></p>',
          critique: [
            'TA (6.0): Liệt kê số liệu dàn trải không gom nhóm; Overview nhét số liệu ("14%") và **tự suy diễn nguyên nhân ngoài biểu đồ** ("because the government wanted...") — lỗi cực nặng ở Task 1!',
            'LR (6.0): Lặp động từ đơn giản ("went down", "went up").'
          ]
        },
        '7.0': {
          scoreTag: 'Band 7.0 • Overview sạch, có đối chiếu mốc vượt mặt (Overtake)',
          html: '<p>Overall, electricity generation shifted markedly away from coal toward renewables, with <span class="v757-band-hl-mid">wind power overtaking coal to become the dominant source</span> by the end of the period.</p><p>In 2000, coal accounted for just over three-fifths of total output (62%), whereas wind and solar together represented under a tenth. Over the subsequent 25 years, coal’s share fell steadily to 14%, while wind surged more than sevenfold to 38%.</p>',
          critique: [
            'TA (7.0): Overview tách rõ xu hướng lớn nhất, không nhồi số liệu, không suy diễn.',
            'LR (7.0): Dùng tỷ lệ ("three-fifths"), động từ chính xác ("accounted for", "surged more than sevenfold").'
          ]
        },
        '8.0': {
          scoreTag: 'Band 8.0+ • Nhóm số liệu chiến lược, so sánh tỷ lệ sắc & cấu trúc cô đọng',
          html: '<p>Overall, the country’s power mix underwent a structural reversal: <span class="v757-band-hl-pro">coal relinquished its overwhelming dominance</span> as wind and solar expanded rapidly, with wind emerging as the single largest contributor by 2025.</p><p>At the outset, coal supplied nearly two-thirds of electricity (62%), dwarfing wind (5%) and solar (2%). Although coal’s decline was initially gradual, <span class="v757-band-hl-pro">its contraction accelerated sharply after 2015</span>, bottoming out at 14%. Conversely, wind power climbed relentlessly to 38%—surpassing coal around 2019—while solar, despite starting from a negligible base, <span class="v757-band-hl-pro">recorded the steepest proportional growth</span> to reach almost a quarter of output (24%).</p>',
          critique: [
            'TA (8.5): Nêu bật cả mốc đổi ngôi (~2019), tốc độ tăng/giảm theo pha (gradual → accelerated after 2015) và tỷ lệ tăng trưởng tương đối.',
            'LR & GRA (8.5): "structural reversal", "relinquished its overwhelming dominance", "dwarfing", "steepest proportional growth" — chuẩn mẫu Band 8.5 Academic.'
          ]
        }
      },
      upgrades: [
        { from: 'Overall, coal fell to 14% because the government protected the environment.', to: 'Overall, the power mix underwent a structural reversal as renewables displaced coal.', why: 'Tuyệt đối KHÔNG suy diễn nguyên nhân và không nhồi số liệu vào Overview.' },
        { from: 'Coal was 62% and wind was 5%.', to: 'Coal supplied nearly two-thirds of electricity (62%), dwarfing wind (5%).', why: 'Biến 2 số liệu rời thành 1 câu so sánh tương quan.' }
      ],
      skeleton: 'Overall, [metric] underwent a marked shift: [leading category] relinquished its dominance as [rising categories] expanded steadily, with [winner] emerging as the primary source by [final year].\n\nAt the outset, [A] accounted for [figure], dwarfing [B] ([figure]). Over the subsequent period, [A] contracted sharply to [figure], whereas [B] surged to [figure], overtaking [A] around [crossover year].'
    },
    {
      id: 'bl_t1_map',
      task: 1,
      title: 'Task 1 (Map Comparison) — Meadowbrook Town Center (2005 vs 2025)',
      prompt: 'The two maps show the layout of Meadowbrook Town Center in 2005 and how it was redeveloped by 2025.',
      bands: {
        '6.0': {
          scoreTag: 'Band 6.0 • Liệt kê từng công trình rời rạc, thiếu định vị không gian & Overview',
          html: '<p>In 2005, there was a car park in the north-west and a textile factory in the north-east. In 2025, <span class="v757-band-hl-err">the car park became a park and the factory was changed into a tech hub.</span> Also, the middle road was changed so cars cannot go there, and the market in the south-west became a food hall. The library in the south-east is still there and got bigger.</p>',
          critique: [
            'TA & CC (6.0): Không có Overview tổng quát hóa tính chất chuyển đổi (từ công nghiệp/ô tô → đô thị xanh/công nghệ/đi bộ).',
            'LR (6.0): Lặp động từ đơn giản ("became", "was changed into", "got bigger"), thiếu giới từ vị trí tương quan ("directly across", "adjacent to").'
          ]
        },
        '7.0': {
          scoreTag: 'Band 7.0 • Có Overview bản chất chuyển đổi & bị động miêu tả biến đổi chuẩn',
          html: '<p>Overall, Meadowbrook was transformed from a car-dominated industrial centre into <span class="v757-band-hl-mid">a pedestrian-friendly green and technology-oriented district</span>, with the south-east public library being the only original building retained.</p><p>In the north-west, the former open-air car park was moved underground to create a landscaped park, while directly across in the north-east the old textile factory was demolished and replaced by a modern tech hub. Meanwhile, the central road was pedestrianised with a new tram line, and the south-west market stalls were redeveloped into an indoor food hall.</p>',
          critique: [
            'TA (7.0): Nêu đúng bản chất chuyển đổi + chỉ ra công trình duy nhất giữ lại (library) khớp 100% với bản đồ `wt1-5`.',
            'LR (7.0): "moved underground", "demolished and replaced by", "pedestrianised", "redeveloped into".'
          ]
        },
        '8.0': {
          scoreTag: 'Band 8.0+ • Gom cụm Bắc–Nam sắc bén & ngôn ngữ quy hoạch đô thị C1–C2',
          html: '<p>Overall, the twenty-year redevelopment <span class="v757-band-hl-pro">reoriented Meadowbrook away from private traffic and light industry</span> toward green leisure space, pedestrian transit, and modern tech workspaces; only the public library in the south-east remained in its original footprint, albeit with an expanded wing.</p><p>The most sweeping changes reshaped the northern half and central axis. The sprawling open-air car park in the north-west quadrant was relocated underground to make way for a landscaped public park, while directly opposite in the north-east the disused textile factory was <span class="v757-band-hl-pro">razed to accommodate a contemporary tech hub and co-working complex</span>. Equally notable was the central corridor, where the congested two-lane road was converted into a pedestrianised plaza served by a new tram line. To the south, the traditional open-air market stalls in the south-west gave way to an indoor food hall, adjacent to the newly extended library.</p>',
          critique: [
            'TA (8.5): Gom nhóm mạch lạc theo trục Bắc–Trung tâm–Nam, nêu chuẩn cả 5 hạng mục biến đổi lẫn chi tiết giữ nguyên + mở rộng cánh thư viện.',
            'LR & GRA (8.5): "reoriented... away from", "original footprint, albeit with...", "relocated underground", "razed to accommodate", "gave way to".'
          ]
        }
      },
      upgrades: [
        { from: 'The factory was changed into a tech hub.', to: 'Directly opposite in the north-east, the disused textile factory was razed to accommodate a contemporary tech hub and co-working complex.', why: 'Dùng động từ quy hoạch chính xác + định vị tương quan la bàn.' },
        { from: 'The library is still there and got bigger.', to: 'Only the public library in the south-east remained in its original footprint, albeit with an expanded wing.', why: 'Diễn đạt chi tiết không đổi kèm mở rộng theo đúng văn phong Band 8.5 Academic.' }
      ],
      skeleton: 'Overall, the [X]-year redevelopment reoriented [place] away from [old character] toward [new character], leaving only [unchanged landmark] in its original footprint, albeit with [minor addition].\n\nIn the [compass quadrant], the former [old building] was relocated/razed to accommodate [new facility], while directly opposite in the [other quadrant]...'
    }
  ];

  let activeBandLabIdx = 0;
  let activeBandLabView = '8.0'; // '6.0' | '7.0' | '8.0' | 'compare'

  function renderWritingBandLabV757() {
    const box = document.getElementById('writingLeftPaneBandLab');
    if (!box) return;
    const st = getSt();
    const seenMap = (st.v757BandLabSeen && typeof st.v757BandLabSeen === 'object') ? st.v757BandLabSeen : {};
    const cur = WRITING_BAND_LAB_V757[activeBandLabIdx] || WRITING_BAND_LAB_V757[0];
    const seenCnt = WRITING_BAND_LAB_V757.filter(x => seenMap[x.id]).length;
    const isSeen = Boolean(seenMap[cur.id]);

    const selOpts = WRITING_BAND_LAB_V757.map((item, i) =>
      '<option value="' + i + '"' + (i === activeBandLabIdx ? ' selected' : '') + '>' + esc(item.title) + (seenMap[item.id] ? ' ✓' : '') + '</option>'
    ).join('');

    const viewBtns = [
      { k: '6.0', label: 'Band 6.0 (Lỗi chặn)' },
      { k: '7.0', label: 'Band 7.0 (Vững)' },
      { k: '8.0', label: 'Band 8.0+ (Chuẩn)' },
      { k: 'compare', label: '⚡ So sánh 6.0 vs 8.0+' }
    ].map(v => {
      const on = activeBandLabView === v.k;
      return '<button type="button" data-bl-view="' + v.k + '" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition-colors ' +
        (on ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200') + '">' + v.label + '</button>';
    }).join('');

    let mainContent = '';
    if (activeBandLabView === 'compare') {
      mainContent =
        '<div class="space-y-2.5">' +
          '<p class="text-xs font-extrabold text-emerald-800">⚡ Ma trận nâng cấp từng câu (Band 6.0 → Band 8.0+):</p>' +
          cur.upgrades.map(u =>
            '<div class="v757-inner-box rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 text-xs">' +
              '<div class="rounded-lg bg-rose-50 border border-rose-200 px-2.5 py-1.5 text-rose-900"><strong>✗ Band 6.0:</strong> ' + esc(u.from) + '</div>' +
              '<div class="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-emerald-900"><strong>✓ Band 8.0+:</strong> ' + esc(u.to) + '</div>' +
              '<p class="text-[11px] text-slate-600">💡 <strong>Lý do ăn điểm:</strong> ' + esc(u.why) + '</p>' +
            '</div>'
          ).join('') +
        '</div>';
    } else {
      const bObj = cur.bands[activeBandLabView] || cur.bands['8.0'];
      const tagCls = activeBandLabView === '6.0'
        ? 'bg-rose-100 text-rose-800'
        : (activeBandLabView === '7.0' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900');
      mainContent =
        '<div class="v757-inner-box rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5">' +
          '<span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ' + tagCls + '">' + esc(bObj.scoreTag) + '</span>' +
          '<div class="text-xs sm:text-sm text-slate-800 leading-relaxed space-y-2">' + bObj.html + '</div>' +
          '<div class="pt-2 border-t border-slate-100 space-y-1">' +
            '<p class="text-[11px] font-extrabold uppercase text-indigo-700">📋 Mổ xẻ của Giám khảo:</p>' +
            '<ul class="list-disc pl-4 space-y-1 text-xs text-slate-600">' +
              bObj.critique.map(c => '<li>' + esc(c) + '</li>').join('') +
            '</ul>' +
          '</div>' +
        '</div>';
    }

    box.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div>' +
          '<h3 class="text-sm font-extrabold text-slate-900">📊 Phòng So sánh Trực diện Band 6.0 → 7.0 → 8.0+</h3>' +
          '<p class="text-[11px] text-slate-500">Nhìn tận mắt vì sao bài 6.0 bị chặn điểm và cách nâng cấp lên 8.0+ trên cùng một đề.</p>' +
        '</div>' +
        '<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">' + seenCnt + '/4 bộ đã học</span>' +
      '</div>' +
      '<select id="bandLabSelectV757" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-extrabold text-slate-800">' + selOpts + '</select>' +
      '<div class="v757-inner-box rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-700"><strong>Đề bài:</strong> ' + esc(cur.prompt) + '</div>' +
      '<div class="flex flex-wrap gap-1.5">' + viewBtns + '</div>' +
      mainContent +
      '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">' +
        '<button type="button" id="bandLabInsertSkelBtnV757" class="px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-extrabold">📋 Chép khung tư duy 8.0+ sang ô viết</button>' +
        '<button type="button" id="bandLabMarkSeenBtnV757" class="px-3 py-1.5 rounded-lg text-xs font-extrabold ' + (isSeen ? 'bg-slate-200 text-slate-700' : 'bg-emerald-600 hover:bg-emerald-700 text-white') + '">' +
          (isSeen ? '✓ Đã nắm vững bộ này' : '✓ Đánh dấu đã hiểu (+10 XP)') +
        '</button>' +
      '</div>';

    box.querySelector('#bandLabSelectV757')?.addEventListener('change', (e) => {
      activeBandLabIdx = Number(e.target.value) || 0;
      renderWritingBandLabV757();
    });
    box.querySelectorAll('[data-bl-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeBandLabView = btn.dataset.blView;
        renderWritingBandLabV757();
      });
    });
    box.querySelector('#bandLabInsertSkelBtnV757')?.addEventListener('click', () => {
      const ta = document.getElementById('writingTextarea');
      if (ta) {
        ta.value = (ta.value.trim() ? ta.value.trim() + '\n\n' : '') + cur.skeleton;
        ta.dispatchEvent(new Event('input'));
        ta.focus();
        if (typeof showToast === 'function') showToast('Đã chép khung tư duy Band 8.0+ vào ô viết bên phải!', 'success');
      }
    });
    box.querySelector('#bandLabMarkSeenBtnV757')?.addEventListener('click', () => {
      const s = getSt();
      if (!s.v757BandLabSeen || typeof s.v757BandLabSeen !== 'object') s.v757BandLabSeen = {};
      s.v757BandLabSeen[cur.id] = true;
      saveSt();
      const gained = awardXpOnce('v757_bandlab_' + cur.id, 10, 'Phân tích So sánh Writing Band 6→8+');
      if (typeof showToast === 'function') {
        showToast(gained ? '🎓 Đã ghi nhận phân tích bộ so sánh! +10 XP.' : '✓ Đã đánh dấu đã nắm bộ so sánh này.', 'success');
      }
      renderWritingBandLabV757();
    });
  }
  window.renderWritingBandLabV757 = renderWritingBandLabV757;

  // =========================================================================
  // PILLAR 4: STAGE 0 GUIDED VIETNAMESE -> ENGLISH TRANSLATION (12 MODULES x 4 = 48 SENTENCES)
  // =========================================================================
  const GRAMMAR_STAGE0_TRANS_V757 = {
    g0e: [
      { id: 'tr_g0e_1', vi: 'Thành phố của tôi rất đông đúc.', hints: ['My city', 'is', 'very crowded'], accepted: ['my city is very crowded'], trap: 'Nhớ có "is" trước tính từ "crowded" — không viết "My city very crowded"!' },
      { id: 'tr_g0e_2', vi: 'Tôi thích uống cà phê vào buổi sáng.', hints: ['I like', 'drinking coffee', 'in the morning'], accepted: ['i like drinking coffee in the morning', 'i like to drink coffee in the morning', 'i like coffee in the morning'], trap: 'Động từ thường "like" KHÔNG đi kèm "am" — tránh lỗi "I am like"!' },
      { id: 'tr_g0e_3', vi: 'Hôm qua cô ấy rất mệt.', hints: ['She', 'was', 'very tired', 'yesterday'], accepted: ['she was very tired yesterday', 'yesterday she was very tired'], trap: 'Quá khứ của to be đi với "she" là "was".' },
      { id: 'tr_g0e_4', vi: 'Bố mẹ tôi là giáo viên.', hints: ['My parents', 'are', 'teachers'], accepted: ['my parents are teachers'], trap: 'Chủ ngữ số nhiều "My parents" đi với "are" và danh từ "teachers" thêm -s.' }
    ],
    g0f: [
      { id: 'tr_g0f_1', vi: 'Anh ấy không sống ở Hà Nội.', hints: ['He', "doesn't live", 'in Hanoi'], accepted: ['he does not live in hanoi', "he doesn't live in hanoi"], trap: 'Sau "doesn\'t", động từ "live" về nguyên thể (KHÔNG thêm -s).' },
      { id: 'tr_g0f_2', vi: 'Bạn có thích đọc sách không?', hints: ['Do you', 'like', 'reading books?'], accepted: ['do you like reading books', 'do you like to read books'], trap: 'Câu hỏi động từ thường ở hiện tại dùng trợ động từ "Do/Does".' },
      { id: 'tr_g0f_3', vi: 'Hôm qua bạn đã đi đâu?', hints: ['Where', 'did you', 'go', 'yesterday?'], accepted: ['where did you go yesterday'], trap: 'Đã dùng "did" thì động từ "go" giữ nguyên thể (không dùng "went").' },
      { id: 'tr_g0f_4', vi: 'Họ đã không xem trận đấu tối qua.', hints: ['They', "didn't watch", 'the match', 'last night'], accepted: ['they did not watch the match last night', "they didn't watch the match last night", 'they did not watch the game last night', "they didn't watch the game last night"], trap: 'Phủ định quá khứ dùng "didn\'t + V nguyên thể".' }
    ],
    g0g: [
      { id: 'tr_g0g_1', vi: 'Tôi cần một vài thông tin về khóa học.', hints: ['I need', 'some information', 'about the course'], accepted: ['i need some information about the course'], trap: '"information" là danh từ KHÔNG đếm được — tuyệt đối không thêm -s!' },
      { id: 'tr_g0g_2', vi: 'Không có nhiều thời gian trước kỳ thi.', hints: ['There is not', 'much time', 'before the exam'], accepted: ['there is not much time before the exam', "there isn't much time before the exam"], trap: '"time" không đếm được nên dùng "much", không dùng "many".' },
      { id: 'tr_g0g_3', vi: 'Có nhiều sinh viên trong thư viện.', hints: ['There are', 'many students', 'in the library'], accepted: ['there are many students in the library', 'there are a lot of students in the library'], trap: '"students" đếm được số nhiều → dùng "There are + many".' },
      { id: 'tr_g0g_4', vi: 'Cô ấy ăn một quả táo mỗi ngày.', hints: ['She eats', 'an apple', 'every day'], accepted: ['she eats an apple every day'], trap: 'Trước nguyên âm "apple" dùng "an", không dùng "a".' }
    ],
    g0h: [
      { id: 'tr_g0h_1', vi: 'Lớp học bắt đầu lúc 8 giờ sáng thứ Hai.', hints: ['The class starts', 'at 8 a.m.', 'on Monday'], accepted: ['the class starts at 8 am on monday', 'class starts at 8 am on monday', 'the class starts at 8 on monday'], trap: 'Giờ dùng "at", Thứ/Ngày dùng "on".' },
      { id: 'tr_g0h_2', vi: 'Tôi sinh ra vào năm 2002.', hints: ['I was born', 'in', '2002'], accepted: ['i was born in 2002'], trap: 'Tháng và Năm luôn đi với giới từ "in".' },
      { id: 'tr_g0h_3', vi: 'Chúng tôi gặp nhau tại nhà ga.', hints: ['We met', 'at', 'the station'], accepted: ['we met at the station', 'we meet at the station'], trap: 'Địa điểm cụ thể/điểm hẹn dùng "at".' },
      { id: 'tr_g0h_4', vi: 'Quyển sách nằm trên bàn.', hints: ['The book', 'is on', 'the table'], accepted: ['the book is on the table'], trap: 'Trên bề mặt phẳng dùng "on", nhớ có động từ "is".' }
    ],
    g0i: [
      { id: 'tr_g0i_1', vi: 'Họ giúp chúng tôi hoàn thành dự án.', hints: ['They help', 'us', 'finish', 'the project'], accepted: ['they help us finish the project', 'they help us to finish the project', 'they helped us finish the project'], trap: 'Sau động từ dùng đại từ tân ngữ "us" (không dùng "we").' },
      { id: 'tr_g0i_2', vi: 'Đây là ngôi nhà mới của họ.', hints: ['This is', 'their', 'new house'], accepted: ['this is their new house'], trap: 'Trước danh từ dùng tính từ sở hữu "their" (không dùng "them/they").' },
      { id: 'tr_g0i_3', vi: 'Tôi thường gọi điện cho mẹ tôi vào Chủ nhật.', hints: ['I often call', 'my mother', 'on Sunday'], accepted: ['i often call my mother on sunday', 'i often call my mom on sunday', 'i usually call my mother on sunday', 'i often call my mother on sundays'], trap: 'Tránh nhầm "I" với "my" trước danh từ.' },
      { id: 'tr_g0i_4', vi: 'Cô ấy tặng anh ấy một cuốn từ điển.', hints: ['She gave', 'him', 'a dictionary'], accepted: ['she gave him a dictionary', 'she gives him a dictionary'], trap: 'Đại từ tân ngữ của "he" là "him".' }
    ],
    g0j: [
      { id: 'tr_g0j_1', vi: 'Tiếng Anh dễ hơn tôi nghĩ.', hints: ['English is', 'easier than', 'I thought'], accepted: ['english is easier than i thought', 'english is easier than i think'], trap: 'Tính từ ngắn đuôi -y ("easy") đổi thành "easier" + "than".' },
      { id: 'tr_g0j_2', vi: 'Chiếc máy tính này đắt hơn chiếc kia.', hints: ['This computer is', 'more expensive than', 'that one'], accepted: ['this computer is more expensive than that one', 'this laptop is more expensive than that one'], trap: 'Tính từ dài ("expensive") dùng "more ... than", không thêm -er.' },
      { id: 'tr_g0j_3', vi: 'Đây là con sông dài nhất ở Việt Nam.', hints: ['This is', 'the longest river', 'in Vietnam'], accepted: ['this is the longest river in vietnam'], trap: 'So sánh nhất luôn có mạo từ "the" đứng trước ("the longest").' },
      { id: 'tr_g0j_4', vi: 'Sức khỏe quan trọng hơn tiền bạc.', hints: ['Health is', 'more important than', 'money'], accepted: ['health is more important than money'], trap: 'Không quên "is" trước "more important".' }
    ],
    g0k: [
      { id: 'tr_g0k_1', vi: 'Học sinh nên luyện nghe mỗi ngày.', hints: ['Students', 'should practice', 'listening', 'every day'], accepted: ['students should practice listening every day', 'students should practise listening every day'], trap: 'Sau "should" luôn là động từ nguyên thể (KHÔNG có "to").' },
      { id: 'tr_g0k_2', vi: 'Bạn phải mang theo hộ chiếu khi ra sân bay.', hints: ['You must', 'bring', 'your passport', 'to the airport'], accepted: ['you must bring your passport to the airport', 'you have to bring your passport to the airport'], trap: '"must + V nguyên thể" diễn tả nghĩa vụ bắt buộc.' },
      { id: 'tr_g0k_3', vi: 'Cô ấy có thể nói ba ngoại ngữ.', hints: ['She can', 'speak', 'three languages'], accepted: ['she can speak three languages', 'she can speak three foreign languages'], trap: 'Sau "can" động từ "speak" KHÔNG thêm -s dù chủ ngữ là "She".' },
      { id: 'tr_g0k_4', vi: 'Chúng ta không nên thức quá khuya.', hints: ['We', "shouldn't stay up", 'too late'], accepted: ['we should not stay up too late', "we shouldn't stay up too late"], trap: 'Phủ định lời khuyên dùng "shouldn\'t + V nguyên thể".' }
    ],
    g0l: [
      { id: 'tr_g0l_1', vi: 'Nếu trời mưa ngày mai, chúng tôi sẽ ở nhà.', hints: ['If it rains', 'tomorrow,', 'we will stay', 'at home'], accepted: ['if it rains tomorrow we will stay at home', 'if it rains tomorrow we will stay home', 'we will stay at home if it rains tomorrow'], trap: 'Câu điều kiện loại 1: mệnh đề "If" chia Hiện tại đơn ("rains"), KHÔNG dùng "will" sau "If"!' },
      { id: 'tr_g0l_2', vi: 'Hãy rửa tay trước khi bạn ăn tối.', hints: ['Wash your hands', 'before', 'you have dinner'], accepted: ['wash your hands before you have dinner', 'please wash your hands before you have dinner', 'wash your hands before you eat dinner', 'wash your hands before having dinner'], trap: 'Mệnh đề thời gian sau "before" dùng Hiện tại đơn.' },
      { id: 'tr_g0l_3', vi: 'Khi tôi còn nhỏ, tôi sống ở quê.', hints: ['When I was', 'young,', 'I lived', 'in the countryside'], accepted: ['when i was young i lived in the countryside', 'i lived in the countryside when i was young'], trap: 'Cả 2 vế kể chuyện quá khứ đều chia Quá khứ đơn ("was" & "lived").' },
      { id: 'tr_g0l_4', vi: 'Nếu bạn học chăm chỉ, bạn sẽ vượt qua kỳ thi.', hints: ['If you study hard,', 'you will pass', 'the exam'], accepted: ['if you study hard you will pass the exam', 'you will pass the exam if you study hard'], trap: 'Vế chính dùng "will + V nguyên thể".' }
    ],
    g0a: [
      { id: 'tr_g0a_1', vi: 'Cô ấy nói tiếng Anh rất trôi chảy.', hints: ['She speaks', 'English', 'very fluently'], accepted: ['she speaks english very fluently'], trap: 'Bổ nghĩa cho động từ "speaks" phải dùng trạng từ "fluently" (không dùng tính từ "fluent").' },
      { id: 'tr_g0a_2', vi: 'Giáo dục đóng một vai trò quan trọng.', hints: ['Education plays', 'an important role'], accepted: ['education plays an important role'], trap: 'Tính từ "important" đứng TRƯỚC danh từ "role" (ngược trật tự tiếng Việt).' },
      { id: 'tr_g0a_3', vi: 'Giao thông di chuyển rất chậm vào giờ cao điểm.', hints: ['Traffic moves', 'very slowly', 'during rush hour'], accepted: ['traffic moves very slowly during rush hour', 'traffic moves very slowly in rush hour'], trap: 'Dùng trạng từ "slowly" sau động từ thường "moves".' },
      { id: 'tr_g0a_4', vi: 'Anh ấy là một người làm việc chăm chỉ.', hints: ['He is', 'a hard-working', 'person'], accepted: ['he is a hard working person', 'he is a hardworking person', 'he is a hardworking man', 'he is a hard working man'], trap: 'Tính từ ghép đứng trước danh từ "person" (tránh lặp "hard-working worker").' }
    ],
    g0b: [
      { id: 'tr_g0b_1', vi: 'Việc đọc sách giúp tôi mở rộng vốn từ.', hints: ['Reading books', 'helps me', 'expand my vocabulary'], accepted: ['reading books helps me expand my vocabulary', 'reading books helps me to expand my vocabulary'], trap: 'Danh động từ làm chủ ngữ ("Reading books") luôn chia động từ số ít ("helps").' },
      { id: 'tr_g0b_2', vi: 'Chính phủ nên đầu tư vào giáo dục.', hints: ['The government', 'should invest', 'in education'], accepted: ['the government should invest in education', 'governments should invest in education'], trap: 'Mẫu S + V + Prep + O: "invest in something".' },
      { id: 'tr_g0b_3', vi: 'Âm nhạc làm cho tôi cảm thấy thư giãn.', hints: ['Music makes', 'me feel', 'relaxed'], accepted: ['music makes me feel relaxed', 'music makes me relaxed'], trap: 'Cấu trúc S + make + O + Adj/V: "makes me feel relaxed".' },
      { id: 'tr_g0b_4', vi: 'Có một công viên lớn gần nhà tôi.', hints: ['There is', 'a big park', 'near my house'], accepted: ['there is a big park near my house', 'there is a large park near my house'], trap: 'Tránh dịch word-by-word kiểu "Near my house have a big park" — phải dùng "There is"!' }
    ],
    g0c: [
      { id: 'tr_g0c_1', vi: 'Tôi đã học tiếng Anh được hai năm.', hints: ['I have studied', 'English', 'for two years'], accepted: ['i have studied english for two years', 'i have learned english for two years', 'i have learnt english for two years', 'i have been studying english for two years'], trap: 'Hành động kéo dài từ quá khứ đến hiện tại dùng Hiện tại hoàn thành ("have studied + for").' },
      { id: 'tr_g0c_2', vi: 'Họ đang xây một cây cầu mới.', hints: ['They are', 'building', 'a new bridge'], accepted: ['they are building a new bridge'], trap: 'Đang diễn ra dùng Hiện tại tiếp diễn ("are + V-ing").' },
      { id: 'tr_g0c_3', vi: 'Năm ngoái tôi đã đến thăm Đà Nẵng.', hints: ['Last year,', 'I visited', 'Da Nang'], accepted: ['last year i visited da nang', 'i visited da nang last year'], trap: 'Có mốc thời gian xác định "Last year" → bắt buộc chia Quá khứ đơn ("visited").' },
      { id: 'tr_g0c_4', vi: 'Công nghệ sẽ thay đổi cách chúng ta làm việc.', hints: ['Technology will', 'change', 'the way we work'], accepted: ['technology will change the way we work', 'technology will change how we work'], trap: 'Dự đoán tương lai dùng "will + V nguyên thể".' }
    ],
    g0d: [
      { id: 'tr_g0d_1', vi: 'Bài kiểm tra khá khó nhưng tôi vẫn đạt điểm cao.', hints: ['The test was', 'quite difficult,', 'but I still got', 'a high score'], accepted: ['the test was quite difficult but i still got a high score', 'the exam was quite difficult but i still got a high score', 'the test was difficult but i still got a high score'], trap: 'Dùng liên từ đối lập "but" nối 2 mệnh đề hoàn chỉnh.' },
      { id: 'tr_g0d_2', vi: 'Tôi đến muộn vì trời mưa rất to.', hints: ['I was late', 'because', 'it rained heavily'], accepted: ['i was late because it rained heavily', 'i was late because it was raining heavily', 'i arrived late because it rained heavily'], trap: 'Trong tiếng Anh KHÔNG dùng cả "Because" lẫn "So" trong cùng một câu!' },
      { id: 'tr_g0d_3', vi: 'Trời rất lạnh nên chúng tôi ở trong nhà.', hints: ['It was very cold,', 'so we stayed', 'indoors'], accepted: ['it was very cold so we stayed indoors', 'it was very cold so we stayed inside', 'it was very cold so we stayed at home'], trap: 'Liên từ kết quả "so" đứng giữa 2 vế.' },
      { id: 'tr_g0d_4', vi: 'Cô ấy vừa học đại học vừa đi làm thêm.', hints: ['She studies', 'at university', 'and works part-time'], accepted: ['she studies at university and works part time', 'she goes to university and works part time'], trap: 'Hai động từ nối bằng "and" cần chia hòa hợp cùng ngôi thứ 3 số ít ("studies... and works").' }
    ]
  };

  function normTrans(s) {
    let t = String(s || '').toLowerCase().replace(/[’‘]/g, "'");
    Object.keys(CONTRACTIONS).forEach(k => { t = t.split(k).join(CONTRACTIONS[k]); });
    t = t.replace(/\bcan\s+not\b/g, 'cannot');
    t = t.replace(/(\d)\s*a\.?\s*m\.?\b/g, '$1 am').replace(/(\d)\s*p\.?\s*m\.?\b/g, '$1 pm');
    return t.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function renderGrammarStage0TransV757(mod) {
    const box = document.getElementById('grammarStage0TransBoxV757');
    if (!box) return;
    if (!mod || mod.stage !== 'stage0') {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    const items = GRAMMAR_STAGE0_TRANS_V757[mod.id];
    if (!items || !items.length) {
      box.classList.add('hidden');
      return;
    }

    const st = getSt();
    const doneScore = Number((st.v757GramTrans && st.v757GramTrans[mod.id]) || 0);
    box.classList.remove('hidden');

    box.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/80 pb-2.5">' +
        '<div>' +
          '<div class="flex items-center gap-2">' +
            '<span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold">✍️ DỊCH NGƯỢC VIỆT → ANH (CHẶNG 0)</span>' +
            (doneScore >= 75 ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✓ Đạt ' + doneScore + '%</span>' : '') +
          '</div>' +
          '<h4 class="text-sm font-extrabold text-slate-900 mt-1">Chống bệnh "làm trắc nghiệm đúng nhưng không tự viết nổi câu"</h4>' +
          '<p class="text-xs text-slate-600">Tự viết lại 4 câu ngắn sau bằng tiếng Anh (có thể bấm vào chip từ khóa gợi ý để ghép nhanh).</p>' +
        '</div>' +
      '</div>' +
      '<div class="space-y-3">' +
        items.map((it, idx) =>
          '<div class="v757-inner-box rounded-xl border border-slate-200 bg-white p-3 space-y-2">' +
            '<p class="text-xs sm:text-sm font-extrabold text-slate-900">' + (idx + 1) + '. "' + esc(it.vi) + '"</p>' +
            '<div class="flex flex-wrap items-center gap-1.5">' +
              '<span class="text-[10px] font-bold text-slate-400 uppercase">Gợi ý (bấm để chèn):</span>' +
              it.hints.map(h => '<button type="button" data-tr-chip="' + it.id + '" data-tr-val="' + esc(h) + '" class="px-2 py-0.5 rounded-md bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-[11px] font-bold">' + esc(h) + '</button>').join('') +
            '</div>' +
            '<input id="tr_inp_' + it.id + '" type="text" placeholder="Gõ câu tiếng Anh hoàn chỉnh..." class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500">' +
            '<div id="tr_fb_' + it.id + '" class="hidden rounded-lg p-2 text-xs"></div>' +
          '</div>'
        ).join('') +
      '</div>' +
      '<div class="flex flex-wrap items-center justify-between gap-2 pt-1">' +
        '<button type="button" id="checkGramTransBtnV757" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs">✓ Chấm 4 câu Dịch ngược (+15 XP)</button>' +
        '<span id="gramTransSummaryV757" class="text-xs font-extrabold text-emerald-800"></span>' +
      '</div>';

    box.querySelectorAll('[data-tr-chip]').forEach(btn => {
      btn.addEventListener('click', () => {
        const inp = document.getElementById('tr_inp_' + btn.dataset.trChip);
        if (!inp) return;
        const val = btn.dataset.trVal || '';
        inp.value = (inp.value.trim() ? inp.value.trim() + ' ' : '') + val;
        inp.focus();
      });
    });

    document.getElementById('checkGramTransBtnV757')?.addEventListener('click', () => {
      let okCnt = 0;
      items.forEach(it => {
        const raw = (document.getElementById('tr_inp_' + it.id)?.value || '').trim();
        const userNorm = normTrans(raw);
        const ok = it.accepted.some(a => normTrans(a) === userNorm);
        if (ok) okCnt++;
        const fb = document.getElementById('tr_fb_' + it.id);
        const formatTransModel = (rawAns, viPrompt) => {
          let s = String(rawAns || '').trim();
          if (!s) return '';
          s = s.charAt(0).toUpperCase() + s.slice(1);
          s = s.replace(/\bi\b/g, 'I')
            .replace(/\benglish\b/gi, 'English')
            .replace(/\bhanoi\b/gi, 'Hanoi')
            .replace(/\bvietnam\b/gi, 'Vietnam')
            .replace(/\bda nang\b/gi, 'Da Nang')
            .replace(/\bmonday\b/gi, 'Monday')
            .replace(/\bsunday\b/gi, 'Sunday')
            .replace(/\b(\d+)\s+am\b/gi, '$1 a.m.');
          const isQ = /\?$/.test(String(viPrompt || '').trim()) || /^(Do|Does|Did|Where|What|When|Why|How|Who|Is|Are|Was|Were|Can|Could|Should)\b/.test(s);
          return s.replace(/[.?!]+$/, '') + (isQ ? '?' : '.');
        };
        const modelDisplay = formatTransModel(it.accepted[0], it.vi);
        if (fb) {
          fb.classList.remove('hidden');
          fb.className = ok
            ? 'rounded-lg p-2.5 text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 flex flex-wrap items-center justify-between gap-2'
            : 'rounded-lg p-2.5 text-xs bg-rose-50 border border-rose-200 text-rose-900 space-y-1.5';
          fb.innerHTML = ok
            ? '<span>✅ <strong>Chuẩn xác!</strong> ' + esc(modelDisplay) + '</span><button type="button" data-tr-say="' + esc(modelDisplay) + '" class="px-2 py-0.5 rounded bg-white border border-emerald-300 text-emerald-800 text-[11px] font-bold">🔊 Nghe</button>'
            : '<div>❌ <strong>Câu chuẩn:</strong> <span class="font-bold">' + esc(modelDisplay) + '</span><br><span class="text-[11px]">💡 ' + esc(it.trap) + '</span></div>' +
              '<div class="flex flex-wrap gap-1.5">' +
                '<button type="button" data-tr-say="' + esc(modelDisplay) + '" class="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700 text-[11px] font-bold">🔊 Nghe mẫu</button>' +
                '<button type="button" data-tr-err="' + esc(it.id) + '" class="px-2 py-0.5 rounded bg-white border border-rose-300 text-rose-800 text-[11px] font-extrabold">+ Lưu Sổ lỗi</button>' +
              '</div>';
          fb.querySelector('[data-tr-say]')?.addEventListener('click', (e) => speakSlow(e.currentTarget.dataset.trSay, 0.88));
          fb.querySelector('[data-tr-err]')?.addEventListener('click', (e) => {
            pushErrorToSrs({
              id: 'err_' + it.id, skill: 'Grammar', type: 'Dịch ngược Chặng 0',
              prompt: it.vi, userAns: raw || '(bỏ trống)', correctAns: modelDisplay, explain: it.trap
            });
            e.currentTarget.textContent = '✓ Đã lưu';
            e.currentTarget.disabled = true;
          });
        }
      });

      const pct = Math.round((okCnt / items.length) * 100);
      const sumEl = document.getElementById('gramTransSummaryV757');
      if (sumEl) sumEl.textContent = 'Đạt: ' + okCnt + '/' + items.length + ' câu (' + pct + '%)';

      const s = getSt();
      if (!s.v757GramTrans || typeof s.v757GramTrans !== 'object') s.v757GramTrans = {};
      s.v757GramTrans[mod.id] = Math.max(Number(s.v757GramTrans[mod.id]) || 0, pct);
      saveSt();

      if (okCnt >= 3) {
        const gained = awardXpOnce('v757_gtrans_' + mod.id, 15, 'Hoàn thành Dịch ngược Chặng 0');
        if (typeof showToast === 'function') {
          showToast(gained ? '🌟 Xuất sắc! Bạn tự viết chuẩn ' + okCnt + '/4 câu! +15 XP.' : '🌟 Bạn đạt ' + okCnt + '/4 câu Dịch ngược!', 'success');
        }
      }
    });
  }
  window.renderGrammarStage0TransV757 = renderGrammarStage0TransV757;

  // =========================================================================
  // BOOTSTRAP & GLOBAL REFRESH
  // =========================================================================
  function refreshBand8SuiteV757() {
    updateReadingV757ProgressPill();
    const blPane = document.getElementById('writingLeftPaneBandLab');
    if (blPane && !blPane.classList.contains('hidden')) renderWritingBandLabV757();
  }
  window.refreshBand8SuiteV757 = refreshBand8SuiteV757;

  function bootV757() {
    document.querySelectorAll('.r-drill-v757-tab').forEach(btn => {
      if (btn.__v757Bound) return;
      btn.__v757Bound = true;
      btn.addEventListener('click', () => renderReadingKillerDrillV757(btn.dataset.rdrillV757));
    });
    updateReadingV757ProgressPill();
  }

  if (window.__IELTS_RUNTIME_READY__) {
    setTimeout(bootV757, 130);
  } else {
    window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV757, 130), { once: true });
  }
})();
;

/* ==================== v760FullUpgradeSuite ==================== */
(function () {
  'use strict';
  if (window.__V760_FULL_UPGRADE_BOOTED__) return;
  window.__V760_FULL_UPGRADE_BOOTED__ = true;

  function getSt() {
    return (typeof window.appState === 'object' && window.appState) ? window.appState : {};
  }
  function saveSt() {
    try { if (typeof window.saveState === 'function') window.saveState(); } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function isFoundationOn() {
    return document.body.classList.contains('foundation-mode-v728');
  }

  // =========================================================================
  // 1. DESKTOP FOUNDATION NAV LABEL SYNC ('Listening' -> 'Nghe–Nói') + VOCAB TITLE SYNC
  // =========================================================================
  function syncFoundationLabelsV76() {
    const found = isFoundationOn();
    document.querySelectorAll('.nav-btn[data-tab="listening"]').forEach(btn => {
      const lbl = btn.querySelector('span');
      if (lbl) {
        if (!lbl.dataset.origTextV76) lbl.dataset.origTextV76 = lbl.textContent.trim();
        lbl.textContent = found ? 'Nghe–Nói' : lbl.dataset.origTextV76;
      } else {
        const txtNodes = [...btn.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
        if (txtNodes.length) {
          const tn = txtNodes[txtNodes.length - 1];
          if (!btn.dataset.origTextV76) btn.dataset.origTextV76 = tn.textContent.trim();
          tn.textContent = found ? ' Nghe–Nói' : (' ' + btn.dataset.origTextV76);
        }
      }
    });
    // Sync Vocab Heading in Foundation Mode so beginners see "500 từ cốt lõi" instead of 1.719
    const vHead = document.querySelector('#tab-vocab h2');
    if (vHead) {
      if (!vHead.dataset.origTextV76) vHead.dataset.origTextV76 = vHead.textContent.trim();
      vHead.textContent = found
        ? 'Trung tâm Từ vựng Nền tảng (<4.5 • Mốc 500 từ Core 800)'
        : vHead.dataset.origTextV76;
    }
    // Refresh Vocab KPI numbers cleanly
    if (typeof window.refreshVocabKpiBarV69 === 'function') {
      try { window.refreshVocabKpiBarV69(); } catch (e) {}
    }
  }

  // =========================================================================
  // 2. GRAMMAR FOUNDATION PROGRESSIVE DISCLOSURE + 2-SUB-TAB SWITCHER (MCQ vs VN->EN)
  // =========================================================================
  let g0ActiveSubTab = 'mcq'; // 'mcq' | 'trans' | 'both'

  function ensureGrammarFoundationNoticeAndFilter() {
    const tabG = document.getElementById('tab-grammar');
    if (!tabG) return;
    const found = isFoundationOn();

    let notice = document.getElementById('grammarFoundationNoticeV76');
    if (found) {
      if (!notice) {
        notice = document.createElement('div');
        notice.id = 'grammarFoundationNoticeV76';
        notice.className = 'rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-950';
        notice.innerHTML =
          '<div><strong>🌱 Chế độ Nền tảng đang bật:</strong> Đã lọc tập trung vào <strong>12 chuyên đề Chặng 0 (&lt;5.0)</strong> kèm <strong>48 câu Dịch ngược Việt → Anh</strong> để tránh ngợp ngữ pháp Band 7.5–8.5+.</div>' +
          '<button type="button" id="gFoundUnlockEarlyV76" class="px-2.5 py-1 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-extrabold shrink-0">📝 Mở khóa sớm (Mini-Test 10 câu)</button>';
        tabG.prepend(notice);
        notice.querySelector('#gFoundUnlockEarlyV76')?.addEventListener('click', () => {
          if (typeof window.requestTierChangeV75 === 'function') window.requestTierChangeV75('bridge');
        });
      }
      notice.classList.remove('hidden');
      // Auto-select Stage 0 filter button if not already active
      const s0Btn = document.querySelector('#grammarLevelFilters [data-gstage="stage0"]');
      if (s0Btn && !s0Btn.classList.contains('bg-brand-600')) {
        s0Btn.click();
      }
    } else if (notice) {
      notice.classList.add('hidden');
    }
  }

  function applyGrammarStage0SubTabView() {
    const transBox = document.getElementById('grammarStage0TransBoxV757');
    const qList = document.getElementById('grammarQuestionsBox');
    const navBar = document.getElementById('grammarQuestionPills');
    const actRow = document.getElementById('checkGrammarBtn')?.parentElement || null;
    const bar = document.getElementById('grammarStage0SubTabBarV76');
    if (!transBox || !bar) return;

    const isStage0Visible = transBox.innerHTML.trim().length > 20;
    if (!isStage0Visible) {
      bar.classList.add('hidden');
      if (qList) qList.classList.remove('hidden');
      if (navBar) navBar.classList.remove('hidden');
      if (actRow) actRow.classList.remove('hidden');
      return;
    }

    bar.classList.remove('hidden');
    bar.querySelectorAll('.v76-g0-subtab').forEach(b => {
      const on = b.dataset.g0tab === g0ActiveSubTab;
      b.classList.toggle('is-active', on);
      if (b.dataset.g0tab === 'mcq') b.classList.toggle('bg-white', !on);
    });

    if (g0ActiveSubTab === 'mcq') {
      if (qList) qList.classList.remove('hidden');
      if (navBar) navBar.classList.remove('hidden');
      if (actRow) actRow.classList.remove('hidden');
      transBox.classList.add('hidden');
    } else if (g0ActiveSubTab === 'trans') {
      if (qList) qList.classList.add('hidden');
      if (navBar) navBar.classList.add('hidden');
      if (actRow) actRow.classList.add('hidden');
      transBox.classList.remove('hidden');
    } else {
      if (qList) qList.classList.remove('hidden');
      if (navBar) navBar.classList.remove('hidden');
      if (actRow) actRow.classList.remove('hidden');
      transBox.classList.remove('hidden');
    }
  }

  function mountGrammarStage0SubTabs() {
    const transBox = document.getElementById('grammarStage0TransBoxV757');
    const qHost = document.getElementById('grammarQuestionsBox');
    if (!transBox || !qHost || !qHost.parentElement) return;

    let bar = document.getElementById('grammarStage0SubTabBarV76');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'grammarStage0SubTabBarV76';
      bar.className = 'hidden flex flex-wrap items-center gap-1.5 pb-2 border-b border-slate-100';
      bar.innerHTML =
        '<button type="button" data-g0tab="mcq" class="v76-g0-subtab is-active px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 text-xs font-extrabold transition-all">📝 1. Trắc nghiệm nhận diện (8 câu)</button>' +
        '<button type="button" data-g0tab="trans" class="v76-g0-subtab px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50/70 text-emerald-900 text-xs font-extrabold transition-all">✍️ 2. Dịch ngược Việt → Anh (4 câu)</button>' +
        '<button type="button" data-g0tab="both" class="v76-g0-subtab px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 text-[11px] font-bold transition-all">Xem cả 2</button>';
      qHost.parentElement.insertBefore(bar, qHost);
      bar.querySelectorAll('.v76-g0-subtab').forEach(btn => {
        btn.addEventListener('click', () => {
          g0ActiveSubTab = btn.dataset.g0tab || 'mcq';
          applyGrammarStage0SubTabView();
        });
      });
    }
    applyGrammarStage0SubTabView();
  }

  // Wrap renderGrammarStage0TransV757 so sub-tabs always stay in sync
  if (typeof window.renderGrammarStage0TransV757 === 'function' && !window.__v76WrappedGramTrans) {
    window.__v76WrappedGramTrans = true;
    const _origRenderTrans = window.renderGrammarStage0TransV757;
    window.renderGrammarStage0TransV757 = function (mod) {
      _origRenderTrans(mod);
      setTimeout(mountGrammarStage0SubTabs, 20);
    };
  }

  // =========================================================================
  // 3. FOUNDATION LISTENING: INLINE 60-SENTENCE MICRO-DICTATION A0-A2 WORKSPACE
  // =========================================================================
  let inlineDictTier = 1;
  let inlineDictIdx = 0;

  function normDictSimple(s) {
    return String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function renderInlineMicroDictV76() {
    const host = document.getElementById('foundationInlineMicroDictV76');
    if (!host) return;
    const bank = (typeof MICRO_DICTATION_V66 !== 'undefined' && Array.isArray(MICRO_DICTATION_V66)) ? MICRO_DICTATION_V66 : [];
    if (!bank.length) {
      host.innerHTML = '<div class="p-4 text-xs text-slate-500">Đang tải 60 câu Micro-Dictation A0–A2...</div>';
      return;
    }
    const filtered = bank.filter(x => Number(x.level || x.tier || 1) === inlineDictTier);
    const pool = filtered.length ? filtered : bank;
    if (inlineDictIdx >= pool.length) inlineDictIdx = 0;
    const cur = pool[inlineDictIdx];
    const st = getSt();
    const doneArr = Array.isArray(st.v66DictationDone) ? st.v66DictationDone : [];
    const isDone = doneArr.includes(cur.id);
    const totalDone = doneArr.length;

    host.innerHTML =
      '<div class="rounded-2xl border-2 border-emerald-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">' +
        '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">' +
          '<div>' +
            '<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase">🌱 NGHE CHÉP CHÍNH TẢ A0–A2 • CHẶNG 4 NỀN TẢNG</span>' +
            '<h3 class="text-base font-extrabold text-slate-900 mt-1">Micro-Dictation Nội tuyến (' + totalDone + '/' + bank.length + ' câu đã hoàn thành)</h3>' +
          '</div>' +
          '<div class="flex items-center gap-1">' +
            [1, 2, 3].map(lv => '<button type="button" data-md-lv="' + lv + '" class="px-2.5 py-1 rounded-lg text-xs font-extrabold border ' + (inlineDictTier === lv ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50') + '">Bậc ' + lv + '</button>').join('') +
          '</div>' +
        '</div>' +
        '<div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 rounded-xl p-3 border border-slate-200">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<button type="button" id="mdInlinePlaySlowV76" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs">🐢 Nghe chậm (0.78x)</button>' +
            '<button type="button" id="mdInlinePlayNormV76" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-xs">🔊 Nghe chuẩn (0.96x)</button>' +
            '<span class="text-xs font-bold text-slate-600">Câu ' + (inlineDictIdx + 1) + '/' + pool.length + (isDone ? ' • <span class="text-emerald-700">✓ Đã đạt</span>' : '') + '</span>' +
          '</div>' +
          '<div class="flex items-center gap-1.5">' +
            '<button type="button" id="mdInlinePrevV76" class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">← Trước</button>' +
            '<button type="button" id="mdInlineNextV76" class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">Sau →</button>' +
          '</div>' +
        '</div>' +
        '<div class="space-y-2">' +
          '<label class="text-xs font-bold text-slate-700 block">Gõ chính xác câu tiếng Anh bạn nghe được (chú ý âm cuối -s/-ed &amp; mạo từ):</label>' +
          '<input id="mdInlineInputV76" type="text" autocomplete="off" spellcheck="false" placeholder="Nhập câu tiếng Anh nghe được tại đây..." class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500" />' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<button type="button" id="mdInlineCheckV76" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">✓ Chấm &amp; So sánh từng từ</button>' +
            '<button type="button" id="mdInlineHintV76" class="px-3 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold">💡 Gợi ý nghĩa tiếng Việt</button>' +
            '<button type="button" id="mdInlineShowV76" class="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">👁 Hiện đáp án</button>' +
          '</div>' +
        '</div>' +
        '<div id="mdInlineFbV76" class="hidden rounded-xl border p-3 text-xs space-y-1.5"></div>' +
      '</div>';

    const playTxt = (rate) => {
      try {
        if (typeof window.speakText === 'function') window.speakText(cur.text || cur.en, 'en-GB', rate, 1.0);
        else if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(cur.text || cur.en);
          u.lang = 'en-GB'; u.rate = rate;
          (window.safeSpeakUtteranceV843 ? window.safeSpeakUtteranceV843(u) : window.speechSynthesis.speak(u));
        }
      } catch (e) {}
    };

    host.querySelectorAll('[data-md-lv]').forEach(b => {
      b.addEventListener('click', () => { inlineDictTier = Number(b.dataset.mdLv); inlineDictIdx = 0; renderInlineMicroDictV76(); });
    });
    host.querySelector('#mdInlinePlaySlowV76')?.addEventListener('click', () => playTxt(0.78));
    host.querySelector('#mdInlinePlayNormV76')?.addEventListener('click', () => playTxt(0.96));
    host.querySelector('#mdInlinePrevV76')?.addEventListener('click', () => { inlineDictIdx = (inlineDictIdx - 1 + pool.length) % pool.length; renderInlineMicroDictV76(); });
    host.querySelector('#mdInlineNextV76')?.addEventListener('click', () => { inlineDictIdx = (inlineDictIdx + 1) % pool.length; renderInlineMicroDictV76(); });

    const fb = host.querySelector('#mdInlineFbV76');
    host.querySelector('#mdInlineHintV76')?.addEventListener('click', () => {
      fb.className = 'rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950 space-y-1';
      fb.innerHTML = '<strong>💡 Gợi ý nghĩa:</strong> ' + esc(cur.vi || 'Nghe kỹ chủ ngữ, động từ và âm cuối.') + (cur.trap ? '<br><span class="text-amber-800">⚠️ Bẫy âm: ' + esc(cur.trap) + '</span>' : '');
    });
    host.querySelector('#mdInlineShowV76')?.addEventListener('click', () => {
      fb.className = 'rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800 space-y-1';
      fb.innerHTML = '<strong>Đáp án chuẩn:</strong> <span class="font-bold text-slate-950">' + esc(cur.text || cur.en) + '</span><br><span class="text-slate-600">' + esc(cur.vi || '') + '</span>';
    });
    host.querySelector('#mdInlineCheckV76')?.addEventListener('click', () => {
      const inp = host.querySelector('#mdInlineInputV76')?.value || '';
      const target = cur.text || cur.en || '';
      const tWords = normDictSimple(target).split(' ').filter(Boolean);
      const uWords = normDictSimple(inp).split(' ').filter(Boolean);
      // Order-preserving LCS alignment so repeated/scrambled words cannot game the score
      const m = tWords.length, n = uWords.length;
      const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
      for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
          dp[i][j] = tWords[i] === uWords[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
      const matchedTargetIdx = new Set();
      let i = 0, j = 0;
      while (i < m && j < n) {
        if (tWords[i] === uWords[j]) { matchedTargetIdx.add(i); i++; j++; }
        else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
        else j++;
      }
      let okCnt = matchedTargetIdx.size;
      const diffHtml = tWords.map((w, idx) => {
        const hit = matchedTargetIdx.has(idx);
        return '<span class="inline-block px-1.5 py-0.5 rounded mr-1 mb-1 font-bold ' + (hit ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900 underline') + '">' + esc(w) + '</span>';
      }).join('');
      const pct = Math.round((okCnt / Math.max(1, tWords.length)) * 100);
      const passed = pct >= 85;
      fb.className = 'rounded-xl border p-3 text-xs space-y-1.5 ' + (passed ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : 'border-amber-200 bg-amber-50 text-amber-950');
      fb.innerHTML =
        '<div class="font-extrabold">' + (passed ? '🎉 Chính xác ' + pct + '%! Đã lưu tiến độ Chặng 4.' : 'Chưa khớp hoàn toàn (' + pct + '%) — xem từ tô đỏ bên dưới:') + '</div>' +
        '<div>' + diffHtml + '</div>' +
        '<div class="text-slate-600"><strong>Câu chuẩn:</strong> ' + esc(target) + ' (' + esc(cur.vi || '') + ')</div>';
      if (passed) {
        const s = getSt();
        if (!Array.isArray(s.v66DictationDone)) s.v66DictationDone = [];
        if (!s.v66DictationDone.includes(cur.id)) {
          s.v66DictationDone.push(cur.id);
          saveSt();
          if (typeof window.renderFoundationRailV728 === 'function') window.renderFoundationRailV728();
        }
      }
    });
  }

  function syncFoundationListeningInlineV76() {
    const tabL = document.getElementById('tab-listening');
    if (!tabL) return;
    const found = isFoundationOn();
    let inlineHost = document.getElementById('foundationInlineMicroDictV76');
    const examBar = tabL.querySelector('.ielts-exam-bar');

    if (found) {
      if (!inlineHost) {
        inlineHost = document.createElement('div');
        inlineHost.id = 'foundationInlineMicroDictV76';
        inlineHost.className = 'space-y-3';
        const subBar = document.getElementById('listeningV75SubTabs');
        if (subBar && subBar.nextSibling) tabL.insertBefore(inlineHost, subBar.nextSibling);
        else if (examBar) tabL.insertBefore(inlineHost, examBar);
        else tabL.prepend(inlineHost);
      }
      inlineHost.classList.remove('hidden');
      if (examBar) examBar.classList.add('hidden');
      renderInlineMicroDictV76();
    } else {
      if (inlineHost) inlineHost.classList.add('hidden');
      if (examBar) examBar.classList.remove('hidden');
      const examWrap = document.getElementById('listeningExamModeWrap');
      const subBar = document.getElementById('listeningV75SubTabs');
      const dictQuick = document.getElementById('listeningV75DictQuickBar');
      if (subBar && examWrap && !examWrap.classList.contains('hidden')) {
        subBar.querySelectorAll('[data-l75]').forEach(b => {
          const on = b.dataset.l75 === 'part';
          b.className = on
            ? 'px-2.5 py-2 rounded-xl text-xs font-extrabold bg-brand-600 text-white shadow-xs transition-all'
            : 'px-2.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all';
        });
        if (dictQuick) dictQuick.classList.add('hidden');
      }
    }
  }

  // =========================================================================
  // 4. LISTENING BAND 8.0+ SPEED & AUTHENTIC AUDIO CHALLENGE BAR (BRIDGE / FULL)
  // =========================================================================
  function mountListeningBand8BarV76() {
    const tabL = document.getElementById('tab-listening');
    if (!tabL || document.getElementById('listeningBand8SpeedBarV76')) return;
    const bar = document.createElement('div');
    bar.id = 'listeningBand8SpeedBarV76';
    bar.className = 'rounded-xl border border-white/15 bg-white/10 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-100';
    bar.innerHTML =
      '<div class="flex flex-wrap items-center gap-2">' +
        '<span class="px-2 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/50 text-amber-200 text-[10px] font-extrabold">🔥 BAND 8.0+ LISTENING LAB</span>' +
        '<span class="font-bold text-slate-200">Tốc độ áp lực:</span>' +
        '<div class="inline-flex items-center gap-1">' +
          '<button type="button" data-lspeed="1.0" class="v76-speed-btn is-active px-2 py-0.5 rounded-md border border-white/20 font-extrabold text-[11px]">1.0x Chuẩn</button>' +
          '<button type="button" data-lspeed="1.15" class="v76-speed-btn px-2 py-0.5 rounded-md border border-white/20 bg-white text-slate-900 font-extrabold text-[11px]">1.15x Thực chiến</button>' +
          '<button type="button" data-lspeed="1.25" class="v76-speed-btn px-2 py-0.5 rounded-md border border-white/20 bg-white text-slate-900 font-extrabold text-[11px]">1.25x 8.5+</button>' +
        '</div>' +
      '</div>' +
      '<span class="text-[11px] font-medium text-slate-300">💡 Nạp MP3/M4A Cambridge thật để luyện nối âm &amp; giọng địa phương.</span>';

    const hubDrawer = document.getElementById('nativeAudioHubDrawer');
    if (hubDrawer) {
      hubDrawer.appendChild(bar);
    } else {
      bar.classList.add('hidden');
      tabL.appendChild(bar);
    }

    const rateSel = document.getElementById('listenSpeedSelect');
    const syncSpeedBtns = (val) => {
      const num = parseFloat(val || '1.0');
      bar.querySelectorAll('[data-lspeed]').forEach(x => {
        const on = Math.abs(parseFloat(x.dataset.lspeed) - num) < 0.01;
        x.classList.toggle('is-active', on);
        x.classList.toggle('bg-white', !on);
      });
    };
    if (rateSel) {
      syncSpeedBtns(rateSel.value);
      rateSel.addEventListener('change', () => syncSpeedBtns(rateSel.value));
    }

    bar.querySelectorAll('[data-lspeed]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rateStr = btn.dataset.lspeed || '1.0';
        const rate = Number(rateStr);
        syncSpeedBtns(rateStr);
        const sel = document.getElementById('listenSpeedSelect');
        if (sel) {
          if (![...sel.options].some(o => o.value === rateStr)) {
            const opt = document.createElement('option');
            opt.value = rateStr;
            opt.textContent = 'Tốc độ ' + rateStr + 'x';
            opt.className = 'bg-slate-800 text-white';
            sel.appendChild(opt);
          }
          sel.value = rateStr;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          sel.dispatchEvent(new Event('input', { bubbles: true }));
        }
        document.querySelectorAll('#tab-listening audio, #tab-mocktest audio').forEach(a => {
          try { a.playbackRate = rate; } catch (e) {}
        });
        window.__v58ListeningRate = rate;
        window.__preferredListeningRateV76 = rate;
        if (typeof window.showToast === 'function') showToast('🎧 Đã đặt tốc độ luyện Listening: ' + rate + 'x', 'info');
      });
    });
  }

  // =========================================================================
  // 5. FULL 3-PART MOCK SPEAKING (14') INTEGRATED INTO MOCK TEST CENTER & TRF
  // =========================================================================
  const MOCK_SPEAKING_TOPIC_MAP_V76 = {
    mock1: 's0', mock2: 's1', mock3: 's2', mock4: 's3',
    mock5: 's4', mock6: 's5', mock7: 's6', mock8: 's13',
    mock9: 's16', mock10: 's18', mock11: 's20', mock12: 's52'
  };

  let mockSpkPart = 1; // 1 | 2 | 3 | 'score'
  let mockSpkRec = null;
  let mockSpkChunks = [];
  let mockSpkAudioUrl = null;
  let mockSpkRecording = false;
  let mockSpkStartTs = 0;
  let mockSpkDurationSec = 0;

  function findSpeakingTopicById(tid) {
    const pools = [
      (typeof SPEAKING_TOPICS !== 'undefined' && Array.isArray(SPEAKING_TOPICS)) ? SPEAKING_TOPICS : [],
      Array.isArray(window.SPEAKING_V68_EXTRA) ? window.SPEAKING_V68_EXTRA : [],
      Array.isArray(window.SPEAKING_V70_EXTRA) ? window.SPEAKING_V70_EXTRA : []
    ];
    for (const arr of pools) {
      const hit = arr.find(x => x && x.id === tid);
      if (hit) return hit;
    }
    return pools[0][0] || null;
  }

  function renderMockSpeakingV76(mockId, scoresObj) {
    const host = document.getElementById('mockSpeakingView');
    if (!host) return;
    const topicId = MOCK_SPEAKING_TOPIC_MAP_V76[mockId] || 's0';
    const topic = findSpeakingTopicById(topicId);
    if (!topic) {
      host.innerHTML = '<div class="bg-white rounded-2xl border p-5 text-sm text-slate-600">Đang tải bộ đề Speaking cho Mock Test... Hãy bấm mở tab Speaking trước 1 lần nếu chưa tải dữ liệu.</div>';
      if (window.IeltsLazyLoader?.loadSkillChunk) {
        window.IeltsLazyLoader.loadSkillChunk('speaking').then(() => renderMockSpeakingV76(mockId, scoresObj));
      }
      return;
    }

    const curS = (scoresObj && scoresObj.S !== null && scoresObj.S !== undefined) ? scoresObj.S : (window.__getMockSpeakingStateV76?.().scoreS ?? null);
    const speakEx = (txt) => {
      try {
        if (typeof window.speakText === 'function') window.speakText(txt, 'en-GB', 0.96, 1.0);
        else if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(txt);
          u.lang = 'en-GB'; u.rate = 0.96;
          (window.safeSpeakUtteranceV843 ? window.safeSpeakUtteranceV843(u) : window.speechSynthesis.speak(u));
        }
      } catch (e) {}
    };

    let bodyHtml = '';
    if (mockSpkPart === 1) {
      bodyHtml =
        '<div class="space-y-3">' +
          '<div class="flex items-center justify-between"><h4 class="text-sm font-extrabold text-slate-900">Part 1 — Introduction &amp; Interview (4–5 phút)</h4><span class="text-xs font-bold text-slate-500">Trả lời tự nhiên 3–4 câu/câu hỏi</span></div>' +
          (topic.part1 || []).map((item, idx) =>
            '<div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<p class="text-sm font-bold text-slate-900">' + (idx + 1) + '. ' + esc(item.q) + '</p>' +
                '<button type="button" data-mspk-ask="' + esc(item.q) + '" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0">🔊 Giám khảo hỏi</button>' +
              '</div>' +
              '<details class="text-xs"><summary class="cursor-pointer font-bold text-indigo-700 select-none">Xem mẫu tham khảo Band 8.0+ (sau khi nói xong)</summary><p class="mt-1.5 p-2.5 rounded-lg bg-white border border-indigo-100 text-slate-700 leading-relaxed">' + esc(item.a) + '</p></details>' +
            '</div>'
          ).join('') +
        '</div>';
    } else if (mockSpkPart === 2) {
      bodyHtml =
        '<div class="space-y-3">' +
          '<div class="flex items-center justify-between"><h4 class="text-sm font-extrabold text-slate-900">Part 2 — Individual Long Turn (1 phút chuẩn bị • 2 phút nói)</h4><button type="button" id="mspkAskP2Btn" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">🔊 Giám khảo đọc Cue Card</button></div>' +
          '<div class="rounded-2xl border-2 border-amber-300 bg-amber-50/60 p-4 space-y-2">' +
            '<p class="text-xs font-extrabold uppercase text-amber-800">Candidate Task Card</p>' +
            '<p class="text-sm sm:text-base font-extrabold text-slate-900">' + esc(topic.cueTitle) + '</p>' +
            '<p class="text-xs font-bold text-slate-600">You should say:</p>' +
            '<ul class="list-disc pl-5 text-xs sm:text-sm text-slate-800 space-y-1">' + (topic.cueBullets || []).map(b => '<li>' + esc(b) + '</li>').join('') + '</ul>' +
          '</div>' +
          '<textarea id="mspkP2Notes" rows="3" placeholder="Ghi chú nhanh 1 phút chuẩn bị (chỉ viết từ khóa, không viết cả câu)..." class="w-full rounded-xl border border-slate-300 p-3 text-xs sm:text-sm"></textarea>' +
          '<details class="text-xs"><summary class="cursor-pointer font-bold text-indigo-700 select-none">Xem bài mẫu Part 2 chuẩn 1.5–2 phút (Band 8.0–8.5)</summary><p class="mt-1.5 p-3 rounded-xl bg-white border border-indigo-100 text-slate-700 leading-relaxed">' + esc(topic.sample) + '</p></details>' +
        '</div>';
    } else if (mockSpkPart === 3) {
      bodyHtml =
        '<div class="space-y-3">' +
          '<div class="flex items-center justify-between"><h4 class="text-sm font-extrabold text-slate-900">Part 3 — Two-Way Analytical Discussion (4–5 phút)</h4><span class="text-xs font-bold text-indigo-700">Chuẩn Band 8.0+: 3–5 câu (Luận điểm → Cơ chế → Đối chiếu)</span></div>' +
          (topic.part3 || []).map((item, idx) =>
            '<div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<p class="text-sm font-bold text-slate-900">' + (idx + 1) + '. ' + esc(item.q) + '</p>' +
                '<button type="button" data-mspk-ask="' + esc(item.q) + '" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0">🔊 Giám khảo hỏi</button>' +
              '</div>' +
              '<details class="text-xs"><summary class="cursor-pointer font-bold text-indigo-700 select-none">Xem bài mẫu Part 3 Band 8.0–8.5 (60–85 từ)</summary><p class="mt-1.5 p-2.5 rounded-lg bg-white border border-indigo-100 text-slate-700 leading-relaxed">' + esc(item.a) + '</p></details>' +
            '</div>'
          ).join('') +
        '</div>';
    } else {
      const bandOpts = [4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0];
      const mkSel = (id, label, desc, def) =>
        '<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">' +
          '<div class="flex items-center justify-between gap-2"><label class="text-xs font-extrabold text-slate-900">' + label + '</label>' +
          '<select id="' + id + '" class="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-extrabold text-slate-900">' +
            bandOpts.map(v => '<option value="' + v + '"' + (v === def ? ' selected' : '') + '>Band ' + v.toFixed(1) + '</option>').join('') +
          '</select></div>' +
          '<p class="text-[11px] text-slate-500">' + desc + '</p>' +
        '</div>';
      bodyHtml =
        '<div class="space-y-3">' +
          '<h4 class="text-sm font-extrabold text-slate-900">Chấm điểm 4 tiêu chí IELTS Speaking &amp; Ghi vào Phiếu TRF</h4>' +
          '<p class="text-xs text-slate-600">Nghe lại bản ghi âm của bạn (đối chiếu với bài mẫu Part 1–2–3 ở trên) và chọn trung thực từng tiêu chí giám khảo:</p>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
            mkSel('mspkFC', '1. Fluency & Coherence (FC)', 'Nói liên tục không ngắt quãng dài, Part 3 triển khai đủ 3–5 câu có lập luận.', 6.5) +
            mkSel('mspkLR', '2. Lexical Resource (LR)', 'Dùng collocation tự nhiên, paraphrase linh hoạt, không nhồi idiom gượng.', 6.5) +
            mkSel('mspkGRA', '3. Grammatical Range & Accuracy', 'Kết hợp câu phức/nhượng bộ/điều kiện, ít lỗi thì và chia động từ.', 6.5) +
            mkSel('mspkPR', '4. Pronunciation (PR)', 'Rõ âm cuối -s/-ed, đúng trọng âm từ, có nhấn nhá ngữ điệu tự nhiên.', 6.5) +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-3 pt-2">' +
            '<div id="mspkCalcPreview" class="text-sm font-extrabold text-indigo-900">Band Speaking ước tính: 6.5</div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<button type="button" id="mspkSaveTrfBtn" class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-extrabold shadow-sm">✓ Lưu điểm Speaking vào Phiếu TRF</button>' +
              '<button type="button" id="mspkGoTrfBtn" class="px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-extrabold">📊 Mở Phiếu Điểm TRF →</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    host.innerHTML =
      '<div class="bg-white rounded-2xl border-2 border-slate-200 p-4 sm:p-5 space-y-4 shadow-sm">' +
        '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">' +
          '<div>' +
            '<span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 text-[10px] font-extrabold uppercase">IELTS Speaking Mock • 11–14 phút • Tích hợp TRF 4 kỹ năng</span>' +
            '<h3 class="text-sm sm:text-base font-extrabold text-slate-900 mt-1">' + esc(topic.title) + '</h3>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            (curS !== null ? '<span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-extrabold">✓ Điểm Mock Speaking: ' + Number(curS).toFixed(1) + '</span>' : '') +
            '<button type="button" id="mspkRecBtn" class="px-3.5 py-1.5 rounded-xl ' + (mockSpkRecording ? 'bg-rose-600 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white') + ' text-xs font-extrabold">' + (mockSpkRecording ? '⏹ Dừng ghi âm' : '🎙 Ghi âm lượt nói') + '</button>' +
          '</div>' +
        '</div>' +
        (mockSpkAudioUrl ? '<div class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-bold text-emerald-900">🎧 Bản ghi âm gần nhất (' + mockSpkDurationSec + ' giây):</span><audio controls src="' + mockSpkAudioUrl + '" class="h-8 max-w-full"></audio></div>' : '') +
        '<div class="flex flex-wrap items-center gap-1.5">' +
          [
            { k: 1, lbl: 'Part 1 (4–5\')' },
            { k: 2, lbl: 'Part 2 • Cue Card (3\')' },
            { k: 3, lbl: 'Part 3 • Xoáy sâu (5\')' },
            { k: 'score', lbl: '✓ Chấm & Lưu vào TRF' }
          ].map(p => '<button type="button" data-mspk-step="' + p.k + '" class="px-3 py-1.5 rounded-lg text-xs font-extrabold border ' + (String(mockSpkPart) === String(p.k) ? 'bg-brand-600 text-white border-brand-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100') + '">' + p.lbl + '</button>').join('') +
        '</div>' +
        bodyHtml +
      '</div>';

    host.querySelectorAll('[data-mspk-step]').forEach(b => {
      b.addEventListener('click', () => {
        const k = b.dataset.mspkStep;
        mockSpkPart = k === 'score' ? 'score' : Number(k);
        renderMockSpeakingV76(mockId, scoresObj);
      });
    });
    host.querySelectorAll('[data-mspk-ask]').forEach(b => {
      b.addEventListener('click', () => speakEx(b.dataset.mspkAsk));
    });
    host.querySelector('#mspkAskP2Btn')?.addEventListener('click', () => {
      speakEx(topic.cueTitle + '. You should say: ' + (topic.cueBullets || []).join(', ') + '. You have one minute to prepare.');
    });

    // Recording handler
    host.querySelector('#mspkRecBtn')?.addEventListener('click', async () => {
      if (mockSpkRecording && mockSpkRec) {
        try { mockSpkRec.stop(); } catch (e) {}
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (typeof showToast === 'function') showToast('Trình duyệt chưa cấp quyền micro để ghi âm.', 'warn');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mockSpkChunks = [];
        const preferredMimes = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'];
        const chosenMime = (typeof MediaRecorder.isTypeSupported === 'function')
          ? (preferredMimes.find(t => MediaRecorder.isTypeSupported(t)) || '')
          : '';
        mockSpkRec = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);
        mockSpkStartTs = Date.now();
        mockSpkRecording = true;
        mockSpkRec.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) mockSpkChunks.push(ev.data); };
        mockSpkRec.onstop = () => {
          mockSpkRecording = false;
          mockSpkDurationSec = Math.max(1, Math.round((Date.now() - mockSpkStartTs) / 1000));
          stream.getTracks().forEach(t => t.stop());
          if (mockSpkAudioUrl) { try { URL.revokeObjectURL(mockSpkAudioUrl); } catch (e) {} }
          const blob = new Blob(mockSpkChunks, { type: mockSpkRec.mimeType || chosenMime || 'audio/mp4' });
          mockSpkAudioUrl = URL.createObjectURL(blob);
          renderMockSpeakingV76(mockId, scoresObj);
        };
        mockSpkRec.start();
        renderMockSpeakingV76(mockId, scoresObj);
      } catch (e) {
        mockSpkRecording = false;
        if (typeof showToast === 'function') showToast('Không thể khởi động micro. Kiểm tra quyền trình duyệt.', 'warn');
      }
    });

    // Rubric calculator & Save to TRF
    const calcRubric = () => {
      const vals = ['mspkFC', 'mspkLR', 'mspkGRA', 'mspkPR'].map(id => Number(document.getElementById(id)?.value || 6.5));
      const avg = vals.reduce((a, b) => a + b, 0) / 4;
      const rounded = typeof calcComponentBand === 'function' ? calcComponentBand(vals[0], vals[1], vals[2], vals[3]) : Math.floor(avg * 2) / 2;
      const prev = document.getElementById('mspkCalcPreview');
      if (prev) prev.textContent = 'Band Speaking tự đánh giá: ' + rounded.toFixed(1) + ' (TB 4 tiêu chí, làm tròn thận trọng)';
      return rounded;
    };
    ['mspkFC', 'mspkLR', 'mspkGRA', 'mspkPR'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', calcRubric);
    });
    host.querySelector('#mspkSaveTrfBtn')?.addEventListener('click', () => {
      const b = calcRubric();
      if (typeof window.__setMockSpeakingScoreV76 === 'function') window.__setMockSpeakingScoreV76(b);
      if (typeof showToast === 'function') showToast('✓ Đã lưu Mock Speaking Band ' + b.toFixed(1) + ' (tự đánh giá) vào Phiếu điểm TRF!', 'success');
      renderMockSpeakingV76(mockId, { S: b });
    });
    host.querySelector('#mspkGoTrfBtn')?.addEventListener('click', () => {
      const trfBtn = document.querySelector('.mock-sec-tab[data-msect="trf"]');
      if (trfBtn) trfBtn.click();
    });
  }
  window.renderMockSpeakingV76 = renderMockSpeakingV76;

  // =========================================================================
  // 6. ONBOARDING MODAL AUTO-CLOSE GUARD + MASTER SYNC HOOK
  // =========================================================================
  function wrapSwitchTabV76() {
    if (typeof window.switchTab !== 'function' || window.__v76SwitchTabWrapped) return;
    window.__v76SwitchTabWrapped = true;
    const _orig = window.switchTab;
    window.switchTab = function patchedSwitchTabV76(tabId, opts) {
      // Auto-close Onboarding modal safely if user switches tab programmatically or via shortcut
      const ob = document.getElementById('v64OnboardingModal');
      if (ob && !ob.classList.contains('hidden')) ob.classList.add('hidden');
      const res = _orig.apply(this, arguments);
      setTimeout(() => {
        syncFoundationLabelsV76();
        if (tabId === 'grammar') {
          ensureGrammarFoundationNoticeAndFilter();
          mountGrammarStage0SubTabs();
        } else if (tabId === 'listening') {
          syncFoundationListeningInlineV76();
          mountListeningBand8BarV76();
        }
      }, 60);
      return res;
    };
  }

  function refreshAllV76() {
    syncFoundationLabelsV76();
    ensureGrammarFoundationNoticeAndFilter();
    mountGrammarStage0SubTabs();
    syncFoundationListeningInlineV76();
    mountListeningBand8BarV76();
  }
  window.refreshAllV76 = refreshAllV76;

  function bootV76() {
    wrapSwitchTabV76();
    window.addEventListener('ielts:tier:changed', () => setTimeout(refreshAllV76, 30));
    refreshAllV76();
  }

  if (window.__IELTS_RUNTIME_READY__) {
    setTimeout(bootV76, 180);
  } else {
    window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV76, 180), { once: true });
  }
})();
;

/* ==================== v790BugfixSuite ==================== */
(function () {
  'use strict';
  if (window.__V790_BUGFIX_SUITE__) return;
  window.__V790_BUGFIX_SUITE__ = true;

  const st = () => (typeof appState !== 'undefined' && appState) || window.appState || {};
  const toast = (m, t) => { try { if (typeof showToast === 'function') showToast(m, t || 'info'); } catch (e) {} };
  const tierNow = () => {
    const b = document.body;
    if (b.classList.contains('foundation-mode-v728')) return 'foundation';
    if (b.classList.contains('bridge-mode-v75')) return 'bridge';
    return 'full';
  };
  window.__v79Tier = tierNow;

  // ==================== A3. Roadmap tasks never dead-end into a locked tab ====================
  function wrapRoadmapExecV79() {
    if (typeof executeRoadmapAction !== 'function' || executeRoadmapAction.__v79) return;
    const prevExec = executeRoadmapAction;
    const wrapped = function executeRoadmapActionV79(action) {
      try {
        if (action && tierNow() === 'foundation') {
          const t = action.type;
          const tab = action.tab;
          const bridge = window.PreIeltsBridgeV70;
          if (t === 'readingMode' || t === 'readingDrill' || (t === 'tab' && tab === 'reading')) {
            if (bridge && typeof bridge.open === 'function') bridge.open('readers');
            toast('🌱 Chế độ Nền tảng: bài Reading học thuật được thay bằng Graded Readers A1–A2 cùng kỹ năng (đọc hiểu không dịch từng chữ).', 'info');
            return;
          }
          if (t === 'tab' && tab === 'writing') {
            if (bridge && typeof bridge.open === 'function') bridge.open('paragraph');
            else if (typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('builder');
            toast('🌱 Chế độ Nền tảng: bài Writing học thuật được thay bằng Paragraph Lab / Sentence Builder (viết câu & đoạn A0–A2).', 'info');
            return;
          }
          if (t === 'tab' && tab === 'mocktest') {
            if (typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('placement');
            toast('🌱 Chế độ Nền tảng: Thi thử 4 kỹ năng mở sau khi xong nền tảng — tạm luyện bằng Test Tầng 1 (15 câu A0–A2).', 'info');
            return;
          }
          if (t === 'tab' && tab === 'speaking') {
            if (typeof window.openSpeakingA0StudioV74 === 'function') window.openSpeakingA0StudioV74();
            toast('🌱 Chế độ Nền tảng: luyện nói bằng 15 Bài Nói Sinh tồn A0–A2 (ghi âm & chấm phát âm).', 'info');
            return;
          }
          if (t === 'diagnostic') {
            if (typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('placement');
            toast('🌱 Bài test phù hợp trình độ Nền tảng là Test Tầng 1 (15 câu A0–A2).', 'info');
            return;
          }
        }
      } catch (e) {}
      return prevExec.apply(this, arguments);
    };
    wrapped.__v79 = true;
    executeRoadmapAction = wrapped; // eslint-disable-line no-global-assign
  }

  // ==================== A5. Open the 0 → 8.0+ hour map (Handbook chapter 01) ====================
  window.openRoadmapMapV79 = function () {
    try { if (typeof switchTab === 'function') switchTab('handbook'); } catch (e) {}
    setTimeout(() => {
      const b = document.querySelector('#tab-handbook [data-hb-tab="roadmap"]');
      if (b) b.click();
      const top = document.getElementById('tab-handbook');
      if (top) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 650);
  };

  // ==================== A8. XP + study streak for the Foundation rooms (Phonics, IPA, Dictation, Readers, Builder, Paragraph, Speaking A0) ====================
  const XP_SOURCES_V79 = [
    { key: 'phonics', xp: 10, label: 'Hoàn thành 1 bài Phonics', read: s => {
      const o = (s.v70A0 && s.v70A0.phonicsDone) || {}; return Object.keys(o).filter(k => Number(o[k]) >= 66); } },
    { key: 'ipa', xp: 10, label: 'Hoàn thành 1 nhóm âm IPA', read: s => (Array.isArray(s.v66IpaDone) ? s.v66IpaDone.slice() : []) },
    { key: 'dict', xp: 3, label: 'Nghe–chép đúng 1 câu Micro-Dictation', read: s => (Array.isArray(s.v66DictationDone) ? s.v66DictationDone.slice() : []) },
    { key: 'reader', xp: 8, label: 'Đạt 1 bài Graded Reader', read: s => {
      const o = (s.v70A0 && s.v70A0.readersDone) || {}; return Object.keys(o).filter(k => Number(o[k] && o[k].scorePct) >= 66); } },
    { key: 'builder', xp: 4, label: 'Hoàn thành 1 bài Xây câu', read: s => (Array.isArray(s.v66BuilderDone) ? s.v66BuilderDone.slice() : []) },
    { key: 'para', xp: 10, label: 'Đạt 1 đoạn Paragraph Lab', read: s => {
      const o = (s.v70A0 && s.v70A0.paragraphsDone) || {}; return Object.keys(o).filter(k => o[k] && o[k].passed); } },
    { key: 'spka0', xp: 8, label: 'Hoàn thành 1 Bài Nói A0–A2', read: s => {
      const o = s.v74SpeakingA0Done || {}; return Object.keys(o).filter(k => o[k]); } }
  ];
  let xpScanTimerV79 = null;
  let xpScanBusyV79 = false;
  function scanFoundationXpV79() {
    if (xpScanBusyV79) return;
    xpScanBusyV79 = true;
    try {
      const s = st();
      if (!s || typeof s !== 'object') return;
      if (!s.completedItems || typeof s.completedItems !== 'object') s.completedItems = {};
      // First scan on an account that already has Foundation work: only record it (no retroactive XP, no toast spam)
      const seeding = !s.v79XpSeeded;
      let gained = 0; let n = 0; let lastLabel = ''; let marked = 0;
      XP_SOURCES_V79.forEach(src => {
        let ids = [];
        try { ids = src.read(s) || []; } catch (e) { ids = []; }
        ids.forEach(id => {
          const k = 'v79xp:' + src.key + ':' + id;
          if (s.completedItems[k]) return;
          s.completedItems[k] = { at: Date.now(), countAsDrill: false };
          marked += 1;
          if (!seeding) { gained += src.xp; n += 1; lastLabel = src.label; }
        });
      });
      if (seeding) s.v79XpSeeded = true;
      if (gained > 0) {
        s.xp = (Number(s.xp) || 0) + gained;
        try { if (typeof addDailyXp === 'function') addDailyXp(gained); } catch (e) {}
        try { if (typeof touchStudyStreak === 'function') touchStudyStreak(); } catch (e) {}
        try { if (typeof updateHeaderAndKPIs === 'function') updateHeaderAndKPIs(); } catch (e) {}
        toast('+' + gained + ' XP — ' + (n > 1 ? n + ' bài Nền tảng' : lastLabel), 'success');
      }
      if (gained > 0 || marked > 0 || seeding) persistV79(gained > 0 ? undefined : { silentSync: true });
    } finally {
      xpScanBusyV79 = false;
    }
  }
  function persistV79(opts) {
    try {
      window.__v79InternalSave = true;
      if (typeof window.saveState === 'function') window.saveState(opts);
    } catch (e) {} finally { window.__v79InternalSave = false; }
  }
  function hookSaveV79() {
    if (typeof window.saveState !== 'function' || window.saveState.__v79) return;
    const prevSave = window.saveState;
    const w = function saveStateV79() {
      const r = prevSave.apply(this, arguments);
      if (!window.__v79InternalSave) {
        clearTimeout(xpScanTimerV79);
        xpScanTimerV79 = setTimeout(() => {
          scanFoundationXpV79();
          try { window.dispatchEvent(new CustomEvent('ielts:v79-state-saved')); } catch (e) {}
        }, 260);
      }
      return r;
    };
    w.__v79 = true;
    window.saveState = w;
  }

  function bootV79Bugfix() {
    wrapRoadmapExecV79();
    hookSaveV79();
    // Old accounts: credit already-completed Foundation work once without toasts
    setTimeout(scanFoundationXpV79, 1200);
  }
  if (window.__IELTS_RUNTIME_READY__) bootV79Bugfix();
  else window.addEventListener('ielts:runtime-ready', bootV79Bugfix, { once: true });
  // pre-ielts-v66 may re-wrap executeRoadmapAction after boot: re-check lazily
  setTimeout(wrapRoadmapExecV79, 4000);

  // ==================== B16. TTS voices: drop Apple novelty voices, rank by quality, one voice per speaker ====================
  const NOVELTY_VOICE_RE_V79 = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Deranged|Hysterical)\b/i;
  const isNoveltyV79 = (v) => NOVELTY_VOICE_RE_V79.test(String((v && v.name) || ''));
  try {
    const ss = window.speechSynthesis;
    if (ss && typeof ss.getVoices === 'function' && !ss.getVoices.__v79) {
      const origGetVoices = ss.getVoices.bind(ss);
      const filteredGetVoices = function getVoicesV79() {
        const list = origGetVoices() || [];
        try { return Array.prototype.filter.call(list, v => !isNoveltyV79(v)); } catch (e) { return list; }
      };
      filteredGetVoices.__v79 = true;
      try { ss.getVoices = filteredGetVoices; } catch (e) {}
    }
    // eslint-disable-next-line no-undef
    if (typeof cachedVoices !== 'undefined' && Array.isArray(cachedVoices)) cachedVoices = cachedVoices.filter(v => !isNoveltyV79(v));
  } catch (e) {}

  const voiceScoreV79 = (v) => {
    const n = String((v && v.name) || '');
    let s = 0;
    if (/natural|neural|online|premium|enhanced|siri|google/i.test(n)) s += 2;
    if (/^(Fred|Junior|Ralph|Kathy|Albert|Princess|Agnes|Vicki|Victoria)\b/i.test(n)) s -= 2;
    return s;
  };
  const rankVoicesV79 = (vs) => vs.map((v, i) => ({ v, i, s: voiceScoreV79(v) })).sort((a, b) => (b.s - a.s) || (a.i - b.i)).map(x => x.v);
  const speakerKeyV79 = (t) => {
    const s = String((t && t.speaker) || '').trim().toLowerCase();
    return s || ('pitch:' + String((t && t.pitch) || 1));
  };
  // Order speakers by first appearance so the mapping is stable when playback resumes mid-way
  window.__v79SpeakerMap = function (turns) {
    const map = {};
    let n = 0;
    (Array.isArray(turns) ? turns : []).forEach(t => { const k = speakerKeyV79(t); if (!(k in map)) map[k] = n++; });
    return map;
  };
  window.__v79Voice = function (vs, turn, map) {
    if (!Array.isArray(vs) || !vs.length) return null;
    const ranked = rankVoicesV79(vs.filter(v => !isNoveltyV79(v)));
    if (!ranked.length) return null;
    if (ranked.length === 1) return ranked[0];
    const m = map || {};
    const k = speakerKeyV79(turn);
    if (!(k in m)) m[k] = Object.keys(m).length;
    return ranked[m[k] % ranked.length];
  };
  const accentWarnedV79 = {};
  window.__v79WarnAccent = function (matchCount, accent, totalCount) {
    if (matchCount > 0 || !totalCount) return;
    const k = String(accent || '');
    if (accentWarnedV79[k]) return;
    accentWarnedV79[k] = true;
    toast('🔈 Máy bạn chưa có giọng đọc ' + k + ' — app tạm dùng giọng tiếng Anh khác. Có thể cài thêm giọng trong Cài đặt hệ thống (iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói).', 'info');
  };
  let examRateWarnedV79 = false;
  window.__v79WarnExamRate = function () {
    if (examRateWarnedV79) return;
    examRateWarnedV79 = true;
    toast('⏱ Chế độ thi phát ở tốc độ tối thiểu 1.0x như phòng thi thật. Tốc độ 0.85x chỉ dùng cho bài luyện lẻ.', 'info');
  };

  // ==================== B21. Keep the "1 play only" lock (and answers) across a page reload of the same tab ====================
  const ATTEMPT_KEY_V79 = 'ielts_v79_listen_attempt';
  const plainObj = (o) => (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};
  function snapshotListenAttemptV79() {
    try {
      const o = {};
      /* global flPlayed, flAnswers, flSubmitted, flSecIdx, activeFlTestId, mockListPlayed, mockListAnswers, mockListSubmitted, mockListSecIdx, activeMockId */
      if (typeof flPlayed !== 'undefined' && !flSubmitted && Object.keys(flPlayed || {}).length) {
        o.fl = { t: activeFlTestId, p: flPlayed, a: flAnswers, s: flSecIdx, r: window.__flResumeV79 || {} };
      }
      if (typeof mockListPlayed !== 'undefined' && !mockListSubmitted && Object.keys(mockListPlayed || {}).length) {
        o.mock = { t: activeMockId, p: mockListPlayed, a: mockListAnswers, s: mockListSecIdx, r: window.__mockResumeV79 || {} };
      }
      if (o.fl || o.mock) sessionStorage.setItem(ATTEMPT_KEY_V79, JSON.stringify(o));
      else sessionStorage.removeItem(ATTEMPT_KEY_V79);
    } catch (e) {}
  }
  function restoreListenAttemptV79() {
    let o = null;
    try { o = JSON.parse(sessionStorage.getItem(ATTEMPT_KEY_V79) || 'null'); } catch (e) { o = null; }
    if (!o || typeof o !== 'object') return;
    const restored = [];
    try {
      /* global FULL_LISTENING_TESTS, MOCK_TESTS, renderFlSection, renderMockListening, activeMockSection */
      if (o.fl && typeof flPlayed !== 'undefined' && typeof FULL_LISTENING_TESTS !== 'undefined' && FULL_LISTENING_TESTS.some(t => t.id === o.fl.t)) {
        activeFlTestId = o.fl.t;
        flPlayed = plainObj(o.fl.p);
        flAnswers = plainObj(o.fl.a);
        flSecIdx = Math.max(0, parseInt(o.fl.s, 10) || 0);
        flSubmitted = false;
        window.__flResumeV79 = plainObj(o.fl.r);
        const sel = document.getElementById('flTestSelect');
        if (sel) sel.value = activeFlTestId;
        if (document.getElementById('flSectionSheet') && typeof renderFlSection === 'function') renderFlSection();
        restored.push('Full Test Listening');
      }
      if (o.mock && typeof mockListPlayed !== 'undefined' && typeof MOCK_TESTS !== 'undefined' && MOCK_TESTS[o.mock.t]) {
        activeMockId = o.mock.t;
        mockListPlayed = plainObj(o.mock.p);
        mockListAnswers = plainObj(o.mock.a);
        mockListSecIdx = Math.max(0, parseInt(o.mock.s, 10) || 0);
        mockListSubmitted = false;
        window.__mockResumeV79 = plainObj(o.mock.r);
        const ms = document.getElementById('mockTestSelect');
        if (ms) ms.value = activeMockId;
        if (typeof activeMockSection !== 'undefined' && activeMockSection === 'listening' && document.getElementById('mockListeningSheet') && typeof renderMockListening === 'function') renderMockListening();
        restored.push('Listening Thi thử');
      }
    } catch (e) {}
    if (restored.length) toast('↩ Đã khôi phục lượt ' + restored.join(' + ') + ' đang làm dở (đáp án + khóa nghe 1 lượt). Muốn làm lại từ đầu: bấm "Làm lại".', 'info');
  }
  setInterval(() => {
    if (document.hidden) return;
    const hasFl = typeof flPlayed !== 'undefined' && !flSubmitted && Object.keys(flPlayed || {}).length > 0;
    const hasMk = typeof mockListPlayed !== 'undefined' && !mockListSubmitted && Object.keys(mockListPlayed || {}).length > 0;
    if (hasFl || hasMk) snapshotListenAttemptV79();
  }, 10000);
  window.addEventListener('pagehide', snapshotListenAttemptV79);
  document.addEventListener('visibilitychange', () => { if (document.hidden) snapshotListenAttemptV79(); });

  // ==================== B18. Mock Writing: AI grading of both tasks (needs an API key) ====================
  let mockWriteAiSeqV79 = 0;
  window.gradeMockWritingAiV79 = async function () {
    /* global getAiConfig, openAiSettingsModal, callConfiguredAIJson, clampBand, calcComponentBand, recordPracticeBand, mockWriteDrafts, mockCurrentScores, WRITING_TASK1_PROMPTS, WRITING_TASK2_PROMPTS, serializeTask1VisualDataForAI, escapeHtml */
    let cfg = null;
    try { cfg = getAiConfig(); } catch (e) { cfg = null; }
    if (!cfg || !cfg.apiKey) {
      if (typeof window.openGeminiKeyGuideV79 === 'function') window.openGeminiKeyGuideV79();
      else if (typeof openAiSettingsModal === 'function') openAiSettingsModal();
      return;
    }
    const mcfg = MOCK_TESTS[activeMockId];
    if (!mcfg) return;
    const findW = window.findWritingPromptByIdV83;
    const t1 = findW ? findW(1, mcfg.writingT1Id || mcfg.writingTask1Id) : (WRITING_TASK1_PROMPTS.find(x => x.id === mcfg.writingT1Id) || WRITING_TASK1_PROMPTS[0]);
    const t2 = findW ? findW(2, mcfg.writingT2Id || mcfg.writingTask2Id) : (WRITING_TASK2_PROMPTS.find(x => x.id === mcfg.writingT2Id) || WRITING_TASK2_PROMPTS[0]);
    const w1 = String(mockWriteDrafts[1] || '').trim();
    const w2 = String(mockWriteDrafts[2] || '').trim();
    const wc = s => (s ? s.split(/\s+/).filter(Boolean).length : 0);
    if (!t1 || !t2 || wc(w1) < 40 || wc(w2) < 60) { toast('Hãy viết đủ cả Task 1 (≥40 từ) và Task 2 (≥60 từ) trước khi chấm AI.', 'warn'); return; }
    const box = document.getElementById('mockWriteAiResultV79');
    const btn = document.getElementById('mockWriteAiGradeBtnV79');
    const esc = (s) => (typeof escapeHtml === 'function' ? escapeHtml(String(s == null ? '' : s)) : String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
    if (btn) { btn.disabled = true; btn.textContent = '⏳ AI đang chấm 2 bài...'; }
    if (box) box.innerHTML = '<div class="p-3 rounded-xl border border-indigo-200 bg-indigo-50/70 text-xs text-indigo-800 font-semibold animate-pulse">Đang gửi Task 1 + Task 2 cho AI chấm theo 4 tiêu chí...</div>';
    const seq = ++mockWriteAiSeqV79;
    const mockIdAtStart = activeMockId;
    let t1Data = '';
    try { t1Data = typeof serializeTask1VisualDataForAI === 'function' ? serializeTask1VisualDataForAI(t1) : ''; } catch (e) { t1Data = ''; }
    const prompt = 'Bạn là giám khảo IELTS Writing chính thức, chấm khắt khe đúng chuẩn. Hãy chấm 2 bài Writing của CÙNG một đề thi thử theo 4 Band Descriptors (mốc 0.5, từ 3.0 đến 9.0). Task 1 dùng tiêu chí TA (Task Achievement), Task 2 dùng TR (Task Response). Bài thiếu số từ tối thiểu (Task 1: 150 từ, Task 2: 250 từ) phải bị trừ điểm TA/TR tương ứng. Trả về DUY NHẤT một JSON hợp lệ (không bọc markdown) với cấu trúc:\n'
      + '{"task1": {"ta": 6.5, "cc": 6.5, "lr": 6.0, "gra": 6.0, "summary": "2 câu nhận xét tiếng Việt, nêu điểm yếu lớn nhất"}, "task2": {"tr": 6.5, "cc": 6.5, "lr": 6.0, "gra": 6.0, "summary": "2 câu nhận xét tiếng Việt, nêu điểm yếu lớn nhất"}, "top_fixes": ["Việc cần sửa quan trọng nhất số 1 (tiếng Việt)", "số 2", "số 3"]}\n\n'
      + 'TASK 1 — Đề: ' + t1.prompt + '\n'
      + (t1Data ? 'DỮ LIỆU GỐC ĐỂ ĐỐI CHIẾU (nếu bài nêu sai số liệu, sai xu hướng hoặc thiếu Overview thì TA không quá 5.5–6.0):\n' + t1Data + '\n' : '')
      + '\nBài Task 1 (' + wc(w1) + ' từ):\n' + w1 + '\n\n'
      + 'TASK 2 — Đề: ' + t2.prompt + '\n\nBài Task 2 (' + wc(w2) + ' từ):\n' + w2;
    try {
      const res = await callConfiguredAIJson(prompt, cfg);
      if (seq !== mockWriteAiSeqV79 || activeMockId !== mockIdAtStart) {
        if (seq === mockWriteAiSeqV79) {
          const curBtn = document.getElementById('mockWriteAiGradeBtnV79');
          if (curBtn) { curBtn.disabled = false; curBtn.textContent = '🤖 Chấm AI cả 2 Task'; }
        }
        return;
      }
      const parsed = (res && res.parsed) || {};
      const p1 = parsed.task1 || {};
      const p2 = parsed.task2 || {};
      const ta = clampBand(p1.ta != null ? p1.ta : p1.ta_tr, 6.0);
      const cc1 = clampBand(p1.cc, 6.0); const lr1 = clampBand(p1.lr, 6.0); const gra1 = clampBand(p1.gra, 6.0);
      const tr = clampBand(p2.tr != null ? p2.tr : p2.ta_tr, 6.0);
      const cc2 = clampBand(p2.cc, 6.0); const lr2 = clampBand(p2.lr, 6.0); const gra2 = clampBand(p2.gra, 6.0);
      const b1 = calcComponentBand(ta, cc1, lr1, gra1);
      const b2 = calcComponentBand(tr, cc2, lr2, gra2);
      const weighted = Math.floor(((b1 + b2 * 2) / 3) * 2) / 2;
      mockCurrentScores.W = weighted;
      mockCurrentScores.wSrcV79 = 'ai';
      mockCurrentScores.trfSaved = false;
      try { recordPracticeBand('W', weighted); } catch (e) {}
      const cell = (k, v) => '<div class="bg-white rounded-lg p-1.5 border border-emerald-200"><span class="text-slate-500 block">' + k + '</span><strong>' + v.toFixed(1) + '</strong></div>';
      const fixes = Array.isArray(parsed.top_fixes) ? parsed.top_fixes.slice(0, 3) : [];
      if (box) {
        box.innerHTML = '<div class="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 space-y-2.5 text-slate-800">'
          + '<div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-extrabold uppercase text-emerald-900">🤖 Kết quả chấm AI (' + esc(res && res.usedModel) + ')</span><span class="text-lg font-extrabold text-brand-700">Writing ' + weighted.toFixed(1) + '</span></div>'
          + '<p class="text-xs font-bold">Task 1 → Band ' + b1.toFixed(1) + ' (1/3)</p><div class="grid grid-cols-4 gap-1.5 text-center text-[11px]">' + cell('TA', ta) + cell('CC', cc1) + cell('LR', lr1) + cell('GRA', gra1) + '</div>'
          + (p1.summary ? '<p class="text-xs leading-relaxed">' + esc(p1.summary) + '</p>' : '')
          + '<p class="text-xs font-bold">Task 2 → Band ' + b2.toFixed(1) + ' (2/3)</p><div class="grid grid-cols-4 gap-1.5 text-center text-[11px]">' + cell('TR', tr) + cell('CC', cc2) + cell('LR', lr2) + cell('GRA', gra2) + '</div>'
          + (p2.summary ? '<p class="text-xs leading-relaxed">' + esc(p2.summary) + '</p>' : '')
          + (fixes.length ? '<div><p class="text-xs font-extrabold uppercase text-rose-700">3 việc cần sửa trước tiên</p><ul class="list-disc pl-5 text-xs space-y-0.5">' + fixes.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul></div>' : '')
          + '<p class="text-[11px] text-emerald-800 font-semibold">✓ Đã cập nhật Writing ' + weighted.toFixed(1) + ' vào Phiếu điểm TRF và lịch sử band (nguồn: AI). Điểm AI vẫn là ước lượng — nên đối chiếu thêm với giáo viên.</p>'
          + '</div>';
      }
      if (btn) { btn.disabled = false; btn.textContent = '🤖 Chấm lại bằng AI'; }
      toast('🤖 AI chấm Writing Thi thử: Task 1 ' + b1.toFixed(1) + ' • Task 2 ' + b2.toFixed(1) + ' → ' + weighted.toFixed(1), 'success');
    } catch (err) {
      if (seq !== mockWriteAiSeqV79) return;
      if (btn) { btn.disabled = false; btn.textContent = '🤖 Thử chấm AI lại'; }
      if (box) box.innerHTML = '<div class="p-3 rounded-xl border border-rose-200 bg-rose-50 text-xs text-rose-800">Không chấm được bằng AI: ' + esc((err && err.message) || err) + '. Kiểm tra API key trong Cài đặt AI hoặc thử lại sau.</div>';
    }
  };

  function bootV79BugfixB() {
    try { restoreListenAttemptV79(); } catch (e) {}
  }
  if (window.__IELTS_RUNTIME_READY__) setTimeout(bootV79BugfixB, 300);
  else window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV79BugfixB, 300), { once: true });

})();
;

/* ==================== v790UpgradeSuite ==================== */
/* =====================================================================
 * IELTS Mastery Studio v79.0 — Upgrade Suite (lộ trình 0 → 8.0+)
 *  • 📅 Kế hoạch hôm nay (chia 20% ôn • 50% bài mới • 20% output • 10% input)
 *  • 🔁 Hàng ôn tập thống nhất (từ vựng SRS + Sổ lỗi SRS)
 *  • 🏁 Đường ray Toàn phần 6.5 → 8.0+ (7 chặng, cổng điểm thật)
 *  • 📥 Nhật ký Input ngoài app (XP tối đa 30/ngày)
 *  • 🐢 10 bài Hội thoại chậm A2 → B1 (modal luyện nghe)
 *  • 🔑 Hướng dẫn lấy API key Gemini • 🧾 Phiếu tự chấm • 📤 Xuất bài cho giáo viên • 📥 Nhập điểm giáo viên
 *  • Nhãn CEFR tham khảo cho cụm từ vựng
 * Dữ liệu nằm trong appState (đồng bộ Cloud + file sao lưu JSON).
 * ===================================================================== */
(function () {
  'use strict';
  if (window.__v790UpgradeSuite) return;
  window.__v790UpgradeSuite = true;

  // ------------------------------------------------------------------ helpers
  const st = () => (typeof appState !== 'undefined' && appState) || window.appState || {};
  let inRefresh = false;
  const save = (opts) => {
    try {
      if (typeof window.saveState === 'function') window.saveState(opts);
      else if (typeof saveState === 'function') saveState(opts);
    } catch (e) {}
  };
  const toast = (m, t) => { try { if (typeof showToast === 'function') showToast(m, t || 'info'); } catch (e) {} };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const localDate = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const todayStr = () => { try { if (typeof getLocalDateStr === 'function') return getLocalDateStr(); } catch (e) {} return localDate(new Date()); };
  const weekStartStr = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return localDate(d); };
  const cnt = (o) => Array.isArray(o) ? o.length : ((o && typeof o === 'object') ? Object.keys(o).length : 0);
  const kpiRefresh = () => { try { if (typeof updateHeaderAndKPIs === 'function') updateHeaderAndKPIs(); } catch (e) {} };
  const go = (tab) => { try { if (typeof window.switchTab === 'function') window.switchTab(tab); } catch (e) {} };
  const hasAi = () => { try { const c = (typeof getAiConfig === 'function') ? getAiConfig() : null; return Boolean(c && c.apiKey); } catch (e) { return false; } };
  const tier = () => {
    try { if (typeof window.getLearningTierV79 === 'function') return window.getLearningTierV79(); } catch (e) {}
    if (document.body.classList.contains('foundation-mode-v728')) return 'foundation';
    if (document.body.classList.contains('bridge-mode-v75')) return 'bridge';
    return 'full';
  };
  const avgLast = (arr, n) => {
    const a = (Array.isArray(arr) ? arr : []).map(Number).filter(x => Number.isFinite(x) && x > 0).slice(-n);
    return { count: a.length, avg: a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0 };
  };
  const fmtBand = (x) => (x ? (Math.round(x * 10) / 10).toFixed(1) : '—');
  const wordCount = (s) => (String(s || '').match(/[A-Za-z0-9'’-]+/g) || []).length;
  const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  // Band từ 4 tiêu chí: trung bình rồi làm tròn xuống 0.5 (giống calcComponentBand của app — ước lượng thận trọng)
  const bandFrom4 = (vals) => {
    const v = vals.map(Number);
    try { if (typeof calcComponentBand === 'function' && v.length === 4) { const r = calcComponentBand(v[0], v[1], v[2], v[3]); if (Number.isFinite(r)) return r; } } catch (e) {}
    return Math.floor((v.reduce((a, b) => a + b, 0) / v.length) * 2) / 2;
  };
  const awardXp = (gain) => {
    const s = st();
    s.xp = (Number(s.xp) || 0) + gain;
    try { if (typeof addDailyXp === 'function') addDailyXp(gain); } catch (e) {}
  };
  const touchStreak = () => { try { if (typeof touchStudyStreak === 'function') touchStudyStreak(); } catch (e) {} };

  // ------------------------------------------------------------------ 40: CEFR reference label
  window.__v79CefrLabel = function (band) {
    const raw = String(band == null ? '' : band);
    const m = /^\s*(?:band\s*)?(\d(?:\.\d)?)/i.exec(raw);
    if (!m) return raw;
    const b = parseFloat(m[1]);
    if (!(b > 0 && b <= 9)) return raw;
    const lvl = b >= 8 ? 'C1+' : b >= 7 ? 'C1' : b >= 6 ? 'B2' : b >= 4.5 ? 'B1' : 'A2';
    return 'CEFR ≈ ' + lvl;
  };

  // ------------------------------------------------------------------ 36: unified review count
  window.getUnifiedDueCountV79 = function () {
    const s = st();
    const now = Date.now();
    let vocab = 0, errors = 0, legacy = 0;
    const vs = (s.vocabSrs && typeof s.vocabSrs === 'object') ? s.vocabSrs : {};
    Object.keys(vs).forEach(k => {
      const r = vs[k];
      if (r && typeof r === 'object' && (!r.nextReviewAt || r.nextReviewAt <= now)) vocab++;
    });
    (Array.isArray(s.errorLog) ? s.errorLog : []).forEach(e => {
      if (!e || typeof e !== 'object' || e.resolved) return;
      const nr = (e.srs && typeof e.srs === 'object') ? Number(e.srs.nextReview || 0) : 0;
      if (nr <= now) errors++;
    });
    ['errorSrs', 'grammarErrorSrs'].forEach(key => {
      const m = s[key];
      if (!m || typeof m !== 'object') return;
      Object.keys(m).forEach(k => {
        const r = m[k];
        if (!r || typeof r !== 'object') return;
        const t = Number(r.nextReviewAt != null ? r.nextReviewAt : r.nextReview);
        if (Number.isFinite(t) && t > 0 && t <= now) legacy++;
      });
    });
    const total = vocab + errors + legacy;
    const minutes = total ? Math.max(5, Math.ceil((vocab * 0.3 + (errors + legacy)) / 5) * 5) : 0;
    return { vocab, errors, legacy, total, minutes };
  };

  function reviewState() {
    const s = st();
    const d = todayStr();
    if (!s.unifiedReviewV79 || typeof s.unifiedReviewV79 !== 'object' || s.unifiedReviewV79.date !== d) s.unifiedReviewV79 = { date: d, marked: {} };
    if (!s.unifiedReviewV79.marked || typeof s.unifiedReviewV79.marked !== 'object') s.unifiedReviewV79.marked = {};
    return s.unifiedReviewV79;
  }
  function reviewGroups() {
    const u = window.getUnifiedDueCountV79();
    const rv = reviewState();
    return [
      { key: 'vocab', icon: '🗂️', label: 'Từ vựng (thẻ SRS)', due: u.vocab },
      { key: 'errors', icon: '📕', label: 'Sổ lỗi (ôn lỗi đã mắc)', due: u.errors + u.legacy }
    ].map(g => Object.assign(g, { done: g.due === 0 || Boolean(rv.marked[g.key]) }));
  }
  async function openVocabDue() {
    go('vocab');
    try { if (window.IeltsLazyLoader && typeof window.IeltsLazyLoader.loadSkillChunk === 'function') await window.IeltsLazyLoader.loadSkillChunk('vocab'); } catch (e) {}
    setTimeout(() => {
      try {
        if (typeof dueOnlyMode !== 'undefined' && !dueOnlyMode) {
          const b = document.getElementById('toggleDueOnlyBtn');
          if (b) b.click();
        }
      } catch (e) {}
      try { const c = document.getElementById('cardWord'); if (c) c.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    }, 250);
    toast('🔁 Đã mở các thẻ từ vựng đến hạn (bộ lọc “Đến hạn ôn” đang bật). Chấm Quên/Khó/Tốt/Dễ cho từng thẻ.', 'info');
  }
  function openErrorsDue() {
    go('errorlog');
    let tries = 0;
    const t = setInterval(() => {
      const b = document.getElementById('startErrorSrsSessionBtn');
      if (b || ++tries > 25) {
        clearInterval(t);
        if (b) { try { b.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} b.click(); }
      }
    }, 150);
  }
  window.startUnifiedReviewV79 = function () {
    const groups = reviewGroups();
    const next = groups.find(g => !g.done && g.due > 0);
    if (!next) { toast('✓ Hôm nay không còn mục nào đến hạn ôn. Tuyệt vời!', 'success'); return; }
    if (next.key === 'vocab') openVocabDue(); else openErrorsDue();
  };
  function markReviewGroup(key, on) {
    const rv = reviewState();
    if (on) rv.marked[key] = true; else delete rv.marked[key];
    save();
    scheduleRefresh(50);
  }

  // ------------------------------------------------------------------ E: Input log
  const INPUT_TARGETS = { foundation: 120, bridge: 210, full: 300 };
  const INPUT_SOURCES = [
    { lvl: 'A1–A2', name: 'VOA Learning English', url: 'https://learningenglish.voanews.com', kind: 'listen', how: 'Bản tin đọc chậm có phụ đề: nghe 1 lần không nhìn chữ, lần 2 nhìn script, chép lại 3 câu.' },
    { lvl: 'A1–A2', name: 'British Council LearnEnglish', url: 'https://learnenglish.britishcouncil.org', kind: 'listen', how: 'Chọn mục Listening/Reading đúng cấp A1–A2, làm bài tập đi kèm rồi đọc transcript.' },
    { lvl: 'A1–A2', name: 'ELLLO', url: 'https://www.elllo.org', kind: 'listen', how: 'Hội thoại ngắn nhiều giọng thật: nghe trước, đoán ý, rồi mở script kiểm tra.' },
    { lvl: 'B1–B2', name: 'BBC Learning English (6 Minute English)', url: 'https://www.bbc.co.uk/learningenglish', kind: 'listen', how: 'Mỗi tập 6 phút: ghi 5 từ/cụm mới vào tab Từ vựng (Thêm từ của tôi).' },
    { lvl: 'B1–B2', name: 'Breaking News English', url: 'https://breakingnewsenglish.com', kind: 'read', how: 'Cùng một tin có nhiều cấp độ: đọc cấp 3–5, nghe bản đọc chậm rồi bản nhanh.' },
    { lvl: 'B1–B2', name: 'TED-Ed', url: 'https://ed.ted.com', kind: 'listen', how: 'Video ~5 phút: lần 1 bật phụ đề tiếng Anh, lần 2 tắt phụ đề và tóm tắt 3 câu.' },
    { lvl: 'B2–C1', name: 'TED Talks', url: 'https://www.ted.com', kind: 'listen', how: 'Nghe 1 bài/tuần, nói lại ý chính trong 2 phút (luyện Speaking Part 3).' },
    { lvl: 'B2–C1', name: 'The Conversation', url: 'https://theconversation.com', kind: 'read', how: 'Bài viết của giới học thuật — văn phong gần Reading Academic: gạch chân luận điểm và ví dụ.' },
    { lvl: 'B2–C1', name: 'Đề luyện miễn phí trên ielts.org / British Council', url: 'https://ielts.org', kind: 'read', how: 'Làm đề mẫu chính thức có bấm giờ, ghi lỗi sai vào Sổ lỗi.' },
    { lvl: 'B2–C1', name: 'Sách Cambridge IELTS 10–19 (mua ngoài)', url: '', kind: 'read', how: 'Đề thi thật đã dùng: giai đoạn 6.5 → 8.0 làm 1 đề/tuần, chép câu sai vào Sổ lỗi.' }
  ];
  const tierLevels = { foundation: ['A1–A2'], bridge: ['A1–A2', 'B1–B2'], full: ['B1–B2', 'B2–C1'] };

  function normInputLog() {
    const s = st();
    const arr = Array.isArray(s.inputLogV79) ? s.inputLogV79 : [];
    const clean = arr
      .filter(e => e && typeof e === 'object' && /^\d{4}-\d{2}-\d{2}$/.test(String(e.date)) && (e.kind === 'listen' || e.kind === 'read') && Number.isFinite(Number(e.minutes)) && Number(e.minutes) > 0)
      .map(e => ({ id: String(e.id || uid('in')).slice(0, 40), date: String(e.date), kind: e.kind, minutes: Math.min(300, Math.max(1, Math.round(Number(e.minutes)))), source: String(e.source || '').slice(0, 80) }));
    if (clean.length > 2000) clean.splice(0, clean.length - 2000);
    s.inputLogV79 = clean;
    return clean;
  }
  function inputStats() {
    const log = normInputLog();
    const d = todayStr();
    const ws = weekStartStr();
    const today = log.filter(e => e.date === d).reduce((a, e) => a + e.minutes, 0);
    const week = log.filter(e => e.date >= ws && e.date <= d).reduce((a, e) => a + e.minutes, 0);
    return { today, week, target: INPUT_TARGETS[tier()] || 300, log };
  }
  window.addInputLogV79 = function (kind, minutes, source) {
    const m = Math.round(Number(minutes));
    if (kind !== 'listen' && kind !== 'read') kind = 'listen';
    if (!Number.isFinite(m) || m < 1 || m > 300) { toast('Số phút cần từ 1 đến 300.', 'warn'); return false; }
    const s = st();
    const log = normInputLog();
    const d = todayStr();
    log.push({ id: uid('in'), date: d, kind, minutes: m, source: String(source || '').trim().slice(0, 80) || (kind === 'listen' ? 'Nghe tự chọn' : 'Đọc tự chọn') });
    if (log.length > 2000) log.splice(0, log.length - 2000);
    // 1 XP / 5 phút, tối đa 30 XP/ngày — tính theo TỔNG phút trong ngày nên xóa rồi nhập lại không cộng thêm
    const todayMin = log.filter(e => e.date === d).reduce((a, e) => a + e.minutes, 0);
    if (!s.inputXpV79 || typeof s.inputXpV79 !== 'object' || s.inputXpV79.date !== d) s.inputXpV79 = { date: d, xp: 0 };
    const targetXp = Math.min(30, Math.floor(todayMin / 5));
    const gain = Math.max(0, targetXp - (Number(s.inputXpV79.xp) || 0));
    if (gain > 0) { s.inputXpV79.xp = (Number(s.inputXpV79.xp) || 0) + gain; awardXp(gain); }
    touchStreak();
    save();
    kpiRefresh();
    toast(gain > 0
      ? '📥 Đã ghi ' + m + ' phút ' + (kind === 'listen' ? 'nghe' : 'đọc') + ' • +' + gain + ' XP'
      : '📥 Đã ghi ' + m + ' phút. ' + (targetXp >= 30 ? '(XP input hôm nay đã đạt tối đa 30)' : '(cứ đủ 5 phút được +1 XP)'), 'success');
    scheduleRefresh(30);
    return true;
  };
  window.deleteInputLogV79 = function (id) {
    const s = st();
    const log = normInputLog();
    const i = log.findIndex(e => e.id === id);
    if (i < 0) return false;
    log.splice(i, 1);
    s.inputLogV79 = log;
    save();
    scheduleRefresh(30);
    return true;
  };

  function renderInputLog() {
    const el = document.getElementById('inputLogV79');
    if (!el) return;
    if (el.contains(document.activeElement) && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return; // đang gõ → không vẽ lại
    const t = tier();
    const { today, week, target, log } = inputStats();
    if (t === 'foundation' && (Number(st().xp) || 0) < 50 && today === 0 && log.length === 0) {
      el.classList.add('hidden'); el.innerHTML = ''; return;
    }
    el.classList.remove('hidden');
    const pct = Math.min(100, Math.round((week / target) * 100));
    const levels = tierLevels[t] || tierLevels.full;
    const recent = log.slice(-5).reverse();
    const opts = INPUT_SOURCES.map((x, i) => '<option value="' + i + '"' + (levels.includes(x.lvl) ? '' : ' class="text-slate-400"') + '>' + esc(x.lvl + ' • ' + x.name) + '</option>').join('');
    const srcHtml = ['A1–A2', 'B1–B2', 'B2–C1'].map(lv => {
      const rec = levels.includes(lv);
      return '<div class="space-y-1.5"><p class="text-[11px] font-extrabold ' + (rec ? 'text-sky-800' : 'text-slate-500') + '">' + lv + (rec ? ' • phù hợp chặng hiện tại' : '') + '</p>' +
        INPUT_SOURCES.filter(x => x.lvl === lv).map(x =>
          '<div class="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-700"><strong class="text-slate-900">' +
          (x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer" class="underline decoration-dotted text-sky-800">' + esc(x.name) + ' ↗</a>' : esc(x.name)) +
          '</strong> — ' + esc(x.how) + '</div>').join('') + '</div>';
    }).join('');
    const wasOpen = Boolean(el.querySelector('#inputLogDetailsV80[open]'));
    el.className = 'rounded-2xl border border-sky-200 bg-white p-3.5 sm:p-4 space-y-2.5 shadow-sm';
    el.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div class="space-y-0.5"><h3 class="text-sm font-extrabold text-slate-900">📥 Nhật ký Input ngoài app <span class="text-xs font-extrabold text-sky-800" id="inputWeekTotalV79">(' + week + '/' + target + ' phút tuần • ' + today + '’ hôm nay)</span></h3>' +
        '<p class="text-[11px] text-slate-500">1 XP / 5 phút nghe/đọc thật, tối đa 30 XP/ngày.</p></div>' +
        '<div class="flex items-center gap-1.5"><button type="button" id="inputQuick15BtnV80" class="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-extrabold">+15’ Nghe nhanh</button></div>' +
      '</div>' +
      '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full rounded-full ' + (pct >= 100 ? 'bg-emerald-500' : 'bg-sky-500') + '" style="width:' + pct + '%"></div></div>' +
      '<details id="inputLogDetailsV80"' + (wasOpen ? ' open' : '') + ' class="rounded-xl border border-slate-200 bg-slate-50/60"><summary class="cursor-pointer px-3 py-1.5 text-xs font-extrabold text-slate-700">✍️ Ghi chi tiết, xem lịch sử gần đây & nguồn miễn phí ▾</summary><div class="p-3 pt-2 space-y-3">' +
      '<form id="inputLogFormV79" novalidate class="flex flex-wrap items-end gap-2">' +
        '<label class="text-[11px] font-bold text-slate-600 flex flex-col gap-1">Loại<select id="inputKindV79" class="text-xs border border-slate-300 rounded-lg px-2 py-1.5 bg-white"><option value="listen">🎧 Nghe</option><option value="read">📖 Đọc</option></select></label>' +
        '<label class="text-[11px] font-bold text-slate-600 flex flex-col gap-1">Số phút<input id="inputMinsV79" type="number" inputmode="numeric" min="1" max="300" step="1" value="15" class="w-20 text-xs border border-slate-300 rounded-lg px-2 py-1.5"></label>' +
        '<label class="text-[11px] font-bold text-slate-600 flex flex-col gap-1 min-w-[180px] flex-1">Nguồn<select id="inputSrcV79" class="text-xs border border-slate-300 rounded-lg px-2 py-1.5 bg-white">' + opts + '<option value="other">Khác (tự gõ)…</option></select></label>' +
        '<input id="inputSrcOtherV79" type="text" maxlength="80" placeholder="Tên nguồn (vd: podcast…)" class="hidden text-xs border border-slate-300 rounded-lg px-2 py-1.5 flex-1 min-w-[160px]">' +
        '<button type="submit" id="inputAddBtnV79" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold">+ Ghi</button>' +
      '</form>' +
      (recent.length
        ? '<ul class="space-y-1" id="inputRecentV79">' + recent.map(e =>
            '<li class="flex items-center justify-between gap-2 text-[11px] text-slate-700 border-b border-slate-100 pb-1"><span>' + esc(e.date.slice(5)) + ' • ' + (e.kind === 'listen' ? '🎧' : '📖') + ' <strong>' + e.minutes + ' phút</strong> • ' + esc(e.source) + '</span>' +
            '<button type="button" data-v79-indel="' + esc(e.id) + '" class="px-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 font-bold" aria-label="Xóa">×</button></li>').join('') + '</ul>'
        : '<p class="text-[11px] text-slate-500 italic">Chưa có mục nào. Bắt đầu với 15 phút nghe VOA Learning English hoặc BBC 6 Minute English.</p>') +
      '<details class="rounded-xl border border-slate-200 bg-white"><summary class="cursor-pointer px-3 py-2 text-xs font-extrabold text-slate-800">📚 Nguồn miễn phí gợi ý theo trình độ (kèm cách dùng)</summary><div class="px-3 pb-3 space-y-2.5">' + srcHtml + '</div></details></div></details>';

    const q15 = el.querySelector('#inputQuick15BtnV80');
    if (q15) q15.addEventListener('click', () => window.addInputLogV79('listen', 15, 'Nghe nhanh 15 phút'));
    const form = el.querySelector('#inputLogFormV79');
    const srcSel = el.querySelector('#inputSrcV79');
    const other = el.querySelector('#inputSrcOtherV79');
    const kindSel = el.querySelector('#inputKindV79');
    const firstRec = INPUT_SOURCES.findIndex(x => levels.includes(x.lvl));
    if (firstRec >= 0) srcSel.value = String(firstRec);
    srcSel.addEventListener('change', () => {
      other.classList.toggle('hidden', srcSel.value !== 'other');
      const src = INPUT_SOURCES[Number(srcSel.value)];
      if (src) kindSel.value = src.kind;
    });
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const src = srcSel.value === 'other' ? other.value : ((INPUT_SOURCES[Number(srcSel.value)] || {}).name || '');
      if (window.addInputLogV79(kindSel.value, el.querySelector('#inputMinsV79').value, src)) {
        try { document.activeElement && document.activeElement.blur && document.activeElement.blur(); } catch (e) {}
      }
    });
    el.querySelectorAll('[data-v79-indel]').forEach(b => b.addEventListener('click', () => {
      if (window.confirm('Xóa mục nhật ký này? (XP đã cộng không bị trừ, nhưng nhập lại cũng không được cộng thêm)')) window.deleteInputLogV79(b.dataset.v79Indel);
    }));
  }

  // ------------------------------------------------------------------ 34: Full rail 6.5 → 8.0+
  function completeMocks() {
    const s = st();
    return (Array.isArray(s.mockHistory) ? s.mockHistory : []).filter(r => r && typeof r === 'object' && Number.isFinite(Number(r.overall)) &&
      (r.complete4V79 === true || (r.complete4V79 === undefined && Number.isFinite(Number(r.S)))));
  }
  function revisionCounts() {
    const s = st();
    const t1Ids = new Set((typeof WRITING_TASK1_PROMPTS !== 'undefined' && Array.isArray(WRITING_TASK1_PROMPTS)) ? WRITING_TASK1_PROMPTS.map(x => x && x.id) : []);
    const t1 = new Set(), t2 = new Set();
    (Array.isArray(s.v67RevisionHistory) ? s.v67RevisionHistory : []).forEach(r => {
      if (!r || !r.promptId) return;
      const id = String(r.promptId);
      if (t1Ids.has(id) || /^wt1/i.test(id) || r.task === 1) t1.add(id); else t2.add(id);
    });
    return { t1: t1.size, t2: t2.size };
  }
  function goListeningFullTest() {
    go('listening');
    setTimeout(() => { const b = document.getElementById('listenModeFullTestBtn'); if (b) b.click(); }, 300);
  }
  window.computeFullRailV79 = function () {
    const s = st();
    const pb = s.practiceBands || {};
    const pbFull = (s.practiceBandsFullV80 && typeof s.practiceBandsFullV80 === 'object') ? s.practiceBandsFullV80 : null;
    const ai = hasAi();
    const rGateArr = (pbFull && (pbFull.rTrackedV80 || (Array.isArray(pbFull.R) && pbFull.R.length > 0))) ? pbFull.R : pb.R;
    const lGateArr = (pbFull && (pbFull.lTrackedV80 || (Array.isArray(pbFull.L) && pbFull.L.length > 0))) ? pbFull.L : pb.L;
    const R3 = avgLast(rGateArr, 3), L4 = avgLast(lGateArr, 4), W3 = avgLast(pb.W, 3);
    const _isFullReadV91 = (k) => {
      if (typeof window.isFullAcademicReadingV91 === 'function') return window.isFullAcademicReadingV91(k);
      const id = String(k || '');
      if (/^r-v8[78]-/i.test(id)) return true;
      if (/^r-b/i.test(id) || id === 'r-m1') return false;
      return !(['r0','r0b','r1','r2','r3','r4','r5','r6','r7','r8','r9','r10','r11','r12','r16','r21','r22','r23'].includes(id));
    };
    const readDone = Object.keys((s.readingScores && typeof s.readingScores === 'object') ? s.readingScores : {}).filter(_isFullReadV91).length;
    const drills80 = Object.values((s.v757ReadDrills && typeof s.v757ReadDrills === 'object') ? s.v757ReadDrills : {})
      .filter(v => Number(v && typeof v === 'object' ? (v.pct != null ? v.pct : v.score) : v) >= 80).length;
    const upg = cnt(s.grammarUpgradeDoneV78), proof = cnt(s.grammarProofDoneV78);
    const advVocab = Object.entries((s.vocabSrs && typeof s.vocabSrs === 'object') ? s.vocabSrs : {}).filter(([k, v]) => !/^c0-/.test(k) && v && typeof v === 'object' && (Number(v.reps || 0) >= 1 || Number(v.interval || 0) >= 1)).length;
    const rev = revisionCounts();
    const bandLab = cnt(s.v757BandLabSeen);
    const spk = cnt(s.speakingDone), shadow = cnt(s.v68ShadowDone), p3 = cnt(s.v68Part3Sessions);
    const mocks = completeMocks();
    const last3 = mocks.slice(0, 3);
    const mockAvg = last3.length ? last3.reduce((a, r) => a + Number(r.overall), 0) / last3.length : 0;
    const LISTEN_SET_MAP = { mock1: 's1', mock9: 's1', mock2: 's2', mock10: 's2', mock3: 's3', mock7: 's3', mock4: 's4', mock8: 's4', mock5: 's5', mock11: 's5', mock6: 's6', mock12: 's6' };
    const distinctMocks = [];
    const seenListenSets = new Set();
    mocks.forEach(r => {
      const lKey = LISTEN_SET_MAP[String(r.mockId || '').toLowerCase()] || String(r.mockId || r.date || distinctMocks.length);
      if (!seenListenSets.has(lKey)) { seenListenSets.add(lKey); distinctMocks.push(r); }
    });
    const last3Distinct = distinctMocks.slice(0, 3);
    const parseRaw40 = (strVal, numVal) => {
      if (Number.isFinite(Number(numVal)) && Number(numVal) > 0) return Number(numVal);
      if (typeof strVal === 'number' && Number.isFinite(strVal)) return strVal;
      const m = /≈\s*(\d+)\s*\/\s*40|^(\d+)\s*\//.exec(String(strVal || ''));
      return m ? Number(m[1] || m[2]) : NaN;
    };
    const eightOk = (r) => {
      const rawL = parseRaw40(r.rawLV79, r.rawLNumV79);
      const rawR = parseRaw40(r.rawRV79, r.rawRNumV79);
      const lOk = Number.isFinite(rawL) ? rawL >= 35 : Number(r.L) >= 8;
      const rOk = Number.isFinite(rawR) ? rawR >= 35 : Number(r.R) >= 8;
      const wTrusted = !r.wSrcV79 || r.wSrcV79 === 'ai' || r.wSrcV79 === 'teacher';
      const sTrusted = r.sSrcV79 === 'ai' || r.sSrcV79 === 'teacher';
      const wsOk = wTrusted && sTrusted && Number(r.W) >= 7 && Number(r.S) >= 7;
      return Number(r.overall) >= 8 && lOk && rOk && wsOk;
    };
    const C = (label, ok, val) => ({ label, ok: Boolean(ok), val });
    const stages = [
      { key: 'reading7', num: 1, icon: '📖', title: 'Reading 7.0', sub: 'Đọc Academic đủ bài, điểm ổn định, vượt bẫy T/F/NG',
        checks: [C('≥ 6 bài Reading Academic đã chấm', readDone >= 6, readDone + '/6'),
                 C('TB 3 lần gần nhất Reading Academic ≥ 7.0', R3.count >= 3 && R3.avg >= 7, fmtBand(R3.avg) + (R3.count < 3 ? ' (' + R3.count + '/3 lần)' : '')),
                 C('4 bộ Killer Drills đạt ≥ 80%', drills80 >= 4, drills80 + '/4')],
        action: () => go('reading'), actionLabel: 'Luyện Reading' },
      { key: 'listening7', num: 2, icon: '🎧', title: 'Listening 7.0', sub: 'Full Test nghe 1 lượt ở tốc độ ≥ 1.0x',
        checks: [C('≥ 4 lần chấm Full Listening Test', L4.count >= 4, L4.count + '/4'),
                 C('TB 4 lần Full Listening gần nhất ≥ 7.0', L4.count >= 4 && L4.avg >= 7, fmtBand(L4.avg))],
        action: goListeningFullTest, actionLabel: 'Mở Full Test' },
      { key: 'lexgram', num: 3, icon: '🧩', title: 'Ngữ pháp & Từ vựng C1', sub: 'Upgrade Lab, Proofreading, 300 thẻ AWL/Collocation trong SRS',
        checks: [C('Upgrade Lab ≥ 18/22', upg >= 18, upg + '/22 (mốc ≥18)'),
                 C('Proofreading ≥ 8/10', proof >= 8, proof + '/10 (mốc ≥8)'),
                 C('≥ 300 thẻ từ vựng (ngoài Core 800) đang ôn SRS', advVocab >= 300, advVocab + '/300')],
        action: () => { go('grammar'); setTimeout(() => { const b = document.getElementById(upg < 18 ? 'gramModeUpgradeBtn' : 'gramModeProofBtn'); if (b) b.click(); }, 250); }, actionLabel: upg < 18 ? 'Mở Upgrade Lab' : 'Mở Proofreading', action2: () => go('vocab'), action2Label: 'Mở Từ vựng' },
      { key: 'writing7', num: 4, icon: '✍️', title: 'Writing 7.0', sub: 'Vòng Draft 1 → Draft 2 + Band Lab' + (ai ? '' : ' (chưa có AI: dùng Phiếu tự chấm / điểm giáo viên)'),
        checks: [C('≥ 4 đề Task 2 qua vòng Draft 1→2', rev.t2 >= 4, rev.t2 + '/4'),
                 C('≥ 2 đề Task 1 qua vòng Draft 1→2', rev.t1 >= 2, rev.t1 + '/2'),
                 C('Đã xem đủ 4 bộ Band Lab', bandLab >= 4, bandLab + '/4')]
          .concat(ai ? [C('TB 3 lần chấm Writing gần nhất ≥ 7.0', W3.count >= 3 && W3.avg >= 7, fmtBand(W3.avg))] : []),
        action: () => go('writing'), actionLabel: 'Mở Writing' },
      { key: 'speaking7', num: 5, icon: '🗣️', title: 'Speaking 7.0', sub: 'Bộ 3 Part, Shadowing' + (ai ? ', Giám khảo AI Part 3' : ''),
        checks: [C('≥ 10 bộ đề Speaking 3 Part', spk >= 10, spk + '/10'),
                 C('≥ 10 bài Shadowing', shadow >= 10, shadow + '/10')]
          .concat(ai ? [C('≥ 3 lượt Giám khảo AI Part 3', p3 >= 3, p3 + '/3')] : []),
        action: () => {
          if (shadow < 10 && typeof window.openBand8ProV68 === 'function') { window.openBand8ProV68('shadow'); return; }
          if (ai && p3 < 3 && typeof window.openBand8ProV68 === 'function') { window.openBand8ProV68('part3'); return; }
          go('speaking');
        },
        actionLabel: shadow < 10 ? 'Mở Shadowing (Pro)' : ((ai && p3 < 3) ? 'Mở AI Part 3 (Pro)' : 'Mở Speaking'),
        action2: () => go('speaking'),
        action2Label: 'Mở Speaking 3 Part' },
      { key: 'mock75', num: 6, icon: '🧪', title: 'Thi thử 7.5', sub: '3 đề Mock đủ 4 kỹ năng',
        checks: [C('≥ 3 đề Mock đủ 4 kỹ năng (có Speaking)', mocks.length >= 3, mocks.length + '/3'),
                 C('TB band tổng 3 đề gần nhất ≥ 7.5', last3.length >= 3 && mockAvg >= 7.5, fmtBand(mockAvg))],
        action: () => go('mocktest'), actionLabel: 'Vào Phòng Thi thử' },
      { key: 'final8', num: 7, icon: '🏆', title: 'Về đích 8.0+', sub: '3 đề bộ Listening độc lập ≥ 8.0, R/L ≥ 35/40, W/S ≥ 7.0 (AI/GV)',
        checks: [C('3 đề Mock độc lập gần nhất đều ≥ 8.0', last3Distinct.length >= 3 && last3Distinct.every(r => Number(r.overall) >= 8), last3Distinct.filter(r => Number(r.overall) >= 8).length + '/3'),
                 C('Mỗi đề: R & L ≥ 35/40, W & S ≥ 7.0 (AI/GV chấm)', last3Distinct.length >= 3 && last3Distinct.every(eightOk), last3Distinct.filter(eightOk).length + '/3')],
        action: () => go('mocktest'), actionLabel: 'Vào Phòng Thi thử' }
    ];
    stages.forEach(x => { x.passed = x.checks.every(c => c.ok); });
    const current = stages.find(x => !x.passed) || null;
    return { stages, current, passedCount: stages.filter(x => x.passed).length };
  };

  function renderFullRail() {
    const el = document.getElementById('fullRailV79');
    if (!el) return;
    const on = tier() === 'full';
    document.body.classList.toggle('v79-full-rail-on', on);
    el.classList.toggle('hidden', !on);
    if (!on) { el.innerHTML = ''; return; }
    const rail = window.computeFullRailV79();
    const pct = Math.round((rail.passedCount / 7) * 100);
    el.className = 'rounded-2xl border-2 border-brand-200 bg-white p-4 sm:p-5 space-y-3 shadow-sm';
    el.innerHTML =
      '<div class="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-2.5">' +
        '<div class="space-y-1"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-brand-100 text-brand-800">🏁 ĐƯỜNG RAY TOÀN PHẦN • 6.5 → 8.5+</span>' +
        '<h2 class="text-sm sm:text-base font-extrabold text-slate-900">7 chặng có cổng điểm thật — học theo thứ tự, chặng sau dùng kết quả chặng trước</h2></div>' +
        '<span class="text-xs font-extrabold text-brand-800">' + rail.passedCount + '/7 chặng • ' + pct + '%</span>' +
      '</div>' +
      '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full rounded-full bg-brand-600" style="width:' + pct + '%"></div></div>' +
      (rail.current ? '' : '<p class="text-sm font-extrabold text-emerald-700">🎉 Bạn đã đạt mọi cổng 8.0+. Hãy giữ phong độ: 1 đề Mock/tuần + Input ≥ 300 phút/tuần cho tới ngày thi.</p>') +
      (() => {
        const renderStageCard = (x) => {
          const isCur = rail.current && rail.current.key === x.key;
          const badge = x.passed ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">✓ Đạt</span>'
            : (isCur ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-brand-100 text-brand-800">▶ Đang học</span>'
              : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-600">⏳ Chặng sau</span>');
          const checks = (isCur || !x.passed) ? '<ul class="grid sm:grid-cols-2 gap-x-3 gap-y-0.5 pt-1">' + x.checks.map(c =>
            '<li class="text-[11px] ' + (c.ok ? 'text-emerald-700' : 'text-slate-600') + '">' + (c.ok ? '✓' : '○') + ' ' + esc(c.label) + ' <strong>(' + esc(c.val) + ')</strong></li>').join('') + '</ul>' : '';
          return '<div class="rounded-xl border ' + (isCur ? 'border-2 border-brand-300 bg-brand-50/40' : (x.passed ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200 bg-slate-50/60')) + ' p-3 space-y-1.5" data-v79-stage="' + x.key + '">' +
            '<div class="flex flex-wrap items-center justify-between gap-2"><div class="flex items-center gap-2"><span class="w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-extrabold ' + (x.passed ? 'bg-emerald-600 text-white' : (isCur ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-600')) + '">' + x.num + '</span>' +
            '<div><p class="text-xs sm:text-sm font-extrabold text-slate-900">' + x.icon + ' ' + esc(x.title) + '</p><p class="text-[11px] text-slate-500">' + esc(x.sub) + '</p></div></div>' + badge + '</div>' +
            (isCur || !x.passed ? checks : '') +
            '<div class="flex flex-wrap gap-1.5 pt-0.5"><button type="button" data-v79-rail-go="' + x.key + '" class="px-2.5 py-1 rounded-lg ' + (isCur ? 'bg-brand-600 hover:bg-brand-700 text-white' : 'border border-slate-300 bg-white hover:bg-slate-50 text-slate-800') + ' text-[11px] font-extrabold">' + (isCur ? 'Học tiếp: ' : '') + esc(x.actionLabel) + ' →</button>' +
            (x.action2 ? '<button type="button" data-v79-rail-go2="' + x.key + '" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[11px] font-extrabold">' + esc(x.action2Label) + ' →</button>' : '') + '</div>' +
          '</div>';
        };
        // v87.0 Sprint 3: 5 trục kỹ năng chạy SONG SONG + 2 chặng đích (Thi thử 7.5 -> Về đích 8.0+) mở tuần tự
        const parallelTracks = rail.stages.slice(0, 5);
        const capstoneTracks = rail.stages.slice(5);
        const passedSkills = parallelTracks.filter(x => x.passed).length;
        const sortedParallel = parallelTracks.slice().sort((a, b) => {
          if (a.passed !== b.passed) return a.passed ? 1 : -1;
          const aDone = a.checks.filter(c => c.ok).length / Math.max(1, a.checks.length);
          const bDone = b.checks.filter(c => c.ok).length / Math.max(1, b.checks.length);
          return aDone - bDone;
        });
        const renderParallelCard = (x) => {
          const badge = x.passed
            ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">✓ Đạt 7.0+</span>'
            : '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-brand-100 text-brand-800">▶ Song song</span>';
          const checks = '<ul class="space-y-0.5 pt-1">' + x.checks.map(c =>
            '<li class="text-[11px] ' + (c.ok ? 'text-emerald-700' : 'text-slate-600') + '">' + (c.ok ? '✓' : '○') + ' ' + esc(c.label) + ' <strong>(' + esc(c.val) + ')</strong></li>').join('') + '</ul>';
          return '<div class="rounded-xl border ' + (x.passed ? 'border-emerald-200 bg-emerald-50/30' : 'border-brand-200 bg-brand-50/25') + ' p-3 flex flex-col justify-between gap-2" data-v79-stage="' + x.key + '">' +
            '<div class="space-y-1">' +
              '<div class="flex items-center justify-between gap-1.5"><span class="text-xs sm:text-sm font-extrabold text-slate-900">' + x.icon + ' ' + esc(x.title) + '</span>' + badge + '</div>' +
              '<p class="text-[11px] text-slate-500">' + esc(x.sub) + '</p>' + checks +
            '</div>' +
            '<div class="flex flex-wrap gap-1.5 pt-1">' +
              '<button type="button" data-v79-rail-go="' + x.key + '" class="px-2.5 py-1 rounded-lg ' + (x.passed ? 'border border-slate-300 bg-white text-slate-700' : 'bg-brand-600 hover:bg-brand-700 text-white') + ' text-[11px] font-extrabold">' + esc(x.actionLabel) + ' →</button>' +
              (x.action2 ? '<button type="button" data-v79-rail-go2="' + x.key + '" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[11px] font-extrabold">' + esc(x.action2Label) + ' →</button>' : '') +
            '</div>' +
          '</div>';
        };
        const capstoneUnlocked = passedSkills >= 3 || capstoneTracks.some(x => x.passed);
        return '<div class="space-y-3">' +
          '<div class="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">5 Trục kỹ năng song song (tự xếp kỹ năng cần ưu tiên lên trước • ' + passedSkills + '/5 đạt)</div>' +
          '<div id="fullRailParallelGridV87" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">' + sortedParallel.map(renderParallelCard).join('') + '</div>' +
          '<div class="text-[11px] font-extrabold uppercase tracking-wide text-slate-500 pt-1">2 Cổng về đích tuần tự ' + (capstoneUnlocked ? '(Đã mở khóa)' : '(Khuyên đạt ≥ 3/5 trục kỹ năng trước khi thi dồn Mock)') + '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">' + capstoneTracks.map(renderStageCard).join('') + '</div>' +
        '</div>';
      })() +
      '<p class="text-[11px] text-slate-500">Điểm lấy từ lịch sử chấm thật trong app (practiceBands, Thi thử, Draft 1→2, Killer Drills…). Điểm AI/giáo viên/tự chấm được ghi rõ nguồn.</p>';
    el.querySelectorAll('[data-v79-rail-go]').forEach(b => b.addEventListener('click', () => {
      const x = rail.stages.find(z => z.key === b.dataset.v79RailGo); if (x) x.action();
    }));
    el.querySelectorAll('[data-v79-rail-go2]').forEach(b => b.addEventListener('click', () => {
      const x = rail.stages.find(z => z.key === b.dataset.v79RailGo2); if (x && x.action2) x.action2();
    }));
  }

  // ------------------------------------------------------------------ 35: Today plan
  const MINS_CHOICES = [30, 45, 60, 90, 120];
  function getDailyMins() {
    const s = st();
    const m = Number((s.roadmapPrefs && s.roadmapPrefs.mins) || (s.roadmapPace && s.roadmapPace.dailyMins) || 45) || 45;
    return MINS_CHOICES.reduce((best, x) => (Math.abs(x - m) < Math.abs(best - m) ? x : best), 45);
  }
  window.setDailyMinsV79 = function (m) {
    m = Number(m);
    if (!MINS_CHOICES.includes(m)) return;
    const s = st();
    s.roadmapPrefs = Object.assign({}, (s.roadmapPrefs && typeof s.roadmapPrefs === 'object') ? s.roadmapPrefs : {}, { mins: m });
    save();
    scheduleRefresh(20);
  };
  // v87.0 Sprint 3: Spiky-Profile 4 kỹ năng (tương thích ngược với ielts_learning_tier_v75)
  window.getSkillTiersV87 = function () {
    const s = st();
    const base = tier();
    const valid = (v) => (v === 'foundation' || v === 'bridge' || v === 'full') ? v : base;
    if (!s.skillTiersV87 || typeof s.skillTiersV87 !== 'object') {
      return { R: base, L: base, W: base, S: base };
    }
    return {
      R: valid(s.skillTiersV87.R),
      L: valid(s.skillTiersV87.L),
      W: valid(s.skillTiersV87.W),
      S: valid(s.skillTiersV87.S)
    };
  };
  window.syncSpikyTabUnlocksV88 = function () {
    if (!document.body) return;
    const sTiers = window.getSkillTiersV87();
    const rOpen = sTiers.R !== 'foundation';
    const wOpen = sTiers.W !== 'foundation';
    const sOpen = sTiers.S !== 'foundation';
    const nonFndCnt = ['R', 'L', 'W', 'S'].filter(k => sTiers[k] !== 'foundation').length;
    document.body.classList.toggle('v88-spiky-unlock-reading', rOpen);
    document.body.classList.toggle('v88-spiky-unlock-writing', wOpen);
    document.body.classList.toggle('v88-spiky-unlock-speaking', sOpen);
    document.body.classList.toggle('v88-spiky-unlock-mocktest', nonFndCnt >= 2);
  };

  window.autoSeedSkillTiersFromBandsV88 = function (force) {
    const s = st();
    if (!force && s.skillTiersV87 && typeof s.skillTiersV87 === 'object') {
      window.syncSpikyTabUnlocksV88();
      return s.skillTiersV87;
    }
    const cb = (s.currentBands && typeof s.currentBands === 'object') ? s.currentBands : {};
    const base = tier();
    const toTier = (b) => {
      const n = Number(b);
      if (!Number.isFinite(n) || n <= 0) return base;
      if (n < 4.5) return 'foundation';
      if (n < 6.5) return 'bridge';
      return 'full';
    };
    const hasAssessed = Boolean(s.hasAssessedBands || (s.diagnostic && Number(s.diagnostic.overall) > 0) || (s.v80Adaptive && s.v80Adaptive.completedAt));
    const hasAny = hasAssessed && ['R', 'L', 'W', 'S'].some(k => Number(cb[k]) > 0);
    if (hasAny) {
      s.skillTiersV87 = { R: toTier(cb.R), L: toTier(cb.L), W: toTier(cb.W), S: toTier(cb.S) };
      save({ silentSync: true });
    }
    window.syncSpikyTabUnlocksV88();
    return window.getSkillTiersV87();
  };

  window.setSkillTiersV87 = function (partial) {
    const s = st();
    const cur = window.getSkillTiersV87();
    const valid = (v, fb) => (v === 'foundation' || v === 'bridge' || v === 'full') ? v : fb;
    s.skillTiersV87 = {
      R: valid(partial && partial.R, cur.R),
      L: valid(partial && partial.L, cur.L),
      W: valid(partial && partial.W, cur.W),
      S: valid(partial && partial.S, cur.S)
    };
    window.syncSpikyTabUnlocksV88();
    const hbTabEl = document.getElementById('tab-handbook');
    if (hbTabEl && !hbTabEl.classList.contains('hidden') && typeof window.renderHandbookV72 === 'function') {
      try { window.renderHandbookV72({ scrollTop: false }); } catch (e) {}
    }
    save();
    return s.skillTiersV87;
  };

  // v90.2: Mục tiêu Band riêng từng kỹ năng (mặc định bằng Overall) + Recency Decay chống bỏ đói kỹ năng
  window.getSkillTargetsV90 = function () {
    const s = st();
    const t = tier();
    const fallback = Number((s.roadmapPrefs && s.roadmapPrefs.target) || s.targetBand || (t === 'foundation' ? 5.0 : t === 'bridge' ? 6.5 : 7.5));
    const clampB = (v) => {
      const n = Number(v);
      if (!Number.isFinite(n) || n < 4.0 || n > 9.0) return fallback;
      return Math.round(n * 2) / 2;
    };
    const raw = (s.skillTargetsV90 && typeof s.skillTargetsV90 === 'object') ? s.skillTargetsV90 : {};
    return { R: clampB(raw.R), L: clampB(raw.L), W: clampB(raw.W), S: clampB(raw.S) };
  };

  window.setSkillTargetsV90 = function (partial) {
    const s = st();
    const cur = window.getSkillTargetsV90();
    const clampB = (v, fb) => {
      const n = Number(v);
      if (!Number.isFinite(n) || n < 4.0 || n > 9.0) return fb;
      return Math.round(n * 2) / 2;
    };
    s.skillTargetsV90 = {
      R: clampB(partial && partial.R, cur.R),
      L: clampB(partial && partial.L, cur.L),
      W: clampB(partial && partial.W, cur.W),
      S: clampB(partial && partial.S, cur.S)
    };
    save();
    return s.skillTargetsV90;
  };

  window.recordSkillPracticeV90 = function (skillKey) {
    const k = String(skillKey || '').toUpperCase();
    if (!['R', 'L', 'W', 'S'].includes(k)) return;
    const s = st();
    if (!s.lastPracticedV90 || typeof s.lastPracticedV90 !== 'object') s.lastPracticedV90 = {};
    const td = todayStr();
    if (s.lastPracticedV90[k] !== td) {
      s.lastPracticedV90[k] = td;
      save({ silentSync: true });
    }
  };

  // v88.0 + v90.2: Động cơ ưu tiên kỹ năng thông minh (Mục tiêu từng kỹ năng + Recency Decay)
  window.pickPrioritySkillV88 = function () {
    const s = st();
    const t = tier();
    const sTiers = window.getSkillTiersV87();
    const targets = window.getSkillTargetsV90();
    const cb = (s.currentBands && typeof s.currentBands === 'object') ? s.currentBands : {};
    const pb = (s.practiceBands && typeof s.practiceBands === 'object') ? s.practiceBands : {};
    const latestBand = (k) => {
      const arr = Array.isArray(pb[k]) ? pb[k].map(Number).filter(n => Number.isFinite(n) && n > 0) : [];
      if (arr.length) {
        const tail = arr.slice(-3);
        return Math.round((tail.reduce((a, b) => a + b, 0) / tail.length) * 10) / 10;
      }
      const c = Number(cb[k]);
      if (Number.isFinite(c) && c > 0) return c;
      return sTiers[k] === 'foundation' ? 3.5 : sTiers[k] === 'bridge' ? 5.0 : 6.5;
    };
    const bands = { R: latestBand('R'), L: latestBand('L'), W: latestBand('W'), S: latestBand('S') };
    const lp = (s.lastPracticedV90 && typeof s.lastPracticedV90 === 'object') ? s.lastPracticedV90 : {};
    const todayMid = new Date(todayStr() + 'T00:00:00').getTime();
    const daysSince = (k) => {
      if (!lp[k]) return 0;
      const d = new Date(lp[k] + 'T00:00:00').getTime();
      if (!Number.isFinite(d)) return 0;
      return Math.max(0, Math.floor((todayMid - d) / 86400000));
    };
    const recencyDays = { R: daysSince('R'), L: daysSince('L'), W: daysSince('W'), S: daysSince('S') };
    const recencyBonus = (k) => Math.min(0.6, recencyDays[k] * 0.15);
    const tierWeight = (tk) => (tk === 'foundation' ? 0.6 : tk === 'bridge' ? 0.3 : 0);
    const scoreOf = (k) => Math.max(0, targets[k] - bands[k]) + tierWeight(sTiers[k]) + recencyBonus(k);

    const rScore = scoreOf('R'), lScore = scoreOf('L');
    const wScore = scoreOf('W'), sScore = scoreOf('S');
    const dayOdd = new Date().getDate() % 2 === 1;

    let primaryReceptive = 'R';
    let reasonReceptive = '';
    if (Math.abs(lScore - rScore) >= 0.2) {
      primaryReceptive = lScore > rScore ? 'L' : 'R';
      const other = primaryReceptive === 'L' ? 'R' : 'L';
      const win = primaryReceptive === 'L' ? 'Listening' : 'Reading';
      const lose = primaryReceptive === 'L' ? 'Reading' : 'Listening';
      const recNote = recencyDays[primaryReceptive] >= 3 ? ' • ' + recencyDays[primaryReceptive] + ' ngày chưa luyện' : '';
      reasonReceptive = 'Ưu tiên ' + win + ' (' + bands[primaryReceptive].toFixed(1) + '→' + targets[primaryReceptive].toFixed(1) + recNote + ') hơn ' + lose + ' (' + bands[other].toFixed(1) + '→' + targets[other].toFixed(1) + ')';
    } else if (recencyDays.L !== recencyDays.R) {
      primaryReceptive = recencyDays.L > recencyDays.R ? 'L' : 'R';
      const win = primaryReceptive === 'L' ? 'Listening' : 'Reading';
      reasonReceptive = 'Reading & Listening cân bằng — ưu tiên ' + win + ' (' + recencyDays[primaryReceptive] + ' ngày chưa luyện)';
    } else {
      primaryReceptive = dayOdd ? 'R' : 'L';
      reasonReceptive = 'Reading (' + bands.R.toFixed(1) + ') & Listening (' + bands.L.toFixed(1) + ') đang cân bằng — luân phiên đều';
    }

    let primaryProductive = 'W';
    let reasonProductive = '';
    if (Math.abs(wScore - sScore) >= 0.2) {
      primaryProductive = wScore > sScore ? 'W' : 'S';
      const other = primaryProductive === 'W' ? 'S' : 'W';
      const win = primaryProductive === 'W' ? 'Writing' : 'Speaking';
      const lose = primaryProductive === 'W' ? 'Speaking' : 'Writing';
      const recNote = recencyDays[primaryProductive] >= 3 ? ' • ' + recencyDays[primaryProductive] + ' ngày chưa luyện' : '';
      reasonProductive = 'Ưu tiên ' + win + ' (' + bands[primaryProductive].toFixed(1) + '→' + targets[primaryProductive].toFixed(1) + recNote + ') hơn ' + lose + ' (' + bands[other].toFixed(1) + '→' + targets[other].toFixed(1) + ')';
    } else if (recencyDays.S !== recencyDays.W) {
      primaryProductive = recencyDays.S > recencyDays.W ? 'S' : 'W';
      const win = primaryProductive === 'S' ? 'Speaking' : 'Writing';
      reasonProductive = 'Writing & Speaking cân bằng — ưu tiên ' + win + ' (' + recencyDays[primaryProductive] + ' ngày chưa luyện)';
    } else {
      const wCnt = cnt(s.v67RevisionHistory);
      const sCnt = cnt(s.speakingDone);
      primaryProductive = wCnt <= sCnt ? 'W' : 'S';
      reasonProductive = 'Writing (' + bands.W.toFixed(1) + ') & Speaking (' + bands.S.toFixed(1) + ') cân bằng — ưu tiên kỹ năng ít bài hơn';
    }

    return { bands, targets, recencyDays, primaryReceptive, primaryProductive, reasonReceptive, reasonProductive };
  };

  // v88.0 Gói 1: Phát hiện cần Chế độ Ngày nhẹ / Phục hồi (Catch-up 15')
  window.computeCatchupStatusV88 = function () {
    const s = st();
    const due = window.getUnifiedDueCountV79();
    const today = todayStr();
    const lastDate = s.lastActiveDateV88 || (s.todayPlanV79 && s.todayPlanV79.date !== today ? s.todayPlanV79.date : '') || '';
    let daysAway = 0;
    if (lastDate && lastDate !== today) {
      const d1 = new Date(lastDate + 'T00:00:00');
      const d2 = new Date(today + 'T00:00:00');
      const diff = Math.floor((d2.getTime() - d1.getTime()) / 86400000);
      if (Number.isFinite(diff) && diff > 0) daysAway = diff;
    }
    const backlogHeavy = due.total > 30;
    const awayLong = daysAway >= 3;
    const recommended = backlogHeavy || awayLong;
    let reason = '';
    if (awayLong && backlogHeavy) reason = 'Nghỉ ' + daysAway + ' ngày & tồn ' + due.total + ' mục ôn';
    else if (awayLong) reason = 'Bạn vừa quay lại sau ' + daysAway + ' ngày nghỉ';
    else if (backlogHeavy) reason = 'Đang tồn ' + due.total + ' mục SRS/Sổ lỗi đến hạn';
    return { recommended, daysAway, dueTotal: due.total, reason };
  };

  // v90.2: Mô hình tích phân giờ học phi tuyến theo nấc Band (Cambridge Guided Learning Hours)
  function integrateBandHoursV90(fromBand, toBand) {
    const a = Math.max(0, Math.min(8.5, Number(fromBand) || 0));
    const b = Math.max(a + 0.5, Math.min(9.0, Number(toBand) || (a + 1.0)));
    const segments = [
      { lo: 0.0, hi: 5.0, totalPerBand: 120, appPerBand: 50 },
      { lo: 5.0, hi: 6.5, totalPerBand: 180, appPerBand: 75 },
      { lo: 6.5, hi: 7.5, totalPerBand: 220, appPerBand: 92 },
      { lo: 7.5, hi: 9.0, totalPerBand: 280, appPerBand: 115 }
    ];
    let totalH = 0, appH = 0;
    segments.forEach(seg => {
      const overlap = Math.max(0, Math.min(b, seg.hi) - Math.max(a, seg.lo));
      if (overlap > 0) {
        totalH += overlap * seg.totalPerBand;
        appH += overlap * seg.appPerBand;
      }
    });
    return { totalHours: Math.round(totalH), appHours: Math.round(appH) };
  }

  window.computeRoadmapHoursEstimateV82 = function (opts) {
    const o = opts || {};
    const s = st();
    const prefs = (s.roadmapPrefs && typeof s.roadmapPrefs === 'object') ? s.roadmapPrefs : {};
    const t = o.tier || tier();
    const curBand = Number(o.curBand != null ? o.curBand : (prefs.cur || (t === 'foundation' ? 3.5 : t === 'bridge' ? 5.0 : 6.5)));
    const tgtBand = Number(o.tgtBand != null ? o.tgtBand : (prefs.target || s.targetBand || (t === 'foundation' ? 5.0 : t === 'bridge' ? 6.5 : 7.5)));
    const M = Number(o.mins != null ? o.mins : getDailyMins()) || 45;
    const bandGap = Math.max(0.5, tgtBand - curBand);
    const integral = integrateBandHoursV90(curBand, curBand + bandGap);
    const baseAppHours = Math.max(25, integral.appHours);
    const baseTotalHours = Math.max(60, integral.totalHours);

    // Khấu trừ tiến độ đã hoàn thành trên đường ray hiện tại
    let completedRatio = 0;
    try {
      if (t === 'foundation' && typeof window.computeFoundationRailStepsV728 === 'function') {
        const steps = window.computeFoundationRailStepsV728();
        if (steps.length) completedRatio = steps.reduce((a, x) => a + Math.min(100, Number(x.pct || 0)), 0) / (steps.length * 100);
      } else if (t === 'bridge' && typeof window.computeBridgeProgressV79 === 'function') {
        const bp = window.computeBridgeProgressV79();
        completedRatio = Math.min(1, ((Math.min(3, bp.readCount || 0) + Math.min(3, bp.listenCount || 0) + Math.min(2, bp.writeCount || 0) + Math.min(2, bp.speakCount || 0)) / 10));
      } else if (t === 'full' && typeof window.computeFullRailV79 === 'function') {
        const fr = window.computeFullRailV79();
        completedRatio = (fr.passedCount || 0) / 7;
      }
    } catch (e) {}
    completedRatio = Math.max(0, Math.min(1, completedRatio));
    const appHours = Math.max(15, Math.round(baseAppHours * (1 - completedRatio * 0.75)));
    const totalStudyHours = Math.max(35, Math.round(baseTotalHours * (1 - completedRatio * 0.75)));
    const estWeeks = Math.max(1, Math.ceil((appHours * 60) / (M * 6)));
    const estTotalWeeks = Math.max(estWeeks, Math.ceil((totalStudyHours * 60) / (M * 6)));

    // Xác định 3 Pha Đếm ngược Ngày thi (Xây nền >60d | Tăng tốc 30–60d | Nước rút <30d)
    let daysLeft = null;
    if (prefs.examDate) {
      const todayMid = new Date(); todayMid.setHours(0, 0, 0, 0);
      const examMid = new Date(prefs.examDate + 'T00:00:00');
      const diff = Math.ceil((examMid.getTime() - todayMid.getTime()) / 86400000);
      if (Number.isFinite(diff) && diff > 0) daysLeft = diff;
    }
    const examPhase = (daysLeft != null && daysLeft < 30) ? 'sprint'
      : (daysLeft != null && daysLeft <= 60) ? 'accelerate' : 'foundation';
    const examPhaseLabel = examPhase === 'sprint'
      ? '🔥 Pha 3: Nước rút (< 30 ngày • Tắt từ mới, dồn Mock & Sổ lỗi)'
      : examPhase === 'accelerate'
        ? '🚀 Pha 2: Tăng tốc (30–60 ngày • Đánh thẳng kỹ năng & dạng lỗi yếu)'
        : '🌱 Pha 1: Xây nền (> 60 ngày • Đi đều SRS, Input & Output)';

    const stFnd = integrateBandHoursV90(2.5, 4.5);
    const stBrg = integrateBandHoursV90(4.5, 6.5);
    const stFull = integrateBandHoursV90(6.5, 8.0);

    return {
      tier: t,
      curBand,
      tgtBand,
      bandGap,
      minsPerDay: M,
      baseAppHours,
      completedRatio,
      appHours,
      totalStudyHours,
      estWeeks,
      estTotalWeeks,
      daysLeft,
      examPhase,
      examPhaseLabel,
      stages: {
        foundation: { appHours: stFnd.appHours, totalHours: stFnd.totalHours },
        bridge: { appHours: stBrg.appHours, totalHours: stBrg.totalHours },
        full: { appHours: stFull.appHours, totalHours: stFull.totalHours }
      }
    };
  };

  // v90.2: Phân bổ phút động theo Pha đếm ngược (Xây nền / Tăng tốc / Nước rút)
  window.splitDailyMinutesV79 = function (M, hasDue, examPhase) {
    const r5 = (x) => Math.max(5, Math.round(x / 5) * 5);
    const ph = examPhase || 'foundation';
    if (ph === 'sprint') {
      const review = hasDue ? r5(M * 0.25) : r5(M * 0.2);
      const output = r5(M * 0.3);
      const fresh = Math.max(10, M - review - output);
      return { review, fresh, output, input: 0 };
    }
    if (ph === 'accelerate') {
      const review = hasDue ? r5(M * 0.25) : 0;
      const input = M >= 30 ? r5(M * 0.1) : 0;
      const output = r5(M * 0.3);
      const fresh = Math.max(10, M - review - input - output);
      return { review, fresh, output, input };
    }
    const review = hasDue ? r5(M * 0.2) : 0;
    const input = M >= 25 ? r5(M * 0.1) : 0;
    const output = r5(M * 0.2);
    const fresh = Math.max(10, M - review - input - output);
    return { review, fresh, output, input };
  };

  function metricSig(key) {
    const s = st();
    const pb = s.practiceBands || {};
    if (key.indexOf('frail:') === 0) {
      const steps = (typeof window.computeFoundationRailStepsV728 === 'function') ? window.computeFoundationRailStepsV728() : [];
      const x = steps.find(z => z.key === key.slice(6));
      return x ? x.progressText + '|' + x.pct : '';
    }
    switch (key) {
      case 'rl': return JSON.stringify([cnt(s.readingScores), cnt(s.listeningScores), pb.R || [], pb.L || [], s.slowDialogueV79 || {}, cnt(s.v757ReadDrills), (s.listeningDeepCounts || {}).FULL || 0, cnt(s.bridge2aMiniEssayV80), cnt(s.bridge2aSpkV80)]);
      case 'ws': return JSON.stringify([pb.W || [], pb.S || [], cnt(s.speakingDone), cnt(s.v67RevisionHistory), cnt(s.v68ShadowDone), cnt(s.v68Part3Sessions), cnt(s.v66DictationDone), cnt(s.v66BuilderDone), cnt(s.v74SpeakingA0Done), cnt(s.selfAssessV79), cnt(s.teacherScoresV79), cnt(s.v70A0 && s.v70A0.paragraphsDone), cnt(s.v757SttDone && s.v757SttDone.phonics), cnt(s.bridge2aMiniEssayV80), cnt(s.bridge2aSpkV80)]);
      case 'gv': return JSON.stringify([cnt(s.grammarUpgradeDoneV78), cnt(s.grammarProofDoneV78), cnt(s.vocabSrs), cnt(s.grammarScores)]);
      case 'ws_fnd_early': return JSON.stringify([cnt(s.v757SttDone && s.v757SttDone.phonics), cnt(s.v757SttDone && s.v757SttDone.speaking), cnt(s.v74SpeakingA0Done)]);
      case 'b2a_step': return JSON.stringify([cnt(s.bridge2aMiniEssayV80), cnt(s.bridge2aSpkV80)]);
      case 'ws_w': return JSON.stringify([pb.W || [], cnt(s.v67RevisionHistory), (Array.isArray(s.selfAssessV79) ? s.selfAssessV79.filter(x => x && x.skill === 'W').length : 0), (Array.isArray(s.teacherScoresV79) ? s.teacherScoresV79.filter(x => x && x.skill === 'W').length : 0)]);
      case 'ws_s': return JSON.stringify([pb.S || [], cnt(s.speakingDone), cnt(s.v68ShadowDone), cnt(s.v68Part3Sessions), (Array.isArray(s.selfAssessV79) ? s.selfAssessV79.filter(x => x && x.skill === 'S').length : 0), (Array.isArray(s.teacherScoresV79) ? s.teacherScoresV79.filter(x => x && x.skill === 'S').length : 0)]);
      case 'mock': return JSON.stringify([cnt(s.mockHistory), pb.L || [], pb.R || [], pb.W || []]);
      default: return '';
    }
  }

  window.__v79MetricSig = metricSig;

  function slowDoneCount() { return cnt(st().slowDialogueV79); }

  function buildPlanBlocks(M) {
    const t = tier();
    const sTiers = window.getSkillTiersV87();
    const prio = window.pickPrioritySkillV88();
    const hModel = window.computeRoadmapHoursEstimateV82({ tier: t, mins: M });
    const phase = hModel.examPhase || 'foundation';
    const due = window.getUnifiedDueCountV79();
    const pState = planState();
    const blocks = [];

    // v88.0 + v90.2: Chế độ Ngày nhẹ / Phục hồi 15 phút (Trần xả tồn SRS 20 thẻ/ngày)
    if (pState.catchupMode === true) {
      const SRS_CAP_V90 = 20;
      const topN = Math.min(SRS_CAP_V90, Math.max(10, due.total || 15));
      const daysToClear = due.total > SRS_CAP_V90 ? Math.ceil(due.total / SRS_CAP_V90) : 1;
      const subTxt = due.total > SRS_CAP_V90
        ? 'Đã chia nhỏ ' + due.total + ' thẻ tồn → hôm nay chỉ cần xử lý ' + topN + ' thẻ (~' + daysToClear + ' ngày xả hết, không xóa lịch sử SM-2)'
        : 'Không cần xử lý hết trong 1 ngày — chỉ giữ nhịp nhớ và duy trì chuỗi học';
      blocks.push({
        id: 'review', icon: '🌿', title: 'Ngày nhẹ • Xả tối đa ' + topN + ' thẻ SRS / Sổ lỗi ưu tiên',
        sub: subTxt,
        mins: 10, metric: 'review', action: () => { window.__v90SrsSessionCap = topN; window.startUnifiedReviewV79(); }, label: 'Ôn ' + topN + ' thẻ'
      });
      if (t === 'foundation') {
        const steps = (typeof window.computeFoundationRailStepsV728 === 'function') ? window.computeFoundationRailStepsV728() : [];
        const cur = steps.find(x => x.unlocked && !x.passed) || steps[0] || { key: 'core800', num: 1, title: 'Core 800' };
        blocks.push({
          id: 'fresh', icon: '✨', title: 'Ngày nhẹ • 1 bài ngắn Chặng ' + cur.num + ' (' + String(cur.title || '').split(' — ')[0] + ')',
          sub: 'Hoàn thành 1 bài ngắn để chốt tiến độ hôm nay',
          mins: 5, metric: 'frail:' + cur.key, action: () => { if (typeof window.launchFoundationStepV79 === 'function') window.launchFoundationStepV79(cur.key); }, label: 'Làm 5 phút'
        });
      } else {
        const recTab = prio.primaryReceptive === 'L' ? 'listening' : 'reading';
        blocks.push({
          id: 'fresh', icon: recTab === 'listening' ? '🎧' : '📖',
          title: 'Ngày nhẹ • 1 mini-drill ' + (recTab === 'listening' ? 'Listening' : 'Reading'),
          sub: prio.reasonReceptive,
          mins: 5, metric: 'rl', action: () => go(recTab), label: 'Làm 5 phút'
        });
      }
      return blocks;
    }

    const sp = window.splitDailyMinutesV79(M, due.total > 0, phase);
    const preferR = prio.primaryReceptive === 'R';
    const preferW = prio.primaryProductive === 'W';

    // v87.0 Sprint 3 + v88.0 Smart Priority: Pha 3 Nước rút (< 30 ngày)
    if (phase === 'sprint' && t !== 'foundation') {
      const revM = sp.review;
      const outM = sp.output;
      const mockM = sp.fresh;
      blocks.push({
        id: 'review', icon: '🔥', title: 'Nước rút • Xử lý Sổ lỗi SM-2 & SRS cũ (' + due.total + ' mục)',
        sub: 'Còn ' + hModel.daysLeft + ' ngày tới kỳ thi: TẠM DỪNG nạp từ mới, chỉ sửa sạch lỗi cũ để giữ điểm',
        mins: revM, metric: 'review', action: window.startUnifiedReviewV79, label: 'Xả Sổ lỗi ngay'
      });
      blocks.push({
        id: 'fresh', icon: '🧪', title: 'Nước rút • Bấm giờ ' + (t === 'full' ? 'Mock Section' : (preferR ? 'Reading' : 'Listening')),
        sub: prio.reasonReceptive + ' • Bấm giờ nghiêm ngặt 1 lượt',
        mins: mockM, metric: 'mock', action: () => go(t === 'full' ? 'mocktest' : (preferR ? 'reading' : 'listening')), label: 'Vào bấm giờ'
      });
      blocks.push({
        id: 'output', icon: preferW ? '✍️' : '🗣️',
        title: 'Nước rút • ' + (preferW ? 'Sửa Draft 2 Writing & soát lỗi GRA 3 phút' : 'Thu âm lại Speaking Part 2–3 (giữ nhịp 120–145 WPM)'),
        sub: prio.reasonProductive,
        mins: outM, metric: preferW ? 'ws_w' : 'ws_s', action: () => go(preferW ? 'writing' : 'speaking'), label: 'Luyện ngay'
      });
      return blocks;
    }

    if (sp.review) blocks.push({ id: 'review', icon: '🔁', title: 'Ôn tập đến hạn (' + due.total + ' mục)', sub: 'Từ vựng ' + due.vocab + ' • Sổ lỗi ' + (due.errors + due.legacy) + ' — ôn trước khi học bài mới', mins: sp.review, metric: 'review', action: window.startUnifiedReviewV79, label: 'Bắt đầu ôn' });

    if (t === 'foundation') {
      const steps = (typeof window.computeFoundationRailStepsV728 === 'function') ? window.computeFoundationRailStepsV728() : [];
      const cur = steps.find(x => x.unlocked && !x.passed) || steps[steps.length - 1] || { key: 'phonics', num: 1, title: 'Phonics', progressText: '' };
      const launch = (k) => () => { if (typeof window.launchFoundationStepV79 === 'function') window.launchFoundationStepV79(k); };
      const splitFoundationFresh = cur.key === 'phonics' && sp.fresh >= 30;
      const primaryFreshMins = splitFoundationFresh ? 25 : sp.fresh;
      blocks.push({ id: 'fresh', icon: '📘', title: 'Bài mới — Chặng ' + cur.num + ': ' + String(cur.title || '').split(' — ')[0], sub: 'Tiến độ: ' + (cur.progressText || ''), mins: primaryFreshMins, metric: 'frail:' + cur.key, action: launch(cur.key), label: 'Bắt đầu',
        extra: (cur.num >= 4) ? { label: '🐢 Mở rộng: Hội thoại chậm A2→B1', action: () => window.openSlowDialogueV79() } : null });
      if (splitFoundationFresh) {
        const vocabMins = Math.max(10, sp.fresh - primaryFreshMins);
        blocks.push({ id: 'vocab_fnd', icon: '🌱', title: 'Từ cốt lõi Core 800 & Nghe phát âm (~10 từ)', sub: 'Tránh quá tải Phonics — nạp từ nền tảng kèm ví dụ vào SRS', mins: vocabMins, metric: 'gv', action: () => { go('vocab'); setTimeout(() => { document.getElementById('vocabModeCore800Btn')?.click(); }, 120); }, label: 'Học Core 800' });
      }
      const dict = steps.find(x => x.key === 'dictation');
      const sent = steps.find(x => x.key === 'sentencePara');
      const spkA0 = steps.find(x => x.key === 'speakingA0');
      let out;
      if (spkA0 && spkA0.unlocked && cur.key !== 'speakingA0') out = { title: 'Nói: 1 bài Speaking A0–A2 (nghe mẫu → ghi âm)', key: 'speakingA0' };
      else if (sent && sent.unlocked && cur.key !== 'sentencePara') out = { title: 'Viết: Sentence Builder / Paragraph Lab', key: 'sentencePara' };
      else if (dict && dict.unlocked && cur.key !== 'dictation') out = { title: 'Chép chính tả (Micro-Dictation) 5–10 câu', key: 'dictation' };
      else out = { title: 'Nói đuổi: đọc to & ghi âm 5 từ/câu mẫu vừa học', key: cur.key };
      blocks.push({ id: 'output', icon: '🗣️', title: 'Output — ' + out.title, sub: 'Chưa mở Writing/Speaking chính thức: luyện nói–viết ở mức A0–A2', mins: sp.output, metric: (out.key === cur.key ? 'ws_fnd_early' : 'ws'), action: launch(out.key), label: 'Bắt đầu' });
    } else if (t === 'bridge') {
      const prog = (typeof window.computeBridgeProgressV79 === 'function') ? window.computeBridgeProgressV79() : {};
      const lWeak = (prog.lAvg || 0) < (prog.rAvg || 0) || ((prog.lAvg || 0) === (prog.rAvg || 0) && !preferR);
      if ((sTiers.L === 'foundation' || (lWeak && (prog.lAvg || 0) < 5.5)) && slowDoneCount() < 10) {
        blocks.push({ id: 'fresh', icon: '🐢', title: 'Bài mới — Listening: Hội thoại chậm A2→B1', sub: 'Listening TB ' + fmtBand(prog.lAvg) + ' (< 5.5): luyện nghe chậm trước, rồi làm 1 bài Listening Section 1–2', mins: sp.fresh, metric: 'rl', action: () => window.openSlowDialogueV79(), label: 'Bắt đầu', extra: { label: 'Mở tab Listening', action: () => go('listening') } });
      } else if (lWeak) {
        blocks.push({ id: 'fresh', icon: '🎧', title: 'Bài mới — Listening (1 bài + xem bảng paraphrase)', sub: 'Listening TB ' + fmtBand(prog.lAvg) + ' • Reading TB ' + fmtBand(prog.rAvg), mins: sp.fresh, metric: 'rl', action: () => go('listening'), label: 'Bắt đầu' });
      } else {
        blocks.push({ id: 'fresh', icon: '📖', title: 'Bài mới — Reading Academic (1 bài, bấm giờ)', sub: 'Reading TB ' + fmtBand(prog.rAvg) + ' • Listening TB ' + fmtBand(prog.lAvg), mins: sp.fresh, metric: 'rl', action: () => go('reading'), label: 'Bắt đầu' });
      }
      if (prog.stage2bUnlocked) {
        const w = (prog.writeCount || 0) <= (prog.speakCount || 0);
        const brWriteTitle = sp.output >= 30
          ? 'Writing (1 bài bấm giờ ' + sp.output + '\' hoặc hoàn thiện Draft 2)'
          : 'Writing (lập dàn ý + 1 đoạn PEEL / sửa Draft 2)';
        blocks.push({ id: 'output', icon: w ? '✍️' : '🗣️', title: 'Output — ' + (w ? brWriteTitle : 'Speaking (1 bộ Part 1–2, ghi âm)'), sub: 'Writing ' + (prog.writeCount || 0) + ' • Speaking ' + (prog.speakCount || 0) + ' bài đã làm', mins: sp.output, metric: 'ws', action: () => go(w ? 'writing' : 'speaking'), label: 'Bắt đầu' });
      } else {
        blocks.push({ id: 'output', icon: '🪜', title: 'Output — Bước đệm 2A→2B: Mini-Essay (120–150 từ) / Nói 4 ý (30s)', sub: 'Cầu nối mượt trước khi mở Pha 2B (Writing/Speaking đầy đủ)', mins: sp.output, metric: 'b2a_step', action: () => { if (typeof window.openBridge2aStepModalV80 === 'function') window.openBridge2aStepModalV80(); }, label: 'Mở Bước đệm', extra: { label: '🎧 Shadowing Listening', action: () => go('listening') } });
      }
    } else {
      const rail = window.computeFullRailV79();
      const cur = rail.current || rail.stages[6];
      const metricOf = { reading7: 'rl', listening7: 'rl', lexgram: 'gv', writing7: 'ws_w', speaking7: 'ws_s', mock75: 'mock', final8: 'mock' };
      blocks.push({ id: 'fresh', icon: cur.icon, title: 'Bài mới — Chặng ' + cur.num + '/7: ' + cur.title, sub: (cur.checks.find(c => !c.ok) || cur.checks[0]).label, mins: sp.fresh, metric: metricOf[cur.key] || 'rl', action: cur.action, label: 'Học tiếp' });
      let w = preferW;
      if (cur.key === 'writing7') w = false; else if (cur.key === 'speaking7') w = true;
      const writeOutputTitle = sp.output >= 30
        ? 'Writing: 1 bài Task 1/2 bấm giờ (' + sp.output + ' phút) hoặc hoàn thiện Draft 2'
        : sp.output >= 15
          ? 'Writing: Lập dàn ý 5\' + viết 1 đoạn Body PEEL (' + sp.output + '\') hoặc sửa Draft 2'
          : 'Writing: Lập dàn ý Task 2 & 3 cụm từ (' + sp.output + ' phút) hoặc rà lỗi Draft 1';
      blocks.push({ id: 'output', icon: w ? '✍️' : '🗣️', title: 'Output — ' + (w ? writeOutputTitle : 'Speaking: 1 bộ 3 Part + Shadowing'), sub: w ? 'Không có AI? Dùng 🧾 Phiếu tự chấm hoặc 📤 gửi giáo viên' : 'Ghi âm, nghe lại, tự chấm 4 tiêu chí', mins: sp.output, metric: (w ? 'ws_w' : 'ws_s'), action: () => go(w ? 'writing' : 'speaking'), label: 'Bắt đầu' });
    }
    const target = INPUT_TARGETS[t] || 300;
    blocks.push({ id: 'input', icon: '📥', title: 'Input ngoài app: nghe/đọc tiếng Anh thật ' + sp.input + ' phút', sub: 'Mục tiêu tuần ' + target + ' phút — ghi tại Thống kê → Nhật ký Input', mins: sp.input, metric: 'input', action: () => { const stBtn = document.getElementById('dashSubStatsBtn'); if (stBtn) stBtn.click(); setTimeout(() => { const el = document.getElementById('inputLogV79'); if (el) { const det = el.querySelector('#inputLogDetailsV80'); if (det) det.open = true; el.scrollIntoView({ block: 'center', behavior: 'smooth' }); const i = el.querySelector('#inputMinsV79'); if (i) i.value = String(sp.input); } }, 80); }, label: 'Ghi phút' });
    return blocks;
  }

  function snapshotActivityCountsV80() {
    const s = st();
    return {
      phonics: cnt(s.v70PhonicsDone),
      ipa: cnt(s.v757IpaDone) + cnt(s.v757SttDone && s.v757SttDone.phonics),
      vocab: cnt(s.vocabSrs),
      dict: cnt(s.v66DictationDone),
      readers: cnt(s.v70ReadersDone),
      gram: cnt(s.grammarScores) + cnt(s.grammarUpgradeDoneV78) + cnt(s.grammarProofDoneV78),
      sent: cnt(s.v66BuilderDone) + cnt(s.v70ParagraphsDone),
      spkA0: cnt(s.v74SpeakingA0Done) + cnt(s.v757SttDone && s.v757SttDone.speaking),
      slow: cnt(s.slowDialogueV79),
      read: cnt(s.readingScores) + cnt(s.v757ReadDrills),
      listen: cnt(s.listeningScores) + ((s.listeningDeepCounts && Number(s.listeningDeepCounts.FULL)) || 0),
      ws: cnt(s.speakingDone) + cnt(s.v67RevisionHistory) + cnt(s.v68ShadowDone) + cnt(s.v68Part3Sessions) + cnt(s.bridge2aMiniEssayV80) + cnt(s.bridge2aSpkV80),
      mock: cnt(s.mockHistory)
    };
  }
  function calcActualMinsTodayV80(p) {
    if (!p || !p.baseCounts) return 0;
    const cur = snapshotActivityCountsV80();
    const b = p.baseCounts;
    const d = (k) => Math.max(0, (cur[k] || 0) - (b[k] || 0));
    const actMins = d('phonics') * 5 + d('ipa') * 5 + Math.floor(d('vocab') * 0.5) + d('dict') * 5 + d('readers') * 8 + d('gram') * 6 + d('sent') * 8 + d('spkA0') * 6 + d('slow') * 8 + d('read') * 15 + d('listen') * 15 + d('ws') * 20 + d('mock') * 45;
    return Math.round(actMins + inputStats().today);
  }
  function planState() {
    const s = st();
    const d = todayStr();
    if (!s.todayPlanV79 || typeof s.todayPlanV79 !== 'object' || s.todayPlanV79.date !== d) {
      if (s.todayPlanV79 && s.todayPlanV79.date && s.todayPlanV79.date !== d) {
        s.lastActiveDateV88 = s.todayPlanV79.date;
      }
      s.todayPlanV79 = { date: d, base: {}, baseCounts: snapshotActivityCountsV80(), done: {}, manual: {}, catchupMode: false };
    }
    const p = s.todayPlanV79;
    ['base', 'done', 'manual'].forEach(k => { if (!p[k] || typeof p[k] !== 'object') p[k] = {}; });
    if (!p.baseCounts || typeof p.baseCounts !== 'object') p.baseCounts = snapshotActivityCountsV80();
    return p;
  }

  function blockDone(b, p) {
    if (p.manual[b.id] === true) return true;
    if (p.manual[b.id] === false) return false;
    if (p.done[b.id]) return true;
    if (b.metric === 'review') return reviewGroups().every(g => g.done);
    if (b.metric === 'input') return inputStats().today >= b.mins;
    return p.base[b.id + '@' + b.metric] !== undefined && metricSig(b.metric) !== p.base[b.id + '@' + b.metric];
  }

  let lastPlanBlocks = [];
  function renderPlan() {
    const el = document.getElementById('todayPlanV79');
    if (!el) return;
    const M = getDailyMins();
    const p = planState();
    const blocks = buildPlanBlocks(M);
    lastPlanBlocks = blocks;
    let dirty = false;
    blocks.forEach(b => {
      const k = b.id + '@' + b.metric;
      if (b.metric !== 'review' && b.metric !== 'input' && p.base[k] === undefined) { p.base[k] = metricSig(b.metric); dirty = true; }
    });
    const realActOnly = calcActualMinsTodayV80(p);
    const newlyDone = [];
    blocks.forEach(b => {
      const rawDone = blockDone(b, p);
      const isSpecial = b.metric === 'review' || b.metric === 'input' || p.manual[b.id] === true;
      if (rawDone && !isSpecial && realActOnly < b.mins) {
        b.done = false;
        b.inProgress = true;
        b.earnedMins = realActOnly;
      } else {
        b.done = rawDone;
        b.inProgress = false;
        b.earnedMins = rawDone ? b.mins : 0;
      }
      if (b.done && !p.done[b.id] && p.manual[b.id] !== true) { p.done[b.id] = true; dirty = true; newlyDone.push(b); }
    });
    if (dirty) save(newlyDone.length ? undefined : { silentSync: true });
    if (newlyDone.length && renderPlan.__booted) toast('✓ Kế hoạch hôm nay: xong “' + newlyDone.map(b => b.title.split(' — ')[0]).join('”, “') + '”', 'success');
    renderPlan.__booted = true;
    const manualBonus = blocks.filter(b => p.manual[b.id] === true).reduce((a, b) => a + b.mins, 0);
    const effM = p.catchupMode === true ? 15 : M;
    const doneMin = Math.min(effM, Math.max(manualBonus, realActOnly + manualBonus));
    const pct = Math.min(100, Math.round((doneMin / effM) * 100));
    const t = tier();
    const tierLbl = t === 'foundation' ? '🌱 Nền tảng (0 → 4.5)' : t === 'bridge' ? '🌉 Cầu nối (4.5 → 6.5)' : '🏆 Toàn phần (6.5 → 8.5+)';
    const catchup = window.computeCatchupStatusV88();
    const catchupBarHtml = (catchup.recommended || p.catchupMode === true)
      ? '<div class="v88-catchup-bar flex flex-wrap items-center justify-between gap-2">' +
          '<p class="text-[11px] font-semibold">' + (p.catchupMode === true
            ? '🌿 <strong>Đang bật Chế độ Ngày nhẹ 15 phút</strong> — giữ nhịp nhẹ nhàng không lo ngợp.'
            : '🌿 <strong>' + esc(catchup.reason) + '</strong> — nên bật Ngày nhẹ 15 phút để giữ chuỗi.') + '</p>' +
          '<button type="button" data-v88-catchup-toggle class="v88-catchup-btn">' + (p.catchupMode === true ? 'Quay lại lịch ' + M + '\'' : 'Bật Ngày nhẹ 15\'') + '</button>' +
        '</div>'
      : '';
    el.className = 'rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 shadow-sm';
    el.innerHTML =
      '<div class="flex flex-wrap items-start justify-between gap-3">' +
        '<div class="space-y-1"><div class="flex flex-wrap items-center gap-2"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-600 text-white">📅 KẾ HOẠCH HÔM NAY</span><span class="text-[11px] font-bold text-slate-500">' + tierLbl + '</span></div>' +
        '<h2 class="text-base sm:text-lg font-extrabold text-slate-900">' + (p.catchupMode === true ? 'Phiên phục hồi 15 phút — 2 bước gọn nhẹ' : ('Học ' + M + ' phút — làm lần lượt từ trên xuống')) + '</h2></div>' +
        '<div class="flex flex-wrap items-center gap-1" role="group" aria-label="Quỹ thời gian mỗi ngày"><span class="text-[11px] font-bold text-slate-500 mr-1">Quỹ thời gian:</span>' +
          MINS_CHOICES.map(x => '<button type="button" data-v79-mins="' + x + '" class="px-2 py-1 rounded-lg text-[11px] font-extrabold ' + (x === M && !p.catchupMode ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200') + '">' + x + '\'</button>').join('') +
        '</div>' +
      '</div>' +
      catchupBarHtml +
      '<div class="space-y-1"><div class="flex justify-between text-[11px] font-extrabold text-slate-700"><span id="todayPlanSummaryV79">Hôm nay đã học ' + doneMin + '/' + effM + ' phút</span><span>' + pct + '%</span></div>' +
      '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full rounded-full bg-emerald-500" style="width:' + pct + '%"></div></div></div>' +
      (() => {
        const wk = (typeof window.detectWeaknessV80 === 'function' && t !== 'foundation') ? window.detectWeaknessV80() : null;
        if (!wk) return '';
        const recPbs = (typeof window.getRecommendedPlaybooksV88 === 'function') ? window.getRecommendedPlaybooksV88() : [];
        const topPb = recPbs[0] || null;
        const pbBtnHtml = topPb
          ? '<button type="button" data-v87-playbook="' + esc(topPb.skillKey) + '" data-v87-subtype="' + esc(topPb.subId) + '" class="px-2.5 py-1 rounded-lg border border-amber-400 bg-white hover:bg-amber-100 text-amber-900 text-[11px] font-extrabold">💡 Playbook: ' + esc(topPb.label) + '</button>'
          : '';
        return '<div id="adaptiveHintV80" class="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 flex flex-wrap items-center justify-between gap-2">' +
          '<p class="text-[11px] text-amber-900"><strong>🎯 Đề xuất theo lỗi sai gần đây:</strong> ' + esc(wk.text) + '</p>' +
          '<div class="flex flex-wrap items-center gap-1.5">' + pbBtnHtml +
          '<button type="button" id="adaptiveHintGoV80" class="px-2.5 py-1 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-[11px] font-extrabold">' + esc(wk.cta) + ' →</button></div></div>';
      })() +
      '<ol class="space-y-2" id="todayPlanListV79">' + (() => { const _firstUndone = blocks.findIndex(x => !x.done); return blocks.map((b, _bi) => { const _rankCls = b.done ? 'v94-done-task' : (_bi === _firstUndone ? 'v94-next-task' : 'v94-queued-task'); return (
        '<li class="rounded-xl border ' + _rankCls + ' ' + (b.done ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200 bg-white') + ' p-2.5 flex flex-wrap items-center gap-2.5" data-v79-block="' + b.id + '" data-mins="' + b.mins + '" data-done="' + (b.done ? '1' : '0') + '">' +
          '<button type="button" data-v79-tick="' + b.id + '" aria-label="Đánh dấu xong" class="w-6 h-6 shrink-0 rounded-md border-2 flex items-center justify-center text-xs font-extrabold ' + (b.done ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 text-transparent hover:border-emerald-500') + '">✓</button>' +
          '<div class="flex-1 min-w-[180px]"><p class="text-xs sm:text-sm font-extrabold ' + (b.done ? 'text-emerald-900 line-through decoration-emerald-400' : 'text-slate-900') + '">' + b.icon + ' ' + esc(b.title) + '</p><p class="text-[11px] text-slate-500">' + esc(b.sub) + '</p></div>' +
          '<span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold ' + (b.inProgress ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700') + '">' + (b.inProgress ? ('⏳ ' + b.earnedMins + '/' + b.mins + ' phút') : (b.mins + ' phút')) + '</span>' +
          (b.extra ? '<button type="button" data-v79-extra="' + b.id + '" class="px-2.5 py-1 rounded-lg border border-amber-300/80 bg-amber-50/70 hover:bg-amber-100/70 text-amber-900 text-[11px] font-extrabold">' + esc(b.extra.label) + '</button>' : '') +
          '<button type="button" data-v79-start="' + b.id + '" class="px-3 py-1.5 rounded-lg ' + (b.done ? 'bg-white border border-slate-300 text-slate-700' : 'bg-emerald-600 hover:bg-emerald-700 text-white') + ' text-[11px] font-extrabold">' + esc(b.label) + ' →</button>' +
        '</li>'); }).join(''); })() + '</ol>' +
      (pct >= 100 ? '<p class="text-xs font-extrabold text-emerald-700">🎉 Xong kế hoạch hôm nay! Ngày mai kế hoạch tự cập nhật theo tiến độ của bạn.</p>' : '') +
      '<p class="text-[11px] text-slate-500">Cách chia: ~20% ôn đến hạn • ~50% bài mới của chặng • ~20% nói/viết • ~10% input ngoài app. Dấu ✓ tự bật khi app ghi nhận tiến độ; bạn cũng có thể tự đánh dấu.</p>';
    const adBtn = el.querySelector('#adaptiveHintGoV80');
    if (adBtn) adBtn.addEventListener('click', () => { const wk = window.detectWeaknessV80 && window.detectWeaknessV80(); if (wk && wk.action) wk.action(); });
    el.querySelectorAll('[data-v79-mins]').forEach(b => b.addEventListener('click', () => {
      const pp = planState();
      if (pp.catchupMode) { pp.catchupMode = false; save({ silentSync: true }); }
      window.setDailyMinsV79(Number(b.dataset.v79Mins));
    }));
    const cuBtn = el.querySelector('[data-v88-catchup-toggle]');
    if (cuBtn) cuBtn.addEventListener('click', () => {
      const pp = planState();
      pp.catchupMode = !pp.catchupMode;
      save();
      scheduleRefresh(10);
      toast(pp.catchupMode ? '🌿 Đã bật Chế độ Ngày nhẹ 15 phút.' : '📅 Đã quay lại lịch đầy đủ hôm nay.', 'info');
    });
    el.querySelectorAll('[data-v79-start]').forEach(b => b.addEventListener('click', () => { const x = lastPlanBlocks.find(z => z.id === b.dataset.v79Start); if (x) x.action(); }));
    el.querySelectorAll('[data-v79-extra]').forEach(b => b.addEventListener('click', () => { const x = lastPlanBlocks.find(z => z.id === b.dataset.v79Extra); if (x && x.extra) x.extra.action(); }));
    el.querySelectorAll('[data-v79-tick]').forEach(b => b.addEventListener('click', () => {
      const x = lastPlanBlocks.find(z => z.id === b.dataset.v79Tick);
      if (!x) return;
      const pp = planState();
      if (x.done) { pp.manual[x.id] = false; delete pp.done[x.id]; }
      else pp.manual[x.id] = true;
      save();
      scheduleRefresh(10);
    }));
  }

  function renderReview() {
    const el = document.getElementById('unifiedReviewV79');
    if (!el) return;
    const u = window.getUnifiedDueCountV79();
    if (u.total === 0) {
      el.classList.add('hidden'); el.innerHTML = ''; return;
    }
    el.classList.remove('hidden');
    const groups = reviewGroups();
    const doneN = groups.filter(g => g.done).length;
    const hasRem = groups.some(g => !g.done && g.due > 0);
    el.className = 'rounded-2xl border border-brand-200 bg-white p-4 space-y-2.5 shadow-sm';
    el.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div><h3 class="text-sm sm:text-base font-extrabold text-slate-900" id="unifiedReviewTitleV79">🔁 Ôn tập hôm nay: ' + u.total + ' mục' + (u.total ? ' (~' + u.minutes + ' phút)' : '') + '</h3>' +
        '<p class="text-[11px] text-slate-500">Gom từ vựng SRS + Sổ lỗi vào một hàng ôn. Ôn đúng hạn giúp nhớ lâu với ít thời gian nhất.</p></div>' +
        '<div class="flex items-center gap-2"><span class="text-[11px] font-extrabold text-brand-800">' + (u.total || cnt(reviewState().marked) ? 'Đã xong ' + doneN + '/2 nhóm' : 'Hôm nay không có mục đến hạn') + '</span>' +
        '<button type="button" id="unifiedReviewStartV79" ' + (hasRem ? '' : 'disabled') + ' class="px-3 py-1.5 rounded-lg ' + (hasRem ? 'bg-brand-600 hover:bg-brand-700 text-white' : 'bg-slate-200 text-slate-500 cursor-not-allowed') + ' text-xs font-extrabold">' + (hasRem ? (doneN ? 'Ôn tiếp →' : 'Bắt đầu ôn →') : (u.total ? '✓ Đã xong ôn hôm nay' : '✓ Không có mục đến hạn')) + '</button></div>' +
      '</div>' +
      '<div class="flex flex-wrap gap-2">' + groups.map(g =>
        '<div class="flex items-center gap-1.5 rounded-lg border ' + (g.done ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-slate-200 bg-slate-50 text-slate-700') + ' px-2.5 py-1 text-[11px] font-bold">' +
          g.icon + ' ' + esc(g.label) + ': <strong>' + g.due + '</strong>' + (g.done ? ' ✓' : '') +
          (!g.done && g.due > 0 ? ' <button type="button" data-v79-rv-mark="' + g.key + '" class="ml-1 underline decoration-dotted text-slate-500 hover:text-emerald-700">xong nhóm này</button>' : '') +
        '</div>').join('') + '</div>';
    const b = el.querySelector('#unifiedReviewStartV79');
    if (b) b.addEventListener('click', window.startUnifiedReviewV79);
    el.querySelectorAll('[data-v79-rv-mark]').forEach(x => x.addEventListener('click', () => markReviewGroup(x.dataset.v79RvMark, true)));
  }

  function renderNextActionHeroV80() {
    const el = document.getElementById('v80NextActionHero');
    if (!el) return;
    const t = tier();
    const M = getDailyMins();
    const blocks = lastPlanBlocks.length ? lastPlanBlocks : buildPlanBlocks(M);
    const nextBlk = blocks.find(b => !b.done) || blocks[0];
    const tierLbl = t === 'foundation' ? '🌱 NỀN TẢNG • 0 → 4.5' : t === 'bridge' ? '🌉 CẦU NỐI • 4.5 → 6.5' : '🏆 TOÀN PHẦN • 6.5 → 8.5+';
    const _heroDoneCnt = blocks.filter(b => b.done).length;
    const _heroPct = blocks.length ? Math.round((_heroDoneCnt / blocks.length) * 100) : 0;
    const _ringCircum = 131.95;
    const _ringOffset = (_ringCircum * (1 - _heroPct / 100)).toFixed(1);
    el.className = 'v94-hero-studio bg-gradient-to-r from-brand-900 via-brand-800 to-brand-700 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 text-white shadow-sm relative overflow-hidden';
    el.innerHTML =
      '<div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
        '<div class="flex items-center gap-3.5 min-w-0">' +
          '<div class="v94-hero-ring shrink-0" title="Tiến độ kế hoạch hôm nay: ' + _heroPct + '%">' +
            '<svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">' +
              '<circle cx="26" cy="26" r="21" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="4" />' +
              '<circle cx="26" cy="26" r="21" fill="none" stroke="#FDE6D8" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + _ringCircum + '" stroke-dashoffset="' + _ringOffset + '" transform="rotate(-90 26 26)" style="transition:stroke-dashoffset .55s cubic-bezier(.16,1,.3,1)" />' +
            '</svg>' +
            '<span class="v94-hero-ring-val">' + _heroPct + '%</span>' +
          '</div>' +
          '<div class="space-y-1 min-w-0">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<span class="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] uppercase tracking-wider font-extrabold text-white">' + tierLbl + '</span>' +
            '<span class="text-[11px] font-bold text-white/95">Ưu tiên số 1 hôm nay</span>' +
          '</div>' +
          '<h2 class="text-base sm:text-lg font-extrabold leading-snug text-white">' + (nextBlk ? (nextBlk.icon + ' ' + esc(nextBlk.title)) : 'Hoàn thành kế hoạch hôm nay') + '</h2>' +
          '<p class="text-xs text-white/95">' + (nextBlk ? esc(nextBlk.sub) : 'Bạn đã hoàn thành các khối học hôm nay!') + '</p>' +
          '</div>' +
        '</div>' +
        '<button type="button" id="v80HeroStartNowBtn" class="shrink-0 px-4 py-2.5 rounded-xl bg-white text-brand-700 hover:bg-slate-50 text-xs sm:text-sm font-extrabold shadow-sm transition-colors">▶ Bắt đầu ngay' + (nextBlk && nextBlk.mins ? ' • ' + nextBlk.mins + '\'' : '') + '</button>' +
      '</div>';
    const startBtn = el.querySelector('#v80HeroStartNowBtn');
    if (startBtn && nextBlk && typeof nextBlk.action === 'function') {
      startBtn.addEventListener('click', () => nextBlk.action());
    }
  }

  function renderUnifiedBackboneV80() {
    const el = document.getElementById('v80UnifiedBackboneCard');
    if (!el) return;
    const t = tier();
    const M = getDailyMins();
    const hModel = window.computeRoadmapHoursEstimateV82({ tier: t, mins: M });
    const estWeeks = hModel.estWeeks;
    const eta = new Date(Date.now() + estWeeks * 7 * 86400000);
    const etaText = '~' + hModel.appHours + 'h app (~' + estWeeks + ' tuần • tháng ' + (eta.getMonth() + 1) + '/' + eta.getFullYear() + ')';
    const bandRangeNote = 'tính từ Band ' + hModel.curBand.toFixed(1) + ' → ' + hModel.tgtBand.toFixed(1);
    const tiers = [
      { key: 'foundation', label: '1. Nền tảng', sub: '0 → 4.5 (8 chặng • ~' + hModel.stages.foundation.appHours + 'h app)' },
      { key: 'bridge', label: '2. Cầu nối', sub: '4.5 → 6.5 (Pha 2A–2B • ~' + hModel.stages.bridge.appHours + 'h app)' },
      { key: 'full', label: '3. Toàn phần', sub: '6.5 → 8.0+ (7 chặng đích • ~' + hModel.stages.full.appHours + 'h app)' }
    ];
    const curIdx = tiers.findIndex(x => x.key === t);
    el.className = 'rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 shadow-sm';
    el.innerHTML =
      '<div class="flex flex-wrap items-start justify-between gap-2">' +
        '<div>' +
          '<span class="text-[11px] font-extrabold uppercase tracking-wider text-brand-700">Trục lộ trình hợp nhất 0 → 8.0+</span>' +
          '<h2 class="text-sm sm:text-base font-extrabold text-slate-900">Bản đồ tiến độ 3 tầng &amp; Dự báo ngày đạt đích</h2>' +
        '</div>' +
        '<div class="text-right space-y-0.5">' +
          '<span class="block text-[11px] font-bold text-slate-500">Quỹ ' + M + ' phút/ngày (' + bandRangeNote + ')</span>' +
          '<strong class="block text-xs sm:text-sm font-extrabold text-emerald-700">' + etaText + '</strong>' +
          '<span class="block text-[10.5px] font-semibold text-slate-500">Tổng tự học khuyến nghị: ~' + hModel.totalStudyHours + 'h (gồm Input ngoài app • ~' + hModel.estTotalWeeks + ' tuần)</span>' +
        '</div>' +
      '</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2">' +
        tiers.map((x, idx) => {
          const passed = idx < curIdx;
          const active = idx === curIdx;
          const cls = active
            ? 'border-2 border-indigo-400 bg-indigo-50/60 text-slate-900'
            : passed
              ? 'border border-emerald-200 bg-emerald-50/50 text-emerald-900'
              : 'border border-slate-200 bg-slate-50 text-slate-600';
          return '<div class="rounded-xl p-3 ' + cls + '">' +
            '<p class="text-xs font-extrabold">' + (passed ? '✓ ' : active ? '▶ ' : '') + x.label + '</p>' +
            '<p class="text-[11px] opacity-80 mt-0.5">' + x.sub + '</p>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  // v88.0 + v90.2: Thanh Spiky-Profile 4 kỹ năng độc lập + Chỉnh đích Band từng kỹ năng tối giản
  let __v90ShowSkillTargets = false;
  function renderSpikyStripV88() {
    const el = document.getElementById('v88SpikyStrip');
    if (!el) return;
    window.syncSpikyTabUnlocksV88();
    const sTiers = window.getSkillTiersV87();
    const targets = window.getSkillTargetsV90();
    const prio = window.pickPrioritySkillV88();
    const skills = [
      { k: 'R', icon: '📖', name: 'Reading', tab: 'reading' },
      { k: 'L', icon: '🎧', name: 'Listening', tab: 'listening' },
      { k: 'W', icon: '✍️', name: 'Writing', tab: 'writing' },
      { k: 'S', icon: '🗣️', name: 'Speaking', tab: 'speaking' }
    ];
    const optHtml = (val) =>
      '<option value="foundation"' + (val === 'foundation' ? ' selected' : '') + '>Nền tảng</option>' +
      '<option value="bridge"' + (val === 'bridge' ? ' selected' : '') + '>Cầu nối</option>' +
      '<option value="full"' + (val === 'full' ? ' selected' : '') + '>Toàn phần</option>';
    const bandOpts = [4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0];
    const tgtOptHtml = (val) => bandOpts.map(v =>
      '<option value="' + v.toFixed(1) + '"' + (Math.abs(v - val) < 0.01 ? ' selected' : '') + '>Đích ' + v.toFixed(1) + '</option>'
    ).join('');

    if (typeof window.__v128ShowSpikyGuide === 'undefined') window.__v128ShowSpikyGuide = false;
    const showGuide = Boolean(window.__v128ShowSpikyGuide);
    el.className = 'v88-spiky-strip rounded-2xl border p-3.5 sm:p-4 shadow-sm space-y-2.5';
    el.innerHTML =
      '<div class="v128-spiky-head">' +
        '<div class="v128-spiky-head-text">' +
          '<span class="text-xs sm:text-sm font-extrabold tracking-tight">🎯 Tầng &amp; Đích từng kỹ năng (Spiky-Profile)</span>' +
          '<p class="v128-spiky-desc">Mỗi kỹ năng có thể ở một tầng độ khó và mục tiêu Band riêng — app tự ưu tiên bài tập hằng ngày cho kỹ năng còn lệch thấp nhất.</p>' +
        '</div>' +
        '<div class="v128-spiky-head-actions">' +
          '<button type="button" id="v128SpikyGuideBtn" class="v128-spiky-guide-btn' + (showGuide ? ' is-open' : '') + '">' +
            (showGuide ? '📖 Ẩn hướng dẫn ▴' : '📖 Hướng dẫn ▾') +
          '</button>' +
          '<button type="button" id="v90ToggleSkillTargetsBtn" class="v90-target-toggle-btn">' +
            (__v90ShowSkillTargets ? 'Ẩn chỉnh đích ▴' : '🎯 Đích từng kỹ năng ▾') +
          '</button>' +
        '</div>' +
      '</div>' +
      (showGuide
        ? '<div id="v128SpikyGuidePanel" class="v128-spiky-guide">' +
            '<div class="v128-sg-grid">' +
              '<div class="v128-sg-box">' +
                '<div class="v128-sg-title">📚 3 Tầng độ khó bài luyện</div>' +
                '<ul class="v128-sg-list">' +
                  '<li><span class="v128-sg-tag v128-sg-t1">🌱 Nền tảng (&lt;4.5)</span> Xây gốc từ vựng cốt lõi, IPA, ngữ pháp căn bản &amp; bài đọc/nghe ngắn có gợi ý.</li>' +
                  '<li><span class="v128-sg-tag v128-sg-t2">🌉 Cầu nối (4.5–6.5)</span> Rèn kỹ năng làm bài IELTS: Skimming, Paraphrase, khung Task 1–2 &amp; Speaking Part 1–2.</li>' +
                  '<li><span class="v128-sg-tag v128-sg-t3">🚀 Toàn phần (6.5–9.0)</span> Đề chuẩn áp lực thời gian, bẫy nâng cao, lập luận C1/C2 &amp; Full Mock.</li>' +
                '</ul>' +
              '</div>' +
              '<div class="v128-sg-box">' +
                '<div class="v128-sg-title">🎯 Cách dùng hiệu quả (3 bước)</div>' +
                '<ol class="v128-sg-steps">' +
                  '<li><strong>Chọn Tầng theo sức từng môn:</strong> Ví dụ Reading chọn <em>Toàn phần</em>, Writing còn yếu chọn <em>Cầu nối</em>.</li>' +
                  '<li><strong>Đặt Đích từng kỹ năng:</strong> Bấm nút <em>🎯 Đích từng kỹ năng</em> để chỉnh Band mục tiêu (4.5–9.0). Khoảng cách <code>Hiện tại → Đích</code> càng xa, app càng ưu tiên môn đó.</li>' +
                  '<li><strong>Bấm tên kỹ năng để học ngay:</strong> Chạm vào tên 📖 Reading, 🎧 Listening, ✍️ Writing hoặc 🗣️ Speaking để mở thẳng phòng luyện tương ứng.</li>' +
                '</ol>' +
              '</div>' +
            '</div>' +
          '</div>'
        : '') +
      '<div class="grid grid-cols-2 lg:grid-cols-4 gap-2">' +
        skills.map(sk => {
          const b = prio.bands[sk.k];
          const tg = targets[sk.k];
          const sCur = st();
          const hasAssessedNow = Boolean(sCur.hasAssessedBands || (sCur.diagnostic && Number(sCur.diagnostic.overall) > 0) || (sCur.v80Adaptive && sCur.v80Adaptive.completedAt));
          const bandLabel = (!hasAssessedNow && sTiers[sk.k] === 'foundation') ? ('<4.5→' + tg.toFixed(1)) : (b.toFixed(1) + '→' + tg.toFixed(1));
          const isFocus = sk.k === prio.primaryReceptive || sk.k === prio.primaryProductive;
          const recD = prio.recencyDays && prio.recencyDays[sk.k] ? prio.recencyDays[sk.k] : 0;
          return '<div class="v88-spiky-cell rounded-xl border px-2.5 py-2 flex flex-col gap-1.5' + (isFocus ? ' v88-spiky-focus' : '') + '">' +
            '<div class="flex items-center justify-between gap-1">' +
              '<button type="button" data-v88-go-skill="' + sk.tab + '" data-v90-sk="' + sk.k + '" class="text-xs font-extrabold hover:underline text-left truncate">' + sk.icon + ' ' + sk.name + '</button>' +
              '<span class="v88-band-pill text-[10px] font-extrabold px-1.5 py-0.5 rounded-md" title="Hiện tại → Mục tiêu">' + bandLabel + '</span>' +
            '</div>' +
            '<select aria-label="Tầng ' + sk.name + '" data-v88-strip-tier="' + sk.k + '" class="v88-spiky-select text-[11px] font-bold rounded-lg px-2 py-1 border">' + optHtml(sTiers[sk.k]) + '</select>' +
            (__v90ShowSkillTargets
              ? '<select aria-label="Đích ' + sk.name + '" data-v90-strip-target="' + sk.k + '" class="v90-target-select text-[11px] font-bold rounded-lg px-2 py-1 border">' + tgtOptHtml(tg) + '</select>'
              : (recD >= 3 ? '<span class="v90-recency-note">⏳ ' + recD + ' ngày chưa ôn</span>' : '')) +
          '</div>';
        }).join('') +
      '</div>';

    const guideBtn = el.querySelector('#v128SpikyGuideBtn');
    if (guideBtn) guideBtn.addEventListener('click', () => {
      window.__v128ShowSpikyGuide = !window.__v128ShowSpikyGuide;
      renderSpikyStripV88();
    });
    const tglBtn = el.querySelector('#v90ToggleSkillTargetsBtn');
    if (tglBtn) tglBtn.addEventListener('click', () => {
      __v90ShowSkillTargets = !__v90ShowSkillTargets;
      renderSpikyStripV88();
    });
    el.querySelectorAll('[data-v88-strip-tier]').forEach(sel => sel.addEventListener('change', (ev) => {
      const sk = sel.getAttribute('data-v88-strip-tier');
      if (!sk) return;
      const p = {}; p[sk] = ev.target.value;
      window.setSkillTiersV87(p);
      scheduleRefresh(20);
      toast('🎯 Đã cập nhật ' + sk + ' → ' + (ev.target.value === 'foundation' ? 'Nền tảng' : ev.target.value === 'bridge' ? 'Cầu nối' : 'Toàn phần'), 'success');
    }));
    el.querySelectorAll('[data-v90-strip-target]').forEach(sel => sel.addEventListener('change', (ev) => {
      const sk = sel.getAttribute('data-v90-strip-target');
      if (!sk) return;
      const p = {}; p[sk] = Number(ev.target.value);
      window.setSkillTargetsV90(p);
      scheduleRefresh(20);
      toast('🎯 Đã đặt mục tiêu ' + sk + ' → Band ' + Number(ev.target.value).toFixed(1), 'success');
    }));
    el.querySelectorAll('[data-v88-go-skill]').forEach(btn => btn.addEventListener('click', () => {
      const sk = btn.getAttribute('data-v90-sk');
      if (sk) window.recordSkillPracticeV90(sk);
      go(btn.getAttribute('data-v88-go-skill'));
    }));
  }

  // ------------------------------------------------------------------ mount + refresh
  function ensureStack() {
    const dash = document.getElementById('tab-dashboard');
    if (!dash) return null;
    let stack = document.getElementById('v79TodayStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'v79TodayStack';
      stack.className = 'space-y-4';
      stack.innerHTML = '<section id="v80NextActionHero"></section><section id="unifiedReviewV79"></section><section id="todayPlanV79"></section><section id="v88SpikyStrip"></section><section id="v80UnifiedBackboneCard"></section><section id="fullRailV79" class="hidden"></section><section id="v80ErrorAnalyticsCard"></section><section id="v80BiweeklyCheckinCard"></section><section id="weeklyReviewV80"></section><section id="inputLogV79"></section>';
    } else if (!stack.querySelector('#v88SpikyStrip')) {
      const tp = stack.querySelector('#todayPlanV79');
      const sp = document.createElement('section');
      sp.id = 'v88SpikyStrip';
      if (tp && tp.parentNode === stack) stack.insertBefore(sp, tp.nextSibling);
      else stack.appendChild(sp);
    }
    const hero = document.getElementById('v121HeroBanner');
    const bar = document.getElementById('dashSubTabsBar');
    const anchor = (hero && hero.parentNode === dash) ? hero : ((bar && bar.parentNode === dash) ? bar : null);
    if (anchor) {
      if (anchor.nextElementSibling !== stack) dash.insertBefore(stack, anchor.nextSibling);
    } else if (stack.parentNode !== dash) {
      dash.prepend(stack);
    }
    document.body.classList.add('v79-plan-on');
    return stack;
  }

  let refreshTimer = null;
  let dirtyWhileHidden = false;
  function dashVisible() {
    const d = document.getElementById('tab-dashboard');
    return Boolean(d && d.classList.contains('active'));
  }
  function scheduleRefresh(ms) {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      if (!dashVisible()) { dirtyWhileHidden = true; return; }
      if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79();
      else refreshAll();
    }, ms == null ? 300 : ms);
  }
  function refreshAll() {
    if (inRefresh) return;
    inRefresh = true;
    try {
      dirtyWhileHidden = false;
      ensureStack();
      try { window.autoSeedSkillTiersFromBandsV88(false); } catch (e) {}
      try { renderPlan(); } catch (e) { console.warn('[v79] plan', e); }
      try { renderNextActionHeroV80(); } catch (e) { console.warn('[v80] hero', e); }
      try { renderSpikyStripV88(); } catch (e) { console.warn('[v88] spiky strip', e); }
      try { renderUnifiedBackboneV80(); if (typeof window.enhanceUnifiedBackboneV80 === 'function') window.enhanceUnifiedBackboneV80(true); } catch (e) { console.warn('[v80] backbone', e); }
      try { renderReview(); } catch (e) { console.warn('[v79] review', e); }
      try { if (typeof window.renderWeeklyReviewV80 === 'function') window.renderWeeklyReviewV80(); } catch (e) { console.warn('[v80] weekly', e); }
      try { renderFullRail(); } catch (e) { console.warn('[v79] full rail', e); }
      try { renderInputLog(); } catch (e) { console.warn('[v79] input', e); }
    } finally {
      inRefresh = false;
    }
  }
  window.refreshTodayV79 = refreshAll;

  function hookSave() {
    if (typeof window.saveState !== 'function' || window.saveState.__v79Up) return;
    const orig = window.saveState;
    const wrapped = function () {
      const r = orig.apply(this, arguments);
      if (!inRefresh) scheduleRefresh(400);
      return r;
    };
    Object.keys(orig).forEach(k => { try { wrapped[k] = orig[k]; } catch (e) {} });
    wrapped.__v79Up = true;
    window.saveState = wrapped;
  }
  function hookSwitchTab() {
    if (typeof window.switchTab !== 'function' || window.switchTab.__v79Up) return;
    const orig = window.switchTab;
    const wrapped = function (tabId) {
      try { closeSlowModal(); } catch (e) {}
      const r = orig.apply(this, arguments);
      if (tabId === 'dashboard') scheduleRefresh(60);
      return r;
    };
    Object.keys(orig).forEach(k => { try { wrapped[k] = orig[k]; } catch (e) {} });
    wrapped.__v79Up = true;
    window.switchTab = wrapped;
  }

  // ------------------------------------------------------------------ 37: Slow dialogues modal
  async function getSlowDialogues() {
    const pick = (arr) => (Array.isArray(arr) ? arr.filter(x => x && /^l-b1-\d+$/.test(String(x.id))) : []);
    let list = pick(window.LISTENING_EXERCISES);
    if (list.length) return list;
    try { if (window.IeltsLazyLoader && typeof window.IeltsLazyLoader.loadSkillChunk === 'function') await window.IeltsLazyLoader.loadSkillChunk('listening'); } catch (e) {}
    list = pick(window.LISTENING_EXERCISES);
    if (list.length) return list;
    try {
      const f = window.__INLINE_SKILL_DATA__ && window.__INLINE_SKILL_DATA__.listening;
      if (typeof f === 'function') list = pick((f() || {}).LISTENING_EXERCISES);
    } catch (e) {}
    return list;
  }
  window.getSlowDialoguesV79 = getSlowDialogues;

  const slow = { token: 0, ex: null, answers: {}, submitted: false, list: [], pausedIdx: -1, lastRate: 0.85 };
  function stopSlowAudio() {
    slow.token++;
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function closeSlowModal() {
    const modal = document.getElementById('slowDlgModalV79');
    if (!modal || modal.classList.contains('hidden')) return;
    stopSlowAudio();
    slow.pausedIdx = -1;
    modal.classList.add('hidden');
    scheduleRefresh(50);
  }
  function updateSlowResumeBtn() {
    const rb = document.getElementById('slowResumeBtnV79');
    if (!rb) return;
    if (slow.pausedIdx >= 0 && slow.ex && slow.pausedIdx < slow.ex.turns.length) {
      rb.classList.remove('hidden');
      rb.textContent = '▶ Tiếp tục câu ' + (slow.pausedIdx + 1) + '/' + slow.ex.turns.length;
    } else {
      rb.classList.add('hidden');
    }
  }
  function playSlow(rate, startIdx) {
    const ex = slow.ex;
    if (!ex || !('speechSynthesis' in window)) { toast('Trình duyệt không hỗ trợ giọng đọc.', 'warn'); return; }
    stopSlowAudio();
    slow.lastRate = Number(rate) || 0.85;
    slow.pausedIdx = -1;
    updateSlowResumeBtn();
    const token = slow.token;
    const all = window.speechSynthesis.getVoices() || [];
    const s = st();
    const accent = String(s.ttsAccent || s.preferredAccent || 'en-GB');
    let vs = all.filter(v => String(v.lang || '').replace('_', '-').toLowerCase().indexOf(accent.toLowerCase()) === 0);
    if (!vs.length) vs = all.filter(v => /^en/i.test(String(v.lang || '')));
    const map = (typeof window.__v79SpeakerMap === 'function') ? window.__v79SpeakerMap(ex.turns) : null;
    let i = Math.max(0, parseInt(startIdx, 10) || 0);
    const btn = document.getElementById('slowPlayBtnV79');
    if (btn) btn.textContent = '⏸ Đang phát…';
    const mark = (idx) => document.querySelectorAll('#slowTranscriptV79 [data-turn]').forEach(n => n.classList.toggle('bg-amber-100', Number(n.dataset.turn) === idx));
    const next = () => {
      if (token !== slow.token) return;
      if (i >= ex.turns.length) { slow.pausedIdx = -1; updateSlowResumeBtn(); if (btn) btn.textContent = '▶ Nghe lại'; mark(-1); return; }
      const t = ex.turns[i];
      const u = new SpeechSynthesisUtterance(t.text);
      u.lang = accent;
      u.rate = slow.lastRate;
      u.pitch = Number(t.pitch) || 1;
      let v = null;
      try { v = (map && typeof window.__v79Voice === 'function') ? window.__v79Voice(vs, t, map) : (vs[0] || null); } catch (e) { v = vs[0] || null; }
      if (v) u.voice = v;
      mark(i);
      u.onend = () => { if (token !== slow.token) return; i++; setTimeout(next, 380); };
      u.onerror = () => {
        if (token !== slow.token) return;
        slow.pausedIdx = i;
        updateSlowResumeBtn();
        if (btn) btn.textContent = '▶ Nghe từ đầu';
        toast('⚠ Giọng đọc bị gián đoạn ở câu ' + (i + 1) + '. Bấm "Tiếp tục câu ' + (i + 1) + '" để nghe tiếp.', 'warn');
      };
      (window.safeSpeakUtteranceV843 ? window.safeSpeakUtteranceV843(u) : window.speechSynthesis.speak(u));
    };
    next();
  }
  function gradeSlow() {
    const ex = slow.ex;
    const norm = (x) => { try { if (typeof normalizeIeltsAnswer === 'function') return normalizeIeltsAnswer(x); } catch (e) {} return String(x || '').toLowerCase().trim(); };
    let right = 0;
    const res = ex.questions.map(q => {
      const val = String(slow.answers[q.id] || '');
      const ok = q.inputType === 'radio' ? val === q.answer : (q.answers || []).map(norm).includes(norm(val));
      if (ok) right++;
      return { q, val, ok };
    });
    return { right, total: ex.questions.length, res };
  }
  function submitSlow() {
    const ex = slow.ex;
    if (!ex || slow.submitted) return;
    slow.submitted = true;
    stopSlowAudio();
    const g = gradeSlow();
    const s = st();
    if (!s.slowDialogueV79 || typeof s.slowDialogueV79 !== 'object') s.slowDialogueV79 = {};
    const prev = s.slowDialogueV79[ex.id] || {};
    s.slowDialogueV79[ex.id] = { best: Math.max(Number(prev.best) || 0, g.right), last: g.right, total: g.total, tries: (Number(prev.tries) || 0) + 1, date: todayStr() };
    touchStreak();
    let awarded = false;
    if (g.right >= 3 && typeof awardUniqueCompletion === 'function') {
      try { awarded = awardUniqueCompletion('slow-dlg:' + ex.id, 10, 'Hội thoại chậm ' + ex.id.replace('l-b1-', '#') + ' (' + g.right + '/' + g.total + ')', true); } catch (e) {}
    } else {
      save();
      toast(g.right >= 3 ? 'Đúng ' + g.right + '/' + g.total + ' câu.' : 'Đúng ' + g.right + '/' + g.total + ' — đọc transcript, nghe lại rồi làm lại nhé (cần ≥ 3/5 để nhận XP).', g.right >= 3 ? 'success' : 'info');
    }
    renderSlowModal();
    return { g, awarded };
  }
  function renderSlowModal() {
    const box = document.getElementById('slowDlgBodyV79');
    if (!box) return;
    const s = st();
    const scores = (s.slowDialogueV79 && typeof s.slowDialogueV79 === 'object') ? s.slowDialogueV79 : {};
    if (!slow.ex) {
      box.innerHTML =
        '<p class="text-xs text-slate-600">10 hội thoại đời sống, 2 người nói, đọc chậm (mặc định 0.85x). Cách luyện: <strong>(1)</strong> nghe 1 lần không nhìn câu hỏi → <strong>(2)</strong> đọc câu hỏi, gạch chân từ khóa → <strong>(3)</strong> nghe lại và trả lời → <strong>(4)</strong> nộp bài, đọc giải thích + transcript, nói đuổi theo từng câu.</p>' +
        '<div class="grid sm:grid-cols-2 gap-2">' + slow.list.map((ex, i) => {
          const sc = scores[ex.id];
          return '<button type="button" data-slow-open="' + esc(ex.id) + '" class="text-left rounded-xl border ' + (sc && sc.best >= 3 ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200 bg-white hover:bg-sky-50') + ' p-2.5">' +
            '<p class="text-xs font-extrabold text-slate-900">#' + (i + 1) + ' ' + esc(String(ex.title || '').replace('[Slow A2→B1] ', '')) + '</p>' +
            '<p class="text-[11px] text-slate-500">' + esc((String(ex.part || '').match(/\(([^•)]+)/) || ['', ''])[1].trim()) + (sc ? ' • Tốt nhất ' + sc.best + '/' + (sc.total || 5) : ' • Chưa làm') + '</p></button>';
        }).join('') + '</div>';
      box.querySelectorAll('[data-slow-open]').forEach(b => b.addEventListener('click', () => {
        slow.ex = slow.list.find(x => x.id === b.dataset.slowOpen) || null;
        slow.answers = {}; slow.submitted = false;
        renderSlowModal();
      }));
      return;
    }
    const ex = slow.ex;
    const g = slow.submitted ? gradeSlow() : null;
    box.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2"><button type="button" id="slowBackBtnV79" class="text-xs font-bold text-sky-800 hover:underline">← Danh sách 10 bài</button>' +
      '<span class="text-[11px] font-bold text-slate-500">Bài luyện (không phải thi): được nghe lại nhiều lần</span></div>' +
      '<h4 class="text-sm font-extrabold text-slate-900">' + esc(ex.title) + '</h4>' +
      '<div class="flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 p-2">' +
        '<button type="button" id="slowPlayBtnV79" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold">▶ Nghe</button>' +
        '<button type="button" id="slowResumeBtnV79" class="hidden px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-xs font-extrabold">▶ Tiếp tục</button>' +
        '<button type="button" id="slowStopBtnV79" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-extrabold">■ Dừng</button>' +
        '<label class="text-[11px] font-bold text-slate-600">Tốc độ <select id="slowRateV79" class="text-xs border border-slate-300 rounded-lg px-1.5 py-1 bg-white"><option value="0.75">0.75x</option><option value="0.85" selected>0.85x</option><option value="1">1.0x</option></select></label>' +
      '</div>' +
      '<div class="space-y-2.5">' + ex.questions.map(q => {
        const r = g ? g.res.find(z => z.q.id === q.id) : null;
        const val = slow.answers[q.id] || '';
        const field = q.inputType === 'radio'
          ? '<div class="flex flex-col gap-1">' + (q.options || []).map(o => '<label class="flex items-center gap-2 text-xs text-slate-800"><input type="radio" name="' + esc(q.id) + '" value="' + esc(o) + '" data-slow-q="' + esc(q.id) + '"' + (val === o ? ' checked' : '') + (slow.submitted ? ' disabled' : '') + '> ' + esc(o) + '</label>').join('') + '</div>'
          : '<input type="text" data-slow-q="' + esc(q.id) + '" value="' + esc(val) + '"' + (slow.submitted ? ' disabled' : '') + ' class="w-full sm:w-64 text-xs border border-slate-300 rounded-lg px-2 py-1.5" placeholder="Tối đa 2 từ và/hoặc 1 số">';
        return '<div class="rounded-xl border ' + (r ? (r.ok ? 'border-emerald-300 bg-emerald-50/50' : 'border-rose-300 bg-rose-50/50') : 'border-slate-200 bg-white') + ' p-2.5 space-y-1.5" data-slow-item="' + esc(q.id) + '">' +
          '<p class="text-xs font-bold text-slate-900">' + esc(q.label) + '</p>' + field +
          (r ? '<p class="text-[11px] ' + (r.ok ? 'text-emerald-800' : 'text-rose-800') + '">' + (r.ok ? '✓ Đúng' : '✗ Đáp án: <strong>' + esc(q.inputType === 'radio' ? q.answer : (q.answers || [])[0]) + '</strong>') + ' — ' + esc(q.hint || '') + '</p>' : '') +
        '</div>';
      }).join('') + '</div>' +
      (slow.submitted
        ? '<div class="rounded-xl bg-sky-50 border border-sky-200 p-2.5 space-y-1.5"><p class="text-xs font-extrabold text-sky-900" id="slowResultV79">Kết quả: ' + g.right + '/' + g.total + ' câu đúng</p>' +
          '<div id="slowTranscriptV79" class="space-y-1">' + ex.turns.map((t, i) => '<p data-turn="' + i + '" class="text-[11px] text-slate-800 rounded px-1"><strong>' + esc(t.speaker) + ':</strong> ' + esc(t.text) + '</p>').join('') + '</div>' +
          '<div class="flex flex-wrap gap-2 pt-1"><button type="button" id="slowRetryBtnV79" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs font-extrabold">↻ Làm lại</button>' +
          '<button type="button" id="slowNextBtnV79" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold">Bài tiếp theo →</button></div></div>'
        : '<button type="button" id="slowSubmitBtnV79" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">Nộp bài & xem giải thích</button>');
    box.querySelector('#slowBackBtnV79').addEventListener('click', () => { stopSlowAudio(); slow.ex = null; renderSlowModal(); });
    box.querySelector('#slowPlayBtnV79').addEventListener('click', () => playSlow(Number(box.querySelector('#slowRateV79').value) || 0.85, 0));
    box.querySelector('#slowResumeBtnV79').addEventListener('click', () => playSlow(Number(box.querySelector('#slowRateV79').value) || slow.lastRate || 0.85, Math.max(0, slow.pausedIdx)));
    box.querySelector('#slowStopBtnV79').addEventListener('click', () => { stopSlowAudio(); slow.pausedIdx = -1; updateSlowResumeBtn(); const b = document.getElementById('slowPlayBtnV79'); if (b) b.textContent = '▶ Nghe'; });
    box.querySelectorAll('[data-slow-q]').forEach(inp => {
      const ev = inp.type === 'radio' ? 'change' : 'input';
      inp.addEventListener(ev, () => { slow.answers[inp.dataset.slowQ] = inp.value; });
    });
    const sb = box.querySelector('#slowSubmitBtnV79');
    if (sb) sb.addEventListener('click', submitSlow);
    const rb = box.querySelector('#slowRetryBtnV79');
    if (rb) rb.addEventListener('click', () => { slow.answers = {}; slow.submitted = false; renderSlowModal(); });
    const nb = box.querySelector('#slowNextBtnV79');
    if (nb) nb.addEventListener('click', () => {
      const i = slow.list.findIndex(x => x.id === ex.id);
      slow.ex = slow.list[(i + 1) % slow.list.length]; slow.answers = {}; slow.submitted = false; renderSlowModal();
    });
  }
  window.openSlowDialogueV79 = async function (id) {
    if (tier() === 'foundation') {
      const steps = (typeof window.computeFoundationRailStepsV728 === 'function') ? window.computeFoundationRailStepsV728() : [];
      const dict = steps.find(x => x.key === 'dictation');
      if (dict && !dict.unlocked) { toast('🔒 Hội thoại chậm là bài mở rộng từ Chặng 4 (Micro-Dictation). Hoàn thành Chặng 3 trước nhé.', 'warn'); return false; }
    }
    slow.list = await getSlowDialogues();
    if (!slow.list.length) { toast('Chưa tải được dữ liệu Listening. Hãy thử lại sau vài giây.', 'warn'); return false; }
    let modal = document.getElementById('slowDlgModalV79');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'slowDlgModalV79';
      modal.className = 'fixed inset-0 z-[70] bg-slate-900/60 flex items-center justify-center p-2 sm:p-4';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = '<div class="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">' +
        '<div class="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 bg-sky-50"><h3 class="text-sm sm:text-base font-extrabold text-slate-900">🐢 Hội thoại chậm A2 → B1 (Section 1-lite)</h3>' +
        '<button type="button" id="slowDlgCloseV79" class="px-2 py-1 rounded-lg text-slate-500 hover:bg-slate-100 font-bold" aria-label="Đóng">✕</button></div>' +
        '<div id="slowDlgBodyV79" class="p-4 space-y-3 overflow-y-auto"></div></div>';
      document.body.appendChild(modal);
      modal.querySelector('#slowDlgCloseV79').addEventListener('click', closeSlowModal);
      modal.addEventListener('click', (e) => { if (e.target === modal) closeSlowModal(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeSlowModal(); });
    }
    modal.classList.remove('hidden');
    slow.ex = id ? (slow.list.find(x => x.id === id) || null) : null;
    slow.answers = {}; slow.submitted = false;
    renderSlowModal();
    return true;
  };

  // ------------------------------------------------------------------ 38: key guide • self rubric • export • teacher score
  function modalShell(id, title, bodyHtml, color) {
    let m = document.getElementById(id);
    if (m) m.remove();
    m = document.createElement('div');
    m.id = id;
    m.className = 'fixed inset-0 z-[75] bg-slate-900/60 flex items-center justify-center p-2 sm:p-4';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">' +
      '<div class="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 ' + (color || 'bg-slate-50') + '"><h3 class="text-sm sm:text-base font-extrabold text-slate-900">' + title + '</h3>' +
      '<button type="button" data-v79-close="1" class="px-2 py-1 rounded-lg text-slate-500 hover:bg-slate-100 font-bold" aria-label="Đóng">✕</button></div>' +
      '<div class="p-4 space-y-3 overflow-y-auto">' + bodyHtml + '</div></div>';
    document.body.appendChild(m);
    const closeM = () => { document.removeEventListener('keydown', onEscM); m.remove(); };
    const onEscM = (ev) => { if (ev.key === 'Escape') closeM(); };
    document.addEventListener('keydown', onEscM);
    m.querySelector('[data-v79-close]').addEventListener('click', closeM);
    m.addEventListener('click', (e) => { if (e.target === m) closeM(); });
    return m;
  }

  window.openGeminiKeyGuideV79 = function () {
    const steps = [
      'Mở <a class="underline text-indigo-700" href="https://aistudio.google.com" target="_blank" rel="noopener noreferrer">aistudio.google.com ↗</a> và đăng nhập bằng tài khoản Google của bạn.',
      'Ở menu bên trái, bấm <strong>Get API key</strong> (Lấy khóa API).',
      'Bấm <strong>Create API key</strong> → chọn dự án (project) mặc định hoặc tạo mới → <strong>sao chép</strong> chuỗi khóa (thường bắt đầu bằng <code>AIza…</code>).',
      'Quay lại app: mở <strong>⚙️ Trung tâm Cài đặt AI</strong> → chọn nhà cung cấp <strong>Gemini (Google)</strong> → dán khóa vào ô <strong>API Key</strong> → Lưu.',
      'Chấm thử một bài Writing ngắn. Nếu báo lỗi giới hạn lượt (429), hãy đợi vài phút: gói miễn phí giới hạn số lượt mỗi phút/ngày.'
    ];
    const m = modalShell('geminiKeyGuideV79', '🔑 Lấy API key Gemini miễn phí (5 bước)',
      '<p class="text-xs text-slate-600">Có key, app chấm được Writing/Speaking theo 4 tiêu chí <strong>trên mức 6.5</strong> (bản offline chỉ ước lượng tối đa 6.5).</p>' +
      '<ol class="space-y-2">' + steps.map((x, i) => '<li class="flex gap-2 text-xs text-slate-800"><span class="w-5 h-5 shrink-0 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold flex items-center justify-center">' + (i + 1) + '</span><span>' + x + '</span></li>').join('') + '</ol>' +
      '<div class="rounded-xl border border-amber-200 bg-amber-50 p-3 space-y-1 text-[11px] text-amber-900"><p class="font-extrabold">Lưu ý bảo mật</p>' +
      '<p>• Key được lưu trong trình duyệt trên máy này. Không chia sẻ key cho người khác, không dán key vào bài viết hay tin nhắn.</p>' +
      '<p>• Nếu nghi lộ key: vào AI Studio <strong>xóa key</strong> và tạo key mới.</p>' +
      '<p>• Nên giới hạn key trong Google Cloud Console (API restrictions → chỉ Generative Language API).</p>' +
      '<p>• Ở gói miễn phí, Google có thể dùng nội dung gửi lên để cải thiện dịch vụ — đừng đưa thông tin cá nhân vào bài làm.</p></div>' +
      '<div class="flex flex-wrap gap-2"><button type="button" id="geminiGuideOpenSettingsV79" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">Mở Cài đặt AI để dán key →</button>' +
      '<button type="button" id="geminiGuideSelfV79" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-extrabold">Chưa muốn dùng key: 🧾 Tự chấm / 📤 Gửi giáo viên</button></div>', 'bg-indigo-50');
    m.querySelector('#geminiGuideOpenSettingsV79').addEventListener('click', () => { m.remove(); try { if (typeof openAiSettingsModal === 'function') openAiSettingsModal(); } catch (e) {} });
    m.querySelector('#geminiGuideSelfV79').addEventListener('click', () => {
      m.remove();
      toast('Mở tab Writing hoặc Speaking: thanh “Nhận phản hồi khi chưa có AI” ở đầu tab có Phiếu tự chấm và nút Xuất bài cho giáo viên.', 'info');
    });
    return m;
  };

  const RUBRIC = {
    W1: [
      ['TA', 'Task Achievement (Hoàn thành yêu cầu)', 'Có tổng quan nhưng số liệu chọn chưa thật tiêu biểu; vài chi tiết thừa hoặc thiếu so sánh.', 'Tổng quan rõ, nêu được xu hướng/khác biệt chính; số liệu dẫn chứng phù hợp.', 'Tổng quan sắc nét; số liệu chọn lọc, so sánh chính xác, không thừa chi tiết.'],
      ['CC', 'Coherence & Cohesion (Mạch lạc – Liên kết)', 'Có bố cục, dùng từ nối nhưng đôi chỗ máy móc hoặc sai.', 'Sắp xếp logic theo nhóm thông tin; từ nối đa dạng, đôi khi dùng hơi nhiều.', 'Mạch lạc tự nhiên; liên kết khéo, người đọc không “thấy” từ nối.'],
      ['LR', 'Lexical Resource (Từ vựng)', 'Đủ từ để mô tả; còn sai collocation/chính tả nhưng vẫn hiểu được.', 'Dùng linh hoạt từ mô tả xu hướng, có collocation chuẩn; thỉnh thoảng chọn từ chưa chuẩn.', 'Phong phú, chính xác; dùng tự nhiên từ ít phổ biến; hiếm khi sai.'],
      ['GRA', 'Grammatical Range & Accuracy (Ngữ pháp)', 'Kết hợp câu đơn và câu phức; có lỗi nhưng hiếm khi gây khó hiểu.', 'Nhiều cấu trúc phức; phần lớn câu không lỗi.', 'Đa dạng cấu trúc; đa số câu hoàn toàn không lỗi.']
    ],
    W2: [
      ['TR', 'Task Response (Trả lời đề)', 'Trả lời đủ các phần nhưng ý còn chung chung; quan điểm đôi chỗ chưa rõ.', 'Trả lời đủ, quan điểm rõ xuyên suốt; ý chính được mở rộng, có ví dụ.', 'Trả lời đầy đủ và sâu; lập luận chặt, ví dụ cụ thể, thuyết phục.'],
      ['CC', 'Coherence & Cohesion (Mạch lạc – Liên kết)', 'Có bố cục, chia đoạn chưa luôn hợp lý; từ nối đôi khi máy móc.', 'Mỗi đoạn một ý trung tâm, tiến triển rõ; từ nối đa dạng.', 'Mạch lạc tự nhiên, chia đoạn hợp lý; liên kết khéo léo.'],
      ['LR', 'Lexical Resource (Từ vựng)', 'Đủ từ cho chủ đề; thử dùng từ khó nhưng còn sai collocation/chính tả.', 'Linh hoạt, có từ ít phổ biến và collocation; ý thức văn phong học thuật.', 'Phong phú, chính xác, tự nhiên; lỗi rất hiếm.'],
      ['GRA', 'Grammatical Range & Accuracy (Ngữ pháp)', 'Câu đơn + câu phức; có lỗi nhưng ít khi cản trở hiểu.', 'Nhiều câu phức linh hoạt; phần lớn câu không lỗi.', 'Đa dạng cấu trúc; đa số câu không lỗi, lỗi rất hiếm.']
    ],
    S: [
      ['FC', 'Fluency & Coherence (Trôi chảy – Mạch lạc)', 'Nói dài được nhưng còn ngập ngừng, lặp, tự sửa; từ nối máy móc.', 'Nói dài dễ dàng, ít ngập ngừng; dùng từ nối linh hoạt.', 'Trôi chảy; chỉ đôi khi dừng để tìm ý; phát triển ý mạch lạc.'],
      ['LR', 'Lexical Resource (Từ vựng)', 'Đủ từ để nói về chủ đề, biết diễn đạt lại; đôi khi dùng từ chưa đúng.', 'Linh hoạt, dùng được thành ngữ/từ ít phổ biến đúng ngữ cảnh.', 'Phong phú, chính xác; thành ngữ dùng tự nhiên.'],
      ['GRA', 'Grammatical Range & Accuracy (Ngữ pháp)', 'Có câu phức nhưng linh hoạt hạn chế; lỗi ở câu phức.', 'Dùng nhiều câu phức; câu không lỗi xuất hiện thường xuyên.', 'Đa dạng; phần lớn câu không lỗi.'],
      ['P', 'Pronunciation (Phát âm)', 'Dễ hiểu dù đôi chỗ sai âm; ngữ điệu còn đều đều.', 'Dễ hiểu suốt bài; kiểm soát khá tốt trọng âm, ngữ điệu.', 'Dễ hiểu, ngữ điệu tự nhiên; giọng tiếng Việt ít ảnh hưởng.']
    ]
  };
  const BAND_OPTS = [4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5];

  // ctx: { skill: 'W'|'S', task: 1|2|null, source: 'mock'|'practice', prompt, text, onSaved }
  window.openSelfRubricV79 = function (ctx) {
    ctx = ctx || {};
    const skill = ctx.skill === 'S' ? 'S' : 'W';
    const key = skill === 'S' ? 'S' : (ctx.task === 1 ? 'W1' : 'W2');
    const crit = RUBRIC[key];
    const picked = {};
    const html =
      '<p class="text-xs text-slate-600">Tự chấm theo 4 tiêu chí (mô tả diễn giải lại bằng tiếng Việt, mốc 6 / 7 / 8). Hãy chấm <strong>khắt khe</strong>: chọn mốc mà bài của bạn đạt <em>trọn vẹn</em>. Kết quả lưu là “tự đánh giá”, tách riêng khỏi điểm AI.</p>' +
      (ctx.title ? '<p class="text-xs font-extrabold text-slate-900">' + esc(ctx.title) + '</p>' : '') +
      crit.map(c => '<div class="rounded-xl border border-slate-200 p-2.5 space-y-1.5">' +
        '<p class="text-xs font-extrabold text-slate-900">' + esc(c[1]) + '</p>' +
        '<div class="grid sm:grid-cols-3 gap-1.5 text-[11px]">' +
          '<div class="rounded-lg bg-slate-50 p-1.5"><strong>6:</strong> ' + esc(c[2]) + '</div>' +
          '<div class="rounded-lg bg-slate-50 p-1.5"><strong>7:</strong> ' + esc(c[3]) + '</div>' +
          '<div class="rounded-lg bg-slate-50 p-1.5"><strong>8:</strong> ' + esc(c[4]) + '</div></div>' +
        '<div class="flex flex-wrap gap-1" data-rub-row="' + c[0] + '">' + BAND_OPTS.map(b => '<button type="button" data-rub="' + c[0] + '" data-val="' + b + '" class="px-2 py-0.5 rounded-md border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-indigo-50">' + b.toFixed(1) + '</button>').join('') + '</div>' +
      '</div>').join('') +
      '<div class="flex flex-wrap items-center justify-between gap-2"><p class="text-sm font-extrabold text-slate-900" id="rubricTotalV79">Band tự đánh giá: —</p>' +
      '<button type="button" id="rubricSaveV79" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">Lưu phiếu tự chấm</button></div>';
    const m = modalShell('selfRubricV79', '🧾 Phiếu tự chấm — ' + (skill === 'S' ? 'Speaking' : 'Writing Task ' + (ctx.task === 1 ? '1' : '2')), html, 'bg-indigo-50');
    const calc = () => {
      const vals = crit.map(c => picked[c[0]]).filter(v => v != null);
      const total = vals.length === crit.length ? bandFrom4(vals) : null;
      m.querySelector('#rubricTotalV79').textContent = 'Band tự đánh giá: ' + (total != null ? total.toFixed(1) : '— (chọn đủ 4 tiêu chí)');
      return total;
    };
    m.querySelectorAll('[data-rub]').forEach(b => b.addEventListener('click', () => {
      picked[b.dataset.rub] = Number(b.dataset.val);
      m.querySelectorAll('[data-rub="' + b.dataset.rub + '"]').forEach(x => x.classList.toggle('bg-indigo-600', x === b));
      m.querySelectorAll('[data-rub="' + b.dataset.rub + '"]').forEach(x => x.classList.toggle('text-white', x === b));
      calc();
    }));
    m.querySelector('#rubricSaveV79').addEventListener('click', () => {
      const total = calc();
      if (total == null) { toast('Hãy chọn mốc cho đủ 4 tiêu chí.', 'warn'); return; }
      const s = st();
      if (!Array.isArray(s.selfAssessV79)) s.selfAssessV79 = [];
      const rec = { id: uid('sa'), date: todayStr(), skill, task: skill === 'W' ? (ctx.task === 1 ? 1 : 2) : null, source: ctx.source || 'practice', scores: Object.assign({}, picked), band: total, label: 'tự đánh giá' };
      s.selfAssessV79.push(rec);
      if (s.selfAssessV79.length > 300) s.selfAssessV79.splice(0, s.selfAssessV79.length - 300);
      touchStreak();
      save();
      window.__v79LastSelfAssess = rec;
      m.remove();
      toast('🧾 Đã lưu phiếu tự chấm: ' + total.toFixed(1) + ' (tự đánh giá — không ghi vào điểm AI).', 'success');
      if (typeof ctx.onSaved === 'function') ctx.onSaved(rec);
    });
    return m;
  };

  function lastSelfAssess(skill, task) {
    const s = st();
    const arr = Array.isArray(s.selfAssessV79) ? s.selfAssessV79 : [];
    for (let i = arr.length - 1; i >= 0; i--) { const r = arr[i]; if (r && r.skill === skill && (task == null || r.task === task) && r.date === todayStr()) return r; }
    return null;
  }

  // parts: [{ heading, prompt, text, criteria:[codes], selfKey:{skill,task} }]
  window.buildTeacherExportV79 = function (title, parts, skill) {
    const lines = [];
    lines.push('=== BÀI LÀM IELTS — gửi giáo viên / bạn học chấm ===');
    lines.push('Ngày: ' + todayStr());
    lines.push('Kỹ năng: ' + title);
    lines.push('');
    parts.forEach((p, i) => {
      lines.push('---------- ' + p.heading + ' ----------');
      lines.push('ĐỀ BÀI:');
      lines.push(String(p.prompt || '(không có)').trim());
      lines.push('');
      lines.push((skill === 'S' ? 'BẢN GHI / GHI CHÚ' : 'BÀI LÀM') + ' (' + wordCount(p.text) + ' từ):');
      lines.push(String(p.text || '(trống)').trim());
      lines.push('');
      const sa = p.selfKey ? lastSelfAssess(p.selfKey.skill, p.selfKey.task) : null;
      lines.push('Phiếu tự chấm của học viên: ' + (sa ? Object.keys(sa.scores).map(k => k + ' ' + Number(sa.scores[k]).toFixed(1)).join(' • ') + ' → ' + sa.band.toFixed(1) : 'chưa làm'));
      lines.push('');
      lines.push('>>> PHẦN NGƯỜI CHẤM ĐIỀN (' + p.heading + ')');
      (p.criteria || []).forEach(c => lines.push(c + ': ____'));
      lines.push('Band ' + p.heading + ': ____');
      lines.push('3 lỗi cần sửa nhất:');
      lines.push('1.');
      lines.push('2.');
      lines.push('3.');
      if (i < parts.length - 1) lines.push('');
    });
    lines.push('');
    lines.push('(Sau khi nhận điểm, học viên mở app → nút “📥 Nhập điểm giáo viên” để lưu kết quả.)');
    return lines.join('\n');
  };
  window.exportForTeacherV79 = async function (title, parts, skill) {
    const text = window.buildTeacherExportV79(title, parts, skill);
    window.__v79LastExport = text;
    let copied = false;
    try { if (typeof window.copyTextSafeV843 === 'function') { copied = await window.copyTextSafeV843(text); } else if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); copied = true; } } catch (e) {}
    try {
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'ielts-bai-lam-' + todayStr() + '.txt';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { try { URL.revokeObjectURL(a.href); a.remove(); } catch (e) {} }, 1500);
    } catch (e) {}
    toast('📤 Đã ' + (copied ? 'chép vào bộ nhớ tạm và ' : '') + 'tải file .txt — gửi cho giáo viên/bạn học chấm theo 4 tiêu chí.', 'success');
    return text;
  };

  // ctx: { skill:'W'|'S', mode:'mock'|'practice', task:1|2|null }
  window.openTeacherScoreV79 = function (ctx) {
    ctx = ctx || {};
    const skill = ctx.skill === 'S' ? 'S' : 'W';
    const isMock = ctx.mode === 'mock' && skill === 'W';
    const crit = isMock ? null : RUBRIC[skill === 'S' ? 'S' : (ctx.task === 1 ? 'W1' : 'W2')];
    const sel = (id) => '<select id="' + id + '" class="text-xs border border-slate-300 rounded-lg px-2 py-1 bg-white"><option value="">—</option>' + [3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map(b => '<option value="' + b + '">' + b.toFixed(1) + '</option>').join('') + '</select>';
    const html =
      '<p class="text-xs text-slate-600">Nhập điểm do giáo viên / bạn học có chuyên môn chấm. Điểm được ghi vào lịch sử band ' + (skill === 'S' ? 'Speaking' : 'Writing') + ' với nhãn nguồn “giáo viên”.</p>' +
      (isMock
        ? '<div class="flex flex-wrap gap-3"><label class="text-xs font-bold text-slate-700 flex items-center gap-2">Band Task 1 ' + sel('tsT1V79') + '</label><label class="text-xs font-bold text-slate-700 flex items-center gap-2">Band Task 2 ' + sel('tsT2V79') + '</label></div><p class="text-[11px] text-slate-500">Band Writing = (Task 1 + 2 × Task 2) / 3, làm tròn xuống 0.5.</p>'
        : '<div class="grid sm:grid-cols-2 gap-2">' + crit.map(c => '<label class="text-xs font-bold text-slate-700 flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-2 py-1.5">' + esc(c[1]) + ' ' + sel('tsC_' + c[0] + 'V79') + '</label>').join('') + '</div>') +
      '<label class="text-xs font-bold text-slate-700 flex flex-col gap-1">Người chấm (tùy chọn)<input id="tsWhoV79" type="text" maxlength="60" class="text-xs border border-slate-300 rounded-lg px-2 py-1.5" placeholder="vd: cô Lan / bạn học"></label>' +
      '<div class="flex flex-wrap items-center justify-between gap-2"><p id="tsTotalV79" class="text-sm font-extrabold text-slate-900">Band: —</p><button type="button" id="tsSaveV79" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">Lưu điểm giáo viên</button></div>';
    const m = modalShell('teacherScoreV79', '📥 Nhập điểm giáo viên — ' + (skill === 'S' ? 'Speaking' : (isMock ? 'Writing (Thi thử, 2 Task)' : 'Writing Task ' + (ctx.task === 1 ? '1' : '2'))), html, 'bg-emerald-50');
    const compute = () => {
      if (isMock) {
        const a = Number(m.querySelector('#tsT1V79').value), b = Number(m.querySelector('#tsT2V79').value);
        if (!a || !b) return null;
        return { band: Math.floor(((a + 2 * b) / 3) * 2) / 2, scores: { T1: a, T2: b } };
      }
      const scores = {};
      for (const c of crit) { const v = Number(m.querySelector('#tsC_' + c[0] + 'V79').value); if (!v) return null; scores[c[0]] = v; }
      const vals = Object.values(scores);
      return { band: bandFrom4(vals), scores };
    };
    m.querySelectorAll('select').forEach(x => x.addEventListener('change', () => { const r = compute(); m.querySelector('#tsTotalV79').textContent = 'Band: ' + (r ? r.band.toFixed(1) : '—'); }));
    m.querySelector('#tsSaveV79').addEventListener('click', () => {
      const r = compute();
      if (!r) { toast('Hãy chọn đủ các điểm thành phần.', 'warn'); return; }
      window.saveTeacherScoreV79({ skill, mode: isMock ? 'mock' : 'practice', task: ctx.task || null, scores: r.scores, band: r.band, who: m.querySelector('#tsWhoV79').value });
      m.remove();
    });
    return m;
  };
  window.saveTeacherScoreV79 = function (rec) {
    const s = st();
    if (!Array.isArray(s.teacherScoresV79)) s.teacherScoresV79 = [];
    const band = Math.max(0, Math.min(9, Number(rec.band) || 0));
    const full = { id: uid('ts'), date: todayStr(), skill: rec.skill === 'S' ? 'S' : 'W', mode: rec.mode || 'practice', task: rec.task || null, scores: rec.scores || {}, band, who: String(rec.who || '').slice(0, 60), source: 'teacher' };
    s.teacherScoresV79.push(full);
    if (s.teacherScoresV79.length > 300) s.teacherScoresV79.splice(0, s.teacherScoresV79.length - 300);
    if (full.mode === 'mock' && full.skill === 'W' && typeof mockCurrentScores !== 'undefined' && mockCurrentScores) {
      mockCurrentScores.W = band;
      mockCurrentScores.wSrcV79 = 'teacher';
      mockCurrentScores.trfSaved = false;
    } else if (full.mode === 'mock' && full.skill === 'S' && typeof window.__setMockSpeakingScoreV76 === 'function') {
      window.__setMockSpeakingScoreV76(band, 'teacher');
    }
    touchStreak();
    try { if (typeof recordPracticeBand === 'function') recordPracticeBand(full.skill, band); else save(); } catch (e) { save(); }
    toast('📥 Đã lưu điểm giáo viên: ' + (full.skill === 'S' ? 'Speaking ' : 'Writing ') + band.toFixed(1) + ' (nguồn: giáo viên).', 'success');
    if (full.mode === 'mock') { try { if (typeof activeMockSection !== 'undefined' && activeMockSection === 'trf' && typeof renderMockTRF === 'function') renderMockTRF(); } catch (e) {} }
    return full;
  };

  function mockWritingParts() {
    try {
      const mcfg = MOCK_TESTS[activeMockId];
      const findW = window.findWritingPromptByIdV83;
      const t1 = findW ? findW(1, mcfg.writingT1Id || mcfg.writingTask1Id) : (WRITING_TASK1_PROMPTS.find(x => x.id === mcfg.writingT1Id) || WRITING_TASK1_PROMPTS[0]);
      const t2 = findW ? findW(2, mcfg.writingT2Id || mcfg.writingTask2Id) : (WRITING_TASK2_PROMPTS.find(x => x.id === mcfg.writingT2Id) || WRITING_TASK2_PROMPTS[0]);
      return [
        { heading: 'Task 1', prompt: t1.prompt, text: mockWriteDrafts[1], criteria: ['Task Achievement', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'], selfKey: { skill: 'W', task: 1 } },
        { heading: 'Task 2', prompt: t2.prompt, text: mockWriteDrafts[2], criteria: ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'], selfKey: { skill: 'W', task: 2 } }
      ];
    } catch (e) { return []; }
  }
  function fillMockExtras() {
    const box = document.getElementById('mockWriteExtrasV79');
    if (!box) return;
    box.innerHTML = '<div class="flex flex-wrap items-center gap-1.5 pt-1">' +
      '<span class="text-[11px] font-bold text-slate-600">Nhận phản hồi trên 6.5 không cần AI:</span>' +
      '<button type="button" data-mx="self1" class="px-2.5 py-1 rounded-lg border border-indigo-300 bg-indigo-50 text-indigo-900 text-[11px] font-extrabold">🧾 Tự chấm Task 1</button>' +
      '<button type="button" data-mx="self2" class="px-2.5 py-1 rounded-lg border border-indigo-300 bg-indigo-50 text-indigo-900 text-[11px] font-extrabold">🧾 Tự chấm Task 2</button>' +
      '<button type="button" data-mx="export" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-800 text-[11px] font-extrabold">📤 Xuất 2 bài cho giáo viên</button>' +
      '<button type="button" data-mx="teacher" class="px-2.5 py-1 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 text-[11px] font-extrabold">📥 Nhập điểm giáo viên</button></div>';
    box.querySelector('[data-mx="self1"]').addEventListener('click', () => window.openSelfRubricV79({ skill: 'W', task: 1, source: 'mock' }));
    box.querySelector('[data-mx="self2"]').addEventListener('click', () => window.openSelfRubricV79({ skill: 'W', task: 2, source: 'mock' }));
    box.querySelector('[data-mx="export"]').addEventListener('click', () => window.exportForTeacherV79('Writing — Thi thử (Task 1 + Task 2)', mockWritingParts(), 'W'));
    box.querySelector('[data-mx="teacher"]').addEventListener('click', () => window.openTeacherScoreV79({ skill: 'W', mode: 'mock' }));
  }

  function practiceWritingPart() {
    const promptEl = document.getElementById('writingPromptText') || document.getElementById('writingLeftPanePrompt');
    const ta = document.getElementById('writingTextarea');
    const ptext = promptEl ? promptEl.innerText : '';
    const task = (typeof activeWritingTask !== 'undefined' && (activeWritingTask === 1 || activeWritingTask === 2))
      ? activeWritingTask
      : ((typeof activeWritingId === 'string' && /^wt1/i.test(activeWritingId))
        ? 1
        : ((typeof activeWritingId === 'string' && /^w\d+/i.test(activeWritingId))
          ? 2
          : (/task\s*1|biểu đồ|chart|graph|table|diagram|map|process/i.test(ptext) && !/task\s*2/i.test(ptext) ? 1 : 2)));
    return { task, part: { heading: 'Task ' + task, prompt: ptext, text: ta ? ta.value : '', criteria: task === 1 ? ['Task Achievement', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'] : ['Task Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'], selfKey: { skill: 'W', task } } };
  }
  function practiceSpeakingPart() {
    const title = (document.getElementById('speakingCueTitle') || {}).innerText || ((document.getElementById('speakingTopicSelect') || {}).selectedOptions || [{}])[0].text || '';
    const bullets = Array.from(document.querySelectorAll('#speakingCueBullets li')).map(li => '- ' + li.innerText).join('\n');
    const tr = (document.getElementById('speakingLiveTranscript') || {}).innerText || '';
    const notes = (document.getElementById('speakingNotes') || {}).value || '';
    return { heading: 'Speaking', prompt: [title, bullets].filter(Boolean).join('\n'), text: [tr && ('Bản ghi giọng nói: ' + tr), notes && ('Ghi chú: ' + notes)].filter(Boolean).join('\n\n') || '(Gửi kèm file ghi âm của bạn)', criteria: ['Fluency & Coherence', 'Lexical Resource', 'Grammatical Range & Accuracy', 'Pronunciation'], selfKey: { skill: 'S', task: null } };
  }

  function injectFeedbackBars() {
    [['writing', 'W'], ['speaking', 'S']].forEach(([tab, skill]) => {
      const panel = document.getElementById('tab-' + tab);
      if (!panel || document.getElementById('fbBarV79' + skill)) return;
      const bar = document.createElement('details');
      bar.id = 'fbBarV79' + skill;
      bar.className = 'rounded-2xl border border-indigo-200 bg-indigo-50/60 px-3 py-2';
      bar.innerHTML = '<summary class="cursor-pointer text-xs font-extrabold text-indigo-900">🎯 Nhận phản hồi trên 6.5 khi chưa có API key (tự chấm • gửi giáo viên • lấy key miễn phí)</summary>' +
        '<div class="flex flex-wrap gap-1.5 pt-2">' +
        '<button type="button" data-fb="self" class="px-2.5 py-1 rounded-lg border border-indigo-300 bg-white text-indigo-900 text-[11px] font-extrabold">🧾 Phiếu tự chấm 4 tiêu chí</button>' +
        '<button type="button" data-fb="export" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-800 text-[11px] font-extrabold">📤 Xuất bài cho giáo viên / bạn học</button>' +
        '<button type="button" data-fb="teacher" class="px-2.5 py-1 rounded-lg border border-emerald-300 bg-white text-emerald-900 text-[11px] font-extrabold">📥 Nhập điểm giáo viên</button>' +
        '<button type="button" data-fb="key" class="px-2.5 py-1 rounded-lg border border-amber-300 bg-white text-amber-900 text-[11px] font-extrabold">🔑 Lấy API key Gemini miễn phí</button></div>' +
        '<p class="text-[11px] text-slate-500 pt-1">Bản offline chỉ ước lượng tối đa 6.5. Để biết mình đang 7.0 hay 8.0, cần AI hoặc người chấm có chuyên môn.</p>';
      panel.insertBefore(bar, panel.firstChild);
      bar.querySelector('[data-fb="self"]').addEventListener('click', () => {
        if (skill === 'S') window.openSelfRubricV79({ skill: 'S', source: 'practice' });
        else window.openSelfRubricV79({ skill: 'W', task: practiceWritingPart().task, source: 'practice' });
      });
      bar.querySelector('[data-fb="export"]').addEventListener('click', () => {
        if (skill === 'S') window.exportForTeacherV79('Speaking (luyện tập)', [practiceSpeakingPart()], 'S');
        else { const w = practiceWritingPart(); window.exportForTeacherV79('Writing Task ' + w.task + ' (luyện tập)', [w.part], 'W'); }
      });
      bar.querySelector('[data-fb="teacher"]').addEventListener('click', () => window.openTeacherScoreV79(skill === 'S' ? { skill: 'S', mode: 'practice' } : { skill: 'W', mode: 'practice', task: practiceWritingPart().task }));
      bar.querySelector('[data-fb="key"]').addEventListener('click', () => window.openGeminiKeyGuideV79());
    });
  }

  function injectAiSettingsGuide() {
    const banner = document.getElementById('aiConfigStatusBanner');
    if (!banner || document.getElementById('aiKeyGuideBtnV79')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.id = 'aiKeyGuideBtnV79';
    b.className = 'w-full text-left rounded-xl px-3.5 py-2 text-xs font-extrabold bg-amber-50 border border-amber-200 text-amber-900 hover:bg-amber-100';
    b.textContent = '🔑 Chưa có key? Hướng dẫn lấy API key Gemini miễn phí (5 bước) + lưu ý bảo mật';
    banner.parentNode.insertBefore(b, banner.nextSibling);
    b.addEventListener('click', () => {
      const m = document.getElementById('aiSettingsModal');
      if (m) m.classList.add('hidden');
      window.openGeminiKeyGuideV79();
    });
  }

  function injectVocabNote() {
    const btn = document.getElementById('toggleDueOnlyBtn');
    if (!btn || document.getElementById('cefrNoteV79')) return;
    const card = btn.closest('.rounded-2xl') || btn.parentNode;
    const p = document.createElement('p');
    p.id = 'cefrNoteV79';
    p.className = 'text-[11px] text-slate-500';
    p.innerHTML = 'ℹ️ Nhãn <strong>CEFR ≈ B1/B2/C1</strong> trên thẻ chỉ cho biết độ khó tham khảo. <strong>IELTS không chấm band từng từ</strong> — một cụm “C1” dùng sai ngữ cảnh vẫn bị trừ điểm; hãy học kèm câu ví dụ.';
    card.appendChild(p);
  }

  function injectHandbookCallout() {
    const panel = document.getElementById('tab-handbook');
    const root = document.getElementById('handbookRootV72');
    if (!panel || !root || document.getElementById('handbookRailLinkV79')) return;
    const box = document.createElement('div');
    box.id = 'handbookRailLinkV79';
    box.className = 'rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 flex flex-wrap items-center justify-between gap-2';
    box.innerHTML = '<p class="text-xs font-extrabold text-emerald-900">🎯 Cẩm nang này đồng bộ trực tiếp với Kế hoạch hôm nay &amp; Lộ trình 3 tầng (90h → 65h → 45h trên app).</p>' +
      '<button type="button" id="handbookGoTodayV79" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shrink-0">Mở tab 🎯 Hôm nay →</button>';
    panel.insertBefore(box, root);
    box.querySelector('#handbookGoTodayV79').addEventListener('click', () => {
      go('dashboard');
      setTimeout(() => { const t = document.getElementById('dashSubTodayBtn'); if (t) t.click(); scheduleRefresh(50); }, 120);
    });
  }

  function injectListeningSlowBtn() {
    const panel = document.getElementById('tab-listening');
    if (!panel || document.getElementById('listenSlowBtnV79')) return;
    const bar = document.createElement('div');
    bar.id = 'listenSlowBtnV79';
    bar.className = 'rounded-2xl border border-sky-200 bg-sky-50/70 px-3 py-2 flex flex-wrap items-center justify-between gap-2';
    bar.innerHTML = '<p class="text-xs text-sky-900"><strong>🐢 Mới:</strong> 10 hội thoại chậm A2 → B1 (2 giọng, 0.85x) — cầu nối trước Section 1–2 thật.</p>' +
      '<button type="button" data-v79-slow="1" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold">Luyện ngay →</button>';
    panel.insertBefore(bar, panel.firstChild);
  }

  function injectStyle() {
    if (document.getElementById('v79UpgradeStyle')) return;
    const s = document.createElement('style');
    s.id = 'v79UpgradeStyle';
    s.textContent =
      ':root{--v80-violet-bg:#ede9fe;--v80-violet-text:#5b21b6;--v80-sky-bg:#f0f9ff;--v80-sky-text:#0c4a6e}' +
      'body.dark-mode{--v80-violet-bg:#4c1d9559;--v80-violet-text:#ddd6fe;--v80-sky-bg:#0c4a6e4d;--v80-sky-text:#bae6fd}' +
      'body.dark-mode .bg-violet-100{background-color:var(--v80-violet-bg)!important}' +
      'body.dark-mode .text-violet-800{color:var(--v80-violet-text)!important}' +
      'body.dark-mode .bg-sky-50\\/70{background-color:var(--v80-sky-bg)!important;border-color:#0284c755!important}' +
      'body.dark-mode .text-sky-900{color:var(--v80-sky-text)!important}' +
      'body.dark-mode .text-emerald-900{color:#a7f3d0!important}' +
      'body.dark-mode .text-indigo-900{color:#c7d2fe!important}' +
      'body.dark-mode #quickSearchModalV80 .bg-white,body.dark-mode #bridge2aStepModalV80 .bg-white{background-color:var(--ui-surface,#1e1d1b)!important;color:var(--ui-text,#eceae4)!important}' +
      '@media (max-width:640px){#readingToolsMenu{max-width:100%!important;flex-wrap:wrap!important;overflow-x:hidden!important}#tab-reading select,#rFilterBandSelect,#rFilterTypeSelect,#readingPassageSelect{max-width:100%!important;min-width:0!important;width:100%!important}#tab-reading .rounded-2xl{max-width:100%!important;overflow-x:hidden}}' +
      '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}' +
      '#tab-dashboard>#v79TodayStack{display:block!important}' +
      'body.dash-view-today #v79TodayStack>#v80UnifiedBackboneCard,body.dash-view-today #v79TodayStack>#fullRailV79,body.dash-view-today #v79TodayStack>#v80ErrorAnalyticsCard,body.dash-view-today #v79TodayStack>#v80BiweeklyCheckinCard,body.dash-view-today #v79TodayStack>#weeklyReviewV80,body.dash-view-today #v79TodayStack>#inputLogV79{display:none!important}' +
      'body.dash-view-today.foundation-mode-v728 #tab-dashboard>#foundationRailV728,body.dash-view-today.bridge-mode-v75 #tab-dashboard>#bridgeRailV75,body.dash-view-today #tab-dashboard>#foundationRailV728,body.dash-view-today #tab-dashboard>#bridgeRailV75,body.dash-view-today #tab-dashboard>#dashHeroSummaryCard,body.dash-view-today #tab-dashboard>#day1ChecklistBannerV756{display:none!important}' +
      'body.dash-view-roadmap #v79TodayStack>#v80NextActionHero,body.dash-view-roadmap #v79TodayStack>#todayPlanV79,body.dash-view-roadmap #v79TodayStack>#unifiedReviewV79,body.dash-view-roadmap #v79TodayStack>#v80ErrorAnalyticsCard,body.dash-view-roadmap #v79TodayStack>#v80BiweeklyCheckinCard,body.dash-view-roadmap #v79TodayStack>#weeklyReviewV80,body.dash-view-roadmap #v79TodayStack>#inputLogV79{display:none!important}' +
      'body.dash-view-roadmap.foundation-mode-v728 #tab-dashboard>#foundationRailV728,body.dash-view-roadmap.bridge-mode-v75 #tab-dashboard>#bridgeRailV75{display:block!important}' +
      'body.dash-view-stats #v79TodayStack>#v80NextActionHero,body.dash-view-stats #v79TodayStack>#todayPlanV79,body.dash-view-stats #v79TodayStack>#unifiedReviewV79,body.dash-view-stats #v79TodayStack>#v80UnifiedBackboneCard,body.dash-view-stats #v79TodayStack>#fullRailV79,body.dash-view-stats #tab-dashboard>#foundationRailV728,body.dash-view-stats #tab-dashboard>#bridgeRailV75{display:none!important}' +
      'body.v79-plan-on.dash-view-today #dashDaily3StepCard{display:none!important}' +
      'body.v79-full-rail-on #focusStage0HeroCard{display:none!important}' +
      'body.dark-mode #v79TodayStack #v80NextActionHero{background-color:transparent!important;border-color:transparent!important}' +
      'body.dark-mode #v79TodayStack #v80NextActionHero .bg-white{background-color:#ffffff!important;color:#a9583e!important}' +
      'body.cd-exam-fullscreen #floatingFocusExitBtn{display:none!important}' +
      'body.dash-view-roadmap #dashRoadmapMainCard.v80-legacy-collapsed{display:none!important}' +
      '@media (max-width:640px){#floatingTtsAccentBtn{bottom:72px!important;right:10px!important;padding:6px 10px!important;font-size:11px!important;opacity:.92}#toastContainer{top:auto!important;bottom:76px!important;left:10px!important;right:10px!important;max-width:calc(100vw - 20px)!important}#v67OpenAiCfgBtn{max-width:100%!important;white-space:normal!important}#tab-listening .flex:not(#listeningV75DictQuickBar):not(#listeningV75SubTabs):not(#listeningModeTabs):not(#listeningSectionBar):not(.pill-scroll-bar){flex-wrap:wrap!important}button{min-height:34px}}' +
      '.v80-ev-pulse{background-color:#fef08a!important;color:#0f172a!important;border-radius:4px;padding:1px 3px;transition:background-color .4s ease}' +
      'body.dark-mode #v79TodayStack section,body.dark-mode #fbBarV79W,body.dark-mode #fbBarV79S{background-color:#0f172a!important;border-color:#334155!important}' +
      'body.dark-mode #v79TodayStack .text-slate-900,body.dark-mode #v79TodayStack .text-slate-800{color:#e2e8f0!important}' +
      'body.dark-mode #v79TodayStack .bg-white,body.dark-mode #v79TodayStack .bg-slate-50{background-color:#1e293b!important}' +
      'body.dark-mode #cloudFbConfigPanel,body.dark-mode #cdBottomNavV80{background-color:#1e293b!important;border-color:#334155!important;color:#e2e8f0!important}' +
      'body.dark-mode #cloudFbConfigPanel textarea{background-color:#0f172a!important;border-color:#475569!important;color:#f1f5f9!important}' +
      'body.dark-mode #adaptivePlacementModalV80 .bg-white,body.dark-mode #adaptivePlacementModalV80 .bg-slate-50{background-color:#1e293b!important;color:#e2e8f0!important;border-color:#334155!important}' +
      'body.dark-mode #adaptivePlacementModalV80 .bg-indigo-50{background-color:#312e81!important;color:#e0e7ff!important}';
    document.head.appendChild(s);
  }

  // ------------------------------------------------------------------ boot
  function boot() {
    try { planState(); } catch (e) {}
    injectStyle();
    hookSave();
    hookSwitchTab();
    injectAiSettingsGuide();
    injectVocabNote();
    injectHandbookCallout();
    injectListeningSlowBtn();
    injectFeedbackBars();
    normInputLog();
    if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79(); else refreshAll();
    kpiRefresh();
    // nút / sự kiện dùng chung
    document.addEventListener('click', (e) => {
      const b = e.target && e.target.closest && e.target.closest('[data-v79-slow]');
      if (b) { e.preventDefault(); window.openSlowDialogueV79(); }
      const sub = e.target && e.target.closest && e.target.closest('[data-dash-sub]');
      if (sub) scheduleRefresh(80);
    });
    document.addEventListener('change', (e) => {
      const sel = e.target;
      if (sel && sel.id === 'listeningExerciseSelect' && /^l-b1-/.test(String(sel.value))) {
        const sp = document.getElementById('listenSpeedSelect');
        if (sp && sp.value !== '0.85' && Array.from(sp.options || []).some(o => o.value === '0.85')) { sp.value = '0.85'; sp.dispatchEvent(new Event('change', { bubbles: true })); }
      }
    });
    window.addEventListener('ielts:v79-mock-writing-offline', () => setTimeout(fillMockExtras, 30));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) scheduleRefresh(200); });
    let lastDay = todayStr();
    setInterval(() => {
      const d = todayStr();
      if (d !== lastDay) { lastDay = d; scheduleRefresh(10); }
      else if (dirtyWhileHidden && dashVisible()) scheduleRefresh(10);
    }, 30000);
    // tab Hôm nay: luôn vẽ lại khi vào dashboard
    setTimeout(() => { hookSave(); hookSwitchTab(); }, 1500);
  }
  if (window.__IELTS_RUNTIME_READY__) setTimeout(boot, 400);
  else window.addEventListener('ielts:runtime-ready', () => setTimeout(boot, 400), { once: true });
})();
;

/* ==================== v80EnhancementSuite ==================== */
(function () {
  'use strict';
  if (window.__v80EnhancementSuite) return;
  window.__v80EnhancementSuite = true;

  const st = () => (typeof appState !== 'undefined' && appState) || window.appState || {};
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = (m, t) => { try { if (typeof showToast === 'function') showToast(m, t || 'info'); } catch (e) {} };
  const save = (opts) => { try { if (typeof window.saveState === 'function') window.saveState(opts); else if (typeof saveState === 'function') saveState(opts); } catch (e) {} };
  const go = (tab) => { try { if (typeof window.switchTab === 'function') window.switchTab(tab); } catch (e) {} };
  const tier = () => (typeof window.__v79Tier === 'function' ? window.__v79Tier() : (document.body.classList.contains('foundation-mode-v728') ? 'foundation' : (document.body.classList.contains('bridge-mode-v75') ? 'bridge' : 'full')));
  const wordCount = (s) => (String(s || '').match(/[A-Za-z0-9'’-]+/g) || []).length;

  // ==================== B1. Adaptive Weakness Detector ====================
  window.detectWeaknessV80 = function () {
    const s = st();
    const rTags = (s.readingErrorTags && typeof s.readingErrorTags === 'object') ? s.readingErrorTags : {};
    let topTag = '', topTagN = 0;
    Object.keys(rTags).forEach(k => {
      const n = Number(rTags[k]) || 0;
      if (n > topTagN) { topTagN = n; topTag = k; }
    });
    if (topTagN >= 2) {
      const mapDrill = {
        'False vs NG': 'Luyện Drill T/F/NG (Reading → Drills)',
        'Bẫy Paraphrase': 'Luyện Killer Drill Matching Information & Paraphrase',
        'Giới hạn từ': 'Luyện Killer Drill Short Answer & Diagram',
        'Thiếu từ vựng': 'Ôn Từ vựng AWL & Paraphrase',
        'Cấu trúc câu': 'Luyện Ngữ pháp câu phức & Upgrade Lab'
      };
      const isVocab = topTag === 'Thiếu từ vựng';
      const isGram = topTag === 'Cấu trúc câu';
      return {
        source: 'readingErrorTags',
        tag: topTag,
        count: topTagN,
        text: 'Bạn hay sai "' + topTag + '" (' + topTagN + ' lần) — ' + (mapDrill[topTag] || 'nên luyện chuyên đề Reading Drills') + '.',
        cta: isVocab ? 'Mở Từ vựng' : (isGram ? 'Mở Ngữ pháp' : 'Mở Reading Drills'),
        action: () => {
          if (isVocab) { go('vocab'); return; }
          if (isGram) { go('grammar'); return; }
          if (tier() === 'foundation') {
            go('errorlog');
            toast('🎯 Đang ở chế độ Nền tảng (Reading Academic đang khóa) — đã mở Sổ lỗi để ôn dạng: ' + topTag, 'info');
            return;
          }
          go('reading');
          setTimeout(() => {
            const drillsBtn = document.querySelector('[data-rmode="drills"], #readingModeDrillsBtn');
            if (drillsBtn) drillsBtn.click();
          }, 220);
        }
      };
    }
    const errs = (Array.isArray(s.errorLog) ? s.errorLog : []).filter(e => e && !e.resolved);
    if (errs.length >= 2) {
      const bySkill = {};
      errs.forEach(e => {
        const sk = String(e.skill || e.category || 'Khác');
        bySkill[sk] = (bySkill[sk] || 0) + 1;
      });
      const top = Object.entries(bySkill).sort((a, b) => b[1] - a[1])[0];
      if (top && top[1] >= 2) {
        const skLow = top[0].toLowerCase();
        const targetTab = /gram|ngữ pháp/.test(skLow) ? 'grammar' : (/read|đọc/.test(skLow) ? 'reading' : (/list|nghe/.test(skLow) ? 'listening' : (/vocab|từ/.test(skLow) ? 'vocab' : 'errorlog')));
        return {
          source: 'errorLog',
          tag: top[0],
          count: top[1],
          text: 'Sổ lỗi đang có ' + top[1] + ' lỗi chưa xử lý ở nhóm "' + top[0] + '" — ôn lại ngay để tránh lặp lỗi.',
          cta: targetTab === 'errorlog' ? 'Mở Sổ lỗi' : 'Luyện ' + top[0],
          action: () => go(targetTab)
        };
      }
    }
    return null;
  };

  // ==================== B3. Weekly Review Summary Card ====================
  window.renderWeeklyReviewV80 = function () {
    const el = document.getElementById('weeklyReviewV80');
    if (!el) return;
    const s = st();
    const now = Date.now();
    const weekAgo = now - 7 * 86400000;
    const done7d = Object.values((s.completedItems && typeof s.completedItems === 'object') ? s.completedItems : {})
      .filter(v => v && typeof v === 'object' && Number(v.at) >= weekAgo).length;
    const srsVals = Object.values((s.vocabSrs && typeof s.vocabSrs === 'object') ? s.vocabSrs : {}).filter(v => v && typeof v === 'object');
    const srsSolid = srsVals.filter(v => Number(v.interval || 0) >= 7).length;
    const streak = Number((s.streak && s.streak.count) || 0);

    // Input stats last 7 days
    const d0 = new Date(); d0.setDate(d0.getDate() - 6);
    const pad = n => String(n).padStart(2, '0');
    const cutStr = d0.getFullYear() + '-' + pad(d0.getMonth() + 1) + '-' + pad(d0.getDate());
    const inLog = Array.isArray(s.inputLogV79) ? s.inputLogV79 : [];
    const in7d = inLog.filter(e => e && String(e.date || '') >= cutStr).reduce((a, e) => a + (Number(e.minutes) || 0), 0);
    const t = tier();
    const target = t === 'foundation' ? 120 : (t === 'bridge' ? 210 : 300);
    const inPct = Math.min(100, Math.round((in7d / target) * 100));

    // Skill trends (last 3 vs previous 3)
    const pb = s.practiceBands || {};
    const skills = [['R', 'Reading'], ['L', 'Listening'], ['W', 'Writing'], ['S', 'Speaking']];
    const trendHtml = skills.map(([k, lbl]) => {
      const arr = (Array.isArray(pb[k]) ? pb[k] : []).map(Number).filter(x => Number.isFinite(x) && x > 0);
      const cur = arr.slice(-3);
      const prev = arr.slice(-6, -3);
      const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
      const cAvg = avg(cur), pAvg = avg(prev);
      const delta = (cur.length && prev.length) ? Math.round((cAvg - pAvg) * 10) / 10 : null;
      const dBadge = delta == null ? '' : (delta > 0 ? '<span class="text-emerald-700 font-extrabold">↑+' + delta.toFixed(1) + '</span>' : (delta < 0 ? '<span class="text-rose-600 font-extrabold">↓' + delta.toFixed(1) + '</span>' : '<span class="text-slate-500 font-bold">=</span>'));
      return '<div class="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-center">' +
        '<p class="text-[10px] font-bold text-slate-500">' + lbl + '</p>' +
        '<p class="text-xs font-extrabold text-slate-900">' + (cAvg ? cAvg.toFixed(1) : '—') + ' ' + dBadge + '</p></div>';
    }).join('');

    if (done7d === 0 && in7d === 0 && srsVals.length === 0) { el.classList.add('hidden'); el.innerHTML = ''; return; }
    el.classList.remove('hidden');
    const wasOpen = Boolean(el.querySelector('#weeklyReviewDetV80[open]'));
    el.innerHTML =
      '<details id="weeklyReviewDetV80"' + (wasOpen ? ' open' : '') + ' class="rounded-2xl border border-slate-200 bg-white shadow-sm">' +
        '<summary class="cursor-pointer px-4 py-3 flex flex-wrap items-center justify-between gap-2">' +
          '<span class="text-xs sm:text-sm font-extrabold text-slate-900">📊 Tổng kết 7 ngày qua</span>' +
          '<span class="text-[11px] font-bold text-slate-600">' + done7d + ' bài • Input ' + inPct + '% (' + in7d + '’) • SRS vững ' + srsSolid + '/' + srsVals.length + ' • 🔥 ' + streak + ' ngày ▾</span>' +
        '</summary>' +
        '<div class="px-4 pb-4 pt-1 space-y-3 border-t border-slate-100">' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
            '<div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-2.5"><p class="text-[10px] font-bold text-emerald-800">Bài xong 7 ngày</p><p class="text-base font-extrabold text-emerald-900">' + done7d + '</p></div>' +
            '<div class="rounded-xl bg-sky-50/70 border border-sky-200 p-2.5"><p class="text-[10px] font-bold text-sky-800">Input 7 ngày</p><p class="text-base font-extrabold text-sky-900">' + in7d + '/' + target + '’</p></div>' +
            '<div class="rounded-xl bg-indigo-50/70 border border-indigo-200 p-2.5"><p class="text-[10px] font-bold text-indigo-800">SRS nhớ lâu (≥7d)</p><p class="text-base font-extrabold text-indigo-900">' + srsSolid + ' / ' + srsVals.length + '</p></div>' +
            '<div class="rounded-xl bg-amber-50/70 border border-amber-200 p-2.5"><p class="text-[10px] font-bold text-amber-800">Chuỗi ngày học</p><p class="text-base font-extrabold text-amber-900">' + streak + ' ngày</p></div>' +
          '</div>' +
          '<div class="space-y-1"><p class="text-[11px] font-extrabold text-slate-700">Xu hướng Band (TB 3 lần gần nhất so với 3 lần trước đó)</p><div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' + trendHtml + '</div></div>' +
        '</div>' +
      '</details>';
  };

  // ==================== B2. Bridge Phase 2A -> 2B Stepping Stone Modal ====================
  const MINI_ESSAY_PROMPTS = [
    { id: 'me1', title: '1. Làm việc từ xa (Remote Work)', prompt: 'Viết 1 đoạn thân bài (120–150 từ) nêu 1 lợi ích chính của làm việc từ xa và giải thích cụ thể.', peel: ['P (Luận điểm): One major advantage of remote work is that...', 'E (Giải thích): This is because employees no longer spend hours...', 'E (Ví dụ): For instance, a commuter in a large city can save...', 'L (Kết đoạn): Consequently, both productivity and work-life balance improve.'] },
    { id: 'me2', title: '2. Giao thông công cộng (Public Transport)', prompt: 'Viết 1 đoạn thân bài (120–150 từ) giải thích vì sao đầu tư vào tàu điện/xe buýt giúp giảm ô nhiễm đô thị.', peel: ['P: Investing in reliable public transport is an effective way to...', 'E: When buses and trains are affordable and punctual, commuters...', 'E: For example, cities that expanded metro lines saw...', 'L: As a result, urban air quality improves noticeably.'] },
    { id: 'me3', title: '3. Học trực tuyến (Online Learning)', prompt: 'Viết 1 đoạn thân bài (120–150 từ) phân tích 1 hạn chế lớn nhất của việc học hoàn toàn qua mạng.', peel: ['P: Despite its convenience, fully online learning has a clear drawback...', 'E: Without face-to-face interaction, many learners struggle to...', 'E: For instance, students studying at home are easily distracted by...', 'L: Therefore, regular in-person guidance remains essential.'] },
    { id: 'me4', title: '4. Thói quen ăn nhanh (Fast Food & Health)', prompt: 'Viết 1 đoạn thân bài (120–150 từ) giải thích nguyên nhân người trẻ ngày càng ăn nhiều đồ ăn nhanh.', peel: ['P: A primary reason why young people rely on fast food is...', 'E: Due to demanding study and work schedules, they often lack...', 'E: For example, university students frequently choose instant meals...', 'L: Thus, convenience often outweighs nutritional value in daily choices.'] }
  ];
  const SPK_2A_PROMPTS = [
    { id: 'sp1', title: '1. Một nơi yên tĩnh bạn thích đến', bullets: ['Nơi đó ở đâu?', 'Bạn thường đi cùng ai hoặc đi khi nào?', 'Bạn làm gì ở đó?', 'Vì sao nơi này giúp bạn thư giãn?'], starters: ['I would like to talk about...', 'Whenever I feel stressed, I usually...', 'What makes it special is that...'] },
    { id: 'sp2', title: '2. Một kỹ năng hữu ích bạn muốn học', bullets: ['Đó là kỹ năng gì?', 'Bạn biết đến nó như thế nào?', 'Bạn sẽ học bằng cách nào?', 'Nó giúp ích gì cho tương lai của bạn?'], starters: ['A practical skill I really want to pick up is...', 'I first became interested in it when...', 'In the long run, mastering this would allow me to...'] },
    { id: 'sp3', title: '3. Một thiết bị công nghệ bạn dùng hằng ngày', bullets: ['Đó là thiết bị gì?', 'Bạn mua hoặc có nó từ bao giờ?', 'Bạn dùng nó cho việc gì nhiều nhất?', 'Cuộc sống sẽ ra sao nếu thiếu nó?'], starters: ['The piece of technology I rely on most is...', 'Primarily, I use it to...', 'Without it, my daily routine would be much harder because...'] },
    { id: 'sp4', title: '4. Một người bạn học được nhiều điều', bullets: ['Người đó là ai?', 'Bạn quen họ trong hoàn cảnh nào?', 'Họ đã dạy bạn điều gì?', 'Điều đó thay đổi bạn ra sao?'], starters: ['Someone who has taught me a great deal is...', 'The most valuable lesson I learned from them is...', 'Looking back, this advice really shaped how I...'] }
  ];

  let prepTimerV80 = null;
  window.openBridge2aStepModalV80 = function (defaultTab) {
    let m = document.getElementById('bridge2aStepModalV80');
    if (m) m.remove();
    let tab = defaultTab === 'speaking' ? 'speaking' : 'writing';
    let wIdx = 0, sIdx = 0, prepLeft = 30;

    m = document.createElement('div');
    m.id = 'bridge2aStepModalV80';
    m.className = 'fixed inset-0 z-[76] bg-slate-900/60 flex items-center justify-center p-2 sm:p-4';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    document.body.appendChild(m);

    const close = () => {
      if (prepTimerV80) { clearInterval(prepTimerV80); prepTimerV80 = null; }
      m.remove();
      if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79();
    };
    const onEsc = (e) => { if (e.key === 'Escape') { document.removeEventListener('keydown', onEsc); close(); } };
    document.addEventListener('keydown', onEsc);
    m.addEventListener('click', (e) => { if (e.target === m) { document.removeEventListener('keydown', onEsc); close(); } });

    function render() {
      const s = st();
      const wMap = (s.bridge2aMiniEssayV80 && typeof s.bridge2aMiniEssayV80 === 'object') ? s.bridge2aMiniEssayV80 : {};
      const sMap = (s.bridge2aSpkV80 && typeof s.bridge2aSpkV80 === 'object') ? s.bridge2aSpkV80 : {};
      let body = '';
      if (tab === 'writing') {
        const p = MINI_ESSAY_PROMPTS[wIdx];
        const saved = wMap[p.id] || { text: '', done: false };
        const wc = wordCount(saved.text);
        const okWc = wc >= 110 && wc <= 175;
        body =
          '<div class="flex flex-wrap gap-1.5">' + MINI_ESSAY_PROMPTS.map((x, i) => '<button type="button" data-me-i="' + i + '" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold ' + (i === wIdx ? 'bg-indigo-600 text-white' : (wMap[x.id] && wMap[x.id].done ? 'bg-emerald-50 border border-emerald-300 text-emerald-800' : 'bg-slate-100 text-slate-700')) + '">' + esc(x.title) + (wMap[x.id] && wMap[x.id].done ? ' ✓' : '') + '</button>').join('') + '</div>' +
          '<div class="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 space-y-1.5"><p class="text-xs font-extrabold text-indigo-900">' + esc(p.prompt) + '</p>' +
          '<ul class="text-[11px] text-slate-700 space-y-0.5">' + p.peel.map(line => '<li>• ' + esc(line) + '</li>').join('') + '</ul></div>' +
          '<textarea id="meTextV80" rows="6" spellcheck="false" class="w-full rounded-xl border border-slate-300 p-3 text-xs leading-relaxed" placeholder="Viết đoạn thân bài theo khung PEEL (mục tiêu 120–150 từ)...">' + esc(saved.text) + '</textarea>' +
          '<div class="flex flex-wrap items-center justify-between gap-2"><span id="meWcV80" class="text-xs font-extrabold ' + (okWc ? 'text-emerald-700' : 'text-slate-600') + '">Số từ: ' + wc + ' / 120–150 từ</span>' +
          '<button type="button" id="meSaveV80" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">Lưu & Hoàn thành (+10 XP)</button></div>';
      } else {
        const p = SPK_2A_PROMPTS[sIdx];
        const saved = sMap[p.id] || { notes: '', done: false };
        body =
          '<div class="flex flex-wrap gap-1.5">' + SPK_2A_PROMPTS.map((x, i) => '<button type="button" data-sp-i="' + i + '" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold ' + (i === sIdx ? 'bg-sky-600 text-white' : (sMap[x.id] && sMap[x.id].done ? 'bg-emerald-50 border border-emerald-300 text-emerald-800' : 'bg-slate-100 text-slate-700')) + '">' + esc(x.title) + (sMap[x.id] && sMap[x.id].done ? ' ✓' : '') + '</button>').join('') + '</div>' +
          '<div class="rounded-xl border border-sky-200 bg-sky-50/70 p-3 space-y-1.5"><p class="text-xs font-extrabold text-sky-900">Cue Card đệm (nói 60–90 giây theo 4 ý):</p>' +
          '<ul class="list-disc pl-5 text-xs text-slate-800 space-y-0.5">' + p.bullets.map(b => '<li>' + esc(b) + '</li>').join('') + '</ul>' +
          '<p class="text-[11px] text-slate-600 pt-1"><strong>Khung mở câu gợi ý:</strong> ' + p.starters.map(esc).join(' • ') + '</p></div>' +
          '<div class="flex flex-wrap items-center gap-2"><button type="button" id="spPrepBtnV80" class="px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-xs font-extrabold">⏱ Bấm giờ chuẩn bị 30s</button><span id="spPrepLblV80" class="text-xs font-extrabold text-slate-700">Còn ' + prepLeft + 's</span></div>' +
          '<textarea id="spNotesV80" rows="4" class="w-full rounded-xl border border-slate-300 p-2.5 text-xs" placeholder="Ghi nhanh 4–6 từ khóa cho 4 ý trước khi nói to...">' + esc(saved.notes) + '</textarea>' +
          '<div class="flex justify-end"><button type="button" id="spDoneV80" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">✓ Đã nói hoàn chỉnh (+8 XP)</button></div>';
      }

      m.innerHTML =
        '<div class="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">' +
          '<div class="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 bg-indigo-50">' +
            '<h3 class="text-sm sm:text-base font-extrabold text-slate-900">🪜 Bước đệm Cầu nối 2A → 2B (Sản sinh có khung)</h3>' +
            '<button type="button" id="b2aCloseV80" class="px-2 py-1 rounded-lg text-slate-500 hover:bg-slate-100 font-bold" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<div class="px-4 pt-3 flex gap-2 border-b border-slate-100 pb-2">' +
            '<button type="button" data-b2a-tab="writing" class="px-3 py-1.5 rounded-lg text-xs font-extrabold ' + (tab === 'writing' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700') + '">✍️ Mini-Essay 1 đoạn (120–150 từ)</button>' +
            '<button type="button" data-b2a-tab="speaking" class="px-3 py-1.5 rounded-lg text-xs font-extrabold ' + (tab === 'speaking' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700') + '">🗣️ Speaking Part 2 khung 4 ý</button>' +
          '</div>' +
          '<div class="p-4 space-y-3 overflow-y-auto">' + body + '</div>' +
        '</div>';

      m.querySelector('#b2aCloseV80').addEventListener('click', () => { document.removeEventListener('keydown', onEsc); close(); });
      m.querySelectorAll('[data-b2a-tab]').forEach(b => b.addEventListener('click', () => { if (prepTimerV80) { clearInterval(prepTimerV80); prepTimerV80 = null; } tab = b.dataset.b2aTab; render(); }));
      m.querySelectorAll('[data-me-i]').forEach(b => b.addEventListener('click', () => { wIdx = Number(b.dataset.meI); render(); }));
      m.querySelectorAll('[data-sp-i]').forEach(b => b.addEventListener('click', () => { if (prepTimerV80) { clearInterval(prepTimerV80); prepTimerV80 = null; } prepLeft = 30; sIdx = Number(b.dataset.spI); render(); }));

      const ta = m.querySelector('#meTextV80');
      if (ta) {
        ta.addEventListener('input', () => {
          const wc = wordCount(ta.value);
          const lbl = m.querySelector('#meWcV80');
          if (lbl) { lbl.textContent = 'Số từ: ' + wc + ' / 120–150 từ'; lbl.className = 'text-xs font-extrabold ' + (wc >= 110 && wc <= 175 ? 'text-emerald-700' : 'text-slate-600'); }
        });
        m.querySelector('#meSaveV80').addEventListener('click', () => {
          const txt = ta.value.trim();
          const wc = wordCount(txt);
          if (wc < 90) { toast('Hãy viết ít nhất 90 từ (mục tiêu 120–150 từ) theo khung PEEL nhé.', 'warn'); return; }
          const ss = st();
          if (!ss.bridge2aMiniEssayV80 || typeof ss.bridge2aMiniEssayV80 !== 'object') ss.bridge2aMiniEssayV80 = {};
          const p = MINI_ESSAY_PROMPTS[wIdx];
          ss.bridge2aMiniEssayV80[p.id] = { text: txt, wc, done: true, at: Date.now() };
          if (typeof awardUniqueCompletion === 'function') awardUniqueCompletion('b2a-me:' + p.id, 10, 'Bước đệm Mini-Essay ' + p.id, true);
          else { save(); toast('✓ Đã lưu Mini-Essay (' + wc + ' từ)!', 'success'); }
          render();
        });
      }

      const spBtn = m.querySelector('#spPrepBtnV80');
      if (spBtn) {
        spBtn.addEventListener('click', () => {
          if (prepTimerV80) { clearInterval(prepTimerV80); prepTimerV80 = null; }
          prepLeft = 30;
          const lbl = m.querySelector('#spPrepLblV80');
          if (lbl) lbl.textContent = 'Còn 30s';
          prepTimerV80 = setInterval(() => {
            prepLeft--;
            if (lbl) lbl.textContent = prepLeft > 0 ? 'Còn ' + prepLeft + 's' : '🔔 Hết giờ chuẩn bị — bắt đầu nói!';
            if (prepLeft <= 0) { clearInterval(prepTimerV80); prepTimerV80 = null; }
          }, 1000);
        });
        m.querySelector('#spDoneV80').addEventListener('click', () => {
          const ss = st();
          if (!ss.bridge2aSpkV80 || typeof ss.bridge2aSpkV80 !== 'object') ss.bridge2aSpkV80 = {};
          const p = SPK_2A_PROMPTS[sIdx];
          ss.bridge2aSpkV80[p.id] = { notes: (m.querySelector('#spNotesV80') || {}).value || '', done: true, at: Date.now() };
          if (typeof awardUniqueCompletion === 'function') awardUniqueCompletion('b2a-spk:' + p.id, 8, 'Bước đệm Speaking 2A ' + p.id, true);
          else { save(); toast('✓ Đã ghi nhận bài nói Bước đệm 2A!', 'success'); }
          render();
        });
      }
    }
    render();
    return m;
  };

  // ==================== A2. Global Quick Search (Ctrl+K / Cmd+K) ====================
  function buildSearchIndexV80() {
    const t = tier();
    const lockedInFnd = new Set(['reading', 'writing', 'speaking', 'mocktest']);
    const items = [
      { kind: 'Phòng học', title: '🎯 Tổng quan & Kế hoạch hôm nay', kw: 'dashboard today plan ke hoach hom nay', run: () => go('dashboard') },
      { kind: 'Phòng học', title: '📚 Từ vựng & SRS (Core 800 / Bridge / Collocations)', kw: 'vocab tu vung srs core 800 awl', run: () => go('vocab') },
      { kind: 'Phòng học', title: '🧩 Ngữ pháp (39 chuyên đề • Upgrade Lab • Proofreading)', kw: 'grammar ngu phap upgrade proofreading', run: () => go('grammar') },
      { kind: 'Phòng học', title: '📖 Reading Academic & Killer Drills', kw: 'reading doc hieu drills tfng', locked: t === 'foundation', run: () => go('reading') },
      { kind: 'Phòng học', title: '🎧 Listening & Full Test 40 câu', kw: 'listening nghe full test audio', run: () => go('listening') },
      { kind: 'Phòng học', title: '🐢 10 Hội thoại chậm A2 → B1', kw: 'slow dialogue hoi thoai cham a2 b1', run: () => { if (typeof window.openSlowDialogueV79 === 'function') window.openSlowDialogueV79(); } },
      { kind: 'Phòng học', title: '✍️ Writing Task 1 & Task 2 + Band Lab', kw: 'writing viet luan task 1 task 2 band lab', locked: t === 'foundation', run: () => go('writing') },
      { kind: 'Phòng học', title: '🗣️ Speaking 3-Part & Shadowing', kw: 'speaking noi part 1 2 3 shadowing', locked: t === 'foundation', run: () => go('speaking') },
      { kind: 'Phòng học', title: '🧪 Phòng Thi thử 4 kỹ năng (12 đề Mock + TRF)', kw: 'mock test thi thu trf 4 ky nang', locked: t === 'foundation', run: () => go('mocktest') },
      { kind: 'Phòng học', title: '📕 Sổ lỗi sai (Error Log SM-2)', kw: 'error log so loi srs', run: () => go('errorlog') },
      { kind: 'Phòng học', title: '🧭 Cẩm nang & Bản đồ 0 → 8.0+', kw: 'handbook cam nang lo trinh ban do', run: () => go('handbook') },
      { kind: 'Bước đệm', title: '🪜 Bước đệm Cầu nối 2A → 2B (Mini-Essay & Speaking 4 ý)', kw: 'buoc dem mini essay bridge 2a 2b', run: () => window.openBridge2aStepModalV80() },
      { kind: 'Nền tảng', title: '🌱 Graded Readers A1–A2 (50 bài đọc ngắn)', kw: 'graded readers doc ngan a1 a2 nen tang', run: () => { if (window.PreIeltsBridgeV70 && window.PreIeltsBridgeV70.open) window.PreIeltsBridgeV70.open('readers'); } },
      { kind: 'Nền tảng', title: '📝 Paragraph Lab (12 bài viết đoạn A1–A2)', kw: 'paragraph lab viet doan a1 a2', run: () => { if (window.PreIeltsBridgeV70 && window.PreIeltsBridgeV70.open) window.PreIeltsBridgeV70.open('paragraph'); } },
      { kind: 'Nền tảng', title: '🎙️ 15 Bài Nói Sinh tồn A0–A2', kw: 'speaking a0 a2 noi sinh ton', run: () => { if (typeof window.openSpeakingA0StudioV74 === 'function') window.openSpeakingA0StudioV74(); } },
      { kind: 'Tiện ích', title: '🔁 Bắt đầu Hàng ôn tập thống nhất', kw: 'on tap review srs', run: () => { if (typeof window.startUnifiedReviewV79 === 'function') window.startUnifiedReviewV79(); } },
      { kind: 'Tiện ích', title: '🔑 Hướng dẫn lấy API key Gemini miễn phí', kw: 'api key gemini ai settings', run: () => { if (typeof window.openGeminiKeyGuideV79 === 'function') window.openGeminiKeyGuideV79(); } }
    ];

    // Add loaded Grammar modules
    if (typeof GRAMMAR_MODULES !== 'undefined' && Array.isArray(GRAMMAR_MODULES)) {
      GRAMMAR_MODULES.forEach(g => {
        if (!g || !g.id) return;
        items.push({ kind: 'Ngữ pháp', title: g.id.toUpperCase() + ' — ' + (g.title || ''), kw: g.id + ' ' + (g.title || '') + ' ' + (g.stage || ''), run: () => { go('grammar'); setTimeout(() => { const sb = document.getElementById('gramModeStudyBtn'); if (sb) sb.click(); const allBtn = document.querySelector('#grammarLevelFilters button[data-gstage="all"]'); if (allBtn) allBtn.click(); setTimeout(() => { const sel = document.getElementById('grammarModuleSelect'); if (sel) { sel.value = g.id; sel.dispatchEvent(new Event('change')); } }, 120); }, 200); } });
      });
    }
    // Add loaded Reading passages
    if (typeof READING_PASSAGES !== 'undefined' && Array.isArray(READING_PASSAGES) && !lockedInFnd.has(t === 'foundation' ? 'reading' : '')) {
      READING_PASSAGES.slice(0, 80).forEach(r => {
        if (!r || !r.id) return;
        items.push({ kind: 'Reading', title: r.id.toUpperCase() + ' — ' + (r.title || ''), kw: r.id + ' ' + (r.title || '') + ' ' + (r.category || ''), run: () => { go('reading'); setTimeout(() => { const lf = document.getElementById('rFilterBandSelect'); if (lf && lf.value !== 'all') { lf.value = 'all'; lf.dispatchEvent(new Event('change')); } const tf = document.getElementById('rFilterTypeSelect'); if (tf && tf.value !== 'all') { tf.value = 'all'; tf.dispatchEvent(new Event('change')); } setTimeout(() => { const sel = document.getElementById('readingPassageSelect'); if (sel) { sel.value = r.id; sel.dispatchEvent(new Event('change')); } }, 120); }, 250); } });
      });
    }
    // Add loaded Writing prompts
    if (t !== 'foundation') {
      (typeof WRITING_TASK1_PROMPTS !== 'undefined' && Array.isArray(WRITING_TASK1_PROMPTS) ? WRITING_TASK1_PROMPTS : []).forEach(w => {
        items.push({ kind: 'Writing T1', title: w.id + ' — ' + String(w.title || w.prompt || '').slice(0, 70), kw: w.id + ' task 1 ' + (w.prompt || ''), run: () => { go('writing'); setTimeout(() => { const b1 = document.getElementById('writingTask1ModeBtn'); if (b1) b1.click(); setTimeout(() => { const sel = document.getElementById('writingPromptSelect'); if (sel) { sel.value = w.id; sel.dispatchEvent(new Event('change')); } }, 150); }, 200); } });
      });
      (typeof WRITING_TASK2_PROMPTS !== 'undefined' && Array.isArray(WRITING_TASK2_PROMPTS) ? WRITING_TASK2_PROMPTS : []).forEach(w => {
        items.push({ kind: 'Writing T2', title: w.id + ' — ' + String(w.title || w.prompt || '').slice(0, 70), kw: w.id + ' task 2 ' + (w.prompt || ''), run: () => { go('writing'); setTimeout(() => { const b2 = document.getElementById('writingTask2ModeBtn'); if (b2) b2.click(); setTimeout(() => { const sel = document.getElementById('writingPromptSelect'); if (sel) { sel.value = w.id; sel.dispatchEvent(new Event('change')); } }, 150); }, 200); } });
      });
    }
    return items.filter(x => !x.locked);
  }

  const loadedQsChunksV80 = new Set();
  function ensureQuickSearchChunksV80(onReady) {
    if (!window.IeltsLazyLoader || typeof window.IeltsLazyLoader.loadSkillChunk !== 'function') return;
    const needed = (tier() === 'foundation' ? ['grammar'] : ['grammar', 'reading', 'writing'])
      .filter(c => !loadedQsChunksV80.has(c));
    if (!needed.length) return;
    needed.forEach(c => loadedQsChunksV80.add(c));
    Promise.all(needed.map(c => window.IeltsLazyLoader.loadSkillChunk(c).catch(() => { loadedQsChunksV80.delete(c); }))).then(() => {
      if (typeof onReady === 'function') onReady();
    });
  }

  window.openQuickSearchV80 = function () {
    let m = document.getElementById('quickSearchModalV80');
    if (m) {
      m.classList.remove('hidden');
      const inp = m.querySelector('#qsInputV80');
      if (inp) { inp.value = ''; inp.focus(); inp.dispatchEvent(new Event('input')); }
      ensureQuickSearchChunksV80(() => { if (inp) inp.dispatchEvent(new Event('input')); });
      return m;
    }
    m = document.createElement('div');
    m.id = 'quickSearchModalV80';
    m.className = 'fixed inset-0 z-[80] bg-slate-900/60 flex items-start justify-center pt-12 sm:pt-20 p-3';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML =
      '<div class="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden">' +
        '<div class="flex items-center gap-2 px-3.5 py-2.5 border-b border-slate-200">' +
          '<span class="text-slate-400 text-sm">🔎</span>' +
          '<input id="qsInputV80" type="text" autocomplete="off" placeholder="Tìm nhanh phòng học, chuyên đề ngữ pháp (g24), đề Reading/Writing…" class="flex-1 text-xs sm:text-sm bg-transparent outline-none text-slate-900">' +
          '<kbd class="hidden sm:inline px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-500">ESC</kbd>' +
          '<button type="button" id="qsCloseV80" class="px-2 py-0.5 rounded text-slate-500 hover:bg-slate-100 font-bold" aria-label="Đóng">✕</button>' +
        '</div>' +
        '<ul id="qsListV80" class="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 p-1.5"></ul>' +
      '</div>';
    document.body.appendChild(m);

    const inp = m.querySelector('#qsInputV80');
    const ul = m.querySelector('#qsListV80');
    let curList = [], selIdx = 0;
    const hide = () => m.classList.add('hidden');
    m.querySelector('#qsCloseV80').addEventListener('click', hide);
    m.addEventListener('click', (e) => { if (e.target === m) hide(); });

    function renderList() {
      const q = inp.value.trim().toLowerCase();
      const all = buildSearchIndexV80();
      curList = (q ? all.filter(x => (x.title + ' ' + x.kw + ' ' + x.kind).toLowerCase().includes(q)) : all).slice(0, 18);
      if (selIdx >= curList.length) selIdx = 0;
      if (!curList.length) {
        ul.innerHTML = '<li class="p-4 text-center text-xs text-slate-500">Không tìm thấy mục phù hợp. Thử từ khóa khác (vd: g24, reading, w7, hội thoại…).</li>';
        return;
      }
      ul.innerHTML = curList.map((it, i) =>
        '<li><button type="button" data-qs-i="' + i + '" class="w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs ' + (i === selIdx ? 'bg-indigo-50 text-indigo-900 font-extrabold' : 'hover:bg-slate-50 text-slate-800 font-semibold') + '">' +
        '<span class="truncate">' + esc(it.title) + '</span>' +
        '<span class="shrink-0 px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-500">' + esc(it.kind) + '</span></button></li>').join('');
      ul.querySelectorAll('[data-qs-i]').forEach(b => b.addEventListener('click', () => {
        const it = curList[Number(b.dataset.qsI)];
        hide();
        if (it && it.run) it.run();
      }));
    }
    inp.addEventListener('input', () => { selIdx = 0; renderList(); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); hide(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); selIdx = (selIdx + 1) % Math.max(1, curList.length); renderList(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); selIdx = (selIdx - 1 + Math.max(1, curList.length)) % Math.max(1, curList.length); renderList(); }
      else if (e.key === 'Enter' && curList[selIdx]) { e.preventDefault(); const it = curList[selIdx]; hide(); it.run(); }
    });
    renderList();
    ensureQuickSearchChunksV80(renderList);
    inp.focus();
    return m;
  };

  function mountQuickSearchBtn() {
    if (document.getElementById('openQuickSearchBtnV80')) return;
    const dictBtn = document.getElementById('openDictBtn');
    if (!dictBtn || !dictBtn.parentNode) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.id = 'openQuickSearchBtnV80';
    b.title = 'Tìm nhanh toàn ứng dụng (Ctrl+K / ⌘K)';
    b.className = 'hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-bold text-slate-600 transition-colors whitespace-nowrap shrink-0';
    b.innerHTML = '<span class="leading-none">🔎</span><kbd class="text-[10px] text-slate-500 leading-none font-sans">⌘K</kbd>';
    dictBtn.parentNode.insertBefore(b, dictBtn);
    b.addEventListener('click', window.openQuickSearchV80);
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k') {
      e.preventDefault();
      window.openQuickSearchV80();
    }
  });


  // ==================== BC-#13. Authentic SVG Maps for Listening Map / Plan Labelling ====================
  const LISTENING_MAP_SVGS_V80 = {
    'l-full-s2': {
      title: '🗺️ Bản đồ Harbour Island Marine Reserve & Visitor Plaza (Q6–Q10)',
      svg: '<svg viewBox="0 0 520 260" class="w-full max-w-xl mx-auto rounded-xl border border-slate-200 bg-sky-50/40" role="img" aria-label="Bản đồ Harbour Island Marine Reserve">' +
        '<rect x="0" y="0" width="520" height="260" fill="#f0f9ff"/><path d="M0 0 L520 0 L520 18 Q360 28 260 16 T0 22 Z" fill="#bae6fd"/>' +
        '<rect x="200" y="130" width="120" height="50" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/><text x="260" y="159" text-anchor="middle" font-size="10" font-weight="800" fill="#1e293b">VISITOR PLAZA</text>' +
        '<rect x="205" y="212" width="110" height="32" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/><text x="260" y="232" text-anchor="middle" font-size="9" font-weight="800" fill="#1e293b">ENTRANCE (SOUTH)</text>' +
        '<rect x="28" y="28" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="83" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">A</text><text x="83" y="68" text-anchor="middle" font-size="8.5" fill="#78350f">NW Headland</text>' +
        '<rect x="205" y="28" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="260" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">B</text><text x="260" y="68" text-anchor="middle" font-size="8.5" fill="#78350f">North Shore</text>' +
        '<rect x="382" y="28" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="437" y="52" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">C</text><text x="437" y="68" text-anchor="middle" font-size="8.5" fill="#78350f">NE Cove</text>' +
        '<rect x="28" y="130" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="83" y="154" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">D</text><text x="83" y="170" text-anchor="middle" font-size="8.5" fill="#78350f">West Path</text>' +
        '<rect x="382" y="130" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="437" y="154" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">E</text><text x="437" y="170" text-anchor="middle" font-size="8.5" fill="#78350f">East Side</text>' +
        '<g transform="translate(468,224)" font-size="9.5" font-weight="800" fill="#334155"><text x="0" y="-11" text-anchor="middle">N</text><line x1="0" y1="-7" x2="0" y2="11" stroke="#334155" stroke-width="1.5"/><line x1="-9" y1="2" x2="9" y2="2" stroke="#334155" stroke-width="1.5"/><text x="15" y="5">E</text><text x="-16" y="5">W</text><text x="0" y="21" text-anchor="middle">S</text></g></svg>'
    },
    'l-full2-s2': {
      title: '🗺️ Sơ đồ Botanical Conservatory & Heritage Gardens (Q6–Q10)',
      svg: '<svg viewBox="0 0 520 260" class="w-full max-w-xl mx-auto rounded-xl border border-slate-200 bg-emerald-50/40" role="img" aria-label="Sơ đồ Botanical Conservatory">' +
        '<rect x="0" y="0" width="520" height="260" fill="#f0fdf4"/><line x1="260" y1="80" x2="260" y2="240" stroke="#86efac" stroke-width="5" stroke-dasharray="6 4"/><line x1="145" y1="154" x2="375" y2="154" stroke="#86efac" stroke-width="5" stroke-dasharray="6 4"/>' +
        '<ellipse cx="260" cy="154" rx="58" ry="28" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/><text x="260" y="158" text-anchor="middle" font-size="9" font-weight="800" fill="#0369a1">ORNAMENTAL POND</text>' +
        '<rect x="205" y="214" width="110" height="30" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.2"/><text x="260" y="233" text-anchor="middle" font-size="9" font-weight="800" fill="#14532d">MAIN GATE (SOUTH)</text>' +
        '<rect x="28" y="26" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="83" y="50" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">A</text><text x="83" y="66" text-anchor="middle" font-size="8.5" fill="#78350f">NW Corner</text>' +
        '<rect x="205" y="26" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="260" y="50" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">B</text><text x="260" y="66" text-anchor="middle" font-size="8.5" fill="#78350f">North Edge</text>' +
        '<rect x="382" y="26" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="437" y="50" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">C</text><text x="437" y="66" text-anchor="middle" font-size="8.5" fill="#78350f">NE Corner</text>' +
        '<rect x="28" y="130" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="83" y="154" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">D</text><text x="83" y="170" text-anchor="middle" font-size="8.5" fill="#78350f">West Flank</text>' +
        '<rect x="382" y="130" width="110" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="437" y="154" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">E</text><text x="437" y="170" text-anchor="middle" font-size="8.5" fill="#78350f">East Flank</text>' +
        '<g transform="translate(468,224)" font-size="9.5" font-weight="800" fill="#14532d"><text x="0" y="-11" text-anchor="middle">N</text><line x1="0" y1="-7" x2="0" y2="11" stroke="#14532d" stroke-width="1.5"/><line x1="-9" y1="2" x2="9" y2="2" stroke="#14532d" stroke-width="1.5"/><text x="15" y="5">E</text><text x="-16" y="5">W</text><text x="0" y="21" text-anchor="middle">S</text></g></svg>'
    },
    'l-full5-s2': {
      title: '🗺️ Sơ đồ Harbourfront Marine Science Centre (Q6–Q10)',
      svg: '<svg viewBox="0 0 520 260" class="w-full max-w-xl mx-auto rounded-xl border border-slate-200 bg-sky-50/40" role="img" aria-label="Sơ đồ Harbourfront Marine Science Centre">' +
        '<rect x="0" y="0" width="520" height="260" fill="#f8fafc"/><rect x="0" y="216" width="520" height="44" fill="#bae6fd"/><text x="260" y="242" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">HARBOURFRONT PROMENADE &amp; FERRY JETTY (SOUTH)</text>' +
        '<rect x="30" y="26" width="120" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="90" y="50" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">B</text><text x="90" y="66" text-anchor="middle" font-size="9" fill="#78350f">NW Corner</text>' +
        '<circle cx="260" cy="112" r="38" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="260" y="112" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">C</text><text x="260" y="128" text-anchor="middle" font-size="9" fill="#78350f">Central Pavilion</text>' +
        '<rect x="370" y="60" width="120" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="430" y="86" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">E</text><text x="430" y="102" text-anchor="middle" font-size="9" fill="#78350f">East Wing</text>' +
        '<rect x="30" y="148" width="120" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="90" y="172" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">A</text><text x="90" y="188" text-anchor="middle" font-size="9" fill="#78350f">SW Corner</text>' +
        '<rect x="370" y="148" width="120" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="430" y="172" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">D</text><text x="430" y="188" text-anchor="middle" font-size="9" fill="#78350f">SE Corner</text>' +
        '<g transform="translate(260,30)" font-size="10" font-weight="800" fill="#334155"><text x="0" y="-12" text-anchor="middle">N</text><line x1="0" y1="-8" x2="0" y2="12" stroke="#334155" stroke-width="1.5"/><line x1="-10" y1="2" x2="10" y2="2" stroke="#334155" stroke-width="1.5"/><text x="16" y="5">E</text><text x="-18" y="5">W</text></g></svg>'
    }
  };

  function injectListeningMapSvgV80(sheetId, secId) {
    const sheet = document.getElementById(sheetId);
    if (!sheet || !secId || !LISTENING_MAP_SVGS_V80[secId]) return;
    if (sheet.querySelector('[data-v80-map="' + secId + '"]')) return;
    const cfg = LISTENING_MAP_SVGS_V80[secId];
    const box = document.createElement('div');
    box.setAttribute('data-v80-map', secId);
    box.className = 'rounded-xl border border-amber-200 bg-white p-3 space-y-2 mb-3';
    box.innerHTML = '<p class="text-xs font-extrabold text-slate-800">' + esc(cfg.title) + '</p>' + cfg.svg;
    sheet.prepend(box);
  }
  window.__injectListeningMapSvgV80 = injectListeningMapSvgV80;

  function hookListeningMapRenderersV80() {
    if (typeof window.renderFlSection === 'function' && !window.renderFlSection.__v80Map) {
      const origFl = window.renderFlSection;
      const wFl = function () {
        const r = origFl.apply(this, arguments);
        try {
          const test = (typeof FULL_LISTENING_TESTS !== 'undefined' && typeof activeFlTestId !== 'undefined') ? FULL_LISTENING_TESTS.find(t => t.id === activeFlTestId) : null;
          const secId = test && Array.isArray(test.sectionIds) ? test.sectionIds[typeof flSecIdx !== 'undefined' ? flSecIdx : 0] : null;
          injectListeningMapSvgV80('flSectionSheet', secId);
        } catch (e) {}
        return r;
      };
      wFl.__v80Map = true;
      window.renderFlSection = wFl;
    }
    if (typeof window.renderMockListening === 'function' && !window.renderMockListening.__v80Map) {
      const origMk = window.renderMockListening;
      const wMk = function () {
        const r = origMk.apply(this, arguments);
        try {
          const mcfg = (typeof MOCK_TESTS !== 'undefined' && typeof activeMockId !== 'undefined') ? MOCK_TESTS[activeMockId] : null;
          const secId = mcfg && Array.isArray(mcfg.listeningIds) ? mcfg.listeningIds[typeof mockListSecIdx !== 'undefined' ? mockListSecIdx : 0] : null;
          injectListeningMapSvgV80('mockListeningSheet', secId);
        } catch (e) {}
        return r;
      };
      wMk.__v80Map = true;
      window.renderMockListening = wMk;
    }
  }

  // ==================== Accessibility: Focus Trap for Modals ====================
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const activeModal = ['quickSearchModalV80', 'slowDlgModalV79', 'bridge2aStepModalV80', 'miniTestModalV75', 'diagnosticModal', 'aiSettingsModal', 'dictModal', 'cloudSyncModal', 'adminModal', 'accessGateModal']
      .map(id => document.getElementById(id))
      .find(el => el && !el.classList.contains('hidden'));
    if (!activeModal) return;
    const focusables = Array.from(activeModal.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])'))
      .filter(el => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  function bootV80() {
    mountQuickSearchBtn();
    hookListeningMapRenderersV80();
    try { window.renderWeeklyReviewV80(); } catch (e) {}
  }
  function bootMapsImmediateV80() {
    hookListeningMapRenderersV80();
    try {
      if (typeof FULL_LISTENING_TESTS !== 'undefined' && typeof activeFlTestId !== 'undefined') {
        const t = FULL_LISTENING_TESTS.find(x => x.id === activeFlTestId);
        const sid = t && Array.isArray(t.sectionIds) ? t.sectionIds[typeof flSecIdx !== 'undefined' ? flSecIdx : 0] : null;
        injectListeningMapSvgV80('flSectionSheet', sid);
      }
      if (typeof MOCK_TESTS !== 'undefined' && typeof activeMockId !== 'undefined' && MOCK_TESTS[activeMockId]) {
        const sid = MOCK_TESTS[activeMockId].listeningIds && MOCK_TESTS[activeMockId].listeningIds[typeof mockListSecIdx !== 'undefined' ? mockListSecIdx : 0];
        injectListeningMapSvgV80('mockListeningSheet', sid);
      }
    } catch (e) {}
  }
  if (window.__IELTS_RUNTIME_READY__) { bootMapsImmediateV80(); bootV80(); }
  window.addEventListener('ielts:runtime-ready', () => { bootMapsImmediateV80(); bootV80(); }, { once: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(bootV80, 250), { once: true });
  else setTimeout(bootV80, 250);
})();
;

/* ==================== v80UiRoadmapUpgradeSuite ==================== */
(function () {
  'use strict';
  if (window.__v80UiRoadmapUpgradeSuite) return;
  window.__v80UiRoadmapUpgradeSuite = true;

  const st = () => (typeof appState !== 'undefined' && appState ? appState : {});
  const save = () => { try { if (typeof saveState === 'function') saveState(); } catch (e) {} };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const toast = (m, t) => { try { if (typeof showToast === 'function') showToast(m, t || 'info'); } catch (e) {} };
  const localYmd = (d) => {
    const dt = d || new Date();
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  };
  const shuffleArr = (arr) => {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  };

  // ==================== LT-2: Exam Date Countdown (unified hours + past-date guard) + Collapse Legacy 4-Week Roadmap ====================
  window.enhanceUnifiedBackboneV80 = function (force) {
    const el = document.getElementById('v80UnifiedBackboneCard');
    if (!el) return;
    const existingWrap = el.querySelector('#v80ExamDateWrap');
    if (existingWrap) {
      if (!force) return;
      existingWrap.remove();
    }
    const s = st();
    const prefs = (s.roadmapPrefs && typeof s.roadmapPrefs === 'object') ? s.roadmapPrefs : (s.roadmapPrefs = {});
    const examDate = prefs.examDate || '';
    const M = Number(prefs.mins) || 45;
    const t = (typeof window.__v79Tier === 'function') ? window.__v79Tier() : 'bridge';
    const curBand = Number(prefs.cur) || (t === 'foundation' ? 3.5 : t === 'bridge' ? 5.0 : 6.5);
    const tgtBand = Number(prefs.target || s.targetBand || (t === 'foundation' ? 5.0 : t === 'bridge' ? 6.5 : 7.5));
    const hModel = (typeof window.computeRoadmapHoursEstimateV82 === 'function')
      ? window.computeRoadmapHoursEstimateV82({ tier: t, curBand, tgtBand, mins: M })
      : { appHours: Math.max(40, Math.min(200, Math.round(Math.max(0.5, tgtBand - curBand) * 35))), totalStudyHours: 120 };
    const remHours = hModel.appHours;
    const bandRangeStr = 'Band ' + curBand.toFixed(1) + ' → ' + tgtBand.toFixed(1);
    let statusHtml = '<span class="text-[11px] text-slate-500">Chọn ngày thi để tính ngược số buổi/tuần (~' + remHours + 'h app • ~' + hModel.totalStudyHours + 'h tổng cho ' + bandRangeStr + ').</span>';
    if (examDate) {
      const todayMid = new Date();
      todayMid.setHours(0, 0, 0, 0);
      const examMid = new Date(examDate + 'T00:00:00');
      const rawDays = Math.ceil((examMid.getTime() - todayMid.getTime()) / 86400000);
      if (!Number.isFinite(rawDays) || rawDays <= 0) {
        statusHtml = '<span class="text-[11px] font-bold text-rose-700">⚠️ Ngày thi đã qua hoặc là hôm nay — hãy chọn ngày thi mục tiêu mới.</span>';
      } else {
        const weeks = Math.max(1, Math.ceil(rawDays / 7));
        const studyDays = Math.max(1, Math.round(rawDays * 6 / 7));
        const reqMins = Math.ceil((remHours * 60) / studyDays);
        const ok = M >= reqMins;
        statusHtml = ok
          ? '<span class="text-[11px] font-bold text-emerald-700">✓ Còn ' + rawDays + ' ngày (~' + weeks + ' tuần) • Quỹ ' + M + ' phút/ngày đủ kịp mục tiêu (~' + remHours + 'h app)!</span>'
          : '<span class="text-[11px] font-bold text-amber-700">⚠️ Còn ' + rawDays + ' ngày (~' + weeks + ' tuần) • Cần khoảng ' + reqMins + ' phút/ngày cho ~' + remHours + 'h app (hiện ' + M + '\').</span>';
      }
    }
    const wrap = document.createElement('div');
    wrap.id = 'v80ExamDateWrap';
    wrap.className = 'pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2';
    const sTiers = (typeof window.getSkillTiersV87 === 'function') ? window.getSkillTiersV87() : { R: t, L: t, W: t, S: t };
    const phaseBadgeCls = hModel.examPhase === 'sprint'
      ? 'bg-rose-100 text-rose-800 border-rose-200'
      : hModel.examPhase === 'accelerate'
        ? 'bg-amber-100 text-amber-900 border-amber-200'
        : 'bg-emerald-50 text-emerald-800 border-emerald-200';
    const tierOptHtml = (val) =>
      '<option value="foundation"' + (val === 'foundation' ? ' selected' : '') + '>Nền tảng</option>' +
      '<option value="bridge"' + (val === 'bridge' ? ' selected' : '') + '>Cầu nối</option>' +
      '<option value="full"' + (val === 'full' ? ' selected' : '') + '>Toàn phần</option>';
    wrap.innerHTML =
      '<div class="w-full space-y-2.5">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<label for="v80ExamDateInput" class="text-xs font-extrabold text-slate-700">🗓️ Ngày thi mục tiêu:</label>' +
            '<input type="date" id="v80ExamDateInput" min="' + esc(localYmd()) + '" value="' + esc(examDate) + '" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800" />' +
            '<button type="button" id="v80AdaptivePlaceBtn" class="px-2.5 py-1 rounded-lg border border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-extrabold">⚡ Test phân nhánh (8\')</button>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<span class="px-2 py-0.5 rounded-full border text-[10.5px] font-extrabold ' + phaseBadgeCls + '">' + esc(hModel.examPhaseLabel || '') + '</span>' +
            statusHtml +
          '</div>' +
        '</div>' +
        '<div id="v87SpikyProfileRow" class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-[11px]">' +
          '<span class="font-extrabold text-slate-600">🎯 Hồ sơ lệch kỹ năng (Spiky-Profile):</span>' +
          [['R','📖 Reading'], ['L','🎧 Listening'], ['W','✍️ Writing'], ['S','🗣️ Speaking']].map(([k, lbl]) =>
            '<label class="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5 font-bold text-slate-700">' +
              '<span>' + lbl + '</span>' +
              '<select data-v87-skill-tier="' + k + '" class="bg-transparent text-indigo-700 font-extrabold focus:outline-none">' + tierOptHtml(sTiers[k]) + '</select>' +
            '</label>'
          ).join('') +
        '</div>' +
      '</div>';
    el.appendChild(wrap);

    const legacyCard = document.getElementById('dashRoadmapMainCard');
    if (legacyCard) { legacyCard.classList.add('v80-legacy-collapsed', 'hidden'); legacyCard.setAttribute('aria-hidden', 'true'); }

    wrap.querySelector('#v80ExamDateInput').addEventListener('change', (ev) => {
      const ss = st();
      if (!ss.roadmapPrefs || typeof ss.roadmapPrefs !== 'object') ss.roadmapPrefs = {};
      ss.roadmapPrefs.examDate = ev.target.value || '';
      save();
      if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79();
      setTimeout(() => window.enhanceUnifiedBackboneV80(true), 60);
    });
    wrap.querySelector('#v80AdaptivePlaceBtn').addEventListener('click', () => window.openAdaptivePlacementV80());
    wrap.querySelectorAll('[data-v87-skill-tier]').forEach(sel => sel.addEventListener('change', (ev) => {
      const sk = sel.getAttribute('data-v87-skill-tier');
      if (sk && typeof window.setSkillTiersV87 === 'function') {
        const p = {}; p[sk] = ev.target.value;
        window.setSkillTiersV87(p);
        if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79();
        toast('🎯 Đã cập nhật tầng riêng cho ' + sk + ' → Kế hoạch hôm nay đã tự điều chỉnh.', 'success');
      }
    }));
  };

  // ==================== LT-3: Cross-Test Question-Type Error Analytics (synced with Mock typeStatsR/L + smart drill routing) ====================
  window.computeQuestionTypeWeaknessesV80 = function () {
    const s = st();
    const agg = {};
    const normSkill = (raw) => {
      const x = String(raw || '').trim().toLowerCase();
      if (!x) return '';
      if (x === 'r' || x.includes('read')) return 'R';
      if (x === 'l' || x.includes('listen')) return 'L';
      if (x === 'w' || x.includes('writ')) return 'W';
      if (x === 's' || x.includes('speak')) return 'S';
      if (x === 'g' || x.includes('gram')) return 'G';
      if (x === 'v' || x.includes('vocab')) return 'V';
      return '';
    };
    const addStat = (type, right, total, skill) => {
      const key = String(type || '').trim();
      if (!key || !total) return;
      const sk = normSkill(skill);
      const aggKey = (sk ? sk + '::' : '') + key;
      if (!agg[aggKey]) agg[aggKey] = { type: key, skill: sk, right: 0, total: 0 };
      agg[aggKey].right += Number(right) || 0;
      agg[aggKey].total += Number(total) || 0;
    };
    (Array.isArray(s.mockHistory) ? s.mockHistory : []).forEach(m => {
      if (m && m.typeStatsR && typeof m.typeStatsR === 'object') {
        Object.entries(m.typeStatsR).forEach(([k, v]) => addStat(k, v && v.right, v && v.total, 'R'));
      }
      if (m && m.typeStatsL && typeof m.typeStatsL === 'object') {
        Object.entries(m.typeStatsL).forEach(([k, v]) => addStat(k, v && v.right, v && v.total, 'L'));
      }
    });
    (Array.isArray(s.errorLog) ? s.errorLog : []).forEach(e => {
      if (!e || !e.type) return;
      const sk = normSkill(e.skill || e.category || e.tab || '');
      addStat(e.type, e.resolved ? 1 : 0, 1, sk);
    });
    return Object.values(agg)
      .map(x => ({ ...x, pct: x.total ? Math.round((x.right / x.total) * 100) : 0 }))
      .sort((a, b) => a.pct - b.pct || b.total - a.total);
  };

  function jumpToWeakestDrillV80(weakType, weakSkill) {
    const t = String(weakType || '').toLowerCase();
    const sk = String(weakSkill || '').toUpperCase();
    const tier = (typeof window.__v79Tier === 'function') ? window.__v79Tier() : 'full';
    const isListen = sk === 'L' || (!sk && /listen|form|map|lecture|section|dictation|opinion|part [1-4]/.test(t));
    const isRead = sk === 'R' || (!sk && !isListen && /true|false|not given|yes|no|heading|matching|summary|diagram|flowchart|short answer|sentence|reading|tfng|ynng|choose two|mcq/.test(t));
    const isGram = /grammar|tense|clause|passive|inversion|conditional|article|preposition|verb/.test(t);
    const isVocab = /vocab|collocation|paraphrase|word family|register|nominalization/.test(t);
    if (typeof switchTab !== 'function') return;
    if (isRead) {
      const rTierV88 = (typeof window.getSkillTiersV87 === 'function') ? window.getSkillTiersV87().R : tier;
      if (tier === 'foundation' && rTierV88 === 'foundation') {
        switchTab('errorlog');
        toast('🎯 Đang ở chế độ Nền tảng (Reading Academic đang khóa) — đã mở Sổ lỗi để ôn dạng: ' + weakType, 'info');
        return;
      }
      switchTab('reading');
      setTimeout(() => {
        const drillsBtn = document.querySelector('[data-rmode="drills"], #readingModeDrillsBtn');
        if (drillsBtn) drillsBtn.click();
        toast('🎯 Đã mở phòng Reading Drills để luyện bù dạng: ' + weakType, 'info');
      }, 120);
      return;
    }
    if (isListen) {
      switchTab('listening');
      toast('🎯 Đã mở phòng Listening để luyện bù dạng: ' + weakType, 'info');
      return;
    }
    if (isGram) {
      switchTab('grammar');
      toast('🎯 Đã mở phòng Ngữ pháp để luyện bù: ' + weakType, 'info');
      return;
    }
    if (isVocab) {
      switchTab('vocab');
      toast('🎯 Đã mở phòng Từ vựng để luyện bù: ' + weakType, 'info');
      return;
    }
    switchTab('errorlog');
  }

  window.renderErrorAnalyticsV80 = function () {
    const el = document.getElementById('v80ErrorAnalyticsCard');
    if (!el) return;
    const rows = window.computeQuestionTypeWeaknessesV80();
    el.className = 'rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 shadow-sm';
    el.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div><h3 class="text-sm sm:text-base font-extrabold text-slate-900">🎯 Bản đồ điểm yếu theo dạng câu hỏi (Cross-Test)</h3>' +
        '<p class="text-[11px] text-slate-500">Tổng hợp tỷ lệ đúng từ lịch sử Thi thử &amp; Sổ lỗi SM-2 — ưu tiên vá các dạng &lt; 75%.</p></div>' +
        (rows.length && rows[0].pct < 75 ? '<button type="button" id="v80PatchWeakestBtn" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">Luyện bù: ' + esc(rows[0].type) + ' →</button>' : '') +
      '</div>' +
      (rows.length
        ? '<div class="space-y-2">' + rows.slice(0, 6).map(r => {
            const bar = r.pct < 60 ? 'bg-rose-500' : r.pct < 75 ? 'bg-amber-500' : 'bg-emerald-500';
            return '<div class="space-y-1"><div class="flex justify-between text-xs"><span class="font-bold text-slate-800">' + esc(r.type) + '</span><span class="font-extrabold text-slate-700">' + r.pct + '% (' + r.right + '/' + r.total + ')</span></div>' +
              '<div class="w-full h-2 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full ' + bar + '" style="width:' + r.pct + '%"></div></div></div>';
          }).join('') + '</div>'
        : '<div class="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3 space-y-2.5">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<span class="text-xs font-bold text-slate-700">Ví dụ minh họa (sẽ tự cập nhật bằng số liệu thật sau bài đầu tiên):</span>' +
              '<button type="button" id="v796StartFirstDiagBtn" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-extrabold">⚡ Làm nhanh 1 bài 5 phút →</button>' +
            '</div>' +
            '<div class="space-y-1.5 opacity-60 pointer-events-none select-none" aria-hidden="true">' +
              '<div class="space-y-0.5"><div class="flex justify-between text-[11px]"><span class="font-bold text-slate-700">True / False / Not Given (Mẫu)</span><span class="font-extrabold text-rose-600">55% (6/11)</span></div><div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full rounded-full bg-rose-400" style="width:55%"></div></div></div>' +
              '<div class="space-y-0.5"><div class="flex justify-between text-[11px]"><span class="font-bold text-slate-700">Form Completion — Section 1 (Mẫu)</span><span class="font-extrabold text-emerald-700">80% (8/10)</span></div><div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full rounded-full bg-emerald-400" style="width:80%"></div></div></div>' +
            '</div>' +
          '</div>');
    const pb = el.querySelector('#v80PatchWeakestBtn');
    if (pb && rows.length) {
      pb.addEventListener('click', () => jumpToWeakestDrillV80(rows[0].type, rows[0].skill));
    }
    const startBtn = el.querySelector('#v796StartFirstDiagBtn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        const curTier = (typeof window.__v79Tier === 'function') ? window.__v79Tier() : 'full';
        if (curTier === 'foundation') {
          if (typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('placement');
          else if (typeof switchTab === 'function') switchTab('listening');
        } else if (typeof switchTab === 'function') {
          switchTab('listening');
        }
      });
    }
  };

  // ==================== LT-4A: Bi-weekly Check-in & Band Trend (Local Date) ====================
  window.renderBiweeklyCheckinV80 = function () {
    const el = document.getElementById('v80BiweeklyCheckinCard');
    if (!el) return;
    const s = st();
    const hist = Array.isArray(s.biweeklyCheckinsV80) ? s.biweeklyCheckinsV80 : [];
    const last = hist[0];
    const daysSince = last ? Math.floor((Date.now() - Number(last.at || 0)) / 86400000) : 999;
    const due = daysSince >= 14;
    const cb = s.currentBands || { L: 5, R: 5, W: 5, S: 5 };
    const avg = ((Number(cb.L || 5) + Number(cb.R || 5) + Number(cb.W || 5) + Number(cb.S || 5)) / 4);
    const rounded = Math.round(avg * 2) / 2;
    el.className = 'rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 shadow-sm';
    el.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div><h3 class="text-sm sm:text-base font-extrabold text-slate-900">📈 Check-in mốc 2 tuần &amp; Xu hướng Band</h3>' +
        '<p class="text-[11px] text-slate-500">' + (last ? ('Mốc gần nhất: ' + esc(last.date) + ' (Band ' + Number(last.overall).toFixed(1) + ') • ' + (due ? 'Đã đến kỳ check-in mới!' : 'Còn ' + (14 - daysSince) + ' ngày tới mốc tiếp theo.')) : 'Ghi nhận mốc Band định kỳ 2 tuần/lần để theo dõi đường tăng trưởng thực tế.') + '</p></div>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          (!s.hasAssessedBands ? '<button type="button" id="v796CheckinPlaceBtn" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">⚡ Đo Band đầu vào (8’)</button>' : '') +
          '<button type="button" id="v80SaveCheckinBtn" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">+ Ghi mốc hôm nay (' + (s.hasAssessedBands ? rounded.toFixed(1) : '—') + ')</button>' +
        '</div>' +
      '</div>' +
      (hist.length
        ? '<div class="flex flex-wrap gap-2">' + hist.slice(0, 6).reverse().map(h =>
            '<div class="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-[11px]"><span class="text-slate-500 block">' + esc(h.date) + '</span><strong class="text-indigo-700 font-extrabold">Band ' + Number(h.overall).toFixed(1) + '</strong></div>'
          ).join('') + '</div>'
        : '');
    const placeBtn = el.querySelector('#v796CheckinPlaceBtn');
    if (placeBtn) {
      placeBtn.addEventListener('click', () => {
        if (typeof window.openAdaptivePlacementV80 === 'function') window.openAdaptivePlacementV80();
      });
    }
    const btn = el.querySelector('#v80SaveCheckinBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        const ss = st();
        if (!ss.hasAssessedBands) { toast('Hãy làm Test phân nhánh hoặc 1 bài luyện tập trước khi ghi mốc Band.', 'warn'); return; }
        if (!Array.isArray(ss.biweeklyCheckinsV80)) ss.biweeklyCheckinsV80 = [];
        const dStr = localYmd();
        ss.biweeklyCheckinsV80.unshift({ date: dStr, overall: rounded, at: Date.now() });
        if (ss.biweeklyCheckinsV80.length > 26) ss.biweeklyCheckinsV80.pop();
        save();
        toast('📈 Đã lưu mốc Check-in Band ' + rounded.toFixed(1) + ' (' + dStr + ')!', 'success');
        window.renderBiweeklyCheckinV80();
      });
    }
  };

  // ==================== LT-4B: Adaptive 2-Stage Placement Test (Shuffled Options + Audio TTS Clip + No Scroll Reset + Roadmap Track Sync) ====================
  const ADAPTIVE_SCREEN_B1 = [
    { q: 'Choose the correct form: "If public transport ___ more reliable, fewer people would drive."', opts: ['is', 'were', 'has been', 'will be'], ans: 1 },
    { q: 'Which word is closest in meaning to "mitigate" in academic IELTS?', opts: ['worsen', 'reduce', 'ignore', 'delay'], ans: 1 },
    { q: 'Reading: "The majority of residents supported the tram." Statement: "All residents supported the tram."', opts: ['TRUE', 'FALSE', 'NOT GIVEN', 'Cannot tell'], ans: 1 },
    { q: 'Choose the grammatically correct sentence:', opts: ['Although it rained, but we went out.', 'Despite it rained, we went out.', 'Although it rained, we went out.', 'In spite it rained, we went out.'], ans: 2 },
    { q: 'Writing Task 1: Which tense is standard for a static chart with NO time period?', opts: ['Present Simple', 'Past Perfect', 'Future Continuous', 'Past Continuous'], ans: 0 },
    { q: 'Listening: Nghe câu hội thoại ngắn — What day is the appointment finally scheduled for?', audioClip: 'Actually, let us move the appointment from Tuesday to Thursday.', opts: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], ans: 2 }
  ];
  const ADAPTIVE_BRANCH_A0 = [
    { q: 'She ___ to work by bus every day.', opts: ['go', 'goes', 'going', 'gone'], ans: 1 },
    { q: 'Yesterday I ___ a great documentary.', opts: ['watch', 'watched', 'watching', 'watches'], ans: 1 },
    { q: 'My birthday is ___ October.', opts: ['in', 'on', 'at', 'to'], ans: 0 },
    { q: 'There ___ two parks near my house.', opts: ['is', 'are', 'was', 'be'], ans: 1 },
    { q: 'How ___ water do you drink daily?', opts: ['many', 'much', 'few', 'several'], ans: 1 },
    { q: 'Which word has the long vowel /iː/?', opts: ['ship', 'sheep', 'sit', 'bit'], ans: 1 }
  ];
  const ADAPTIVE_BRANCH_C1 = [
    { q: 'Choose the correct inversion structure:', opts: ['Not only it reduces cost, but saves time.', 'Not only does it reduce cost, but it also saves time.', 'Not only reduces it cost, but saves time.', 'Not only did it reduced cost, but saves time.'], ans: 1 },
    { q: 'Which sentence avoids a dangling modifier?', opts: ['Walking in the park, the trees looked tall.', 'Faced with rising rents, many graduates share flats.', 'Having finished the essay, the laptop was closed.', 'Being too expensive, I skipped the course.'], ans: 1 },
    { q: 'Choose the most natural C1 collocation:', opts: ['make a heavy harm', 'pose a serious threat to', 'do a big mistake', 'give a strong impact'], ans: 1 },
    { q: 'Which sentence uses a Mixed Conditional correctly?', opts: ['If we had invested earlier, traffic would be lighter today.', 'If we invested earlier, traffic would have been lighter today.', 'If we had invested earlier, traffic will be lighter today.', 'If we invest earlier, traffic would be lighter today.'], ans: 0 },
    { q: 'Which verb means "make an existing problem worse"?', opts: ['alleviate', 'ameliorate', 'exacerbate', 'resolve'], ans: 2 },
    { q: 'Which non-defining relative clause is correct?', opts: ['Remote work, that grew after 2020, saves time.', 'Remote work, which grew after 2020, saves time.', 'Remote work which grew after 2020, saves time.', 'Remote work, what grew after 2020, saves time.'], ans: 1 }
  ];

  function prepareShuffledQs(bank) {
    return bank.map(item => {
      const pairs = item.opts.map((text, idx) => ({ text, isCorrect: idx === item.ans }));
      const mixed = shuffleArr(pairs);
      return {
        q: item.q,
        audioClip: item.audioClip || '',
        opts: mixed.map(x => x.text),
        ans: mixed.findIndex(x => x.isCorrect)
      };
    });
  }

  window.openAdaptivePlacementV80 = function () {
    let m = document.getElementById('adaptivePlacementModalV80');
    if (m) m.remove();
    m = document.createElement('div');
    m.id = 'adaptivePlacementModalV80';
    m.className = 'fixed inset-0 z-[80] bg-slate-900/60 flex items-center justify-center p-3';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    document.body.appendChild(m);
    let stage = 1;
    let branch = 'bridge';
    let qs = prepareShuffledQs(ADAPTIVE_SCREEN_B1);
    let ans = new Array(qs.length).fill(-1);
    const playLeft = {};

    const close = () => {
      try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
      document.removeEventListener('keydown', onEsc);
      m.remove();
    };
    const onEsc = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onEsc);
    m.addEventListener('click', (e) => { if (e.target === m) close(); });

    const SEL_CLS = 'border-indigo-500 bg-indigo-50 text-indigo-900';
    const IDLE_CLS = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';

    function speakClipV82(text) {
      if (typeof window.speakText === 'function') {
        try { window.speakText(text, 'en-GB', 0.95); return true; } catch (e) {}
      }
      if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function') {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text);
          u.lang = 'en-GB';
          u.rate = 0.95;
          (window.safeSpeakUtteranceV843 ? window.safeSpeakUtteranceV843(u) : window.speechSynthesis.speak(u));
          return true;
        } catch (e) {}
      }
      return false;
    }

    function render() {
      const title = stage === 1
        ? '⚡ Test phân nhánh (Bước 1/2 — 6 câu sàng lọc B1)'
        : ('⚡ Test phân nhánh (Bước 2/2 — Nhánh ' + (branch === 'full' ? 'B2–C1' : 'A0–A2') + ')');
      m.innerHTML =
        '<div class="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">' +
          '<div class="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-indigo-50">' +
            '<div><h3 class="text-sm font-extrabold text-slate-900">' + title + '</h3>' +
            '<p class="text-[11px] text-slate-600">Đo nhanh Ngữ pháp/Từ vựng/Đọc/Nghe (có audio TTS) để xếp chặng ban đầu.</p></div>' +
            '<button type="button" id="apCloseV80" class="px-2 py-1 rounded-lg text-slate-600 hover:bg-white font-bold" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<div id="apScrollBodyV80" class="p-4 space-y-3 overflow-y-auto">' +
            qs.map((item, qi) => {
              if (item.audioClip && playLeft[stage + '-' + qi] == null) playLeft[stage + '-' + qi] = 2;
              const left = item.audioClip ? playLeft[stage + '-' + qi] : 0;
              return '<div class="p-3 rounded-xl border border-slate-200 space-y-2">' +
                '<p class="text-xs font-extrabold text-slate-900">' + (qi + 1) + '. ' + esc(item.q) + '</p>' +
                (item.audioClip ? (
                  '<div class="flex flex-wrap items-center gap-2 bg-sky-50 border border-sky-200 rounded-lg px-2.5 py-2">' +
                    '<button type="button" data-ap-play="' + qi + '" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-extrabold">🔊 Nghe câu hội thoại (<span data-ap-left="' + qi + '">' + left + '</span>/2 lượt)</button>' +
                    '<button type="button" data-ap-script-toggle="' + qi + '" class="px-2 py-1 rounded border border-slate-300 bg-white text-[10.5px] font-bold text-slate-600 hover:text-slate-900">Hiện lời thoại nếu tắt loa</button>' +
                    '<p id="apClipScriptV82_' + qi + '" class="hidden w-full text-[11px] italic text-slate-700 bg-white rounded px-2 py-1 border border-sky-100">"' + esc(item.audioClip) + '"</p>' +
                  '</div>'
                ) : '') +
                '<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">' +
                  item.opts.map((o, oi) =>
                    '<button type="button" data-ap-q="' + qi + '" data-ap-o="' + oi + '" class="text-left px-2.5 py-1.5 rounded-lg border text-xs font-semibold ' +
                      (ans[qi] === oi ? SEL_CLS : IDLE_CLS) + '">' +
                      String.fromCharCode(65 + oi) + '. ' + esc(o) + '</button>'
                  ).join('') +
                '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<div class="px-4 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2">' +
            '<span id="apProgressV80" class="text-[11px] font-bold text-slate-500">Đã chọn: 0/' + qs.length + '</span>' +
            '<button type="button" id="apNextV80" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">' + (stage === 1 ? 'Tiếp tục bước 2 →' : 'Hoàn thành & Xếp chặng') + '</button>' +
          '</div>' +
        '</div>';
      m.querySelector('#apCloseV80').addEventListener('click', close);
      m.querySelectorAll('[data-ap-play]').forEach(btn => btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.apPlay);
        const key = stage + '-' + qi;
        if ((playLeft[key] || 0) <= 0) {
          toast('Đã hết 2 lượt nghe chuẩn cho câu này.', 'warn');
          return;
        }
        playLeft[key] = (playLeft[key] || 0) - 1;
        const leftEl = m.querySelector('[data-ap-left="' + qi + '"]');
        if (leftEl) leftEl.textContent = String(playLeft[key]);
        if (playLeft[key] <= 0) btn.classList.add('opacity-60');
        const ok = speakClipV82(qs[qi].audioClip);
        if (!ok) {
          const sc = m.querySelector('#apClipScriptV82_' + qi);
          if (sc) sc.classList.remove('hidden');
          toast('Thiết bị không hỗ trợ Web Speech TTS — đã hiện lời thoại dự phòng.', 'info');
        }
      }));
      m.querySelectorAll('[data-ap-script-toggle]').forEach(btn => btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.apScriptToggle);
        const sc = m.querySelector('#apClipScriptV82_' + qi);
        if (sc) {
          const hid = sc.classList.toggle('hidden');
          btn.textContent = hid ? 'Hiện lời thoại nếu tắt loa' : 'Ẩn lời thoại';
        }
      }));
      m.querySelectorAll('[data-ap-q]').forEach(b => b.addEventListener('click', () => {
        const qi = Number(b.dataset.apQ);
        const oi = Number(b.dataset.apO);
        ans[qi] = oi;
        // Update button styles in-place without re-rendering (preserves scroll position on mobile)
        m.querySelectorAll('[data-ap-q="' + qi + '"]').forEach(sib => {
          const isMe = Number(sib.dataset.apO) === oi;
          sib.className = 'text-left px-2.5 py-1.5 rounded-lg border text-xs font-semibold ' + (isMe ? SEL_CLS : IDLE_CLS);
        });
        const prog = m.querySelector('#apProgressV80');
        if (prog) prog.textContent = 'Đã chọn: ' + ans.filter(x => x !== -1).length + '/' + qs.length;
      }));
      m.querySelector('#apNextV80').addEventListener('click', () => {
        if (ans.some(x => x === -1)) { toast('Vui lòng chọn đủ 6 câu trước khi tiếp tục.', 'warn'); return; }
        const sc = qs.reduce((acc, q, idx) => acc + (ans[idx] === q.ans ? 1 : 0), 0);
        if (stage === 1) {
          if (sc >= 5) { stage = 2; branch = 'full'; qs = prepareShuffledQs(ADAPTIVE_BRANCH_C1); ans = new Array(6).fill(-1); render(); return; }
          if (sc <= 2) { stage = 2; branch = 'foundation'; qs = prepareShuffledQs(ADAPTIVE_BRANCH_A0); ans = new Array(6).fill(-1); render(); return; }
          applyResult('bridge', sc === 4 ? 5.5 : 5.0, 'foundation');
          return;
        }
        if (branch === 'full') applyResult('full', sc >= 5 ? 7.5 : sc >= 3 ? 7.0 : 6.5, sc >= 5 ? 'mastery' : 'accelerate');
        else applyResult('foundation', sc >= 4 ? 4.0 : 3.5, sc >= 4 ? 'pre0b' : 'pre0a');
      });
    }

    function applyResult(tierKey, bandEst, trackKey) {
      const ss = st();
      // Preserve real 4-skill bands if user already completed Mock Tests; otherwise set initial estimate
      const hasRealMock = Array.isArray(ss.mockHistory) && ss.mockHistory.length > 0;
      if (!hasRealMock) {
        ss.currentBands = { L: bandEst, R: bandEst, W: Math.max(3.0, bandEst - 0.5), S: bandEst };
      } else {
        ss.currentBands = ss.currentBands || { L: bandEst, R: bandEst, W: Math.max(3.0, bandEst - 0.5), S: bandEst };
      }
      ss.hasAssessedBands = true;
      ss.adaptivePlacementEstimateV80 = { band: bandEst, tier: tierKey, track: trackKey, at: Date.now(), note: 'preliminary-mcq' };
      if (typeof window.setSkillTiersV87 === 'function') {
        const wTier = (tierKey === 'full' && bandEst < 7.0) ? 'bridge' : tierKey;
        window.setSkillTiersV87({ R: tierKey, L: tierKey, W: wTier, S: tierKey });
      }
      if (!ss.roadmapPrefs || typeof ss.roadmapPrefs !== 'object') ss.roadmapPrefs = {};
      ss.roadmapPrefs.cur = bandEst;
      if (trackKey) ss.roadmapTrack = trackKey;
      if (typeof window.setLearningTierV75 === 'function') window.setLearningTierV75(tierKey, { silent: true });
      save();
      if (typeof updateHeaderAndKPIs === 'function') updateHeaderAndKPIs();
      if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79();
      close();
      toast('⚡ Định vị sơ bộ: ~Band ' + bandEst.toFixed(1) + ' (' + (tierKey === 'foundation' ? 'Nền tảng' : tierKey === 'bridge' ? 'Cầu nối' : 'Toàn phần') + ')' + (hasRealMock ? ' — giữ nguyên điểm Mock thật.' : '!'), 'success');
    }

    render();
  };

  // ==================== UI-2: CD-IELTS Bottom Question Navigator (Live Sync + Choose-TWO Validation + Exact Question Jump) ====================
  function bindMockReadingLiveNavV80() {
    const qPane = document.getElementById('mockReadingQuestionsPane');
    if (!qPane || qPane.__cdNavBoundV80) return;
    qPane.__cdNavBoundV80 = true;
    const trigger = () => setTimeout(renderMockBottomNavV80, 15);
    qPane.addEventListener('input', trigger);
    qPane.addEventListener('change', trigger);
    qPane.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('button, input, label, select')) trigger();
    });
  }

  function renderMockBottomNavV80() {
    const mrView = document.getElementById('mockReadingView');
    if (!mrView || mrView.classList.contains('hidden')) return;
    bindMockReadingLiveNavV80();
    let bar = document.getElementById('cdBottomNavV80');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'cdBottomNavV80';
      bar.className = 'sticky bottom-2 z-20 mt-3 rounded-2xl border border-slate-300 bg-white/95 backdrop-blur px-3 py-2 shadow-lg flex flex-wrap items-center justify-between gap-2';
      mrView.appendChild(bar);
    }
    const ansObj = (typeof mockReadAnswers !== 'undefined' && mockReadAnswers) ? mockReadAnswers : {};
    const passages = (typeof getMockReadingPassages === 'function') ? getMockReadingPassages() : [];
    const allQs = passages.flatMap((p, pi) => (p && Array.isArray(p.questions) ? p.questions : []).map(q => ({
      id: q.id,
      pIdx: pi,
      isMulti: q.inputType === 'checkbox' || Number(q.maxSelect) >= 2 || Array.isArray(q.answer)
    })));
    const count = allQs.length || 40;
    let answered = 0;
    const pills = [];
    for (let i = 1; i <= count; i++) {
      const qMeta = allQs[i - 1];
      const val = qMeta ? ansObj[qMeta.id] : '';
      let isDone = false;
      let isPartial = false;
      if (qMeta && qMeta.isMulti) {
        const arr = Array.isArray(val) ? val.filter(Boolean) : (val ? [val] : []);
        isDone = arr.length >= 2;
        isPartial = arr.length === 1;
      } else {
        isDone = val !== undefined && val !== null && String(val).trim() !== '';
      }
      if (isDone) answered++;
      const pIdxAttr = qMeta ? qMeta.pIdx : (i <= 13 ? 0 : i <= 26 ? 1 : 2);
      const qidAttr = qMeta ? esc(qMeta.id) : '';
      const cls = isDone
        ? 'bg-emerald-600 border-emerald-600 text-white'
        : isPartial
          ? 'bg-amber-400 border-amber-500 text-slate-900'
          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-400';
      pills.push('<button type="button" data-cd-q="' + i + '" data-cd-p="' + pIdxAttr + '" data-cd-qid="' + qidAttr + '" title="Câu ' + i + (isPartial ? ' (mới chọn 1/2)' : '') + '" class="w-6 h-6 rounded-md text-[10px] font-extrabold border ' + cls + '">' + i + '</button>');
    }
    const isExpanded = bar.dataset.cdExpanded === '1';
    bar.classList.toggle('is-expanded', isExpanded);
    bar.innerHTML =
      '<div class="flex items-center justify-between gap-2 w-full sm:w-auto">' +
        '<div class="flex items-center gap-2"><span class="text-[11px] font-extrabold text-slate-800">🧭 CD-IELTS:</span><span class="text-[11px] font-bold text-emerald-700">' + answered + '/' + count + ' đã làm</span></div>' +
        '<button type="button" id="cdNavToggleBtnV82" class="sm:hidden inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-slate-100 text-[11px] font-extrabold text-slate-800" aria-expanded="' + (isExpanded ? 'true' : 'false') + '">' + (isExpanded ? 'Thu gọn ▴' : 'Bảng câu ▾') + '</button>' +
      '</div>' +
      '<div id="cdBottomNavGridV82" class="flex flex-wrap gap-1 max-w-full">' + pills.join('') + '</div>';
    const toggleBtn = document.getElementById('cdNavToggleBtnV82');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = bar.dataset.cdExpanded !== '1';
        bar.dataset.cdExpanded = next ? '1' : '0';
        bar.classList.toggle('is-expanded', next);
        toggleBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
        toggleBtn.textContent = next ? 'Thu gọn ▴' : 'Bảng câu ▾';
      });
    }
    bar.querySelectorAll('[data-cd-q]').forEach(b => b.addEventListener('click', () => {
      if ((window.innerWidth || 1280) <= 768 && bar.dataset.cdExpanded === '1') {
        bar.dataset.cdExpanded = '0';
        bar.classList.remove('is-expanded');
        if (toggleBtn) {
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.textContent = 'Bảng câu ▾';
        }
      }
      const qn = Number(b.dataset.cdQ);
      const pIdx = Number(b.dataset.cdP != null ? b.dataset.cdP : (qn <= 13 ? 0 : qn <= 26 ? 1 : 2));
      const qid = b.dataset.cdQid || '';
      const pBtn = document.querySelector('#mockReadingPassageBtns [data-mrp="' + pIdx + '"]');
      if (pBtn && !pBtn.classList.contains('bg-brand-600')) pBtn.click();
      setTimeout(() => {
        const pane = document.getElementById('mockReadingQuestionsPane');
        if (!pane) return;
        let targetEl = null;
        if (qid) {
          const safeId = (window.CSS && CSS.escape) ? CSS.escape('mr-' + qid) : ('mr-' + qid).replace(/"/g, '\\"');
          const safeRaw = (window.CSS && CSS.escape) ? CSS.escape(qid) : qid.replace(/"/g, '\\"');
          const safeTxt = (window.CSS && CSS.escape) ? CSS.escape('mrtxt-' + qid) : ('mrtxt-' + qid).replace(/"/g, '\\"');
          const safeSel = (window.CSS && CSS.escape) ? CSS.escape('mrsel-' + qid) : ('mrsel-' + qid).replace(/"/g, '\\"');
          const inp = pane.querySelector('#' + safeTxt + ', #' + safeSel + ', [name="' + safeId + '"], [data-mrwb-q="' + safeRaw + '"], [data-mr-q="' + safeRaw + '"], [data-qid="' + safeRaw + '"]');
          if (inp) targetEl = inp.closest('.rounded-xl, .rounded-2xl, .p-3, .p-4') || inp;
        }
        (targetEl || pane).scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (targetEl) {
          targetEl.classList.add('v80-ev-pulse');
          setTimeout(() => targetEl.classList.remove('v80-ev-pulse'), 1600);
        }
      }, 60);
    }));
  }

  // Click-to-evidence scroll & pulse in Reading practice (wired to real [data-ev] + #readingPassageBody)
  document.addEventListener('click', (e) => {
    const evEl = e.target && e.target.closest && e.target.closest('[data-ev], [data-evidence-id], .evidence-jump-btn');
    if (!evEl) return;
    const pid = evEl.dataset.ev || evEl.dataset.evidenceId || '';
    const quote = evEl.dataset.evquote || evEl.dataset.evidenceQuote || '';
    if (!pid) return;
    if (typeof window.highlightEvidenceV48 === 'function' && !evEl.dataset.ev) {
      try { window.highlightEvidenceV48(pid, quote); } catch (err) {}
    }
    const para = document.getElementById(pid) || (window.CSS && CSS.escape ? document.querySelector('#readingPassageBody [data-para-id="' + CSS.escape(pid) + '"]') : null);
    if (para) {
      para.scrollIntoView({ behavior: 'smooth', block: 'center' });
      para.classList.add('v80-ev-pulse');
      setTimeout(() => para.classList.remove('v80-ev-pulse'), 2200);
    }
  });

  function refreshP8Widgets() {
    try { window.enhanceUnifiedBackboneV80(); } catch (e) {}
    try { window.renderErrorAnalyticsV80(); } catch (e) {}
    try { window.renderBiweeklyCheckinV80(); } catch (e) {}
    try { renderMockBottomNavV80(); } catch (e) {}
  }

  function bootP8() {
    if (typeof window.refreshTodayV79 === 'function' && !window.refreshTodayV79.__p8) {
      const origR = window.refreshTodayV79;
      const wrapR = function () {
        const r = origR.apply(this, arguments);
        setTimeout(refreshP8Widgets, 30);
        return r;
      };
      wrapR.__p8 = true;
      window.refreshTodayV79 = wrapR;
    }
    if (typeof window.renderMockReading === 'function' && !window.renderMockReading.__p8) {
      const origMR = window.renderMockReading;
      const wrapMR = function () {
        const r = origMR.apply(this, arguments);
        setTimeout(renderMockBottomNavV80, 30);
        return r;
      };
      wrapMR.__p8 = true;
      window.renderMockReading = wrapMR;
    }
    refreshP8Widgets();
  }

  if (window.__IELTS_RUNTIME_READY__) setTimeout(bootP8, 300);
  else window.addEventListener('ielts:runtime-ready', () => setTimeout(bootP8, 300), { once: true });
})();
