(function initPolishV845() {
  'use strict';
  if (window.__IELTS_POLISH_V845__) return;
  window.__IELTS_POLISH_V845__ = true;

  // 1. Strip duplicate question numbers ("1. ", "2. ") when a numbered badge is already shown in Reading & Listening
  function dedupeQuestionNumbers(root) {
    if (!root) return;
    const isReadingOrListening = root.id === 'tab-reading' || root.id === 'tab-listening' || root.closest?.('#tab-reading, #tab-listening');
    if (!isReadingOrListening) return;
    const cards = root.querySelectorAll ? root.querySelectorAll('#tab-reading .rounded-xl, #tab-reading .rounded-2xl, #tab-listening .rounded-xl, #tab-listening .rounded-2xl') : [];
    const targetCards = cards.length ? cards : (root.matches?.('.rounded-xl, .rounded-2xl') ? [root] : []);
    targetCards.forEach(card => {
      const badge = card.querySelector('span.bg-slate-900, span.bg-slate-800, span.bg-brand-600, span.inline-flex.items-center.justify-center');
      if (!badge) return;
      const badgeNum = (badge.textContent || '').trim();
      if (!/^\d+$/.test(badgeNum)) return;
      const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        if (badge.contains(node)) continue;
        const val = node.nodeValue;
        if (!val || !val.trim()) continue;
        const re = new RegExp('^(\\s*)' + badgeNum + '\\.\\s+');
        if (re.test(val)) {
          node.nodeValue = val.replace(re, '$1');
        }
        break;
      }
    });
  }

  // 2. Deduplicate Error Log empty state (hide redundant second empty card when SM-2 empty banner is visible)
  function syncErrorLogEmptyState() {
    const errTab = document.getElementById('tab-errorlog');
    if (!errTab) return;
    const hasSm2Banner = !!Array.from(errTab.querySelectorAll('div, section')).find(el => {
      const t = el.textContent || '';
      return /sổ lỗi sm-2 đang trống|sm-2 error log is empty/i.test(t) && el.offsetParent !== null;
    });
    const listWrap = document.getElementById('errorLogList') || errTab;
    Array.from(listWrap.querySelectorAll('div, p')).forEach(el => {
      const t = (el.textContent || '').trim();
      if (t.startsWith('Chưa có lỗi sai nào trong bộ lọc này') || t.startsWith('No recorded errors match this filter')) {
        const card = el.closest('.rounded-2xl, .rounded-xl, .bg-white') || el;
        if (card && card !== errTab) {
          card.style.display = hasSm2Banner ? 'none' : '';
        }
      }
    });
  }

  // 3. Speaking Active Output: collapse by default to match Writing's clean layout
  let speakingAoCollapsedOnce = false;
  function collapseSpeakingActiveOutputDefault() {
    if (speakingAoCollapsedOnce) return;
    const spkTab = document.getElementById('tab-speaking');
    if (!spkTab || !spkTab.classList.contains('active')) return;
    const hdr = Array.from(spkTab.querySelectorAll('button, [role="button"], [data-ao-toggle], .cursor-pointer')).find(el => {
      const t = (el.textContent || '').trim();
      return /Active Output\s*\(Speaking\)/i.test(t) && el.offsetParent !== null;
    });
    if (!hdr) return;
    const wrap = hdr.closest('[id*="activeOutput" i], [id*="ActiveOutput"], .rounded-2xl, .rounded-xl') || hdr.parentElement;
    const cards = wrap ? Array.from(wrap.querySelectorAll('button, div')).filter(el => el !== hdr && !hdr.contains(el) && /Diễn đạt tự nhiên Speaking|Natural Speaking expression/i.test(el.textContent || '') && el.offsetParent !== null) : [];
    if (cards.length > 0) {
      hdr.click();
      speakingAoCollapsedOnce = true;
    }
  }

  // 4. Vocab Filter Button: show active filtered count indicator (e.g. "⚙️ Lọc · 70/281")
  function syncVocabFilterBadge() {
    const btn = document.getElementById('v80VocabOpenSheetBtn');
    const tab = document.getElementById('tab-vocab');
    if (!btn || !tab) return;
    const m = (tab.innerText || '').match(/(?:Thẻ|Card)\s+\d+\s*\/\s*(\d+)/);
    const totalFull = (window.VOCAB_DATA && window.VOCAB_DATA.length) ? window.VOCAB_DATA.length : 0;
    const modeText = (document.getElementById('v80VocabModePickerBtn')?.textContent || '');
    if (m && totalFull > 0 && modeText.includes(String(totalFull))) {
      const shown = parseInt(m[1], 10);
      if (shown > 0 && shown < totalFull) {
        const isEn = document.documentElement.lang === 'en' || localStorage.getItem('ielts_ui_lang_v1') === 'en';
        const base = isEn ? '⚙️ Filter' : '⚙️ Lọc';
        const target = base + ' (' + shown + '/' + totalFull + ')';
        if (btn.textContent.trim() !== target) btn.textContent = target;
      }
    }
  }

  // 5. Mobile 390px Reading mode button: add visible label "Chế độ" / "Modes"
  function enhanceMobileReadingGearBtn() {
    const btn = document.getElementById('v798ReadSheetOpenBtn');
    if (!btn || btn.dataset.v845Labeled === '1') return;
    btn.dataset.v845Labeled = '1';
    const isEn = document.documentElement.lang === 'en' || localStorage.getItem('ielts_ui_lang_v1') === 'en';
    const lbl = document.createElement('span');
    lbl.className = 'v845-read-gear-lbl';
    lbl.textContent = isEn ? 'Modes' : 'Chế độ';
    btn.appendChild(lbl);
  }

  // 6. Mock Test #7-#12 transparent Listening audio reuse badge
  function syncMockListeningNote() {
    const mockTab = document.getElementById('tab-mocktest');
    if (!mockTab) return;
    const sel = document.getElementById('mockTestSelect') || mockTab.querySelector('select');
    const activePill = mockTab.querySelector('button[data-pick-mock].bg-rose-600, button[data-pick-mock].bg-brand-600');
    const mockId = activePill?.dataset?.pickMock || sel?.value || '';
    const num = parseInt(String(mockId).replace(/\D+/g, ''), 10);
    let badge = document.getElementById('v845MockAudioReuseNote');
    if (num >= 7 && num <= 12) {
      if (!badge) {
        badge = document.createElement('div');
        badge.id = 'v845MockAudioReuseNote';
        badge.className = 'mt-2 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-200 text-[11px] font-semibold flex items-center gap-1.5';
        const headerBar = mockTab.querySelector('.ielts-exam-bar');
        if (headerBar) headerBar.appendChild(badge);
      }
      const isEn = document.documentElement.lang === 'en' || localStorage.getItem('ielts_ui_lang_v1') === 'en';
      badge.textContent = isEn
        ? 'ℹ️ Mock #' + num + ': 100% unique Cambridge-style Reading (40Q) & Writing prompts; Listening audio reuses Sets #1–#6.'
        : 'ℹ️ Đề Mock #' + num + ': Reading (40 câu) & Writing mới 100%; phần Listening dùng lại bộ Audio từ Mock #1–#6.';
      badge.style.display = 'flex';
    } else if (badge) {
      badge.style.display = 'none';
    }
  }

  // 7. Offline fallback table for Writing Task 1 if Chart.js is ever unavailable
  function ensureTask1OfflineFallback() {
    if (typeof window.Chart !== 'undefined') return;
    const wrap = document.getElementById('task1ChartWrapper');
    if (!wrap || wrap.classList.contains('hidden')) return;
    if (document.getElementById('v845Task1TableFallback')) return;
    const sel = document.getElementById('writingPromptSelect');
    const promptId = sel?.value;
    const item = (window.WRITING_TASK1_PROMPTS || []).find(x => x.id === promptId);
    if (!item || !item.chartData || !item.chartData.labels) return;
    const tbl = document.createElement('div');
    tbl.id = 'v845Task1TableFallback';
    tbl.className = 'mt-2 overflow-x-auto text-xs border border-slate-200 rounded-lg p-2 bg-slate-50';
    const headers = ['Category', ...(item.chartData.datasets || []).map(d => d.label || 'Value')];
    const rows = item.chartData.labels.map((lb, idx) =>
      '<tr><td class="px-2 py-1 font-semibold border-t">' + lb + '</td>' +
      (item.chartData.datasets || []).map(d => '<td class="px-2 py-1 border-t tabular-nums">' + (d.data?.[idx] ?? '') + '</td>').join('') +
      '</tr>'
    ).join('');
    tbl.innerHTML = '<div class="text-[11px] font-bold text-amber-700 mb-1">📊 Bảng số liệu dự phòng (Offline)</div>' +
      '<table class="w-full text-left border-collapse"><thead><tr>' +
      headers.map(h => '<th class="px-2 py-1 text-[11px] font-bold text-slate-600">' + h + '</th>').join('') +
      '</tr></thead><tbody>' + rows + '</tbody></table>';
    wrap.appendChild(tbl);
  }

  function runAllPolish() {
    try { dedupeQuestionNumbers(document.getElementById('tab-reading')); } catch (e) {}
    try { dedupeQuestionNumbers(document.getElementById('tab-listening')); } catch (e) {}
    try { syncErrorLogEmptyState(); } catch (e) {}
    try { collapseSpeakingActiveOutputDefault(); } catch (e) {}
    try { syncVocabFilterBadge(); } catch (e) {}
    try { enhanceMobileReadingGearBtn(); } catch (e) {}
    try { syncMockListeningNote(); } catch (e) {}
    try { ensureTask1OfflineFallback(); } catch (e) {}
  }

  let debounceTimer = null;
  function schedulePolish() {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runAllPolish, 120);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(runAllPolish, 400);
      setTimeout(runAllPolish, 1200);
    });
  } else {
    setTimeout(runAllPolish, 300);
    setTimeout(runAllPolish, 1000);
  }

  document.addEventListener('click', schedulePolish, true);
  const mo = new MutationObserver(schedulePolish);
  if (document.body) {
    mo.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      mo.observe(document.body, { childList: true, subtree: true });
    });
  }
})();
