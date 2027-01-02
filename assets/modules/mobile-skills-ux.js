
/* ==================== v791MobilePhase1Suite ==================== */
(function () {
  if (window.__V791_MOBILE_P1_INIT__) return;
  window.__V791_MOBILE_P1_INIT__ = true;

  const TAB_TITLES = {
    dashboard: 'Tổng quan',
    vocab: 'Từ vựng',
    grammar: 'Ngữ pháp',
    reading: 'Reading',
    listening: 'Listening',
    writing: 'Writing',
    speaking: 'Speaking',
    mocktest: 'Thi thử',
    errorlog: 'Sổ lỗi',
    handbook: 'Cẩm nang'
  };

  const MORE_TABS_NORMAL = new Set(['grammar', 'writing', 'speaking', 'mocktest', 'errorlog', 'handbook']);
  const MORE_TABS_FMODE = new Set(['errorlog', 'handbook']);

  function isMobileViewport() {
    return (document.body && document.body.getAttribute('data-layout') === 'iphone') ||
      Boolean(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
  }

  function getActiveTabId() {
    const activePanel = document.querySelector('.tab-panel.active');
    if (activePanel && activePanel.id && activePanel.id.startsWith('tab-')) {
      return activePanel.id.replace('tab-', '');
    }
    return 'dashboard';
  }

  function syncMobileNavState() {
    const activeTab = getActiveTabId();
    const isFmode = document.body.classList.contains('foundation-mode-v728');

    // Update compact header title
    const titleEl = document.getElementById('mobileCurrentTabTitle');
    if (titleEl) {
      titleEl.textContent = (isFmode && activeTab === 'dashboard')
        ? 'Lộ trình'
        : (TAB_TITLES[activeTab] || 'Tổng quan');
    }

    // Highlight active tab in bottom nav
    const navBtns = document.querySelectorAll('#iphoneBottomNav .ios-tab-btn');
    navBtns.forEach(btn => btn.classList.remove('v791-nav-active'));

    const moreSet = isFmode ? MORE_TABS_FMODE : MORE_TABS_NORMAL;
    const lsBtnVisible = (() => {
      const ls = document.getElementById('iosFmodeListenSpeakBtn');
      return ls && getComputedStyle(ls).display !== 'none';
    })();
    if (lsBtnVisible && (activeTab === 'listening' || activeTab === 'speaking')) {
      const lsBtn = document.getElementById('iosFmodeListenSpeakBtn');
      if (lsBtn) lsBtn.classList.add('v791-nav-active');
    } else if (moreSet.has(activeTab)) {
      const moreBtn = document.getElementById('iosMoreDrawerBtn');
      if (moreBtn) moreBtn.classList.add('v791-nav-active');
    } else {
      const matchBtn = document.querySelector('#iphoneBottomNav .ios-tab-btn[data-tab="' + activeTab + '"]');
      const matchVisible = matchBtn && getComputedStyle(matchBtn).display !== 'none';
      if (matchVisible) {
        matchBtn.classList.add('v791-nav-active');
      } else {
        const moreBtn = document.getElementById('iosMoreDrawerBtn');
        if (moreBtn) moreBtn.classList.add('v791-nav-active');
      }
    }

    // Highlight active tile inside More Sheet
    document.querySelectorAll('#mobileMoreSheetV791 [data-sheet-tab]').forEach(tile => {
      tile.classList.toggle('is-active-tab', tile.dataset.sheetTab === activeTab);
    });

    // Sync error badge count from #navErrorBadge
    const srcBadge = document.getElementById('navErrorBadge');
    const sheetBadge = document.getElementById('sheetErrorBadge');
    const moreDot = document.getElementById('iosMoreErrorDot');
    if (srcBadge) {
      const count = parseInt(srcBadge.textContent || '0', 10) || 0;
      const show = count > 0 && !srcBadge.classList.contains('hidden');
      if (sheetBadge) {
        sheetBadge.textContent = String(count);
        sheetBadge.classList.toggle('hidden', !show);
      }
      if (moreDot) {
        moreDot.classList.toggle('hidden', !show);
      }
    }
  }

  function syncSheetTtsState() {
    let activeAccent = 'en-GB';
    const checked = document.querySelector('#floatingTtsAccentPopover .tts-accent-opt .tts-acc-check:not(.hidden)');
    if (checked && checked.closest('[data-tts-accent]')) {
      activeAccent = checked.closest('[data-tts-accent]').getAttribute('data-tts-accent') || 'en-GB';
    } else {
      try {
        const accSel = document.getElementById('vocabAccentSelect');
        const raw = (accSel && accSel.value) || localStorage.getItem('ielts_tts_accent') || localStorage.getItem('ttsAccent');
        if (raw) activeAccent = raw;
      } catch (e) {}
    }
    document.querySelectorAll('#mobileSheetTtsGroup [data-sheet-tts]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.sheetTts === activeAccent);
    });
  }

  function syncSheetLayoutState() {
    const activeLayout = document.body.getAttribute('data-layout') || 'web';
    document.querySelectorAll('#mobileSheetLayoutGroup [data-sheet-layout]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.sheetLayout === activeLayout);
    });
  }

  function syncThemeLabel() {
    const lbl = document.getElementById('sheetThemeLabel');
    const iconWrap = document.getElementById('sheetThemeIconWrap');
    const isDark = document.body.classList.contains('dark-mode') || document.documentElement.classList.contains('dark');
    if (lbl) {
      const isEnTheme = window.IeltsI18nV799 && typeof window.IeltsI18nV799.getLanguage === 'function' && window.IeltsI18nV799.getLanguage() === 'en';
      lbl.textContent = isDark ? (isEnTheme ? 'Light Mode' : 'Nền sáng') : (isEnTheme ? 'Dark Mode' : 'Nền tối');
    }
    if (iconWrap) {
      iconWrap.innerHTML = isDark
        ? '<i data-lucide="sun" class="w-4 h-4 text-amber-400 shrink-0"></i>'
        : '<i data-lucide="moon" class="w-4 h-4 text-slate-600 shrink-0"></i>';
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        try { window.lucide.createIcons({ nameAttr: 'data-lucide' }); } catch (e) {}
      }
    }
  }

  function openMoreSheet() {
    if (typeof window.closeIosReadingSheetV798 === 'function') window.closeIosReadingSheetV798();
    if (typeof window.closeIosListeningSheetV799 === 'function') window.closeIosListeningSheetV799();
    if (typeof window.closeVocabControlSheetV80 === 'function') window.closeVocabControlSheetV80();
    const sheet = document.getElementById('mobileMoreSheetV791');
    const backdrop = document.getElementById('v791SheetBackdrop');
    const btn = document.getElementById('iosMoreDrawerBtn');
    const utilMenu = document.getElementById('headerUtilityMenu');
    if (utilMenu && !utilMenu.classList.contains('hidden')) utilMenu.classList.add('hidden');
    syncMobileNavState();
    syncSheetLayoutState();
    syncSheetTtsState();
    syncThemeLabel();
    if (sheet) {
      sheet.classList.add('is-open');
      sheet.setAttribute('aria-hidden', 'false');
    }
    if (backdrop) backdrop.classList.add('is-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function closeAllSheets() {
    if (typeof window.closeIosReadingSheetV798 === 'function') window.closeIosReadingSheetV798();
    if (typeof window.closeIosListeningSheetV799 === 'function') window.closeIosListeningSheetV799();
    if (typeof window.closeVocabControlSheetV80 === 'function') window.closeVocabControlSheetV80();
    const sheet = document.getElementById('mobileMoreSheetV791');
    const backdrop = document.getElementById('v791SheetBackdrop');
    const btn = document.getElementById('iosMoreDrawerBtn');
    const utilMenu = document.getElementById('headerUtilityMenu');
    const utilBtn = document.getElementById('headerMoreMenuBtn');
    if (sheet) {
      sheet.classList.remove('is-open');
      sheet.setAttribute('aria-hidden', 'true');
    }
    if (utilMenu && !utilMenu.classList.contains('hidden')) {
      utilMenu.classList.add('hidden');
      if (utilBtn) utilBtn.setAttribute('aria-expanded', 'false');
    }
    if (backdrop) backdrop.classList.remove('is-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('v799-sheet-drag-lock');
  }
  window.closeAllMobileSheetsV791 = closeAllSheets;

  function bindPhase1Events() {
    const moreBtn = document.getElementById('iosMoreDrawerBtn');
    const closeBtn = document.getElementById('closeMobileMoreSheetBtn');
    const backdrop = document.getElementById('v791SheetBackdrop');
    const sheet = document.getElementById('mobileMoreSheetV791');

    if (moreBtn && !moreBtn.__v791Bound) {
      moreBtn.__v791Bound = true;
      moreBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (sheet && sheet.classList.contains('is-open')) {
          closeAllSheets();
        } else {
          openMoreSheet();
        }
      });
    }

    if (closeBtn && !closeBtn.__v791Bound) {
      closeBtn.__v791Bound = true;
      closeBtn.addEventListener('click', closeAllSheets);
    }

    if (backdrop && !backdrop.__v791Bound) {
      backdrop.__v791Bound = true;
      backdrop.addEventListener('click', closeAllSheets);
    }

    // Skill tiles inside More Sheet
    document.querySelectorAll('#mobileMoreSheetV791 [data-sheet-tab]').forEach(tile => {
      if (tile.__v791Bound) return;
      tile.__v791Bound = true;
      tile.addEventListener('click', () => {
        const tabId = tile.dataset.sheetTab;
        closeAllSheets();
        if (typeof window.switchTab === 'function') {
          window.switchTab(tabId);
        } else {
          const fallbackBtn = document.querySelector('#desktopNav [data-tab="' + tabId + '"]');
          if (fallbackBtn) fallbackBtn.click();
        }
        setTimeout(syncMobileNavState, 40);
      });
    });

    // Layout mode segmented buttons inside More Sheet (delegates to original .layout-mode-btn)
    document.querySelectorAll('#mobileSheetLayoutGroup [data-sheet-layout]').forEach(btn => {
      if (btn.__v799Bound) return;
      btn.__v799Bound = true;
      btn.addEventListener('click', () => {
        const mode = btn.dataset.sheetLayout;
        const origBtn = document.querySelector('#headerUtilityMenu .layout-mode-btn[data-layout-mode="' + mode + '"]');
        closeAllSheets();
        if (origBtn) {
          origBtn.click();
        } else {
          document.body.setAttribute('data-layout', mode);
          try { localStorage.setItem('ielts_layout_mode', mode); } catch (e) {}
        }
        setTimeout(syncSheetLayoutState, 20);
      });
    });

    // TTS accent pills inside More Sheet (delegates to original .tts-accent-opt buttons)
    document.querySelectorAll('#mobileSheetTtsGroup [data-sheet-tts]').forEach(pill => {
      if (pill.__v791Bound) return;
      pill.__v791Bound = true;
      pill.addEventListener('click', () => {
        const accent = pill.dataset.sheetTts;
        const origOpt = document.querySelector('#floatingTtsAccentPopover .tts-accent-opt[data-tts-accent="' + accent + '"]');
        if (origOpt) origOpt.click();
        setTimeout(syncSheetTtsState, 30);
      });
    });

    // Quick utility buttons inside More Sheet (delegates to original header buttons)
    document.querySelectorAll('#mobileMoreSheetV791 [data-sheet-action]').forEach(btn => {
      if (btn.__v791Bound) return;
      btn.__v791Bound = true;
      btn.addEventListener('click', () => {
        const act = btn.dataset.sheetAction;
        closeAllSheets();
        if (act === 'quicksearch') {
          if (typeof window.openQuickSearchV80 === 'function') window.openQuickSearchV80();
          return;
        }
        const map = {
          dict: 'openDictBtn',
          theme: 'themeToggleBtn',
          cloud: 'openCloudSyncBtn',
          guide: 'openHelpGuideBtnV756'
        };
        const target = document.getElementById(map[act]);
        if (target) target.click();
      });
    });

    // Sync backdrop & portal #headerUtilityMenu to document.body on mobile (escapes header backdrop-filter/z-40 stacking context)
    const utilMenu = document.getElementById('headerUtilityMenu');
    if (utilMenu && !utilMenu.__v791Observed) {
      utilMenu.__v791Observed = true;
      const utilOrigParent = utilMenu.parentNode;
      const utilOrigNext = utilMenu.nextSibling;
      const syncUtilPortal = () => {
        const mobile = isMobileViewport();
        const isOpen = !utilMenu.classList.contains('hidden');
        if (mobile && isOpen) {
          if (utilMenu.parentNode !== document.body) document.body.appendChild(utilMenu);
        } else if (utilOrigParent && utilMenu.parentNode !== utilOrigParent) {
          if (utilOrigNext && utilOrigNext.parentNode === utilOrigParent) utilOrigParent.insertBefore(utilMenu, utilOrigNext);
          else utilOrigParent.appendChild(utilMenu);
        }
      };
      // Add drag handle at top of #headerUtilityMenu for mobile bottom sheet feel
      if (!utilMenu.querySelector('.v791-util-handle')) {
        const h = document.createElement('div');
        h.className = 'v791-sheet-handle v791-util-handle md:hidden';
        utilMenu.prepend(h);
      }
      const mo = new MutationObserver(() => {
        syncUtilPortal();
        if (!isMobileViewport()) return;
        const isOpen = !utilMenu.classList.contains('hidden');
        if (isOpen) {
          const moreSheet = document.getElementById('mobileMoreSheetV791');
          if (moreSheet) moreSheet.classList.remove('is-open');
          if (backdrop) backdrop.classList.add('is-open');
        } else {
          const moreSheet = document.getElementById('mobileMoreSheetV791');
          if (!moreSheet || !moreSheet.classList.contains('is-open')) {
            if (backdrop) backdrop.classList.remove('is-open');
          }
        }
      });
      mo.observe(utilMenu, { attributes: true, attributeFilter: ['class'] });
      window.addEventListener('resize', syncUtilPortal);
    }

    if (!window.__v791DocListenersBound) {
      window.__v791DocListenersBound = true;
    // Close sheets on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllSheets();
    });

    // Auto-hide bottom nav when virtual keyboard is open on mobile
    const isTextInput = (el) => {
      if (!el || !el.tagName) return false;
      const tag = el.tagName.toUpperCase();
      if (tag === 'TEXTAREA') return true;
      if (tag === 'INPUT') {
        const t = (el.type || 'text').toLowerCase();
        return !['checkbox', 'radio', 'range', 'button', 'submit', 'reset', 'file', 'color'].includes(t);
      }
      return Boolean(el.isContentEditable);
    };
    document.addEventListener('focusin', (e) => {
      if (isMobileViewport() && isTextInput(e.target)) {
        document.body.classList.add('mobile-kb-open');
      }
    });
    document.addEventListener('focusout', () => {
      setTimeout(() => {
        if (!isTextInput(document.activeElement)) {
          document.body.classList.remove('mobile-kb-open');
        }
      }, 120);
    });

    // Sync active bottom nav state on any tab switch, programmatic navigation, or body class change
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-tab], #logoHomeBtn, #iosFmodeListenSpeakBtn, #iosFmodeGrammarBtn')) {
        setTimeout(syncMobileNavState, 40);
      }
    });

    if (!window.__v791TabBusBound) {
      window.__v791TabBusBound = true;
      window.addEventListener('ielts:tab:changed', () => syncMobileNavState());
      window.addEventListener('ielts:body:class', () => syncMobileNavState());
      window.addEventListener('hashchange', () => setTimeout(syncMobileNavState, 40));
    }
    }

    // Re-render lucide icons for our injected elements
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (e) {}
    }

    syncMobileNavState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindPhase1Events);
  } else {
    bindPhase1Events();
  }
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bindPhase1Events, 120), { once: true });
})();
;

