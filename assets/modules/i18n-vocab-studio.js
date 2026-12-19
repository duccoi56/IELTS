
/* ==================== v799I18nEngine ==================== */
(function () {
  'use strict';
  if (window.__V799_I18N_INIT__) return;
  window.__V799_I18N_INIT__ = true;

  const LS_LANG_KEY = 'ielts_app_lang';
  let currentLang = 'vi';
  try {
    const saved = localStorage.getItem(LS_LANG_KEY);
    if (saved === 'en' || saved === 'vi') currentLang = saved;
  } catch (e) {}

  const origTextMap = new WeakMap();
  const lastTranslatedMap = new WeakMap();
  const origDocTitle = document.title;
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA', 'SVG']);
  // Protect authentic English headwords and explicit skip markers; allow Vietnamese UI hints/glosses inside reading/listening to translate cleanly
  const PROTECTED_ANCESTOR_SEL = '.vocab-word-head, [data-i18n-skip="true"]';
  const VI_DIACRITIC_RX = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;

  const PACK = window.IELTS_EN_ACADEMIC_PACK || { EXACT_MAP: {}, REGEX_RULES: [], PHRASE_REPLACEMENTS: [] };
  const EXACT_MAP = PACK.EXACT_MAP || {};
  const REGEX_RULES = PACK.REGEX_RULES || [];
  const PHRASE_REPLACEMENTS = PACK.PHRASE_REPLACEMENTS || [];

  function translateViToEn(raw) {
    if (!raw || typeof raw !== 'string') return raw;
    const norm = raw.replace(/\s+/g, ' ').trim();
    if (!norm) return raw;

    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];

    // 1. Exact match (handles both diacritic and non-diacritic Vietnamese UI tokens)
    if (Object.prototype.hasOwnProperty.call(EXACT_MAP, norm)) {
      return lead + EXACT_MAP[norm] + trail;
    }

    if (!VI_DIACRITIC_RX.test(norm)) return raw;

    // 2. Chained regex rules (do NOT short-circuit so compound strings translate completely)
    let out = norm;
    for (let i = 0; i < REGEX_RULES.length; i++) {
      const [rx, rep] = REGEX_RULES[i];
      if (rx.test(out)) {
        out = out.replace(rx, rep);
        if (Object.prototype.hasOwnProperty.call(EXACT_MAP, out)) {
          return lead + EXACT_MAP[out] + trail;
        }
        if (!VI_DIACRITIC_RX.test(out)) {
          return lead + out + trail;
        }
      }
    }

    // 3. Phrase-level academic replacements if Vietnamese still remains
    if (VI_DIACRITIC_RX.test(out)) {
      for (let i = 0; i < PHRASE_REPLACEMENTS.length; i++) {
        const [vi, en] = PHRASE_REPLACEMENTS[i];
        if (out.includes(vi)) out = out.split(vi).join(en);
      }
    }

    return out === norm ? raw : (lead + out + trail);
  }

  function isNodeProtected(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return true;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.closest && el.closest(PROTECTED_ANCESTOR_SEL)) return true;
    return false;
  }

  function processTextNode(tn, lang) {
    if (!tn || !tn.nodeValue || !tn.nodeValue.trim()) return;
    if (isNodeProtected(tn)) return;
    if (!origTextMap.has(tn)) {
      origTextMap.set(tn, tn.nodeValue);
    } else if (lang === 'en' && VI_DIACRITIC_RX.test(tn.nodeValue) && tn.nodeValue !== origTextMap.get(tn) && tn.nodeValue !== lastTranslatedMap.get(tn)) {
      origTextMap.set(tn, tn.nodeValue);
    }
    const orig = origTextMap.get(tn);
    if (lang === 'vi') {
      if (tn.nodeValue !== orig) tn.nodeValue = orig;
      lastTranslatedMap.delete(tn);
    } else {
      const tr = translateViToEn(orig);
      lastTranslatedMap.set(tn, tr);
      if (tr !== tn.nodeValue) tn.nodeValue = tr;
    }
  }

  const ATTRS = ['placeholder', 'title', 'aria-label'];
  function processElementAttrs(el, lang) {
    if (!el || el.nodeType !== 1 || SKIP_TAGS.has(el.tagName)) return;
    if (el.closest && el.closest(PROTECTED_ANCESTOR_SEL)) return;
    for (const attr of ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      const key = 'i18nOrig_' + attr.replace(/[^a-z]/gi, '');
      const lastKey = 'i18nLast_' + attr.replace(/[^a-z]/gi, '');
      const curVal = el.getAttribute(attr);
      if (!(key in el.dataset)) {
        el.dataset[key] = curVal;
      } else if (lang === 'en' && VI_DIACRITIC_RX.test(curVal || '') && curVal !== el.dataset[key] && curVal !== el.dataset[lastKey]) {
        // App JS dynamically updated attribute to a new Vietnamese string
        el.dataset[key] = curVal;
      }
      const orig = el.dataset[key];
      const next = lang === 'vi' ? orig : translateViToEn(orig);
      if (lang === 'en') el.dataset[lastKey] = next;
      else delete el.dataset[lastKey];
      if (el.getAttribute(attr) !== next) el.setAttribute(attr, next);
    }
  }

  function applyTree(root, lang) {
    if (!root) return;
    if (root.nodeType === 3) {
      processTextNode(root, lang);
      return;
    }
    if (root.nodeType === 1) {
      processElementAttrs(root, lang);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let n;
      while ((n = walker.nextNode())) {
        if (n.nodeType === 3) processTextNode(n, lang);
        else if (n.nodeType === 1) processElementAttrs(n, lang);
      }
    }
  }

  function syncLangButtons() {
    const viBtn = document.getElementById('appLangViBtn');
    const enBtn = document.getElementById('appLangEnBtn');
    const badge = document.getElementById('appLangCurrentBadge');
    const isEn = currentLang === 'en';
    if (badge) badge.textContent = isEn ? 'EN' : 'VI';
    if (viBtn) {
      viBtn.className = !isEn
        ? 'app-lang-btn px-2 py-1 rounded-full bg-white text-brand-700 shadow-sm font-extrabold transition-colors'
        : 'app-lang-btn px-2 py-1 rounded-full text-slate-600 hover:text-slate-900 font-bold transition-colors';
    }
    if (enBtn) {
      enBtn.className = isEn
        ? 'app-lang-btn px-2 py-1 rounded-full bg-white text-brand-700 shadow-sm font-extrabold transition-colors'
        : 'app-lang-btn px-2 py-1 rounded-full text-slate-600 hover:text-slate-900 font-bold transition-colors';
    }
    const streakNumEl = document.getElementById('streakCounter');
    const streakUnitEl = document.getElementById('streakUnitLabel');
    if (streakUnitEl) {
      const n = Number((streakNumEl && streakNumEl.textContent) || 0);
      streakUnitEl.textContent = isEn ? (n === 1 ? 'day' : 'days') : 'ngày';
    }
    document.querySelectorAll('#iphoneBottomNav [data-nav-vi]').forEach(el => {
      el.textContent = isEn ? (el.getAttribute('data-nav-en') || el.textContent) : (el.getAttribute('data-nav-vi') || el.textContent);
    });
  }

  let isMutating = false;
  let observerStarted = false;
  let activeObserver = null;
  function stopObserver() {
    if (activeObserver) {
      try { activeObserver.disconnect(); } catch (e) {}
      activeObserver = null;
    }
    observerStarted = false;
  }
  function setLanguage(lang, opts) {
    const target = lang === 'en' ? 'en' : 'vi';
    if (target === 'en') {
      if (!observerStarted && document.body) startObserver();
    } else {
      stopObserver();
    }
    currentLang = target;
    try { localStorage.setItem(LS_LANG_KEY, target); } catch (e) {}
    document.documentElement.lang = target;
    document.body.classList.toggle('app-lang-en', target === 'en');
    document.title = target === 'en' ? translateViToEn(origDocTitle) : origDocTitle;
    syncLangButtons();

    isMutating = true;
    try {
      applyTree(document.body, target);
      if (typeof window.syncReadingFocusPillV799 === 'function') window.syncReadingFocusPillV799();
    } finally {
      isMutating = false;
    }

    if (!(opts && opts.silent) && typeof window.showToast === 'function') {
      window.showToast(
        target === 'en'
          ? 'Application language switched to Academic English (EN).'
          : 'Đã chuyển ngôn ngữ ứng dụng sang Tiếng Việt (VI).',
        'info'
      );
    }
  }

  window.IeltsI18nV799 = {
    getLanguage: () => currentLang,
    setLanguage,
    translate: translateViToEn
  };

  function hookDialogsAndToast() {
    if (typeof window.showToast === 'function' && !window.showToast.__v799I18n) {
      const origToast = window.showToast;
      const wrappedToast = function (msg, type, duration) {
        const outMsg = (currentLang === 'en' && typeof msg === 'string') ? translateViToEn(msg) : msg;
        return origToast.call(this, outMsg, type, duration);
      };
      wrappedToast.__v799I18n = true;
      window.showToast = wrappedToast;
    }
    if (typeof window.alert === 'function' && !window.alert.__v799I18n) {
      const origAlert = window.alert.bind(window);
      const wrappedAlert = function (msg) {
        return origAlert((currentLang === 'en' && typeof msg === 'string') ? translateViToEn(msg) : msg);
      };
      wrappedAlert.__v799I18n = true;
      window.alert = wrappedAlert;
    }
    if (typeof window.confirm === 'function' && !window.confirm.__v799I18n) {
      const origConfirm = window.confirm.bind(window);
      const wrappedConfirm = function (msg) {
        return origConfirm((currentLang === 'en' && typeof msg === 'string') ? translateViToEn(msg) : msg);
      };
      wrappedConfirm.__v799I18n = true;
      window.confirm = wrappedConfirm;
    }
  }

  function startObserver() {
    if (observerStarted || activeObserver || !document.body) return;
    observerStarted = true;
    const obs = new MutationObserver((mutations) => {
      if (currentLang !== 'en' || isMutating) return;
      const batch = new Set();
      for (const m of mutations) {
        if (m.type === 'childList') {
          m.addedNodes.forEach(n => {
            if (n.nodeType === 1 || n.nodeType === 3) batch.add(n);
          });
        } else if (m.type === 'characterData' && m.target) {
          if (VI_DIACRITIC_RX.test(m.target.nodeValue || '') && m.target.nodeValue !== lastTranslatedMap.get(m.target)) {
            origTextMap.set(m.target, m.target.nodeValue);
            batch.add(m.target);
          }
        } else if (m.type === 'attributes' && m.target) {
          batch.add(m.target);
        }
      }
      if (!batch.size) return;
      isMutating = true;
      try {
        batch.forEach(node => {
          if (document.body.contains(node)) applyTree(node, 'en');
        });
        obs.takeRecords();
      } finally {
        isMutating = false;
      }
    });
    activeObserver = obs;
    obs.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title', 'aria-label']
    });
  }

  function boot() {
    hookDialogsAndToast();
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('[data-app-lang]') : null;
      if (!btn) return;
      e.stopPropagation();
      const target = btn.getAttribute('data-app-lang');
      if (target) setLanguage(target);
    });
    syncLangButtons();
    if (currentLang === 'en') {
      setTimeout(() => setLanguage('en', { silent: true }), 120);
    }
  }

  let booted = false;
  function safeBoot() {
    if (booted) return;
    booted = true;
    boot();
  }
  if (document.body) {
    safeBoot();
  } else {
    document.addEventListener('DOMContentLoaded', safeBoot, { once: true });
  }
  window.addEventListener('ielts:runtime-ready', () => {
    hookDialogsAndToast();
    if (currentLang === 'en') setLanguage('en', { silent: true });
  }, { once: true });
})();
;

