import type { ActiveOutputMissionItem, ActiveOutputMissionSet, AppStateShape, ErrorLogEntry } from '../types/app';

const DEFAULT_FALLBACK_VOCAB: Array<{ id: string; word: string; vi: string }> = [
  { id: 'b65-001', word: 'curriculum', vi: 'chương trình giảng dạy' },
  { id: 'v01', word: 'raise public awareness', vi: 'nâng cao nhận thức cộng đồng' },
  { id: 'b65-012', word: 'mitigate', vi: 'giảm thiểu (tác hại)' },
  { id: 'b65-025', word: 'sustainable', vi: 'bền vững' }
];

function escHtml(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalize(s: string): string {
  return String(s || '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function containsTargetPhrase(text: string, target: string): boolean {
  const hay = normalize(text);
  const needle = normalize(target);
  if (!hay || !needle) return false;
  if (needle.includes(' ')) {
    return hay.includes(needle);
  }
  const stem = needle.length >= 4 ? needle.replace(/(e|y)$/, '') : needle;
  const escaped = stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`\\b${escaped}[a-z]{0,5}\\b`, 'i');
  return re.test(hay);
}

export function generateActiveOutputMissions(
  state: AppStateShape,
  mode: 'writing' | 'speaking',
  vocabLimit = 3,
  errorLimit = 2
): ActiveOutputMissionSet {
  const items: ActiveOutputMissionItem[] = [];
  const srs = state.vocabSrs || {};
  const catalog = window.VocabSrsV69?.getCatalog?.() || [];
  const catMap = new Map(catalog.map(c => [c.id, c]));

  const now = Date.now();
  const srsEntries = Object.entries(srs)
    .map(([id, rec]) => ({ id, rec, meta: catMap.get(id) }))
    .filter(x => Boolean(x.meta && x.meta.word))
    .sort((a, b) => {
      const aDue = a.rec.nextReviewAt <= now ? 0 : 1;
      const bDue = b.rec.nextReviewAt <= now ? 0 : 1;
      if (aDue !== bDue) return aDue - bDue;
      return (a.rec.ease || 2.5) - (b.rec.ease || 2.5);
    });

  for (const entry of srsEntries.slice(0, vocabLimit)) {
    if (!entry.meta) continue;
    items.push({
      id: `ao-v-${entry.id}`,
      kind: 'vocab',
      label: entry.meta.word,
      targetText: entry.meta.word,
      hint: `Từ SRS cần dùng chủ động: "${entry.meta.word}" (${entry.meta.vi})`,
      completed: false
    });
  }

  if (items.length < vocabLimit) {
    for (const fb of DEFAULT_FALLBACK_VOCAB) {
      if (items.length >= vocabLimit) break;
      if (items.some(x => x.targetText === fb.word)) continue;
      items.push({
        id: `ao-v-${fb.id}`,
        kind: 'vocab',
        label: fb.word,
        targetText: fb.word,
        hint: `Từ học thuật mục tiêu: "${fb.word}" (${fb.vi})`,
        completed: false
      });
    }
  }

  const rawErrors = Array.isArray(state.errorLog) ? (state.errorLog as ErrorLogEntry[]) : [];
  const unresolved = rawErrors.filter(e => e && !e.resolved && e.correctAns && String(e.correctAns).trim().length >= 2);
  for (const err of unresolved.slice(0, errorLimit)) {
    const fix = String(err.correctAns || '').trim();
    const wrong = String(err.userAns || '').trim();
    items.push({
      id: `ao-e-${err.id}`,
      kind: 'error',
      label: `Sửa lỗi → ${fix}`,
      targetText: fix,
      avoidText: wrong && wrong.toLowerCase() !== fix.toLowerCase() ? wrong : undefined,
      hint: wrong
        ? `Không lặp lỗi "${wrong}" — hãy dùng đúng "${fix}"`
        : `Áp dụng đúng cấu trúc đã sai: "${fix}"`,
      completed: false
    });
  }

  return { mode, generatedAt: now, items };
}

export function evaluateOutputAgainstMissions(
  missionSet: ActiveOutputMissionSet,
  learnerText: string
): { updated: ActiveOutputMissionSet; completedCount: number; totalCount: number; repeatedErrors: string[] } {
  const repeatedErrors: string[] = [];
  const updatedItems = missionSet.items.map(item => {
    const usedTarget = containsTargetPhrase(learnerText, item.targetText);
    const repeatedOld = item.avoidText ? containsTargetPhrase(learnerText, item.avoidText) : false;
    if (repeatedOld && item.avoidText) repeatedErrors.push(item.avoidText);
    return { ...item, completed: usedTarget && !repeatedOld };
  });
  return {
    updated: { ...missionSet, items: updatedItems },
    completedCount: updatedItems.filter(i => i.completed).length,
    totalCount: updatedItems.length,
    repeatedErrors
  };
}

export function commitCompletedMissions(
  state: AppStateShape,
  missionSet: ActiveOutputMissionSet
): { promotedVocab: number; resolvedErrors: number; xpEarned: number } {
  let promotedVocab = 0;
  let resolvedErrors = 0;
  const completedIds: string[] = [];

  for (const item of missionSet.items) {
    if (!item.completed) continue;
    completedIds.push(item.id);
    if (item.kind === 'vocab') {
      const vocabId = item.id.replace(/^ao-v-/, '');
      if (typeof window.updateVocabSrsRecord === 'function') {
        window.updateVocabSrsRecord(vocabId, 'mastered');
      } else {
        if (!state.vocabSrs) state.vocabSrs = {};
        const prev = state.vocabSrs[vocabId] || { interval: 0, ease: 2.5, reps: 0, nextReviewAt: Date.now() };
        const nextInterval = prev.reps === 0 ? 3 : Math.max(7, Math.round((prev.interval || 3) * (prev.ease || 2.5)));
        state.vocabSrs[vocabId] = {
          interval: nextInterval,
          ease: Number(Math.min(2.8, (prev.ease || 2.5) + 0.1).toFixed(2)),
          reps: (prev.reps || 0) + 1,
          lastRatedAt: Date.now(),
          nextReviewAt: Date.now() + nextInterval * 86400000
        };
      }
      promotedVocab++;
    } else if (item.kind === 'error' && Array.isArray(state.errorLog)) {
      const errId = item.id.replace(/^ao-e-/, '');
      const targetErr = state.errorLog.find(e => e.id === errId);
      if (targetErr && !targetErr.resolved) {
        targetErr.resolved = true;
        targetErr.resolvedAt = Date.now();
        resolvedErrors++;
      }
    }
  }

  const xpEarned = completedIds.length * 10;
  if (completedIds.length > 0) {
    if (!Array.isArray(state.activeOutputHistory)) state.activeOutputHistory = [];
    state.activeOutputHistory.unshift({
      mode: missionSet.mode,
      completedIds,
      completedAt: Date.now()
    });
    if (typeof window.addDailyXp === 'function') window.addDailyXp(xpEarned);
    if (typeof window.saveState === 'function') window.saveState();
  }

  return { promotedVocab, resolvedErrors, xpEarned };
}

const panelRefreshers = new Map<string, () => void>();

export function mountActiveOutputPanels(): void {
  if (typeof document === 'undefined') return;
  const state = window.appState || (window.appState = {});

  const configs: Array<{ mode: 'writing' | 'speaking'; tabId: string; inputSelector: string; boxId: string }> = [
    { mode: 'writing', tabId: 'tab-writing', inputSelector: '#writingTextarea', boxId: 'activeOutputMissionWriting' },
    { mode: 'speaking', tabId: 'tab-speaking', inputSelector: '#speakingLiveTranscript', boxId: 'activeOutputMissionSpeaking' }
  ];

  configs.forEach(cfg => {
    const tab = document.getElementById(cfg.tabId);
    if (!tab) return;

    // If already mounted and VocabSrsV69 is now ready, refresh missions from real SRS catalog
    if (document.getElementById(cfg.boxId)) {
      if (window.VocabSrsV69?.getCatalog?.()?.length) {
        panelRefreshers.get(cfg.boxId)?.();
      }
      return;
    }

    let currentSet = generateActiveOutputMissions(state, cfg.mode);
    const box = document.createElement('div');
    box.id = cfg.boxId;
    box.className = 'bg-teal-50/80 border border-teal-200 rounded-2xl p-4 space-y-3';

    const renderBox = (repeatedErrors: string[] = []) => {
      const done = currentSet.items.filter(i => i.completed).length;
      const total = currentSet.items.length;
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-sm font-extrabold text-teal-900">🎯 Active Output Loop — Nhiệm vụ Bắt buộc (${cfg.mode === 'writing' ? 'Writing' : 'Speaking'})</div>
            <div class="text-xs text-teal-800">Rút tự động từ SRS &amp; Sổ lỗi: dùng đúng các mục dưới đây để thăng hạng trí nhớ chủ động.</div>
          </div>
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold ${done === total && total > 0 ? 'bg-emerald-600 text-white' : 'bg-white text-teal-900 border border-teal-300'}">${done}/${total} hoàn thành</span>
            <button type="button" data-ao-refresh="${cfg.mode}" class="px-2.5 py-1 rounded-lg bg-white hover:bg-teal-100 border border-teal-200 text-xs font-bold text-teal-900">Đổi nhiệm vụ</button>
            <button type="button" data-ao-commit="${cfg.mode}" class="px-3 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Chốt &amp; Thăng hạng SRS</button>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          ${currentSet.items.map(item => `
            <div class="px-3 py-1.5 rounded-xl text-xs font-semibold border ${item.completed ? 'bg-emerald-100 border-emerald-400 text-emerald-900' : 'bg-white border-slate-200 text-slate-800'}" title="${escHtml(item.hint)}">
              ${item.completed ? '✓' : '○'} <span class="font-bold">${escHtml(item.label)}</span>
              <span class="block text-[11px] opacity-80">${escHtml(item.hint)}</span>
            </div>
          `).join('')}
        </div>
        ${repeatedErrors.length ? `<div class="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5">Cảnh báo lặp lỗi cũ: ${escHtml(repeatedErrors.join(', '))}</div>` : ''}
      `;

      box.querySelector(`[data-ao-refresh="${cfg.mode}"]`)?.addEventListener('click', () => {
        currentSet = generateActiveOutputMissions(window.appState || state, cfg.mode);
        renderBox();
      });

      box.querySelector(`[data-ao-commit="${cfg.mode}"]`)?.addEventListener('click', () => {
        const res = commitCompletedMissions(window.appState || state, currentSet);
        window.showToast?.(`Active Output Loop: Thăng hạng ${res.promotedVocab} từ SRS, vá ${res.resolvedErrors} lỗi Sổ lỗi (+${res.xpEarned} XP)!`, 'success');
        currentSet = generateActiveOutputMissions(window.appState || state, cfg.mode);
        renderBox();
      });
    };

    panelRefreshers.set(cfg.boxId, () => {
      const hasSrs = currentSet.items.some(i => i.kind === 'vocab' && !DEFAULT_FALLBACK_VOCAB.some(fb => `ao-v-${fb.id}` === i.id));
      if (!hasSrs) {
        currentSet = generateActiveOutputMissions(window.appState || state, cfg.mode);
        renderBox();
      }
    });

    renderBox();
    tab.insertBefore(box, tab.firstElementChild);

    let evalTimer: number | null = null;
    const runEval = () => {
      if (evalTimer !== null) window.clearTimeout(evalTimer);
      evalTimer = window.setTimeout(() => {
        const el = document.querySelector(cfg.inputSelector) as HTMLTextAreaElement | HTMLElement | null;
        const txt = el ? ('value' in el ? (el as HTMLTextAreaElement).value : el.textContent || '') : '';
        const res = evaluateOutputAgainstMissions(currentSet, txt);
        currentSet = res.updated;
        renderBox(res.repeatedErrors);
      }, 180);
    };

    // Debounced input listener (avoids double DOM thrashing from input + keyup)
    const inputEl = tab.querySelector(cfg.inputSelector);
    if (inputEl) {
      inputEl.addEventListener('input', runEval);
    } else {
      tab.addEventListener('input', runEval);
    }

    if (cfg.mode === 'speaking') {
      const spkEl = document.getElementById('speakingLiveTranscript');
      if (spkEl && typeof MutationObserver !== 'undefined') {
        const obs = new MutationObserver(() => runEval());
        obs.observe(spkEl, { childList: true, characterData: true, subtree: true });
      }
    }
  });
}