/* ==================== v792MobilePhase2Suite ==================== */
(function () {
  if (window.__V792_MOBILE_P2_INIT__) return;
  window.__V792_MOBILE_P2_INIT__ = true;

  function isMobileViewport() {
    return (document.body && document.body.getAttribute('data-layout') === 'iphone') ||
      Boolean(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
  }

  // ==================== 1. READING MOBILE SPLIT TOGGLE & COLLAPSIBLE FILTER ====================
  function setReadingMobileView(view) {
    const grid = document.getElementById('readingSplitGrid');
    const bar = document.getElementById('readingMobileSplitBarV792');
    if (!grid) return;
    grid.setAttribute('data-mobile-view', view);
    if (bar) {
      bar.querySelectorAll('[data-rview]').forEach(btn => {
        const active = btn.dataset.rview === view;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
  }

  function updateReadingAnsweredCount() {
    const badge = document.getElementById('v792ReadAnsBadge');
    const container = document.getElementById('readingQuestionsContainer');
    if (!badge || !container) return;
    const inputs = container.querySelectorAll('input[type="text"], input[type="search"], select');
    const radios = new Set();
    let total = 0;
    let done = 0;
    inputs.forEach(el => {
      total++;
      if (String(el.value || '').trim() !== '') done++;
    });
    container.querySelectorAll('input[type="radio"]').forEach(r => {
      if (r.name) radios.add(r.name);
    });
    radios.forEach(name => {
      total++;
      if (container.querySelector('input[type="radio"][name="' + name.replace(/"/g, '\\"') + '"]:checked')) done++;
    });
    const cbGroups = new Map();
    container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      const key = cb.name || cb.getAttribute('data-qid') || cb.getAttribute('data-q') || (cb.closest('[data-qid]') && cb.closest('[data-qid]').getAttribute('data-qid')) || cb.id || '';
      if (!key) return;
      if (!cbGroups.has(key)) cbGroups.set(key, []);
      cbGroups.get(key).push(cb);
    });
    cbGroups.forEach(cbs => {
      total++;
      const minNeed = Math.max(1, parseInt(cbs[0].getAttribute('data-max-select') || cbs[0].getAttribute('data-max') || '1', 10) || 1);
      const checkedCount = cbs.filter(c => c.checked).length;
      if (checkedCount >= Math.min(minNeed, cbs.length)) done++;
    });
    badge.textContent = total > 0 ? (done + '/' + total) : '';
    badge.classList.toggle('hidden', total === 0);
  }

  function initReadingMobileControls() {
    const grid = document.getElementById('readingSplitGrid');
    if (!grid || document.getElementById('readingMobileSplitBarV792')) return;

    const bar = document.createElement('div');
    bar.id = 'readingMobileSplitBarV792';
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', 'Chuyển nhanh Bài đọc và Câu hỏi');
    bar.innerHTML =
      '<button type="button" data-rview="passage" class="v792-seg-btn is-active" aria-pressed="true">📖 Bài đọc</button>' +
      '<button type="button" data-rview="questions" class="v792-seg-btn" aria-pressed="false">❓ Câu hỏi <span id="v792ReadAnsBadge" class="hidden px-1.5 py-0.5 text-[10px] rounded-full bg-slate-900/15 font-extrabold"></span></button>' +
      '<button type="button" id="v792ReadFilterToggleBtn" class="v792-filter-toggle-btn" aria-expanded="false" aria-label="Mở bộ lọc bài đọc">⚙️ Lọc</button>';

    if (!grid.parentNode) return;
    grid.parentNode.insertBefore(bar, grid);
    setReadingMobileView('passage');

    // Collapse #readingFilterBar by default on mobile to keep passage above the fold
    const filterBar = document.getElementById('readingFilterBar');
    if (filterBar) filterBar.classList.add('v792-mobile-collapsed');

    bar.querySelectorAll('[data-rview]').forEach(btn => {
      btn.addEventListener('click', () => {
        setReadingMobileView(btn.dataset.rview);
        updateReadingAnsweredCount();
        bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    const filterBtn = document.getElementById('v792ReadFilterToggleBtn');
    if (filterBtn && filterBar) {
      filterBtn.addEventListener('click', () => {
        const collapsed = filterBar.classList.toggle('v792-mobile-collapsed');
        filterBtn.classList.toggle('is-open', !collapsed);
        filterBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    }

    // Track answered count on input/change inside Reading questions
    const qContainer = document.getElementById('readingQuestionsContainer');
    if (qContainer) {
      qContainer.addEventListener('input', updateReadingAnsweredCount);
      qContainer.addEventListener('change', updateReadingAnsweredCount);
      const qObs = new MutationObserver(updateReadingAnsweredCount);
      qObs.observe(qContainer, { childList: true, subtree: false });
    }

    // Smart Evidence Jump: if user taps evidence button while in Questions view on mobile, auto-switch to Passage view!
    document.addEventListener('click', (e) => {
      if (!isMobileViewport()) return;
      const evEl = e.target && e.target.closest && e.target.closest('[data-ev], [data-evidence-id], .evidence-jump-btn');
      if (!evEl) return;
      const tabRead = document.getElementById('tab-reading');
      if ((grid.contains(evEl) || (tabRead && tabRead.classList.contains('active'))) && grid.getAttribute('data-mobile-view') === 'questions') {
        setReadingMobileView('passage');
      }
    }, true);

    updateReadingAnsweredCount();
  }

  // ==================== 2. WRITING MOBILE SPLIT TOGGLE ====================
  function setWritingMobileView(view) {
    const grid = document.querySelector('#tab-writing .ielts-split-grid');
    const bar = document.getElementById('writingMobileSplitBarV792');
    if (!grid) return;
    grid.setAttribute('data-mobile-view', view);
    if (bar) {
      bar.querySelectorAll('[data-wview]').forEach(btn => {
        const active = btn.dataset.wview === view;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
  }

  function updateWritingWordBadge() {
    const badge = document.getElementById('v792WriteWordBadge');
    const ta = document.getElementById('writingTextarea');
    if (!badge || !ta) return;
    const txt = (ta.value || '').trim();
    const words = txt ? txt.split(/\s+/).length : 0;
    badge.textContent = words + ' từ';
  }

  function initWritingMobileControls() {
    const grid = document.querySelector('#tab-writing .ielts-split-grid');
    if (!grid || document.getElementById('writingMobileSplitBarV792')) return;

    const bar = document.createElement('div');
    bar.id = 'writingMobileSplitBarV792';
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', 'Chuyển nhanh Đề bài và Khung viết');
    bar.innerHTML =
      '<button type="button" data-wview="prompt" class="v792-seg-btn is-active" aria-pressed="true">📋 Đề bài &amp; Dàn ý</button>' +
      '<button type="button" data-wview="editor" class="v792-seg-btn" aria-pressed="false">✍️ Viết bài <span id="v792WriteWordBadge" class="px-1.5 py-0.5 text-[10px] rounded-full bg-slate-900/15 font-extrabold">0 từ</span></button>' +
      '<button type="button" id="v84WriteFilterToggleBtn" class="v792-filter-toggle-btn" aria-expanded="false" aria-label="Mở bộ lọc và đồng hồ Writing">⚙️ Lọc</button>';

    grid.parentNode.insertBefore(bar, grid);
    setWritingMobileView('prompt');

    const tabWriteEl = document.getElementById('tab-writing');
    if (tabWriteEl) tabWriteEl.classList.remove('v84-write-tools-open');
    const writeFilterBtn = document.getElementById('v84WriteFilterToggleBtn');
    if (writeFilterBtn && tabWriteEl) {
      writeFilterBtn.addEventListener('click', () => {
        const isOpen = tabWriteEl.classList.toggle('v84-write-tools-open');
        writeFilterBtn.classList.toggle('is-open', isOpen);
        writeFilterBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    bar.querySelectorAll('[data-wview]').forEach(btn => {
      btn.addEventListener('click', () => {
        setWritingMobileView(btn.dataset.wview);
        updateWritingWordBadge();
        bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    const ta = document.getElementById('writingTextarea');
    if (ta) {
      ta.addEventListener('input', updateWritingWordBadge);
      ta.addEventListener('change', updateWritingWordBadge);
    }
    const tabWrite = document.getElementById('tab-writing');
    if (tabWrite && !tabWrite.__v792WcBound) {
      tabWrite.__v792WcBound = true;
      tabWrite.addEventListener('change', () => setTimeout(updateWritingWordBadge, 50));
      tabWrite.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('button')) {
          setTimeout(updateWritingWordBadge, 60);
        }
      });
    }
    updateWritingWordBadge();
  }

  // ==================== 3. STICKY LISTENING MINI AUDIO PLAYER ====================
  function syncListeningMiniPlayer() {
    const mini = document.getElementById('mobileListeningMiniBarV792');
    const tabListen = document.getElementById('tab-listening');
    const fullPlayer = document.getElementById('listeningStickyPlayerBar');
    if (!mini) return;

    const inListeningTab = Boolean(tabListen && tabListen.classList.contains('active'));
    const fullPlayerVisibleInDom = Boolean(fullPlayer && fullPlayer.offsetParent !== null);
    const fullScrolledOff = fullPlayer ? (fullPlayer.getBoundingClientRect().bottom < 64) : false;
    const shouldShow = isMobileViewport() && inListeningTab && fullPlayerVisibleInDom && fullScrolledOff && !document.body.classList.contains('foundation-mode-v728');

    mini.classList.toggle('is-visible', shouldShow);
    document.body.classList.toggle('v792-mini-player-shown', shouldShow);
    if (!shouldShow) return;

    // Sync Play/Pause state from active HTML5 MP3 audioEl OR legacy #listenPauseBtn
    const pauseBtn = document.getElementById('listenPauseBtn');
    const audioEl = document.getElementById('customListenAudioEl');
    const miniPlayPause = document.getElementById('v792MiniPlayPauseBtn');
    const mp3Playing = Boolean(audioEl && audioEl.src && !audioEl.paused && !audioEl.ended);
    const isPlaying = mp3Playing || Boolean(pauseBtn && !pauseBtn.classList.contains('hidden'));
    if (miniPlayPause) {
      miniPlayPause.textContent = isPlaying ? '⏸' : '▶';
      miniPlayPause.setAttribute('aria-label', isPlaying ? 'Tạm dừng' : 'Phát âm thanh');
    }

    // Sync status, turn counter, progress bar width, speed
    const statusSrc = document.getElementById('listeningStatusBadge');
    const turnSrc = document.getElementById('listeningTurnCounter');
    const progSrc = document.getElementById('listeningProgressBar');
    const speedSrc = document.getElementById('listenSpeedSelect');

    const miniStatus = document.getElementById('v792MiniStatusTxt');
    const miniTurn = document.getElementById('v792MiniTurnTxt');
    const miniProg = document.getElementById('v792MiniProgFill');
    const miniSpeed = document.getElementById('v792MiniSpeedBtn');

    if (miniStatus && statusSrc) miniStatus.textContent = statusSrc.textContent.trim() || 'Sẵn sàng';
    if (miniTurn && turnSrc) miniTurn.textContent = turnSrc.textContent.trim() || '0 / 0 lượt';
    if (miniProg && progSrc) miniProg.style.width = progSrc.style.width || '0%';
    if (miniSpeed && speedSrc) {
      const val = speedSrc.value || '1';
      miniSpeed.textContent = (String(val).endsWith('x') ? val : val + 'x');
    }
  }

  window.syncListeningMiniPlayerV90 = syncListeningMiniPlayer;

  function initListeningMiniPlayer() {
    if (!window.__v82ListenMiniScroll) {
      window.__v82ListenMiniScroll = true;
      window.addEventListener('scroll', syncListeningMiniPlayer, { passive: true });
    }
    const playPauseBtn = document.getElementById('v792MiniPlayPauseBtn');
    const rewindBtn = document.getElementById('v792MiniRewindBtn');
    const speedBtn = document.getElementById('v792MiniSpeedBtn');
    const topBtn = document.getElementById('v792MiniTopBtn');

    if (playPauseBtn && !playPauseBtn.__v792Bound) {
      playPauseBtn.__v792Bound = true;
      playPauseBtn.addEventListener('click', () => {
        const audioEl = document.getElementById('customListenAudioEl');
        const pauseSrc = document.getElementById('listenPauseBtn');
        const playSrc = document.getElementById('listenPlayBtn');
        if (audioEl && audioEl.src && (audioEl.dataset.source === 'v90-offline' || audioEl.dataset.source === 'v90-cloud')) {
          if (playSrc) playSrc.click();
          else if (!audioEl.paused) audioEl.pause();
          else audioEl.play().catch(() => {});
          setTimeout(syncListeningMiniPlayer, 40);
          return;
        }
        const isPlaying = Boolean(pauseSrc && !pauseSrc.classList.contains('hidden'));
        if (isPlaying && pauseSrc) pauseSrc.click();
        else if (playSrc) playSrc.click();
        setTimeout(syncListeningMiniPlayer, 40);
      });
    }

    if (rewindBtn && !rewindBtn.__v792Bound) {
      rewindBtn.__v792Bound = true;
      rewindBtn.addEventListener('click', () => {
        const src = document.getElementById('listenRewindBtn');
        if (src) src.click();
      });
    }

    if (speedBtn && !speedBtn.__v792Bound) {
      speedBtn.__v792Bound = true;
      speedBtn.addEventListener('click', () => {
        const sel = document.getElementById('listenSpeedSelect');
        if (!sel || !sel.options || sel.options.length === 0) return;
        sel.selectedIndex = (sel.selectedIndex + 1) % sel.options.length;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        setTimeout(syncListeningMiniPlayer, 30);
      });
    }

    if (topBtn && !topBtn.__v792Bound) {
      topBtn.__v792Bound = true;
      topBtn.addEventListener('click', () => {
        const fullPlayer = document.getElementById('listeningStickyPlayerBar');
        if (fullPlayer) fullPlayer.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    if (!window.__v792ListenObsBound) {
      window.__v792ListenObsBound = true;
    // Observe changes in listening player status/progress/tab activation (scoped to avoid subtree reflow storms)
    const mo = new MutationObserver(() => syncListeningMiniPlayer());
    const tabListenEl = document.getElementById('tab-listening');
    if (tabListenEl) mo.observe(tabListenEl, { attributes: true, attributeFilter: ['class'] });
    const smallTargets = [
      document.getElementById('listenPauseBtn'),
      document.getElementById('listeningStatusBadge'),
      document.getElementById('listeningTurnCounter'),
      document.getElementById('listeningProgressBar')
    ].filter(Boolean);
    smallTargets.forEach(el => mo.observe(el, { attributes: true, childList: true, characterData: true, subtree: true }));

    const speedSrc = document.getElementById('listenSpeedSelect');
    if (speedSrc && !speedSrc.__v792Bound) {
      speedSrc.__v792Bound = true;
      speedSrc.addEventListener('change', syncListeningMiniPlayer);
    }

    window.addEventListener('resize', syncListeningMiniPlayer);
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-tab], [data-sheet-tab], #listeningModeTabs, #listeningV75SubTabs, #iosFmodeListenSpeakBtn')) {
        setTimeout(syncListeningMiniPlayer, 60);
      }
    });
    }

    syncListeningMiniPlayer();
  }

  function bootPhase2() {
    initReadingMobileControls();
    initWritingMobileControls();
    initListeningMiniPlayer();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPhase2);
  } else {
    bootPhase2();
  }
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bootPhase2, 160), { once: true });
})();
;

/* ==================== v793MobilePhase3Suite ==================== */
(function () {
  if (window.__V793_MOBILE_P3_INIT__) return;
  window.__V793_MOBILE_P3_INIT__ = true;

  function isMobileViewport() {
    return (document.body && document.body.getAttribute('data-layout') === 'iphone') ||
      Boolean(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
  }

  function isSwipeCapableContext() {
    const lay = document.body ? document.body.getAttribute('data-layout') : 'web';
    return isMobileViewport() || lay === 'ipad' || lay === 'iphone';
  }

  // ==================== 1. VOCAB FLASHCARD SWIPE GESTURES ====================
  function initVocabSwipeGestures() {
    const card = document.getElementById('vocabFlashcardBox');
    if (!card || card.__v793SwipeBound) return;
    card.__v793SwipeBound = true;

    // Inject visual stamp overlays
    if (!document.getElementById('v793SwipeStampRight')) {
      const rStamp = document.createElement('div');
      rStamp.id = 'v793SwipeStampRight';
      rStamp.className = 'v793-swipe-stamp';
      rStamp.textContent = '✓ ĐÃ THUỘC';
      card.appendChild(rStamp);

      const lStamp = document.createElement('div');
      lStamp.id = 'v793SwipeStampLeft';
      lStamp.className = 'v793-swipe-stamp';
      lStamp.textContent = '↺ HỌC LẠI';
      card.appendChild(lStamp);
    }

    // Inject subtle swipe hint pill right below #vocabCardTapArea
    const tapArea = document.getElementById('vocabCardTapArea');
    if (tapArea && !document.getElementById('v793VocabSwipeHint')) {
      const hint = document.createElement('div');
      hint.id = 'v793VocabSwipeHint';
      hint.textContent = '← Vuốt trái: Học lại  •  Chạm: Lật  •  Vuốt phải: Đã thuộc →';
      tapArea.insertAdjacentElement('afterend', hint);
    }

    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dy = 0;
    let tracking = false;
    let horizontalLocked = false;
    let isCommitting = false;
    let activeInputSource = null;
    const SWIPE_THRESHOLD = 80;

    function resetCardVisual() {
      card.classList.remove('is-swiping');
      card.style.transform = '';
      const rStamp = document.getElementById('v793SwipeStampRight');
      const lStamp = document.getElementById('v793SwipeStampLeft');
      if (rStamp) { rStamp.style.opacity = '0'; rStamp.style.transform = 'scale(0.85)'; }
      if (lStamp) { lStamp.style.opacity = '0'; lStamp.style.transform = 'scale(0.85)'; }
    }

    function commitSwipe(direction) {
      if (isCommitting) return;
      isCommitting = true;
      window.__v793JustSwipedAt = Date.now();
      card.classList.remove('is-swiping');
      card.style.transform = direction === 'right'
        ? 'translateX(120%) rotate(8deg)'
        : 'translateX(-120%) rotate(-8deg)';
      setTimeout(() => {
        try {
          if (direction === 'right') {
            const masteredBtn = card.querySelector('.srs-rate-btn[data-rate="mastered"]') || document.getElementById('nextCardBtn');
            if (masteredBtn) masteredBtn.click();
          } else {
            const againBtn = card.querySelector('.srs-rate-btn[data-rate="new"]') || document.getElementById('prevCardBtn');
            if (againBtn) againBtn.click();
          }
        } finally {
          resetCardVisual();
          isCommitting = false;
        }
      }, 150);
    }

    function beginSwipe(x, y, target, source) {
      if (isCommitting || !isSwipeCapableContext()) return;
      if (target && target.closest && target.closest('button, a, input, select, textarea')) return;
      startX = x;
      startY = y;
      dx = 0;
      dy = 0;
      tracking = true;
      horizontalLocked = false;
      activeInputSource = source;
    }

    function moveSwipe(x, y, source) {
      if (!tracking || activeInputSource !== source) return;
      dx = x - startX;
      dy = y - startY;

      if (!horizontalLocked) {
        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) {
          tracking = false;
          activeInputSource = null;
          resetCardVisual();
          return;
        }
        if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          horizontalLocked = true;
          card.classList.add('is-swiping');
        }
      }

      if (horizontalLocked) {
        const clamped = Math.max(-160, Math.min(160, dx));
        const rot = (clamped / 160) * 6;
        card.style.transform = 'translateX(' + clamped + 'px) rotate(' + rot.toFixed(2) + 'deg)';
        const ratio = Math.min(1, Math.abs(clamped) / SWIPE_THRESHOLD);
        const rStamp = document.getElementById('v793SwipeStampRight');
        const lStamp = document.getElementById('v793SwipeStampLeft');
        if (clamped > 20) {
          if (rStamp) { rStamp.style.opacity = String(ratio); rStamp.style.transform = 'scale(' + (0.85 + 0.15 * ratio).toFixed(2) + ')'; }
          if (lStamp) lStamp.style.opacity = '0';
        } else if (clamped < -20) {
          if (lStamp) { lStamp.style.opacity = String(ratio); lStamp.style.transform = 'scale(' + (0.85 + 0.15 * ratio).toFixed(2) + ')'; }
          if (rStamp) rStamp.style.opacity = '0';
        }
      }
    }

    function endSwipe(source) {
      if (!tracking || activeInputSource !== source) return;
      tracking = false;
      activeInputSource = null;
      if (horizontalLocked) {
        window.__v793JustSwipedAt = Date.now();
        if (dx >= SWIPE_THRESHOLD) {
          commitSwipe('right');
        } else if (dx <= -SWIPE_THRESHOLD) {
          commitSwipe('left');
        } else {
          resetCardVisual();
        }
      } else {
        resetCardVisual();
      }
      horizontalLocked = false;
    }

    card.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      beginSwipe(e.touches[0].clientX, e.touches[0].clientY, e.target, 'touch');
    }, { passive: true });
    card.addEventListener('touchmove', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      moveSwipe(e.touches[0].clientX, e.touches[0].clientY, 'touch');
    }, { passive: true });
    card.addEventListener('touchend', () => endSwipe('touch'), { passive: true });
    card.addEventListener('touchcancel', () => { tracking = false; activeInputSource = null; horizontalLocked = false; resetCardVisual(); }, { passive: true });

    // Pointer fallback for mouse/pen drag in mobile/iPad/iPhone layouts
    card.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      beginSwipe(e.clientX, e.clientY, e.target, 'pointer');
    });
    window.addEventListener('pointermove', (e) => {
      if (activeInputSource !== 'pointer') return;
      moveSwipe(e.clientX, e.clientY, 'pointer');
    });
    window.addEventListener('pointerup', () => endSwipe('pointer'));
    window.addEventListener('pointercancel', () => { if (activeInputSource === 'pointer') { tracking = false; activeInputSource = null; horizontalLocked = false; resetCardVisual(); } });

    // Expose programmatic helper for verification & accessibility
    window.__v793TriggerVocabSwipe = commitSwipe;
  }

  // ==================== 2. SPEAKING THUMB-ZONE BOTTOM MIC DOCK ====================
  function syncSpeakingDock() {
    const dock = document.getElementById('mobileSpeakingDockV793');
    const tabSpk = document.getElementById('tab-speaking');
    if (!dock) return;

    const ipaCard = document.getElementById('spkIpaCard');
    const inIpa = Boolean(ipaCard && !ipaCard.classList.contains('hidden'));
    const inSpeaking = Boolean(tabSpk && tabSpk.classList.contains('active'));
    const shouldShow = isMobileViewport() && inSpeaking && !inIpa;
    dock.classList.toggle('is-visible', shouldShow);
    document.body.classList.toggle('v793-spk-dock-shown', shouldShow);
    document.body.classList.toggle('v841-spk-in-ipa', inSpeaking && inIpa);
    if (!shouldShow) return;

    const stopBtn = document.getElementById('miniStopRecBtn');
    const isRec = Boolean(stopBtn && !stopBtn.classList.contains('hidden'));
    const micBtn = document.getElementById('v793DockMicBtn');
    if (micBtn) {
      micBtn.classList.toggle('is-recording', isRec);
      micBtn.textContent = isRec ? '⏹' : '🎙️';
      micBtn.setAttribute('aria-label', isRec ? 'Dừng ghi âm' : 'Bắt đầu ghi âm');
    }

    const statusSrc = document.getElementById('miniRecStatus');
    const statusDst = document.getElementById('v793DockRecStatus');
    if (statusSrc && statusDst) {
      const rawTxt = statusSrc.textContent.trim();
      statusDst.textContent = rawTxt.replace(' (Part 1/2/3)', '') || 'Sẵn sàng thu âm';
    }

    const timerSrc = document.getElementById('speakingTimerDisplay');
    const timerDst = document.getElementById('v793DockTimerVal');
    const timerBtn = document.getElementById('v793DockTimerBtn');
    if (timerSrc && timerDst) {
      timerDst.textContent = timerSrc.textContent.trim() || '01:00';
    }
    if (timerBtn) {
      const activeKey = window.__speakingTimerActiveKey || null;
      timerBtn.classList.toggle('is-running', Boolean(activeKey));
      timerBtn.title = activeKey ? 'Chạm để dừng đồng hồ' : 'Chạm để bắt đầu đồng hồ (Chuẩn bị 1:00 / Nói 2:00)';
    }

    const reviewBtn = document.getElementById('v793DockReviewBtn');
    if (reviewBtn) {
      const metricsBox = document.getElementById('speakingSpeechMetrics');
      const hasRec = Boolean(window.__hasSpeakingRecordingV841 || (metricsBox && !metricsBox.classList.contains('hidden')));
      reviewBtn.classList.toggle('has-recording', hasRec);
    }
  }

  function initSpeakingDock() {
    const micBtn = document.getElementById('v793DockMicBtn');
    const timerBtn = document.getElementById('v793DockTimerBtn');
    const reviewBtn = document.getElementById('v793DockReviewBtn');

    if (micBtn && !micBtn.__v793Bound) {
      micBtn.__v793Bound = true;
      micBtn.addEventListener('click', () => {
        const stopSrc = document.getElementById('miniStopRecBtn');
        const startSrc = document.getElementById('miniStartRecBtn');
        const isRec = Boolean(stopSrc && !stopSrc.classList.contains('hidden'));
        if (isRec && stopSrc) stopSrc.click();
        else if (startSrc) startSrc.click();
        setTimeout(syncSpeakingDock, 50);
      });
    }

    if (timerBtn && !timerBtn.__v793Bound) {
      timerBtn.__v793Bound = true;
      timerBtn.addEventListener('click', () => {
        const activeKey = window.__speakingTimerActiveKey || null;
        const prepBtn = document.getElementById('speakPrepBtn');
        const talkBtn = document.getElementById('speakTalkBtn');
        if (activeKey === 'prep' && prepBtn) prepBtn.click();
        else if (activeKey === 'talk' && talkBtn) talkBtn.click();
        else {
          const dispTxt = (document.getElementById('speakingTimerDisplay')?.textContent || '').trim();
          if (dispTxt === '01:00' && prepBtn) prepBtn.click();
          else if (talkBtn) talkBtn.click();
        }
        setTimeout(syncSpeakingDock, 50);
      });
    }

    if (reviewBtn && !reviewBtn.__v793Bound) {
      reviewBtn.__v793Bound = true;
      reviewBtn.addEventListener('click', () => {
        const metricsBox = document.getElementById('speakingSpeechMetrics');
        const audioEl = document.getElementById('speakingAudioPlayback');
        const hasAudio = Boolean(window.__hasSpeakingRecordingV841 || (audioEl && !audioEl.classList.contains('hidden')) || (metricsBox && !metricsBox.classList.contains('hidden')));
        if (!hasAudio) {
          if (typeof window.showToast === 'function') {
            window.showToast('Hãy bấm nút Mic đỏ để ghi âm bài nói trước khi chấm điểm AI!', 'info');
          }
          const micEl = document.getElementById('v793DockMicBtn');
          if (micEl) {
            micEl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 360 });
          }
          return;
        }
        const p2Card = document.getElementById('spkPart2Card');
        if (p2Card && p2Card.classList.contains('hidden')) {
          const allTabBtn = document.querySelector('.spk-part-tab[data-spk-part="all"]');
          if (allTabBtn) allTabBtn.click();
        }
        if (metricsBox) metricsBox.classList.remove('hidden');
        setTimeout(() => {
          const target = document.getElementById('speakingSpeechMetrics') || document.getElementById('aiGradeSpeakingBtn');
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      });
    }

    if (!window.__v793SpkObsBound) {
      window.__v793SpkObsBound = true;
    const mo = new MutationObserver(() => syncSpeakingDock());
    const tabSpkEl = document.getElementById('tab-speaking');
    if (tabSpkEl) mo.observe(tabSpkEl, { attributes: true, attributeFilter: ['class'] });
    const ipaEl = document.getElementById('spkIpaCard');
    if (ipaEl) mo.observe(ipaEl, { attributes: true, attributeFilter: ['class'] });
    const targets = [
      document.getElementById('miniStopRecBtn'),
      document.getElementById('miniRecStatus'),
      document.getElementById('speakingTimerDisplay')
    ].filter(Boolean);
    targets.forEach(el => mo.observe(el, { attributes: true, childList: true, characterData: true, subtree: true }));

    window.addEventListener('resize', syncSpeakingDock);
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-tab], [data-sheet-tab], #speakingPartTabs')) {
        setTimeout(syncSpeakingDock, 60);
      }
    });
    }

    syncSpeakingDock();
  }

  function bootPhase3() {
    initVocabSwipeGestures();
    initSpeakingDock();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPhase3);
  } else {
    bootPhase3();
  }
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bootPhase3, 180), { once: true });
})();
;

/* ==================== v795UxHandbookSuite ==================== */
(function () {
  'use strict';
  if (window.__V795_UX_HANDBOOK_INIT__) return;
  window.__V795_UX_HANDBOOK_INIT__ = true;

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ==================== PHASE 1: NEXT-STEP SESSION FLOW BAR ====================
  let lastDoneCountV795 = null;
  let nextBarTimerV795 = null;

  function getDoneCountV795() {
    const s = (typeof appState !== 'undefined' && appState) || window.appState || {};
    return s.completedItems && typeof s.completedItems === 'object' ? Object.keys(s.completedItems).length : 0;
  }

  function showNextStepBarV795() {
    const dashPanel = document.getElementById('tab-dashboard');
    if (dashPanel && dashPanel.classList.contains('active')) return;
    let bar = document.getElementById('v795NextStepBar');
    if (bar) bar.remove();
    bar = document.createElement('div');
    bar.id = 'v795NextStepBar';
    bar.setAttribute('role', 'status');
    bar.innerHTML =
      '<div class="min-w-0">' +
        '<div class="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wide">✓ Đã ghi nhận tiến độ</div>' +
        '<div class="text-xs font-bold text-slate-800 truncate">Sẵn sàng chuyển sang bước tiếp theo hôm nay?</div>' +
      '</div>' +
      '<div class="flex items-center gap-1.5 shrink-0">' +
        '<button type="button" id="v795GoNextPlanBtn" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">▶ Bước tiếp</button>' +
        '<button type="button" id="v795DismissNextBtn" class="w-7 h-7 rounded-lg text-slate-500 hover:bg-slate-100 font-bold text-xs" aria-label="Đóng">✕</button>' +
      '</div>';
    document.body.appendChild(bar);
    bar.querySelector('#v795DismissNextBtn').addEventListener('click', () => { clearTimeout(nextBarTimerV795); bar.remove(); });
    bar.querySelector('#v795GoNextPlanBtn').addEventListener('click', () => {
      clearTimeout(nextBarTimerV795);
      bar.remove();
      if (typeof window.switchTab === 'function') window.switchTab('dashboard');
      setTimeout(() => {
        const heroBtn = document.getElementById('v80HeroStartNowBtn');
        if (heroBtn) heroBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    });
    clearTimeout(nextBarTimerV795);
    nextBarTimerV795 = setTimeout(() => { if (bar && bar.parentNode) bar.remove(); }, 11000);
  }
  window.showNextStepBarV795 = showNextStepBarV795;

  function bootV795() {
    lastDoneCountV795 = getDoneCountV795();
  }

  window.addEventListener('ielts:v79-state-saved', () => {
    const cur = getDoneCountV795();
    if (lastDoneCountV795 !== null && cur > lastDoneCountV795) {
      showNextStepBarV795();
    }
    lastDoneCountV795 = cur;
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV795);
  else bootV795();
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV795, 220), { once: true });
})();
;

/* ==================== v796Phase3UxSuite ==================== */
(function () {
  'use strict';
  if (window.__V796_PHASE3_UX_INIT__) return;
  window.__V796_PHASE3_UX_INIT__ = true;

  const FOCUS_KEY = 'ielts_v796_focus_today';
  const getSt = () => {
    if (typeof appState !== 'undefined' && appState) return appState;
    if (window.appState) return window.appState;
    try {
      const raw = localStorage.getItem('ielts_mastery_state_v2');
      if (raw) return JSON.parse(raw) || {};
    } catch (e) {}
    return {};
  };

  // ==================== 1. SMART FOCUS MODE ON DASHBOARD TODAY ====================
  function isFocusTodayEnabled() {
    try {
      const saved = localStorage.getItem(FOCUS_KEY);
      if (saved === '1') return true;
      if (saved === '0') return false;
    } catch (e) {}
    return Boolean(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
  }

  function applyFocusTodayUI() {
    document.body.classList.add('v796-focus-today');
    const stack = document.getElementById('v79TodayStack');
    if (!stack) return;
    let bar = document.getElementById('v796FocusToggleBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'v796FocusToggleBar';
      stack.appendChild(bar);
    } else if (bar.parentNode === stack && stack.lastElementChild !== bar) {
      stack.appendChild(bar);
    }
    bar.innerHTML =
      '<span class="font-bold text-slate-600">' +
        '📊 Biểu đồ 4 kỹ năng, Check-in 2 tuần &amp; Nhật ký Input nằm tại tab Thống kê' +
      '</span>' +
      '<button type="button" id="v796GoStatsBtn" class="shrink-0 px-3 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-[11px] font-extrabold transition-colors">' +
        'Mở Thống kê →' +
      '</button>';
    const btn = bar.querySelector('#v796GoStatsBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        const stBtn = document.getElementById('dashSubStatsBtn');
        if (stBtn) stBtn.click();
      });
    }
  }
  window.applyFocusTodayV796 = applyFocusTodayUI;

  // ==================== 2. ACTIONABLE EMPTY STATE FOR ERROR LOG ====================
  function syncErrorLogEmptyGuide() {
    const list = document.getElementById('errorLogList');
    if (!list || !list.parentNode) return;
    const s = getSt();
    const errs = Array.isArray(s.errorLog) ? s.errorLog.filter(Boolean) : [];
    const hasRenderedErrs = Boolean(list.querySelector('button'));
    let box = document.getElementById('v796ErrorLogEmptyGuide');
    if (errs.length > 0 || hasRenderedErrs) {
      if (box) box.remove();
      return;
    }
    if (box) return;
    box = document.createElement('div');
    box.id = 'v796ErrorLogEmptyGuide';
    box.className = 'rounded-2xl border border-dashed border-rose-200 bg-rose-50/50 p-4 sm:p-5 space-y-3';
    box.innerHTML =
      '<div class="space-y-1">' +
        '<div class="text-xs font-extrabold uppercase tracking-wide text-rose-700">📕 Sổ lỗi SM-2 đang trống — sẵn sàng tự động ghi nhận</div>' +
        '<p class="text-xs text-slate-700 leading-relaxed">Mỗi câu bạn trả lời sai trong <strong>Reading</strong> hoặc <strong>Listening</strong> sẽ tự động lưu vào đây kèm lịch nhắc ôn 1–3–7–14 ngày. Bạn cũng có thể tự ghi lại lỗi Writing/Speaking thường mắc.</p>' +
      '</div>' +
      '<div class="flex flex-wrap gap-2">' +
        '<button type="button" id="v796ErrGoListenBtn" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">🎧 Làm 1 bài Listening ngay →</button>' +
        '<button type="button" id="v796ErrManualBtn" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold">✍️ Ghi thử 1 lỗi thủ công</button>' +
      '</div>';
    list.parentNode.insertBefore(box, list);
    box.querySelector('#v796ErrGoListenBtn').addEventListener('click', () => {
      if (typeof window.switchTab === 'function') window.switchTab('listening');
    });
    box.querySelector('#v796ErrManualBtn').addEventListener('click', () => {
      document.getElementById('openManualErrSrsBtn')?.click();
    });
  }

  // ==================== 3. SAVE & SYNC STATUS PILL (DESKTOP + MOBILE) ====================
  let lastSavedTimeStr = '';
  function formatHm(d) {
    const dt = d || new Date();
    return String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0');
  }
  function isCloudSignedIn() {
    try {
      const memberView = document.getElementById('cloudAuthMemberView');
      if (memberView && !memberView.classList.contains('hidden')) return true;
      const badge = document.getElementById('cloudSyncBadge') || document.getElementById('openCloudSyncBtn');
      const txt = badge ? (badge.getAttribute('title') || badge.textContent || '') : '';
      return /đã đăng nhập|đã kết nối|đồng bộ thành công|synced/i.test(txt) || Boolean(window.firebase && window.firebase.auth && window.firebase.auth().currentUser);
    } catch (e) { return false; }
  }
  function updateSaveStatusUI(justSaved) {
    if (justSaved) lastSavedTimeStr = formatHm(new Date());
    const offline = (typeof navigator !== 'undefined' && navigator.onLine === false);
    const cloud = !offline && isCloudSignedIn();
    const label = offline
      ? ('Offline • Đã lưu' + (lastSavedTimeStr ? ' (' + lastSavedTimeStr + ')' : ''))
      : (cloud
          ? ('Đã đồng bộ Cloud' + (lastSavedTimeStr ? ' • ' + lastSavedTimeStr : ''))
          : ('Đã lưu cục bộ' + (lastSavedTimeStr ? ' • ' + lastSavedTimeStr : '')));

    let pill = document.getElementById('v796SaveStatusPill');
    if (!pill) {
      const cloudBtn = document.getElementById('openCloudSyncBtn');
      if (cloudBtn && cloudBtn.parentNode) {
        pill = document.createElement('span');
        pill.id = 'v796SaveStatusPill';
        pill.title = 'Tiến độ học luôn được tự động lưu an toàn trên trình duyệt (và đồng bộ Cloud khi đăng nhập)';
        cloudBtn.parentNode.insertBefore(pill, cloudBtn);
      }
    }
    if (pill) {
      pill.classList.toggle('is-offline', offline);
      pill.innerHTML = '<span class="v796-save-dot" aria-hidden="true"></span><span>' + label + '</span>';
    }

    let mobRow = document.getElementById('v796MobileSaveStatus');
    const sheet = document.getElementById('mobileMoreSheetV791');
    if (sheet && !mobRow) {
      mobRow = document.createElement('div');
      mobRow.id = 'v796MobileSaveStatus';
      mobRow.className = 'mb-2.5 px-2.5 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 text-[11px] font-bold text-emerald-800 flex items-center gap-2';
      const firstGrid = document.getElementById('mobileMoreSkillsGrid');
      if (firstGrid && firstGrid.parentNode === sheet) sheet.insertBefore(mobRow, firstGrid);
    }
    if (mobRow) {
      mobRow.className = offline
        ? 'mb-2.5 px-2.5 py-1.5 rounded-xl border border-amber-200 bg-amber-50/80 text-[11px] font-bold text-amber-900 flex items-center gap-2'
        : 'mb-2.5 px-2.5 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 text-[11px] font-bold text-emerald-800 flex items-center gap-2';
      mobRow.innerHTML = '<span class="v796-save-dot" style="background:' + (offline ? '#f59e0b' : '#10b981') + '"></span><span>' + label + '</span>';
    }
  }

  let errListObsV796 = null;
  function attachErrorLogObserverV796() {
    const list = document.getElementById('errorLogList');
    if (list && !errListObsV796) {
      errListObsV796 = new MutationObserver(() => syncErrorLogEmptyGuide());
      errListObsV796.observe(list, { childList: true });
    }
    if (typeof window.renderErrorLog === 'function' && !window.renderErrorLog.__v796Wrapped) {
      const origRenderErr = window.renderErrorLog;
      const wrappedErr = function () {
        const r = origRenderErr.apply(this, arguments);
        syncErrorLogEmptyGuide();
        return r;
      };
      wrappedErr.__v796Wrapped = true;
      window.renderErrorLog = wrappedErr;
    }
  }

  function bootV796() {
    applyFocusTodayUI();
    syncErrorLogEmptyGuide();
    attachErrorLogObserverV796();
    updateSaveStatusUI(false);
    if (typeof window.refreshTodayV79 === 'function' && !window.refreshTodayV79.__v796) {
      const orig = window.refreshTodayV79;
      const wrapped = function () {
        const r = orig.apply(this, arguments);
        setTimeout(applyFocusTodayUI, 40);
        return r;
      };
      wrapped.__v796 = true;
      window.refreshTodayV79 = wrapped;
    }
  }

  window.addEventListener('ielts:v79-state-saved', () => {
    updateSaveStatusUI(true);
    syncErrorLogEmptyGuide();
  });
  if (window.IeltsEventBus && typeof window.IeltsEventBus.on === 'function') {
    window.IeltsEventBus.on('state:saved', () => {
      updateSaveStatusUI(true);
      syncErrorLogEmptyGuide();
    });
  }
  window.addEventListener('online', () => updateSaveStatusUI(false));
  window.addEventListener('offline', () => updateSaveStatusUI(false));
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('[data-tab="errorlog"], [data-sheet-tab="errorlog"]')) {
      setTimeout(syncErrorLogEmptyGuide, 120);
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV796);
  else bootV796();
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV796, 360), { once: true });
})();
;