/* ==================== v799SheetPullDownSuite ==================== */
(function () {
  'use strict';
  if (window.__V799_SHEET_PULLDOWN_INIT__) return;
  window.__V799_SHEET_PULLDOWN_INIT__ = true;

  function isMobileSheetMode() {
    return Boolean(
      (document.body && document.body.getAttribute('data-layout') === 'iphone') ||
      (window.matchMedia && window.matchMedia('(max-width: 768px)').matches)
    );
  }

  function attachSheetPullDown(sheet, getBackdrop, onClose, opts) {
    if (!sheet || sheet.__v799PullDownBound) return;
    sheet.__v799PullDownBound = true;
    const onlyMobile = Boolean(opts && opts.onlyMobile);

    let tracking = false;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let lastY = 0;
    let lastTs = 0;
    let velocityY = 0;
    let currentDy = 0;
    let fromTopZone = false;

    const isSheetOpen = () => {
      if (onlyMobile && !isMobileSheetMode()) return false;
      if (sheet.id === 'headerUtilityMenu') return !sheet.classList.contains('hidden');
      return sheet.classList.contains('is-open');
    };

    const isInteractiveInput = (target) => {
      if (!target || !target.closest) return false;
      return Boolean(target.closest('input, select, textarea, [contenteditable="true"]'));
    };

    const cleanupInlineStyles = (backdrop) => {
      sheet.classList.remove('v799-sheet-dragging');
      document.body.classList.remove('v799-sheet-drag-lock');
      sheet.style.transition = '';
      sheet.style.transform = '';
      if (backdrop) {
        backdrop.style.transition = '';
        backdrop.style.opacity = '';
      }
    };

    const startGesture = (clientX, clientY, target) => {
      if (!isSheetOpen()) return;
      if (isInteractiveInput(target)) return;
      const rect = sheet.getBoundingClientRect();
      const relY = clientY - rect.top;
      const hitHandle = Boolean(target && target.closest && target.closest('.v791-sheet-handle'));
      fromTopZone = hitHandle || relY <= 84;
      // Only track if starting in the top handle/header zone OR when content is scrolled to the very top
      if (!fromTopZone && sheet.scrollTop > 2) return;
      tracking = true;
      dragging = false;
      startX = clientX;
      startY = clientY;
      lastY = clientY;
      lastTs = performance.now();
      velocityY = 0;
      currentDy = 0;
    };

    const moveGesture = (clientX, clientY, ev) => {
      if (!tracking) return;
      const dx = clientX - startX;
      const dy = clientY - startY;

      if (!dragging) {
        if (dy < 6) {
          // Upward scroll inside sheet: cancel pull-down tracking
          if (dy < -6) tracking = false;
          return;
        }
        if (Math.abs(dx) > dy * 0.9 && !fromTopZone) {
          tracking = false;
          return;
        }
        if (!fromTopZone && sheet.scrollTop > 2) {
          tracking = false;
          return;
        }
        dragging = true;
        sheet.classList.add('v799-sheet-dragging');
        document.body.classList.add('v799-sheet-drag-lock');
        sheet.style.transition = 'none';
        const bd = typeof getBackdrop === 'function' ? getBackdrop() : null;
        if (bd) bd.style.transition = 'none';
      }

      if (dragging) {
        if (ev && ev.cancelable) ev.preventDefault();
        const now = performance.now();
        const dt = Math.max(1, now - lastTs);
        velocityY = (clientY - lastY) / dt;
        lastY = clientY;
        lastTs = now;
        currentDy = Math.max(0, dy);
        sheet.style.transform = 'translate3d(0,' + currentDy.toFixed(1) + 'px,0)';
        const bd = typeof getBackdrop === 'function' ? getBackdrop() : null;
        if (bd) {
          const fade = Math.max(0.12, 1 - currentDy / 380);
          bd.style.opacity = String(fade.toFixed(3));
        }
      }
    };

    const endGesture = () => {
      if (!tracking) return;
      tracking = false;
      if (!dragging) return;
      dragging = false;

      const bd = typeof getBackdrop === 'function' ? getBackdrop() : null;
      const sheetH = Math.max(240, sheet.getBoundingClientRect().height || 400);
      const distThreshold = Math.min(100, sheetH * 0.24);
      const shouldDismiss = currentDy >= distThreshold || (currentDy >= 28 && velocityY >= 0.5);

      if (shouldDismiss) {
        sheet.style.transition = 'transform 0.18s cubic-bezier(0.32, 0.72, 0, 1)';
        sheet.style.transform = 'translate3d(0,104%,0)';
        if (bd) {
          bd.style.transition = 'opacity 0.18s ease';
          bd.style.opacity = '0';
        }
        window.setTimeout(() => {
          try { if (typeof onClose === 'function') onClose(); } catch (e) {}
          cleanupInlineStyles(bd);
        }, 185);
      } else {
        sheet.style.transition = 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)';
        sheet.style.transform = 'translate3d(0,0,0)';
        if (bd) {
          bd.style.transition = 'opacity 0.2s ease';
          bd.style.opacity = '';
        }
        window.setTimeout(() => cleanupInlineStyles(bd), 245);
      }
    };

    // Touch events (iOS Safari / Android Chrome native)
    sheet.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      startGesture(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }, { passive: true });
    sheet.addEventListener('touchmove', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      moveGesture(e.touches[0].clientX, e.touches[0].clientY, e);
    }, { passive: false });
    sheet.addEventListener('touchend', endGesture, { passive: true });
    sheet.addEventListener('touchcancel', endGesture, { passive: true });

    // Mouse drag fallback on top handle/header zone (for iPad trackpad & desktop responsive testing)
    sheet.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      const rect = sheet.getBoundingClientRect();
      const hitHandle = Boolean(e.target && e.target.closest && e.target.closest('.v791-sheet-handle'));
      if (!hitHandle && (e.clientY - rect.top) > 64) return;
      if (e.target && e.target.closest && e.target.closest('button, a, input, select')) return;
      startGesture(e.clientX, e.clientY, e.target);
    });
    window.addEventListener('mousemove', (e) => {
      if (!tracking) return;
      moveGesture(e.clientX, e.clientY, e);
    });
    window.addEventListener('mouseup', () => {
      if (tracking) endGesture();
    });
  }

  window.attachSheetPullDownV799 = attachSheetPullDown;

  function wireAllSheets() {
    attachSheetPullDown(
      document.getElementById('v799ListenControlSheet'),
      () => document.getElementById('v799ListenSheetBackdrop'),
      () => {
        if (typeof window.closeIosListeningSheetV799 === 'function') window.closeIosListeningSheetV799();
        else document.getElementById('v799CloseListenSheetBtn')?.click();
      }
    );
    attachSheetPullDown(
      document.getElementById('v798ReadControlSheet'),
      () => document.getElementById('v798ReadSheetBackdrop'),
      () => {
        if (typeof window.closeIosReadingSheetV798 === 'function') window.closeIosReadingSheetV798();
        else document.getElementById('v798CloseReadSheetBtn')?.click();
      }
    );
    attachSheetPullDown(
      document.getElementById('mobileMoreSheetV791'),
      () => document.getElementById('v791SheetBackdrop'),
      () => { document.getElementById('v791SheetBackdrop')?.click(); }
    );
    attachSheetPullDown(
      document.getElementById('headerUtilityMenu'),
      () => document.getElementById('v791SheetBackdrop'),
      () => {
        const m = document.getElementById('headerUtilityMenu');
        if (m) m.classList.add('hidden');
        const btn = document.getElementById('headerMoreMenuBtn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        document.getElementById('v791SheetBackdrop')?.classList.remove('is-open');
      },
      { onlyMobile: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireAllSheets, { once: true });
  } else {
    wireAllSheets();
  }
  window.addEventListener('ielts:runtime-ready', wireAllSheets, { once: true });
})();
;

