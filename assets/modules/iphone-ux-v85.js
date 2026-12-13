(function initIphoneClaudeMinimalUxV86() {
  'use strict';
  if (window.__IELTS_IPHONE_UX_V86__) return;
  window.__IELTS_IPHONE_UX_V86__ = true;

  const isMobileViewport = () => window.innerWidth <= 768;

  const SVG_COMPASS = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>';
  const SVG_MOON = '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const SVG_SUN = '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const SVG_BOOK_OPEN = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';

  // ---------------------------------------------------------------------------
  // 0. UNIVERSAL BOTTOM SHEET PICKER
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
      '<div style="width:36px;height:4px;border-radius:99px;background:var(--cl-hairline,#e6dfd8);margin:0 auto 10px;"></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
        '<h3 id="v85PickerTitle" style="font-size:16px;font-weight:400;font-family:\'Source Serif 4\',Georgia,serif;margin:0;">Chọn mục</h3>' +
        '<button type="button" id="v85PickerCloseBtn" style="min-width:36px;min-height:36px;border-radius:99px;border:1px solid var(--cl-hairline,#e6dfd8);background:var(--cl-surface-soft,#f5f0e8);font-weight:500;" aria-label="Đóng">✕</button>' +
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
  // 1. BOTTOM NAV & MORE SHEET
  // ---------------------------------------------------------------------------
  function fixBottomNavAndMoreSheet() {
    const dashBtn = document.getElementById('iosTabDashboardBtn');
    if (dashBtn && !dashBtn.dataset.v86IconFixed) {
      const oldIcon = dashBtn.querySelector('svg, i[data-lucide]');
      if (oldIcon) {
        const span = document.createElement('span');
        span.className = 'inline-flex items-center justify-center';
        span.innerHTML = SVG_COMPASS;
        oldIcon.replaceWith(span);
        dashBtn.dataset.v86IconFixed = '1';
      }
    }

    const grid = document.getElementById('mobileMoreSkillsGrid');
    if (grid && !grid.querySelector('[data-sheet-tab="reading"]')) {
      const readingBtn = document.createElement('button');
      readingBtn.type = 'button';
      readingBtn.setAttribute('data-sheet-tab', 'reading');
      readingBtn.className = 'v791-skill-tile';
      readingBtn.innerHTML =
        '<span class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0">' + SVG_BOOK_OPEN + '</span>' +
        '<span class="min-w-0"><span class="block text-[13px] font-medium truncate">Reading</span><span class="block text-[12px] text-slate-500 truncate">76 bài • CD-IELTS</span></span>';
      readingBtn.addEventListener('click', () => {
        try {
          if (typeof window.switchTab === 'function') window.switchTab('reading');
          const closeBtn = document.getElementById('closeMobileMoreSheetBtn');
          if (closeBtn) closeBtn.click();
        } catch (_) {}
      });
      const writingTile = grid.querySelector('[data-sheet-tab="writing"]');
      if (writingTile) grid.insertBefore(readingBtn, writingTile);
      else grid.prepend(readingBtn);
    }

    if (grid) {
      const gramTile = grid.querySelector('[data-sheet-tab="grammar"]');
      const fmodeGramNav = document.getElementById('iosFmodeGrammarBtn');
      if (gramTile && fmodeGramNav) {
        const gramVisibleInBottomNav = getComputedStyle(fmodeGramNav).display !== 'none';
        gramTile.style.display = gramVisibleInBottomNav ? 'none' : '';
      }
    }

    const themeWrap = document.getElementById('sheetThemeIconWrap');
    if (themeWrap) {
      const isDark = document.body.classList.contains('dark-mode') || document.documentElement.classList.contains('dark');
      themeWrap.innerHTML = isDark ? SVG_SUN : SVG_MOON;
    }

    if (isMobileViewport()) {
      const grp = document.getElementById('mobileSheetLayoutGroup');
      if (grp) {
        grp.querySelectorAll('.v799-seg-btn').forEach(b => {
          b.classList.toggle('is-active', b.getAttribute('data-sheet-layout') === 'iphone');
        });
      }
      document.querySelectorAll('header .v799-cloud-btn, header #cloudSyncHeaderBtn').forEach(btn => {
        btn.style.setProperty('display', 'none', 'important');
      });
    } else {
      document.querySelectorAll('header .v799-cloud-btn, header #cloudSyncHeaderBtn').forEach(btn => {
        btn.style.removeProperty('display');
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 2. TAB 1: DASHBOARD
  // ---------------------------------------------------------------------------
  function enhanceDashboard() {
    if (!isMobileViewport()) return;
    const subBar = document.getElementById('dashSubTabsBar');
    const tierBar = document.getElementById('tierSwitcherBarV75');
    if (subBar && tierBar && !document.getElementById('v85TierTriggerRow')) {
      const row = document.createElement('div');
      row.id = 'v85TierTriggerRow';
      row.innerHTML =
        '<span style="font-size:12.5px;color:var(--cl-muted,#6c6a64);font-weight:500;">Trình độ học</span>' +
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
    if (document.body.classList.contains('foundation-mode-v728')) lbl.textContent = 'Nền tảng (<4.5)';
    else if (document.body.classList.contains('bridge-mode-v75')) lbl.textContent = 'Cầu nối (4.5–6.5)';
    else lbl.textContent = 'Toàn phần (6.5–8.5+)';
  }

  function dedupeDashboardHeroAndTask1() {
    const stack = document.getElementById('v79TodayStack');
    if (!stack || stack.children.length < 2) return;
    const heroCard = stack.children[0];
    const planCard = stack.children[1];
    const heroTitle = (heroCard.querySelector('h2, h3, .font-extrabold, .font-bold')?.textContent || '')
      .replace(/[^\p{L}\p{N}\s]/gu, '').trim().toLowerCase();
    if (!heroTitle || heroTitle.length < 6) return;

    planCard.querySelectorAll('.v85-deduped-task').forEach(el => el.classList.remove('v85-deduped-task'));
    const taskCards = Array.from(planCard.querySelectorAll('div')).filter(el => {
      const hasCheck = el.querySelector('button[aria-label*="Hoàn thành" i], button[title*="Hoàn thành" i], input[type="checkbox"]');
      const hasStart = Array.from(el.querySelectorAll('button')).some(b => /bắt đầu|luyện ngay|mở ngay/i.test(b.textContent || ''));
      return hasCheck && hasStart && el.parentElement && el.children.length <= 5;
    });
    if (taskCards.length >= 2) {
      const firstText = (taskCards[0].textContent || '').replace(/[^\p{L}\p{N}\s]/gu, '').trim().toLowerCase();
      if (firstText.includes(heroTitle.slice(0, 14))) taskCards[0].classList.add('v85-deduped-task');
    }
  }

  // ---------------------------------------------------------------------------
  // 3. TAB 2: VOCAB
  // ---------------------------------------------------------------------------
  function enhanceVocab() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || !isMobileViewport()) return;
    const srsLabel = Array.from(tab.querySelectorAll('p, div, span')).find(el =>
      /Đánh giá trí nhớ|Memory rating|SM-2 SRS/i.test(el.textContent || '') && el.children.length === 0
    );
    if (srsLabel && srsLabel.parentElement) srsLabel.parentElement.classList.add('v85-srs-rate-box');
    const reveal = document.getElementById('cardRevealContainer');
    if (reveal) {
      const isHidden = reveal.classList.contains('hidden') || getComputedStyle(reveal).display === 'none';
      tab.classList.toggle('v85-card-unflipped', isHidden);
    }
    const cardView = document.getElementById('vocabCardsView');
    if (cardView) {
      cardView.querySelectorAll('span.rounded-full, div.rounded-full').forEach(pill => {
        if (/^(CEFR|Both \(Academic|Thẻ mới|Academic|Spoken)/i.test((pill.textContent || '').trim())) {
          pill.classList.add('v85-meta-pill-flat');
        }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 4. TAB 3: GRAMMAR
  // ---------------------------------------------------------------------------
  function enhanceGrammar() {
    if (!isMobileViewport()) return;
    const sel = document.getElementById('grammarModuleSelect') || document.getElementById('grammarTopicSelect');
    if (!sel || document.getElementById('v85GramPickerBtn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'v85GramPickerBtn';
    btn.style.cssText =
      'width:100%;min-height:42px;padding:8px 12px;border-radius:8px;border:1px solid var(--cl-hairline,#e6dfd8);' +
      'background:var(--cl-canvas,#faf9f5);color:var(--cl-ink,#141413);font-size:13.5px;font-weight:500;' +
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
  // 5. TAB 4: READING
  // ---------------------------------------------------------------------------
  function enhanceReading() {
    if (!isMobileViewport()) return;
    try {
      if (localStorage.getItem('ielts_reading_font_v85') !== 'sans') {
        document.body.classList.add('reading-font-serif');
      }
    } catch (_) {
      document.body.classList.add('reading-font-serif');
    }
    const bar = document.getElementById('readingMobileSplitBarV792');
    if (bar) {
      bar.querySelectorAll('button').forEach(btn => {
        if (/Câu/i.test(btn.textContent || '')) {
          btn.querySelectorAll('span').forEach(sp => {
            if (sp.textContent.trim() === '❓' || sp.textContent.trim() === '?') sp.style.display = 'none';
          });
        }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 6. TAB 5: LISTENING — 1-ROW TOPIC + TÙY CHỈNH & 1-ROW COMPACT PLAYER
  // ---------------------------------------------------------------------------
  function enhanceListening() {
    if (!isMobileViewport()) return;

    // 6a. Compact dismissible promo bar
    const banner = document.getElementById('listenSlowBtnV79');
    if (banner) {
      try {
        if (localStorage.getItem('v85_dismiss_listen_promo') === '1') banner.style.display = 'none';
      } catch (_) {}
      if (!banner.querySelector('#v85DismissListenPromo')) {
        banner.style.position = 'relative';
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.id = 'v85DismissListenPromo';
        closeBtn.setAttribute('aria-label', 'Ẩn gợi ý');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText =
          'position:absolute;top:50%;right:4px;transform:translateY(-50%);min-width:30px;min-height:30px;border-radius:99px;' +
          'border:none;background:transparent;color:var(--cl-muted,#6c6a64);font-size:13px;';
        closeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          banner.style.display = 'none';
          try { localStorage.setItem('v85_dismiss_listen_promo', '1'); } catch (_) {}
        });
        banner.appendChild(closeBtn);
      }
    }

    // 6b. Put Topic Select + "Tùy chỉnh" button strictly on 1 single horizontal row
    const bar = document.getElementById('listeningAudioControlBar');
    if (bar) {
      const sel = document.getElementById('listeningExerciseSelect');
      const customBtn = Array.from(bar.querySelectorAll('button')).find(b => /Tùy chỉnh|Settings|Customize/i.test(b.textContent || ''));
      if (sel && customBtn) {
        let topWrap = bar.querySelector(':scope > .v86-listen-top-row');
        if (!topWrap) {
          topWrap = document.createElement('div');
          topWrap.className = 'v86-listen-top-row';
          bar.prepend(topWrap);
        }
        topWrap.style.setProperty('display', 'flex', 'important');
        topWrap.style.setProperty('flex-direction', 'row', 'important');
        topWrap.style.setProperty('flex-wrap', 'nowrap', 'important');
        topWrap.style.setProperty('align-items', 'center', 'important');
        topWrap.style.setProperty('gap', '6px', 'important');
        topWrap.style.setProperty('width', '100%', 'important');

        customBtn.classList.add('v79-listen-customize-btn');
        if (sel.parentElement !== topWrap) topWrap.appendChild(sel);
        if (customBtn.parentElement !== topWrap) topWrap.appendChild(customBtn);

        sel.style.setProperty('flex', '1 1 0%', 'important');
        sel.style.setProperty('min-width', '0', 'important');
        sel.style.setProperty('width', 'auto', 'important');
        customBtn.style.setProperty('flex', '0 0 auto', 'important');
        customBtn.style.setProperty('width', 'auto', 'important');
        customBtn.style.setProperty('white-space', 'nowrap', 'important');

        // Hide leftover empty wrapper divs that previously held sel/customBtn
        Array.from(bar.children).forEach(ch => {
          if (ch !== topWrap && ch.id !== 'listeningStickyPlayerBar' && ch.querySelectorAll('button, select, input').length === 0 && (ch.textContent || '').trim().length < 28) {
            ch.style.setProperty('display', 'none', 'important');
          }
        });
      }
    }

    // 6c. Compact 1-row Audio Player inside #listeningStickyPlayerBar (hide 2x2 clutter into •••)
    const player = document.getElementById('listeningStickyPlayerBar');
    if (player && !player.dataset.v86Compacted) {
      const btns = Array.from(player.querySelectorAll('button'));
      const playBtn = btns.find(b => /Nghe bài|Play|Phát|Tạm dừng/i.test(b.textContent || ''));
      const backBtn = btns.find(b => /-5s/i.test(b.textContent || ''));
      const secondaryBtns = btns.filter(b => b !== playBtn && b !== backBtn && !b.id.startsWith('v86'));

      if (playBtn) {
        player.dataset.v86Compacted = '1';
        playBtn.classList.add('v86-primary-btn');

        const compactRow = document.createElement('div');
        compactRow.className = 'v86-player-row';
        compactRow.style.setProperty('display', 'flex', 'important');
        compactRow.style.setProperty('flex-direction', 'row', 'important');
        compactRow.style.setProperty('flex-wrap', 'nowrap', 'important');
        compactRow.style.setProperty('align-items', 'center', 'important');
        compactRow.style.setProperty('gap', '6px', 'important');
        compactRow.style.setProperty('width', '100%', 'important');

        // Move playBtn & backBtn into compactRow (preserves all existing listeners!)
        playBtn.style.cssText = 'flex:1 1 auto !important;width:auto !important;min-width:0 !important;min-height:38px !important;padding:6px 12px !important;font-size:13px !important;white-space:nowrap !important;display:inline-flex !important;flex-direction:row !important;align-items:center !important;justify-content:center !important;gap:6px !important;';
        compactRow.appendChild(playBtn);
        if (backBtn) {
          backBtn.style.cssText = 'flex:0 0 auto !important;width:auto !important;min-width:48px !important;min-height:38px !important;padding:6px 12px !important;font-size:12.5px !important;white-space:nowrap !important;';
          compactRow.appendChild(backBtn);
        }

        // More button (•••) to reveal Tạo Audio AI, Dừng, Nạp MP3, etc.
        const moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.id = 'v86ListenMoreBtn';
        moreBtn.textContent = '•••';
        moreBtn.setAttribute('aria-label', 'Thêm công cụ phát audio');
        moreBtn.setAttribute('aria-expanded', 'false');
        moreBtn.style.cssText = 'flex:0 0 auto !important;width:auto !important;min-width:42px !important;min-height:38px !important;padding:6px 10px !important;font-size:13px !important;white-space:nowrap !important;';
        compactRow.appendChild(moreBtn);

        const extrasWrap = document.createElement('div');
        extrasWrap.className = 'v86-player-extras hidden';
        secondaryBtns.forEach(sb => {
          sb.style.cssText = 'flex:1 1 auto;min-height:36px;padding:6px 10px;font-size:12.5px;';
          extrasWrap.appendChild(sb);
        });

        moreBtn.addEventListener('click', () => {
          const isHidden = extrasWrap.classList.toggle('hidden');
          moreBtn.setAttribute('aria-expanded', String(!isHidden));
        });

        // Hide empty leftover button wrappers
        Array.from(player.children).forEach(ch => {
          if (ch.querySelectorAll('button').length === 0 && !/lượt thoại|Nhân vật|progress/i.test(ch.textContent || '') && !ch.querySelector('[id*="Prog"], [class*="progress"]')) {
            ch.classList.add('v86-player-hidden');
          }
        });

        player.prepend(extrasWrap);
        player.prepend(compactRow);
      }
    }

    // 6d. Move "⚑ Review" inline to top-right of each Listening question card
    const qList = document.getElementById('listeningQuestionsList') || document.getElementById('tab-listening');
    if (qList) {
      qList.querySelectorAll('button').forEach(btn => {
        if (/Review|Đánh dấu/i.test(btn.textContent || '') && !btn.classList.contains('v86-review-inline')) {
          const card = btn.closest('.rounded-xl, .rounded-2xl, .p-3, .p-4');
          if (!card) return;
          const headerRow = card.children[0];
          if (headerRow && headerRow !== btn && !headerRow.contains(btn)) {
            headerRow.classList.add('v86-q-header-row');
            btn.classList.add('v86-review-inline');
            headerRow.appendChild(btn);
          }
        }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 7. TAB 6 & 7: WRITING & SPEAKING — 1-LINE ACTIVE OUTPUT & FILTER TOGGLE
  // ---------------------------------------------------------------------------
  let speakingCollapsedV86 = false;
  function enhanceWritingAndSpeaking() {
    if (!isMobileViewport()) return;

    // 7a. Active Output (Writing & Speaking): mark Đổi / Chốt SRS buttons so collapsed = 1 clean line
    ['activeOutputMissionWriting', 'activeOutputMissionSpeaking'].forEach(id => {
      const ao = document.getElementById(id);
      if (!ao) return;
      if (id === 'activeOutputMissionSpeaking' && !speakingCollapsedV86 && ao.hasAttribute('open')) {
        ao.removeAttribute('open');
        speakingCollapsedV86 = true;
      }
      ao.querySelectorAll('summary button').forEach(b => {
        if (/Đổi|Chốt SRS|Swap|Save/i.test(b.textContent || '')) {
          b.classList.add('v86-ao-action-btn');
        }
      });
    });

    // 7b. Writing: wire Lọc button to toggle #writingTypeFilterBar (hidden by default!)
    const filterBar = document.getElementById('writingTypeFilterBar');
    const filterBtn = document.getElementById('v84WriteFilterToggleBtn') ||
      Array.from(document.querySelectorAll('#writingMobileSplitBarV792 button')).find(b => /Lọc|Filter/i.test(b.textContent || ''));
    if (filterBar && filterBtn && !filterBtn.dataset.v86Bound) {
      filterBtn.dataset.v86Bound = '1';
      filterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        const open = filterBar.classList.toggle('v86-filter-open');
        filterBtn.setAttribute('aria-expanded', String(open));
      }, true);
    }

    // 7c. Writing: tuck Spellcheck/Focus row behind compact toggle inside Writing exam bar
    const writeTab = document.getElementById('tab-writing');
    const writeBar = writeTab ? writeTab.querySelector('.ielts-exam-bar') : null;
    if (writeBar && !writeBar.dataset.v86Compacted) {
      const spellEl = Array.from(writeBar.querySelectorAll('label, div')).find(el => /Spellcheck/i.test(el.textContent || ''));
      const focusBtn = Array.from(writeBar.querySelectorAll('button')).find(b => /^Focus$/i.test((b.textContent || '').trim()));
      if (spellEl) {
        writeBar.dataset.v86Compacted = '1';
        spellEl.classList.add('v86-write-extra-hidden');
        if (focusBtn) focusBtn.classList.add('v86-write-extra-hidden');
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 8. TAB 8: MOCK TEST — SINGLE PICKER, 1-ROW SKILLS & COLLAPSIBLE TOOLS
  // ---------------------------------------------------------------------------
  function enhanceMockTest() {
    if (!isMobileViewport()) return;
    const mockTab = document.getElementById('tab-mocktest');
    if (!mockTab) return;

    // 8a. Single scrollable row for 5 skill tabs (Reading/Listening/Writing/Speaking/TRF)
    const skillBtn = Array.from(mockTab.querySelectorAll('button')).find(b => /Reading\s*\(60/i.test(b.textContent || ''));
    if (skillBtn && skillBtn.parentElement) {
      skillBtn.parentElement.classList.add('v86-mock-skill-tabs');
    }

    // 8b. Shorten Passage button labels cleanly so P1/P2/P3 fit 1 horizontal row
    const passWrap = document.getElementById('mockReadingPassageBtns');
    if (passWrap) {
      passWrap.querySelectorAll('button').forEach(b => {
        if (/Passage\s*1/i.test(b.textContent)) b.textContent = 'P1 (1–14)';
        else if (/Passage\s*2/i.test(b.textContent)) b.textContent = 'P2 (15–27)';
        else if (/Passage\s*3/i.test(b.textContent)) b.textContent = 'P3 (28–40)';
      });
    }

    // 8c. Collapse Mock Reading secondary tools (Bôi vàng, A-, Giấy ấm, Nộp bài) behind 1 toggle
    const mockRead = document.getElementById('mockReadingView');
    const toolbar = mockRead ? mockRead.children[0] : null;
    if (toolbar && !toolbar.dataset.v86ToolsWrapped) {
      const toolsRow = toolbar.children[1];
      if (toolsRow) {
        toolbar.dataset.v86ToolsWrapped = '1';
        toolsRow.classList.add('v86-mock-tools-collapsed');

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.id = 'v86MockToolsToggleBtn';
        toggleBtn.textContent = 'Công cụ & Nộp bài ▾';
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.style.cssText =
          'width:100%;min-height:34px;padding:5px 10px;border-radius:8px;border:1px solid var(--cl-hairline,#e6dfd8);' +
          'background:var(--cl-canvas,#faf9f5);color:var(--cl-muted,#6c6a64);font-size:12.5px;font-weight:500;' +
          'display:flex;align-items:center;justify-content:center;gap:6px;';
        toggleBtn.addEventListener('click', () => {
          const collapsed = toolsRow.classList.toggle('v86-mock-tools-collapsed');
          toggleBtn.setAttribute('aria-expanded', String(!collapsed));
          toggleBtn.textContent = collapsed ? 'Công cụ & Nộp bài ▾' : 'Thu gọn công cụ ▴';
        });
        toolbar.insertBefore(toggleBtn, toolsRow);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 9. TAB 9: ERROR LOG
  // ---------------------------------------------------------------------------
  function enhanceErrorLog() {
    if (!isMobileViewport()) return;
    const errTab = document.getElementById('tab-errorlog');
    if (!errTab) return;
    errTab.querySelectorAll('button').forEach(btn => {
      const txt = (btn.textContent || '').trim();
      if (/Ôn\s+0\s+lỗi|Review\s+0\s+due/i.test(txt)) btn.classList.add('v85-due-zero');
      else if (/Ôn\s+[1-9]\d*\s+lỗi|Review\s+[1-9]\d*\s+due/i.test(txt)) btn.classList.remove('v85-due-zero');
    });
  }

  // ---------------------------------------------------------------------------
  // ORCHESTRATOR
  // ---------------------------------------------------------------------------
  function runAll() {
    try { fixBottomNavAndMoreSheet(); } catch (_) {}
    try { enhanceDashboard(); } catch (_) {}
    try { enhanceVocab(); } catch (_) {}
    try { enhanceGrammar(); } catch (_) {}
    try { enhanceReading(); } catch (_) {}
    try { enhanceListening(); } catch (_) {}
    try { enhanceWritingAndSpeaking(); } catch (_) {}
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