/* ==================== v797Phase4ArchitectureSuite ==================== */
(function () {
  'use strict';
  if (window.__V797_PHASE4_ARCH_INIT__) return;
  window.__V797_PHASE4_ARCH_INIT__ = true;

  // ==================== STANDARDIZED INTERNAL EVENT BUS ====================
  const listeners = new Map();
  const emitCounts = {};

  const bus = {
    version: '79.7',
    on(event, fn) {
      if (!event || typeof fn !== 'function') return () => {};
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(fn);
      return () => bus.off(event, fn);
    },
    off(event, fn) {
      const set = listeners.get(event);
      if (set) set.delete(fn);
    },
    once(event, fn) {
      if (typeof fn !== 'function') return () => {};
      const wrapper = (detail) => { bus.off(event, wrapper); fn(detail); };
      return bus.on(event, wrapper);
    },
    emit(event, detail) {
      emitCounts[event] = (emitCounts[event] || 0) + 1;
      const set = listeners.get(event);
      if (set) {
        for (const fn of Array.from(set)) {
          try { fn(detail); } catch (err) { console.warn('[IeltsEventBus]', event, err); }
        }
      }
      try {
        window.dispatchEvent(new CustomEvent('ielts:' + event, { detail: detail || {} }));
      } catch (e) {}
    },
    stats() {
      const counts = {};
      listeners.forEach((set, k) => { counts[k] = set.size; });
      return { version: bus.version, listeners: counts, emitted: { ...emitCounts } };
    }
  };
  window.IeltsEventBus = bus;

  function getActivePanelIdV797() {
    const activePanel = document.querySelector('main .tab-panel.active');
    return activePanel && activePanel.id ? activePanel.id.replace(/^tab-/, '') : 'dashboard';
  }

  let currentTabId = getActivePanelIdV797();
  let currentTier = document.body.classList.contains('foundation-mode-v728')
    ? 'foundation'
    : (document.body.classList.contains('bridge-mode-v75') ? 'bridge' : 'full');

  function syncActiveTabFromDomV797(explicitNextId) {
    const nextTabId = explicitNextId || getActivePanelIdV797();
    if (nextTabId && nextTabId !== currentTabId) {
      const prevTabId = currentTabId;
      currentTabId = nextTabId;
      bus.emit('tab:changed', { tabId: nextTabId, prevTabId });
    }
  }

  function wireCoreHooks() {
    if (typeof window.switchTab === 'function' && !window.switchTab.__v797Bus) {
      const origSwitch = window.switchTab;
      const wrapped = function (tabId) {
        const prevTabId = getActivePanelIdV797() || currentTabId;
        currentTabId = prevTabId;
        const r = origSwitch.apply(this, arguments);
        const resolvedId = getActivePanelIdV797() || tabId;
        if (resolvedId && resolvedId !== prevTabId) {
          currentTabId = resolvedId;
          bus.emit('tab:changed', { tabId: resolvedId, prevTabId });
        }
        return r;
      };
      Object.keys(origSwitch).forEach(k => { try { wrapped[k] = origSwitch[k]; } catch (e) {} });
      wrapped.__v797Bus = true;
      window.switchTab = wrapped;
    }

    if (typeof window.refreshTodayV79 === 'function' && !window.refreshTodayV79.__v797Bus) {
      const origRefresh = window.refreshTodayV79;
      const wrapped = function () {
        const r = origRefresh.apply(this, arguments);
        bus.emit('dashboard:refreshed', { at: Date.now() });
        return r;
      };
      Object.keys(origRefresh).forEach(k => { try { wrapped[k] = origRefresh[k]; } catch (e) {} });
      wrapped.__v797Bus = true;
      window.refreshTodayV79 = wrapped;
    }

    const mainEl = document.querySelector('main');
    if (mainEl && !mainEl.__v797TabObs) {
      mainEl.__v797TabObs = true;
      new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.target && m.target.classList && m.target.classList.contains('tab-panel') && m.target.classList.contains('active')) {
            syncActiveTabFromDomV797(m.target.id ? m.target.id.replace(/^tab-/, '') : '');
            break;
          }
        }
      }).observe(mainEl, { attributes: true, attributeFilter: ['class'], subtree: true });
    }
  }

  window.addEventListener('ielts:v79-state-saved', () => {
    bus.emit('state:saved', { at: Date.now() });
  });

  let lastBodyClassV797 = document.body ? document.body.className : '';
  const tierObs = new MutationObserver(() => {
    const curCls = document.body ? document.body.className : '';
    if (curCls !== lastBodyClassV797) {
      lastBodyClassV797 = curCls;
      bus.emit('body:class', { className: curCls });
    }
    const nextTier = document.body.classList.contains('foundation-mode-v728')
      ? 'foundation'
      : (document.body.classList.contains('bridge-mode-v75') ? 'bridge' : 'full');
    if (nextTier !== currentTier) {
      const prevTier = currentTier;
      currentTier = nextTier;
      bus.emit('tier:changed', { tier: nextTier, prevTier });
    }
  });
  tierObs.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  let appReadyEmitted = false;
  function bootV797() {
    wireCoreHooks();
    syncActiveTabFromDomV797();
    if (!appReadyEmitted) {
      appReadyEmitted = true;
      bus.emit('app:ready', { version: bus.version, tier: currentTier });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV797);
  else bootV797();
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV797, 420), { once: true });
})();
;

