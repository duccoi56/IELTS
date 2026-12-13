(function initIphonePedagogicalUxV85() {
  'use strict';
  if (window.__IELTS_IPHONE_UX_V85__) return;
  window.__IELTS_IPHONE_UX_V85__ = true;

  const isMobileViewport = () => window.innerWidth <= 768;

  // Crisp inline SVGs (works 100% offline even if Lucide CDN is unavailable)
  const SVG_COMPASS = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>';
  const SVG_MOON = '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const SVG_SUN = '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const SVG_BOOK_OPEN = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';

  // ---------------------------------------------------------------------------
  // 0. UNIVERSAL BOTTOM SHEET PICKER (used by Mock Test & Grammar on iPhone)
  // ---------------------------------------------------------------------------
  function ensurePickerSheet() {
    let backdrop = document.getElementById('v85PickerBackdrop');
    let sheet = document.getElementById('v85PickerSheet');
    if (backdrop && sheet) return { backdrop, sheet };

    backdrop = document.createElement('div');
    backdrop.id = 'v85PickerBackdrop';
    sheet = document.createElement('div');
    sheet.id = 'v85PickerSheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.innerHTML =
      '<div style="width:36px;height:4px;border-radius:99px;background:var(--v85-border-strong,#d4ccbc);margin:0 auto 10px;"></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
        '<h3 id="v85PickerTitle" style="font-size:15px;font-weight:700;margin:0;">Chọn mục</h3>' +
        '<button type="button" id="v85PickerCloseBtn" style="min-width:36px;min-height:36px;border-radius:99px;border:1px solid var(--v85-border,#e5dfd3);background:var(--v85-bg,#f7f5f0);font-weight:700;" aria-label="Đóng">✕</button>' +
      '</div>' +
      '<div id="v85PickerList"></div>';

    document.body.appendChild(backdrop);
    document.body.appendChild(sheet);

    const close = () => {
      backdrop.classList.remove('open');
      sheet.classList.remove('open');
    };
    backdrop.addEventListener('click', close);
    sheet.querySelector('#v85PickerCloseBtn').addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    return { backdrop, sheet };
  }

  function openPickerSheet(title, items, onSelect) {
    const { backdrop, sheet } = ensurePickerSheet();
    sheet.querySelector('#v85PickerTitle').textContent = title;
    const list = sheet.querySelector('#v85PickerList');
    list.innerHTML = '';
    items.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'v85-picker-item' + (item.selected ? ' is-selected' : '');
      btn.innerHTML =
        '<span style="text-align:left;line-height:1.35;">' + item.label + '</span>' +
        (item.selected ? '<span style="flex-shrink:0;">✓</span>' : '');
      btn.addEventListener('click', () => {
        backdrop.classList.remove('open');
        sheet.classList.remove('open');
        onSelect(item.value);
      });
      list.appendChild(btn);
    });
    backdrop.classList.add('open');
    sheet.classList.add('open');
  }

  // ---------------------------------------------------------------------------
  // 1. BOTTOM NAV ICON FIX & MORE SHEET FIXES (Reading tile, Moon icon, Layout)
  // ---------------------------------------------------------------------------
  function fixBottomNavAndMoreSheet() {
    // 1a. Distinct Compass icon on #iosTabDashboardBtn (no duplicate 4-square grid)
    const dashBtn = document.getElementById('iosTabDashboardBtn');
    if (dashBtn && !dashBtn.dataset.v85IconFixed) {
      const oldIcon = dashBtn.querySelector('svg, i[data-lucide]');
      if (oldIcon) {
        const span = document.createElement('span');
        span.className = 'inline-flex items-center justify-center';
        span.innerHTML = SVG_COMPASS;
        oldIcon.replaceWith(span);
        dashBtn.dataset.v85IconFixed = '1';
      }
    }

    // 1b. Ensure Reading tile exists in #mobileMoreSkillsGrid so users can always reach Reading
    const grid = document.getElementById('mobileMoreSkillsGrid');
    if (grid && !grid.querySelector('[data-sheet-tab="reading"]')) {
      const readingBtn = document.createElement('button');
      readingBtn.type = 'button';
      readingBtn.setAttribute('data-sheet-tab', 'reading');
      readingBtn.className = 'v791-skill-tile';
      readingBtn.innerHTML =
        '<span class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0">' + SVG_BOOK_OPEN + '</span>' +
        '<span class="min-w-0"><span class="block text-[13px] font-bold truncate">Reading</span><span class="block text-[12px] text-slate-500 truncate">76 bài • CD-IELTS</span></span>';
      readingBtn.addEventListener('click', () => {
        try {
          if (typeof window.switchTab === 'function') window.switchTab('reading');
          const closeBtn = document.getElementById('closeMobileMoreSheetBtn');
          if (closeBtn) closeBtn.click();
        } catch (_) {}
      });
      // Insert right before Writing
      const writingTile = grid.querySelector('[data-sheet-tab="writing"]');
      if (writingTile) grid.insertBefore(readingBtn, writingTile);
      else grid.prepend(readingBtn);
    }

    // 1c. Hide duplicate "Ngữ pháp" tile in More Sheet ONLY when Foundation bottom nav already shows Ngữ pháp
    if (grid) {
      const gramTile = grid.querySelector('[data-sheet-tab="grammar"]');
      const fmodeGramNav = document.getElementById('iosFmodeGrammarBtn');
      if (gramTile && fmodeGramNav) {
        const gramVisibleInBottomNav = getComputedStyle(fmodeGramNav).display !== 'none';
        gramTile.style.display = gramVisibleInBottomNav ? 'none' : '';
      }
    }

    // 1d. Restore Moon / Sun icon inside #sheetThemeIconWrap
    const themeWrap = document.getElementById('sheetThemeIconWrap');
    if (themeWrap) {
      const isDark = document.body.classList.contains('dark-mode') || document.documentElement.classList.contains('dark');
      themeWrap.innerHTML = isDark ? SVG_SUN : SVG_MOON;
    }

    // 1e. Sync layout switcher highlight to iPhone on narrow screens
    if (isMobileViewport()) {
      const grp = document.getElementById('mobileSheetLayoutGroup');
      if (grp) {
        grp.querySelectorAll('.v799-seg-btn').forEach(b => {
          const isIphoneBtn = b.getAttribute('data-sheet-layout') === 'iphone';
          b.classList.toggle('is-active', isIphoneBtn);
        });
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 2. TAB 1: DASHBOARD — COLLAPSIBLE TIER PILL & HERO/TASK DEDUPLICATION
  // ---------------------------------------------------------------------------
  function enhanceDashboard() {
    if (!isMobileViewport()) return;
    const subBar = document.getElementById('dashSubTabsBar');
    const tierBar = document.getElementById('tierSwitcherBarV75');
    if (subBar && tierBar && !document.getElementById('v85TierTriggerRow')) {
      const row = document.createElement('div');
      row.id = 'v85TierTriggerRow';
      row.innerHTML =
        '<span style="font-size:12px;color:var(--v85-text-muted,#78716c);font-weight:600;">Trình độ học:</span>' +
        '<button type="button" id="v85TierTriggerBtn" aria-expanded="false">' +
          '<span id="v85TierCurrentLbl">Nền tảng (<4.5)</span>' +
          '<span aria-hidden="true">▾</span>' +
        '</button>';
      tierBar.parentNode.insertBefore(row, tierBar);
      tierBar.classList.add('v85-tier-collapsed');

      const triggerBtn = row.querySelector('#v85TierTriggerBtn');
      triggerBtn.addEventListener('click', () => {
        const collapsed = tierBar.classList.toggle('v85-tier-collapsed');
        triggerBtn.setAttribute('aria-expanded', String(!collapsed));
      });

      tierBar.querySelectorAll('[data-tier-v75]').forEach(btn => {
        btn.addEventListener('click', () => {
          setTimeout(() => {
            syncTierPillLabel();
            tierBar.classList.add('v85-tier-collapsed');
            triggerBtn.setAttribute('aria-expanded', 'false');
          }, 80);
        });
      });
    }
    syncTierPillLabel();
    dedupeDashboardHeroAndTask1();
  }

  function syncTierPillLabel() {
    const lbl = document.getElementById('v85TierCurrentLbl');
    if (!lbl) return;
    if (document.body.classList.contains('foundation-mode-v728')) {
      lbl.textContent = 'Nền tảng (<4.5)';
    } else if (document.body.classList.contains('bridge-mode-v75')) {
      lbl.textContent = 'Cầu nối (4.5–6.5)';
    } else {
      lbl.textContent = 'Toàn phần (6.5–8.5+)';
    }
  }

  function dedupeDashboardHeroAndTask1() {
    const stack = document.getElementById('v79TodayStack');
    if (!stack) return;
    const heroCard = stack.children[0];
    const planCard = stack.children[1];
    if (!heroCard || !planCard) return;

    const heroTitle = (heroCard.querySelector('h2, h3, .font-extrabold, .font-bold')?.textContent || '')
      .replace(/[^\p{L}\p{N}\s]/gu, '').trim().toLowerCase();
    if (!heroTitle || heroTitle.length < 6) return;

    // Reset previous marks first
    planCard.querySelectorAll('.v85-deduped-task').forEach(el => el.classList.remove('v85-deduped-task'));

    // Find first checklist item card inside planCard
    const taskCards = Array.from(planCard.querySelectorAll('div')).filter(el => {
      const hasCheck = el.querySelector('button[aria-label*="Hoàn thành" i], button[title*="Hoàn thành" i], input[type="checkbox"]');
      const hasStart = Array.from(el.querySelectorAll('button')).some(b => /bắt đầu|luyện ngay|mở ngay/i.test(b.textContent || ''));
      return hasCheck && hasStart && el.parentElement && el.children.length <= 5;
    });
    if (taskCards.length >= 2) {
      const firstText = (taskCards[0].textContent || '').replace(/[^\p{L}\p{N}\s]/gu, '').trim().toLowerCase();
      if (firstText.includes(heroTitle.slice(0, 14))) {
        taskCards[0].classList.add('v85-deduped-task');
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 3. TAB 2: VOCAB — ACTIVE RECALL (HIDE SRS RATE UNTIL FLIPPED) & CLEAN PILLS
  // ---------------------------------------------------------------------------
  function enhanceVocab() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || !isMobileViewport()) return;

    // Locate SRS self-rating block ("Đánh giá trí nhớ (SM-2 SRS)")
    const srsLabel = Array.from(tab.querySelectorAll('p, div, span')).find(el =>
      /Đánh giá trí nhớ|Memory rating|SM-2 SRS/i.test(el.textContent || '') && el.children.length === 0
    );
    if (srsLabel) {
      const srsContainer = srsLabel.parentElement;
      if (srsContainer && !srsContainer.classList.contains('v85-srs-rate-box')) {
        srsContainer.classList.add('v85-srs-rate-box');
      }
    }

    // Toggle unflipped class based on #cardRevealContainer visibility
    const reveal = document.getElementById('cardRevealContainer');
    if (reveal) {
      const isHidden = reveal.classList.contains('hidden') || getComputedStyle(reveal).display === 'none';
      tab.classList.toggle('v85-card-unflipped', isHidden);
    }

    // Flatten stacked metadata pills under IPA
    const cardView = document.getElementById('vocabCardsView');
    if (cardView) {
      cardView.querySelectorAll('span.rounded-full, div.rounded-full').forEach(pill => {
        const txt = (pill.textContent || '').trim();
        if (/^(CEFR|Both \(Academic|Thẻ mới|Academic|Spoken)/i.test(txt)) {
          pill.classList.add('v85-meta-pill-flat');
        }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 4. TAB 3: GRAMMAR — FULL-TEXT BOTTOM SHEET TOPIC PICKER ON IPHONE
  // ---------------------------------------------------------------------------
  function enhanceGrammar() {
    if (!isMobileViewport()) return;
    const sel = document.getElementById('grammarModuleSelect') || document.getElementById('grammarTopicSelect');
    if (!sel || document.getElementById('v85GramPickerBtn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'v85GramPickerBtn';
    btn.style.cssText =
      'width:100%;min-height:44px;padding:8px 12px;border-radius:12px;border:1px solid var(--v85-border-strong,#d4ccbc);' +
      'background:var(--v85-surface-soft,#f0ede5);color:var(--v85-text,#1c1b18);font-size:13.5px;font-weight:700;' +
      'display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;';

    const syncLabel = () => {
      const opt = sel.options[sel.selectedIndex];
      const txt = opt ? opt.textContent.trim() : 'Chọn chuyên đề ngữ pháp';
      btn.innerHTML = '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + txt + '</span><span style="flex-shrink:0;opacity:.7;">▾</span>';
    };
    syncLabel();
    sel.addEventListener('change', syncLabel);

    btn.addEventListener('click', () => {
      const items = Array.from(sel.options).map((o, idx) => ({
        value: o.value,
        label: o.textContent.trim(),
        selected: idx === sel.selectedIndex
      }));
      openPickerSheet('Chọn chuyên đề Ngữ pháp', items, (val) => {
        sel.value = val;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        syncLabel();
      });
    });

    sel.style.display = 'none';
    sel.parentNode.insertBefore(btn, sel);
  }

  // ---------------------------------------------------------------------------
  // 5. TAB 4: READING — DEFAULT SERIF & CLEAN 1-LINE "CÂU" BUTTON
  // ---------------------------------------------------------------------------
  function enhanceReading() {
    if (!isMobileViewport()) return;
    // Default to Serif reading font on iPhone unless user explicitly chose sans
    try {
      const pref = localStorage.getItem('ielts_reading_font_v85');
      if (pref !== 'sans') {
        document.body.classList.add('reading-font-serif');
      }
    } catch (_) {
      document.body.classList.add('reading-font-serif');
    }

    // Clean up "? Câu" 2-line break inside Reading split bar
    const bar = document.getElementById('readingMobileSplitBarV792');
    if (bar) {
      bar.querySelectorAll('button').forEach(btn => {
        if (/Câu/i.test(btn.textContent || '')) {
          // Strip red "?" emoji span if it forces line wrapping
          btn.querySelectorAll('span').forEach(sp => {
            if (sp.textContent.trim() === '❓' || sp.textContent.trim() === '?') {
              sp.style.display = 'none';
            }
          });
        }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 6. TAB 5: LISTENING — DISMISSIBLE PROMO BANNER & COMPACT AUDIO TOOLS
  // ---------------------------------------------------------------------------
  function enhanceListening() {
    if (!isMobileViewport()) return;
    // 6a. Add dismiss button to slow-dialogue promo banner
    const banner = document.getElementById('listenSlowBtnV79');
    if (banner) {
      try {
        if (localStorage.getItem('v85_dismiss_listen_promo') === '1') {
          banner.style.display = 'none';
        }
      } catch (_) {}
      if (!banner.querySelector('#v85DismissListenPromo')) {
        banner.style.position = 'relative';
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.id = 'v85DismissListenPromo';
        closeBtn.setAttribute('aria-label', 'Ẩn gợi ý');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText =
          'position:absolute;top:6px;right:8px;min-width:36px;min-height:36px;border-radius:99px;' +
          'border:none;background:transparent;color:var(--v85-text-muted,#78716c);font-size:13px;font-weight:700;';
        closeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          banner.style.display = 'none';
          try { localStorage.setItem('v85_dismiss_listen_promo', '1'); } catch (_) {}
        });
        banner.appendChild(closeBtn);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 7. TAB 7: SPEAKING — COLLAPSE ACTIVE OUTPUT BY DEFAULT ON IPHONE
  // ---------------------------------------------------------------------------
  let speakingCollapsedV85 = false;
  function enhanceSpeaking() {
    if (!isMobileViewport() || speakingCollapsedV85) return;
    const ao = document.getElementById('activeOutputMissionSpeaking');
    if (ao && ao.tagName === 'DETAILS' && ao.hasAttribute('open')) {
      ao.removeAttribute('open');
      speakingCollapsedV85 = true;
    }
  }

  // ---------------------------------------------------------------------------
  // 8. TAB 8: MOCK TEST — COLLAPSE 12-BUTTON GRID INTO CLEAN SHEET PICKER
  // ---------------------------------------------------------------------------
  function enhanceMockTest() {
    if (!isMobileViewport()) return;
    const strip = document.getElementById('mock8ProgressStrip');
    if (!strip || document.getElementById('v85MockPickerBtn')) return;

    strip.classList.add('v85-mock-grid-collapsed');
    const mockBtns = Array.from(strip.querySelectorAll('button'));
    if (!mockBtns.length) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'v85MockPickerBtn';
    btn.style.cssText =
      'width:100%;min-height:42px;padding:8px 12px;margin-top:6px;border-radius:10px;' +
      'border:1px solid var(--v85-border-strong,#d4ccbc);background:var(--v85-surface-soft,#f0ede5);' +
      'color:var(--v85-text,#1c1b18);font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:space-between;';

    const syncMockLbl = () => {
      const sel = document.getElementById('mockTestSelect');
      const total = sel && sel.options.length ? sel.options.length : mockBtns.length;
      const activeIdx = sel ? sel.selectedIndex + 1 : 1;
      btn.innerHTML = '<span>Bộ đề Mock: #' + activeIdx + ' / ' + total + '</span><span>Chọn đề ▾</span>';
    };
    syncMockLbl();

    btn.addEventListener('click', () => {
      const sel = document.getElementById('mockTestSelect');
      const total = sel && sel.options.length ? sel.options.length : mockBtns.length;
      const items = Array.from({ length: total }, (_, idx) => {
        const optText = sel && sel.options[idx] ? sel.options[idx].textContent.trim() : ('Đề Thi thử #' + (idx + 1));
        const isSel = sel ? sel.selectedIndex === idx : (mockBtns[idx] && mockBtns[idx].classList.contains('bg-rose-600'));
        return { value: String(idx), label: optText, selected: isSel };
      });
      openPickerSheet('Chọn Bộ đề Thi thử (' + total + ' Đề)', items, (val) => {
        const idx = parseInt(val, 10);
        if (sel && sel.options[idx]) {
          sel.selectedIndex = idx;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        } else if (mockBtns[idx]) {
          mockBtns[idx].click();
        }
        syncMockLbl();
      });
    });

    strip.parentNode.insertBefore(btn, strip);
  }

  // ---------------------------------------------------------------------------
  // 9. TAB 9: ERROR LOG — BALANCED ACTION GRID & MUTED 0-DUE BUTTON
  // ---------------------------------------------------------------------------
  function enhanceErrorLog() {
    if (!isMobileViewport()) return;
    const errTab = document.getElementById('tab-errorlog');
    if (!errTab) return;

    // Mute "Ôn 0 lỗi đến hạn ngay" when due count is 0
    errTab.querySelectorAll('button').forEach(btn => {
      const txt = (btn.textContent || '').trim();
      if (/Ôn\s+0\s+lỗi|Review\s+0\s+due/i.test(txt)) {
        btn.classList.add('v85-due-zero');
      } else if (/Ôn\s+[1-9]\d*\s+lỗi|Review\s+[1-9]\d*\s+due/i.test(txt)) {
        btn.classList.remove('v85-due-zero');
      }
    });
  }

  // ---------------------------------------------------------------------------
  // ORCHESTRATOR & MUTATION OBSERVER
  // ---------------------------------------------------------------------------
  function runAll() {
    try { fixBottomNavAndMoreSheet(); } catch (_) {}
    try { enhanceDashboard(); } catch (_) {}
    try { enhanceVocab(); } catch (_) {}
    try { enhanceGrammar(); } catch (_) {}
    try { enhanceReading(); } catch (_) {}
    try { enhanceListening(); } catch (_) {}
    try { enhanceSpeaking(); } catch (_) {}
    try { enhanceMockTest(); } catch (_) {}
    try { enhanceErrorLog(); } catch (_) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(runAll, 180));
  } else {
    setTimeout(runAll, 180);
  }

  let debounceTimer = null;
  const scheduleSync = () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runAll, 140);
  };

  const obs = new MutationObserver(scheduleSync);
  obs.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['class', 'open']
  });

  window.addEventListener('resize', scheduleSync);
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest('button, select, summary')) {
      setTimeout(runAll, 90);
    }
  }, true);
})();
