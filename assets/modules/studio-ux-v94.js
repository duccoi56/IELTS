/**
 * IELTS Mastery Studio v94.1 — Studio UX & Progressive Disclosure Layer (Option C)
 * Non-destructive UX refinements across Vocab, Speaking, Reading, Writing, Error Log & Floating Controls:
 *   1. Progressive Disclosure toggle for dense Vocab topic/level filters (surfaces Flashcard above the fold)
 *   2. Sticky desktop Speaking right column + Escape key shortcut for Speaking / Reading / Writing Focus Modes
 *   3. Actionable Empty State for Error Log (MutationObserver-backed across desktop, mobile & sidebar)
 *   4. Floating bottom pill collision guard (prevents overlap between Focus Exit, Return-to-Handbook & TTS FAB)
 */
(function initStudioUxV94() {
  'use strict';

  if (window.IeltsStudioUxV94) return;

  const VOCAB_FILTER_PREF_KEY = 'ielts_v94_vocab_filters_open';
  let _enhancingErrorLog = false;

  // 1. Progressive Disclosure for dense Vocab Topic Filters
  function setupVocabFilterDisclosure() {
    const topicFilters = document.getElementById('vocabTopicFilters');
    if (!topicFilters || document.getElementById('v94VocabFilterToggle')) return;
    const parent = topicFilters.parentElement;
    if (!parent) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'v94VocabFilterToggle';
    btn.className = 'v94-filter-toggle';

    let isOpen = false;
    try { isOpen = localStorage.getItem(VOCAB_FILTER_PREF_KEY) === '1'; } catch {}

    const sync = () => {
      topicFilters.classList.toggle('v94-collapsed-filters', !isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.innerHTML = isOpen
        ? '<span>Ẩn bộ lọc chủ đề</span><span aria-hidden="true">▴</span>'
        : '<span>Bộ lọc chủ đề từ vựng</span><span aria-hidden="true">▾</span>';
    };

    btn.addEventListener('click', () => {
      isOpen = !isOpen;
      try { localStorage.setItem(VOCAB_FILTER_PREF_KEY, isOpen ? '1' : '0'); } catch {}
      sync();
    });

    parent.insertBefore(btn, topicFilters);
    sync();
  }

  // 2. Escape key cleanly exits Speaking / Reading / Writing Focus Mode without touching Stage 0 focus
  function setupFocusModeKeyboard() {
    if (typeof document === 'undefined') return;
    document.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Escape') return;
      const body = document.body;
      if (!body) return;

      // Speaking Focus Mode is not handled by legacy unified Escape listener
      if (body.classList.contains('speaking-focus-mode')) {
        const spkBtn = document.getElementById('spkFocusModeBtn');
        if (spkBtn && typeof spkBtn.click === 'function') {
          spkBtn.click();
        } else {
          body.classList.remove('speaking-focus-mode');
        }
        return;
      }

      // Reading / Writing Focus Mode fallback (defer 1 tick so unified legacy Esc runs first without double-toggling)
      const hadReading = body.classList.contains('reading-focus-mode');
      const hadWriting = body.classList.contains('writing-focus-mode');
      if (!hadReading && !hadWriting) return;

      setTimeout(() => {
        if (hadReading && body.classList.contains('reading-focus-mode')) {
          const rBtn = document.getElementById('readingFocusModeBtn');
          if (rBtn && typeof rBtn.click === 'function') rBtn.click();
          else body.classList.remove('reading-focus-mode');
        }
        if (hadWriting && body.classList.contains('writing-focus-mode')) {
          const wBtn = document.getElementById('writingFocusModeBtn');
          if (wBtn && typeof wBtn.click === 'function') wBtn.click();
          else body.classList.remove('writing-focus-mode');
        }
      }, 0);
    });
  }

  // 3. Actionable Empty State for Error Log (works across Desktop, Mobile, Sidebar & programmatic switchTab)
  function enhanceErrorLogEmptyState() {
    if (_enhancingErrorLog) return;
    const list = document.getElementById('errorLogList');
    if (!list) return;
    if (list.querySelector('.v94-empty-state')) return;
    const text = (list.textContent || '').trim();
    const hasCards = list.querySelectorAll('button, .error-item, [data-err-id]').length > 0;
    if (hasCards) return;
    if (!text || /chưa có lỗi|không có lỗi|tuyệt vời/i.test(text)) {
      _enhancingErrorLog = true;
      try {
        list.innerHTML = `
          <div class="v94-empty-state">
            <div class="v94-empty-title">Chưa có lỗi sai nào được ghi nhận</div>
            <p class="v94-empty-desc">Mọi câu làm sai từ Reading và Listening sẽ tự động lưu vào đây để bạn ôn lại theo dạng bài.</p>
            <div class="v94-empty-actions">
              <button type="button" class="v93-tts-btn v93-tts-btn-primary" data-v94-go="reading">Mở bài Reading</button>
              <button type="button" class="v93-tts-btn v93-tts-btn-soft" data-v94-go="listening">Mở bài Listening</button>
            </div>
          </div>
        `;
        list.querySelectorAll('[data-v94-go]').forEach((b) => {
          b.addEventListener('click', () => {
            const target = b.getAttribute('data-v94-go');
            if (!target) return;
            if (typeof window.switchTab === 'function') {
              window.switchTab(target);
            } else {
              const navBtn = document.querySelector(`#desktopNav [data-tab="${target}"]`);
              if (navBtn) navBtn.click();
            }
          });
        });
      } finally {
        _enhancingErrorLog = false;
      }
    }
  }

  // 4. Floating Bottom Pill Collision Guard
  function syncFloatingDockPositions() {
    const focusBtn = document.getElementById('floatingFocusExitBtn');
    const hbPill = document.getElementById('v91ReturnHandbookPill');
    if (!hbPill) return;
    const focusVisible = Boolean(
      focusBtn && !focusBtn.classList.contains('hidden') && focusBtn.style.display !== 'none'
    );
    hbPill.classList.toggle('v94-pill-lifted', focusVisible);
  }


  // 5. Offline-safe Sun/Moon SVG icon for Theme Toggle (prevents blank button when Lucide CDN is offline)
  const SUN_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const MOON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function syncThemeToggleIcon() {
    const btn = document.getElementById('themeToggleBtn');
    if (!btn) return;
    const isDark = document.body && document.body.classList.contains('dark-mode');
    const desired = isDark ? 'sun' : 'moon';
    if (btn.getAttribute('data-v94-icon') === desired && btn.querySelector('svg')) return;
    btn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    btn.setAttribute('data-v94-icon', desired);
  }

  function boot() {
    setupVocabFilterDisclosure();
    setupFocusModeKeyboard();
    enhanceErrorLogEmptyState();
    syncFloatingDockPositions();
    syncThemeToggleIcon();

    const errTabBtn = document.querySelector('#desktopNav [data-tab="errorlog"]');
    if (errTabBtn) {
      errTabBtn.addEventListener('click', () => setTimeout(enhanceErrorLogEmptyState, 80));
    }

    if (typeof MutationObserver === 'function') {
      const errList = document.getElementById('errorLogList');
      if (errList) {
        const errObs = new MutationObserver(() => {
          if (!_enhancingErrorLog) enhanceErrorLogEmptyState();
        });
        errObs.observe(errList, { childList: true });
      }

      if (document.body) {
        const bodyObs = new MutationObserver(() => { syncFloatingDockPositions(); syncThemeToggleIcon(); });
        bodyObs.observe(document.body, {
          attributes: true,
          attributeFilter: ['class'],
          childList: true,
        });
      }

      const focusBtn = document.getElementById('floatingFocusExitBtn');
      if (focusBtn) {
        const focusObs = new MutationObserver(syncFloatingDockPositions);
        focusObs.observe(focusBtn, { attributes: true, attributeFilter: ['class', 'style'] });
      }
    }
  }

  window.IeltsStudioUxV94 = {
    version: 'v94.2',
    setupVocabFilterDisclosure,
    enhanceErrorLogEmptyState,
    syncFloatingDockPositions,
    syncThemeToggleIcon,
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
      boot();
    }
  }
})();