/* ==================== v798IosReadingSuite ==================== */
(function () {
  'use strict';
  if (window.__V798_IOS_READING_INIT__) return;
  window.__V798_IOS_READING_INIT__ = true;

  const isMob = () => Boolean(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
  let bandOrigParent = null, bandOrigNext = null;
  let typeOrigParent = null, typeOrigNext = null;

  function portalFilterSelects(intoSheet) {
    const bandSel = document.getElementById('rFilterBandSelect');
    const typeSel = document.getElementById('rFilterTypeSelect');
    const mount = document.getElementById('v798SheetFilterMount');
    if (!bandSel || !typeSel || !mount) return;
    if (!bandOrigParent) { bandOrigParent = bandSel.parentNode; bandOrigNext = bandSel.nextSibling; }
    if (!typeOrigParent) { typeOrigParent = typeSel.parentNode; typeOrigNext = typeSel.nextSibling; }

    if (intoSheet && isMob()) {
      if (bandSel.parentNode !== mount) mount.appendChild(bandSel);
      if (typeSel.parentNode !== mount) mount.appendChild(typeSel);
    } else {
      if (bandOrigParent && bandSel.parentNode !== bandOrigParent) {
        if (bandOrigNext && bandOrigNext.parentNode === bandOrigParent) bandOrigParent.insertBefore(bandSel, bandOrigNext);
        else bandOrigParent.appendChild(bandSel);
      }
      if (typeOrigParent && typeSel.parentNode !== typeOrigParent) {
        if (typeOrigNext && typeOrigNext.parentNode === typeOrigParent) typeOrigParent.insertBefore(typeSel, typeOrigNext);
        else typeOrigParent.appendChild(typeSel);
      }
    }
  }

  function syncSheetModeActive() {
    const activeOrig = document.querySelector('#readingModeTabs .r-mode-btn.bg-brand-600, #readingModeTabs .r-mode-btn.active');
    const mode = activeOrig ? (activeOrig.getAttribute('data-rmode') || 'exam') : 'exam';
    document.querySelectorAll('#v798SheetModesGrid [data-v798-rmode]').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-v798-rmode') === mode);
    });
    // Sync return bar when workspace is hidden (Drills or Analytics room)
    const ws = document.getElementById('readingWorkspaceRoom');
    const retBar = document.getElementById('v798ReadModeReturnBar');
    if (retBar && ws) {
      const wsHidden = ws.classList.contains('hidden');
      retBar.classList.toggle('is-visible', wsHidden);
      const lbl = retBar.querySelector('#v798RetModeLbl');
      if (lbl) {
        const isEn = window.IeltsI18nV799 && typeof window.IeltsI18nV799.getLanguage === 'function' && window.IeltsI18nV799.getLanguage() === 'en';
        lbl.textContent = mode === 'drills'
          ? (isEn ? '⚡ Mode: Topic Drills' : '⚡ Đang ở: Luyện chuyên đề (Drills)')
          : (mode === 'analytics' ? (isEn ? '📊 Mode: Post-Test Analytics' : '📊 Đang ở: Hậu kiểm & Thống kê') : '📖 Reading');
      }
    }
  }

  function syncSheetToggleStates() {
    const sheet = document.getElementById('v798ReadControlSheet');
    if (!sheet) return;
    const stateMap = {
      toggleGuidedChunksBtn: () => {
        const el = document.getElementById('toggleGuidedChunksBtn');
        return Boolean(el && el.textContent && el.textContent.includes('✓'));
      },
      toggleGuidedGlossBtn: () => {
        const el = document.getElementById('toggleGuidedGlossBtn');
        return Boolean(el && el.textContent && el.textContent.includes('✓'));
      },
      toggleReadingViBtn: () => {
        const el = document.getElementById('toggleReadingViBtn');
        return Boolean(el && el.textContent && (el.textContent.includes('Ẩn') || el.textContent.includes('Hide')));
      },
      readingFocusModeBtn: () => document.body.classList.contains('reading-focus-mode'),
      toggleReadingNotesBtn: () => {
        const el = document.getElementById('toggleReadingNotesBtn');
        return Boolean((el && el.textContent && (el.textContent.includes('Ẩn') || el.textContent.includes('Hide'))) || document.querySelector('.reading-para-note:not(.hidden)'));
      },
      readingSkim90Btn: () => {
        const b = document.getElementById('readingSkimBanner');
        return Boolean(b && !b.classList.contains('hidden'));
      },
      clearHighlightsBtn: () => false
    };
    sheet.querySelectorAll('[data-v798-click]').forEach(btn => {
      const id = btn.getAttribute('data-v798-click');
      const on = typeof stateMap[id] === 'function' ? stateMap[id]() : false;
      btn.classList.toggle('is-active', on);
      if (id !== 'clearHighlightsBtn') btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const selStateMap = {
      '.r-sepia-toggle-btn': () => Boolean(document.querySelector('.r-sepia-toggle-btn.bg-amber-600'))
    };
    sheet.querySelectorAll('[data-v798-sel]').forEach(btn => {
      const sel = btn.getAttribute('data-v798-sel');
      if (typeof selStateMap[sel] === 'function') {
        const on = selStateMap[sel]();
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
    const openBtn = document.getElementById('v798ReadSheetOpenBtn');
    if (openBtn) {
      const bandVal = document.getElementById('rFilterBandSelect')?.value || 'all';
      const typeVal = document.getElementById('rFilterTypeSelect')?.value || 'all';
      const hasCustom = bandVal !== 'all' || typeVal !== 'all' || stateMap.readingFocusModeBtn() || stateMap.toggleReadingViBtn();
      openBtn.classList.toggle('is-active', hasCustom);
    }
  }

  function openReadSheet() {
    // Ensure mutual exclusion with More Sheet, Listening Sheet, and Utility Menu
    const moreSheet = document.getElementById('mobileMoreSheetV791');
    const moreBd = document.getElementById('v791SheetBackdrop');
    if (moreSheet) { moreSheet.classList.remove('is-open'); moreSheet.setAttribute('aria-hidden', 'true'); }
    if (moreBd) moreBd.classList.remove('is-open');
    document.getElementById('iosMoreDrawerBtn')?.setAttribute('aria-expanded', 'false');
    if (typeof window.closeIosListeningSheetV799 === 'function') window.closeIosListeningSheetV799();
    const utilMenu = document.getElementById('headerUtilityMenu');
    if (utilMenu) utilMenu.classList.add('hidden');

    const sheet = document.getElementById('v798ReadControlSheet');
    const bd = document.getElementById('v798ReadSheetBackdrop');
    portalFilterSelects(true);
    syncSheetModeActive();
    syncSheetToggleStates();
    if (sheet) { sheet.classList.add('is-open'); sheet.setAttribute('aria-hidden', 'false'); }
    if (bd) bd.classList.add('is-open');
  }

  function closeReadSheet() {
    const sheet = document.getElementById('v798ReadControlSheet');
    const bd = document.getElementById('v798ReadSheetBackdrop');
    if (sheet) { sheet.classList.remove('is-open'); sheet.setAttribute('aria-hidden', 'true'); }
    if (bd) bd.classList.remove('is-open');
    portalFilterSelects(false);
  }
  window.openIosReadingSheetV798 = openReadSheet;
  window.closeIosReadingSheetV798 = closeReadSheet;

  function enhanceReadingMobileUi() {
    // 1. Tap entire #readingTimerWrap on mobile to Start/Pause timer (no redundant 'Chạy' button)
    const timerWrap = document.getElementById('readingTimerWrap');
    if (timerWrap && !timerWrap.__v798Bound) {
      timerWrap.__v798Bound = true;
      timerWrap.addEventListener('click', (e) => {
        if (!isMob()) return;
        if (e.target && e.target.id === 'readingTimerBtn') return;
        document.getElementById('readingTimerBtn')?.click();
      });
    }

    // 2. Upgrade #readingMobileSplitBarV792: replace old Lọc button action with iOS Bottom Sheet + add 🖍 Highlighter toggle
    const splitBar = document.getElementById('readingMobileSplitBarV792');
    if (splitBar && !splitBar.__v798Upgraded) {
      splitBar.__v798Upgraded = true;
      const oldFilterBtn = document.getElementById('v792ReadFilterToggleBtn');
      if (oldFilterBtn) {
        const hlBtn = document.createElement('button');
        hlBtn.type = 'button';
        hlBtn.id = 'v798ReadHlToggleBtn';
        hlBtn.className = 'v798-icon-pill-btn';
        hlBtn.setAttribute('aria-label', 'Bật hoặc ẩn thanh bôi màu');
        hlBtn.setAttribute('aria-pressed', 'false');
        hlBtn.textContent = '🖍';
        oldFilterBtn.parentNode.insertBefore(hlBtn, oldFilterBtn);

        hlBtn.addEventListener('click', () => {
          const on = document.body.classList.toggle('v798-read-hl-open');
          hlBtn.classList.toggle('is-active', on);
          hlBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        // Clone & replace old filter toggle button so clicking it opens the clean iOS Bottom Sheet
        const sheetBtn = oldFilterBtn.cloneNode(false);
        sheetBtn.id = 'v798ReadSheetOpenBtn';
        sheetBtn.className = 'v798-icon-pill-btn';
        sheetBtn.setAttribute('aria-label', 'Mở bộ lọc và chế độ Reading');
        sheetBtn.textContent = '⚙️';
        oldFilterBtn.replaceWith(sheetBtn);
        sheetBtn.addEventListener('click', openReadSheet);
      }
    }

    // 3. Inject Return Bar inside #tab-reading for Drills / Analytics rooms on mobile
    const tabRead = document.getElementById('tab-reading');
    if (tabRead && !document.getElementById('v798ReadModeReturnBar')) {
      const ret = document.createElement('div');
      ret.id = 'v798ReadModeReturnBar';
      ret.innerHTML =
        '<span id="v798RetModeLbl" class="text-xs font-extrabold truncate">⚡ Đang ở: Luyện chuyên đề</span>' +
        '<div class="flex items-center gap-1.5 shrink-0">' +
          '<button type="button" id="v798BackToExamBtn" class="px-2.5 py-1 rounded-lg bg-brand-600 text-white text-[11px] font-extrabold">← Về Bài đọc</button>' +
          '<button type="button" id="v798RetOpenSheetBtn" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-slate-50 text-slate-700 text-[11px] font-bold">⚙️ Chế độ</button>' +
        '</div>';
      tabRead.prepend(ret);
      ret.querySelector('#v798BackToExamBtn').addEventListener('click', () => {
        document.getElementById('readModeExamBtn')?.click();
        setTimeout(syncSheetModeActive, 60);
      });
      ret.querySelector('#v798RetOpenSheetBtn').addEventListener('click', openReadSheet);
    }

    // 4. Bind Sheet controls once
    const sheet = document.getElementById('v798ReadControlSheet');
    if (sheet && !sheet.__v798Bound) {
      sheet.__v798Bound = true;
      document.getElementById('v798CloseReadSheetBtn')?.addEventListener('click', closeReadSheet);
      document.getElementById('v798ReadSheetBackdrop')?.addEventListener('click', closeReadSheet);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeReadSheet(); });
      window.addEventListener('resize', () => { if (!isMob()) closeReadSheet(); });
      window.addEventListener('ielts:tab-changed', (ev) => { if (!ev || !ev.detail || ev.detail.tabId !== 'reading') closeReadSheet(); });
      if (window.IeltsEventBus && typeof window.IeltsEventBus.on === 'function') {
        window.IeltsEventBus.on('tab:changed', (d) => { if (!d || d.tabId !== 'reading') closeReadSheet(); });
      }

      sheet.querySelectorAll('[data-v798-rmode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const m = btn.getAttribute('data-v798-rmode');
          const orig = document.querySelector('#readingModeTabs [data-rmode="' + m + '"]');
          if (orig) orig.click();
          setTimeout(syncSheetModeActive, 60);
          closeReadSheet();
        });
      });

      const autoCloseIds = new Set(['readingSkim90Btn', 'readingFocusModeBtn', 'clearHighlightsBtn']);
      sheet.querySelectorAll('[data-v798-click]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-v798-click');
          document.getElementById(id)?.click();
          setTimeout(syncSheetToggleStates, 25);
          if (autoCloseIds.has(id)) closeReadSheet();
        });
      });

      sheet.querySelectorAll('[data-v798-sel]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sel = btn.getAttribute('data-v798-sel');
          document.querySelector(sel)?.click();
          setTimeout(syncSheetToggleStates, 25);
        });
      });

      ['rFilterBandSelect', 'rFilterTypeSelect'].forEach(fid => {
        const fEl = document.getElementById(fid);
        if (fEl && !fEl.__v798ChangeBound) {
          fEl.__v798ChangeBound = true;
          fEl.addEventListener('change', () => setTimeout(syncSheetToggleStates, 25));
        }
      });

      document.getElementById('v798OpenReadingHandbookBtn')?.addEventListener('click', () => {
        closeReadSheet();
        if (typeof window.openHandbookFeaturesV795 === 'function') window.openHandbookFeaturesV795('reading', 'all');
      });

      // Observe workspace hidden state for Drills/Analytics return bar
      const ws = document.getElementById('readingWorkspaceRoom');
      if (ws) {
        const wsObs = new MutationObserver(syncSheetModeActive);
        wsObs.observe(ws, { attributes: true, attributeFilter: ['class'] });
      }
    }

    syncSheetModeActive();
  }

  function bootV798() {
    enhanceReadingMobileUi();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(bootV798, 80));
  else setTimeout(bootV798, 80);
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV798, 260), { once: true });
})();
;

