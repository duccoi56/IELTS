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
            <div class="v94-empty-art mx-auto mb-3 flex justify-center" aria-hidden="true"><svg width="64" height="64" viewBox="0 0 68 68" fill="none"><circle cx="34" cy="34" r="30" fill="#F7EFE5" stroke="#E8DAC8" stroke-width="1.5"/><rect x="20" y="18" width="26" height="32" rx="4" fill="#FFFFFF" stroke="#B85032" stroke-width="1.75"/><path d="M25 26H41M25 32H38M25 38H34" stroke="#D5C7B6" stroke-width="1.75" stroke-linecap="round"/><circle cx="46" cy="44" r="9" fill="#2D6A4F" stroke="#FFFFFF" stroke-width="2"/><path d="M42.5 44L45 46.5L49.5 41.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="v94-empty-title">Chưa có lỗi sai nào được ghi nhận</div>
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


  // 6. True 3D Flip Vocab Flashcard Controller (Front <-> Back face switch)
  function setupVocabFlipCard() {
    const stage = document.getElementById('vocabFlipStage');
    const inner = document.getElementById('vocabFlipInner');
    const front = document.getElementById('vocabCardTapArea');
    const back = document.getElementById('cardRevealContainer');
    const toggleBtn = document.getElementById('toggleRevealBtn');
    const wordEl = document.getElementById('cardWord');
    const ipaEl = document.getElementById('cardIpa');
    const mirrorWord = document.getElementById('v95BackWordMirror');
    const mirrorIpa = document.getElementById('v95BackIpaMirror');
    const backSpeakBtn = document.getElementById('v95BackSpeakBtn');
    if (!stage || !inner || !front || !back) return;

    let lastWordText = '';

    const syncHeight = () => {
      const flipped = stage.classList.contains('is-flipped');
      const activeFace = flipped ? back : front;
      const h = Math.max(230, activeFace.scrollHeight || 0);
      if (h > 0) inner.style.height = h + 'px';
    };

    const syncMirror = () => {
      const wTxt = wordEl ? (wordEl.textContent || '').trim() : '';
      const iTxt = ipaEl ? (ipaEl.textContent || '').trim() : '';
      if (mirrorWord) mirrorWord.textContent = wTxt;
      if (mirrorIpa) {
        const isRev = Boolean(window.__vocabReverseModeActive);
        mirrorIpa.textContent = isRev ? '' : iTxt;
        mirrorIpa.style.display = (!isRev && iTxt) ? '' : 'none';
      }
      // If card content changed while previously flipped, reset without backwards flash
      if (wTxt && lastWordText && wTxt !== lastWordText && stage.classList.contains('is-flipped')) {
        stage.classList.add('v95-no-anim');
        stage.classList.remove('is-flipped');
        requestAnimationFrame(() => {
          syncHeight();
          requestAnimationFrame(() => stage.classList.remove('v95-no-anim'));
        });
      }
      lastWordText = wTxt;
    };

    const syncFlipState = () => {
      const flipped = !back.classList.contains('hidden');
      stage.classList.toggle('is-flipped', flipped);
      stage.setAttribute('data-flipped', String(flipped));
      if (toggleBtn) {
        const desired = flipped ? '↺ Lật về mặt trước' : '↻ Lật thẻ xem nghĩa';
        if (toggleBtn.textContent.trim() !== desired) toggleBtn.textContent = desired;
      }
      syncMirror();
      requestAnimationFrame(syncHeight);
    };

    // Click on back face empty area flips back to front
    back.addEventListener('click', (ev) => {
      if (ev.target.closest('button, a, input, select, textarea')) return;
      const sel = window.getSelection ? window.getSelection().toString() : '';
      if (sel && sel.trim().length > 0) return;
      if (toggleBtn) toggleBtn.click();
    });

    // Back face speak button proxies cleanly to #speakWordBtn without flipping
    if (backSpeakBtn) {
      backSpeakBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const origSpeak = document.getElementById('speakWordBtn');
        if (origSpeak) origSpeak.click();
      });
    }

    if (typeof MutationObserver === 'function') {
      const backObs = new MutationObserver(syncFlipState);
      backObs.observe(back, { attributes: true, attributeFilter: ['class'] });

      if (wordEl) {
        const wordObs = new MutationObserver(() => {
          syncMirror();
          requestAnimationFrame(syncHeight);
        });
        wordObs.observe(wordEl, { childList: true, characterData: true, subtree: true });
      }
      const meanEl = document.getElementById('cardMeaning');
      if (meanEl) {
        const meanObs = new MutationObserver(() => requestAnimationFrame(syncHeight));
        meanObs.observe(meanEl, { childList: true, characterData: true, subtree: true });
      }
    }

    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => requestAnimationFrame(syncHeight));
      ro.observe(stage);
      ro.observe(front);
      ro.observe(back);
    } else {
      window.addEventListener('resize', syncHeight);
    }

    // Re-measure when switching to Vocab tab
    const vocabNavBtns = document.querySelectorAll('[data-tab="vocab"]');
    vocabNavBtns.forEach((b) => b.addEventListener('click', () => setTimeout(syncHeight, 80)));

    syncFlipState();
  }

  function boot() {
    setupVocabFilterDisclosure();
    setupFocusModeKeyboard();
    enhanceErrorLogEmptyState();
    syncFloatingDockPositions();
    syncThemeToggleIcon();
    setupVocabFlipCard();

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
    version: 'v95.0',
    setupVocabFilterDisclosure,
    enhanceErrorLogEmptyState,
    syncFloatingDockPositions,
    syncThemeToggleIcon,
    setupVocabFlipCard,
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
      boot();
    }
  }
})();
