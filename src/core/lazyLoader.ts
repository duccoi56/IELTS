import type { SkillKey } from '../types/app';

const loadedSkills = new Set<string>();
const inflight = new Map<string, Promise<void>>();
const loadedScripts = new Set<string>();
const hydratedKeys = new Set<string>();

export function loadLegacyScriptOnce(src: string): Promise<void> {
  if (loadedScripts.has(src)) return Promise.resolve();
  if (typeof document === 'undefined') return Promise.resolve();
  return new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = src;
    el.async = false;
    el.onload = () => {
      loadedScripts.add(src);
      resolve();
    };
    el.onerror = () => reject(new Error(`Failed to lazy-load ${src}`));
    document.body.appendChild(el);
  });
}

// Merge array/object globals cleanly by unique ID so legacy pre-pushes never drop core data
export function hydrateGlobals(mod: Record<string, unknown>): void {
  const g = globalThis as Record<string, unknown>;
  for (const [k, v] of Object.entries(mod)) {
    if (k === 'default') continue;
    if (Array.isArray(g[k]) && Array.isArray(v)) {
      if (hydratedKeys.has(k)) continue;
      hydratedKeys.add(k);
      const target = g[k] as unknown[];
      if (target.length === 0) {
        target.push(...v);
      } else {
        const existingIds = new Set(
          target
            .filter((x): x is { id: string } => Boolean(x && typeof x === 'object' && 'id' in x))
            .map(x => String(x.id))
        );
        const toInsert: unknown[] = [];
        for (const item of v) {
          if (item && typeof item === 'object' && 'id' in item) {
            const id = String((item as { id: unknown }).id);
            if (!existingIds.has(id)) {
              existingIds.add(id);
              toInsert.push(item);
            }
          } else {
            toInsert.push(item);
          }
        }
        // Prepend core items ahead of expansion items while keeping existing extras
        if (toInsert.length > 0) target.unshift(...toInsert);
      }
    } else if (
      g[k] &&
      typeof g[k] === 'object' &&
      !Array.isArray(g[k]) &&
      v &&
      typeof v === 'object' &&
      !Array.isArray(v)
    ) {
      Object.assign(g[k] as Record<string, unknown>, v as Record<string, unknown>);
    } else if (g[k] === undefined) {
      g[k] = v;
    }
  }
}

function callGlobalFn(name: string, ...args: unknown[]): void {
  const g = globalThis as Record<string, unknown>;
  const fn = g[name];
  if (typeof fn === 'function') {
    try {
      (fn as (...a: unknown[]) => void)(...args);
    } catch {
      // swallow non-critical legacy UI refresh errors
    }
  }
}

function refreshSkillUI(skill: SkillKey | 'preielts'): void {
  switch (skill) {
    case 'vocab':
      callGlobalFn('upgradeVocabDataV52');
      callGlobalFn('rebuildVocabMap');
      callGlobalFn('bootVocabMasteryV65');
      callGlobalFn('forceRenderTab', 'vocab');
      callGlobalFn('renderCore800PageV61');
      callGlobalFn('renderBridgePageV65');
      break;
    case 'grammar':
      callGlobalFn('upgradeGrammarModulesV51');
      callGlobalFn('forceRenderTab', 'grammar');
      break;
    case 'reading':
      callGlobalFn('upgradeReadingPassagesV48');
      callGlobalFn('applyReadingV49DataUpgrades');
      callGlobalFn('applyReadingV50ContentUpgrades');
      callGlobalFn('injectV58ReadingBridge');
      callGlobalFn('upgradeBridgeQuestionsV59');
      callGlobalFn('mergeBand8ExpansionV68');
      callGlobalFn('mergeV70Band8Expansion');
      callGlobalFn('forceRenderTab', 'reading');
      break;
    case 'listening':
      callGlobalFn('diversify145DeepListeningV58');
      callGlobalFn('applyAuthenticListeningV68');
      callGlobalFn('applyAuthenticListeningV69');
      callGlobalFn('forceRenderTab', 'listening');
      break;
    case 'writing':
      callGlobalFn('forceRenderTab', 'writing');
      break;
    case 'speaking':
      callGlobalFn('mergeBand8ExpansionV68');
      callGlobalFn('mergeV70Band8Expansion');
      callGlobalFn('forceRenderTab', 'speaking');
      break;
    case 'mocktest':
      callGlobalFn('expandMockTestsTo8V58');
      callGlobalFn('mergeBand8ExpansionV68');
      callGlobalFn('mergeV70Band8Expansion');
      callGlobalFn('forceRenderTab', 'mocktest');
      callGlobalFn('renderMock8Strip');
      break;
    default:
      break;
  }
}