/* ==================== v799IosListeningSuite ==================== */
(function () {
  'use strict';
  if (window.__V799_IOS_LISTENING_INIT__) return;
  window.__V799_IOS_LISTENING_INIT__ = true;

  const isMob = () => Boolean(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
  const portals = [];

  function portalEl(id, targetEl, intoSheet) {
    const el = document.getElementById(id);
    if (!el || !targetEl) return;
    let rec = portals.find(p => p.id === id);
    if (!rec) {
      rec = { id, el, origParent: el.parentNode, origNext: el.nextSibling };
      portals.push(rec);
    }
    if (intoSheet && isMob()) {
      if (el.parentNode !== targetEl) targetEl.appendChild(el);
    } else if (rec.origParent && el.parentNode !== rec.origParent) {
      if (rec.origNext && rec.origNext.parentNode === rec.origParent) rec.origParent.insertBefore(el, rec.origNext);
      else rec.origParent.appendChild(el);
    }
  }

  function portalSectionBarChildren(intoSheet) {
    const secBar = document.getElementById('listeningSectionBar');
    const mount = document.getElementById('v799SheetSectionMount');
    if (!secBar || !mount) return;
    if (intoSheet && isMob()) {
      if (!secBar.__v799Children) secBar.__v799Children = Array.from(secBar.children);
      secBar.__v799Children.forEach(ch => {
        if (ch.tagName === 'SPAN') return;
        if (ch.parentNode !== mount) mount.appendChild(ch);
      });
    } else if (secBar.__v799Children) {
      secBar.__v799Children.forEach(ch => {
        if (ch.parentNode !== secBar) secBar.appendChild(ch);
      });
    }
  }

  function getActiveListeningMode() {
    const panels = [
      ['fulltest', 'listeningFullTestPanel'],
      ['roadmap', 'listeningRoadmapPanel'],
      ['s1drill', 'listeningS1DrillPanel'],
      ['dictation', 'listeningDictationPanel']
    ];
    for (const [m, id] of panels) {
      const el = document.getElementById(id);
      if (el && !el.classList.contains('hidden')) return m;
    }
    return 'exam';
  }

  function syncListenSheetStates() {
    const mode = getActiveListeningMode();
    document.querySelectorAll('#v799SheetListenModes [data-v799-lmode]').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-v799-lmode') === mode);
    });

    const studyOrig = document.getElementById('listenStudyModeBtn');
    const examOrig = document.getElementById('listenExamModeBtn');
    const studyBtn = document.getElementById('v799SheetStudyBtn');
    const examBtn = document.getElementById('v799SheetExamBtn');
    const isExam = Boolean(examOrig && examOrig.classList.contains('bg-white'));
    if (studyBtn) studyBtn.classList.toggle('is-active', !isExam);
    if (examBtn) examBtn.classList.toggle('is-active', isExam);

    const deepBtn = document.getElementById('v799SheetDeepBtn');
    if (deepBtn) deepBtn.classList.toggle('is-active', document.body.classList.contains('v799-listen-deep-open'));

    const speedSel = document.getElementById('listenSpeedSelect');
    const curRate = parseFloat((speedSel && speedSel.value) || window.__preferredListeningRateV76 || '1.0');
    document.querySelectorAll('#v799SheetBand8SpeedRow [data-v799-lspeed]').forEach(b => {
      const val = parseFloat(b.getAttribute('data-v799-lspeed') || '1.0');
      b.classList.toggle('is-active', Math.abs(val - curRate) < 0.01);
    });

    const ambOrig = document.getElementById('toggleExamAmbienceBtn');
    const ambBtn = document.getElementById('v799SheetAmbienceBtn');
    if (ambOrig && ambBtn) {
      const ambOn = /Bật|\bON\b/i.test(ambOrig.textContent || '') || ambOrig.classList.contains('bg-amber-600') || ambOrig.classList.contains('bg-emerald-600');
      const isEnAmb = window.IeltsI18nV799 && typeof window.IeltsI18nV799.getLanguage === 'function' && window.IeltsI18nV799.getLanguage() === 'en';
      ambBtn.classList.toggle('is-active', ambOn);
      ambBtn.textContent = ambOn ? (isEnAmb ? '🔊 Exam Ambience: On' : '🔊 Nền thi: Đang bật') : (isEnAmb ? '🔈 Exam Ambience' : '🔈 Nền phòng thi');
    }
    const loopSrc = document.getElementById('listenLoopTurnBtn');
    const loopBtn = document.getElementById('v799SheetLoopBtn');
    if (loopBtn && loopSrc) {
      const loopOn = loopSrc.classList.contains('bg-indigo-600') || loopSrc.classList.contains('bg-brand-600') || /Bật|ON|✓|Đang lặp/i.test(loopSrc.textContent || '') || loopSrc.getAttribute('aria-pressed') === 'true';
      loopBtn.classList.toggle('is-active', loopOn);
    }

    // Sync return bar whenever #listeningAudioControlBar is hidden (Full Test / Roadmap / S1 Drill)
    const audioBar = document.getElementById('listeningAudioControlBar');
    const retBar = document.getElementById('v799ListenReturnBar');
    if (retBar && audioBar) {
      const hiddenAudio = audioBar.classList.contains('hidden') || mode === 'fulltest' || mode === 'roadmap' || mode === 's1drill';
      retBar.classList.toggle('is-visible', hiddenAudio);
      const lbl = retBar.querySelector('#v799RetListenLbl');
      if (lbl) {
        const map = {
          fulltest: '🏆 Đang ở: Full Test 40 câu',
          roadmap: '🗺️ Đang ở: Lộ trình Listening',
          s1drill: '⚡ Đang ở: Phản xạ Section 1',
          dictation: '✍️ Đang ở: Chép chính tả',
          exam: '🎯 Luyện Part (1–4)'
        };
        lbl.textContent = map[mode] || '🎧 Listening';
      }
    }
  }

  function openListenSheet() {
    // Ensure mutual exclusion with More Sheet, Reading Sheet, and Utility Menu
    const moreSheet = document.getElementById('mobileMoreSheetV791');
    const moreBd = document.getElementById('v791SheetBackdrop');
    if (moreSheet) { moreSheet.classList.remove('is-open'); moreSheet.setAttribute('aria-hidden', 'true'); }
    if (moreBd) moreBd.classList.remove('is-open');
    document.getElementById('iosMoreDrawerBtn')?.setAttribute('aria-expanded', 'false');
    if (typeof window.closeIosReadingSheetV798 === 'function') window.closeIosReadingSheetV798();
    const utilMenu = document.getElementById('headerUtilityMenu');
    if (utilMenu) utilMenu.classList.add('hidden');
    const sheet = document.getElementById('v799ListenControlSheet');
    const bd = document.getElementById('v799ListenSheetBackdrop');
    const audioMount = document.getElementById('v799SheetAudioSelectsMount');
    portalSectionBarChildren(true);
    portalEl('listenSpeedSelect', audioMount, true);
    portalEl('listenAccentSelect', audioMount, true);
    syncListenSheetStates();
    if (sheet) { sheet.classList.add('is-open'); sheet.setAttribute('aria-hidden', 'false'); }
    if (bd) bd.classList.add('is-open');
  }

  function closeListenSheet() {
    const sheet = document.getElementById('v799ListenControlSheet');
    const bd = document.getElementById('v799ListenSheetBackdrop');
    if (sheet) { sheet.classList.remove('is-open'); sheet.setAttribute('aria-hidden', 'true'); }
    if (bd) bd.classList.remove('is-open');
    const audioMount = document.getElementById('v799SheetAudioSelectsMount');
    portalEl('listenSpeedSelect', audioMount, false);
    portalEl('listenAccentSelect', audioMount, false);
    portalSectionBarChildren(false);
  }
  window.openIosListeningSheetV799 = openListenSheet;
  window.closeIosListeningSheetV799 = closeListenSheet;

  function syncMiniAiAudioBtn() {
    const srcBtn = document.getElementById('listenGenAiAudioBtn');
    const srcLbl = document.getElementById('listenGenAiAudioLabel');
    const miniAi = document.getElementById('v799MiniAiAudioBtn');
    if (!srcBtn || !miniAi) return;
    const txt = (srcLbl ? srcLbl.textContent : srcBtn.textContent || '').trim();
    miniAi.disabled = Boolean(srcBtn.disabled);
    if (/Đang tạo|Đang xử|Loading|⏳/i.test(txt)) {
      miniAi.textContent = '⏳ AI';
    } else if (/Phát lại|Sẵn sàng|Đang phát/i.test(txt)) {
      miniAi.textContent = '✨ AI ✓';
    } else {
      miniAi.textContent = '✨ AI';
    }
  }

  function enhanceListeningUi() {
    // 1. Add compact ⚙️ button directly into #listeningAudioControlBar top row for Mobile
    const audioBar = document.getElementById('listeningAudioControlBar');
    if (audioBar && !document.getElementById('v799ListenSheetOpenBtn')) {
      const topRow = audioBar.firstElementChild;
      if (topRow) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'v799ListenSheetOpenBtn';
        btn.setAttribute('aria-label', 'Mở tùy chỉnh, bộ lọc và chế độ Listening');
        btn.textContent = 'Tùy chỉnh';
        topRow.appendChild(btn);
        btn.addEventListener('click', openListenSheet);
      }
    }

    // 2. Add compact -5s quick button right next to Stop on mobile player row
    const stopBtn = document.getElementById('listenStopBtn');
    if (stopBtn && !document.getElementById('v799MobileRewindBtn')) {
      const rw = document.createElement('button');
      rw.type = 'button';
      rw.id = 'v799MobileRewindBtn';
      rw.style.display = 'none';
      rw.setAttribute('aria-label', 'Lùi 5 giây');
      rw.textContent = '-5s';
      stopBtn.parentNode.insertBefore(rw, stopBtn.nextSibling);
      rw.addEventListener('click', () => document.getElementById('listenRewindBtn')?.click());
    }

    // 3. Wire 1-tap ✨ AI button on #mobileListeningMiniBarV792
    const miniAi = document.getElementById('v799MiniAiAudioBtn');
    if (miniAi && !miniAi.__v799Bound) {
      miniAi.__v799Bound = true;
      miniAi.addEventListener('click', () => {
        const srcBtn = document.getElementById('listenGenAiAudioBtn');
        if (srcBtn) srcBtn.click();
        setTimeout(syncMiniAiAudioBtn, 80);
      });
      const srcBtn = document.getElementById('listenGenAiAudioBtn');
      if (srcBtn) {
        const aiObs = new MutationObserver(syncMiniAiAudioBtn);
        aiObs.observe(srcBtn, { attributes: true, childList: true, subtree: true, characterData: true });
      }
      syncMiniAiAudioBtn();
    }

    // 4. Inject Return Bar at top of #tab-listening for Full Test / Roadmap / S1 Drill on Mobile
    const tabListen = document.getElementById('tab-listening');
    if (tabListen && !document.getElementById('v799ListenReturnBar')) {
      const ret = document.createElement('div');
      ret.id = 'v799ListenReturnBar';
      ret.innerHTML =
        '<span id="v799RetListenLbl" class="text-xs font-extrabold truncate">🏆 Full Test</span>' +
        '<div class="flex items-center gap-1.5 shrink-0">' +
          '<button type="button" id="v799BackToPartBtn" class="px-2.5 py-1 rounded-lg bg-brand-600 text-white text-[11px] font-extrabold">← Luyện Part</button>' +
          '<button type="button" id="v799RetOpenSheetBtn" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-slate-50 text-slate-700 text-[11px] font-bold">🎚 Phòng</button>' +
        '</div>';
      tabListen.prepend(ret);
      ret.querySelector('#v799BackToPartBtn').addEventListener('click', () => {
        document.getElementById('listenModeExamBtn')?.click();
        setTimeout(syncListenSheetStates, 60);
      });
      ret.querySelector('#v799RetOpenSheetBtn').addEventListener('click', openListenSheet);
    }

    // 5. Bind Bottom Sheet controls once
    const sheet = document.getElementById('v799ListenControlSheet');
    if (sheet && !sheet.__v799Bound) {
      sheet.__v799Bound = true;
      document.getElementById('v799CloseListenSheetBtn')?.addEventListener('click', closeListenSheet);
      document.getElementById('v799ListenSheetBackdrop')?.addEventListener('click', closeListenSheet);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeListenSheet(); });
      window.addEventListener('resize', () => { if (!isMob()) closeListenSheet(); });
      window.addEventListener('ielts:tab-changed', (ev) => { if (!ev || !ev.detail || ev.detail.tabId !== 'listening') closeListenSheet(); });
      if (window.IeltsEventBus && typeof window.IeltsEventBus.on === 'function') {
        window.IeltsEventBus.on('tab:changed', (d) => { if (!d || d.tabId !== 'listening') closeListenSheet(); });
      }

      const modeBtnMap = {
        exam: 'listenModeExamBtn',
        dictation: 'listenModeDictationBtn',
        s1drill: 'listenModeS1DrillBtn',
        fulltest: 'listenModeFullTestBtn',
        roadmap: 'listenModeRoadmapBtn'
      };
      sheet.querySelectorAll('[data-v799-lmode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const m = btn.getAttribute('data-v799-lmode');
          const origId = modeBtnMap[m];
          if (origId) document.getElementById(origId)?.click();
          setTimeout(syncListenSheetStates, 60);
          closeListenSheet();
        });
      });

      document.getElementById('v799SheetStudyBtn')?.addEventListener('click', () => {
        document.getElementById('listenStudyModeBtn')?.click();
        setTimeout(syncListenSheetStates, 40);
      });
      document.getElementById('v799SheetExamBtn')?.addEventListener('click', () => {
        document.getElementById('listenExamModeBtn')?.click();
        setTimeout(syncListenSheetStates, 40);
      });
      document.getElementById('v799SheetLoopBtn')?.addEventListener('click', () => {
        document.getElementById('listenLoopTurnBtn')?.click();
        setTimeout(syncListenSheetStates, 40);
      });
      document.getElementById('v799SheetAmbienceBtn')?.addEventListener('click', () => {
        document.getElementById('toggleExamAmbienceBtn')?.click();
        setTimeout(syncListenSheetStates, 40);
      });
      sheet.querySelectorAll('#v799SheetBand8SpeedRow [data-v799-lspeed]').forEach(btn => {
        btn.addEventListener('click', () => {
          const rateStr = btn.getAttribute('data-v799-lspeed') || '1.0';
          const rate = Number(rateStr);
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
          syncListenSheetStates();
          if (typeof window.showToast === 'function') showToast('🎧 Đã đặt tốc độ Listening: ' + rate + 'x', 'info');
        });
      });

      document.getElementById('v799SheetDeepBtn')?.addEventListener('click', () => {
        document.body.classList.toggle('v799-listen-deep-open');
        syncListenSheetStates();
        closeListenSheet();
      });
      document.getElementById('v799SheetUploadMp3Btn')?.addEventListener('click', () => {
        closeListenSheet();
        document.getElementById('customListenAudioInput')?.click();
      });
      document.getElementById('v799SheetBatchMp3Btn')?.addEventListener('click', () => {
        closeListenSheet();
        document.getElementById('batchAudioFolderInput')?.click();
      });
      document.getElementById('v799OpenListenHandbookBtn')?.addEventListener('click', () => {
        closeListenSheet();
        if (typeof window.openHandbookFeaturesV795 === 'function') window.openHandbookFeaturesV795('listening', 'all');
      });

      // Observe Listening mode panels to keep Return Bar synced
      ['listeningAudioControlBar', 'listeningFullTestPanel', 'listeningRoadmapPanel', 'listeningS1DrillPanel', 'listeningDictationPanel'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          const obs = new MutationObserver(syncListenSheetStates);
          obs.observe(el, { attributes: true, attributeFilter: ['class'] });
        }
      });
    }

    syncListenSheetStates();
  }

  function bootV799Listen() {
    enhanceListeningUi();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(bootV799Listen, 90));
  else setTimeout(bootV799Listen, 90);
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV799Listen, 280), { once: true });
})();
;

