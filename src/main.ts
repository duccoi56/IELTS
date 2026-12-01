import './styles/app.css';
import { storageIdb } from './core/storageIdb';
import { loadSkillChunk, getLoadedSkills, loadLegacyScriptOnce } from './core/lazyLoader';
import {
  generateActiveOutputMissions,
  evaluateOutputAgainstMissions,
  commitCompletedMissions,
  mountActiveOutputPanels
} from './core/activeOutputLoop';
import type { SkillKey } from './types/app';

async function bootstrapV71(): Promise<void> {
  // 1. Initialize IndexedDB + migrate real localStorage keys BEFORE legacy runtime boots
  const restored = await storageIdb.init();
  storageIdb.installLegacyStorageBridge();

  // 2. Expose typed public APIs immediately
  window.IeltsStorageIDB = storageIdb;
  window.IeltsLazyLoader = { loadSkillChunk, getLoadedSkills };
  window.ActiveOutputLoopV71 = {
    generateActiveOutputMissions,
    evaluateOutputAgainstMissions,
    commitCompletedMissions,
    mountActiveOutputPanels
  };

  // 3. Load app-runtime.js asynchronously AFTER first paint
  await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
  await loadLegacyScriptOnce('./legacy/app-runtime.js');

  // 4. Reconcile restored IndexedDB state into window.appState & wrap saveState while preserving legacy hooks
  if (restored && window.appState) {
    Object.assign(window.appState, restored);
  } else if (restored) {
    window.appState = restored;
  }

  const origSave = window.saveState as ((opts?: unknown) => void) | undefined;
  window.saveState = (opts?: unknown) => {
    try {
      origSave?.(opts);
    } catch {
      // ignore legacy save error
    }
    try {
      if (window.appState) void storageIdb.saveFullState(window.appState);
    } catch {
      // ignore IDB save error
    }
  };
  window.saveStateDebounced = window.saveState;

  // 5. Wire per-skill lazy loading on every [data-tab] button (switchTab also triggers loadSkillChunk)
  document.querySelectorAll<HTMLElement>('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = (btn.getAttribute('data-tab') || 'dashboard') as SkillKey;
      void loadSkillChunk(tab).then(() => {
        if (tab === 'writing' || tab === 'speaking') {
          mountActiveOutputPanels();
        }
      });
    }, true);
  });

  // 6. Load dashboard/Pre-IELTS modules & mount Active Output Loop panels
  await loadSkillChunk('dashboard');
  mountActiveOutputPanels();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { void bootstrapV71(); });
} else {
  void bootstrapV71();
}