/* ==================== v80MinimalVocabSuite ==================== */
(function () {
  'use strict';
  if (window.__V80_MINIMAL_VOCAB_INIT__) return;
  window.__V80_MINIMAL_VOCAB_INIT__ = true;

  const MODE_META = {
    vocabModeCardsBtn: { label: '🎓 281 Cụm IELTS', group: 'banks', view: 'vocabCardsView' },
    vocabModeCore800Btn: { label: '🌱 800 Từ Cốt lõi', group: 'banks', view: 'vocabCore800Panel' },
    vocabModeBridgeBtn: { label: '🌉 Cầu nối B1–B2', group: 'banks', view: 'vocabBridgePanel' },
    vocabModeLearnedBtn: { label: '📖 Sổ từ đã học', group: 'banks', view: 'vocabLearnedPanel' },
    vocabModeSrsActiveBtn: { label: '⚡ Ôn SRS chủ động', group: 'practice', view: 'vocabSrsActiveRecallPanel' },
    vocabModeFillBtn: { label: '✍️ Điền từ ngữ cảnh', group: 'practice', view: 'vocabFillView' },
    vocabModeDictBtn: { label: '🎧 Chép chính tả', group: 'practice', view: 'vocabDictationView' },
    vocabModeDrillBtn: { label: '🚀 Nâng Band', group: 'practice', view: 'vocabDrillView' },
    vocabModeCollocBtn: { label: '🧩 Ghép Collocation', group: 'practice', view: 'vocabCollocView' },
    vocabModeWordFamilyBtn: { label: '🧬 Word Family', group: 'advanced', view: 'vocabWordFamilyPanel' },
    vocabModeParaBtn: { label: '🔁 Bảng Paraphrase', group: 'advanced', view: 'vocabParaView' }
  };

  let activeModeId = 'vocabModeCardsBtn';

  function detectActiveModeFromDOM() {
    for (const [btnId, meta] of Object.entries(MODE_META)) {
      const v = document.getElementById(meta.view);
      if (v && !v.classList.contains('hidden')) {
        activeModeId = btnId;
        return btnId;
      }
    }
    return activeModeId;
  }

  function openVocabSheet() {
    if (typeof window.closeIosReadingSheetV798 === 'function') window.closeIosReadingSheetV798();
    if (typeof window.closeIosListeningSheetV799 === 'function') window.closeIosListeningSheetV799();
    const moreSh = document.getElementById('mobileMoreSheetV791');
    if (moreSh) { moreSh.classList.remove('is-open'); moreSh.setAttribute('aria-hidden', 'true'); }
    const moreBd = document.getElementById('v791SheetBackdrop');
    if (moreBd) moreBd.classList.remove('is-open');
    const utilM = document.getElementById('headerUtilityMenu');
    if (utilM) utilM.classList.add('hidden');
    syncVocabMinimalUI();
    const sheet = document.getElementById('v80VocabControlSheet');
    const bd = document.getElementById('v80VocabSheetBackdrop');
    if (sheet) {
      sheet.classList.add('is-open');
      sheet.setAttribute('aria-hidden', 'false');
    }
    if (bd) bd.classList.add('is-open');
  }

  function closeVocabSheet() {
    const sheet = document.getElementById('v80VocabControlSheet');
    const bd = document.getElementById('v80VocabSheetBackdrop');
    if (sheet) {
      sheet.classList.remove('is-open');
      sheet.setAttribute('aria-hidden', 'true');
    }
    if (bd) bd.classList.remove('is-open');
  }
  window.openVocabControlSheetV80 = openVocabSheet;
  window.closeVocabControlSheetV80 = closeVocabSheet;

  function portalFiltersIntoSheet() {
    const lv = document.getElementById('vocabLevelFilters');
    const lvMount = document.getElementById('v80VocabSheetLevelMount');
    if (lv && lvMount && lv.parentNode !== lvMount) lvMount.appendChild(lv);

    const reg = document.getElementById('vocabRegisterFilter');
    const regMount = document.getElementById('v80VocabSheetRegisterMount');
    if (reg && regMount && reg.parentNode !== regMount) {
      reg.classList.add('w-full');
      regMount.appendChild(reg);
    }

    const tp = document.getElementById('vocabTopicFilters');
    const tpMount = document.getElementById('v80VocabSheetTopicMount');
    if (tp && tpMount && tp.parentNode !== tpMount) tpMount.appendChild(tp);
  }

  function syncVocabMinimalUI() {
    detectActiveModeFromDOM();
    const meta = MODE_META[activeModeId] || MODE_META.vocabModeCardsBtn;
    const pickerLbl = document.getElementById('v80VocabModePickerLabel');
    if (pickerLbl) pickerLbl.textContent = meta.label;

    // Highlight active mode pill in sheet
    document.querySelectorAll('#v80VocabControlSheet [data-v80-vmode]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.v80Vmode === activeModeId);
    });

    // Sync KPI numbers from legacy DOM nodes
    const dueTxt = (document.getElementById('vocabKpiDue')?.textContent || '0 từ').trim();
    const dueNum = (dueTxt.match(/\d+/) || ['0'])[0];
    const mastTxt = (document.getElementById('vocabKpiMastered')?.textContent || '0 / 1.939').trim();
    const custTxt = (document.getElementById('vocabKpiCustom')?.textContent || '0 thẻ').trim();
    const learnedCnt = (document.getElementById('vocabModeLearnedCount')?.textContent || '0').trim();

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('v80VocabQuickDuePill', dueNum);
    setTxt('v80MiniStatDue', dueTxt);
    setTxt('v80MiniStatMastered', mastTxt);
    setTxt('v80MiniStatCustom', custTxt);
    setTxt('v80SheetStatDue', dueTxt);
    setTxt('v80SheetStatMastered', mastTxt);
    setTxt('v80SheetStatCustom', custTxt);
    setTxt('v80SheetLearnedCnt', learnedCnt);

    // Sync accent pills
    const accSel = document.getElementById('vocabAccentSelect');
    const curAcc = accSel ? accSel.value : 'en-GB';
    document.querySelectorAll('#v80VocabSheetAccents [data-v80-vacc]').forEach(b => {
      b.classList.toggle('is-active', b.dataset.v80Vacc === curAcc);
    });

    // Sync due-only & review-only toggle visual states
    const dueLbl = document.getElementById('dueOnlyLabel')?.textContent || '';
    const dueOn = /Bật|On/i.test(dueLbl);
    const revLbl = document.getElementById('reviewOnlyLabel')?.textContent || '';
    const revOn = /Bật|On/i.test(revLbl);
    const dueBtn = document.getElementById('v80SheetDueToggleBtn');
    const revBtn = document.getElementById('v80SheetReviewToggleBtn');
    if (dueBtn) dueBtn.classList.toggle('is-active', dueOn);
    if (revBtn) revBtn.classList.toggle('is-active', revOn);

    // Count active filters for badge
    const regVal = document.getElementById('vocabRegisterFilter')?.value || 'all';
    const advCount = (dueOn ? 1 : 0) + (revOn ? 1 : 0) + (regVal !== 'all' ? 1 : 0);
    const badge = document.getElementById('v80VocabFilterCountBadge');
    if (badge) {
      badge.textContent = String(advCount);
      badge.classList.toggle('hidden', advCount === 0);
    }
  }
  window.syncVocabMinimalUIV80 = syncVocabMinimalUI;

  function triggerVocabMode(btnId) {
    const meta = MODE_META[btnId];
    if (meta && meta.group) {
      const grpBtn = document.querySelector('#vocabNavContainer [data-vgrp="' + meta.group + '"]');
      if (grpBtn) grpBtn.click();
    }
    let target = document.getElementById(btnId);
    if (!target && btnId === 'vocabModeSrsActiveBtn') {
      target = document.getElementById('vocabHeroQuickSrsBtn');
    }
    if (target) target.click();
    activeModeId = btnId;
    closeVocabSheet();
    setTimeout(syncVocabMinimalUI, 60);
    try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) {}
  }

  function mountMinimalVocabBar() {
    const tabVocab = document.getElementById('tab-vocab');
    if (!tabVocab || document.getElementById('v80VocabMinimalBar')) return;

    const bar = document.createElement('div');
    bar.id = 'v80VocabMinimalBar';
    bar.innerHTML =
      '<button type="button" id="v80VocabModePickerBtn" aria-label="Chọn kho từ và chế độ học">' +
        '<span id="v80VocabModePickerLabel" class="truncate">🎓 281 Cụm IELTS</span>' +
        '<span class="text-[11px] opacity-75 shrink-0">▾</span>' +
      '</button>' +
      '<div class="hidden md:flex items-center gap-1.5">' +
        '<button type="button" id="v80MiniStatDueBtn" class="v80-vmini-stat">⏰ <span id="v80MiniStatDue">0 từ</span></button>' +
        '<button type="button" id="v80MiniStatMasteredBtn" class="v80-vmini-stat">✅ <span id="v80MiniStatMastered">0 / 1.939</span></button>' +
        '<button type="button" id="v80MiniStatCustomBtn" class="v80-vmini-stat">🗂️ <span id="v80MiniStatCustom">0 thẻ</span></button>' +
      '</div>' +
      '<div class="flex items-center gap-1.5 shrink-0">' +
        '<button type="button" id="v82VocabBarIpaBtn" class="hidden sm:inline-flex v80-vmini-stat" title="Mở 30 Bài Phonics &amp; 44 Âm IPA">🔤 Ngữ âm / IPA</button>' +
        '<button type="button" id="v80VocabQuickSrsBtn" title="Ôn ngay các từ đến hạn SM-2 SRS">' +
          '⚡ Ôn <span id="v80VocabQuickDuePill" class="px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] font-extrabold">0</span>' +
        '</button>' +
        '<button type="button" id="v80VocabOpenSheetBtn" aria-label="Mở bộ lọc và phòng luyện Từ vựng">' +
          '⚙️ <span class="hidden sm:inline">Lọc</span>' +
          '<span id="v80VocabFilterCountBadge" class="hidden px-1.5 py-0.5 rounded-full bg-brand-600 text-white text-[10px] font-extrabold">0</span>' +
        '</button>' +
      '</div>';

    tabVocab.prepend(bar);

    // Wire top bar interactions
    document.getElementById('v80VocabModePickerBtn')?.addEventListener('click', openVocabSheet);
    document.getElementById('v80VocabOpenSheetBtn')?.addEventListener('click', openVocabSheet);
    document.getElementById('v80VocabQuickSrsBtn')?.addEventListener('click', () => {
      document.getElementById('vocabHeroQuickSrsBtn')?.click();
      setTimeout(syncVocabMinimalUI, 80);
    });
    document.getElementById('v80MiniStatDueBtn')?.addEventListener('click', () => {
      document.getElementById('vocabKpiDueBtn')?.click();
      setTimeout(syncVocabMinimalUI, 80);
    });
    document.getElementById('v80MiniStatMasteredBtn')?.addEventListener('click', () => {
      document.getElementById('vocabKpiMasteredBtn')?.click();
      setTimeout(syncVocabMinimalUI, 80);
    });
    document.getElementById('v80MiniStatCustomBtn')?.addEventListener('click', () => {
      document.getElementById('vocabKpiCustomBtn')?.click();
      setTimeout(syncVocabMinimalUI, 80);
    });

    // Wire flashcard inline Quiz button
    document.getElementById('v80VocabCardQuizBtn')?.addEventListener('click', () => {
      document.getElementById('srsQuizToggleBtn')?.click();
    });

    // Wire mobile collapsible Queue toggle
    const qToggle = document.getElementById('v80VocabQueueMobileToggle');
    const qPane = document.getElementById('vocabQueuePane');
    if (qToggle && qPane) {
      qToggle.addEventListener('click', () => {
        const exp = qPane.classList.toggle('is-expanded');
        qToggle.textContent = exp ? 'Thu gọn ▴' : 'Mở danh sách ▾';
      });
    }

    // Wire Sheet close + Escape + Pull-Down gesture
    document.getElementById('v80CloseVocabSheetBtn')?.addEventListener('click', closeVocabSheet);
    document.getElementById('v80VocabSheetBackdrop')?.addEventListener('click', closeVocabSheet);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const sh = document.getElementById('v80VocabControlSheet');
        if (sh && sh.classList.contains('is-open')) closeVocabSheet();
      }
    });

    if (typeof window.attachSheetPullDownV799 === 'function') {
      window.attachSheetPullDownV799(
        document.getElementById('v80VocabControlSheet'),
        () => document.getElementById('v80VocabSheetBackdrop'),
        closeVocabSheet,
        { onlyMobile: true }
      );
    }

    // Wire Sheet mode buttons
    document.querySelectorAll('#v80VocabControlSheet [data-v80-vmode]').forEach(btn => {
      btn.addEventListener('click', () => triggerVocabMode(btn.dataset.v80Vmode));
    });

    // Wire Sheet KPI buttons
    document.getElementById('v80SheetStatDueBtn')?.addEventListener('click', () => {
      document.getElementById('vocabKpiDueBtn')?.click();
      closeVocabSheet();
      setTimeout(syncVocabMinimalUI, 80);
    });
    document.getElementById('v80SheetStatMasteredBtn')?.addEventListener('click', () => {
      document.getElementById('vocabKpiMasteredBtn')?.click();
      closeVocabSheet();
      setTimeout(syncVocabMinimalUI, 80);
    });
    document.getElementById('v80SheetStatCustomBtn')?.addEventListener('click', () => {
      document.getElementById('vocabKpiCustomBtn')?.click();
      closeVocabSheet();
      setTimeout(syncVocabMinimalUI, 80);
    });

    // Wire Sheet accent buttons
    document.querySelectorAll('#v80VocabSheetAccents [data-v80-vacc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const accSel = document.getElementById('vocabAccentSelect');
        if (accSel) {
          accSel.value = btn.dataset.v80Vacc;
          accSel.dispatchEvent(new Event('change', { bubbles: true }));
        }
        syncVocabMinimalUI();
      });
    });

    // Wire Sheet Due-Only & Review-Only toggles
    document.getElementById('v80SheetDueToggleBtn')?.addEventListener('click', () => {
      document.getElementById('toggleDueOnlyBtn')?.click();
      setTimeout(syncVocabMinimalUI, 40);
    });
    document.getElementById('v80SheetReviewToggleBtn')?.addEventListener('click', () => {
      document.getElementById('toggleReviewOnlyBtn')?.click();
      setTimeout(syncVocabMinimalUI, 40);
    });

    async function launchVocabPronunciationV82(kind) {
      closeVocabSheet();
      if (kind === 'phonics') {
        if (!window.PreIeltsBridgeV70 && window.IeltsLazyLoader?.loadSkillChunk) {
          await window.IeltsLazyLoader.loadSkillChunk('dashboard');
        }
        if (window.PreIeltsBridgeV70 && typeof window.PreIeltsBridgeV70.open === 'function') {
          window.PreIeltsBridgeV70.open('phonics');
        }
      } else {
        if (typeof window.openPreIeltsHubV66 !== 'function' && window.IeltsLazyLoader?.loadSkillChunk) {
          await window.IeltsLazyLoader.loadSkillChunk('dashboard');
        }
        if (typeof window.openPreIeltsHubV66 === 'function') {
          window.openPreIeltsHubV66('ipa');
        }
      }
    }
    document.getElementById('v82SheetOpenPhonicsBtn')?.addEventListener('click', () => launchVocabPronunciationV82('phonics'));
    document.getElementById('v82SheetOpenIpa44Btn')?.addEventListener('click', () => launchVocabPronunciationV82('ipa'));
    document.getElementById('v82VocabBarIpaBtn')?.addEventListener('click', () => launchVocabPronunciationV82('ipa'));

    function syncFrontOveruseBadgeV82() {
      const wEl = document.getElementById('cardWord');
      const badge = document.getElementById('cardFrontOveruseBadgeV82');
      if (!wEl || !badge) return;
      const word = (wEl.textContent || '').trim().toLowerCase();
      const map = window.VOCAB_OVERUSE_ALERTS_V65 || {};
      const msg = map[word] || '';
      const isFlagged = Boolean(msg) || word === 'raise public awareness' || word === 'play a vital role' || word === 'double-edged sword' || word === 'nowadays';
      badge.classList.toggle('hidden', !isFlagged);
      if (isFlagged && msg) badge.title = msg;
    }
    const cardWordEl = document.getElementById('cardWord');
    if (cardWordEl && !cardWordEl.__v82OveruseObs) {
      cardWordEl.__v82OveruseObs = true;
      new MutationObserver(syncFrontOveruseBadgeV82).observe(cardWordEl, { childList: true, characterData: true, subtree: true });
      syncFrontOveruseBadgeV82();
    }

    // Sync whenever user clicks any tab or vocab control or filter
    document.addEventListener('click', (e) => {
      if (!e.target || !e.target.closest) return;
      if (e.target.closest('[data-tab="vocab"], #vocabNavContainer, .srs-rate-btn, #vocabLevelFilters, #vocabTopicFilters')) {
        setTimeout(() => {
          portalFiltersIntoSheet();
          syncVocabMinimalUI();
          syncFrontOveruseBadgeV82();
        }, 80);
      }
    });
    document.addEventListener('change', (e) => {
      if (e.target && (e.target.id === 'vocabRegisterFilter' || e.target.id === 'vocabAccentSelect')) {
        setTimeout(() => {
          syncVocabMinimalUI();
          syncFrontOveruseBadgeV82();
        }, 40);
      }
    });

    portalFiltersIntoSheet();
    syncVocabMinimalUI();
  }

  // Wrap refreshVocabStudioHeaderV724 when available so KPI updates stay live
  function hookRefresh() {
    if (typeof window.refreshVocabStudioHeaderV724 === 'function' && !window.refreshVocabStudioHeaderV724.__v80Hooked) {
      const orig = window.refreshVocabStudioHeaderV724;
      const wrapped = function () {
        const r = orig.apply(this, arguments);
        portalFiltersIntoSheet();
        syncVocabMinimalUI();
        return r;
      };
      wrapped.__v80Hooked = true;
      window.refreshVocabStudioHeaderV724 = wrapped;
    }
  }

  function boot() {
    mountMinimalVocabBar();
    hookRefresh();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
  window.addEventListener('ielts:runtime-ready', () => {
    boot();
    setTimeout(() => {
      portalFiltersIntoSheet();
      syncVocabMinimalUI();
    }, 180);
  }, { once: true });
})();
;