/* ==================== v799AdminAutoUnlockSuite ==================== */
(function () {
  'use strict';
  if (window.__V799_ADMIN_AUTO_UNLOCK_INIT__) return;
  window.__V799_ADMIN_AUTO_UNLOCK_INIT__ = true;

  const LS_ADMIN_UNLOCK_KEY = 'ielts_admin_unlocked_all_v799';
  const LS_ADMIN_SNAPSHOT_KEY = 'ielts_admin_pre_snapshot_v7914';
  const ALL_FOUNDATION_STEPS = ['phonics', 'ipa', 'core800', 'dictation', 'readers', 'grammar0', 'grammarStage0', 'sentencePara', 'speakingA0'];

  function getSt() {
    return (typeof appState !== 'undefined' && appState) || window.appState || {};
  }

  function syncAdminHeaderBadge(active) {
    const header = document.querySelector('header');
    let pill = document.getElementById('v7914AdminHeaderBadge');
    if (active) {
      if (!pill && header) {
        const cloudBtn = document.getElementById('openCloudSyncBtn');
        const gearBtn = document.getElementById('headerMoreMenuBtn');
        const anchor = cloudBtn || (gearBtn && gearBtn.parentNode && gearBtn.parentNode.classList.contains('relative') ? gearBtn.parentNode : gearBtn) || header.querySelector('.flex.items-center');
        pill = document.createElement('button');
        pill.type = 'button';
        pill.id = 'v7914AdminHeaderBadge';
        pill.title = 'Đang ở chế độ Quản trị viên (Mở khóa 100% tính năng) — Bấm để mở Cổng Quản trị';
        pill.className = 'inline-flex items-center gap-1 px-2.5 h-9 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-[11px] font-extrabold tracking-tight transition-colors shrink-0';
        pill.innerHTML = '<span>👑</span><span class="hidden sm:inline">Admin Full</span>';
        pill.addEventListener('click', () => {
          const openBtn = document.getElementById('openAdminBtn');
          if (openBtn) openBtn.click();
        });
        if (anchor && anchor.parentNode) {
          anchor.parentNode.insertBefore(pill, anchor);
        }
      }
      if (pill) pill.classList.remove('hidden');
    } else if (pill) {
      pill.classList.add('hidden');
    }
  }

  function savePreAdminSnapshotIfNeeded(s) {
    try {
      if (localStorage.getItem(LS_ADMIN_SNAPSHOT_KEY)) return;
      const snap = {
        learningTierV75: s.learningTierV75 || localStorage.getItem('ielts_learning_tier_v75') || 'foundation',
        foundationMode: Boolean(s.foundationMode),
        bridge2bUnlockedV75: Boolean(s.bridge2bUnlockedV75),
        bridge2bGrandfatherV79: Boolean(s.bridge2bGrandfatherV79),
        bridgeFullGrandfatherV79: Boolean(s.bridgeFullGrandfatherV79),
        foundationGateOverrides: Object.assign({}, s.foundationGateOverrides || {})
      };
      localStorage.setItem(LS_ADMIN_SNAPSHOT_KEY, JSON.stringify(snap));
    } catch (e) {}
  }

  function unlockAllFeaturesForAdminV799(opts) {
    const silent = Boolean(opts && opts.silent);
    const force = Boolean(opts && opts.force);
    const nowMs = Date.now();
    // Deduplicate rapid back-to-back calls (e.g. MutationObserver + syncAdminView + handleAdminLogin)
    if (!force && window.__v7914LastUnlockRunAt && (nowMs - window.__v7914LastUnlockRunAt < 400)) {
      if (!silent && typeof showToast === 'function' && (!window.__v7912LastAdminUnlockToastAt || nowMs - window.__v7912LastAdminUnlockToastAt > 1500)) {
        window.__v7912LastAdminUnlockToastAt = nowMs;
        showToast('👑 Quản trị viên đã đăng nhập — Tự động mở khóa 100% tính năng (10 tab, 8 chặng Nền tảng, Cầu nối 2B, Full Mock & Band 8.0+ Pro)!', 'success');
      }
      return;
    }
    window.__v7914LastUnlockRunAt = nowMs;

    const s = getSt();
    savePreAdminSnapshotIfNeeded(s);

    // 1. Unlock all 8 Foundation Rail gates
    if (!s.foundationGateOverrides || typeof s.foundationGateOverrides !== 'object') {
      s.foundationGateOverrides = {};
    }
    ALL_FOUNDATION_STEPS.forEach(k => { s.foundationGateOverrides[k] = true; });

    // 2. Unlock Bridge 2B + Full IELTS + Admin flag
    s.learningTierV75 = 'full';
    s.foundationMode = false;
    s.bridge2bUnlockedV75 = true;
    s.bridge2bGrandfatherV79 = true;
    s.bridgeFullGrandfatherV79 = true;
    s.adminUnlockedAllV799 = true;

    // 3. Persist localStorage unlocks & clear any Mini-Test fail cooldowns
    try {
      localStorage.setItem('ielts_learning_tier_v75', 'full');
      localStorage.setItem('ielts_foundation_mode_v728', '0');
      localStorage.setItem('ielts_bridge_2b_v75', '1');
      localStorage.setItem(LS_ADMIN_UNLOCK_KEY, '1');
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (k && k.startsWith('ielts_mt_fail_')) localStorage.removeItem(k);
      }
    } catch (e) {}

    // 4. Switch active UI tier to Full (10 tabs + Mock + Pro)
    document.body.classList.add('admin-unlocked-all');
    document.body.classList.remove('foundation-mode-v728', 'bridge-mode-v75', 'focus-stage0');
    syncAdminHeaderBadge(true);
    try {
      if (typeof window.setFoundationModeV728 === 'function') window.setFoundationModeV728(false, { silent: true, fromV75: true });
    } catch (e) {}
    try {
      if (typeof window.setLearningTierV75 === 'function') window.setLearningTierV75('full', { silent: true });
    } catch (e) {}
    try {
      if (typeof window.syncLearningTierUIV75 === 'function') window.syncLearningTierUIV75('full');
    } catch (e) {}
    try {
      if (typeof window.renderFoundationRailV728 === 'function') window.renderFoundationRailV728();
    } catch (e) {}

    // 5. Persist & refresh all views
    try { if (typeof window.saveState === 'function') window.saveState({ silentSync: silent }); } catch (e) {}
    try { if (typeof updateHeaderAndKPIs === 'function') updateHeaderAndKPIs(); } catch (e) {}
    try { if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79(); } catch (e) {}
    try { if (typeof window.renderHandbookV72 === 'function') window.renderHandbookV72(); } catch (e) {}
    try {
      if (window.IeltsEventBus && typeof window.IeltsEventBus.emit === 'function') {
        window.IeltsEventBus.emit('admin:unlocked-all', { at: nowMs });
      }
    } catch (e) {}

    if (!silent && typeof showToast === 'function' && (!window.__v7912LastAdminUnlockToastAt || nowMs - window.__v7912LastAdminUnlockToastAt > 1500)) {
      window.__v7912LastAdminUnlockToastAt = nowMs;
      showToast('👑 Quản trị viên đã đăng nhập — Tự động mở khóa 100% tính năng (10 tab, 8 chặng Nền tảng, Cầu nối 2B, Full Mock & Band 8.0+ Pro)!', 'success');
    }
  }
  window.unlockAllFeaturesForAdminV799 = unlockAllFeaturesForAdminV799;

  function relockLearnerModeForAdminV7914(opts) {
    const silent = Boolean(opts && opts.silent);
    const s = getSt();
    let snap = null;
    try {
      const raw = localStorage.getItem(LS_ADMIN_SNAPSHOT_KEY);
      if (raw) snap = JSON.parse(raw);
      localStorage.removeItem(LS_ADMIN_UNLOCK_KEY);
      localStorage.removeItem(LS_ADMIN_SNAPSHOT_KEY);
    } catch (e) {}

    const targetTier = (snap && ['foundation', 'bridge', 'full'].includes(snap.learningTierV75)) ? snap.learningTierV75 : 'foundation';
    s.adminUnlockedAllV799 = false;
    s.learningTierV75 = targetTier;
    s.foundationMode = targetTier === 'foundation';
    s.bridge2bUnlockedV75 = Boolean(snap && snap.bridge2bUnlockedV75);
    s.bridge2bGrandfatherV79 = Boolean(snap && snap.bridge2bGrandfatherV79);
    s.bridgeFullGrandfatherV79 = Boolean(snap && snap.bridgeFullGrandfatherV79);
    s.foundationGateOverrides = (snap && snap.foundationGateOverrides && typeof snap.foundationGateOverrides === 'object')
      ? Object.assign({}, snap.foundationGateOverrides)
      : {};

    try {
      localStorage.setItem('ielts_learning_tier_v75', targetTier);
      localStorage.setItem('ielts_foundation_mode_v728', targetTier === 'foundation' ? '1' : '0');
      if (s.bridge2bUnlockedV75) localStorage.setItem('ielts_bridge_2b_v75', '1');
      else localStorage.removeItem('ielts_bridge_2b_v75');
    } catch (e) {}

    document.body.classList.remove('admin-unlocked-all');
    syncAdminHeaderBadge(false);

    try {
      if (typeof window.setLearningTierV75 === 'function') window.setLearningTierV75(targetTier, { silent: true });
    } catch (e) {}
    try {
      if (typeof window.syncLearningTierUIV75 === 'function') window.syncLearningTierUIV75(targetTier);
    } catch (e) {}
    try {
      if (typeof window.renderFoundationRailV728 === 'function') window.renderFoundationRailV728();
    } catch (e) {}
    try { if (typeof window.saveState === 'function') window.saveState({ silentSync: silent }); } catch (e) {}
    try { if (typeof updateHeaderAndKPIs === 'function') updateHeaderAndKPIs(); } catch (e) {}
    try { if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79(); } catch (e) {}
    try { if (typeof window.renderHandbookV72 === 'function') window.renderHandbookV72(); } catch (e) {}
    try {
      if (window.IeltsEventBus && typeof window.IeltsEventBus.emit === 'function') {
        window.IeltsEventBus.emit('admin:relocked', { tier: targetTier, at: Date.now() });
      }
    } catch (e) {}

    if (!silent && typeof showToast === 'function') {
      showToast('🔒 Đã khóa lại về chế độ Học viên (' + (targetTier === 'foundation' ? 'Nền tảng' : targetTier === 'bridge' ? 'Cầu nối' : 'Toàn phần') + ') — tiến độ học thật vẫn được giữ nguyên.', 'info');
    }
  }
  window.relockLearnerModeForAdminV7914 = relockLearnerModeForAdminV7914;

  function ensureAdminUnlockBanner() {
    const dash = document.getElementById('adminDashboardView');
    if (!dash || document.getElementById('v799AdminUnlockBanner')) return;
    const banner = document.createElement('div');
    banner.id = 'v799AdminUnlockBanner';
    banner.className = 'rounded-xl border border-emerald-300 bg-emerald-50/90 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-950';
    banner.innerHTML =
      '<div class="space-y-0.5">' +
        '<div class="font-extrabold text-emerald-900">👑 Quyền Quản trị viên: Tự động mở khóa 100% tính năng</div>' +
        '<div class="text-[11px] text-emerald-800">Đã mở toàn bộ 10 tab, 8 chặng Nền tảng, Cầu nối Pha 2B, 12 Mock Tests, Band 8.0+ Pro và gỡ giới hạn cooldown Mini-Test.</div>' +
      '</div>' +
      '<div class="flex flex-wrap items-center gap-1.5 shrink-0">' +
        '<button type="button" id="v799ReUnlockAllBtn" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold">🔓 Mở khóa lại toàn bộ</button>' +
        '<button type="button" id="v7914RelockLearnerBtn" class="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-[11px] font-bold">🔒 Khóa lại chế độ Học viên</button>' +
      '</div>';
    dash.prepend(banner);
    banner.querySelector('#v799ReUnlockAllBtn').addEventListener('click', () => {
      unlockAllFeaturesForAdminV799({ silent: false, force: true });
    });
    banner.querySelector('#v7914RelockLearnerBtn').addEventListener('click', () => {
      relockLearnerModeForAdminV7914({ silent: false });
    });
  }

  function bindAdminWatcher() {
    const dash = document.getElementById('adminDashboardView');
    if (dash && !dash.__v799Watched) {
      dash.__v799Watched = true;
      ensureAdminUnlockBanner();
      let wasHidden = dash.classList.contains('hidden');
      const mo = new MutationObserver(() => {
        const isHidden = dash.classList.contains('hidden');
        if (wasHidden && !isHidden) {
          ensureAdminUnlockBanner();
          unlockAllFeaturesForAdminV799({ silent: false });
        }
        wasHidden = isHidden;
      });
      mo.observe(dash, { attributes: true, attributeFilter: ['class'] });
      if (!wasHidden) unlockAllFeaturesForAdminV799({ silent: true });
    }

    if (typeof window.__onAdminDashboardOpened === 'function' && !window.__onAdminDashboardOpened.__v799Wrapped) {
      const origOnOpen = window.__onAdminDashboardOpened;
      const wrapped = function () {
        try { origOnOpen.apply(this, arguments); } catch (e) {}
        ensureAdminUnlockBanner();
        unlockAllFeaturesForAdminV799({ silent: false });
      };
      wrapped.__v799Wrapped = true;
      window.__onAdminDashboardOpened = wrapped;
    }

    try {
      if (localStorage.getItem(LS_ADMIN_UNLOCK_KEY) === '1') {
        const s = getSt();
        const savedTier = localStorage.getItem('ielts_learning_tier_v75');
        if (!s.adminUnlockedAllV799 || (!savedTier && (document.body.classList.contains('foundation-mode-v728') || document.body.classList.contains('bridge-mode-v75')))) {
          unlockAllFeaturesForAdminV799({ silent: true });
        } else {
          document.body.classList.add('admin-unlocked-all');
          syncAdminHeaderBadge(true);
        }
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { setTimeout(bindAdminWatcher, 120); setTimeout(bindAdminWatcher, 1200); });
  else { setTimeout(bindAdminWatcher, 120); setTimeout(bindAdminWatcher, 1200); }
  window.addEventListener('ielts:runtime-ready', () => { setTimeout(bindAdminWatcher, 250); setTimeout(bindAdminWatcher, 1100); }, { once: true });
})();
;

/* ==================== v799IosReadingVerticalSplitSuite ==================== */
(function () {
  'use strict';
  if (window.__V799_IOS_READ_SPLIT_INIT__) return;
  window.__V799_IOS_READ_SPLIT_INIT__ = true;

  const READ_SPLIT_PCT_KEY = 'ielts_v799_read_split_pct';
  const WRITE_SPLIT_PCT_KEY = 'ielts_v799_write_split_pct';

  function applySplitPct(grid, cssVar, storageKey, pct) {
    const clamped = Math.max(22, Math.min(78, Math.round(pct)));
    grid.style.setProperty(cssVar, clamped + '%');
    try { localStorage.setItem(storageKey, String(clamped)); } catch (e) {}
  }

  function createCenterOnlyResizer(resizerId, ariaLabel, grid, cssVar, storageKey, defaultPct) {
    const resizer = document.createElement('div');
    resizer.id = resizerId;
    resizer.className = 'v799-split-resizer';
    resizer.setAttribute('role', 'separator');
    resizer.setAttribute('aria-orientation', 'horizontal');

    const grabBtn = document.createElement('button');
    grabBtn.type = 'button';
    grabBtn.className = 'v799-grab-btn';
    grabBtn.setAttribute('aria-label', ariaLabel);
    grabBtn.innerHTML = '<span class="v799-grab-pill" aria-hidden="true"></span>';
    resizer.appendChild(grabBtn);

    let savedPct = defaultPct;
    try {
      const raw = parseInt(localStorage.getItem(storageKey) || String(defaultPct), 10);
      if (!isNaN(raw)) savedPct = raw;
    } catch (e) {}
    applySplitPct(grid, cssVar, storageKey, savedPct);

    let dragging = false;
    const onMove = (clientY) => {
      if (!dragging) return;
      const rect = grid.getBoundingClientRect();
      if (!rect.height) return;
      const pct = ((clientY - rect.top) / rect.height) * 100;
      applySplitPct(grid, cssVar, storageKey, pct);
    };

    // Bind drag strictly to the center grab button (never the outer bar or pane borders)
    grabBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragging = true;
      grabBtn.classList.add('is-dragging');
      try { grabBtn.setPointerCapture(e.pointerId); } catch (err) {}
    });
    grabBtn.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      e.preventDefault();
      onMove(e.clientY);
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      grabBtn.classList.remove('is-dragging');
    };
    grabBtn.addEventListener('pointerup', endDrag);
    grabBtn.addEventListener('pointercancel', endDrag);

    return resizer;
  }

  function setReadingViewV799(view) {
    const grid = document.getElementById('readingSplitGrid');
    const bar = document.getElementById('readingMobileSplitBarV792');
    if (!grid) return;
    grid.setAttribute('data-mobile-view', view);
    if (bar) {
      bar.querySelectorAll('[data-rview]').forEach(btn => {
        const active = btn.dataset.rview === view;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
  }
  window.setReadingMobileViewV799 = setReadingViewV799;

  function setWritingViewV799(view) {
    const grid = document.querySelector('#tab-writing .ielts-split-grid');
    const bar = document.getElementById('writingMobileSplitBarV792');
    if (!grid) return;
    grid.setAttribute('data-mobile-view', view);
    if (bar) {
      bar.querySelectorAll('[data-wview]').forEach(btn => {
        const active = btn.dataset.wview === view;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
  }
  window.setWritingMobileViewV799 = setWritingViewV799;

  function upgradeReadingVerticalSplit() {
    const grid = document.getElementById('readingSplitGrid');
    const bar = document.getElementById('readingMobileSplitBarV792');
    const passagePane = document.getElementById('readingPassagePane');
    if (!grid || !bar || !passagePane) return;

    if (!document.getElementById('v799SplitResizer')) {
      const resizer = createCenterOnlyResizer(
        'v799SplitResizer',
        'Kéo nút giữa lên hoặc xuống để chỉnh tỷ lệ Bài đọc và Câu hỏi',
        grid,
        '--v799-split-top',
        READ_SPLIT_PCT_KEY,
        48
      );
      passagePane.insertAdjacentElement('afterend', resizer);
    }

    if (!bar.querySelector('[data-rview="split"]')) {
      const pBtn = bar.querySelector('[data-rview="passage"]');
      const qBtn = bar.querySelector('[data-rview="questions"]');
      if (pBtn) pBtn.innerHTML = '📖 Đọc';
      if (qBtn) {
        const badge = document.getElementById('v792ReadAnsBadge');
        qBtn.innerHTML = '❓ Câu ';
        if (badge) qBtn.appendChild(badge);
      }

      const splitBtn = document.createElement('button');
      splitBtn.type = 'button';
      splitBtn.dataset.rview = 'split';
      splitBtn.className = 'v792-seg-btn';
      splitBtn.setAttribute('aria-pressed', 'false');
      splitBtn.innerHTML = '⬓ Chia đôi';
      bar.prepend(splitBtn);

      splitBtn.addEventListener('click', () => {
        setReadingViewV799('split');
      });
    }

    if (!grid.getAttribute('data-mobile-view')) {
      setReadingViewV799('passage');
    }
  }

  function upgradeWritingVerticalSplit() {
    const grid = document.querySelector('#tab-writing .ielts-split-grid');
    const bar = document.getElementById('writingMobileSplitBarV792');
    const leftPane = grid ? grid.querySelector(':scope > .ielts-split-left') : null;
    if (!grid || !bar || !leftPane) return;

    if (!document.getElementById('v799WritingSplitResizer')) {
      const resizer = createCenterOnlyResizer(
        'v799WritingSplitResizer',
        'Kéo nút giữa lên hoặc xuống để chỉnh tỷ lệ Đề bài và Khung viết',
        grid,
        '--v799-write-split-top',
        WRITE_SPLIT_PCT_KEY,
        46
      );
      leftPane.insertAdjacentElement('afterend', resizer);
    }

    if (!bar.querySelector('[data-wview="split"]')) {
      const pBtn = bar.querySelector('[data-wview="prompt"]');
      const eBtn = bar.querySelector('[data-wview="editor"]');
      if (pBtn) pBtn.innerHTML = '📋 Đề bài';
      if (eBtn) {
        const badge = document.getElementById('v792WriteWordBadge');
        eBtn.innerHTML = '✍️ Viết ';
        if (badge) eBtn.appendChild(badge);
      }

      const splitBtn = document.createElement('button');
      splitBtn.type = 'button';
      splitBtn.dataset.wview = 'split';
      splitBtn.className = 'v792-seg-btn is-active';
      splitBtn.setAttribute('aria-pressed', 'true');
      splitBtn.innerHTML = '⬓ Chia đôi';
      bar.prepend(splitBtn);

      splitBtn.addEventListener('click', () => {
        setWritingViewV799('split');
      });
    }

    // Always sync active state across all segmented buttons so only 1 button is active at a time
    setWritingViewV799(grid.getAttribute('data-mobile-view') || 'split');
  }

  function bootV799() {
    upgradeReadingVerticalSplit();
    upgradeWritingVerticalSplit();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(bootV799, 140));
  else setTimeout(bootV799, 140);
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV799, 320), { once: true });
})();
;

/* ==================== v7913IosNoWrapSuite ==================== */
(function () {
  if (window.__v7913IosNoWrapInit) return;
  window.__v7913IosNoWrapInit = true;

  const TIER_MAP = {
    foundation: { name: '🌱 Nền tảng', band: '<4.5' },
    bridge:     { name: '🌉 Cầu nối',  band: '4.5–6.5' },
    full:       { name: '🏆 Toàn phần', band: '6.5–8.5+' }
  };

  function isMobileV7913() {
    return window.innerWidth <= 768;
  }

  function formatTierButtonsV7913() {
    const bar = document.getElementById('tierSwitcherBarV75');
    if (!bar) return;
    bar.querySelectorAll('[data-tier-v75]').forEach(btn => {
      const key = btn.getAttribute('data-tier-v75');
      const info = TIER_MAP[key];
      if (!info) return;
      if (btn.querySelector('.v7913-tier-name')) return;
      btn.innerHTML =
        '<span class="v7913-tier-name">' + info.name + '</span>' +
        '<span class="v7913-tier-band">' + info.band + '</span>';
    });
  }

  function syncActionRowGridV7913() {
    const subBar = document.getElementById('dashSubTabsBar');
    if (!subBar || !subBar.children[1]) return;
    const actionRow = subBar.children[1];
    const visBtns = Array.from(actionRow.children).filter(el => {
      if (el.tagName !== 'BUTTON') return false;
      if (el.id === 'dashOpenGuideBtnV756' && isMobileV7913()) return false;
      if (el.classList.contains('hidden')) return false;
      return getComputedStyle(el).display !== 'none';
    });
    actionRow.classList.toggle('v7913-single-action', visBtns.length === 1);
  }

  function syncMobileLabelsV7913() {
    const mobile = isMobileV7913();

    const statsBtn = document.getElementById('dashSubStatsBtn');
    if (statsBtn) {
      const target = mobile ? '📊 Thống kê' : '📊 Thống kê & Cài đặt';
      if (statsBtn.textContent.trim() !== target) statsBtn.textContent = target;
    }

    const proBtn = document.getElementById('openBand8ProV68Btn');
    if (proBtn) {
      const target = mobile ? '🚀 Band 8.0+ Pro' : '🚀 Band 8.0+ Pro & Phân tích lỗi';
      if (proBtn.textContent.trim() !== target) proBtn.textContent = target;
    }

    const placeBtn = document.getElementById('v80AdaptivePlaceBtn');
    if (placeBtn) {
      const target = mobile ? '⚡ Test 8’' : '⚡ Test phân nhánh (8’)';
      if (placeBtn.textContent.trim() !== target) placeBtn.textContent = target;
    }

    const dateInput = document.getElementById('v80ExamDateInput');
    if (dateInput) {
      if (!dateInput.getAttribute('aria-label')) dateInput.setAttribute('aria-label', 'Ngày thi mục tiêu');
      if (!dateInput.getAttribute('title')) dateInput.setAttribute('title', 'Ngày thi mục tiêu');
    }

    formatTierButtonsV7913();
    syncActionRowGridV7913();
  }

  let syncTimer = null;
  function scheduleSyncV7913() {
    if (syncTimer) return;
    syncTimer = setTimeout(() => {
      syncTimer = null;
      syncMobileLabelsV7913();
    }, 60);
  }

  function bootV7913() {
    syncMobileLabelsV7913();
    window.addEventListener('ielts:dashboard:refreshed', scheduleSyncV7913);
    window.addEventListener('ielts:body:class', scheduleSyncV7913);
    window.addEventListener('ielts:tab:changed', scheduleSyncV7913);
    window.addEventListener('resize', scheduleSyncV7913, { passive: true });
    setTimeout(syncMobileLabelsV7913, 300);
    setTimeout(syncMobileLabelsV7913, 900);
  }

  window.syncIosNoWrapV7913 = syncMobileLabelsV7913;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV7913);
  } else {
    bootV7913();
  }
})();
;