export async function loadSkillChunk(skill: SkillKey | 'preielts'): Promise<void> {
  if (loadedSkills.has(skill)) return;
  const existing = inflight.get(skill);
  if (existing) return existing;

  const task = (async () => {
    switch (skill) {
      case 'vocab': {
        const mod = await import('../data/vocab.js');
        hydrateGlobals(mod as Record<string, unknown>);
        await loadLegacyScriptOnce('./legacy/data-vocab-v65.js');
        await loadLegacyScriptOnce('./legacy/vocab-srs-v69.js');
        refreshSkillUI('vocab');
        break;
      }
      case 'grammar': {
        const mod = await import('../data/grammar.js');
        hydrateGlobals(mod as Record<string, unknown>);
        refreshSkillUI('grammar');
        break;
      }
      case 'reading': {
        const mod = await import('../data/reading.js');
        hydrateGlobals(mod as Record<string, unknown>);
        await loadLegacyScriptOnce('./legacy/data-band8-expansion-v68.js');
        await Promise.all([
          loadLegacyScriptOnce('./legacy/data-reading-v70-m5.js'),
          loadLegacyScriptOnce('./legacy/data-reading-v70-m6.js'),
          loadLegacyScriptOnce('./legacy/data-reading-v70-m7.js'),
          loadLegacyScriptOnce('./legacy/data-reading-v70-m8.js'),
          loadLegacyScriptOnce('./legacy/data-reading-v70-m9.js'),
          loadLegacyScriptOnce('./legacy/data-reading-v70-m10.js'),
          loadLegacyScriptOnce('./legacy/data-reading-v70-m11.js'),
          loadLegacyScriptOnce('./legacy/data-reading-v70-m12.js')
        ]);
        await loadLegacyScriptOnce('./legacy/mocktest-v70-ui.js');
        refreshSkillUI('reading');
        break;
      }
      case 'listening': {
        const mod = await import('../data/listening.js');
        hydrateGlobals(mod as Record<string, unknown>);
        await loadLegacyScriptOnce('./legacy/data-listening-authentic-v68.js');
        await loadLegacyScriptOnce('./legacy/data-listening-authentic-v69.js');
        refreshSkillUI('listening');
        break;
      }
      case 'writing': {
        const mod = await import('../data/writing.js');
        hydrateGlobals(mod as Record<string, unknown>);
        await loadLegacyScriptOnce('./legacy/writing-revision-v67.js');
        refreshSkillUI('writing');
        break;
      }
      case 'speaking': {
        // Also hydrate IPA 44 + minimal pairs + linking rules from vocab.js for Speaking IPA tab
        const [spkMod, vocabMod] = await Promise.all([
          import('../data/speaking.js'),
          import('../data/vocab.js')
        ]);
        hydrateGlobals(spkMod as Record<string, unknown>);
        hydrateGlobals({
          IPA_44_DATA_V58: (vocabMod as Record<string, unknown>).IPA_44_DATA_V58,
          MINIMAL_PAIRS: (vocabMod as Record<string, unknown>).MINIMAL_PAIRS,
          LINKING_RULES: (vocabMod as Record<string, unknown>).LINKING_RULES
        });
        await loadLegacyScriptOnce('./legacy/data-band8-expansion-v68.js');
        await loadLegacyScriptOnce('./legacy/data-speaking-v70.js');
        await loadLegacyScriptOnce('./legacy/mocktest-v70-ui.js');
        refreshSkillUI('speaking');
        break;
      }
      case 'mocktest': {
        await Promise.all([
          loadSkillChunk('reading'),
          loadSkillChunk('listening'),
          loadSkillChunk('writing'),
          loadSkillChunk('speaking')
        ]);
        refreshSkillUI('mocktest');
        break;
      }
      case 'preielts':
      case 'dashboard': {
        await loadLegacyScriptOnce('./legacy/data-pre-ielts-v66.js');
        await loadLegacyScriptOnce('./legacy/pre-ielts-v66-ui.js');
        await loadLegacyScriptOnce('./legacy/data-pre-ielts-v70.js');
        await loadLegacyScriptOnce('./legacy/pre-ielts-v70-ui.js');
        await loadLegacyScriptOnce('./legacy/data-band8-expansion-v68.js');
        await loadLegacyScriptOnce('./legacy/band8-analytics-v68-ui.js');
        break;
      }
      case 'errorlog': {
        await loadLegacyScriptOnce('./legacy/data-band8-expansion-v68.js');
        await loadLegacyScriptOnce('./legacy/band8-analytics-v68-ui.js');
        break;
      }
    }
    loadedSkills.add(skill);
  })().finally(() => {
    inflight.delete(skill);
  });

  inflight.set(skill, task);
  return task;
}

export function getLoadedSkills(): string[] {
  return Array.from(loadedSkills);
}