/* ==================== v81TriModeStudioSuite ==================== */
(function () {
  'use strict';
  if (window.__V81_TRIMODE_INIT__) return;
  window.__V81_TRIMODE_INIT__ = true;

  const LS_COLLAPSE_KEY = 'ielts_v81_sidebar_collapsed';
  const NAV_GROUPS = [
    {
      label: 'Học hằng ngày',
      items: [
        { id: 'dashboard', label: 'Tổng quan', icon: 'layout-dashboard' },
        { id: 'vocab', label: 'Từ vựng', icon: 'book-open-check' },
        { id: 'grammar', label: 'Ngữ pháp', icon: 'spell-check' }
      ]
    },
    {
      label: '4 Kỹ năng',
      items: [
        { id: 'reading', label: 'Reading', icon: 'file-search' },
        { id: 'listening', label: 'Listening', icon: 'headphones' },
        { id: 'writing', label: 'Writing', icon: 'pen-tool' },
        { id: 'speaking', label: 'Speaking', icon: 'mic' }
      ]
    },
    {
      label: 'Thi & Tra cứu',
      items: [
        { id: 'mocktest', label: 'Thi thử', icon: 'award' },
        { id: 'errorlog', label: 'Sổ lỗi', icon: 'bookmark-x', hasBadge: true },
        { id: 'handbook', label: 'Cẩm nang', icon: 'compass' }
      ]
    }
  ];

  const TAB_LABEL_MAP = {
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

  function getActiveTabId() {
    const activePanel = document.querySelector('section.tab-panel.active');
    if (activePanel && activePanel.id && activePanel.id.startsWith('tab-')) {
      return activePanel.id.replace('tab-', '');
    }
    return (window.appState && window.appState.activeTab) || 'dashboard';
  }

  function isTypingTarget(el) {
    if (!el || !el.tagName) return false;
    const tag = el.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || Boolean(el.isContentEditable);
  }

  function hasBlockingOverlayOpen() {
    return Boolean(document.querySelector(
      '#v80VocabControlSheet.is-open, #mobileMoreSheetV791.is-open, [id$="Modal"]:not(.hidden), #quickSearchModalV80:not(.hidden)'
    ));
  }

  // ==================== 1. BUILD LEFT COLLAPSIBLE SIDEBAR & HEADER CONTROLS ====================
  function mountLeftSidebar() {
    if (document.getElementById('v81LeftSidebar')) return;

    const aside = document.createElement('aside');
    aside.id = 'v81LeftSidebar';
    aside.setAttribute('aria-label', 'Thanh điều hướng Studio');

    let navHtml = '';
    for (const grp of NAV_GROUPS) {
      navHtml += '<div class="v81-side-group-lbl">' + grp.label + '</div>';
      for (const it of grp.items) {
        navHtml +=
          '<button type="button" class="v81-side-item" data-v81-tab="' + it.id + '" title="' + it.label + '">' +
            '<i data-lucide="' + it.icon + '"></i>' +
            '<span class="v81-side-lbl truncate">' + it.label + '</span>' +
            (it.hasBadge ? '<span id="v81SideErrorBadge" class="v81-side-badge hidden">0</span>' : '') +
          '</button>';
      }
    }

    aside.innerHTML =
      '<div class="v81-side-head">' +
        '<button type="button" id="v81SideHomeBtn" class="v81-side-brand" title="Về Trang đầu">' +
          '<span class="v81-side-brand-icon"><i data-lucide="graduation-cap" class="w-4 h-4"></i></span>' +
          '<span class="v81-side-brand-text">IELTS Studio</span>' +
        '</button>' +
        '<button type="button" id="v81SideCollapseBtn" title="Thu gọn / Mở rộng thanh bên" aria-label="Thu gọn thanh bên">◀</button>' +
      '</div>' +
      '<nav class="v81-side-nav">' + navHtml + '</nav>' +
      '<div class="v81-side-foot">' +
        '<div class="v81-side-layout-seg" role="group" aria-label="Chế độ thiết bị">' +
          '<button type="button" class="v81-side-layout-btn" data-v81-layout="web">PC</button>' +
          '<button type="button" class="v81-side-layout-btn" data-v81-layout="ipad">iPad</button>' +
          '<button type="button" class="v81-side-layout-btn" data-v81-layout="iphone">iPhone</button>' +
        '</div>' +
      '</div>';

    document.body.prepend(aside);

    // Floating Focus Mode exit button
    if (!document.getElementById('v81FocusExitPill')) {
      const exitPill = document.createElement('button');
      exitPill.type = 'button';
      exitPill.id = 'v81FocusExitPill';
      exitPill.textContent = '✕ Thoát Tập trung (F)';
      exitPill.addEventListener('click', () => setFocusMode(false));
      document.body.appendChild(exitPill);
    }

    // Header slim tab title + Focus Mode trigger
    const logoBtn = document.getElementById('logoHomeBtn');
    if (logoBtn && logoBtn.parentNode && !document.getElementById('v81HeaderTabContext')) {
      const ctx = document.createElement('div');
      ctx.id = 'v81HeaderTabContext';
      ctx.innerHTML = '<span id="v81HeaderTabTitle">Tổng quan</span>';
      logoBtn.insertAdjacentElement('afterend', ctx);
    }

    const dictBtn = document.getElementById('openDictBtn');
    if (dictBtn && dictBtn.parentNode && !document.getElementById('v81FocusModeBtn')) {
      const fBtn = document.createElement('button');
      fBtn.type = 'button';
      fBtn.id = 'v81FocusModeBtn';
      fBtn.title = 'Chế độ Tập trung — Ẩn thanh bên (Phím F)';
      fBtn.className = 'hidden lg:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-bold text-slate-600 transition-colors whitespace-nowrap shrink-0';
      fBtn.innerHTML = '<span>🎯</span><span>Tập trung</span><kbd class="text-[10px] text-slate-400 font-sans">F</kbd>';
      fBtn.addEventListener('click', () => toggleFocusMode());
      dictBtn.parentNode.insertBefore(fBtn, dictBtn);
    }

    // Bind sidebar events
    aside.querySelectorAll('[data-v81-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.getAttribute('data-v81-tab');
        if (typeof window.switchTab === 'function') {
          window.switchTab(tid);
        } else {
          const orig = document.querySelector('#desktopNav [data-tab="' + tid + '"]');
          if (orig) orig.click();
        }
        setTimeout(syncTriModeState, 30);
      });
    });

    document.getElementById('v81SideHomeBtn')?.addEventListener('click', () => {
      document.getElementById('logoHomeBtn')?.click();
    });

    document.getElementById('v81SideCollapseBtn')?.addEventListener('click', () => {
      const next = !document.body.classList.contains('v81-sidebar-collapsed');
      document.body.classList.toggle('v81-sidebar-collapsed', next);
      try { localStorage.setItem(LS_COLLAPSE_KEY, next ? '1' : '0'); } catch (e) {}
      syncCollapseButtonLabel();
      setTimeout(() => { window.dispatchEvent(new Event('resize')); }, 220);
    });

    aside.querySelectorAll('[data-v81-layout]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-v81-layout');
        const orig = document.querySelector('#headerUtilityMenu .layout-mode-btn[data-layout-mode="' + mode + '"]');
        if (orig) orig.click();
        else {
          document.body.setAttribute('data-layout', mode);
          try { localStorage.setItem('ielts_layout_mode', mode); } catch (e) {}
          syncTriModeState();
        }
      });
    });

    // Restore collapsed preference
    try {
      if (localStorage.getItem(LS_COLLAPSE_KEY) === '1') {
        document.body.classList.add('v81-sidebar-collapsed');
      }
    } catch (e) {}
    syncCollapseButtonLabel();

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (e) {}
    }
  }

  function syncCollapseButtonLabel() {
    const btn = document.getElementById('v81SideCollapseBtn');
    if (!btn) return;
    const col = document.body.classList.contains('v81-sidebar-collapsed');
    btn.textContent = col ? '▶' : '◀';
    btn.setAttribute('aria-label', col ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên');
  }

  function setFocusMode(on) {
    document.body.classList.toggle('v81-focus-mode', Boolean(on));
    const btn = document.getElementById('v81FocusModeBtn');
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    setTimeout(() => { window.dispatchEvent(new Event('resize')); }, 120);
  }
  function toggleFocusMode() {
    setFocusMode(!document.body.classList.contains('v81-focus-mode'));
  }
  window.toggleV81FocusMode = toggleFocusMode;

  // ==================== 2. TRI-MODE RESPONSIVE CLASS ENGINE ====================
  function syncTriModeState() {
    const w = window.innerWidth || 1280;
    let layout = document.body.getAttribute('data-layout') || 'web';
    const savedLayoutPref = (() => { try { return localStorage.getItem('ielts_layout_mode') || ''; } catch (_) { return ''; } })();
    if (w <= 768 && layout === 'web' && !savedLayoutPref) {
      layout = 'iphone';
      document.body.setAttribute('data-layout', 'iphone');
    }
    const activeTab = getActiveTabId();

    const isIphone = layout === 'iphone' || w <= 768;
    const isIpadLand = !isIphone && layout === 'ipad' && w >= 961;
    const isIpadPort = !isIphone && layout === 'ipad' && w <= 960;
    const isPc = !isIphone && layout === 'web' && w >= 769;
    const isPcCompactRail = isPc && w < 1024;
    const isIphonePreviewOnWide = layout === 'iphone' && w > 768;

    document.body.classList.toggle('v81-mode-pc', isPc);
    document.body.classList.toggle('v81-pc-compact-rail', isPcCompactRail);
    document.body.classList.toggle('v81-mode-ipad-land', isIpadLand);
    document.body.classList.toggle('v81-mode-ipad-port', isIpadPort);
    document.body.classList.toggle('v81-mode-iphone', isIphone);
    document.body.classList.toggle('v81-iphone-preview-frame', isIphonePreviewOnWide);
    document.body.classList.toggle('v81-mock-compact', isPc && activeTab === 'mocktest');

    // Sync active tab highlight in sidebar + header title
    document.querySelectorAll('#v81LeftSidebar [data-v81-tab]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-v81-tab') === activeTab);
    });
    const titleEl = document.getElementById('v81HeaderTabTitle');
    if (titleEl) {
      const rawTitle = TAB_LABEL_MAP[activeTab] || 'Tổng quan';
      const isEn = window.IeltsI18nV799 && window.IeltsI18nV799.getLanguage && window.IeltsI18nV799.getLanguage() === 'en';
      titleEl.textContent = (isEn && window.IeltsI18nV799.translate) ? window.IeltsI18nV799.translate(rawTitle) : rawTitle;
    }

    // Sync sidebar layout pills
    document.querySelectorAll('#v81LeftSidebar [data-v81-layout]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-v81-layout') === layout);
    });

    // Sync sidebar error badge from #navErrorBadge
    const origBadge = document.getElementById('navErrorBadge');
    const sideBadge = document.getElementById('v81SideErrorBadge');
    if (origBadge && sideBadge) {
      const cnt = (origBadge.textContent || '0').trim();
      const hidden = origBadge.classList.contains('hidden') || cnt === '0' || !cnt;
      sideBadge.textContent = cnt;
      sideBadge.classList.toggle('hidden', hidden);
    }
  }

  // ==================== 3. VOCAB PROGRESS BAR + 1-TAP UNDO + KEYBOARD 1/2/3 ====================
  let lastUndoSnap = null;
  let undoHideTimer = null;

  function mountVocabEnhancements() {
    const bar = document.getElementById('v80VocabMinimalBar');
    if (bar && !document.getElementById('v81VocabProgressTrack')) {
      const track = document.createElement('div');
      track.id = 'v81VocabProgressTrack';
      track.innerHTML = '<div id="v81VocabProgressFill"></div>';
      bar.insertAdjacentElement('afterend', track);
    }

    const cardBox = document.getElementById('vocabFlashcardBox');
    if (cardBox && !document.getElementById('v81VocabUndoBar')) {
      const undo = document.createElement('div');
      undo.id = 'v81VocabUndoBar';
      undo.innerHTML =
        '<span id="v81VocabUndoMsg" class="truncate">Đã chấm thẻ vừa rồi</span>' +
        '<button type="button" id="v81VocabUndoBtn" class="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-[11px] font-extrabold shrink-0">↩ Hoàn tác</button>';
      cardBox.prepend(undo);

      document.getElementById('v81VocabUndoBtn')?.addEventListener('click', () => {
        if (!lastUndoSnap || !window.appState) return;
        const snap = lastUndoSnap;
        lastUndoSnap = null;
        hideUndoBar();
        if (snap.prevMastery === undefined) delete window.appState.vocabMastery[snap.id];
        else window.appState.vocabMastery[snap.id] = snap.prevMastery;
        if (snap.prevSrs === undefined) delete window.appState.vocabSrs[snap.id];
        else window.appState.vocabSrs[snap.id] = snap.prevSrs;
        if (typeof window.saveState === 'function') window.saveState();
        // Navigate back to previous card cleanly
        const prevBtn = document.getElementById('prevCardBtn');
        if (prevBtn) prevBtn.click();
        if (typeof window.refreshVocabStudioHeaderV724 === 'function') window.refreshVocabStudioHeaderV724();
        if (typeof window.syncVocabMinimalUIV80 === 'function') window.syncVocabMinimalUIV80();
        if (typeof window.showToast === 'function') window.showToast('Đã hoàn tác thẻ "' + snap.word + '".', 'info');
      });
    }

    // Capture pre-rating snapshot BEFORE legacy .srs-rate-btn click mutates state
    if (!window.__v81UndoCaptureBound) {
      window.__v81UndoCaptureBound = true;
      document.addEventListener('click', (e) => {
        const rateBtn = e.target && e.target.closest ? e.target.closest('.srs-rate-btn') : null;
        if (!rateBtn || !window.appState) return;
        const wordTxt = (document.getElementById('cardWord')?.textContent || '').trim();
        const vocabArr = Array.isArray(window.VOCAB_DATA) ? window.VOCAB_DATA : [];
        const match = vocabArr.find(v => v && (v.word === wordTxt || v.meaning === wordTxt));
        if (!match) return;
        lastUndoSnap = {
          id: match.id,
          word: match.word,
          rate: rateBtn.dataset.rate,
          prevMastery: window.appState.vocabMastery ? window.appState.vocabMastery[match.id] : undefined,
          prevSrs: (window.appState.vocabSrs && window.appState.vocabSrs[match.id]) ? Object.assign({}, window.appState.vocabSrs[match.id]) : undefined
        };
        const rateLabel = rateBtn.dataset.rate === 'mastered' ? 'Đã thuộc' : (rateBtn.dataset.rate === 'learning' ? 'Hơi nhớ' : 'Học lại');
        showUndoBar('Đã đánh dấu "' + match.word + '" → ' + rateLabel);
        setTimeout(syncVocabProgressBar, 60);
      }, true);
    }
    syncVocabProgressBar();
  }

  function showUndoBar(msg) {
    const bar = document.getElementById('v81VocabUndoBar');
    const lbl = document.getElementById('v81VocabUndoMsg');
    if (!bar) return;
    if (lbl) lbl.textContent = msg;
    bar.classList.add('is-visible');
    clearTimeout(undoHideTimer);
    undoHideTimer = setTimeout(hideUndoBar, 4500);
  }
  function hideUndoBar() {
    const bar = document.getElementById('v81VocabUndoBar');
    if (bar) bar.classList.remove('is-visible');
  }

  function syncVocabProgressBar() {
    const fill = document.getElementById('v81VocabProgressFill');
    const prog = document.getElementById('cardProgressText');
    if (!fill || !prog) return;
    const m = (prog.textContent || '').match(/(\d+)\s*\/\s*(\d+)/);
    if (!m) return;
    const cur = Number(m[1]) || 0;
    const tot = Math.max(1, Number(m[2]) || 1);
    fill.style.width = Math.min(100, Math.round((cur / tot) * 100)) + '%';
  }

  // ==================== 4. ERROR LOG COMPACT COLLAPSIBLE CARDS ====================
  function enhanceErrorLogCards() {
    const listEl = document.getElementById('errorLogList');
    if (!listEl) return;
    listEl.querySelectorAll(':scope > div').forEach(card => {
      const explainEl = card.querySelector('p.bg-slate-50');
      if (!explainEl || explainEl.dataset.v81Enhanced) return;
      explainEl.dataset.v81Enhanced = '1';
      explainEl.classList.add('v81-err-explain-collapsed');
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'v81-err-explain-toggle';
      toggle.textContent = '💡 Xem giải thích ▾';
      toggle.addEventListener('click', () => {
        const collapsed = explainEl.classList.toggle('v81-err-explain-collapsed');
        toggle.textContent = collapsed ? '💡 Xem giải thích ▾' : 'Thu gọn giải thích ▴';
      });
      explainEl.parentNode.insertBefore(toggle, explainEl);
    });
  }

  // ==================== 5. HANDBOOK iPHONE SINGLE-ROW CHAPTER PICKER & MOCK PHONE HINT ====================
  // ==================== 5A. v88.2 UNIVERSAL iOS MODAL SCROLL LOCK ====================
  const V88_MODAL_SELECTORS = [
    '#preIeltsV70Modal', '#v68ProLabModal', '#preIeltsHubModalV66',
    '#diagnosticModal', '#aiSettingsModal', '#dictModal', '#adminModal',
    '#cloudSyncModal', '#accessGateModal', '#v64OnboardingModal',
    '#smartResetModalV756', '#webUserGuideModalV756',
    '.v87-modal-backdrop', '.v87-drawer-backdrop',
    '#v88HbChapterSheet'
  ];
  let __v88ScrollLockActive = false;
  let __v88SavedScrollY = 0;

  function isElementVisibleModalV88(el) {
    if (!el || !el.isConnected) return false;
    if (el.classList.contains('hidden')) return false;
    if (el.id === 'v88HbChapterSheet') return el.classList.contains('is-open');
    const st = window.getComputedStyle ? window.getComputedStyle(el) : null;
    if (!st) return true;
    return st.display !== 'none' && st.visibility !== 'hidden' && st.opacity !== '0';
  }

  function syncBodyScrollLockV88() {
    if (!document.body) return;
    let anyOpen = false;
    for (let i = 0; i < V88_MODAL_SELECTORS.length; i++) {
      const nodes = document.querySelectorAll(V88_MODAL_SELECTORS[i]);
      for (let j = 0; j < nodes.length; j++) {
        if (isElementVisibleModalV88(nodes[j])) { anyOpen = true; break; }
      }
      if (anyOpen) break;
    }
    if (anyOpen && !__v88ScrollLockActive) {
      __v88SavedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
      __v88ScrollLockActive = true;
      document.body.style.top = (-__v88SavedScrollY) + 'px';
      document.body.classList.add('v88-modal-open');
    } else if (!anyOpen && __v88ScrollLockActive) {
      __v88ScrollLockActive = false;
      document.body.classList.remove('v88-modal-open');
      document.body.style.top = '';
      try { window.scrollTo(0, __v88SavedScrollY); } catch (e) {}
    }
  }
  window.syncBodyScrollLockV88 = syncBodyScrollLockV88;

  function initModalScrollLockV88() {
    if (window.__v88ModalLockInit) return;
    window.__v88ModalLockInit = true;
    const schedule = () => {
      syncBodyScrollLockV88();
      setTimeout(syncBodyScrollLockV88, 60);
    };
    document.addEventListener('click', schedule, true);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeHbChapterSheetV88();
        schedule();
      }
    }, true);
    if (typeof MutationObserver === 'function' && document.body) {
      const watchModalAttrs = (el) => {
        if (!el || el.__v88AttrObs) return;
        el.__v88AttrObs = true;
        new MutationObserver(syncBodyScrollLockV88).observe(el, { attributes: true, attributeFilter: ['class', 'style'] });
      };
      V88_MODAL_SELECTORS.forEach(sel => document.querySelectorAll(sel).forEach(watchModalAttrs));
      new MutationObserver((muts) => {
        let changed = false;
        muts.forEach(m => {
          m.addedNodes && m.addedNodes.forEach(n => {
            if (n.nodeType === 1) {
              V88_MODAL_SELECTORS.forEach(sel => {
                if (n.matches && n.matches(sel)) { watchModalAttrs(n); changed = true; }
              });
            }
          });
          if (m.removedNodes && m.removedNodes.length) changed = true;
        });
        if (changed) syncBodyScrollLockV88();
      }).observe(document.body, { childList: true });
    }
  }

  // ==================== 5B. v88.2 MINIMALIST HANDBOOK CHAPTER PICKER & BOTTOM SHEET ====================
  const V88_HB_SUBS = {
    roadmap: 'Lộ trình 0 → 8.0+ & cổng qua màn',
    daily: 'Chu trình 4 bước & lịch 60–90 phút',
    skills: 'Từ vựng, Ngữ pháp & 4 kỹ năng',
    mock: 'Quy tắc 1 thi – 3 sửa & đơn thuốc P2',
    traps: 'Sai lầm phổ biến & cách sửa triệt để',
    features: 'Ưu điểm từng công cụ theo Lộ trình',
    all: 'Hiển thị liên tục toàn bộ 6 chương'
  };

  function parseHbLabelV88(raw, val) {
    const clean = String(raw || '').replace(/^[📑📜🎯📘\s]+/, '').trim();
    if (val === 'all') return { num: '∞', title: clean || 'Tất cả' };
    const m = clean.match(/^(\d{2})\.\s*(.+)$/);
    if (m) return { num: m[1], title: m[2].trim() };
    return { num: '•', title: clean };
  }

  function closeHbChapterSheetV88() {
    const bd = document.getElementById('v88HbChapterBackdrop');
    const sh = document.getElementById('v88HbChapterSheet');
    const trg = document.getElementById('v88HbPickerTrigger');
    if (bd) bd.classList.remove('is-open');
    if (sh) sh.classList.remove('is-open');
    if (trg) trg.setAttribute('aria-expanded', 'false');
    syncBodyScrollLockV88();
  }

  function openHbChapterSheetV88(items, activeVal, onSelect, sheetTitle) {
    let bd = document.getElementById('v88HbChapterBackdrop');
    let sh = document.getElementById('v88HbChapterSheet');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'v88HbChapterBackdrop';
      bd.addEventListener('click', closeHbChapterSheetV88);
      document.body.appendChild(bd);
    }
    if (!sh) {
      sh = document.createElement('div');
      sh.id = 'v88HbChapterSheet';
      sh.setAttribute('role', 'dialog');
      sh.setAttribute('aria-modal', 'true');
      sh.setAttribute('aria-label', 'Mục lục Cẩm nang');
      document.body.appendChild(sh);
    }
    sh.innerHTML =
      '<div class="v88-hb-sheet-handle"><span></span></div>' +
      '<div class="v88-hb-sheet-head">' +
        '<span class="v88-hb-sheet-title"></span>' +
        '<button type="button" class="v88-hb-sheet-close" aria-label="Đóng">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="v88-hb-sheet-list"></div>';

    sh.querySelector('.v88-hb-sheet-title').textContent = sheetTitle || 'Mục lục Cẩm nang';
    sh.querySelector('.v88-hb-sheet-close').addEventListener('click', closeHbChapterSheetV88);
    const list = sh.querySelector('.v88-hb-sheet-list');
    items.forEach(it => {
      const isAct = it.val === activeVal;
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'v88-hb-sheet-row' + (isAct ? ' is-active' : '');
      row.innerHTML =
        '<span class="v88-hb-row-num">' + it.num + '</span>' +
        '<span class="v88-hb-row-text">' +
          '<span class="v88-hb-row-title"></span>' +
          (it.sub ? '<span class="v88-hb-row-sub"></span>' : '') +
        '</span>' +
        '<span class="v88-hb-row-check">' +
          (isAct ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : '') +
        '</span>';
      row.querySelector('.v88-hb-row-title').textContent = it.title;
      if (it.sub) row.querySelector('.v88-hb-row-sub').textContent = it.sub;
      row.addEventListener('click', () => {
        closeHbChapterSheetV88();
        onSelect(it.val);
      });
      list.appendChild(row);
    });

    const trg = document.getElementById('v88HbPickerTrigger');
    if (trg) trg.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      bd.classList.add('is-open');
      sh.classList.add('is-open');
      syncBodyScrollLockV88();
    });
  }

  function enhanceHandbookMobilePicker() {
    initModalScrollLockV88();
    const root = document.getElementById('handbookRootV72');
    if (!root) return;
    const mobBar = root.querySelector('.lg\\:hidden.sticky');
    if (!mobBar) return;
    const btns = Array.from(mobBar.querySelectorAll('[data-hb-tab]'));
    if (!btns.length) return;

    const getActiveTabVal = () => {
      const activeBtn = root.querySelector('[data-hb-tab].bg-indigo-600, [data-hb-tab].bg-slate-900, [data-hb-tab].bg-brand-600');
      return activeBtn ? activeBtn.getAttribute('data-hb-tab') : (btns[0].getAttribute('data-hb-tab') || 'roadmap');
    };

    const collectItems = () => btns.map(b => {
      const val = b.getAttribute('data-hb-tab') || '';
      const parsed = parseHbLabelV88(b.textContent, val);
      const tocSub = root.querySelector('.hb-toc-item[data-hb-tab="' + val + '"] .text-slate-500');
      const sub = (tocSub && tocSub.textContent.trim()) || V88_HB_SUBS[val] || '';
      return { val, num: parsed.num, title: parsed.title, sub };
    });

    const updateTrigger = (wrap) => {
      const items = collectItems();
      const activeVal = getActiveTabVal();
      const cur = items.find(x => x.val === activeVal) || items[0];
      const numEl = wrap.querySelector('.v88-hb-trig-num');
      const titleEl = wrap.querySelector('.v88-hb-trig-title');
      if (numEl && cur) numEl.textContent = cur.num;
      if (titleEl && cur) titleEl.textContent = cur.title;
      wrap.dataset.activeVal = activeVal;
    };

    const existingWrap = document.getElementById('v81HandbookMobilePickerWrap');
    if (existingWrap) {
      updateTrigger(existingWrap);
      return;
    }

    const wrap = document.createElement('div');
    wrap.id = 'v81HandbookMobilePickerWrap';
    const trig = document.createElement('button');
    trig.type = 'button';
    trig.id = 'v88HbPickerTrigger';
    trig.className = 'v88-hb-trigger';
    trig.setAttribute('aria-haspopup', 'dialog');
    trig.setAttribute('aria-expanded', 'false');
    trig.innerHTML =
      '<span class="v88-hb-trig-num">01</span>' +
      '<span class="v88-hb-trig-title"></span>' +
      '<span class="v88-hb-trig-chev" aria-hidden="true">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' +
      '</span>';

    trig.addEventListener('click', () => {
      const items = collectItems();
      const activeVal = getActiveTabVal();
      openHbChapterSheetV88(items, activeVal, (val) => {
        const target = mobBar.querySelector('[data-hb-tab="' + val + '"]');
        if (target) target.click();
      });
    });

    if (!root.__v82HbSyncBound) {
      root.__v82HbSyncBound = true;
      root.addEventListener('click', (ev) => {
        const btn = ev.target && ev.target.closest && ev.target.closest('[data-hb-tab], #hbPrevChBtn, #hbNextChBtn');
        if (btn) {
          setTimeout(() => enhanceHandbookMobilePicker(), 45);
        }
      }, true);
    }

    wrap.appendChild(trig);
    updateTrigger(wrap);
    mobBar.insertAdjacentElement('beforebegin', wrap);
  }


  // ==================== 5C. v89.0 GÓI D: UNIFIED MINIMALIST BOTTOM SHEET PICKER FOR iPHONE SELECTS ====================
  const V89_SELECT_TARGETS = [
    { id: 'v70ParaSelect', title: 'Chọn bài Viết đoạn (50 → 150 từ)' },
    { id: 'v70PhonicsSelect', title: 'Chọn bài Phonics (30 bài)' },
    { id: 'v70ReaderSelect', title: 'Chọn bài Đọc/Nghe A1–A2' },
    { id: 'readingPassageSelect', title: 'Chọn bài Reading' },
    { id: 'writingPromptSelect', title: 'Chọn đề Writing' },
    { id: 'speakingTopicSelect', title: 'Chọn chủ đề Speaking' },
    { id: 'mockTestSelect', title: 'Chọn đề Thi thử CD-IELTS' },
    { id: 'flTestSelect', title: 'Chọn đề Full Listening' }
  ];

  function openMinimalPickerSheetV89(selEl, title) {
    if (!selEl || !selEl.options || !selEl.options.length) return;
    const items = Array.from(selEl.options).map((opt, idx) => {
      const raw = (opt.textContent || '').trim();
      return {
        val: opt.value,
        num: String(idx + 1).padStart(2, '0'),
        title: raw,
        sub: ''
      };
    });
    openHbChapterSheetV88(items, selEl.value, (val) => {
      if (selEl.value !== val) {
        selEl.value = val;
        selEl.dispatchEvent(new Event('change', { bubbles: true }));
      }
      enhanceLongSelectsV89();
      requestAnimationFrame(enhanceLongSelectsV89);
    }, title);
    // Scroll active item smoothly into view inside sheet
    setTimeout(() => {
      const act = document.querySelector('#v88HbChapterSheet .v88-hb-sheet-row.is-active');
      if (act && act.scrollIntoView) act.scrollIntoView({ block: 'center', behavior: 'instant' });
    }, 35);
  }
  window.openMinimalPickerSheetV89 = openMinimalPickerSheetV89;

  function syncOneMinimalSelectV89(selEl) {
    if (!selEl) return;
    const btn = document.getElementById('v89Trig-' + selEl.id);
    if (!btn) return;
    const opt = selEl.options && selEl.selectedIndex >= 0 ? selEl.options[selEl.selectedIndex] : null;
    const labelEl = btn.querySelector('.v89-sel-trig-text');
    const idxEl = btn.querySelector('.v89-sel-trig-idx');
    if (labelEl) labelEl.textContent = opt ? opt.textContent.trim() : 'Chọn mục...';
    if (idxEl) idxEl.textContent = selEl.selectedIndex >= 0 ? String(selEl.selectedIndex + 1).padStart(2, '0') : '01';
  }

  function enhanceLongSelectsV89() {
    V89_SELECT_TARGETS.forEach(cfg => {
      const sel = document.getElementById(cfg.id);
      if (!sel) return;
      sel.classList.add('v89-sel-enhanced');
      let btn = document.getElementById('v89Trig-' + cfg.id);
      if (!btn || !btn.isConnected || btn.previousElementSibling !== sel) {
        if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
        btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'v89Trig-' + cfg.id;
        btn.className = 'v89-sel-trigger';
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.innerHTML =
          '<span class="v89-sel-trig-idx">01</span>' +
          '<span class="v89-sel-trig-text"></span>' +
          '<span class="v89-sel-trig-chev" aria-hidden="true">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' +
          '</span>';
        btn.addEventListener('click', () => openMinimalPickerSheetV89(sel, cfg.title));
        sel.insertAdjacentElement('afterend', btn);
      }
      if (!sel.__v89SyncBound) {
        sel.__v89SyncBound = true;
        sel.addEventListener('change', () => syncOneMinimalSelectV89(sel));
      }
      syncOneMinimalSelectV89(sel);
    });
  }
  window.enhanceLongSelectsV89 = enhanceLongSelectsV89;

  function bootMinimalSelectsV89() {
    if (window.__v89SelectsBooted) return;
    window.__v89SelectsBooted = true;
    enhanceLongSelectsV89();
    // Re-sync after modal/tab clicks or filter dropdown changes (0 heavy MutationObserver)
    document.addEventListener('click', () => { requestAnimationFrame(enhanceLongSelectsV89); setTimeout(enhanceLongSelectsV89, 70); }, true);
    document.addEventListener('change', () => { requestAnimationFrame(enhanceLongSelectsV89); setTimeout(enhanceLongSelectsV89, 50); }, true);
  }

  function mountMockPhoneHint() {
    const mockTab = document.getElementById('tab-mocktest');
    if (!mockTab || document.getElementById('v81MockPhoneHint')) return;
    const hint = document.createElement('div');
    hint.id = 'v81MockPhoneHint';
    hint.textContent = '💡 Gợi ý: Trên iPhone hỗ trợ làm nhanh từng phần; hãy dùng iPad ngang hoặc PC để thi Full Test CD-IELTS 4 kỹ năng thoải mái nhất.';
    mockTab.prepend(hint);
  }

  // ==================== 6. PC KEYBOARD-FIRST SHORTCUTS ====================
  function bindPcKeyboardShortcuts() {
    if (window.__v81KeysBound) return;
    window.__v81KeysBound = true;

    document.addEventListener('keydown', (e) => {
      const activeTab = getActiveTabId();

      // Writing Ctrl+Enter -> Fast Offline Grade (works INSIDE #writingTextarea!)
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && activeTab === 'writing') {
        const ta = document.getElementById('writingTextarea');
        if (ta && document.activeElement === ta) {
          e.preventDefault();
          const btn = document.getElementById('analyzeWritingBtn') || document.querySelector('#writingFooterActionsV80 button');
          if (btn) btn.click();
          return;
        }
      }

      // Listening Ctrl+Space -> Play/Pause audio even while typing answer!
      if (e.ctrlKey && e.code === 'Space' && activeTab === 'listening') {
        e.preventDefault();
        const pauseBtn = document.getElementById('listenPauseBtn');
        const playBtn = document.getElementById('listenPlayBtn');
        if (pauseBtn && !pauseBtn.classList.contains('hidden')) pauseBtn.click();
        else if (playBtn) playBtn.click();
        return;
      }

      if (isTypingTarget(e.target) || hasBlockingOverlayOpen()) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // Global Focus Mode toggle (F) on PC / iPad Landscape
      if (String(e.key).toLowerCase() === 'f') {
        if (document.body.classList.contains('v81-mode-pc') || document.body.classList.contains('v81-mode-ipad-land') || document.body.classList.contains('v81-focus-mode')) {
          e.preventDefault();
          toggleFocusMode();
          return;
        }
      }

      // Escape exits Focus Mode
      if (e.key === 'Escape' && document.body.classList.contains('v81-focus-mode')) {
        setFocusMode(false);
        return;
      }

      // Vocab 1 / 2 / 3 quick SM-2 SRS grading
      if (activeTab === 'vocab') {
        const cardsView = document.getElementById('vocabCardsView');
        if (cardsView && !cardsView.classList.contains('hidden')) {
          const map = { '1': 'new', '2': 'learning', '3': 'mastered' };
          if (map[e.key]) {
            e.preventDefault();
            const btn = document.querySelector('#vocabFlashcardBox .srs-rate-btn[data-rate="' + map[e.key] + '"]');
            if (btn) btn.click();
            return;
          }
        }
      }

      // Speaking T hotkey -> toggle Part 2 Prep Timer
      if (activeTab === 'speaking' && String(e.key).toLowerCase() === 't') {
        const prepBtn = document.getElementById('speakPrepBtn');
        if (prepBtn) {
          e.preventDefault();
          prepBtn.click();
        }
      }
    });
  }

  // ==================== 7. OBSERVERS & BOOT ====================
  function attachObservers() {
    // Watch ErrorLog list re-renders
    const errList = document.getElementById('errorLogList');
    if (errList && !errList.__v81Obs) {
      errList.__v81Obs = true;
      new MutationObserver(() => enhanceErrorLogCards()).observe(errList, { childList: true });
    }
    // Watch Handbook re-renders
    const hbRoot = document.getElementById('handbookRootV72');
    if (hbRoot && !hbRoot.__v81Obs) {
      hbRoot.__v81Obs = true;
      new MutationObserver(() => enhanceHandbookMobilePicker()).observe(hbRoot, { childList: true });
    }
    // Watch Vocab card progress text changes
    const cardProg = document.getElementById('cardProgressText');
    if (cardProg && !cardProg.__v81Obs) {
      cardProg.__v81Obs = true;
      new MutationObserver(() => syncVocabProgressBar()).observe(cardProg, { childList: true, characterData: true, subtree: true });
    }
    // Watch navErrorBadge updates
    const navErr = document.getElementById('navErrorBadge');
    if (navErr && !navErr.__v81Obs) {
      navErr.__v81Obs = true;
      new MutationObserver(() => syncTriModeState()).observe(navErr, { childList: true, attributes: true, subtree: true });
    }
    window.addEventListener('ielts:body:class', syncTriModeState);
    window.addEventListener('ielts:tab:changed', () => {
      syncTriModeState();
      setTimeout(() => {
        syncTriModeState();
        enhanceErrorLogCards();
        enhanceHandbookMobilePicker();
        syncVocabProgressBar();
      }, 40);
    });
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-tab], [data-sheet-tab], .layout-mode-btn, [data-sheet-layout], [data-app-lang]')) {
        setTimeout(() => {
          syncTriModeState();
          enhanceErrorLogCards();
          enhanceHandbookMobilePicker();
          syncVocabProgressBar();
        }, 70);
      }
    });
    window.addEventListener('resize', syncTriModeState, { passive: true });
    window.addEventListener('ielts:layout-changed', () => setTimeout(syncTriModeState, 30));
    window.addEventListener('hashchange', () => setTimeout(syncTriModeState, 50));
  }

  function bootV81() {
    mountLeftSidebar();
    mountVocabEnhancements();
    mountMockPhoneHint();
    enhanceErrorLogCards();
    enhanceHandbookMobilePicker();
    bindPcKeyboardShortcuts();
    attachObservers();
    syncTriModeState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV81, { once: true });
  } else {
    bootV81();
  }
  window.addEventListener('ielts:runtime-ready', () => {
    bootV81();
    setTimeout(syncTriModeState, 200);
  }, { once: true });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { initModalScrollLockV88(); bootMinimalSelectsV89(); });
  } else {
    initModalScrollLockV88();
    bootMinimalSelectsV89();
  }
})();