/* ==================== v7915StagePolishSuite ==================== */
(function () {
  if (window.__v7915StagePolishInit) return;
  window.__v7915StagePolishInit = true;

  const SPK_MOBILE_LABELS = {
    all: 'Tất cả',
    p1: 'Part 1',
    p2: 'Part 2',
    p3: 'Part 3',
    ipa: '🗣 IPA'
  };
  const SPK_DESKTOP_LABELS = {
    all: 'Toàn bộ',
    p1: 'Part 1 (4-5’)',
    p2: 'Part 2',
    p3: 'Part 3 (4-5’)',
    ipa: '🗣 IPA 44 âm'
  };

  function syncSpeakingPartLabelsV7915() {
    const bar = document.getElementById('speakingPartTabs');
    if (!bar) return;
    const mobile = window.innerWidth <= 768;
    const map = mobile ? SPK_MOBILE_LABELS : SPK_DESKTOP_LABELS;
    bar.querySelectorAll('.spk-part-tab[data-spk-part]').forEach(btn => {
      const key = btn.getAttribute('data-spk-part');
      const target = map[key];
      if (target && btn.textContent.trim() !== target) {
        btn.textContent = target;
      }
    });
  }

  function bindPreventScrollJumpV7915() {
    if (document.body && document.body.dataset.v7915ScrollGuard) return;
    if (document.body) document.body.dataset.v7915ScrollGuard = '1';
    // Preserve scrollTop on radio/checkbox changes inside unlock/practice modals on iOS
    document.addEventListener('change', function (e) {
      const target = e.target;
      if (!target || (target.type !== 'radio' && target.type !== 'checkbox')) return;
      const modal = target.closest('#gFoundUnlockEarlyV76, #v757Band8BreakthroughSuite, .fixed.inset-0');
      if (!modal) return;
      const scroller = modal.querySelector('.overflow-y-auto') || modal;
      const savedTop = scroller.scrollTop;
      const savedWinY = window.scrollY;
      requestAnimationFrame(() => {
        if (Math.abs(scroller.scrollTop - savedTop) > 40) scroller.scrollTop = savedTop;
        if (Math.abs(window.scrollY - savedWinY) > 40) window.scrollTo(0, savedWinY);
      });
    }, { passive: true });
  }

  function bootV7915() {
    syncSpeakingPartLabelsV7915();
    bindPreventScrollJumpV7915();
    window.addEventListener('resize', syncSpeakingPartLabelsV7915, { passive: true });
    if (window.IeltsEventBus && typeof window.IeltsEventBus.on === 'function') {
      window.IeltsEventBus.on('tab:changed', syncSpeakingPartLabelsV7915);
      window.IeltsEventBus.emit('stage:v7915:ready', { version: 'v79.15-3stages' });
    }
    setTimeout(syncSpeakingPartLabelsV7915, 250);
  }

  window.syncSpeakingPartLabelsV7915 = syncSpeakingPartLabelsV7915;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV7915);
  } else {
    bootV7915();
  }
})();
;

/* ==================== v799IosReadingProSuite ==================== */
(function () {
  'use strict';
  if (window.__V799_IOS_READING_PRO_INIT__) return;
  window.__V799_IOS_READING_PRO_INIT__ = true;

  const isMob = () => Boolean(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
  const paneScrollMemory = { passage: 0, questions: 0 };
  let lastView = 'passage';

  function syncSheetToggleStates() {
    const sheet = document.getElementById('v798ReadControlSheet');
    if (!sheet) return;
    const checkActive = (id, sel) => {
      const el = id ? document.getElementById(id) : document.querySelector(sel);
      if (!el) return false;
      const cls = el.className || '';
      const txt = el.textContent || '';
      if (id === 'toggleGuidedChunksBtn' || id === 'toggleGuidedGlossBtn') return txt.includes('✓') || cls.includes('bg-emerald-700') || cls.includes('bg-indigo-600');
      if (id === 'toggleReadingViBtn') return cls.includes('bg-indigo-600') || cls.includes('text-white');
      if (id === 'readingFocusModeBtn') return document.body.classList.contains('reading-focus-mode');
      if (id === 'toggleReadingNotesBtn') return txt.includes('Ẩn') || txt.includes('Hide') || Boolean(document.querySelector('.reading-para-note:not(.hidden)'));
      if (sel === '.r-sepia-toggle-btn') return document.body.classList.contains('reading-sepia') || cls.includes('bg-amber-600');
      return false;
    };
    sheet.querySelectorAll('[data-v798-click]').forEach(btn => {
      const id = btn.getAttribute('data-v798-click');
      if (id === 'clearHighlightsBtn' || id === 'readingSkim90Btn') return;
      btn.classList.toggle('is-active', checkActive(id, null));
    });
    sheet.querySelectorAll('[data-v798-sel]').forEach(btn => {
      const sel = btn.getAttribute('data-v798-sel');
      if (sel.includes('font-')) return;
      btn.classList.toggle('is-active', checkActive(null, sel));
    });
  }

  function syncGuidedMiniPill() {
    const pill = document.getElementById('v799GuidedMiniPill');
    const guidedBar = document.getElementById('readingGuidedBar');
    if (!pill || !guidedBar) return;
    pill.classList.toggle('is-visible', !guidedBar.classList.contains('hidden'));
  }

  function updateReadingProgressBar() {
    if (!isMob()) return;
    const fill = document.getElementById('v799ReadProgFill');
    const tabRead = document.getElementById('tab-reading');
    const grid = document.getElementById('readingSplitGrid');
    const activePane = (grid && grid.dataset.mobileView === 'questions')
      ? grid.querySelector(':scope > .ielts-split-right')
      : document.getElementById('readingPassagePane');
    if (!fill || !tabRead || !tabRead.classList.contains('active') || !activePane || activePane.offsetHeight <= 0) return;
    const rect = activePane.getBoundingClientRect();
    const startY = 130;
    const endY = Math.max(startY + 120, window.innerHeight - 70);
    const span = Math.max(1, activePane.offsetHeight - (endY - startY));
    const passed = Math.max(0, startY - rect.top);
    const pct = Math.max(0, Math.min(100, Math.round((passed / span) * 100)));
    fill.style.width = pct + '%';
  }

  function initProReadingFeatures() {
    const splitBar = document.getElementById('readingMobileSplitBarV792');
    const grid = document.getElementById('readingSplitGrid');
    if (!splitBar || !grid) return;

    // 1. Hair-line reading progress bar on sticky bar
    if (!document.getElementById('v799ReadProgTrack')) {
      const track = document.createElement('div');
      track.id = 'v799ReadProgTrack';
      track.innerHTML = '<div id="v799ReadProgFill"></div>';
      splitBar.appendChild(track);
    }

    // 2. Sticky Highlighter Tray right below sticky segmented bar (accessible anywhere while reading)
    if (!document.getElementById('v799StickyHlTray')) {
      const tray = document.createElement('div');
      tray.id = 'v799StickyHlTray';
      tray.setAttribute('role', 'toolbar');
      tray.setAttribute('aria-label', 'Công cụ bôi màu và tra từ nhanh');
      tray.innerHTML =
        '<div class="flex items-center gap-1.5">' +
          '<button type="button" data-v799-hl="yellow" class="v799-hl-dot is-active" style="background:#fcd34d" aria-label="Bút vàng"></button>' +
          '<button type="button" data-v799-hl="green" class="v799-hl-dot" style="background:#6ee7b7" aria-label="Bút xanh lá"></button>' +
          '<button type="button" data-v799-hl="blue" class="v799-hl-dot" style="background:#7dd3fc" aria-label="Bút xanh dương"></button>' +
        '</div>' +
        '<div class="flex items-center gap-1.5">' +
          '<button type="button" id="v799HlApplyBtn" class="v799-hl-action bg-amber-400 text-slate-950">🖍 Bôi màu</button>' +
          '<button type="button" id="v799HlLookupBtn" class="v799-hl-action bg-slate-700 text-white">🔍 Tra từ</button>' +
          '<button type="button" id="v799HlClearBtn" class="v799-hl-action bg-rose-900/70 text-rose-200">✕</button>' +
        '</div>';
      splitBar.insertAdjacentElement('afterend', tray);

      tray.querySelectorAll('[data-v799-hl]').forEach(dot => {
        dot.addEventListener('click', () => {
          const c = dot.getAttribute('data-v799-hl');
          tray.querySelectorAll('[data-v799-hl]').forEach(d => d.classList.toggle('is-active', d === dot));
          document.querySelector('#readingWorkspaceRoom [data-hlcolor="' + c + '"]')?.click();
        });
      });
      tray.querySelector('#v799HlApplyBtn').addEventListener('click', () => document.getElementById('highlightSelectionBtn')?.click());
      tray.querySelector('#v799HlLookupBtn').addEventListener('click', () => document.getElementById('lookupSelectionBtn')?.click());
      tray.querySelector('#v799HlClearBtn').addEventListener('click', () => document.getElementById('clearHighlightsBtn')?.click());

      // Sync tray open state with #v798ReadHlToggleBtn
      const hlToggle = document.getElementById('v798ReadHlToggleBtn');
      if (hlToggle && !hlToggle.__v799TrayBound) {
        hlToggle.__v799TrayBound = true;
        hlToggle.addEventListener('click', () => {
          setTimeout(() => {
            tray.classList.toggle('is-open', document.body.classList.contains('v798-read-hl-open'));
          }, 10);
        });
      }
    }

    // 3. Independent Scroll Position Memory between Passage <-> Questions tabs
    if (!splitBar.__v799ScrollMemBound) {
      splitBar.__v799ScrollMemBound = true;
      splitBar.querySelectorAll('[data-rview]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!isMob()) return;
          const nextView = btn.dataset.rview;
          if (nextView && nextView !== lastView) {
            paneScrollMemory[lastView] = window.scrollY || 0;
            lastView = nextView;
            const targetY = paneScrollMemory[nextView] || 0;
            setTimeout(() => {
              window.scrollTo({ top: targetY, behavior: 'instant' });
              updateReadingProgressBar();
            }, 30);
          }
        }, true);
      });
      // Reset scroll memory when changing passage
      const sel = document.getElementById('readingPassageSelect');
      if (sel) {
        sel.addEventListener('change', () => {
          paneScrollMemory.passage = 0;
          paneScrollMemory.questions = 0;
        });
      }
    }

    // 4. Compact Guided Mode badge inside Passage header (anchored to #readingTitleRowV799)
    const titleRow = document.getElementById('readingTitleRowV799');
    if (titleRow && titleRow.parentNode && !document.getElementById('v799GuidedMiniPill')) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.id = 'v799GuidedMiniPill';
      pill.className = 'mt-1.5';
      pill.textContent = '🌱 Có dẫn dắt';
      pill.title = 'Đang bật chế độ Đọc Có Dẫn Dắt — bấm để mở tùy chỉnh';
      pill.addEventListener('click', () => {
        if (typeof window.openIosReadingSheetV798 === 'function') window.openIosReadingSheetV798();
      });
      titleRow.insertAdjacentElement('afterend', pill);

      const guidedBar = document.getElementById('readingGuidedBar');
      if (guidedBar) {
        new MutationObserver(syncGuidedMiniPill).observe(guidedBar, { attributes: true, attributeFilter: ['class'] });
      }
      syncGuidedMiniPill();
    }

    // 5. Wrap openIosReadingSheetV798 to always sync real toggle states when sheet opens
    if (typeof window.openIosReadingSheetV798 === 'function' && !window.openIosReadingSheetV798.__v799Sync) {
      const origOpen = window.openIosReadingSheetV798;
      const wrappedOpen = function () {
        const r = origOpen.apply(this, arguments);
        syncSheetToggleStates();
        return r;
      };
      wrappedOpen.__v799Sync = true;
      window.openIosReadingSheetV798 = wrappedOpen;
      const openBtn = document.getElementById('v798ReadSheetOpenBtn');
      if (openBtn && !openBtn.__v799SyncBound) {
        openBtn.__v799SyncBound = true;
        openBtn.addEventListener('click', () => setTimeout(syncSheetToggleStates, 20));
      }
    }

    if (!window.__v799ScrollListenerBound) {
      window.__v799ScrollListenerBound = true;
      window.addEventListener('scroll', updateReadingProgressBar, { passive: true });
    }
    updateReadingProgressBar();
  }

  function bootV799() {
    initProReadingFeatures();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(bootV799, 140));
  else setTimeout(bootV799, 140);
  window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV799, 340), { once: true });
})();
;

/* ==================== v799ReadingVocabSuite ==================== */
(function () {
  'use strict';
  if (window.__V799_READING_VOCAB_INIT__) return;
  window.__V799_READING_VOCAB_INIT__ = true;

  const LS_READ_PREFS = 'ielts_reading_prefs_v1';

  // ---------------- 1. UNIFIED FONT SCALE ENGINE (SLIDER + A-/A+ SYNC) ----------------
  function getStoredScale() {
    try {
      const saved = JSON.parse(localStorage.getItem(LS_READ_PREFS) || '{}');
      const sc = Number(saved.scale);
      if (Number.isFinite(sc) && sc >= 0.85 && sc <= 1.35) return Math.round(sc * 100) / 100;
    } catch (e) {}
    const cur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--reading-font-scale'));
    return Number.isFinite(cur) && cur >= 0.85 && cur <= 1.35 ? Math.round(cur * 100) / 100 : 1;
  }

  function applyScaleV799(scale) {
    const clamped = Math.max(0.85, Math.min(1.35, Math.round(Number(scale) * 100) / 100));
    const pctNum = Math.round(clamped * 100);
    document.documentElement.style.setProperty('--reading-font-scale', String(clamped));
    document.querySelectorAll('.r-font-scale-label').forEach(el => { el.textContent = pctNum + '%'; });
    document.querySelectorAll('.r-font-slider').forEach(sl => {
      if (String(sl.value) !== String(pctNum)) sl.value = String(pctNum);
    });
    try {
      const saved = JSON.parse(localStorage.getItem(LS_READ_PREFS) || '{}');
      saved.scale = clamped;
      localStorage.setItem(LS_READ_PREFS, JSON.stringify(saved));
    } catch (e) {}
    return clamped;
  }
  window.setReadingFontScaleV799 = applyScaleV799;

  function wireFontControls() {
    applyScaleV799(getStoredScale());
    document.querySelectorAll('.r-font-slider').forEach(sl => {
      if (sl.__v799Bound) return;
      sl.__v799Bound = true;
      sl.addEventListener('input', () => {
        const val = parseInt(sl.value, 10);
        if (Number.isFinite(val)) applyScaleV799(val / 100);
      });
    });
    // Keep sliders synced when A- / A+ are clicked (in desktop bar, mock bar, or mobile sheet)
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && (e.target.closest('.r-font-dec-btn') || e.target.closest('.r-font-inc-btn') || e.target.closest('[data-v798-sel=".r-font-dec-btn"]') || e.target.closest('[data-v798-sel=".r-font-inc-btn"]'))) {
        setTimeout(() => {
          const raw = parseFloat(document.documentElement.style.getPropertyValue('--reading-font-scale'));
          if (Number.isFinite(raw)) applyScaleV799(raw);
        }, 20);
      }
    });
  }

  // ---------------- 2. FLOATING TOP-CENTER FOCUS PILL WITH X CLOSE ----------------
  function syncFocusPill() {
    const pill = document.getElementById('v799ReadingFocusPill');
    const tabRead = document.getElementById('tab-reading');
    const sheet = document.getElementById('v798ReadControlSheet');
    if (!pill || !tabRead) return;
    const onReading = tabRead.classList.contains('active');
    const sheetOpen = Boolean(sheet && sheet.classList.contains('is-open'));
    const focusOn = document.body.classList.contains('reading-focus-mode');
    pill.classList.toggle('is-visible', onReading && focusOn && !sheetOpen);
    pill.classList.toggle('is-focus-on', focusOn);
    const lbl = document.getElementById('v799ReadingFocusLabel');
    if (lbl) {
      const isEn = document.documentElement.lang === 'en';
      lbl.textContent = focusOn ? (isEn ? 'Focus On' : 'Đang Focus') : 'Focus';
    }
    const rFocusBtn = document.getElementById('readingFocusModeBtn');
    if (rFocusBtn) {
      const isEn = document.documentElement.lang === 'en';
      rFocusBtn.textContent = focusOn ? (isEn ? 'Exit Focus' : 'Thoát Focus') : 'Focus';
    }
  }
  window.syncReadingFocusPillV799 = syncFocusPill;

  function setReadingFocus(on) {
    document.body.classList.toggle('reading-focus-mode', Boolean(on));
    syncFocusPill();
  }

  function wireFocusPill() {
    const toggleBtn = document.getElementById('v799ReadingFocusToggleBtn');
    const closeBtn = document.getElementById('v799ReadingFocusCloseBtn');
    if (toggleBtn && !toggleBtn.__v799Bound) {
      toggleBtn.__v799Bound = true;
      toggleBtn.addEventListener('click', () => {
        setReadingFocus(!document.body.classList.contains('reading-focus-mode'));
      });
    }
    if (closeBtn && !closeBtn.__v799Bound) {
      closeBtn.__v799Bound = true;
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setReadingFocus(false);
      });
    }
    if (!window.__v799FocusTabClickBound) {
      window.__v799FocusTabClickBound = true;
      document.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('[data-tab]')) {
          setTimeout(syncFocusPill, 40);
        }
      });
    }
    window.addEventListener('ielts:tab:changed', () => setTimeout(syncFocusPill, 20));
    window.addEventListener('ielts:body:class', syncFocusPill);
    const sheet = document.getElementById('v798ReadControlSheet');
    if (sheet) {
      new MutationObserver(syncFocusPill).observe(sheet, { attributes: true, attributeFilter: ['class'] });
    }
    syncFocusPill();
  }

  // ---------------- 3. GUIDED READING FIXES (MOBILE HINT JUMP, AUTO-GUIDED SHEET, FALLBACK GLOSSARY) ----------------
  function wireGuidedReadingFixes() {
    // 3a. Mobile Hint Jump: switch to Passage pane if currently viewing Questions on mobile
    if (typeof window.highlightEvidenceV48 === 'function' && !window.highlightEvidenceV48.__v799MobileJump) {
      const origHighlight = window.highlightEvidenceV48;
      const wrapped = function (paraId, quoteText) {
        const isMob = Boolean(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
        const grid = document.getElementById('readingSplitGrid');
        if (isMob && grid && grid.dataset.mobileView === 'questions') {
          const passBtn = document.querySelector('#readingMobileSplitBarV792 [data-rview="passage"]');
          if (passBtn) passBtn.click();
          else grid.dataset.mobileView = 'passage';
          return setTimeout(() => origHighlight.call(this, paraId, quoteText), 40);
        }
        return origHighlight.apply(this, arguments);
      };
      wrapped.__v799MobileJump = true;
      window.highlightEvidenceV48 = wrapped;
    }

    // 3b. Mobile Sheet Auto-Guided: clicking Ngắt cụm (/) or Từ điển chạm in Exam mode activates Guided mode first
    const sheet = document.getElementById('v798ReadControlSheet');
    if (sheet && !sheet.__v799GuidedAuto) {
      sheet.__v799GuidedAuto = true;
      sheet.addEventListener('click', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('[data-v798-click="toggleGuidedChunksBtn"], [data-v798-click="toggleGuidedGlossBtn"]') : null;
        if (!btn) return;
        const guidedBar = document.getElementById('readingGuidedBar');
        if (guidedBar && guidedBar.classList.contains('hidden')) {
          const guidedModeBtn = document.querySelector('#readingModeTabs [data-rmode="guided"]');
          if (guidedModeBtn) guidedModeBtn.click();
        }
      }, true);
    }

    // 3c. Universal Offline Tap-to-Gloss Fallback for non-starter passages in Guided Mode
    function applyFallbackGlossaryIfNeeded() {
      const guidedBar = document.getElementById('readingGuidedBar');
      const glossBtn = document.getElementById('toggleGuidedGlossBtn');
      const body = document.getElementById('readingPassageBody');
      if (!guidedBar || guidedBar.classList.contains('hidden') || !body) return;
      if (glossBtn && glossBtn.textContent && !glossBtn.textContent.includes('✓')) return;
      if (body.querySelector('.guided-gloss-word')) return;

      const vocabPool = [];
      if (Array.isArray(window.VOCAB_DATA)) vocabPool.push(...window.VOCAB_DATA);
      if (Array.isArray(window.CORE_800_WORDS_V58)) vocabPool.push(...window.CORE_800_WORDS_V58);
      if (!vocabPool.length) return;

      const map = new Map();
      for (const item of vocabPool) {
        const w = String(item.word || item.phrase || '').trim();
        const m = String(item.meaning || item.vi || item.def || '').trim();
        if (w.length >= 5 && m && /^[a-zA-Z\s-]+$/.test(w)) {
          const lw = w.toLowerCase();
          if (!map.has(lw)) map.set(lw, { word: w, meaning: m });
        }
      }
      if (!map.size) return;

      const bodyTextLower = (body.textContent || '').toLowerCase();
      const hits = [];
      for (const [lw, entry] of map.entries()) {
        if (bodyTextLower.includes(lw)) {
          hits.push(entry);
          if (hits.length >= 16) break;
        }
      }
      if (!hits.length) return;

      const escRx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const matched = new Set();
      const rx = new RegExp('\\b(' + hits.map(h => escRx(h.word)).sort((a, b) => b.length - a.length).join('|') + ')\\b', 'gi');
      const paras = body.querySelectorAll('p');
      paras.forEach(p => {
        if (p.closest('.reading-vi-box') || p.closest('.reading-para-note')) return;
        const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        let n;
        while ((n = walker.nextNode())) {
          if (n.parentElement && n.parentElement.closest('.guided-gloss-word, .guided-chunk-sep, .user-hl, .evidence-sentence-hit')) continue;
          if (n.nodeValue && rx.test(n.nodeValue)) {
            rx.lastIndex = 0;
            textNodes.push(n);
          }
        }
        textNodes.forEach(tn => {
          const frag = document.createDocumentFragment();
          let lastIdx = 0;
          const str = tn.nodeValue;
          rx.lastIndex = 0;
          let m;
          while ((m = rx.exec(str)) !== null) {
            const lw = m[0].toLowerCase();
            const info = map.get(lw);
            if (!info || matched.has(lw)) continue;
            matched.add(lw);
            if (m.index > lastIdx) frag.appendChild(document.createTextNode(str.slice(lastIdx, m.index)));
            const sp = document.createElement('span');
            sp.className = 'guided-gloss-word';
            sp.dataset.glossWord = info.word;
            sp.dataset.glossMean = info.meaning;
            sp.textContent = m[0];
            frag.appendChild(sp);
            lastIdx = m.index + m[0].length;
          }
          if (lastIdx > 0) {
            if (lastIdx < str.length) frag.appendChild(document.createTextNode(str.slice(lastIdx)));
            tn.parentNode.replaceChild(frag, tn);
          }
        });
      });
    }

    // 3d. Universal Syntactic Phrase Chunking (/) for Guided Mode passages without pre-marked slashes
    function applyAutoChunksIfNeeded() {
      const guidedBar = document.getElementById('readingGuidedBar');
      const chunksBtn = document.getElementById('toggleGuidedChunksBtn');
      const body = document.getElementById('readingPassageBody');
      if (!body) return;
      const inGuided = Boolean(guidedBar && !guidedBar.classList.contains('hidden'));
      const chunksOn = Boolean(!chunksBtn || (chunksBtn.textContent && chunksBtn.textContent.includes('✓')));
      if (!inGuided || !chunksOn) {
        body.querySelectorAll('.v799-auto-chunk').forEach(el => el.remove());
        return;
      }
      if (body.querySelector('.guided-chunk-sep')) return;
      const chunkRx = /(,|;|\s+(?:which|that|although|because|while|whereas|however|therefore|when|where|since|before|after))/gi;
      body.querySelectorAll('p').forEach(p => {
        if (p.closest('.reading-vi-box') || p.closest('.reading-para-note')) return;
        const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
        const nodes = [];
        let n;
        while ((n = walker.nextNode())) {
          if (n.parentElement && n.parentElement.closest('.guided-chunk-sep, .user-hl, strong')) continue;
          if ((n.nodeValue || '').trim().length > 36) nodes.push(n);
        }
        nodes.forEach(tn => {
          const str = tn.nodeValue;
          let lastIdx = 0;
          let inserted = 0;
          const frag = document.createDocumentFragment();
          chunkRx.lastIndex = 0;
          let m;
          while ((m = chunkRx.exec(str)) !== null) {
            const isPunct = m[0] === ',' || m[0] === ';';
            const splitPos = isPunct ? (m.index + m[0].length) : m.index;
            if (splitPos - lastIdx < 24 || str.length - splitPos < 18) continue;
            frag.appendChild(document.createTextNode(str.slice(lastIdx, splitPos)));
            const sep = document.createElement('span');
            sep.className = 'guided-chunk-sep v799-auto-chunk';
            sep.textContent = ' / ';
            frag.appendChild(sep);
            lastIdx = splitPos;
            inserted++;
            if (inserted >= 5) break;
          }
          if (inserted > 0) {
            if (lastIdx < str.length) frag.appendChild(document.createTextNode(str.slice(lastIdx)));
            tn.parentNode.replaceChild(frag, tn);
          }
        });
      });
    }

    const body = document.getElementById('readingPassageBody');
    if (body && !body.__v799GlossObs) {
      body.__v799GlossObs = true;
      let timer = null;
      const runGuidedEnhancers = () => {
        applyAutoChunksIfNeeded();
        applyFallbackGlossaryIfNeeded();
      };
      new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(runGuidedEnhancers, 55);
      }).observe(body, { childList: true });
      const guidedBar = document.getElementById('readingGuidedBar');
      if (guidedBar) {
        new MutationObserver(() => setTimeout(runGuidedEnhancers, 60)).observe(guidedBar, { attributes: true, attributeFilter: ['class'] });
      }
      const chunksBtn = document.getElementById('toggleGuidedChunksBtn');
      if (chunksBtn) {
        chunksBtn.addEventListener('click', () => setTimeout(applyAutoChunksIfNeeded, 50));
      }
      setTimeout(runGuidedEnhancers, 150);
    }
  }

  // ---------------- 4. VOCAB DEFAULT TO 281 CỤM IELTS (SHOW SRS IMMEDIATELY) ----------------
  function enforceVocab281Default() {
    const cardsBtn = document.getElementById('vocabModeCardsBtn');
    const cardsView = document.getElementById('vocabCardsView');
    if (!cardsBtn || !cardsView) return;

    const activate281 = () => {
      const banksGrp = document.querySelector('#vocabNavContainer [data-vgrp="banks"]');
      if (banksGrp) banksGrp.click();
      cardsBtn.click();
    };

    const hasOtherVocabOpen = () => [
      'vocabCore800Panel', 'vocabBridgePanel', 'vocabLearnedPanel',
      'vocabSrsActiveRecallPanel', 'vocabWordFamilyPanel',
      'vocabFillView', 'vocabDictationView', 'vocabDrillView',
      'vocabCollocView', 'vocabParaView'
    ].some(id => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden');
    });

    // On initial boot, ensure 281 Cụm IELTS is active only if no vocab mode is currently visible
    setTimeout(() => {
      if (cardsView.classList.contains('hidden') && !hasOtherVocabOpen()) {
        activate281();
      }
    }, 260);

    // Also on first navigation to Vocab tab in a session (unless another vocab mode is already explicitly open)
    let firstVocabDone = false;
    document.addEventListener('click', (e) => {
      if (firstVocabDone) return;
      if (e.target && e.target.closest && e.target.closest('[data-tab="vocab"]')) {
        firstVocabDone = true;
        setTimeout(() => {
          if (cardsView.classList.contains('hidden') && !hasOtherVocabOpen()) activate281();
        }, 160);
      }
    });
  }

  function boot() {
    wireFontControls();
    wireFocusPill();
    wireGuidedReadingFixes();
    enforceVocab281Default();
  }

  if (window.__IELTS_RUNTIME_READY__) {
    boot();
  } else {
    window.addEventListener('ielts:runtime-ready', boot, { once: true });
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 180));
  }
})();
