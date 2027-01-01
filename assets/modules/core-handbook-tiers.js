
/* ==================== inline-core ==================== */
(function () {
  'use strict';

  const __APP_BUILD_VERSION__ = 'v81.0-tri-mode-studio';
  // PWA Service Worker managed by app-runtime.js (./sw.js)


  // ==================== 1. PATCHED storageIdb (Bugs 1, 3, 8 fixed) ====================
  const DB_NAME = 'IeltsMasteryStudioDB';
  const DB_VERSION = 3;
  const STORES = {
    STATE: 'app_state',
    SRS: 'srs_records',
    ERRORS: 'error_log',
    DRAFTS: 'essays_drafts',
    SYNC_QUEUE: 'sync_queue',
    KV_PREFS: 'kv_prefs'
  };
  const LEGACY_LS_KEYS = [
    'ielts_mastery_state_v2',
    'ieltsMasteryState_v64',
    'ieltsMasteryState_v55',
    'ieltsMasteryState',
    'ielts_mastery_state'
  ];
  const LEGACY_AUX_KEYS = [
    'ielts_v59_writing_drafts',
    'ielts_ai_config_v1',
    'ielts_gemini_api_key',
    'ielts_v64_onboarded',
    'ielts_focus_mode_v60',
    'ielts_dash_sub_v61',
    'ielts_theme',
    'ielts_layout_mode',
    'ielts_access_mode_v1'
  ];

  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { reject(new Error('IndexedDB unavailable')); return; }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        Object.values(STORES).forEach(st => {
          if (!db.objectStoreNames.contains(st)) db.createObjectStore(st, { keyPath: 'id' });
        });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
    });
  }
  function txPut(db, storeName, value) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
  function txDelete(db, storeName, key) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
  function txGet(db, storeName, key) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  function txGetAll(db, storeName) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  function safeLocalStorage() {
    try {
      return typeof localStorage !== 'undefined' ? localStorage : null;
    } catch {
      return null;
    }
  }
  class IeltsStorageEngine {
    constructor() {
      this.db = null;
      this.memoryFallback = null;
      this.kvCache = new Map();
      this.migrated = false;
      this.lastSavedAt = null;
      this.syncTimer = null;
      this._saveChain = Promise.resolve();
      this._tabId = 'tab_' + Math.random().toString(36).slice(2) + '_' + Date.now();
      this._bc = null;
      this._crossTabInstalled = false;
    }
    installCrossTabSync() {
      if (this._crossTabInstalled || typeof window === 'undefined') return;
      this._crossTabInstalled = true;
      const handleIncoming = async (msg) => {
        if (!msg || msg.tabId === this._tabId) return;
        try {
          const incoming = await this.loadFullState();
          if (!incoming || typeof incoming !== 'object') return;
          const st = window.appState;
          if (st && typeof st === 'object') {
            st.xp = Math.max(Number(st.xp) || 0, Number(incoming.xp) || 0);
            ['completedItems', 'readingScores', 'listeningScores', 'grammarScores', 'vocabSrs', 'vocabMastery', 'speakingDone', 'v70PhonicsDone', 'v70ReadersDone', 'v66DictationDone'].forEach(k => {
              if (incoming[k] && typeof incoming[k] === 'object' && !Array.isArray(incoming[k])) {
                st[k] = Object.assign({}, incoming[k], st[k] || {});
              }
            });
            if (incoming.hasAssessedBands) st.hasAssessedBands = true;
            this.kvCache.set('ielts_mastery_state_v2', JSON.stringify(st));
            if (typeof window.updateHeaderAndKPIs === 'function') window.updateHeaderAndKPIs();
            if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79();
          }
        } catch {}
      };
      try {
        if (typeof BroadcastChannel !== 'undefined') {
          this._bc = new BroadcastChannel('ielts_mastery_sync_v1');
          this._bc.onmessage = (ev) => { void handleIncoming(ev && ev.data); };
        }
      } catch {}
      window.addEventListener('storage', (ev) => {
        if (!ev || ev.key !== 'ielts_sync_ping_v80' || !ev.newValue) return;
        try { void handleIncoming(JSON.parse(ev.newValue)); } catch {}
      });
    }
    notifyOtherTabs(updatedAt) {
      const payload = { type: 'state-updated', tabId: this._tabId, updatedAt: updatedAt || Date.now() };
      try { if (this._bc) this._bc.postMessage(payload); } catch {}
      try {
        const ls = safeLocalStorage();
        if (ls) {
          const raw = JSON.stringify(payload);
          if (this._origSetItem) this._origSetItem.call(ls, 'ielts_sync_ping_v80', raw);
          else ls.setItem('ielts_sync_ping_v80', raw);
        }
      } catch {}
    }
    async init() {
      try { this.db = await openDatabase(); } catch { this.db = null; }
      this.installCrossTabSync();
      if (this.db) {
        try {
          const kvs = await txGetAll(this.db, STORES.KV_PREFS);
          kvs.forEach(item => this.kvCache.set(item.id, item.value));
        } catch {}
      }
      let loaded = await this.loadFullState();
      if (!loaded) {
        const legacy = this.readLegacyLocalStorage();
        if (legacy) {
          loaded = legacy;
          await this.saveFullState(legacy);
          if (this.db) {
            this.migrated = true;
            this.pruneHeavyLocalStorage(legacy);
          }
        }
      }
      await this.migrateAuxKeysFromLocalStorage();
      return loaded;
    }
    readLegacyLocalStorage() {
      const ls = safeLocalStorage();
      if (!ls) return null;
      for (const k of LEGACY_LS_KEYS) {
        try {
          const raw = ls.getItem(k);
          if (raw && raw.length > 2) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') return parsed;
          }
        } catch {}
      }
      return null;
    }
    async migrateAuxKeysFromLocalStorage() {
      const ls = safeLocalStorage();
      if (!ls) return;
      for (const key of LEGACY_AUX_KEYS) {
        try {
          const val = ls.getItem(key);
          if (val !== null) {
            if (!this.kvCache.has(key)) {
              await this.setKv(key, val);
            }
            if (this.db && (key === 'ielts_v59_writing_drafts' || val.length > 8192)) {
              ls.removeItem(key);
            }
          }
        } catch {}
      }
    }
    pruneHeavyLocalStorage(state) {
      const ls = safeLocalStorage();
      if (!ls) return;
      try {
        ls.setItem('ielts_idb_migrated_v71', JSON.stringify({
          migratedAt: Date.now(),
          srsKeys: Object.keys(state.vocabSrs || {}).length,
          errors: (state.errorLog || []).length
        }));
        for (const k of LEGACY_LS_KEYS) ls.removeItem(k);
      } catch {}
    }
    async setKv(key, value) {
      this.kvCache.set(key, value);
      if (this.db) {
        try { await txPut(this.db, STORES.KV_PREFS, { id: key, value, updatedAt: Date.now() }); } catch {}
      }
    }
    getKvSync(key) {
      if (this.kvCache.has(key)) return this.kvCache.get(key) ?? null;
      try { const ls = safeLocalStorage(); return ls ? ls.getItem(key) : null; } catch { return null; }
    }
    removeKv(key) {
      this.kvCache.delete(key);
      if (this.db) void txDelete(this.db, STORES.KV_PREFS, key).catch(() => {});
      try {
        const ls = safeLocalStorage();
        if (ls) {
          if (this._origRemoveItem) this._origRemoveItem.call(ls, key);
          else ls.removeItem(key);
        }
      } catch {}
    }
    installLegacyStorageBridge() {
      if (typeof window === 'undefined' || typeof Storage === 'undefined') return;
      if (window.__IDB_STORAGE_BRIDGE_INSTALLED__) return;
      window.__IDB_STORAGE_BRIDGE_INSTALLED__ = true;
      const proto = Storage.prototype;
      const origGet = proto.getItem;
      const origSet = proto.setItem;
      const origRemove = proto.removeItem;
      this._origGetItem = origGet;
      this._origSetItem = origSet;
      this._origRemoveItem = origRemove;
      const engine = this;
      let safeWinLS = null;
      try { safeWinLS = window.localStorage; } catch { safeWinLS = null; }
      proto.getItem = function (key) {
        if (safeWinLS && this === safeWinLS && String(key).startsWith('ielts_')) {
          if (engine.kvCache.has(key)) return engine.kvCache.get(key) ?? null;
        }
        return origGet.call(this, key);
      };
      proto.setItem = function (key, value) {
        if (safeWinLS && this === safeWinLS && String(key).startsWith('ielts_')) {
          const strVal = String(value);
          engine.kvCache.set(key, strVal);
          if (engine.db) {
            if (key === 'ielts_mastery_state_v2') {
              if (!window.__V71_SAVING_FROM_WRAPPER__) {
                try {
                  const parsedState = JSON.parse(strVal);
                  if (parsedState && typeof parsedState === 'object') {
                    void engine.saveFullState(parsedState).catch(() => {});
                  }
                } catch {}
              }
              return;
            }
            void engine.setKv(key, strVal).catch(() => {});
            if (key === 'ielts_v59_writing_drafts' || strVal.length > 8192) {
              try { origRemove.call(this, key); } catch {}
              return;
            }
          }
        }
        origSet.call(this, key, value);
      };
      proto.removeItem = function (key) {
        if (safeWinLS && this === safeWinLS && String(key).startsWith('ielts_')) {
          engine.kvCache.delete(key);
          if (engine.db) {
            void txDelete(engine.db, STORES.KV_PREFS, key).catch(() => {});
            if (key === 'ielts_mastery_state_v2') {
              engine.memoryFallback = null;
              if (engine.syncTimer !== null && typeof window !== 'undefined') {
                window.clearTimeout(engine.syncTimer);
                engine.syncTimer = null;
              }
              const delRun = engine._saveChain.then(async () => {
                if (!engine.db) return;
                const storeNames = [STORES.STATE, STORES.SRS, STORES.ERRORS, STORES.DRAFTS, STORES.SYNC_QUEUE];
                await new Promise((resolve, reject) => {
                  const tx = engine.db.transaction(storeNames, 'readwrite');
                  tx.objectStore(STORES.STATE).delete('primary');
                  tx.objectStore(STORES.SRS).delete('all_srs');
                  tx.objectStore(STORES.ERRORS).delete('all_errors');
                  tx.objectStore(STORES.DRAFTS).delete('all_drafts');
                  tx.objectStore(STORES.SYNC_QUEUE).clear();
                  tx.oncomplete = () => resolve();
                  tx.onerror = () => reject(tx.error || new Error('IndexedDB delete error'));
                  tx.onabort = () => reject(tx.error || new Error('IndexedDB delete aborted'));
                });
              });
              engine._saveChain = delRun.catch(() => {});
            }
          }
        }
        origRemove.call(this, key);
      };
    }
    saveFullState(state, opts = {}) {
      const now = opts.preserveUpdatedAt && state.updatedAt ? Number(state.updatedAt) : Date.now();
      const stamped = { ...state, updatedAt: now };
      this.lastSavedAt = now;
      this.memoryFallback = stamped;
      this.kvCache.set('ielts_mastery_state_v2', JSON.stringify(stamped));
      const run = this._saveChain.then(async () => {
        if (!this.db) return;
        const srsMap = stamped.vocabSrs || {};
        const errors = Array.isArray(stamped.errorLog) ? stamped.errorLog : [];
        const drafts = stamped.v67Drafts || {};
        const storeNames = [STORES.STATE, STORES.SRS, STORES.ERRORS, STORES.DRAFTS, STORES.SYNC_QUEUE];
        await new Promise((resolve, reject) => {
          const tx = this.db.transaction(storeNames, 'readwrite');
          tx.objectStore(STORES.STATE).put({ id: 'primary', data: stamped, updatedAt: now });
          tx.objectStore(STORES.SRS).put({ id: 'all_srs', records: srsMap, count: Object.keys(srsMap).length, updatedAt: now });
          tx.objectStore(STORES.ERRORS).put({ id: 'all_errors', items: errors, count: errors.length, updatedAt: now });
          tx.objectStore(STORES.DRAFTS).put({ id: 'all_drafts', records: drafts, count: Object.keys(drafts).length, updatedAt: now });
          const syncStore = tx.objectStore(STORES.SYNC_QUEUE);
          if (opts.skipSyncQueue) {
            syncStore.clear();
          } else {
            syncStore.put({ id: 'sync-latest', store: STORES.STATE, payload: { updatedAt: now }, updatedAt: now, synced: false });
          }
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error || new Error('IndexedDB transaction error'));
          tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
        });
        if (!opts.fromCrossTab) {
          this.notifyOtherTabs(now);
        }
        if (!opts.skipSyncQueue) {
          this.scheduleCloudFlush(stamped);
        }
      });
      this._saveChain = run.catch(() => {});
      return run;
    }
    async loadFullState() {
      if (!this.db) {
        if (this.memoryFallback) this.kvCache.set('ielts_mastery_state_v2', JSON.stringify(this.memoryFallback));
        return this.memoryFallback;
      }
      const rec = await txGet(this.db, STORES.STATE, 'primary');
      if (!rec || !rec.data) {
        try {
          const ls = safeLocalStorage();
          const rawSnap = ls ? (this._origGetItem ? this._origGetItem.call(ls, 'ielts_unload_snapshot_v73') : ls.getItem('ielts_unload_snapshot_v73')) : null;
          if (rawSnap) {
            const snap = JSON.parse(rawSnap);
            if (this._origRemoveItem) this._origRemoveItem.call(ls, 'ielts_unload_snapshot_v73');
            else ls.removeItem('ielts_unload_snapshot_v73');
            if (snap && typeof snap === 'object') {
              void this.saveFullState(snap, { preserveUpdatedAt: true }).catch(() => {});
              this.kvCache.set('ielts_mastery_state_v2', JSON.stringify(snap));
              return snap;
            }
          }
        } catch {}
        return null;
      }
      const srsRec = await txGet(this.db, STORES.SRS, 'all_srs');
      const errRec = await txGet(this.db, STORES.ERRORS, 'all_errors');
      const drfRec = await txGet(this.db, STORES.DRAFTS, 'all_drafts');
      let hydrated = {
        ...rec.data,
        vocabSrs: srsRec?.records || rec.data.vocabSrs || {},
        errorLog: errRec?.items || rec.data.errorLog || [],
        v67Drafts: drfRec?.records || rec.data.v67Drafts || {}
      };
      try {
        const ls = safeLocalStorage();
        const rawSnap = ls ? (this._origGetItem ? this._origGetItem.call(ls, 'ielts_unload_snapshot_v73') : ls.getItem('ielts_unload_snapshot_v73')) : null;
        if (rawSnap) {
          const snap = JSON.parse(rawSnap);
          if (snap && typeof snap === 'object' && Number(snap.updatedAt || 0) > Number(hydrated.updatedAt || 0)) {
            hydrated = snap;
            void this.saveFullState(hydrated, { preserveUpdatedAt: true }).catch(() => {});
          }
          if (this._origRemoveItem) this._origRemoveItem.call(ls, 'ielts_unload_snapshot_v73');
          else ls.removeItem('ielts_unload_snapshot_v73');
        }
      } catch {}
      this.kvCache.set('ielts_mastery_state_v2', JSON.stringify(hydrated));
      return hydrated;
    }
    writeSyncUnloadSnapshot(state) {
      if (!state || typeof state !== 'object') return;
      try {
        const ls = safeLocalStorage();
        if (!ls) return;
        const stamped = { ...state, updatedAt: Date.now() };
        const json = JSON.stringify(stamped);
        if (this._origSetItem) this._origSetItem.call(ls, 'ielts_unload_snapshot_v73', json);
        else ls.setItem('ielts_unload_snapshot_v73', json);
      } catch {}
    }
    async clearSyncQueue() {
      if (!this.db) return;
      try {
        const queued = await txGetAll(this.db, STORES.SYNC_QUEUE);
        for (const q of queued) await txDelete(this.db, STORES.SYNC_QUEUE, q.id);
      } catch {}
    }
    scheduleCloudFlush(state) {
      if (typeof window !== 'undefined' && typeof window.__scheduleCloudSync === 'function') return;
      if (this.syncTimer !== null && typeof window !== 'undefined') window.clearTimeout(this.syncTimer);
      if (typeof window !== 'undefined') {
        this.syncTimer = window.setTimeout(() => { void this.flushToCloud(state); }, 2500);
      }
    }
    async flushToCloud(state) {
      try {
        if (typeof window !== 'undefined' && typeof window.__flushCloudSyncNow === 'function') {
          const synced = await window.__flushCloudSyncNow();
          if (!synced) return false;
          if (this.db) {
            const queued = await txGetAll(this.db, STORES.SYNC_QUEUE);
            for (const q of queued) await txDelete(this.db, STORES.SYNC_QUEUE, q.id);
          }
          return true;
        }
        const fb = typeof window !== 'undefined' ? window.firebase : undefined;
        const user = fb?.auth?.()?.currentUser;
        if (!user || !fb?.firestore) return false;
        const ts = state.updatedAt || Date.now();
        await fb.firestore().collection('users').doc(user.uid).set(
          { appState: state, updatedAt: ts, buildVersion: __APP_BUILD_VERSION__ },
          { merge: true }
        );
        if (this.db) {
          const queued = await txGetAll(this.db, STORES.SYNC_QUEUE);
          for (const q of queued) await txDelete(this.db, STORES.SYNC_QUEUE, q.id);
        }
        return true;
      } catch { return false; }
    }
    exportBackupJson(state) {
      return JSON.stringify({ schema: 'ielts-mastery-backup-v71', exportedAt: new Date().toISOString(), state }, null, 2);
    }
    async importBackupJson(rawJson) {
      let parsed;
      try { parsed = JSON.parse(rawJson); } catch { throw new Error('Tệp sao lưu JSON không hợp lệ.'); }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Tệp sao lưu JSON không hợp lệ.');
      }
      const nextState = parsed.state && typeof parsed.state === 'object' && !Array.isArray(parsed.state) ? parsed.state : parsed;
      if (!nextState || typeof nextState !== 'object' || Array.isArray(nextState)) {
        throw new Error('Dữ liệu trạng thái trong tệp sao lưu không hợp lệ.');
      }
      await this.saveFullState(nextState);
      return nextState;
    }
    async getStats() {
      const st = (await this.loadFullState()) || this.memoryFallback || {};
      let pendingSync = 0;
      if (this.db) {
        const q = await txGetAll(this.db, STORES.SYNC_QUEUE);
        pendingSync = q.filter(x => !x.synced).length;
      }
      return {
        backend: this.db ? 'IndexedDB' : 'MemoryFallback',
        migratedFromLocalStorage: this.migrated,
        srsCount: Object.keys(st.vocabSrs || {}).length,
        errorCount: Array.isArray(st.errorLog) ? st.errorLog.length : 0,
        draftCount: Object.keys(st.v67Drafts || {}).length,
        pendingSync,
        lastSavedAt: this.lastSavedAt
      };
    }
  }
  const storageIdb = new IeltsStorageEngine();

  // ==================== 2. PATCHED lazyLoader (Bugs 4, 5, 10c fixed, Canvas-inline) ====================
  const loadedSkills = new Set();
  const inflight = new Map();
  const loadedScripts = new Set();
  const inflightScripts = new Map();
  const hydratedKeys = new Set();

  function loadLegacyScriptOnce(src) {
    if (loadedScripts.has(src)) return Promise.resolve();
    const pending = inflightScripts.get(src);
    if (pending) return pending;
    const p = Promise.resolve().then(() => {
      const code = window.__INLINE_LEGACY_SCRIPTS__ && window.__INLINE_LEGACY_SCRIPTS__[src];
      if (!code) throw new Error('Missing inline script: ' + src);
      const sEl = document.createElement('script'); sEl.textContent = code; document.body.appendChild(sEl);
      loadedScripts.add(src);
      try { delete window.__INLINE_LEGACY_SCRIPTS__[src]; } catch {}
      inflightScripts.delete(src);
    }).catch(err => {
      inflightScripts.delete(src);
      console.error('Failed to execute inline script', src, err);
      throw err;
    });
    inflightScripts.set(src, p);
    return p;
  }

  function hydrateGlobals(mod) {
    const g = globalThis;
    for (const [k, v] of Object.entries(mod)) {
      if (k === 'default') continue;
      if (Array.isArray(g[k]) && Array.isArray(v)) {
        if (hydratedKeys.has(k)) continue;
        hydratedKeys.add(k);
        const target = g[k];
        if (target.length === 0) {
          target.push(...v);
        } else {
          const existingIds = new Set(target.filter(x => x && typeof x === 'object' && 'id' in x).map(x => String(x.id)));
          const toInsert = [];
          for (const item of v) {
            if (item && typeof item === 'object' && 'id' in item) {
              const id = String(item.id);
              if (!existingIds.has(id)) { existingIds.add(id); toInsert.push(item); }
            } else { toInsert.push(item); }
          }
          if (toInsert.length > 0) target.unshift(...toInsert);
        }
      } else if (g[k] && typeof g[k] === 'object' && !Array.isArray(g[k]) && v && typeof v === 'object' && !Array.isArray(v)) {
        Object.assign(g[k], v);
      } else if (g[k] === undefined) {
        g[k] = v;
      }
    }
  }

  function callGlobalFn(name, ...args) {
    const fn = globalThis[name];
    if (typeof fn === 'function') {
      try { fn(...args); } catch (err) { console.warn('[v71] callGlobalFn error:', name, err); }
    }
  }

  function refreshSkillUI(skill) {
    switch (skill) {
      case 'vocab':
        callGlobalFn('upgradeVocabDataV52');
        callGlobalFn('rebuildVocabMap');
        callGlobalFn('bootVocabMasteryV65');
        callGlobalFn('forceRenderTab', 'vocab');
        callGlobalFn('renderCore800PageV61');
        callGlobalFn('updateCore800ProgressV59');
        callGlobalFn('renderBridgePageV65');
        callGlobalFn('updateHeaderAndKPIs');
        break;
      case 'grammar':
        callGlobalFn('upgradeGrammarModulesV51');
        if (Array.isArray(globalThis.GRAMMAR_MODULES)) {
          const mods = globalThis.GRAMMAR_MODULES;
          const preV66 = mods.filter(m => m && /^g0[e-l]$/.test(String(m.id || '')));
          if (preV66.length) {
            const rest = mods.filter(m => !(m && /^g0[e-l]$/.test(String(m.id || ''))));
            mods.length = 0;
            mods.push(...preV66, ...rest);
          }
        }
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
        callGlobalFn('initIpaRoomV58');
        callGlobalFn('mergeBand8ExpansionV68');
        callGlobalFn('mergeV70Band8Expansion');
        callGlobalFn('forceRenderTab', 'speaking');
        break;
      case 'mocktest':
        callGlobalFn('expandMockTestsTo8V58');
        callGlobalFn('mergeBand8ExpansionV68');
        callGlobalFn('mergeV70Band8Expansion');
        callGlobalFn('forceRenderTab', 'mocktest');
        callGlobalFn('renderMock8StripV59');
        callGlobalFn('renderMock8Strip');
        break;
    }
  }

  function loadSkillMod(name) {
    const factory = window.__INLINE_SKILL_DATA__ && window.__INLINE_SKILL_DATA__[name];
    return factory ? factory() : {};
  }

  async function loadSkillChunk(skill) {
    if (loadedSkills.has(skill)) return;
    const existing = inflight.get(skill);
    if (existing) return existing;
    const task = (async () => {
      switch (skill) {
        case 'vocab':
          hydrateGlobals(loadSkillMod('vocab'));
          await loadLegacyScriptOnce('./legacy/data-vocab-v65.js');
          await loadLegacyScriptOnce('./legacy/vocab-srs-v69.js');
          refreshSkillUI('vocab');
          if (typeof window.refreshVocabStudioHeaderV724 === 'function') window.refreshVocabStudioHeaderV724();
          break;
        case 'grammar':
          hydrateGlobals(loadSkillMod('grammar'));
          refreshSkillUI('grammar');
          break;
        case 'reading':
          hydrateGlobals(loadSkillMod('reading'));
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
        case 'listening':
          hydrateGlobals(loadSkillMod('listening'));
          await loadLegacyScriptOnce('./legacy/data-listening-authentic-v68.js');
          await loadLegacyScriptOnce('./legacy/data-listening-authentic-v69.js');
          refreshSkillUI('listening');
          break;
        case 'writing':
          await loadSkillChunk('vocab');
          hydrateGlobals(loadSkillMod('writing'));
          await loadLegacyScriptOnce('./legacy/writing-revision-v67.js');
          refreshSkillUI('writing');
          break;
        case 'speaking': {
          await loadSkillChunk('vocab');
          const spkMod = loadSkillMod('speaking');
          const vocabMod = loadSkillMod('vocab');
          hydrateGlobals(spkMod);
          hydrateGlobals({
            IPA_44_DATA_V58: vocabMod.IPA_44_DATA_V58,
            MINIMAL_PAIRS: vocabMod.MINIMAL_PAIRS,
            LINKING_RULES: vocabMod.LINKING_RULES
          });
          await loadLegacyScriptOnce('./legacy/data-band8-expansion-v68.js');
          await loadLegacyScriptOnce('./legacy/data-speaking-v70.js');
          await loadLegacyScriptOnce('./legacy/mocktest-v70-ui.js');
          refreshSkillUI('speaking');
          break;
        }
        case 'mocktest':
          await Promise.all([
            loadSkillChunk('reading'),
            loadSkillChunk('listening'),
            loadSkillChunk('writing'),
            loadSkillChunk('speaking')
          ]);
          refreshSkillUI('mocktest');
          break;
        case 'preielts':
        case 'dashboard':
          await loadLegacyScriptOnce('./legacy/data-pre-ielts-v66.js');
          await loadLegacyScriptOnce('./legacy/pre-ielts-v66-ui.js');
          await loadLegacyScriptOnce('./legacy/data-pre-ielts-v70.js');
          await loadLegacyScriptOnce('./legacy/pre-ielts-v70-ui.js');
          await loadLegacyScriptOnce('./legacy/data-band8-expansion-v68.js');
          await loadLegacyScriptOnce('./legacy/band8-analytics-v68-ui.js');
          break;
        case 'errorlog':
          await loadLegacyScriptOnce('./legacy/data-band8-expansion-v68.js');
          await loadLegacyScriptOnce('./legacy/band8-analytics-v68-ui.js');
          break;
      }
      loadedSkills.add(skill);
    })().finally(() => { inflight.delete(skill); });
    inflight.set(skill, task);
    return task;
  }

  // ==================== 3. PATCHED activeOutputLoop (v76.0 Topic-Aware & Overuse-Safe) ====================
  const OVERUSE_BLOCKLIST_V753 = new Set([
    'play a vital role', 'double-edged sword', 'nowadays', 'raise public awareness'
  ]);
  const FALLBACK_WRITING_TASK1 = [
    { id: 'wt1-fb1', word: 'accounted for', vi: 'chiếm tỷ trọng (số liệu Task 1)' },
    { id: 'wt1-fb2', word: 'overtook', vi: 'vượt qua (xu hướng Task 1)' },
    { id: 'wt1-fb3', word: 'in stark contrast', vi: 'trái ngược hoàn toàn (so sánh Task 1)' },
    { id: 'wt1-fb4', word: 'remained relatively stable', vi: 'duy trì tương đối ổn định' },
    { id: 'wt1-fb5', word: 'witnessed a sharp rise', vi: 'chứng kiến mức tăng mạnh' },
    { id: 'wt1-fb6', word: 'was converted into', vi: 'được chuyển đổi thành (Map/Process)' }
  ];
  const WRITING_TOPIC_POOLS_V76 = {
    education: [
      { id: 'wt2-edu1', word: 'foster critical thinking', vi: 'nuôi dưỡng tư duy phản biện' },
      { id: 'wt2-edu2', word: 'well-rounded', vi: 'toàn diện (kiến thức & kỹ năng)' },
      { id: 'wt2-edu3', word: 'employability', vi: 'khả năng được tuyển dụng' },
      { id: 'wt2-edu4', word: 'lifelong learning', vi: 'học tập suốt đời' }
    ],
    tech: [
      { id: 'wt2-tec1', word: 'face-to-face interaction', vi: 'tương tác trực tiếp ngoài đời' },
      { id: 'wt2-tec2', word: 'fragmented attention', vi: 'sự tập trung bị phân mảnh' },
      { id: 'wt2-tec3', word: 'algorithmic', vi: 'thuộc về thuật toán' },
      { id: 'wt2-tec4', word: 'bridge geographical barriers', vi: 'xóa nhòa rào cản địa lý' }
    ],
    environment: [
      { id: 'wt2-env1', word: 'carbon footprint', vi: 'dấu chân carbon' },
      { id: 'wt2-env2', word: 'ecological', vi: 'thuộc hệ sinh thái' },
      { id: 'wt2-env3', word: 'renewable transition', vi: 'chuyển dịch năng lượng tái tạo' },
      { id: 'wt2-env4', word: 'long-term sustainability', vi: 'tính bền vững dài hạn' }
    ],
    urban: [
      { id: 'wt2-urb1', word: 'public transit', vi: 'giao thông công cộng' },
      { id: 'wt2-urb2', word: 'congestion pricing', vi: 'thu phí chống ùn tắc' },
      { id: 'wt2-urb3', word: 'commuters', vi: 'người đi làm hằng ngày' },
      { id: 'wt2-urb4', word: 'infrastructure', vi: 'cơ sở hạ tầng' }
    ],
    health: [
      { id: 'wt2-hea1', word: 'preventive healthcare', vi: 'y tế dự phòng' },
      { id: 'wt2-hea2', word: 'sedentary lifestyle', vi: 'lối sống ít vận động' },
      { id: 'wt2-hea3', word: 'fiscal incentive', vi: 'đòn bẩy thuế / tài chính' },
      { id: 'wt2-hea4', word: 'public well-being', vi: 'sức khỏe cộng đồng' }
    ],
    universal: [
      { id: 'wt2-uni1', word: 'admittedly', vi: 'thừa nhận rằng (nhượng bộ Band 8.0)' },
      { id: 'wt2-uni2', word: 'conversely', vi: 'ngược lại (chuyển mạch sắc bén)' },
      { id: 'wt2-uni3', word: 'long-term consequences', vi: 'hệ quả dài hạn' },
      { id: 'wt2-uni4', word: 'far outweigh', vi: 'vượt trội hoàn toàn so với' },
      { id: 'wt2-uni5', word: 'structural root causes', vi: 'nguyên nhân gốc rễ mang tính cấu trúc' }
    ]
  };
  const FALLBACK_WRITING_TASK2 = WRITING_TOPIC_POOLS_V76.universal;
  function getTopicMatchedWritingTask2Pool() {
    try {
      const promptTxt = String(document.getElementById('writingPromptText')?.textContent || document.getElementById('writingPromptSelect')?.selectedOptions?.[0]?.textContent || '').toLowerCase();
      if (/\b(universit|school|tuition|student|academic|art|music|philosophy|curriculum|educat|tutor)\b/.test(promptTxt)) {
        return [...WRITING_TOPIC_POOLS_V76.education, ...WRITING_TOPIC_POOLS_V76.universal];
      }
      if (/\b(smartphone|online shopping|social|artificial intelligence|ai |digital|remote work|work from home)\b/.test(promptTxt)) {
        return [...WRITING_TOPIC_POOLS_V76.tech, ...WRITING_TOPIC_POOLS_V76.universal];
      }
      if (/\b(environment|climate|carbon|emission|pollution|plastic|renewable)\b/.test(promptTxt)) {
        return [...WRITING_TOPIC_POOLS_V76.environment, ...WRITING_TOPIC_POOLS_V76.universal];
      }
      if (/\b(traffic|congestion|city|cities|urban|transport|road)\b/.test(promptTxt)) {
        return [...WRITING_TOPIC_POOLS_V76.urban, ...WRITING_TOPIC_POOLS_V76.universal];
      }
      if (/\b(health|sugar|food|diet|obesity|hospital|medical)\b/.test(promptTxt)) {
        return [...WRITING_TOPIC_POOLS_V76.health, ...WRITING_TOPIC_POOLS_V76.universal];
      }
    } catch (e) {}
    return WRITING_TOPIC_POOLS_V76.universal;
  }
  const FALLBACK_SPEAKING_NATURAL = [
    { id: 'spk-fb1', word: 'pick up', vi: 'học được tự nhiên một kỹ năng/thói quen' },
    { id: 'spk-fb2', word: 'get the hang of', vi: 'nắm được cách làm / quen tay' },
    { id: 'spk-fb3', word: 'strike a balance', vi: 'giữ sự cân bằng' },
    { id: 'spk-fb4', word: 'unwind', vi: 'thư giãn, xả hơi' },
    { id: 'spk-fb5', word: 'pay off in the long run', vi: 'đem lại kết quả xứng đáng về lâu dài' }
  ];
  const DEFAULT_FALLBACK_VOCAB = [...FALLBACK_WRITING_TASK1, ...FALLBACK_WRITING_TASK2, ...FALLBACK_SPEAKING_NATURAL];
  function isWritingTask1Active() {
    try {
      const sel = document.getElementById('writingPromptSelect');
      if (sel && /^wt1-/i.test(String(sel.value || ''))) return true;
      const t1Btn = document.getElementById('writingTask1ModeBtn');
      if (t1Btn && (t1Btn.classList.contains('bg-white') || t1Btn.getAttribute('aria-pressed') === 'true')) return true;
    } catch (e) {}
    return false;
  }
  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function normalize(s) {
    return String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
  }
  function containsTargetPhrase(text, target) {
    const hay = normalize(text), needle = normalize(target);
    if (!hay || !needle) return false;
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (needle.includes(' ')) {
      return new RegExp(`(?:^|[^a-z0-9])${esc(needle)}(?:$|[^a-z0-9])`, 'i').test(hay);
    }
    const alts = [esc(needle) + '(?:s|es|ed|ing|d|er|est|ly)?'];
    if (needle.length >= 5) {
      const stem = needle.replace(/(e|y)$/, '');
      if (stem.length >= 4) {
        alts.push(esc(stem) + '(?:s|es|ed|ing|d|er|est|ly|ies|ied|al|tion|sion|ment|ness|ful|less|ous|ive|able|ible)?');
      }
    } else if (needle.length === 4 && /e$/.test(needle)) {
      alts.push(esc(needle.slice(0, -1)) + '(?:ing|ed|es|er|est)');
    } else if (needle.length === 4 && /y$/.test(needle)) {
      alts.push(esc(needle.slice(0, -1)) + '(?:ies|ied|ier|iest)');
    }
    return new RegExp(`\\b(?:${alts.join('|')})\\b`, 'i').test(hay);
  }
  function pickRotated(arr, count, offset) {
    if (!arr.length || count <= 0) return [];
    const start = ((offset % arr.length) + arr.length) % arr.length;
    const out = [];
    for (let i = 0; i < Math.min(count, arr.length); i++) out.push(arr[(start + i) % arr.length]);
    return out;
  }
  function generateActiveOutputMissions(state, mode, vocabLimit = 3, errorLimit = 2, rotationOffset = 0) {
    const items = [];
    const srs = state.vocabSrs || {};
    const catalog = window.VocabSrsV69?.getCatalog?.() || [];
    const catMap = new Map(catalog.map(c => [c.id, c]));
    const now = Date.now();
    const isTask1 = mode === 'writing' && isWritingTask1Active();
    const srsEntries = isTask1 ? [] : Object.entries(srs)
      .map(([id, rec]) => ({ id, rec, meta: catMap.get(id) }))
      .filter(x => {
        if (!x.meta || !x.meta.word) return false;
        const lw = String(x.meta.word).toLowerCase().trim();
        if (OVERUSE_BLOCKLIST_V753.has(lw)) return false;
        if (mode === 'speaking') {
          const reg = String(x.meta.register || '').toLowerCase();
          if (reg === 'fw' || (reg.includes('writing') && !reg.includes('both') && !reg.includes('spoken') && !reg.includes('speaking'))) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const aDue = a.rec.nextReviewAt <= now ? 0 : 1;
        const bDue = b.rec.nextReviewAt <= now ? 0 : 1;
        if (aDue !== bDue) return aDue - bDue;
        return (a.rec.ease || 2.5) - (b.rec.ease || 2.5);
      });
    for (const entry of pickRotated(srsEntries, vocabLimit, rotationOffset * vocabLimit)) {
      if (!entry.meta) continue;
      items.push({ id: `ao-v-${entry.id}`, kind: 'vocab', label: entry.meta.word, targetText: entry.meta.word, hint: `Từ SRS cần dùng chủ động: "${entry.meta.word}" (${entry.meta.vi})`, completed: false });
    }
    const fallbackPool = isTask1
      ? FALLBACK_WRITING_TASK1
      : (mode === 'speaking' ? FALLBACK_SPEAKING_NATURAL : getTopicMatchedWritingTask2Pool());
    const fbHintPrefix = isTask1
      ? 'Ngôn ngữ mô tả Task 1'
      : (mode === 'speaking' ? 'Diễn đạt tự nhiên Speaking' : 'Từ học thuật khớp chủ đề Task 2');
    if (items.length < vocabLimit) {
      for (const fb of pickRotated(fallbackPool, fallbackPool.length, rotationOffset)) {
        if (items.length >= vocabLimit) break;
        if (items.some(x => x.targetText === fb.word)) continue;
        items.push({ id: `ao-v-${fb.id}`, kind: 'vocab', label: fb.word, targetText: fb.word, hint: `${fbHintPrefix}: "${fb.word}" (${fb.vi})`, completed: false });
      }
    }
    const rawErrors = Array.isArray(state.errorLog) ? state.errorLog : [];
    const unresolved = rawErrors.filter(e => e && !e.resolved && e.correctAns && String(e.correctAns).trim().length >= 2 && !/^(reading|listening)$/i.test(String(e.skill || '')) && !/^(đoạn\s+[a-z]|true|false|not given|yes|no|[a-e](\s*&\s*[a-e])?)$/i.test(String(e.correctAns).trim()));
    for (const err of pickRotated(unresolved, errorLimit, rotationOffset * errorLimit)) {
      const fix = String(err.correctAns || '').trim();
      const wrong = String(err.userAns || '').trim();
      items.push({
        id: `ao-e-${err.id}`, kind: 'error', label: `Sửa lỗi → ${fix}`, targetText: fix,
        avoidText: wrong && wrong.toLowerCase() !== fix.toLowerCase() ? wrong : undefined,
        hint: wrong ? `Không lặp lỗi "${wrong}" — hãy dùng đúng "${fix}"` : `Áp dụng đúng cấu trúc đã sai: "${fix}"`,
        completed: false
      });
    }
    return { mode, generatedAt: now, items };
  }
  function evaluateOutputAgainstMissions(missionSet, learnerText) {
    const repeatedErrors = [];
    const updatedItems = missionSet.items.map(item => {
      const usedTarget = containsTargetPhrase(learnerText, item.targetText);
      const repeatedOld = item.avoidText ? containsTargetPhrase(learnerText, item.avoidText) : false;
      if (repeatedOld && item.avoidText) repeatedErrors.push(item.avoidText);
      return { ...item, completed: usedTarget && !repeatedOld };
    });
    return { updated: { ...missionSet, items: updatedItems }, completedCount: updatedItems.filter(i => i.completed).length, totalCount: updatedItems.length, repeatedErrors };
  }
  function commitCompletedMissions(state, missionSet) {
    let promotedVocab = 0, resolvedErrors = 0;
    const completedIds = [];
    for (const item of missionSet.items) {
      if (!item.completed) continue;
      completedIds.push(item.id);
      if (item.kind === 'vocab') {
        const vocabId = item.id.replace(/^ao-v-/, '');
        if (!state.vocabMastery || typeof state.vocabMastery !== 'object') state.vocabMastery = {};
        state.vocabMastery[vocabId] = 'mastered';
        if (typeof window.updateVocabSrsRecord === 'function') window.updateVocabSrsRecord(vocabId, 'mastered');
        else {
          if (!state.vocabSrs) state.vocabSrs = {};
          const prev = state.vocabSrs[vocabId] || { interval: 0, ease: 2.5, reps: 0, nextReviewAt: Date.now() };
          const nextInterval = prev.reps === 0 ? 3 : Math.max(7, Math.round((prev.interval || 3) * (prev.ease || 2.5)));
          state.vocabSrs[vocabId] = { interval: nextInterval, ease: Number(Math.min(2.8, (prev.ease || 2.5) + 0.1).toFixed(2)), reps: (prev.reps || 0) + 1, lastRatedAt: Date.now(), nextReviewAt: Date.now() + nextInterval * 86400000 };
        }
        promotedVocab++;
      } else if (item.kind === 'error' && Array.isArray(state.errorLog)) {
        const errId = item.id.replace(/^ao-e-/, '');
        const targetErr = state.errorLog.find(e => e.id === errId);
        if (targetErr && !targetErr.resolved) { targetErr.resolved = true; targetErr.resolvedAt = Date.now(); resolvedErrors++; }
      }
    }
    const xpEarned = completedIds.length * 10;
    if (completedIds.length > 0) {
      if (!Array.isArray(state.activeOutputHistory)) state.activeOutputHistory = [];
      state.activeOutputHistory.unshift({ mode: missionSet.mode, completedIds, completedAt: Date.now() });
      state.xp = (Number(state.xp) || 0) + xpEarned;
      if (typeof window.addDailyXp === 'function') window.addDailyXp(xpEarned);
      if (typeof window.saveState === 'function') window.saveState();
      if (typeof window.updateHeaderAndKPIs === 'function') window.updateHeaderAndKPIs();
    }
    return { promotedVocab, resolvedErrors, xpEarned };
  }
  const panelRefreshers = new Map();
  function mountActiveOutputPanels() {
    if (typeof document === 'undefined') return;
    const state = window.appState || (window.appState = {});
    const configs = [
      { mode: 'writing', tabId: 'tab-writing', inputSelector: '#writingTextarea', boxId: 'activeOutputMissionWriting' },
      { mode: 'speaking', tabId: 'tab-speaking', inputSelector: '#speakingLiveTranscript', boxId: 'activeOutputMissionSpeaking' }
    ];
    configs.forEach(cfg => {
      const tab = document.getElementById(cfg.tabId);
      if (!tab) return;
      if (document.getElementById(cfg.boxId)) {
        if (window.VocabSrsV69?.getCatalog?.()?.length) panelRefreshers.get(cfg.boxId)?.();
        return;
      }
      let missionOffset = 0;
      let currentSet = generateActiveOutputMissions(state, cfg.mode, 3, 2, missionOffset);
      let isDetailsOpen = cfg.mode !== 'writing' && !((window.innerWidth || 1280) <= 768 || (document.body && document.body.getAttribute('data-layout') === 'iphone'));
      const box = document.createElement('details');
      box.id = cfg.boxId;
      box.className = 'dash-collapsible bg-teal-50/80 border border-teal-200 rounded-xl px-3.5 py-2';
      if (isDetailsOpen) box.open = true;
      box.addEventListener('toggle', () => { isDetailsOpen = box.open; });
      const renderBox = (repeatedErrors = []) => {
        const done = currentSet.items.filter(i => i.completed).length;
        const total = currentSet.items.length;
        const previewWords = currentSet.items.slice(0, 3).map(i => escHtml(i.label)).join(' · ');
        box.innerHTML = `
          <summary class="flex flex-wrap items-center justify-between gap-2 list-none cursor-pointer">
            <div class="flex flex-wrap items-center gap-2 min-w-0">
              <span class="text-xs sm:text-sm font-extrabold text-teal-900">🎯 Active Output (${cfg.mode === 'writing' ? (isWritingTask1Active() ? 'Task 1' : 'Task 2') : 'Speaking'})</span>
              <span class="hidden sm:inline text-[11px] font-semibold text-teal-800/80 truncate max-w-[360px]">${previewWords}</span>
              <span class="text-[11px] font-bold text-teal-700">▾</span>
            </div>
            <div class="flex items-center gap-1.5" onclick="event.stopPropagation()">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${done === total && total > 0 ? 'bg-emerald-600 text-white' : 'bg-white text-teal-900 border border-teal-300'}">${done}/${total} xong</span>
              <button type="button" data-ao-refresh="${cfg.mode}" class="px-2 py-0.5 rounded-lg bg-white hover:bg-teal-100 border border-teal-200 text-[11px] font-bold text-teal-900">Đổi</button>
              <button type="button" data-ao-commit="${cfg.mode}" class="px-2.5 py-0.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-bold">Chốt SRS</button>
            </div>
          </summary>
          <div class="pt-2.5 mt-2 border-t border-teal-200/70 space-y-2">
            <div class="flex flex-wrap gap-2">
              ${currentSet.items.map(item => `
                <div class="px-2.5 py-1 rounded-xl text-xs font-semibold border ${item.completed ? 'bg-emerald-100 border-emerald-400 text-emerald-900' : 'bg-white border-slate-200 text-slate-800'}" title="${escHtml(item.hint)}">
                  ${item.completed ? '✓' : '○'} <span class="font-bold">${escHtml(item.label)}</span>
                  <span class="block text-[11px] opacity-80">${escHtml(item.hint)}</span>
                </div>
              `).join('')}
            </div>
            ${repeatedErrors.length ? `<div class="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5">Cảnh báo lặp lỗi cũ: ${escHtml(repeatedErrors.join(', '))}</div>` : ''}
          </div>
        `;
        box.open = isDetailsOpen;
        box.querySelector(`[data-ao-refresh="${cfg.mode}"]`)?.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          missionOffset += 1;
          currentSet = generateActiveOutputMissions(window.appState || state, cfg.mode, 3, 2, missionOffset);
          renderBox();
        });
        box.querySelector(`[data-ao-commit="${cfg.mode}"]`)?.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const doneCount = currentSet.items.filter(i => i.completed).length;
          if (doneCount === 0) {
            window.showToast?.('Bạn chưa hoàn thành mục nào — hãy dùng ít nhất 1 từ/cấu trúc mục tiêu trong bài trước khi chốt!', 'warn');
            return;
          }
          const res = commitCompletedMissions(window.appState || state, currentSet);
          window.showToast?.(`Active Output Loop: Thăng hạng ${res.promotedVocab} từ SRS, vá ${res.resolvedErrors} lỗi Sổ lỗi (+${res.xpEarned} XP)!`, 'success');
          missionOffset += 1;
          currentSet = generateActiveOutputMissions(window.appState || state, cfg.mode, 3, 2, missionOffset);
          renderBox();
        });
      };
      panelRefreshers.set(cfg.boxId, (force = false) => {
        const hasSrs = currentSet.items.some(i => i.kind === 'vocab' && !DEFAULT_FALLBACK_VOCAB.some(fb => `ao-v-${fb.id}` === i.id));
        if (force || !hasSrs) {
          missionOffset = force ? 0 : missionOffset;
          currentSet = generateActiveOutputMissions(window.appState || state, cfg.mode, 3, 2, missionOffset);
          renderBox();
        }
      });
      renderBox();
      tab.insertBefore(box, tab.firstElementChild);
      let evalTimer = null;
      const runEval = () => {
        if (evalTimer !== null) window.clearTimeout(evalTimer);
        evalTimer = window.setTimeout(() => {
          const el = document.querySelector(cfg.inputSelector);
          const txt = el ? ('value' in el ? el.value : el.textContent || '') : '';
          const res = evaluateOutputAgainstMissions(currentSet, txt);
          currentSet = res.updated;
          renderBox(res.repeatedErrors);
        }, 180);
      };
      if (cfg.mode === 'writing') {
        const refreshOnTaskSwitch = () => setTimeout(() => {
          currentSet = generateActiveOutputMissions(window.appState || state, cfg.mode, 3, 2, missionOffset);
          renderBox();
        }, 60);
        ['writingTask1ModeBtn', 'writingTask2ModeBtn'].forEach(bid => {
          const b = document.getElementById(bid);
          if (b && !b.dataset.aoTaskBound) { b.dataset.aoTaskBound = '1'; b.addEventListener('click', refreshOnTaskSwitch); }
        });
        const sel = document.getElementById('writingPromptSelect');
        if (sel && !sel.dataset.aoTaskBound) { sel.dataset.aoTaskBound = '1'; sel.addEventListener('change', refreshOnTaskSwitch); }
        const fbar = document.getElementById('writingTypeFilterBar');
        if (fbar && !fbar.dataset.aoTaskBound) { fbar.dataset.aoTaskBound = '1'; fbar.addEventListener('click', refreshOnTaskSwitch); }
      }
      const inputEl = tab.querySelector(cfg.inputSelector);
      if (inputEl) inputEl.addEventListener('input', runEval);
      else tab.addEventListener('input', runEval);
      if (cfg.mode === 'speaking') {
        const spkEl = document.getElementById('speakingLiveTranscript');
        if (spkEl && typeof MutationObserver !== 'undefined') {
          new MutationObserver(() => runEval()).observe(spkEl, { childList: true, characterData: true, subtree: true });
        }
      }
    });
  }

  // ==================== 4. BOOTSTRAP (Bug 8b fixed) ====================
  async function bootstrapV71() {
    const restored = await storageIdb.init();
    storageIdb.installLegacyStorageBridge();
    window.IeltsStorageIDB = storageIdb;
    window.IeltsLazyLoader = { loadSkillChunk, getLoadedSkills: () => Array.from(loadedSkills) };
    window.ActiveOutputLoopV71 = { generateActiveOutputMissions, evaluateOutputAgainstMissions, commitCompletedMissions, mountActiveOutputPanels, refreshPanels: () => { panelRefreshers.forEach(fn => fn(true)); } };

    await new Promise(resolve => requestAnimationFrame(() => resolve()));
    await loadLegacyScriptOnce('./legacy/app-runtime.js');

    const _validHashTabs = new Set(['dashboard', 'vocab', 'grammar', 'reading', 'listening', 'writing', 'speaking', 'mocktest', 'errorlog', 'handbook']);
    const _bootHashTab = (typeof location !== 'undefined' && location.hash) ? location.hash.replace(/^#/, '') : '';
    const _hasValidHashTab = _validHashTabs.has(_bootHashTab);
    if (restored && !window.appState) window.appState = restored;
    if (_hasValidHashTab && window.appState) window.appState.activeTab = _bootHashTab;

    const origSave = window.saveState;
    const origSaveDebounced = window.saveStateDebounced;
    let idbDebounceTimer = null;
    const flushIdbSave = (opts) => {
      if (idbDebounceTimer !== null) { window.clearTimeout(idbDebounceTimer); idbDebounceTimer = null; }
      try { if (window.appState) void storageIdb.saveFullState(window.appState, { skipSyncQueue: Boolean(opts && opts.silentSync) }).catch(() => {}); } catch {}
    };
    window.saveState = (opts) => {
      window.__V71_SAVING_FROM_WRAPPER__ = true;
      try { origSave?.(opts); } catch {} finally { window.__V71_SAVING_FROM_WRAPPER__ = false; }
      flushIdbSave(opts);
    };
    const flushPendingDebouncedSave = (ev) => {
      const isUnload = Boolean(ev && (ev.type === 'pagehide' || ev.type === 'beforeunload'));
      if (isUnload && window.__IELTS_SKIP_UNLOAD_SNAPSHOT__) return;
      if (isUnload && window.appState) {
        storageIdb.writeSyncUnloadSnapshot(window.appState);
      }
      if (idbDebounceTimer === null) return;
      window.clearTimeout(idbDebounceTimer);
      idbDebounceTimer = null;
      window.__V71_SAVING_FROM_WRAPPER__ = true;
      try { origSave?.(); } catch {} finally { window.__V71_SAVING_FROM_WRAPPER__ = false; }
      flushIdbSave();
    };
    window.saveStateDebounced = (delayMs = 450) => {
      const ms = typeof delayMs === 'number' && delayMs >= 0 ? delayMs : 450;
      if (idbDebounceTimer !== null) window.clearTimeout(idbDebounceTimer);
      idbDebounceTimer = window.setTimeout(flushPendingDebouncedSave, ms);
    };
    window.addEventListener('pagehide', flushPendingDebouncedSave);
    window.addEventListener('beforeunload', flushPendingDebouncedSave);

    // Tab lazy-loading and Active Output Panel mounting are handled cleanly inside app-runtime.js switchTab()

    await loadSkillChunk('dashboard');
    if (restored) {
      try { if (typeof window.updateHeaderAndKPIs === 'function') window.updateHeaderAndKPIs(); } catch {}
      try {
        const curTab = (window.appState && window.appState.activeTab) || 'dashboard';
        if (curTab !== 'dashboard') await loadSkillChunk(curTab);
        if (typeof window.forceRenderTab === 'function') window.forceRenderTab(curTab);
      } catch {}
    }
    mountActiveOutputPanels();
    window.__IELTS_RUNTIME_READY__ = true;
    try { window.dispatchEvent(new Event('ielts:runtime-ready')); } catch (e) {}
    const sp = document.getElementById('appBootSplash');
    if (sp) sp.classList.add('splash-done');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { void bootstrapV71(); });
  else void bootstrapV71();
})();
;

/* ==================== inline-core ==================== */
// ==================== V71.6 PHASE 2: CD-IELTS EXAM FULLSCREEN MODE ====================
    (function initPhase2UxV716() {
      function setupCdIeltsExamFullscreen() {
        const timerWrap = document.getElementById('mockTimerWrap');
        if (!timerWrap || document.getElementById('v716ExamFullscreenBtn')) return;

        const fsBtn = document.createElement('button');
        fsBtn.type = 'button';
        fsBtn.id = 'v716ExamFullscreenBtn';
        fsBtn.className = 'px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 text-xs font-bold whitespace-nowrap transition-colors';
        fsBtn.textContent = '🖥️ Toàn màn hình CD-IELTS';
        timerWrap.parentNode.insertBefore(fsBtn, timerWrap.nextSibling);

        const exitBtn = document.createElement('button');
        exitBtn.type = 'button';
        exitBtn.id = 'v716ExitExamFsBtn';
        exitBtn.className = 'fixed top-3 right-3 z-50 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/95 hover:bg-slate-800 text-white border border-slate-600 shadow-lg text-xs font-bold';
        exitBtn.textContent = '✕ Thoát toàn màn hình (Esc)';
        document.body.appendChild(exitBtn);

        const setExamFs = (on) => {
          document.body.classList.toggle('cd-exam-fullscreen', Boolean(on));
          fsBtn.textContent = on ? '✕ Thoát toàn màn hình' : '🖥️ Toàn màn hình CD-IELTS';
        };

        fsBtn.addEventListener('click', () => setExamFs(!document.body.classList.contains('cd-exam-fullscreen')));
        exitBtn.addEventListener('click', () => setExamFs(false));
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && document.body.classList.contains('cd-exam-fullscreen')) setExamFs(false);
        });

        // Auto-enter distraction-free mode when starting the Mock Test timer
        const timerToggle = document.getElementById('mockTimerToggleBtn');
        if (timerToggle) {
          timerToggle.addEventListener('click', () => {
            setTimeout(() => {
              if (/Tạm dừng/i.test(timerToggle.textContent || '')) {
                setExamFs(true);
              }
            }, 0);
          });
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(setupCdIeltsExamFullscreen, 120));
      } else {
        setTimeout(setupCdIeltsExamFullscreen, 120);
      }
    })();
;

/* ==================== inline-core ==================== */
// ==================== V72.2: MODULE CẨM NANG TỰ HỌC IELTS — SCIENTIFIC EDITORIAL DOCS UI ====================
    (function initHandbookModuleV72() {
      if (window.__HANDBOOK_V72_BOOTED__) return;
      window.__HANDBOOK_V72_BOOTED__ = true;

      const HB_CHAPTERS = [
        { id: 'roadmap',  num: '01', short: '3 Tầng & B1 Gate',  sub: 'Lộ trình 0 → 8.0+ & cổng qua màn' },
        { id: 'daily',    num: '02', short: 'Lịch 90 phút/ngày',  sub: 'Chu trình 4 bước & lịch 60 phút' },
        { id: 'skills',   num: '03', short: 'Chiến thuật 6 mảng', sub: 'Từ vựng, Ngữ pháp & 4 kỹ năng' },
        { id: 'mock',     num: '04', short: 'Mock Test & Heatmap',sub: 'Quy tắc 1 thi – 3 sửa & đơn thuốc P2' },
        { id: 'traps',    num: '05', short: '6 Bẫy kẹt Band 5.5', sub: 'Sai lầm phổ biến & cách sửa triệt để' },
        { id: 'features', num: '06', short: 'Cẩm nang Tính năng', sub: 'Ưu điểm từng công cụ theo Lộ trình' }
      ];

      let hbSubTab = 'roadmap'; // 'roadmap' | 'daily' | 'skills' | 'mock' | 'traps' | 'features' | 'all'
      let hbDailyMode = '90';   // '90' | '60'
      let hbSkillFilter = 'all';
      let hbFeatTierFilter = 'all';  // 'all' | 'foundation' | 'bridge' | 'full' | 'core'
      let hbFeatSkillFilter = 'all'; // 'all' | 'vocab' | 'grammar' | 'reading' | 'listening' | 'writing' | 'speaking' | 'mock'
      let hbFontSize = 'md';    // 'sm' | 'md' | 'lg'
      let hbTierScope = 'current'; // 'current' | 'all' (v87.0 Sprint 1)

      function esc(s) {
        return String(s == null ? '' : s)
          .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
      }

      function getSt() {
        return (typeof window.appState === 'object' && window.appState) ? window.appState : {};
      }

      function getDueSrsCountReal(st) {
        const srs = (st && st.vocabSrs && typeof st.vocabSrs === 'object') ? st.vocabSrs : {};
        const now = Date.now();
        return Object.values(srs).filter(r => r && Number(r.nextReviewAt) <= now).length;
      }

      function getB1GateLive() {
        try {
          if (typeof window.computeFoundationRailStepsV728 === 'function') {
            const steps = window.computeFoundationRailStepsV728();
            if (Array.isArray(steps) && steps.length) {
              const passed = steps.filter(s => s.passed).length;
              const pct = Math.round(steps.reduce((a, s) => a + (Number(s.pct) || 0), 0) / steps.length);
              const ph = steps.find(s => s.key === 'phonics');
              const gr = steps.find(s => s.key === 'readers');
              const c8 = steps.find(s => s.key === 'core800');
              return {
                passed: passed === steps.length,
                pct,
                summary: `Đường ray Nền tảng: ${passed}/${steps.length} chặng ≥80% • Phonics ${ph ? ph.progressText : '0/30'} • Core ${c8 ? c8.pct + '%' : '0%'} • Readers ${gr ? gr.progressText : '0/50'}`
              };
            }
          }
          if (window.PreIeltsBridgeV70 && typeof window.PreIeltsBridgeV70.computePreIeltsGateStatus === 'function') {
            const g = window.PreIeltsBridgeV70.computePreIeltsGateStatus();
            const pct = Math.round((
              Math.min(1, g.phonicsPassed / Math.max(1, g.phonicsTarget)) +
              Math.min(1, g.a2Passed / Math.max(1, g.a2Target)) +
              Math.min(1, g.para120Passed / Math.max(1, g.para120Target))
            ) / 3 * 100);
            return {
              passed: Boolean(g.isReadyForIelts),
              pct,
              summary: `Phonics ${g.phonicsPassed}/${g.phonicsTarget} • A2 ${g.a2Passed}/${g.a2Target} • Đoạn ≥120t: ${g.para120Passed}/${g.para120Target}`
            };
          }
        } catch (e) {}
        return { passed: false, pct: 0, summary: 'Chưa mở phòng Cầu nối A0→B1' };
      }

      function detectLearnerStage(st) {
        const activeTier = (typeof window.getLearningTierV75 === 'function')
          ? window.getLearningTierV75()
          : (document.body.classList.contains('foundation-mode-v728')
              ? 'foundation'
              : (document.body.classList.contains('bridge-mode-v75') ? 'bridge' : 'full'));
        const bands = st.currentBands || { L: 6.0, R: 6.5, W: 5.5, S: 6.0 };
        const avg = (Number(bands.L || 0) + Number(bands.R || 0) + Number(bands.W || 0) + Number(bands.S || 0)) / 4;
        const overall = Math.round(avg * 2) / 2;
        if (activeTier === 'foundation') return { id: 'foundation', label: 'Nền tảng (0 → 4.5)', overall };
        if (activeTier === 'bridge') return { id: 'bridge', label: 'Cầu nối (4.5 → 6.5)', overall };
        return { id: 'full', label: 'Toàn phần (6.5 → 8.5+)', overall };
      }

      async function runDeepLink(action) {
        try {
          const isFnd = document.body.classList.contains('foundation-mode-v728');
          const sTiers = (typeof window.getSkillTiersV87 === 'function') ? window.getSkillTiersV87() : { R: 'bridge', L: 'bridge', W: 'bridge', S: 'bridge' };
          const nonFndCnt = ['R', 'L', 'W', 'S'].filter(k => sTiers[k] !== 'foundation').length;
          if (typeof window.showHandbookReturnPillV91 === 'function') {
            window.showHandbookReturnPillV91({ source: 'handbook', action, subTab: hbSubTab, skillFilter: hbSkillFilter });
          }
          if (action === 'placement' || action === 'gates' || action === 'ipa' || action === 'builder' || action === 'dictation1' || action === 'dictation3') {
            if (typeof window.openPreIeltsHubV66 !== 'function' && window.IeltsLazyLoader?.loadSkillChunk) {
              await window.IeltsLazyLoader.loadSkillChunk('dashboard');
            }
            if (typeof window.openPreIeltsHubV66 === 'function') {
              if (action === 'dictation1') window.openPreIeltsHubV66('dictation', { level: 1 });
              else if (action === 'dictation3') window.openPreIeltsHubV66('dictation', { level: 3 });
              else window.openPreIeltsHubV66(action);
            } else if (typeof window.switchTab === 'function') {
              window.switchTab((action === 'dictation1' || action === 'dictation3') ? 'listening' : 'dashboard');
            }
          } else if (action === 'a0bridge') {
            if (!window.PreIeltsBridgeV70 && window.IeltsLazyLoader?.loadSkillChunk) {
              await window.IeltsLazyLoader.loadSkillChunk('dashboard');
            }
            if (window.PreIeltsBridgeV70?.open) window.PreIeltsBridgeV70.open();
            else if (typeof window.switchTab === 'function') window.switchTab('dashboard');
          } else if (action === 'diag24') {
            if (typeof window.openDiagnosticModal === 'function') window.openDiagnosticModal(24);
            else if (typeof window.switchTab === 'function') window.switchTab('dashboard');
          } else if (action === 'srs') {
            if (typeof window.switchTab === 'function') window.switchTab('vocab');
            if (window.IeltsLazyLoader?.loadSkillChunk) await window.IeltsLazyLoader.loadSkillChunk('vocab');
            if (window.VocabSrsV69?.openPanel) window.VocabSrsV69.openPanel();
          } else if (action === 'vocab_core') {
            if (typeof window.switchTab === 'function') window.switchTab('vocab');
            if (window.IeltsLazyLoader?.loadSkillChunk) await window.IeltsLazyLoader.loadSkillChunk('vocab');
            setTimeout(() => { document.getElementById('vocabModeCore800Btn')?.click(); }, 100);
          } else if (action === 'vocab_bridge' || action === 'vocab_wf') {
            if (isFnd && nonFndCnt === 0) {
              if (typeof window.switchTab === 'function') window.switchTab('vocab');
              if (typeof showToast === 'function') showToast('🌱 Đang ở Chế độ Nền tảng — ưu tiên học Core 800 trước khi mở kho Bridge/Word Family.', 'info');
              return;
            }
            if (typeof window.switchTab === 'function') window.switchTab('vocab');
            if (window.IeltsLazyLoader?.loadSkillChunk) await window.IeltsLazyLoader.loadSkillChunk('vocab');
            const btnId = action === 'vocab_bridge' ? 'vocabModeBridgeBtn' : 'vocabModeWordFamilyBtn';
            document.getElementById(btnId)?.click();
          } else if (action === 'pro_part3' || action === 'pro_logic' || action === 'pro_heatmap' || action === 'pro_shadow' || action === 'pro_srs_prod') {
            const proBlocked = isFnd && action !== 'pro_heatmap' && (
              (action === 'pro_part3' || action === 'pro_shadow') ? sTiers.S === 'foundation'
              : (action === 'pro_logic' ? sTiers.W === 'foundation' : nonFndCnt === 0)
            );
            if (proBlocked) {
              if (typeof window.openSpeakingA0StudioV74 === 'function' && (action === 'pro_part3' || action === 'pro_shadow')) window.openSpeakingA0StudioV74();
              else if (window.PreIeltsBridgeV70?.open) window.PreIeltsBridgeV70.open('paragraph');
              if (typeof showToast === 'function') showToast('🌱 Đang ở Chế độ Nền tảng — mở phòng luyện A0–A2 tương đương thay cho Band 8.0+ Pro.', 'info');
              return;
            }
            if (typeof window.openBand8ProV68 !== 'function' && window.IeltsLazyLoader?.loadSkillChunk) {
              await window.IeltsLazyLoader.loadSkillChunk('dashboard');
            }
            const sub = action.replace('pro_', '');
            if (typeof window.openBand8ProV68 === 'function') window.openBand8ProV68(sub);
          } else if (action === 'phonics' || action === 'readers' || action === 'paragraphs' || action === 'paragraph') {
            if (!window.PreIeltsBridgeV70 && window.IeltsLazyLoader?.loadSkillChunk) {
              await window.IeltsLazyLoader.loadSkillChunk('dashboard');
            }
            const bridgeTab = action === 'paragraphs' ? 'paragraph' : action;
            if (window.PreIeltsBridgeV70?.open) window.PreIeltsBridgeV70.open(bridgeTab);
            else if (typeof window.switchTab === 'function') window.switchTab('dashboard');
          } else if (action === 'speaking_a0') {
            if (typeof window.openSpeakingA0StudioV74 === 'function') window.openSpeakingA0StudioV74();
            else if (typeof window.switchTab === 'function') window.switchTab('dashboard');
          } else if (action === 'slow_dialogues') {
            if (typeof window.openSlowDialogueV79 === 'function') window.openSlowDialogueV79();
            else if (typeof window.switchTab === 'function') window.switchTab('listening');
          } else if (action === 'bridge_2a') {
            if (isFnd && sTiers.W === 'foundation') {
              if (window.PreIeltsBridgeV70?.open) window.PreIeltsBridgeV70.open('paragraph');
              if (typeof showToast === 'function') showToast('🌱 Đang ở Chế độ Nền tảng — hãy hoàn thành Paragraph Lab trước khi lên Bước đệm 2A→2B.', 'info');
              return;
            }
            if (typeof window.openBridge2aStepModalV80 === 'function') window.openBridge2aStepModalV80('writing');
            else if (typeof window.switchTab === 'function') window.switchTab('dashboard');
          } else if (action === 'adaptive_test') {
            if (typeof window.openAdaptivePlacementV80 === 'function') window.openAdaptivePlacementV80();
            else if (typeof window.switchTab === 'function') window.switchTab('dashboard');
          } else if (action === 'unified_review') {
            if (typeof window.startUnifiedReviewV79 === 'function') window.startUnifiedReviewV79();
            else if (typeof window.switchTab === 'function') window.switchTab('vocab');
          } else if (action === 'reading_drills') {
            if (isFnd && sTiers.R === 'foundation') {
              if (window.PreIeltsBridgeV70?.open) window.PreIeltsBridgeV70.open('readers');
              if (typeof showToast === 'function') showToast('🌱 Đang ở Chế độ Nền tảng — mở Graded Readers A1–A2 thay cho Reading Drills nâng cao.', 'info');
            } else if (typeof window.switchTab === 'function') {
              window.switchTab('reading');
              setTimeout(() => { document.querySelector('[data-rmode="drills"], #readingModeDrillsBtn')?.click(); }, 180);
            }
          } else if (action === 'listening_full') {
            if (isFnd && sTiers.L === 'foundation') {
              if (typeof window.openSlowDialogueV79 === 'function') window.openSlowDialogueV79();
              else if (typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('dictation', { level: 1 });
              if (typeof showToast === 'function') showToast('🌱 Đang ở Chế độ Nền tảng — ưu tiên Micro-Dictation / Hội thoại chậm thay cho Full Test 40 câu.', 'info');
              return;
            }
            if (typeof window.switchTab === 'function') {
              window.switchTab('listening');
              setTimeout(() => {
                if (typeof window.activateListenSubTabV75 === 'function') window.activateListenSubTabV75('fulltest');
                else document.getElementById('listenModeFullTestBtn')?.click();
              }, 180);
            }
          } else if (action === 'grammar_upgrade' || action === 'grammar_proof') {
            if (isFnd && nonFndCnt === 0) {
              if (typeof window.switchTab === 'function') window.switchTab('grammar');
              if (typeof showToast === 'function') showToast('🌱 Đang ở Chế độ Nền tảng — hoàn thành 12 bài Ngữ pháp Chặng 0 trước khi mở Upgrade Lab / Proofreading 8.0+.', 'info');
              return;
            }
            if (typeof window.switchTab === 'function') {
              window.switchTab('grammar');
              setTimeout(() => {
                const sel = action === 'grammar_upgrade'
                  ? '#gramModeUpgradeBtn, [data-gmode="upgrade"]'
                  : '#gramModeProofBtn, [data-gmode="proofreading"], [data-gmode="proof"]';
                document.querySelector(sel)?.click();
              }, 180);
            }
          } else if (action === 'writing_comp') {
            if (isFnd && sTiers.W === 'foundation') {
              if (window.PreIeltsBridgeV70?.open) window.PreIeltsBridgeV70.open('paragraph');
              if (typeof showToast === 'function') showToast('🌱 Đang ở Chế độ Nền tảng — mở Paragraph Lab A1–A2 thay cho phòng so sánh essay Band 8.0+.', 'info');
              return;
            }
            if (typeof window.switchTab === 'function') {
              window.switchTab('writing');
              setTimeout(() => { document.querySelector('#writingBandLabTabBtnV757, [data-wtab="compare"]')?.click(); }, 180);
            }
          } else if (action === 'cloud') {
            document.getElementById('openCloudSyncBtn')?.click();
          } else if (['dashboard','vocab','grammar','reading','listening','writing','speaking','mocktest','errorlog'].includes(action)) {
            if (isFnd && ['reading','writing','speaking','mocktest'].includes(action)) {
              if (action === 'reading' && window.PreIeltsBridgeV70?.open) window.PreIeltsBridgeV70.open('readers');
              else if (action === 'writing' && window.PreIeltsBridgeV70?.open) window.PreIeltsBridgeV70.open('paragraph');
              else if (action === 'speaking' && typeof window.openSpeakingA0StudioV74 === 'function') window.openSpeakingA0StudioV74();
              else if (action === 'mocktest' && typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('placement');
              if (typeof showToast === 'function') showToast('🌱 Bạn đang ở Chế độ Nền tảng — đã mở phòng luyện tương đương phù hợp trình độ hiện tại.', 'info');
            } else if (typeof window.switchTab === 'function') {
              window.switchTab(action);
            }
          }
        } catch (err) {
          console.warn('[v72.2] Handbook deep link error:', action, err);
        }
      }

      const FEATURES_CATALOG_V795 = [
        {
          id: 'f-phonics-ipa', tier: 'foundation', stages: ['foundation'], skill: 'listening',
          name: 'Phonics 30 bài & 44 âm IPA',
          subtitle: 'Giải mã quy luật ghép âm–chữ chuẩn quốc tế',
          benefit: 'Sửa tận gốc lỗi đọc đoán và nuốt âm cuối; giúp tai nhận diện từ mới ngay lần đầu nghe thay vì học vẹt mặt chữ.',
          when: '15–25 phút/ngày ở Tầng Nền tảng (0 → 4.5).',
          cta: 'Mở Phonics 30 bài →', action: 'phonics', cta2: 'Mở 44 âm IPA', action2: 'ipa'
        },
        {
          id: 'f-micro-dict', tier: 'foundation', stages: ['foundation'], skill: 'listening',
          name: '60 câu Micro-Dictation (Nghe–Chép ngắn)',
          subtitle: 'Nghe từng câu ngắn và chép chính xác từng từ',
          benefit: 'Ép tai bắt được các từ chức năng nhỏ (mạo từ a/the, giới từ, đuôi -s/-ed) — trị dứt điểm bệnh "nghe lùng bùng, bỏ sót chi tiết".',
          when: '3–5 câu/ngày ở Tầng Nền tảng trước khi luyện Section 1.',
          cta: 'Luyện Micro-Dictation →', action: 'dictation1'
        },
        {
          id: 'f-core800-srs', tier: 'foundation', stages: ['foundation'], skill: 'vocab',
          name: 'Core 800 Từ vựng gốc + SM-2 SRS & Vuốt thẻ',
          subtitle: 'Ôn lặp lại ngắt quãng đúng thời điểm sắp quên',
          benefit: 'Mỗi từ có câu ví dụ tự nhiên; thuật toán SM-2 tự tính ngày ôn tối ưu, tiết kiệm ~50% thời gian học thuộc so với chép sổ giấy.',
          when: '10–20 phút mỗi ngày (ưu tiên xả hết thẻ đến hạn).',
          cta: 'Ôn SRS ngay →', action: 'srs', cta2: 'Mở phòng Từ vựng', action2: 'vocab'
        },
        {
          id: 'f-graded-readers', tier: 'foundation', stages: ['foundation'], skill: 'reading',
          name: '50 bài Graded Readers A1–A2',
          subtitle: 'Bài đọc phân tầng vừa sức kèm câu hỏi hiểu ý',
          benefit: 'Tạo phản xạ đọc hiểu trực tiếp bằng tiếng Anh ở mức từ vựng i+1, bỏ thói quen dịch từng chữ sang tiếng Việt trước khi vào Reading IELTS.',
          when: '1–2 bài/ngày trong Tầng Nền tảng để vượt cổng B1 Gate.',
          cta: 'Mở 50 Graded Readers →', action: 'readers'
        },
        {
          id: 'f-gram-stage0', tier: 'foundation', stages: ['foundation'], skill: 'grammar',
          name: '12 chuyên đề Chặng 0 + 48 câu Dịch ngược + Sentence Builder',
          subtitle: 'Xây khung câu đúng trật tự tiếng Anh, chống viết Vietlish',
          benefit: 'Đi tuần tự từ ghép câu (Sentence Builder) → dịch ngược Việt sang Anh → viết đoạn 120 từ (Paragraph Lab), đảm bảo viết câu đúng ngữ pháp 100% trước khi làm bài luận.',
          when: '3 buổi/tuần ở Tầng Nền tảng (0 → 4.5).',
          cta: 'Mở Ngữ pháp gốc →', action: 'grammar', cta2: 'Mở Paragraph Lab', action2: 'paragraphs'
        },
        {
          id: 'f-spk-a0', tier: 'foundation', stages: ['foundation'], skill: 'speaking',
          name: '15 Bài Nói Sinh tồn A0–A2 (Thu âm & Chấm phát âm)',
          subtitle: 'Tập nói tình huống đời thực ngắn gọn',
          benefit: 'Xóa tâm lý sợ mở miệng bằng kịch bản gần gũi, nghe lại giọng ghi âm ngay lập tức để tự sửa lỗi phát âm và ngữ điệu cơ bản.',
          when: '1 bài/ngày ở nửa sau Tầng Nền tảng.',
          cta: 'Mở 15 Bài Nói A0–A2 →', action: 'speaking_a0'
        },
        {
          id: 'f-slow-dlg', tier: 'bridge', stages: ['foundation', 'bridge'], skill: 'listening',
          name: '10 Hội thoại chậm A2→B1 (2 giọng, 0.85x)',
          subtitle: 'Bước đệm chuyển tiếp trước Section 1–2 tốc độ thật',
          benefit: 'Rèn kỹ năng nghe 2 người đối đáp ở tốc độ chậm 0.85x, làm quen bẫy đổi ý (distractors) và giữ nhịp tập trung mà không bị "ngợp".',
          when: 'Giai đoạn Cầu nối Pha 2A (4.5 → 5.5).',
          cta: 'Mở 10 Hội thoại chậm →', action: 'slow_dialogues'
        },
        {
          id: 'f-vocab-bridge', tier: 'bridge', stages: ['bridge', 'full'], skill: 'vocab',
          name: '858 từ Bridge B1–B2/AWL + 281 Cụm IELTS + Word Family',
          subtitle: 'Kho từ vựng học thuật và cụm từ tự nhiên chuẩn IELTS',
          benefit: 'Nâng cấp từ vựng sinh hoạt sang đúng văn phong học thuật (register) và cụm từ ăn điểm Lexical Resource 6.5–8.0+.',
          when: 'Hằng ngày qua Hàng ôn tập thống nhất ở Cầu nối & Toàn phần.',
          cta: 'Mở Vocab Bridge →', action: 'vocab_bridge', cta2: 'Hàng ôn thống nhất', action2: 'unified_review'
        },
        {
          id: 'f-bridge-2a', tier: 'bridge', stages: ['bridge'], skill: 'writing',
          name: 'Bước đệm Cầu nối 2A→2B (Mini-Essay PEEL & Speaking 4 ý)',
          subtitle: 'Luyện viết 1 đoạn 120–150 từ & nói 60–90s có khung gợi ý',
          benefit: 'Xóa hoàn toàn cảnh "ngồi nhìn giấy trắng/bí ý" khi mới tập IELTS; rèn phản xạ triển khai 1 luận điểm sâu trước khi viết nguyên bài 250 từ.',
          when: 'Chuyển tiếp từ Pha 2A sang Pha 2B (5.0 → 6.0).',
          cta: 'Mở Bước đệm 2A→2B →', action: 'bridge_2a'
        },
        {
          id: 'f-reading-drills', tier: 'bridge', stages: ['bridge', 'full'], skill: 'reading',
          name: '76 bài Reading + Nhảy dẫn chứng + 4 Killer Drills 8.0+',
          subtitle: 'Đọc hiểu học thuật kèm highlight tự động vị trí đáp án',
          benefit: 'Bấm 1 chạm nhảy thẳng tới câu dẫn chứng phát sáng trong bài đọc sau khi chấm; 4 Killer Drills đánh thẳng vào các dạng dễ mất điểm nhất (T/F/NG, Matching, Paraphrase).',
          when: '3–4 bài/tuần; ưu tiên Drills khi độ chính xác 1 dạng câu < 75%.',
          cta: 'Mở Reading →', action: 'reading', cta2: 'Mở Killer Drills', action2: 'reading_drills'
        },
        {
          id: 'f-listening-full', tier: 'bridge', stages: ['bridge', 'full'], skill: 'listening',
          name: '23 Bài lẻ + 6 Full Tests (24 Full Sections) + Bản đồ SVG + Khóa 1 lượt',
          subtitle: 'Mô phỏng áp lực phòng thi thật (1.0x–1.25x, lưu dở phiên)',
          benefit: 'Chống thói quen tua đi tua lại bằng khóa nghe 1 lượt như thi thật; có bản đồ SVG trực quan ở Section 2 và tự giữ bài nếu lỡ tải lại trang.',
          when: '1–2 Full Tests/tuần ở giai đoạn Cầu nối 2B & Toàn phần.',
          cta: 'Mở Full Test 40 câu →', action: 'listening_full'
        },
        {
          id: 'f-gram-pro', tier: 'full', stages: ['bridge', 'full'], skill: 'grammar',
          name: '22 bài Sentence Upgrade Lab & 10 đoạn Proofreading',
          subtitle: 'Nâng cấp câu đơn 5.5 lên câu phức 7.5+ & tự soát lỗi tinh vi',
          benefit: 'Luyện biến đổi cấu trúc (đảo ngữ, mệnh đề phân từ, câu điều kiện hỗn hợp) và rèn mắt tự phát hiện lỗi mạo từ/chia động từ trước khi nộp bài Writing.',
          when: '2–3 buổi/tuần để phá trần Band 6.5 lên 7.5+.',
          cta: 'Mở Upgrade Lab →', action: 'grammar_upgrade', cta2: 'Mở Proofreading', action2: 'grammar_proof'
        },
        {
          id: 'f-writing-studio', tier: 'full', stages: ['bridge', 'full'], skill: 'writing',
          name: '25 đề Writing (13 Task 1 + 12 Task 2) • Draft 1→2 • 10 Logic Lab',
          subtitle: 'Đối chiếu trực tiếp bài mẫu 6.0 vs 8.0+ và chấm sát Band Descriptors',
          benefit: 'Nhìn rõ sự khác biệt về lập luận và từ vựng giữa 6.0 và 8.0+ trên cùng một đề; vẫn tự chấm sát tiêu chí giám khảo ngay cả khi không dùng AI API key.',
          when: '2 bài/tuần (1 Task 1 + 1 Task 2) theo vòng Draft 1 → Draft 2.',
          cta: 'Mở Writing Studio →', action: 'writing', cta2: 'Phòng So sánh 6→8+', action2: 'writing_comp'
        },
        {
          id: 'f-speaking-3part', tier: 'full', stages: ['bridge', 'full'], skill: 'speaking',
          name: '52 bộ Speaking 3-Part + Shadowing + Mic Dock & Timer 1’/2’',
          subtitle: 'Luyện nói đủ 3 phần có đồng hồ đếm ngược và thu âm 1 chạm',
          benefit: 'Tạo phản xạ nói liên tục 2 phút Part 2 theo đồng hồ thật; kết hợp Shadowing giúp cải thiện ngữ điệu, nối âm và độ trôi chảy (Fluency).',
          when: '15–20 phút/ngày ở Tầng Cầu nối 2B & Toàn phần.',
          cta: 'Mở Speaking 3-Part →', action: 'speaking', cta2: 'Mở Shadowing Pro', action2: 'pro_shadow'
        },
        {
          id: 'f-mock-error-core', tier: 'core', stages: ['foundation', 'bridge', 'full'], skill: 'mock',
          name: '12 Mock Tests CD-IELTS + Sổ lỗi SM-2 + Cross-Test Analytics',
          subtitle: '12 đề Reading riêng biệt; Listening dùng 6 bộ Full Test (Mock 7–12 xoay vòng Bộ 1–6); kèm TRF & vá điểm yếu',
          benefit: 'Tự gom mọi câu sai Reading/Listening vào Sổ lỗi để nhắc ôn định kỳ, vẽ biểu đồ tỷ lệ đúng theo từng dạng câu và tính ngược quỹ phút học theo ngày thi mục tiêu.',
          when: 'Ôn Sổ lỗi mỗi ngày; làm Test phân nhánh (8’) hoặc Mock Full 2 tuần/lần.',
          cta: 'Mở Thi thử & TRF →', action: 'mocktest', cta2: 'Mở Sổ lỗi SM-2', action2: 'errorlog'
        }
      ];

      const STAGES = [
        {
          id: 'foundation', code: '01',
          time: '~90h trên app (~220h tổng gồm tự học)',
          band: '0 → 4.5', cefr: 'A0 → B1',
          title: 'Tầng 1 — Nền tảng: 8 chặng xây gốc âm, từ vựng & câu đơn',
          chips: ['8 Chặng Nền tảng', '30 Phonics & 44 IPA', 'Core 800 từ SM-2', '12 bài Ngữ pháp Chặng 0', '60 Micro-Dictation', '50 Readers A1–A2', 'Paragraph Lab', '15 Bài Nói A0–A2'],
          gates: ['Hoàn tất đủ 8 chặng Đường ray Nền tảng (≥80%/chặng)', 'Viết đạt đoạn ≥120 từ chuẩn TEE & nói 15 tình huống A0–A2', 'Đạt Cổng B1 Gate trước khi mở Reading/Listening IELTS thật'],
          ctaLabel: 'Mở Test phân nhánh (8\') →', ctaAction: 'adaptive_test',
          cta2Label: 'Phòng Cầu nối A0→B1', cta2Action: 'a0bridge'
        },
        {
          id: 'bridge', code: '02',
          time: '~65h trên app (~180h tổng gồm tự học)',
          band: '4.5 → 6.5', cefr: 'B1 → B2',
          title: 'Tầng 2 — Cầu nối: Pha 2A → 2B làm chủ đề IELTS thực chiến',
          chips: ['10 Hội thoại chậm A2→B1', '858 Bridge B1–B2/AWL', 'Reading r0–r26 & Drills', 'Listening 23 bài lẻ + Full 1–6', 'Bước đệm 2A→2B (Mini-Essay)', 'Writing Draft 1 → Draft 2', 'Speaking 52 đề + 4-3-2'],
          gates: ['Cổng Pha 2A→2B: trung bình 3 lần Reading & Listening gần nhất ≥ 5.5', 'Cổng lên Toàn phần: R & L ≥ 6.0 (kèm 2 bài Writing + 2 bài Speaking thật)', 'Duy trì ≥300 phút/tuần Input tiếng Anh ngoài app'],
          ctaLabel: 'Mở Bước đệm 2A→2B →', ctaAction: 'bridge_2a',
          cta2Label: 'Mở Vocab Bridge', cta2Action: 'vocab_bridge'
        },
        {
          id: 'full', code: '03',
          time: '~45h trên app + Mock (~130h tổng gồm tự học)',
          band: '6.5 → 8.0+', cefr: 'C1 → C2',
          title: 'Tầng 3 — Toàn phần: 7 chặng tối ưu học thuật & Thi thử CD-IELTS',
          chips: ['7 Chặng đích 6.5→8.0+', '281 Cụm IELTS & Nominalization', '27 Cambridge Reading r24–r50', '6 Full Listening + 4 Killer Drills', '22 Upgrade Lab & 10 Proofreading', '10 Writing Logic Lab 8.0+', '12 Mock CD-IELTS & Heatmap P2'],
          gates: ['Reading & Listening ổn định ≥ 32–36/40 trên bộ r24–r50 & fl1–fl6', 'Writing Draft 2 & Speaking AI/GV đạt đều 7.0–8.0 ở cả 4 tiêu chí', 'Xử lý triệt để các dạng lỗi < 75% trên Cross-Test Analytics'],
          ctaLabel: 'Mở Band 8.0+ Pro Lab →', ctaAction: 'pro_part3',
          cta2Label: 'Thi thử CD-IELTS', cta2Action: 'mocktest'
        }
      ];

      const SKILLS_GUIDE = [
        {
          key: 'vocab', tag: 'Từ vựng & Phát âm', accent: 'border-t-indigo-600',
          badge: '1.939 từ (800 Core • 858 Bridge • 281 Cụm IELTS) • 44 IPA',
          chips: ['Core 800', 'Bridge B1–B2/AWL', '281 Cụm IELTS', 'SRS Điền ngữ cảnh 100%', 'Word Family & Register', '30 Phonics & 44 IPA'],
          steps: [
            'Học đúng thứ tự 3 kho (Core → Bridge → IELTS), nghe cả từ lẫn câu ví dụ trước khi thêm vào SM-2.',
            'Ôn bằng chế độ gõ Điền ngữ cảnh 100% và đưa ngay vào Active Output Loop thay vì chỉ lật thẻ.',
            'Chú ý nhãn cảnh báo "Dễ lạm dụng >7.0" ở mặt trước thẻ; ưu tiên Collocation tự nhiên và Danh từ hóa (Nominalization).'
          ],
          avoid: 'Học từ C1/C2 hiếm gặp hoặc lạm dụng cliché ("raise public awareness", "play a vital role") khi chưa dùng đúng giới từ của từ B1–B2.',
          links: [
            { label: 'SRS SM-2', action: 'srs', primary: true },
            { label: 'Bridge AWL', action: 'vocab_bridge' },
            { label: 'Word Family', action: 'vocab_wf' },
            { label: 'SM-2 Production', action: 'pro_srs_prod' },
            { label: '44 âm IPA', action: 'ipa' }
          ]
        },
        {
          key: 'grammar', tag: 'Ngữ pháp ứng dụng', accent: 'border-t-violet-600',
          badge: '39 chuyên đề • 360 bài tập',
          chips: ['12 bài Chặng 0 (48 câu dịch ngược)', '27 chuyên đề IELTS 5.0–8.5+', '10 Proofreading Lab', '22 Upgrade Lab', 'Sentence Builder'],
          steps: [
            'Đọc kỹ công thức và hộp Bẫy dùng sai trước khi làm bài; dùng nút Ôn lại câu sai đến khi đạt 100%.',
            'Mỗi chuyên đề học xong viết ngay 3 câu ứng dụng thật vào bài Writing Task 2.',
            'Từ Cầu nối 2B & Toàn phần (6.0+), chuyển trọng tâm sang Proofreading (tự bắt lỗi mạo từ, chia thì) và Upgrade Lab.'
          ],
          avoid: 'Nhồi câu phức dài dòng vào mọi câu gây sai ngữ pháp cơ bản — giám khảo chấm GRA cao cho tỷ lệ câu sạch lỗi, không phải độ dài câu.',
          links: [
            { label: 'Mở Ngữ pháp Lab', action: 'grammar', primary: true },
            { label: 'Sentence Builder', action: 'builder' }
          ]
        },
        {
          key: 'listening', tag: 'Listening', accent: 'border-t-sky-600',
          badge: '60 Dictation • 23 bài lẻ (gồm 10 chậm A2→B1) • 24 Full Sections (6 bộ)',
          chips: ['60 Micro-Dictation', '10 Hội thoại chậm A2→B1', '13 bài theo dạng', '24 Full Authentic (6 bộ fl1–fl6)', 'AI Multi-Speaker TTS'],
          steps: [
            'Mất gốc đi trọn 60 bài Micro-Dictation rồi luyện 10 hội thoại chậm A2→B1 để bắt nối âm, âm cuối -s/-ed và số/đánh vần.',
            'Lên IELTS thật: bấm Đọc đề 30s gạch từ khóa → nghe đúng 1 lần tốc độ 1.0x (Web Speech / Gemini Audio hoặc tự nạp MP3) → nộp bài.',
            'Mở transcript nghe lặp lại đúng câu có bẫy tự sửa (distractor) ở tốc độ 0.85x và lưu Sổ lỗi.'
          ],
          avoid: 'Bật transcript đọc theo ngay từ lần nghe đầu tiên (biến bài Nghe thành bài Đọc); chủ quan chính tả số ít/số nhiều và đơn vị đo.',
          links: [
            { label: 'Full Listening', action: 'listening', primary: true },
            { label: 'Micro-Dictation', action: 'dictation3' },
            { label: 'Shadowing', action: 'pro_shadow' }
          ]
        },
        {
          key: 'reading', tag: 'Reading', accent: 'border-t-emerald-600',
          badge: '76 bài IELTS (757 câu) + 50 Readers A1–A2',
          chips: ['50 Readers A1–A2', 'r0–r23 Nền & Kỹ năng', '27 bài Academic/Mock (r24–r50)', 'Skim 90s', 'Margin Notes', '4 Killer Drills'],
          steps: [
            'Bật Skim 90s đọc câu đầu/cuối mỗi đoạn và ghi 3–5 từ khóa vào Margin Notes để dựng bản đồ bài đọc.',
            'Làm bài kèm Word-Limit Guard, phân biệt rạch ròi False (trái ngược bài) và Not Given (không đủ cơ sở).',
            'Sau khi chấm, đối chiếu bảng Paraphrase với Evidence Highlight (nhảy đúng đoạn dẫn chứng) rồi bấm Retry Wrong Only.'
          ],
          avoid: 'Dịch từng chữ từ đầu đến cuối gây thiếu giờ; chọn đáp án theo kiến thức nền thay vì bằng chứng trực tiếp trong đoạn văn.',
          links: [
            { label: 'Reading 4-Room', action: 'reading', primary: true },
            { label: '50 Readers A1–A2', action: 'a0bridge' }
          ]
        },
        {
          key: 'writing', tag: 'Writing', accent: 'border-t-amber-500',
          badge: '25 đề (13 Task 1 + 12 Task 2) • Draft 1→2 • 10 Logic Lab',
          chips: ['13 đề Task 1 (Biểu đồ)', '12 đề Task 2', 'Draft 1 → Draft 2', '10 Logic Lab 8.0+', 'Active Output Loop', 'Paragraph Lab'],
          steps: [
            'Lập dàn ý 5 phút → viết Draft 1 → bấm Khóa Draft 1 để nhận danh sách lỗi kìm Band (ẩn gợi ý trước).',
            'Tự sửa thực chất ≥10% lên Draft 2 rồi đối chiếu Diff & mức tăng Band ở 4 tiêu chí.',
            'Task 1 luôn viết đoạn Overview nêu 2 xu hướng lớn nhất; nếu chưa có AI API key hãy dùng Phiếu tự chấm hoặc gửi giáo viên.'
          ],
          avoid: 'Học thuộc văn mẫu tràn lan dễ lạc đề (TR); dịch từng chữ từ tiếng Việt (I very like, have many, more cheaper); viết Draft 1 xong rồi bỏ.',
          links: [
            { label: 'Writing Studio', action: 'writing', primary: true },
            { label: 'Logic Lab 8.0+', action: 'pro_logic' },
            { label: 'Paragraph Lab', action: 'a0bridge' }
          ]
        },
        {
          key: 'speaking', tag: 'Speaking', accent: 'border-t-rose-500',
          badge: '52 chủ đề 3-Part • 15 Bài Nói A0–A2 • 10 Shadowing',
          chips: ['52 chủ đề 3 Part', 'Ghi âm + WPM/Từ đệm', 'Kỹ thuật 4-3-2', 'Part 3 AI Đa lượt', 'Shadowing 7.5–8.5'],
          steps: [
            'Tầng Nền tảng sửa âm chuẩn qua 30 Phonics/44 IPA và 15 bài nói sinh tồn A0–A2.',
            'Tầng Cầu nối luyện 4-3-2 (nói cùng 1 ý trong 4 → 3 → 2 phút) để xóa ngập ngừng và tăng độ trôi chảy.',
            'Tầng Toàn phần chạy Part 3 AI Đa lượt (3 vòng hỏi vặn liên hoàn) + 10 phút Shadowing mỗi ngày.'
          ],
          avoid: 'Học thuộc bài mẫu dài làm giọng đọc đều đều (robotic); chạy theo tốc độ WPM mà nuốt sạch âm cuối (/s/, /t/, /d/, /ed/).',
          links: [
            { label: 'Speaking Studio', action: 'speaking', primary: true },
            { label: 'Part 3 Đa lượt', action: 'pro_part3' },
            { label: 'Shadowing', action: 'pro_shadow' }
          ]
        },
        {
          key: 'preielts', tag: 'Tiền IELTS & Mất gốc (A0 → B1)', accent: 'border-t-emerald-600',
          badge: '30 Phonics • 44 IPA • 60 Micro-Dictation • Core 400',
          chips: ['4 Cụm Xoắn ốc', 'Trị âm cuối người Việt', 'Dictation 4 bước', 'B1 Gate'],
          avoid: 'Nhảy thẳng sang giải đề Cambridge khi chưa chốt Core 400 và khung câu S–V–O, hoặc mở transcript đọc theo audio ngay lượt nghe đầu.',
          links: [
            { label: 'Mở Đường ray Nền tảng', action: 'dashboard', primary: true },
            { label: 'Core 800', action: 'vocab_core' },
            { label: 'Ngữ pháp Chặng 0', action: 'grammar' }
          ]
        },
        {
          key: 'exam', tag: 'Chiến thuật Phòng thi CD-IELTS 180 phút', accent: 'border-t-slate-700',
          badge: '12 Mock Full • Pacing 17/20/23 • Cấp cứu phòng thi',
          chips: ['Listening 30\'+2\'', 'Reading 17\'/20\'/23\'', 'Writing 20\'/40\'', 'Highlight kỷ luật'],
          avoid: 'Để Task 1 lấn sang giờ Task 2, bôi vàng cả đoạn Reading hoặc hoảng loạn dây chuyền khi lỡ 1 câu Listening.',
          links: [
            { label: 'Phòng Thi thử 12 Mock', action: 'mocktest', primary: true },
            { label: 'Reading Studio', action: 'reading' },
            { label: 'Writing Lab', action: 'writing' }
          ]
        }
      ];

      function renderRoadmapSvg() {
        return `
          <div class="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-2.5">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h4 class="text-sm font-extrabold text-slate-900">Biểu đồ Quỹ giờ chuẩn hóa (~200h thực hành trên app • ~530h tổng kèm tự nghe/đọc)</h4>
              <span class="text-[11px] font-mono font-semibold text-slate-500">Đồng bộ 100% với Tab Lộ trình</span>
            </div>
            <div class="v84-hb-mobile-cards">
              <div class="rounded-xl border border-amber-200/80 bg-orange-50/40 p-3 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-extrabold text-slate-900">1. Nền tảng (0 → 4.5)</span>
                  <span class="px-2 py-0.5 rounded bg-[#B85032] text-white text-[11px] font-mono font-bold">90h app</span>
                </div>
                <div class="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-[#B85032] rounded-full" style="width:45%"></div></div>
                <p class="text-[11px] text-slate-600">8 chặng A0→B1 • <strong>~220h tổng</strong> (Phonics, Core 800, A1–A2)</p>
              </div>
              <div class="flex items-center justify-center">
                <span class="px-3 py-1 rounded-full border border-amber-400 bg-amber-50 text-amber-900 text-[11px] font-extrabold">🔒 Cổng B1 Gate (sau 90h app)</span>
              </div>
              <div class="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-extrabold text-slate-900">2. Cầu nối (4.5 → 6.5)</span>
                  <span class="px-2 py-0.5 rounded bg-[#B87D2E] text-white text-[11px] font-mono font-bold">65h app</span>
                </div>
                <div class="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-[#B87D2E] rounded-full" style="width:77.5%; margin-left:0"></div></div>
                <p class="text-[11px] text-slate-600">Pha 2A→2B (B1→B2) • <strong>~180h tổng</strong> (Bridge, Cổng 5.5/6.0)</p>
              </div>
              <div class="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-extrabold text-slate-900">3. Toàn phần (6.5 → 8.0+)</span>
                  <span class="px-2 py-0.5 rounded bg-emerald-600 text-white text-[11px] font-mono font-bold">45h app</span>
                </div>
                <div class="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-emerald-600 rounded-full" style="width:100%"></div></div>
                <p class="text-[11px] text-slate-600">7 chặng đích C1→C2 • <strong>~130h tổng</strong> (+12 Full Mock)</p>
              </div>
            </div>
            <div class="w-full overflow-x-auto v84-hb-desktop-svg">
              <svg viewBox="0 0 880 286" class="w-full min-w-[540px] h-auto" role="img" aria-label="Biểu đồ 3 tầng lộ trình từ 0 lên 8.0+">
                <rect x="370" y="6" width="166" height="22" rx="11" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
                <text x="453" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">🔒 Cổng B1 Gate (90h app)</text>
                <line x1="418" y1="28" x2="418" y2="244" class="hb-svg-gate" stroke-width="1.5" stroke-dasharray="4,3"/>

                <line x1="202" y1="36" x2="202" y2="242" class="hb-svg-grid" stroke-width="1"/>
                <line x1="322" y1="36" x2="322" y2="242" class="hb-svg-grid" stroke-width="1" stroke-dasharray="3,4"/>
                <line x1="442" y1="36" x2="442" y2="242" class="hb-svg-grid" stroke-width="1" stroke-dasharray="3,4"/>
                <line x1="562" y1="36" x2="562" y2="242" class="hb-svg-grid" stroke-width="1" stroke-dasharray="3,4"/>
                <line x1="682" y1="36" x2="682" y2="242" class="hb-svg-grid" stroke-width="1" stroke-dasharray="3,4"/>

                <text x="202" y="264" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">0h app</text>
                <text x="322" y="264" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">50h</text>
                <text x="442" y="264" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">100h</text>
                <text x="562" y="264" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">150h</text>
                <text x="682" y="264" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">200h app</text>

                <text x="188" y="68" text-anchor="end" font-size="13" font-weight="700" class="hb-svg-text-main">1. Nền tảng (0 → 4.5)</text>
                <text x="188" y="85" text-anchor="end" font-size="11.5" class="hb-svg-text-mute">8 chặng • A0→B1</text>
                <rect x="202" y="50" width="216" height="34" rx="7" fill="#B85032"/>
                <text x="310" y="72" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="800" fill="#ffffff">90h app</text>
                <text x="428" y="72" text-anchor="start" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" class="hb-svg-indigo-txt">~220h tổng (Phonics, Core 800, A1–A2)</text>

                <text x="188" y="136" text-anchor="end" font-size="13" font-weight="700" class="hb-svg-text-main">2. Cầu nối (4.5 → 6.5)</text>
                <text x="188" y="153" text-anchor="end" font-size="11.5" class="hb-svg-text-mute">Pha 2A→2B • B1→B2</text>
                <rect x="418" y="118" width="156" height="34" rx="7" fill="#B87D2E"/>
                <text x="496" y="140" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="800" fill="#ffffff">65h app</text>
                <text x="584" y="140" text-anchor="start" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" class="hb-svg-indigo-txt">~180h tổng (Bridge, A2→B1, Cổng 5.5/6.0)</text>

                <text x="188" y="204" text-anchor="end" font-size="13" font-weight="700" class="hb-svg-text-main">3. Toàn phần (6.5 → 8.0+)</text>
                <text x="188" y="221" text-anchor="end" font-size="11.5" class="hb-svg-text-mute">7 chặng đích • C1→C2</text>
                <rect x="574" y="186" width="108" height="34" rx="7" fill="#2D6A4F"/>
                <text x="628" y="208" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="800" fill="#ffffff">45h app</text>
                <text x="692" y="208" text-anchor="start" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" class="hb-svg-emerald-txt">~130h tổng (+12 Mock)</text>
              </svg>
            </div>
          </div>`;
      }

      function renderAllocationSvg() {
        const mobAlloc = [
          { name: 'Tầng 1A (0→3.0)', parts: [['35%','bg-indigo-500',35], ['35%','bg-indigo-700',35], ['15%','bg-emerald-600',15], ['15%','bg-slate-900',15]] },
          { name: 'Tầng 1B (3.0→4.5)', parts: [['25%','bg-indigo-500',25], ['30%','bg-indigo-700',30], ['25%','bg-emerald-600',25], ['20%','bg-slate-900',20]] },
          { name: 'Tầng 2 Cầu nối (4.5→6.5)', parts: [['10%','bg-indigo-500',10], ['25%','bg-indigo-700',25], ['35%','bg-emerald-600',35], ['30%','bg-slate-900',30]] },
          { name: 'Tầng 3 Toàn phần (6.5+)', parts: [['10%','bg-indigo-500',10], ['15%','bg-indigo-700',15], ['35%','bg-emerald-600',35], ['40%','bg-slate-900',40]] }
        ];
        return `
          <div class="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-2.5">
            <h4 class="text-sm font-extrabold text-slate-900">Tỷ trọng phân bổ thời gian dịch chuyển theo từng tầng học</h4>
            <div class="flex flex-wrap gap-3 text-xs font-semibold text-slate-600">
              <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block"></span>Phonics / IPA / Dictation</span>
              <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm bg-indigo-700 inline-block"></span>SRS Từ vựng &amp; Ngữ pháp</span>
              <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm bg-emerald-600 inline-block"></span>Reading &amp; Listening</span>
              <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm bg-slate-900 inline-block"></span>Writing / Speaking Output &amp; Sổ lỗi</span>
            </div>
            <div class="v84-hb-mobile-cards">
              ${mobAlloc.map(row => `
                <div class="space-y-1">
                  <div class="text-xs font-bold text-slate-800">${row.name}</div>
                  <div class="w-full h-6 rounded-lg overflow-hidden flex text-[10px] font-mono font-bold text-white">
                    ${row.parts.map(([lbl, cls, w]) => `<div class="${cls} flex items-center justify-center" style="width:${w}%">${lbl}</div>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="w-full overflow-x-auto v84-hb-desktop-svg">
              <svg viewBox="0 0 720 250" class="w-full min-w-[500px] h-auto" role="img" aria-label="Biểu đồ phân bổ thời gian học mỗi ngày theo 3 tầng">
                <text x="150" y="32" text-anchor="end" font-size="13" font-weight="700" class="hb-svg-text-main">Tầng 1A (0→3.0)</text>
                <rect x="162" y="12" width="182" height="28" rx="3" fill="#B85032"/><text x="253" y="31" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">35%</text>
                <rect x="344" y="12" width="182" height="28" fill="#4338ca"/><text x="435" y="31" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">35%</text>
                <rect x="526" y="12" width="78" height="28" fill="#2D6A4F"/><text x="565" y="31" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">15%</text>
                <rect x="604" y="12" width="78" height="28" rx="3" fill="#0f172a"/><text x="643" y="31" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">15%</text>

                <text x="150" y="86" text-anchor="end" font-size="13" font-weight="700" class="hb-svg-text-main">Tầng 1B (3.0→4.5)</text>
                <rect x="162" y="66" width="130" height="28" rx="3" fill="#B85032"/><text x="227" y="85" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">25%</text>
                <rect x="292" y="66" width="156" height="28" fill="#4338ca"/><text x="370" y="85" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">30%</text>
                <rect x="448" y="66" width="130" height="28" fill="#2D6A4F"/><text x="513" y="85" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">25%</text>
                <rect x="578" y="66" width="104" height="28" rx="3" fill="#0f172a"/><text x="630" y="85" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">20%</text>

                <text x="150" y="140" text-anchor="end" font-size="13" font-weight="700" class="hb-svg-text-main">Tầng 2 Cầu nối (4.5→6.5)</text>
                <rect x="162" y="120" width="52" height="28" rx="3" fill="#B85032"/><text x="188" y="139" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">10%</text>
                <rect x="214" y="120" width="130" height="28" fill="#4338ca"/><text x="279" y="139" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">25%</text>
                <rect x="344" y="120" width="182" height="28" fill="#2D6A4F"/><text x="435" y="139" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">35%</text>
                <rect x="526" y="120" width="156" height="28" rx="3" fill="#0f172a"/><text x="604" y="139" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">30%</text>

                <text x="150" y="194" text-anchor="end" font-size="13" font-weight="700" class="hb-svg-text-main">Tầng 3 Toàn phần (6.5+)</text>
                <rect x="162" y="174" width="52" height="28" rx="3" fill="#B85032"/><text x="188" y="193" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">10%</text>
                <rect x="214" y="174" width="78" height="28" fill="#4338ca"/><text x="253" y="193" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">15%</text>
                <rect x="292" y="174" width="182" height="28" fill="#2D6A4F"/><text x="383" y="193" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">35%</text>
                <rect x="474" y="174" width="208" height="28" rx="3" fill="#0f172a"/><text x="578" y="193" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="#fff">40%</text>

                <line x1="162" y1="218" x2="682" y2="218" class="hb-svg-grid" stroke-width="1"/>
                <text x="162" y="236" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">0%</text>
                <text x="292" y="236" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">25%</text>
                <text x="422" y="236" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">50%</text>
                <text x="552" y="236" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">75%</text>
                <text x="682" y="236" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" class="hb-svg-text-mute">100%</text>
              </svg>
            </div>
          </div>`;
      }

      function renderRoadmapTab(stageInfo) {
        const isFndMock = stageInfo && stageInfo.id === 'foundation';
        return `
          <div class="space-y-5">
            ${isFndMock ? `<div class="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed">🌱 <strong>Bạn đang ở Tầng 1 (Nền tảng):</strong> Chưa cần thi Mock Full 4 kỹ năng. Hãy ưu tiên hoàn tất B1 Gate và làm <strong>Test phân nhánh (8')</strong>; các quy tắc Mock bên dưới sẽ áp dụng từ Tầng 2 (Cầu nối).</div>` : ''}
            <div class="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3.5">
              <div>
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Chương 01 • Kiến trúc lộ trình 3 tầng</span>
                <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">Ba tầng học từ 0 lên 8.0+ và Cổng kiểm định thực lực</h3>
              </div>
              <button type="button" data-hb-go="dashboard" class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-bold transition-colors">Mở Lộ trình trên Tổng quan →</button>
            </div>

            <div class="v88-hb-summary-card rounded-2xl border p-4 space-y-2.5">
              <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-600">Tóm tắt quyết định (30 giây)</div>
              <ol class="list-decimal pl-4 space-y-1 text-xs leading-relaxed">
                <li><strong>Đúng tầng mới học nhanh:</strong> Mất gốc đi qua <em>4 Cụm Xoắn ốc</em> (A0→B1) trước khi đụng đề Academic.</li>
                <li><strong>Đủ 4 nhịp mỗi buổi:</strong> Ôn SRS đến hạn → Học mới đúng kỹ năng yếu nhất → Output → Ghi lỗi vào Sổ SM-2.</li>
                <li><strong>Lệch kỹ năng thì tách tầng:</strong> Dùng thanh <em>Spiky-Profile</em> trên Tổng quan để mở riêng từng kỹ năng mạnh hơn.</li>
              </ol>
            </div>

            <details class="v88-hb-fold rounded-2xl border p-3.5" open>
              <summary class="cursor-pointer text-xs font-extrabold flex items-center justify-between gap-2 select-none">
                <span>🗺️ Sơ đồ &amp; Chi tiết 3 Tầng học (0 → 8.0+)</span>
                <span class="text-[11px] opacity-70">Thu gọn / Mở ▾</span>
              </summary>
              <div class="pt-3 space-y-4">
            ${renderRoadmapSvg()}

            <!-- Vertical Stepper Timeline for 3 Unified Tiers -->
            <div class="relative pl-5 sm:pl-7 space-y-4 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200">
              ${STAGES.map(s => {
                const isCur = s.id === stageInfo.id;
                return `
                  <div class="relative rounded-2xl border p-4 sm:p-5 transition-all ${isCur ? 'hb-stage-active border-indigo-400 bg-indigo-50/40 ring-2 ring-indigo-500/15' : 'border-slate-200 bg-white'}">
                    <span class="absolute -left-[25px] sm:-left-[33px] top-5 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-mono text-[10px] font-extrabold border-2 ${isCur ? 'bg-indigo-600 text-white border-white shadow-sm' : 'bg-white text-slate-600 border-slate-300'}">${esc(s.code)}</span>
                    <div class="space-y-3">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex flex-wrap items-center gap-2">
                          <span class="px-2.5 py-0.5 rounded-lg bg-indigo-100 text-indigo-900 font-mono text-xs font-extrabold">Band ${esc(s.band)}</span>
                          <span class="text-xs font-bold text-slate-500">${esc(s.time)} • ${esc(s.cefr)}</span>
                        </div>
                        ${isCur ? '<span class="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold tracking-wide">BẠN ĐANG Ở TẦNG NÀY</span>' : ''}
                      </div>

                      <h4 class="text-base font-extrabold text-slate-900">${esc(s.title)}</h4>

                      <div class="flex flex-wrap gap-1.5">
                        ${s.chips.map(c => `<span class="hb-chip">${esc(c)}</span>`).join('')}
                      </div>

                      ${(() => {
                        const stFeats = FEATURES_CATALOG_V795.filter(f => f.stages.includes(s.id) && f.tier !== 'core').slice(0, 4);
                        if (!stFeats.length) return '';
                        return `
                          <div class="rounded-xl bg-indigo-50/60 border border-indigo-200/80 p-3 space-y-2">
                            <div class="flex items-center justify-between gap-2">
                              <span class="text-[11px] font-extrabold uppercase tracking-wide text-indigo-900">🧰 Tính năng học tối ưu cho Tầng ${esc(s.code)} &amp; Ưu điểm</span>
                              <button type="button" data-hb-tab="features" class="text-[11px] font-bold text-indigo-700 hover:underline">Xem đủ 15 tính năng →</button>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              ${stFeats.map(f => `
                                <div class="rounded-lg bg-white/90 border border-indigo-100 p-2.5 flex flex-col justify-between gap-1.5">
                                  <div>
                                    <div class="text-xs font-extrabold text-slate-900">${esc(f.name)}</div>
                                    <p class="text-[11px] text-slate-600 leading-snug mt-0.5">${esc(f.benefit)}</p>
                                  </div>
                                  <div>
                                    <button type="button" data-hb-go="${f.action}" class="text-[11px] font-extrabold text-indigo-700 hover:text-indigo-900">${esc(f.cta)}</button>
                                  </div>
                                </div>`).join('')}
                            </div>
                          </div>`;
                      })()}

                      <div class="rounded-xl bg-emerald-50/80 border border-emerald-200/90 p-3 space-y-1">
                        <div class="text-[11px] font-extrabold uppercase tracking-wide text-emerald-800">Cổng qua màn (Mastery Gate)</div>
                        <ul class="hb-prose text-emerald-950 space-y-0.5 list-disc pl-4">
                          ${s.gates.map(g => `<li>${esc(g)}</li>`).join('')}
                        </ul>
                      </div>

                      <div class="flex flex-wrap gap-2 pt-1">
                        <button type="button" data-hb-go="${s.ctaAction}" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition-colors">${esc(s.ctaLabel)}</button>
                        <button type="button" data-hb-go="${s.cta2Action}" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">${esc(s.cta2Label)}</button>
                      </div>
                    </div>
                  </div>`;
              }).join('')}
            </div>

            <div class="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="space-y-1">
                <div class="text-xs font-extrabold text-amber-900 uppercase tracking-wide">🔒 Nguyên tắc vàng: Không vượt rào B1 Gate</div>
                <p class="hb-prose text-amber-900">Khi đang ở <strong>Tầng Nền tảng (&lt;4.5)</strong>, giữ giao diện Nền tảng giúp ẩn đề thi quá sức để bạn vượt qua B1 Gate trước khi mở Reading/Listening IELTS thật.</p>
              </div>
              <button type="button" data-hb-go="gates" class="shrink-0 px-3.5 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-extrabold shadow-sm">Kiểm tra B1 Gate →</button>
            </div>
              </div>
            </details>
          </div>`;
      }

      function renderDailyTab(stageInfo) {
        const is90 = hbDailyMode === '90';
        const curTier = (stageInfo && stageInfo.id) ? stageInfo.id : 'bridge';
        const isFnd = curTier === 'foundation';
        const segs = is90
          ? [ { n: '01', lbl: 'SRS', m: 15, pct: 17, cls: 'bg-indigo-600' }, { n: '02', lbl: 'Input sâu', m: 35, pct: 39, cls: 'bg-emerald-600' }, { n: '03', lbl: 'Output', m: 25, pct: 28, cls: 'bg-amber-500' }, { n: '04', lbl: 'Sổ lỗi', m: 15, pct: 16, cls: 'bg-rose-600' } ]
          : [ { n: '01', lbl: 'SRS', m: 12, pct: 20, cls: 'bg-indigo-600' }, { n: '02', lbl: 'Input', m: 22, pct: 37, cls: 'bg-emerald-600' }, { n: '03', lbl: 'Output', m: 16, pct: 27, cls: 'bg-amber-500' }, { n: '04', lbl: 'Sổ lỗi', m: 10, pct: 16, cls: 'bg-rose-600' } ];

        const steps = isFnd ? [
          {
            num: '01', mins: is90 ? '15 phút' : '12 phút', topBorder: 'border-t-indigo-600',
            title: 'Khởi động & Xả hàng đợi SRS Core 400',
            desc: is90
              ? '10 phút ôn hết thẻ Core 800 (Mốc 1: 400 từ) đến hạn SM-2 + 5 phút Micro-Dictation Lv1 làm nóng tai. Không nạp từ mới khi thẻ cũ đang tồn.'
              : '8 phút ôn hết thẻ Core 800 đến hạn SM-2 + 4 phút nghe lại âm IPA/Micro-Dictation làm nóng tai.',
            btns: [{ label: 'Ôn SRS ngay →', action: 'srs' }, { label: 'Micro-Dictation', action: 'dictation3' }]
          },
          {
            num: '02', mins: is90 ? '35 phút' : '22 phút', topBorder: 'border-t-emerald-600',
            title: 'Học sâu Nền tảng — Âm, Từ & Đọc ngắn',
            desc: is90
              ? 'Phonics & 44 IPA (15 phút) + Core 800 / Graded Readers A1–A2 (20 phút) — tổng đúng 35 phút, vừa đủ không quá tải nhận thức.'
              : 'Phonics / IPA (10 phút) + Core 800 hoặc 1 truyện Graded Readers A1–A2 (12 phút) — tổng đúng 22 phút.',
            btns: [{ label: 'Phòng Cầu nối A0→B1', action: 'a0bridge' }, { label: '44 âm IPA', action: 'ipa' }, { label: 'Ngữ pháp Chặng 0', action: 'grammar' }]
          },
          {
            num: '03', mins: is90 ? '25 phút' : '16 phút', topBorder: 'border-t-amber-500',
            title: 'Sản xuất đầu ra A0–A2 (Chưa mở Writing/Speaking full)',
            desc: is90
              ? 'Sentence Builder / Paragraph Lab viết đoạn 80–120 từ (15 phút) + thu âm 1 bài trong 15 Bài Nói Sinh tồn A0–A2 (10 phút).'
              : 'Luân phiên ngày chẵn Sentence Builder / Paragraph Lab (16 phút), ngày lẻ thu âm 1–2 Bài Nói A0–A2 (16 phút).',
            btns: [{ label: '15 Bài Nói A0–A2 →', action: 'speaking_a0' }, { label: 'Paragraph Lab', action: 'paragraphs' }, { label: 'Sentence Builder', action: 'builder' }]
          },
          {
            num: '04', mins: is90 ? '15 phút' : '10 phút', topBorder: 'border-t-rose-600',
            title: 'Khóa sổ — Sổ lỗi SM-2 & Đồng bộ Cloud',
            desc: 'Lưu lại các câu dịch ngược/đọc sai vào Sổ lỗi SM-2 để thuật toán tự nhắc ôn sau 1–3–7 ngày, kiểm tra tiến độ B1 Gate và sao lưu Cloud.',
            btns: [{ label: 'Mở Sổ lỗi SM-2 →', action: 'errorlog' }, { label: 'Kiểm tra Cloud', action: 'cloud' }]
          }
        ] : [
          {
            num: '01', mins: is90 ? '15 phút' : '12 phút', topBorder: 'border-t-indigo-600',
            title: 'Khởi động & Xả hàng đợi SRS',
            desc: 'Bấm "Ôn SRS hôm nay" (Điền ngữ cảnh 100%) xử lý hết thẻ Bridge/Collocation đến hạn SM-2 + 5 phút làm nóng tai. Tuyệt đối không nạp từ mới khi thẻ cũ đang tồn.',
            btns: [{ label: 'Ôn SRS ngay →', action: 'srs' }, { label: 'Bridge AWL', action: 'vocab_bridge' }]
          },
          {
            num: '02', mins: is90 ? '35 phút' : '22 phút', topBorder: 'border-t-emerald-600',
            title: 'Học sâu — Input Học thuật (Đọc / Nghe)',
            desc: is90
              ? 'Ngày chẵn làm 1 bài Reading Academic (Skim 90s + Margin Notes + đối chiếu dẫn chứng); ngày lẻ làm 1–2 section Listening (đọc đề 30s, nghe đúng 1 lượt 1.0x).'
              : 'Lịch 60 phút luân phiên: Thứ 2–4–6 Reading + dàn ý Writing; Thứ 3–5–7 Listening + Speaking; Chủ nhật tổng ôn Sổ lỗi SM-2 và Proofreading.',
            btns: [{ label: 'Reading', action: 'reading' }, { label: 'Listening', action: 'listening' }, { label: 'Ngữ pháp', action: 'grammar' }]
          },
          {
            num: '03', mins: is90 ? '25 phút' : '16 phút', topBorder: 'border-t-amber-500',
            title: 'Sản xuất đầu ra — Active Output Loop',
            desc: 'Mở Writing hoặc Speaking, quan sát hộp Active Output Loop ở đầu trang (tự rút 3 từ SRS + 2 lỗi cũ). Đưa trực tiếp 5 mục đó vào bài Draft 1→2 hoặc bản thu âm rồi chốt thăng hạng SRS.',
            btns: [{ label: 'Writing Studio', action: 'writing' }, { label: 'Speaking Studio', action: 'speaking' }]
          },
          {
            num: '04', mins: is90 ? '15 phút' : '10 phút', topBorder: 'border-t-rose-600',
            title: 'Khóa sổ — Sổ lỗi SM-2 & Heatmap P2',
            desc: 'Lưu mọi câu sai vào Sổ lỗi SM-2 để thuật toán hẹn lịch ôn 1–3–7–14 ngày, kiểm tra Heatmap P2 và xác nhận chấm xanh Cloud Sync (hoặc xuất Backup JSON vào Chủ nhật).',
            btns: [{ label: 'Mở Sổ lỗi SM-2 →', action: 'errorlog' }, { label: 'Heatmap P2', action: 'pro_heatmap' }]
          }
        ];

        return `
          <div class="space-y-5">
            <div class="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3.5">
              <div>
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Chương 02 • Kỷ luật hằng ngày (${esc(stageInfo ? stageInfo.label : 'Chuẩn')})</span>
                <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">Hệ điều hành tự học 4 khối mỗi ngày</h3>
              </div>
              <div class="inline-flex rounded-xl bg-slate-100 p-1 gap-1 border border-slate-200">
                <button type="button" data-hb-daily="90" class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${is90 ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}">Chuẩn 90 phút</button>
                <button type="button" data-hb-daily="60" class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${!is90 ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}">Bận rộn 60 phút</button>
              </div>
            </div>

            <div class="v88-hb-summary-card rounded-2xl border p-4 space-y-2">
              <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-600">Quy tắc vàng mỗi ngày (30 giây)</div>
              <p class="text-xs leading-relaxed">Luôn <strong>xả SRS &amp; Sổ lỗi trước</strong> (20%), dành nửa thời lượng cho <strong>kỹ năng yếu nhất</strong> (50%), chốt bằng <strong>Output nói/viết</strong> (20%) và <strong>Input ngoài app</strong> (10%). Nếu bận hoặc nghỉ ≥ 3 ngày, bật ngay <strong>Ngày nhẹ 15 phút</strong> để giữ chuỗi.</p>
            </div>

            <!-- Visual Proportional Session Timeline -->
            <div class="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
              <div class="flex items-center justify-between text-xs font-bold text-slate-600">
                <span>Thanh phân bổ phiên học (${is90 ? '90' : '60'} phút × 6 ngày/tuần • khớp 100% theo ${esc(stageInfo ? stageInfo.label : 'tầng học')})</span>
                <span class="font-mono text-indigo-700">${segs.reduce((a, g) => a + g.m, 0)} phút khép kín</span>
              </div>
              <div class="flex w-full h-9 rounded-xl overflow-hidden gap-0.5 font-mono text-[11px] font-extrabold text-white">
                ${segs.map(g => `<div class="${g.cls} flex items-center justify-center px-1 truncate" style="width:${g.pct}%" title="Khối ${g.n}: ${g.lbl} (${g.m} phút)">${g.lbl} ${g.m}'</div>`).join('')}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${steps.map(st => `
                <div class="rounded-2xl border border-slate-200 border-t-4 ${st.topBorder} bg-white p-4 sm:p-5 flex flex-col justify-between gap-3.5">
                  <div class="space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-mono text-xs font-extrabold text-slate-500">KHỐI ${st.num}</span>
                      <span class="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">${st.mins}</span>
                    </div>
                    <h4 class="text-sm sm:text-base font-extrabold text-slate-900">${esc(st.title)}</h4>
                    <p class="hb-prose text-slate-600">${esc(st.desc)}</p>
                  </div>
                  <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                    ${st.btns.map((b, bi) => `<button type="button" data-hb-go="${b.action}" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${bi === 0 ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-slate-50 hover:bg-indigo-50 border border-slate-200 text-indigo-700'}">${esc(b.label)}</button>`).join('')}
                  </div>
                </div>`).join('')}
            </div>

            ${renderAllocationSvg()}
          </div>`;
      }

      function renderSkillsTab(stageInfo) {
        const curTier = (stageInfo && stageInfo.id) ? stageInfo.id : 'bridge';
        const tierRank = { foundation: 1, bridge: 2, full: 3 };
        const myRank = tierRank[curTier] || 2;
        const scopedOnly = hbTierScope === 'current';
        const pbRoot = (window.IELTS_PLAYBOOKS_V87 && window.IELTS_PLAYBOOKS_V87.skills) ? window.IELTS_PLAYBOOKS_V87.skills : {};

        const recWeak = (typeof window.getRecommendedPlaybooksV88 === 'function') ? window.getRecommendedPlaybooksV88() : [];
        const weakSkillSet = new Set(recWeak.map(x => x.skillKey));
        const weakSubSet = new Set(recWeak.map(x => x.subId));
        const filters = [
          { id: 'all', label: 'Tất cả 8 mảng' },
          { id: 'preielts', label: 'Tiền IELTS' },
          { id: 'vocab', label: 'Từ vựng & IPA' },
          { id: 'grammar', label: 'Ngữ pháp' },
          { id: 'listening', label: 'Listening' },
          { id: 'reading', label: 'Reading' },
          { id: 'writing', label: 'Writing' },
          { id: 'speaking', label: 'Speaking' },
          { id: 'exam', label: 'Phòng thi CD' }
        ];
        const visible = hbSkillFilter === 'all' ? SKILLS_GUIDE : SKILLS_GUIDE.filter(x => x.key === hbSkillFilter);

        function renderPlaybookBlock(skKey) {
          const pb = pbRoot[skKey];
          if (!pb) return '';
          const focusTxt = (pb.tierFocus && pb.tierFocus[curTier]) ? pb.tierFocus[curTier] : '';
          const qTypes = (pb.questionTypes || []).filter(qt => !scopedOnly || (tierRank[qt.minTier || 'foundation'] || 1) <= myRank);
          const hiddenCount = (pb.questionTypes || []).length - qTypes.length;

          const qHtml = qTypes.length ? `
            <details class="rounded-xl border border-indigo-200/80 bg-indigo-50/40" open>
              <summary class="cursor-pointer px-3 py-2 text-xs font-extrabold text-indigo-950 flex items-center justify-between gap-2">
                <span>📘 Quy trình giải từng dạng đề (${qTypes.length} dạng${hiddenCount > 0 ? ' • đã ẩn ' + hiddenCount + ' dạng nâng cao' : ''})</span>
                <span class="text-[10px] font-bold text-indigo-600">Thu gọn ▾</span>
              </summary>
              <div class="px-3 pb-3 pt-1 space-y-2.5">
                ${qTypes.map(qt => {
                  const pSt = (typeof window.getPlaybookPracticeStatusV91 === 'function') ? window.getPlaybookPracticeStatusV91(qt.id) : null;
                  const pCls = pSt ? (pSt.status === 'done' ? 'is-done' : (pSt.status === 'active' ? 'is-active' : 'is-new')) : '';
                  const pPill = pSt ? `<span class="v91-pb-practice-pill ${pCls}" data-v91-practice-pill="${esc(qt.id)}">${esc(pSt.label)}</span>` : '';
                  return `
                  <div data-v91-pb-card="${esc(qt.id)}" class="rounded-lg bg-white border ${weakSubSet.has(qt.id) ? 'border-amber-400 ring-1 ring-amber-300/60' : 'border-indigo-100'} p-2.5 space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-1.5">
                      <div class="text-xs font-extrabold text-slate-900">${esc(qt.name)}</div>
                      <div class="flex flex-wrap items-center gap-1.5">
                        ${pPill}
                        ${weakSubSet.has(qt.id) ? '<span class="v88-weak-badge">🔥 Cần ôn theo Sổ lỗi</span>' : ''}
                      </div>
                    </div>
                    <ol class="list-decimal pl-4 space-y-1 text-[11.5px] text-slate-700 leading-relaxed">
                      ${(qt.steps || []).map(s => `<li>${esc(s)}</li>`).join('')}
                    </ol>
                    ${typeof window.renderPlaybookExtrasV88 === 'function' ? window.renderPlaybookExtrasV88(qt) : ''}
                  </div>`;
                }).join('')}
              </div>
            </details>` : '';

          const dmHtml = (pb.decisionMatrix && pb.decisionMatrix.length) ? `
            <details class="rounded-xl border border-slate-200 bg-slate-50/60">
              <summary class="cursor-pointer px-3 py-2 text-xs font-extrabold text-slate-800 flex items-center justify-between gap-2">
                <span>⚖️ Bảng phân biệt bẫy dễ nhầm (${pb.decisionMatrix.length} cặp)</span>
                <span class="text-[10px] font-bold text-slate-500">Mở rộng ▾</span>
              </summary>
              <div class="px-3 pb-3 pt-1 space-y-2">
                ${pb.decisionMatrix.map(dm => `
                  <div class="rounded-lg bg-white border border-slate-200 p-2.5 space-y-1.5 text-[11.5px]">
                    <div class="font-extrabold text-indigo-900">${esc(dm.pair)}</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div class="rounded-md bg-emerald-50/70 border border-emerald-200/70 p-2 text-slate-700"><strong class="text-emerald-900">Vế 1:</strong> ${esc(dm.left)}</div>
                      <div class="rounded-md bg-amber-50/70 border border-amber-200/70 p-2 text-slate-700"><strong class="text-amber-900">Vế 2:</strong> ${esc(dm.right)}</div>
                    </div>
                    <div class="text-[11px] text-slate-600 italic">Ví dụ: ${esc(dm.example)}</div>
                  </div>`).join('')}
              </div>
            </details>` : '';

          const vnHtml = (pb.vnTraps && pb.vnTraps.length) ? `
            <details class="rounded-xl border border-rose-200/80 bg-rose-50/40">
              <summary class="cursor-pointer px-3 py-2 text-xs font-extrabold text-rose-950 flex items-center justify-between gap-2">
                <span>🇻🇳 Lỗi người Việt hay mắc &amp; Khung triển khai (${pb.vnTraps.length} lỗi)</span>
                <span class="text-[10px] font-bold text-rose-600">Mở rộng ▾</span>
              </summary>
              <div class="px-3 pb-3 pt-1 space-y-2">
                ${pb.vnTraps.map(tr => `
                  <div class="rounded-lg bg-white border border-rose-100 p-2.5 space-y-1 text-[11.5px]">
                    <div class="text-rose-700"><span class="font-extrabold">✗ Sai:</span> ${esc(tr.wrong)}</div>
                    <div class="text-emerald-800"><span class="font-extrabold">✓ Chuẩn:</span> ${esc(tr.right)}</div>
                    <div class="text-slate-600 text-[11px]">${esc(tr.why)}</div>
                  </div>`).join('')}
                ${(pb.templates || []).map(tp => `
                  <div class="rounded-lg bg-indigo-50 border border-indigo-200 p-2.5 text-[11.5px] text-indigo-950">
                    <div class="font-extrabold mb-0.5">🧩 ${esc(tp.name)}</div>
                    <div class="leading-relaxed">${esc(tp.body)}</div>
                  </div>`).join('')}
              </div>
            </details>` : '';

          const showRubric = pb.bandDescriptors && (!scopedOnly || myRank >= 2);
          const bdHtml = showRubric ? `
            <details class="rounded-xl border border-amber-300/80 bg-amber-50/40">
              <summary class="cursor-pointer px-3 py-2 text-xs font-extrabold text-amber-950 flex items-center justify-between gap-2">
                <span>🎯 ${esc(pb.bandDescriptors.title)} (Dùng để tự chấm không cần AI)</span>
                <span class="text-[10px] font-bold text-amber-700">Mở bảng ▾</span>
              </summary>
              <div class="px-3 pb-3 pt-1 space-y-2">
                <div class="md:hidden space-y-2">
                  ${pb.bandDescriptors.criteria.map(c => `
                    <div class="rounded-lg bg-white border border-amber-200 p-2.5 space-y-1 text-[11px]">
                      <div class="font-extrabold text-slate-900">${esc(c.code)} — ${esc(c.name)}</div>
                      <div><strong class="text-slate-600">5.5:</strong> ${esc(c.b55)}</div>
                      <div><strong class="text-indigo-700">6.5:</strong> ${esc(c.b65)}</div>
                      <div><strong class="text-emerald-700">7.5:</strong> ${esc(c.b75)}</div>
                      <div><strong class="text-amber-700">8.0:</strong> ${esc(c.b80)}</div>
                    </div>`).join('')}
                </div>
                <div class="hidden md:block overflow-x-auto rounded-lg border border-amber-200 bg-white">
                  <table class="w-full text-left border-collapse text-[11px]">
                    <thead>
                      <tr class="bg-amber-50 border-b border-amber-200 text-slate-800">
                        <th class="p-2 font-extrabold w-28">Tiêu chí</th>
                        <th class="p-2 font-extrabold">Band 5.5</th>
                        <th class="p-2 font-extrabold">Band 6.5</th>
                        <th class="p-2 font-extrabold">Band 7.5</th>
                        <th class="p-2 font-extrabold">Band 8.0</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200 text-slate-700">
                      ${pb.bandDescriptors.criteria.map(c => `
                        <tr>
                          <td class="p-2 font-extrabold text-slate-900 align-top">${esc(c.code)}<div class="text-[10px] font-semibold text-slate-500">${esc(c.name)}</div></td>
                          <td class="p-2 align-top">${esc(c.b55)}</td>
                          <td class="p-2 align-top">${esc(c.b65)}</td>
                          <td class="p-2 align-top">${esc(c.b75)}</td>
                          <td class="p-2 align-top">${esc(c.b80)}</td>
                        </tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>` : '';

          return `
            ${focusTxt ? `<div class="rounded-xl bg-emerald-50/80 border border-emerald-200 px-3 py-2 text-xs text-emerald-950 leading-relaxed"><strong>🎯 Trọng tâm tầng của bạn:</strong> ${esc(focusTxt)}</div>` : ''}
            <div class="space-y-2">${qHtml}${dmHtml}${vnHtml}${bdHtml}</div>`;
        }

        const pbMastery = (typeof window.getPlaybookMasteryV90 === 'function')
          ? window.getPlaybookMasteryV90()
          : { doneCount: 0, totalCount: 28, pct: 0 };

        return `
          <div class="space-y-5">
            <div class="border-b border-slate-200 pb-3.5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Chương 03 • Playbook Thực chiến 8 Mảng</span>
                <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">Quy trình làm bài, Bẫy người Việt &amp; Band Descriptors tự chấm</h3>
              </div>
              <div id="v90PbMasteryStrip" class="v90-pb-mastery-strip">
                <div class="v90-pb-mastery-row">
                  <span class="v90-pb-mastery-lbl">Đã nắm chiến thuật</span>
                  <span class="v90-pb-mastery-val"><strong data-v90-pb-count>${pbMastery.doneCount}/${pbMastery.totalCount}</strong> <span class="v90-pb-mastery-pct" data-v90-pb-pct>${pbMastery.pct}%</span></span>
                </div>
                <div class="v90-pb-mastery-track"><div class="v90-pb-mastery-fill" data-v90-pb-bar style="width:${pbMastery.pct}%"></div></div>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
              ${filters.map(f => `
                <button type="button" data-hb-sk="${f.id}" class="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${hbSkillFilter === f.id ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'hb-subtab-idle bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${esc(f.label)}</button>
              `).join('')}
            </div>

            <div class="grid grid-cols-1 gap-4">
              ${visible.map(sk => `
                <div class="rounded-2xl border border-slate-200 border-t-4 ${sk.accent} bg-white p-4 sm:p-5 flex flex-col justify-between gap-4">
                  <div class="space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <h4 class="text-base font-extrabold text-slate-900 flex flex-wrap items-center gap-2">${esc(sk.tag)}${weakSkillSet.has(sk.key) ? '<span class="v88-weak-badge">🔥 Cần ôn</span>' : ''}</h4>
                      <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">${esc(sk.badge)}</span>
                    </div>
                    ${renderPlaybookBlock(sk.key)}
                    <div class="rounded-xl bg-rose-50 border border-rose-200/80 px-3 py-2 text-xs text-rose-900 leading-relaxed">
                      <strong>Điểm nghẽn cần tránh:</strong> ${esc(sk.avoid)}
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5 pt-2.5 border-t border-slate-100">
                    ${sk.links.filter(l => !scopedOnly || myRank >= 2 || !/^pro_|vocab_bridge|vocab_wf/.test(l.action)).map(l => `<button type="button" data-hb-go="${l.action}" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${l.primary ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200'}">${esc(l.label)}</button>`).join('')}
                  </div>
                </div>`).join('')}
            </div>
          </div>`;
      }

      function renderMockTab(stageInfo) {
        const freq = [
          { band: '0 → 4.5', stage: 'Tầng 1 Nền tảng', rule: 'Chưa thi Mock Full', detail: 'Chỉ làm Test Tầng 1 & kiểm tra B1 Gate.' },
          { band: '4.5 → 6.0', stage: 'Tầng 2 Cầu nối', rule: '2–3 tuần / đề', detail: 'Làm quen Full Listening 4 sections & Mock 1–3.' },
          { band: '6.0 → 7.0', stage: 'Tầng 3 Toàn phần', rule: '1–2 tuần / đề', detail: 'Dùng Mock 4–8 (40R+40L) + AI chấm W/S.' },
          { band: '7.0 → 8.0+', stage: 'Chạy nước rút', rule: '1 tuần / đề', detail: 'Dùng Mock 9–12 buổi sáng ở chế độ Toàn màn hình.' }
        ];
        const prescriptions = [
          { red: 'Reading • TFNG/YNNG & Matching', cause: 'Suy diễn ngoài văn bản hoặc chỉ đọc câu đầu đoạn.', fix: '1 bài Reading/ngày + Micro-Drills TFNG/YNNG, bắt buộc gạch bằng chứng trước khi chọn.', cta: 'Reading Lab', action: 'reading' },
          { red: 'Listening (< 5.5) • Âm cuối & Chính tả', cause: 'Chưa quen tốc độ nối âm, bỏ sót âm cuối -s/-ed và số/đánh vần ở Part 1.', fix: '3 bài Micro-Dictation Bậc 2–3/ngày + 10 Hội thoại chậm A2→B1 (0.85x) trước khi lên tốc độ thật.', cta: 'Hội thoại chậm', action: 'slow_dialogues' },
          { red: 'Listening (≥ 5.5) • Bẫy Distractor Part 3–4', cause: 'Bị lừa bởi thông tin mồi trước từ chuyển hướng (actually, wait, though) hoặc lặp nguyên từ khóa.', fix: 'Luyện Part 3–4 tốc độ 1.0x–1.15x đúng 1 lượt, mở bảng Paraphrase đối chiếu và ghi lại cụm chuyển hướng vào Sổ lỗi.', cta: 'Full Listening', action: 'listening_full' },
          { red: 'Writing • Lạc đề (TR) / Đứt mạch / GRA', cause: 'Luận điểm chưa rõ, ví dụ lệch đề hoặc lặp lỗi ngữ pháp nền.', fix: '2 bài Writing Logic Lab 8.0+ và bắt buộc viết Draft 2 sau khi AI chấm.', cta: 'Logic Lab', action: 'pro_logic' },
          { red: 'Speaking • Ngập ngừng / Ý nông Part 3', cause: 'Dịch từ tiếng Việt khi nói và thiếu khung phản biện–nhượng bộ.', fix: '10 phút Shadowing 7.5–8.5 + 1 phiên Part 3 AI Đa lượt (3 vòng hỏi vặn) mỗi ngày.', cta: 'Part 3 AI', action: 'pro_part3' }
        ];

        return `
          <div class="space-y-5">
            <div class="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3.5">
              <div>
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Chương 04 • Đánh giá &amp; Chẩn đoán lỗi</span>
                <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">Kỷ luật 12 Mock Tests &amp; Bản đồ Nhiệt Lỗi P2</h3>
              </div>
              <button type="button" data-hb-go="mocktest" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-sm">Mở Trung tâm Thi thử →</button>
            </div>

            <!-- 4-Step Mock Frequency Ladder -->
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
              ${freq.map(f => `
                <div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-1.5">
                  <div class="flex items-center justify-between gap-1">
                    <span class="font-mono text-xs font-extrabold text-indigo-700">${esc(f.band)}</span>
                    <span class="text-[11px] font-semibold text-slate-500">${esc(f.stage)}</span>
                  </div>
                  <div class="text-sm font-extrabold text-slate-900">${esc(f.rule)}</div>
                  <p class="text-xs text-slate-600 leading-relaxed">${esc(f.detail)}</p>
                </div>`).join('')}
            </div>

            <!-- 1 Thi - 3 Sua 3-Step Flow -->
            <div class="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 sm:p-5 space-y-3">
              <div>
                <h4 class="text-base font-extrabold text-indigo-950">🔬 Quy tắc vàng “1 thi – 3 sửa” (trong 48 giờ sau Mock Test)</h4>
                <p class="hb-prose text-indigo-900 mt-0.5">Một đề Mock 2h45' chỉ thực sự tăng Band khi đi kèm đúng 3 buổi hậu kiểm dưới đây:</p>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div class="rounded-xl bg-white border border-indigo-200/80 p-3.5 space-y-1">
                  <span class="font-mono text-[11px] font-extrabold text-indigo-700">BUỔI SỬA 01</span>
                  <div class="text-xs font-extrabold text-slate-900">Mổ xẻ Reading &amp; Listening</div>
                  <p class="text-xs text-slate-600 leading-relaxed">Đọc lại mọi câu sai trên TRF, đối chiếu transcript, bằng chứng và bảng Paraphrase.</p>
                </div>
                <div class="rounded-xl bg-white border border-indigo-200/80 p-3.5 space-y-1">
                  <span class="font-mono text-[11px] font-extrabold text-emerald-700">BUỔI SỬA 02</span>
                  <div class="text-xs font-extrabold text-slate-900">Nâng cấp Writing &amp; Speaking</div>
                  <p class="text-xs text-slate-600 leading-relaxed">Viết lại Writing <strong>Draft 2</strong> theo góp ý AI Examiner &amp; thu âm lại câu Speaking ngập ngừng.</p>
                </div>
                <div class="rounded-xl bg-white border border-indigo-200/80 p-3.5 space-y-1">
                  <span class="font-mono text-[11px] font-extrabold text-rose-700">BUỔI SỬA 03</span>
                  <div class="text-xs font-extrabold text-slate-900">Khóa Sổ lỗi &amp; Chỉnh tuần tới</div>
                  <p class="text-xs text-slate-600 leading-relaxed">Nạp nhóm lỗi lặp lại vào <strong>Sổ lỗi SM-2</strong> và xem <strong>Heatmap P2</strong> kê đơn tuần mới.</p>
                </div>
              </div>
            </div>

            <!-- Heatmap P2 Prescription Table -->
            <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h4 class="text-sm sm:text-base font-extrabold text-slate-900">Bảng kê đơn điều trị 7 ngày theo Bản đồ Nhiệt Lỗi (Heatmap P2)</h4>
                <button type="button" data-hb-go="pro_heatmap" class="text-xs font-bold text-indigo-600 hover:underline">Mở Heatmap P2 của bạn →</button>
              </div>
              <!-- Mobile vertical cards (< 768px) -->
              <div class="md:hidden space-y-2">
                ${prescriptions.map(p => `
                  <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 text-xs">
                    <div class="font-extrabold text-rose-700">${esc(p.red)}</div>
                    <div class="text-slate-600"><span class="font-bold text-slate-700">Nguyên nhân:</span> ${esc(p.cause)}</div>
                    <div class="text-slate-700"><span class="font-bold text-slate-800">Bài thuốc 7 ngày:</span> ${esc(p.fix)}</div>
                    <button type="button" data-hb-go="${p.action}" class="w-full px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 font-bold text-center">${esc(p.cta)} →</button>
                  </div>`).join('')}
              </div>
              <!-- Desktop table (>= 768px) -->
              <div class="hidden md:block overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr class="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th class="p-3 font-bold">Nhóm lỗi nóng</th>
                      <th class="p-3 font-bold">Nguyên nhân gốc</th>
                      <th class="p-3 font-bold">Bài thuốc trên App (7 ngày)</th>
                      <th class="p-3 font-bold text-right">Mở nhanh</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200 text-slate-700">
                    ${prescriptions.map(p => `
                      <tr>
                        <td class="p-3 font-extrabold text-rose-700 align-top">${esc(p.red)}</td>
                        <td class="p-3 align-top">${esc(p.cause)}</td>
                        <td class="p-3 align-top">${esc(p.fix)}</td>
                        <td class="p-3 text-right align-top whitespace-nowrap">
                          <button type="button" data-hb-go="${p.action}" class="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 font-bold">${esc(p.cta)}</button>
                        </td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>`;
      }

      function renderTrapsTab() {
        const traps = [
          { n: '1', t: 'Tắt Focus Mode Chặng 0 quá sớm', d: 'Ở mức 2.0–4.0 mà mở thẳng Reading 850 từ hay Band 8+ Pro sẽ quá tải nhận thức và bỏ cuộc sau 2 tuần.', fix: 'Giữ Focus Mode Chặng 0 cho tới khi vượt qua B1 Gate.' },
          { n: '2', t: 'Lật thẻ từ vựng mà không gõ/viết', d: 'Nhìn từ nhớ nghĩa chỉ tạo trí nhớ nhận diện (Reading), không gọi ra được khi viết và nói.', fix: 'Dùng chế độ SRS Điền ngữ cảnh 100%, SM-2 Production và Active Output Loop.' },
          { n: '3', t: 'Viết Draft 1 xong rồi chuyển đề mới', d: 'Viết 20 bài Draft 1 lặp lại cùng 5 lỗi không giúp tăng Band; viết 8 bài đi trọn vòng Draft 1 → Draft 2 hiệu quả gấp ba lần.', fix: 'Luôn khóa Draft 1, tự sửa lỗi thực chất ≥10% và đối chiếu Diff ở Draft 2.' },
          { n: '4', t: 'Cày Mock Test thay cho học nền', d: 'Mock Test chỉ đo nhiệt độ, không tạo ra kiến thức mới khi độ chính xác dưới 65%.', fix: 'Giữ kỷ luật 1 thi – 3 sửa, quay về Micro-Drills và Micro-Dictation khi sai nhiều.' },
          { n: '5', t: 'Lạm dụng từ “đao to búa lớn”', d: 'Nhồi từ C2 (ubiquitous, plethora, myriad) sai ngữ cảnh khiến câu gượng gạo và tụt điểm Lexical Resource.', fix: 'Bật bộ lọc Tránh lạm dụng (Register 8.0+) và ưu tiên Collocation tự nhiên.' },
          { n: '6', t: 'Quên đồng bộ & sao lưu dữ liệu', d: 'Xóa cache trình duyệt có thể làm mất chuỗi lịch SM-2 và toàn bộ Sổ lỗi tích lũy nhiều tháng.', fix: 'Đăng nhập Tài khoản Cloud hoặc xuất tệp Backup JSON định kỳ mỗi Chủ nhật.' }
        ];
        return `
          <div class="space-y-5">
            <div class="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3.5">
              <div>
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">Chương 05 • Phòng tránh chững điểm</span>
                <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">Sáu sai lầm chí mạng khiến người tự học kẹt mãi ở Band 5.5</h3>
              </div>
              <button type="button" data-hb-go="cloud" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold">Kiểm tra Cloud Sync</button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${traps.map(tr => `
                <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3">
                  <div class="space-y-2">
                    <div class="flex items-center gap-2">
                      <span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 font-mono text-[11px] font-extrabold">BẪY #0${tr.n}</span>
                      <h4 class="text-sm sm:text-base font-extrabold text-slate-900">${esc(tr.t)}</h4>
                    </div>
                    <p class="hb-prose text-slate-600">${esc(tr.d)}</p>
                  </div>
                  <div class="rounded-xl bg-emerald-50 border border-emerald-200/90 px-3 py-2 text-xs text-emerald-950 leading-relaxed">
                    <strong>✓ Cách sửa:</strong> ${esc(tr.fix)}
                  </div>
                </div>`).join('')}
            </div>
          </div>`;
      }

      function renderFeaturesTab() {
        const curTier = document.body.classList.contains('foundation-mode-v728')
          ? 'foundation'
          : (document.body.classList.contains('bridge-mode-v75') ? 'bridge' : 'full');
        const tierOrder = { foundation: 1, bridge: 2, full: 3, core: 0 };
        const tierLabels = {
          all: 'Tất cả lộ trình',
          foundation: 'Nền tảng (0→4.5)',
          bridge: 'Cầu nối (4.5→6.5)',
          full: 'Toàn phần (6.5→8.5+)',
          core: 'Hệ thống lõi'
        };
        const skillLabels = {
          all: 'Tất cả kỹ năng',
          vocab: 'Từ vựng',
          grammar: 'Ngữ pháp',
          reading: 'Reading',
          listening: 'Listening',
          writing: 'Writing',
          speaking: 'Speaking',
          mock: 'Thi thử & Sổ lỗi'
        };
        const filtered = FEATURES_CATALOG_V795.filter(f => {
          const okTier = hbFeatTierFilter === 'all' || f.tier === hbFeatTierFilter;
          const okSkill = hbFeatSkillFilter === 'all' || f.skill === hbFeatSkillFilter;
          return okTier && okSkill;
        });

        const cheatSheet24hHtml = `
          <section class="v90-cheatsheet-card rounded-2xl border p-4 sm:p-5 space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="v90-cs-kicker">Cheat-sheet 1 trang • Đọc trong 3 phút</span>
                <h4 class="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">Cẩm nang bỏ túi trước giờ thi 24h</h4>
              </div>
              <span class="v90-cs-pill">CD-IELTS 180'</span>
            </div>
            <div class="v90-cs-grid">
              <div class="v90-cs-tile">
                <div class="v90-cs-title">⏱️ 1. Nhịp thời gian cứng</div>
                <ul class="v90-cs-list">
                  <li><strong>Listening (30'+2'):</strong> Không dừng sửa chính tả khi băng đang chạy; để dành 2 phút cuối rà -s/-ed &amp; giới hạn từ.</li>
                  <li><strong>Reading (17–20–23'):</strong> Hết phút 17 bắt buộc sang Passage 2; hết phút 37 sang Passage 3.</li>
                  <li><strong>Writing (20' + 40'):</strong> Task 1 không quá 20'; Task 2 luôn dành 5' lập dàn ý + 3' soát lỗi cuối giờ.</li>
                </ul>
              </div>
              <div class="v90-cs-tile">
                <div class="v90-cs-title">🛟 2. Quy tắc cắt lỗ phòng thi</div>
                <ul class="v90-cs-list">
                  <li><strong>Trôi 1 câu Listening:</strong> Bỏ ngay, đẩy mắt sang câu kế để cứu 5 câu sau (39/40 vẫn Band 8.5–9.0).</li>
                  <li><strong>Reading quá 60 giây chưa thấy:</strong> Gắn cờ Review + chọn tạm, quay lại sau khi ăn trọn câu dễ.</li>
                  <li><strong>Bí ý Writing / Speaking:</strong> Dùng trục <em>Cá nhân – Kinh tế – Xã hội – Công nghệ</em> hoặc 1 câu so sánh quá khứ–hiện tại.</li>
                </ul>
              </div>
              <div class="v90-cs-tile">
                <div class="v90-cs-title">🚫 3. 5 lỗi Vietlish cấm kỵ</div>
                <ul class="v90-cs-list">
                  <li>Không viết <em>"There have..."</em> → dùng <strong>There are / There is</strong>.</li>
                  <li>Không mở bài sáo rỗng <em>"Nowadays, X is a double-edged sword..."</em> → paraphrase thẳng đề bài.</li>
                  <li>Soát 3 lỗi mất điểm oan: thiếu <strong>-s/-ed</strong>, thiếu mạo từ <strong>a/an/the</strong>, và câu nối dấu phẩy thiếu liên từ (comma splice).</li>
                </ul>
              </div>
              <div class="v90-cs-tile">
                <div class="v90-cs-title">✅ 4. 5 phút trước khi bấm Start</div>
                <ul class="v90-cs-list">
                  <li>Kiểm tra tai nghe, âm lượng và vị trí phím <strong>Tab / Highlight</strong> trên màn hình CD-IELTS.</li>
                  <li>Thở chậm 3 nhịp <strong>4–4–4</strong> để hạ nhịp tim trước khi nghe câu ví dụ Listening Part 1.</li>
                  <li>Tối trước thi: <strong>tắt nạp từ mới</strong>, chỉ đọc lướt Sổ lỗi cá nhân và ngủ đủ 7–8 tiếng.</li>
                </ul>
              </div>
            </div>
          </section>`;

        return `
          <div class="space-y-5">
            <div class="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3.5">
              <div>
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">Chương 06 • Trước giờ thi 24h &amp; Tra cứu công cụ</span>
                <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">Cheat-sheet 1 trang &amp; Bách khoa tính năng học</h3>
                <p class="hb-prose text-slate-600 mt-1">Xem nhanh bộ quy tắc vàng trước khi vào phòng thi, hoặc mở danh mục tra cứu toàn bộ công cụ trên ứng dụng bên dưới.</p>
              </div>
            </div>

            ${cheatSheet24hHtml}

            <details class="v88-hb-fold v90-feat-fold rounded-2xl border p-3.5 sm:p-4">
              <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="text-sm font-extrabold text-slate-900">🧭 Bách khoa Tính năng học (${FEATURES_CATALOG_V795.length} công cụ trên app)</div>
                  <div class="text-xs text-slate-500 mt-0.5">Mở khi bạn muốn tra cứu công dụng từng phòng học theo Lộ trình &amp; Kỹ năng.</div>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-extrabold">Hiển thị ${filtered.length}/${FEATURES_CATALOG_V795.length} ▾</span>
              </summary>
              <div class="mt-4 space-y-4">
            <div class="v89-filter-card rounded-2xl border border-slate-200 bg-white p-3 sm:p-3.5 space-y-2.5">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[11px] font-extrabold text-slate-500 mr-1">Lộ trình:</span>
                ${Object.entries(tierLabels).map(([k, lbl]) => `
                  <button type="button" data-hb-ftier="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${hbFeatTierFilter === k ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'hb-subtab-idle bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">${esc(lbl)}</button>
                `).join('')}
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[11px] font-extrabold text-slate-500 mr-1">Kỹ năng:</span>
                ${Object.entries(skillLabels).map(([k, lbl]) => `
                  <button type="button" data-hb-fskill="${k}" class="px-2.5 py-1 rounded-xl text-[11px] font-extrabold border transition-colors ${hbFeatSkillFilter === k ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'hb-subtab-idle bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">${esc(lbl)}</button>
                `).join('')}
              </div>
            </div>

            ${filtered.length ? `
              <div class="grid grid-cols-1 xl:grid-cols-2 gap-4">
                ${filtered.map(f => {
                  const isAdminHb = Boolean((window.appState && window.appState.adminUnlockedAllV799) || document.body.classList.contains('admin-unlocked-all') || (function(){ try { return localStorage.getItem('ielts_admin_unlocked_all_v799') === '1'; } catch(e) { return false; } })());
                  const unlocked = isAdminHb || f.tier === 'core' || tierOrder[curTier] >= tierOrder[f.tier];
                  const tierBadge = f.tier === 'foundation'
                    ? 'bg-emerald-100 text-emerald-900'
                    : f.tier === 'bridge'
                      ? 'bg-sky-100 text-sky-900'
                      : f.tier === 'full'
                        ? 'bg-indigo-100 text-indigo-900'
                        : 'bg-amber-100 text-amber-900';
                  return `
                    <div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3.5 shadow-2xs">
                      <div class="space-y-2.5">
                        <div class="flex flex-wrap items-center justify-between gap-1.5">
                          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${tierBadge}">${esc(tierLabels[f.tier])}</span>
                          <span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold ${unlocked ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600 border border-slate-200'}">${unlocked ? '✓ Đang mở sẵn' : '🔒 Mở ở ' + (f.tier === 'bridge' ? 'Cầu nối' : 'Toàn phần')}</span>
                        </div>
                        <div>
                          <h4 class="text-sm sm:text-base font-extrabold text-slate-900">${esc(f.name)}</h4>
                          <p class="text-xs font-semibold text-indigo-700 mt-0.5">${esc(f.subtitle)}</p>
                        </div>
                        <div class="rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-3 text-xs text-emerald-950 leading-relaxed">
                          <strong>Ưu điểm khi học:</strong> ${esc(f.benefit)}
                        </div>
                        <p class="text-xs text-slate-600"><strong>🕒 Khi nào nên dùng:</strong> ${esc(f.when)}</p>
                      </div>
                      <div class="flex flex-wrap gap-2 pt-2.5 border-t border-slate-100">
                        <button type="button" data-hb-go="${f.action}" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition-colors">${esc(f.cta)}</button>
                        ${f.cta2 ? `<button type="button" data-hb-go="${f.action2}" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors">${esc(f.cta2)}</button>` : ''}
                      </div>
                    </div>`;
                }).join('')}
              </div>`
            : '<div class="rounded-2xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-500">Không có tính năng nào khớp cả 2 bộ lọc này — hãy chọn "Tất cả" để xem đầy đủ.</div>'}
              </div>
            </details>
          </div>`;
      }

      function renderHandbookV72(opts) {
        const tabEl = document.getElementById('tab-handbook');
        const root = document.getElementById('handbookRootV72');
        if (!root) return;
        if (tabEl) {
          tabEl.classList.remove('hb-fs-sm', 'hb-fs-md', 'hb-fs-lg');
          tabEl.classList.add('hb-fs-' + hbFontSize);
        }

        const st = getSt();
        const stageInfo = detectLearnerStage(st);
        const srsCount = Object.keys(st.vocabSrs || {}).length;
        const dueSrs = getDueSrsCountReal(st);
        const openErrors = Array.isArray(st.errorLog) ? st.errorLog.filter(e => e && !e.resolved).length : 0;
        const b1 = getB1GateLive();
        const tgtBands = st.targetBands || { L: 7.5, R: 8.0, W: 7.0, S: 7.0 };
        const tgtOverall = Math.round(((Number(tgtBands.L||0)+Number(tgtBands.R||0)+Number(tgtBands.W||0)+Number(tgtBands.S||0))/4)*2)/2;
        const curStageObj = STAGES.find(s => s.id === stageInfo.id) || STAGES[0];

        let bodyHtml = '';
        if (hbSubTab === 'all') {
          bodyHtml = [renderRoadmapTab(stageInfo), renderDailyTab(stageInfo), renderSkillsTab(stageInfo), renderMockTab(stageInfo), renderTrapsTab(), renderFeaturesTab()].join('<div class="border-t-2 border-dashed border-slate-200 my-8"></div>');
        } else if (hbSubTab === 'roadmap') bodyHtml = renderRoadmapTab(stageInfo);
        else if (hbSubTab === 'daily') bodyHtml = renderDailyTab(stageInfo);
        else if (hbSubTab === 'skills') bodyHtml = renderSkillsTab(stageInfo);
        else if (hbSubTab === 'mock') bodyHtml = renderMockTab(stageInfo);
        else if (hbSubTab === 'features') bodyHtml = renderFeaturesTab();
        else bodyHtml = renderTrapsTab();

        const chIdx = HB_CHAPTERS.findIndex(c => c.id === hbSubTab);
        const curChMeta = HB_CHAPTERS[chIdx];
        const pagerHtml = hbSubTab === 'all' ? '' : `
          <div id="handbookPagerBar" class="flex items-center justify-between gap-3 pt-4 border-t border-slate-200">
            <button type="button" id="hbPrevChBtn" ${chIdx <= 0 ? 'disabled' : ''} class="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">← Chương trước</button>
            <span class="text-xs font-bold text-slate-500">Chương ${chIdx + 1} / ${HB_CHAPTERS.length}${curChMeta ? ' • ' + esc(curChMeta.short) : ''}</span>
            <button type="button" id="hbNextChBtn" ${chIdx < 0 || chIdx >= HB_CHAPTERS.length - 1 ? 'disabled' : ''} class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed">Chương tiếp theo →</button>
          </div>`;

        const errAlertHtml = openErrors >= 3 ? `
          <div class="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-rose-900">
            <span>🔥 <strong>Gợi ý từ Sổ lỗi:</strong> Bạn đang có <strong>${openErrors} lỗi chưa xử lý</strong> — nên mở Heatmap P2 trước khi luyện đề mới.</span>
            <button type="button" data-hb-go="pro_heatmap" class="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-extrabold shrink-0">Mở Heatmap P2 →</button>
          </div>` : '';

        root.innerHTML = `
          <!-- Compact Editorial Masthead -->
          <div class="v89-hb-hero rounded-2xl p-4 sm:p-6">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
              <div class="space-y-1.5 max-w-2xl">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="v89-hb-badge">Cẩm nang Tự học Hệ thống</span>
                  <span class="v89-hb-gate-badge ${b1.passed ? 'is-passed' : ''}">${b1.passed ? '✓ Đã qua B1 Gate' : 'B1 Gate: ' + b1.pct + '%'}</span>
                </div>
                <h2 class="v89-hb-hero-title text-lg sm:text-2xl font-extrabold tracking-tight">Từ mất gốc đến IELTS 7.5–8.0+ trên IELTS Mastery Studio</h2>
                <p class="v89-hb-hero-sub text-xs sm:text-sm">Lộ trình 3 Tầng (~200h thực hành trên app · ~530h tổng tự học) • 1.939 từ SM-2 • 39 chuyên đề Ngữ pháp • 6 Full Listening + 12 Full Mock CD-IELTS.</p>
              </div>
              <div class="flex flex-wrap items-center gap-2 shrink-0">
                <div class="v89-hb-scope-wrap inline-flex rounded-xl p-1 gap-1">
                  <button type="button" data-hb-scope="current" class="v89-hb-scope-btn ${hbTierScope === 'current' ? 'is-active' : ''}">Tầng của bạn</button>
                  <button type="button" data-hb-scope="all" class="v89-hb-scope-btn ${hbTierScope === 'all' ? 'is-active' : ''}">Toàn bộ 0→8.0+</button>
                </div>
                <button type="button" data-hb-go="${curStageObj.ctaAction}" class="v89-hb-cta-primary px-4 py-2 rounded-xl text-xs font-extrabold transition-colors">Học theo chặng của bạn →</button>
                <button type="button" data-hb-go="srs" class="v89-hb-cta-secondary px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors">Ôn SRS (${dueSrs})</button>
              </div>
            </div>
          </div>

          ${errAlertHtml}

          <!-- Mobile Sticky Chapter Bar (< lg) -->
          <div class="lg:hidden sticky top-16 z-20 bg-white/95 backdrop-blur border border-slate-200 rounded-2xl p-2 shadow-sm">
            <div class="flex flex-wrap items-center gap-1.5">
              ${HB_CHAPTERS.map(c => `
                <button type="button" data-hb-tab="${c.id}" class="px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border transition-colors ${hbSubTab === c.id ? 'bg-indigo-600 text-white border-indigo-600' : 'hb-subtab-idle bg-white text-slate-700 border-slate-200'}">${c.num}. ${esc(c.short)}</button>
              `).join('')}
              <button type="button" data-hb-tab="all" class="px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border transition-colors ${hbSubTab === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'hb-subtab-idle bg-white text-slate-700 border-slate-200'}">Tất cả</button>
            </div>
          </div>

          <!-- 2-Column Scientific Docs Layout -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <!-- Left Sticky Sidebar (Desktop) -->
            <aside class="hidden lg:block lg:col-span-3 sticky top-20 space-y-4">
              <div class="rounded-2xl bg-white border border-slate-200 p-3 space-y-1 shadow-2xs">
                <div class="px-2.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Mục lục Cẩm nang</div>
                ${HB_CHAPTERS.map(c => `
                  <button type="button" data-hb-tab="${c.id}" class="hb-toc-item w-full text-left px-3 py-2.5 rounded-xl flex items-start gap-2.5 ${hbSubTab === c.id ? 'is-active' : 'text-slate-700 hover:bg-slate-50'}">
                    <span class="font-mono text-[11px] font-extrabold mt-0.5 ${hbSubTab === c.id ? 'text-indigo-600' : 'text-slate-400'}">${c.num}</span>
                    <span class="min-w-0">
                      <span class="block text-xs font-bold leading-snug">${esc(c.short)}</span>
                      <span class="block text-[11px] text-slate-500 font-normal truncate mt-0.5">${esc(c.sub)}</span>
                    </span>
                  </button>`).join('')}
                <div class="pt-1.5 mt-1 border-t border-slate-100">
                  <button type="button" data-hb-tab="all" class="w-full px-3 py-2 rounded-xl text-xs font-extrabold text-center transition-colors ${hbSubTab === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}">Xem toàn bộ ${HB_CHAPTERS.length} chương</button>
                </div>
              </div>

              <!-- Live Learner Snapshot Card -->
              <div class="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 text-xs">
                <div class="flex items-center justify-between">
                  <span class="font-extrabold text-slate-900">Hồ sơ của bạn</span>
                  <span class="font-mono font-extrabold text-indigo-700">${(!st.hasAssessedBands && stageInfo.id === 'foundation') ? '<4.5 → 4.5' : (stageInfo.overall.toFixed(1) + ' → ' + tgtOverall.toFixed(1))}</span>
                </div>
                <div class="space-y-1.5">
                  <div class="flex justify-between text-[11px]"><span class="text-slate-500">Chặng hiện tại</span><strong class="text-emerald-700">${esc(stageInfo.label)}</strong></div>
                  <div class="flex justify-between text-[11px]"><span class="text-slate-500">SRS SM-2</span><strong class="font-mono text-slate-800">${srsCount} từ (${dueSrs} đến hạn)</strong></div>
                  <div class="flex justify-between text-[11px]"><span class="text-slate-500">Sổ lỗi mở</span><strong class="font-mono ${openErrors > 0 ? 'text-rose-600' : 'text-emerald-700'}">${openErrors} lỗi</strong></div>
                </div>
                <div class="space-y-1 pt-2 border-t border-slate-100">
                  <div class="flex justify-between text-[11px]">
                    <span class="font-bold text-slate-600">Tiến độ B1 Gate</span>
                    <span class="font-mono font-bold text-indigo-700">${b1.pct}%</span>
                  </div>
                  <div class="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div class="h-full bg-indigo-600 rounded-full" style="width:${Math.max(4, b1.pct)}%"></div>
                  </div>
                  <p class="text-[10.5px] text-slate-500 leading-snug">${esc(b1.summary)}</p>
                </div>
                <!-- Reading Comfort Font Size Toggle -->
                <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span class="text-[11px] font-bold text-slate-500">Cỡ chữ đọc</span>
                  <div class="inline-flex rounded-lg bg-slate-100 p-0.5 gap-0.5">
                    ${[['sm','A-'],['md','A'],['lg','A+']].map(([sz, lbl]) => `
                      <button type="button" data-hb-fs="${sz}" class="px-2 py-0.5 rounded-md text-[11px] font-extrabold ${hbFontSize === sz ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-800'}">${lbl}</button>
                    `).join('')}
                  </div>
                </div>
              </div>
            </aside>

            <!-- Right Reading Canvas -->
            <div class="lg:col-span-9 space-y-6 min-w-0">
              ${bodyHtml}
              ${pagerHtml}
            </div>
          </div>
        `;

        root.querySelectorAll('[data-hb-tab]').forEach(btn => {
          btn.addEventListener('click', () => {
            hbSubTab = btn.getAttribute('data-hb-tab') || 'roadmap';
            renderHandbookV72({ scrollTop: false });
          });
        });
        root.querySelectorAll('[data-hb-daily]').forEach(btn => {
          btn.addEventListener('click', () => {
            hbDailyMode = btn.getAttribute('data-hb-daily') || '90';
            renderHandbookV72();
          });
        });
        root.querySelectorAll('[data-hb-sk]').forEach(btn => {
          btn.addEventListener('click', () => {
            hbSkillFilter = btn.getAttribute('data-hb-sk') || 'all';
            renderHandbookV72();
          });
        });
        root.querySelectorAll('[data-hb-ftier]').forEach(btn => {
          btn.addEventListener('click', () => {
            hbFeatTierFilter = btn.getAttribute('data-hb-ftier') || 'all';
            renderHandbookV72();
          });
        });
        root.querySelectorAll('[data-hb-fskill]').forEach(btn => {
          btn.addEventListener('click', () => {
            hbFeatSkillFilter = btn.getAttribute('data-hb-fskill') || 'all';
            renderHandbookV72();
          });
        });
        root.querySelectorAll('[data-hb-fs]').forEach(btn => {
          btn.addEventListener('click', () => {
            hbFontSize = btn.getAttribute('data-hb-fs') || 'md';
            renderHandbookV72();
          });
        });
        root.querySelectorAll('[data-hb-scope]').forEach(btn => {
          btn.addEventListener('click', () => {
            hbTierScope = btn.getAttribute('data-hb-scope') || 'current';
            if (hbTierScope === 'current') hbFeatTierFilter = stageInfo.id;
            else hbFeatTierFilter = 'all';
            renderHandbookV72();
          });
        });
        root.querySelectorAll('[data-hb-go]').forEach(btn => {
          btn.addEventListener('click', () => runDeepLink(btn.getAttribute('data-hb-go')));
        });
        root.querySelector('#hbPrevChBtn')?.addEventListener('click', () => {
          const i = HB_CHAPTERS.findIndex(c => c.id === hbSubTab);
          if (i > 0) { hbSubTab = HB_CHAPTERS[i - 1].id; renderHandbookV72({ scrollTop: true }); }
        });
        root.querySelector('#hbNextChBtn')?.addEventListener('click', () => {
          const i = HB_CHAPTERS.findIndex(c => c.id === hbSubTab);
          if (i >= 0 && i < HB_CHAPTERS.length - 1) { hbSubTab = HB_CHAPTERS[i + 1].id; renderHandbookV72({ scrollTop: true }); }
        });

        if (opts && opts.scrollTop && typeof window.scrollTo === 'function') {
          try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
        }
      }

      window.renderHandbookV72 = renderHandbookV72;
      window.openHandbookFeaturesV795 = function (skillKey, tierKey) {
        hbSubTab = 'features';
        hbFeatSkillFilter = skillKey || 'all';
        hbFeatTierFilter = tierKey || 'all';
        if (typeof window.switchTab === 'function') window.switchTab('handbook');
        setTimeout(() => { renderHandbookV72({ scrollTop: true }); }, 60);
      };
      window.returnToHandbookV91 = function (ctx) {
        if (ctx && ctx.subTab) hbSubTab = ctx.subTab;
        if (ctx && ctx.skillFilter) hbSkillFilter = ctx.skillFilter;
        if (typeof window.hideHandbookReturnPillV91 === 'function') window.hideHandbookReturnPillV91();
        if (typeof window.switchTab === 'function') window.switchTab('handbook');
        setTimeout(() => {
          renderHandbookV72({ scrollTop: !(ctx && ctx.qtId) });
          if (ctx && ctx.qtId) {
            const card = document.querySelector('[data-v91-pb-card="' + String(ctx.qtId).replace(/"/g, '') + '"]');
            if (card) {
              try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
              card.classList.add('v91-pb-card-flash');
              setTimeout(() => card.classList.remove('v91-pb-card-flash'), 1600);
            }
          }
        }, 70);
      };
    })();
;

/* ==================== inline-core ==================== */
// ==================== V74.0: CHẾ ĐỘ NỀN TẢNG (MẤT GỐC / <4.5) — ĐƯỜNG RAY 8 CHẶNG + 15 BÀI NÓI A0–A2 + PROGRESSIVE DISCLOSURE ====================
(function initFoundationModeV728() {
  'use strict';
  if (window.__FOUNDATION_MODE_V728_BOOTED__) return;
  window.__FOUNDATION_MODE_V728_BOOTED__ = true;

  const LS_KEY = 'ielts_foundation_mode_v728';
  const GATE_THRESHOLD = 80;
  const HIDDEN_TABS = ['reading', 'writing', 'speaking', 'mocktest'];
  const STAGE0_GRAM_IDS = ['g0e', 'g0f', 'g0g', 'g0h', 'g0i', 'g0j', 'g0k', 'g0l', 'g0a', 'g0b', 'g0c', 'g0d'];

  // ==================== 15 BÀI NÓI SINH TỒN & SHADOWING A0 → A2 (V74.0) ====================
  const SPEAKING_A0_15_V74 = [
    {
      id: 'spka0-01', num: 1, level: 'A0', topic: 'Giới thiệu bản thân (Self-Introduction)',
      q1: 'What is your name and where are you from?', q1Vi: 'Bạn tên gì và đến từ đâu?',
      q2: 'What do you do every day?', q2Vi: 'Hằng ngày bạn làm công việc/học tập gì?',
      model: 'My name is Minh, and I am from Vietnam. I live in a small city with my family. Every day, I work in an office and study English for thirty minutes in the evening.',
      modelVi: 'Tôi tên là Minh và tôi đến từ Việt Nam. Tôi sống ở một thành phố nhỏ cùng gia đình. Mỗi ngày tôi làm việc ở văn phòng và học tiếng Anh 30 phút vào buổi tối.',
      ipaFocus: 'name /neɪm/ • from /frɒm/ • live /lɪv/ • thirty /ˈθɜːti/',
      vnTip: 'Bật rõ âm cuối /m/ trong "name", "from" và đặt đầu lưỡi giữa hai răng cho âm /θ/ trong "thirty" (tránh đọc thành "thơ-ti").'
    },
    {
      id: 'spka0-02', num: 2, level: 'A0', topic: 'Gia đình & Người thân (My Family)',
      q1: 'How many people are there in your family?', q1Vi: 'Gia đình bạn có bao nhiêu người?',
      q2: 'Who are you closest to in your family?', q2Vi: 'Bạn thân nhất với ai trong nhà?',
      model: 'There are four people in my family: my parents, my younger sister, and me. I am closest to my mother because she is very kind and always listens to me.',
      modelVi: 'Nhà tôi có 4 người: bố mẹ, em gái và tôi. Tôi thân nhất với mẹ vì mẹ rất tốt bụng và luôn lắng nghe tôi.',
      ipaFocus: 'parents /ˈpeərənts/ • closest /ˈkləʊsɪst/ • listens /ˈlɪsənz/',
      vnTip: 'Chú ý bật âm /s/ và /z/ ở số nhiều "parents" và động từ ngôi thứ 3 số ít "listens".'
    },
    {
      id: 'spka0-03', num: 3, level: 'A0', topic: 'Quê quán & Ngôi nhà (Hometown & Home)',
      q1: 'Do you live in a house or an apartment?', q1Vi: 'Bạn sống trong nhà riêng hay chung cư?',
      q2: 'What do you like most about your home?', q2Vi: 'Bạn thích điều gì nhất ở nhà mình?',
      model: 'I live in a small house near a local market. It has three rooms and a tiny garden in front. I like my bedroom best because it is quiet and bright.',
      modelVi: 'Tôi sống trong một ngôi nhà nhỏ gần chợ địa phương. Nhà có 3 phòng và một khu vườn nhỏ phía trước. Tôi thích phòng ngủ nhất vì nó yên tĩnh và sáng sủa.',
      ipaFocus: 'house /haʊs/ • quiet /ˈkwaɪət/ • bright /braɪt/',
      vnTip: 'Đọc đủ 2 âm tiết cho "quiet" (/ˈkwaɪ-ət/) và bật rõ âm /t/ cuối từ "bright".'
    },
    {
      id: 'spka0-04', num: 4, level: 'A0', topic: 'Thói quen buổi sáng (Morning Routine)',
      q1: 'What time do you usually wake up?', q1Vi: 'Bạn thường thức dậy lúc mấy giờ?',
      q2: 'What do you do after waking up?', q2Vi: 'Bạn làm gì sau khi thức dậy?',
      model: 'I usually wake up at six thirty in the morning. First, I brush my teeth and drink a glass of warm water. Then I eat a quick breakfast before leaving home.',
      modelVi: 'Tôi thường dậy lúc 6 giờ 30 sáng. Đầu tiên tôi đánh răng và uống một cốc nước ấm. Sau đó tôi ăn sáng nhanh trước khi rời nhà.',
      ipaFocus: 'usually /ˈjuːʒuəli/ • teeth /tiːθ/ • breakfast /ˈbrekfəst/',
      vnTip: 'Nối âm nhẹ "wake_up_at" và không đọc "breakfast" thành "brếch-phát" — âm thứ hai là /fəst/.'
    },
    {
      id: 'spka0-05', num: 5, level: 'A1', topic: 'Đồ ăn & Thức uống yêu thích (Food & Drink)',
      q1: 'What is your favorite food?', q1Vi: 'Món ăn yêu thích của bạn là gì?',
      q2: 'Do you prefer cooking at home or eating out?', q2Vi: 'Bạn thích tự nấu ăn hay ăn ngoài?',
      model: 'My favorite food is beef noodle soup because the broth is rich and tasty. I prefer cooking at home on weekdays since it is cheaper and healthier than eating out.',
      modelVi: 'Món tôi thích nhất là phở bò vì nước dùng đậm đà và ngon. Ngày thường tôi thích tự nấu ở nhà vì rẻ hơn và tốt cho sức khỏe hơn ăn ngoài.',
      ipaFocus: 'favorite /ˈfeɪvərɪt/ • prefer /prɪˈfɜː/ • healthier /ˈhelθiə/',
      vnTip: 'Nhấn trọng âm vào âm tiết 2 của "pre-FER" và bật âm /θ/ trong "healthier".'
    },
    {
      id: 'spka0-06', num: 6, level: 'A1', topic: 'Học tập & Công việc (Study & Work)',
      q1: 'Why are you learning English right now?', q1Vi: 'Tại sao hiện tại bạn lại học tiếng Anh?',
      q2: 'What part of English is the hardest for you?', q2Vi: 'Phần nào của tiếng Anh khó nhất với bạn?',
      model: 'I am learning English because I want to get a better job and study abroad in the future. For me, listening is the hardest part when native speakers talk very fast.',
      modelVi: 'Tôi đang học tiếng Anh vì muốn có công việc tốt hơn và du học trong tương lai. Với tôi, kỹ năng nghe là khó nhất khi người bản xứ nói rất nhanh.',
      ipaFocus: 'abroad /əˈbrɔːd/ • future /ˈfjuːtʃə/ • hardest /ˈhɑːdɪst/',
      vnTip: 'Đọc rõ âm /d/ cuối "abroad" và cụm phụ âm /st/ cuối "hardest", "fast".'
    },
    {
      id: 'spka0-07', num: 7, level: 'A1', topic: 'Sở thích cuối tuần (Weekend Hobbies)',
      q1: 'What do you often do in your free time?', q1Vi: 'Bạn thường làm gì vào thời gian rảnh?',
      q2: 'Do you spend weekends alone or with friends?', q2Vi: 'Cuối tuần bạn ở một mình hay đi cùng bạn bè?',
      model: 'In my free time, I love riding my bicycle in the park and listening to podcasts. On Sunday evenings, I often meet two close friends for coffee to relax.',
      modelVi: 'Vào thời gian rảnh, tôi thích đạp xe trong công viên và nghe podcast. Tối Chủ nhật tôi thường gặp hai người bạn thân uống cà phê để thư giãn.',
      ipaFocus: 'bicycle /ˈbaɪsɪkl/ • park /pɑːk/ • relax /rɪˈlæks/',
      vnTip: 'Bật rõ âm /ks/ ở cuối "relax" (tránh đọc thành "rì-lách").'
    },
    {
      id: 'spka0-08', num: 8, level: 'A1', topic: 'Thời tiết & Bốn mùa (Weather & Seasons)',
      q1: 'What kind of weather do you like best?', q1Vi: 'Bạn thích kiểu thời tiết nào nhất?',
      q2: 'How does the weather affect your mood?', q2Vi: 'Thời tiết ảnh hưởng thế nào đến tâm trạng bạn?',
      model: 'I love cool autumn weather when the sky is clear and the wind is gentle. Sunny and cool days make me feel energetic, while heavy rain makes me sleepy.',
      modelVi: 'Tôi thích thời tiết mùa thu mát mẻ khi trời trong và gió nhẹ. Những ngày nắng mát làm tôi thấy tràn đầy năng lượng, còn mưa lớn làm tôi buồn ngủ.',
      ipaFocus: 'autumn /ˈɔːtəm/ • weather /ˈweðə/ • energetic /ˌenəˈdʒetɪk/',
      vnTip: 'Chữ "n" trong "autumn" là âm câm (/ˈɔːtəm/); chú ý âm rung /ð/ trong "weather".'
    },
    {
      id: 'spka0-09', num: 9, level: 'A1', topic: 'Đi lại & Giao thông (Transport)',
      q1: 'How do you usually travel around your city?', q1Vi: 'Bạn thường di chuyển quanh thành phố bằng gì?',
      q2: 'Is traffic a problem where you live?', q2Vi: 'Giao thông nơi bạn sống có gặp vấn đề không?',
      model: 'I usually ride a motorbike to work because it is fast and convenient. However, traffic jams happen every afternoon around five o’clock, which can be quite stressful.',
      modelVi: 'Tôi thường đi xe máy đi làm vì nhanh và tiện. Tuy nhiên, tắc đường xảy ra mỗi chiều khoảng 5 giờ, điều đó khá căng thẳng.',
      ipaFocus: 'convenient /kənˈviːniənt/ • traffic /ˈtræfɪk/ • stressful /ˈstresfl/',
      vnTip: 'Nhấn âm tiết 2 của "con-VE-nient" và mở miệng rộng cho âm /æ/ trong "traffic".'
    },
    {
      id: 'spka0-10', num: 10, level: 'A1', topic: 'Mua sắm cơ bản (Shopping)',
      q1: 'Do you prefer shopping online or in stores?', q1Vi: 'Bạn thích mua sắm trực tuyến hay tại cửa hàng?',
      q2: 'What did you buy most recently?', q2Vi: 'Gần đây nhất bạn đã mua gì?',
      model: 'I prefer shopping online for books and clothes because it saves time and lets me compare prices easily. Last week, I bought a pair of running shoes on sale.',
      modelVi: 'Tôi thích mua sách và quần áo online vì tiết kiệm thời gian và dễ so sánh giá. Tuần trước tôi đã mua một đôi giày chạy bộ đang giảm giá.',
      ipaFocus: 'clothes /kləʊðz/ • compare /kəmˈpeə/ • bought /bɔːt/',
      vnTip: '"Clothes" chỉ có 1 âm tiết (/kləʊðz/), không đọc thành 2 âm tiết "clô-thít".'
    },
    {
      id: 'spka0-11', num: 11, level: 'A2', topic: 'Miêu tả một người bạn thân (A Close Friend)',
      q1: 'Who is your best friend and how did you meet?', q1Vi: 'Bạn thân nhất của bạn là ai và hai bạn gặp nhau thế nào?',
      q2: 'Why do you get along so well?', q2Vi: 'Tại sao hai bạn lại hợp nhau như vậy?',
      model: 'My best friend is Lan, and we met in high school five years ago. She is honest, cheerful, and always supports me during hard times. We get along well because we share similar goals.',
      modelVi: 'Bạn thân nhất của tôi là Lan, chúng tôi quen nhau từ cấp 3 cách đây 5 năm. Cô ấy trung thực, vui vẻ và luôn ủng hộ tôi lúc khó khăn. Chúng tôi hợp nhau vì có chung mục tiêu.',
      ipaFocus: 'honest /ˈɒnɪst/ • cheerful /ˈtʃɪəfl/ • similar /ˈsɪmɪlə/',
      vnTip: 'Chữ "h" trong "honest" là âm câm (/ˈɒnɪst/); nhấn âm 1 cho "SI-mi-lar".'
    },
    {
      id: 'spka0-12', num: 12, level: 'A2', topic: 'Một ngày đáng nhớ gần đây (Past Simple)',
      q1: 'Tell me about a nice day you had recently.', q1Vi: 'Hãy kể về một ngày vui gần đây của bạn.',
      q2: 'Why was that day special to you?', q2Vi: 'Tại sao ngày đó lại đặc biệt với bạn?',
      model: 'Last Saturday, I visited a quiet beach outside my town with two friends. We swam in the sea, took many photos, and ate fresh seafood together. It was special because I completely forgot about work stress.',
      modelVi: 'Thứ Bảy tuần trước tôi đi thăm một bãi biển yên tĩnh ngoài thị trấn cùng hai người bạn. Chúng tôi bơi, chụp ảnh và ăn hải sản tươi. Ngày đó đặc biệt vì tôi quên hẳn áp lực công việc.',
      ipaFocus: 'visited /ˈvɪzɪtɪd/ • beach /biːtʃ/ • completely /kəmˈpliːtli/',
      vnTip: 'Đuôi -ed của "visited" đọc rõ thành /ɪd/ và kéo dài âm /iː/ trong "beach".'
    },
    {
      id: 'spka0-13', num: 13, level: 'A2', topic: 'Kế hoạch cuối tuần tới (Future Plans)',
      q1: 'What are you going to do next weekend?', q1Vi: 'Cuối tuần tới bạn dự định làm gì?',
      q2: 'Do you like planning your days in advance?', q2Vi: 'Bạn có thích lên kế hoạch trước không?',
      model: 'Next weekend, I am going to clean my room and review all my English vocabulary notes. On Sunday morning, I plan to cook a big meal for my parents. Planning ahead helps me stay organized.',
      modelVi: 'Cuối tuần tới tôi sẽ dọn phòng và ôn toàn bộ ghi chú từ vựng tiếng Anh. Sáng Chủ nhật tôi định nấu một bữa ăn thịnh soạn cho bố mẹ. Lên kế hoạch trước giúp tôi sống ngăn nắp hơn.',
      ipaFocus: 'review /rɪˈvjuː/ • vocabulary /vəˈkæbjʊləri/ • organized /ˈɔːɡənaɪzd/',
      vnTip: 'Phân biệt âm /d/ cuối "organized" và nhấn âm tiết 2 trong "vo-CA-bu-la-ry".'
    },
    {
      id: 'spka0-14', num: 14, level: 'A2', topic: 'Điện thoại & Internet (Cầu nối IELTS Part 1)',
      q1: 'How often do you use your smartphone?', q1Vi: 'Bạn dùng điện thoại thông minh thường xuyên thế nào?',
      q2: 'What do you mainly use the internet for?', q2Vi: 'Bạn chủ yếu dùng Internet để làm gì?',
      model: 'I use my smartphone every day, mostly for messaging family and learning English on apps. Although the internet is very useful for finding information quickly, I try to put my phone away before bedtime.',
      modelVi: 'Tôi dùng điện thoại mỗi ngày, chủ yếu để nhắn tin cho gia đình và học tiếng Anh trên app. Dù Internet rất hữu ích để tìm thông tin nhanh, tôi cố cất điện thoại trước giờ đi ngủ.',
      ipaFocus: 'although /ɔːlˈðəʊ/ • useful /ˈjuːsfl/ • information /ˌɪnfəˈmeɪʃn/',
      vnTip: 'Dùng mệnh đề tương phản "Although..." là bước đệm trực tiếp lên IELTS Speaking Band 6.0+.'
    },
    {
      id: 'spka0-15', num: 15, level: 'A2', topic: 'Thói quen sống khỏe (Cầu nối IELTS Part 1–2)',
      q1: 'What do you do to stay healthy?', q1Vi: 'Bạn làm gì để giữ gìn sức khỏe?',
      q2: 'Is it easy to keep a healthy routine?', q2Vi: 'Có dễ duy trì thói quen sống khỏe không?',
      model: 'To stay healthy, I walk for thirty minutes every evening and eat plenty of green vegetables. It is not always easy when I feel tired after work, so I remind myself that small daily habits make a big difference.',
      modelVi: 'Để giữ sức khỏe, tôi đi bộ 30 phút mỗi tối và ăn nhiều rau xanh. Không phải lúc nào cũng dễ khi tôi mệt sau giờ làm, nên tôi tự nhắc rằng thói quen nhỏ mỗi ngày sẽ tạo khác biệt lớn.',
      ipaFocus: 'vegetables /ˈvedʒtəblz/ • habits /ˈhæbɪts/ • difference /ˈdɪfrəns/',
      vnTip: '"Vegetables" chỉ có 3 âm tiết (/ˈvedʒ-tə-blz/), không đọc thành 4 âm tiết "ve-ge-ta-bồ".'
    }
  ];
  window.SPEAKING_A0_15_V74 = SPEAKING_A0_15_V74;

  function getState() {
    return (typeof appState !== 'undefined' && appState) || window.appState || {};
  }

  function persistState() {
    try { if (typeof saveState === 'function') saveState(); } catch (e) {}
  }

  function ensureManualMap(st) {
    if (!st.foundationGateOverrides || typeof st.foundationGateOverrides !== 'object') {
      st.foundationGateOverrides = {};
    }
    return st.foundationGateOverrides;
  }

  function ensureSpeakingA0Map(st) {
    if (!st.v74SpeakingA0Done || typeof st.v74SpeakingA0Done !== 'object') {
      st.v74SpeakingA0Done = {};
    }
    return st.v74SpeakingA0Done;
  }

  function isFoundationModeOn() {
    try {
      const st = getState();
      if (typeof st.foundationMode === 'boolean') return st.foundationMode;
      let saved = null; try { saved = localStorage.getItem(LS_KEY); } catch (e) {}
      if (saved === '1') return true;
      if (saved === '0') return false;
      const track = String(st.roadmapTrack || '').toLowerCase();
      if (['starter', 'pre0a', 'pre0b', 'pre28w'].includes(track)) {
        const cb = st.currentBands || {};
        const vals = ['L', 'R', 'W', 'S'].map(k => Number(cb[k])).filter(n => Number.isFinite(n) && n > 0);
        const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 4.5;
        if (avg < 4.5) return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  function computeFoundationRailSteps() {
    const st = getState();
    const rawOverrides = ensureManualMap(st);
    const overrides = Object.assign({}, rawOverrides);
    const isAdminV7912 = Boolean(st.adminUnlockedAllV799)
      || (function () { try { return localStorage.getItem('ielts_admin_unlocked_all_v799') === '1'; } catch (e) { return false; } })()
      || (document.body && document.body.classList.contains('admin-unlocked-all'));
    if (isAdminV7912) {
      ['phonics', 'ipa', 'core800', 'dictation', 'readers', 'grammar0', 'grammarStage0', 'sentencePara', 'speakingA0'].forEach(k => {
        overrides[k] = true;
      });
    }
    // v79.0: xếp lớp 0B (hoặc vượt Tầng 1) → miễn Chặng 1–2, đường ray bắt đầu từ Core 800 (vẫn học lại được)
    const plcV79 = (st.v66Placement && typeof st.v66Placement === 'object') ? st.v66Placement : null;
    const exempt0BV79 = Boolean(plcV79 && (plcV79.trackId === 'pre0b' || plcV79.trackId === 'foundation')) && !st.placementExemptOffV79;

    // Step 1: Phonics (30 lessons)
    const phDoneObj = (st.v70A0 && st.v70A0.phonicsDone) || (st.v70Pre && st.v70Pre.phonicsDone) || st.phonicsDone || {};
    const phPassed = Object.values(phDoneObj).filter(v => (typeof v === 'number' ? v >= 66 : Boolean(v))).length;
    const phTotal = (typeof PHONICS_30_V70 !== 'undefined' && Array.isArray(PHONICS_30_V70) && PHONICS_30_V70.length) || 30;
    const phPctRaw = Math.min(100, Math.round((phPassed / phTotal) * 100));
    const phPct = (overrides.phonics || exempt0BV79) ? Math.max(80, phPctRaw) : phPctRaw;

    // Step 2: IPA 44 (6 groups)
    const ipaArr = Array.isArray(st.v66IpaDone) ? Array.from(new Set(st.v66IpaDone.filter(Boolean))) : [];
    const ipaTotal = (typeof IPA_GROUPS_V66 !== 'undefined' && Array.isArray(IPA_GROUPS_V66) && IPA_GROUPS_V66.length) || 6;
    const ipaPctRaw = Math.min(100, Math.round((ipaArr.length / ipaTotal) * 100));
    const ipaPct = (overrides.ipa || exempt0BV79) ? Math.max(80, ipaPctRaw) : ipaPctRaw;

    // Step 3: Core 800 (200-word milestone)
    const validCoreIds = (typeof CORE_800_WORDS_V58 !== 'undefined' && Array.isArray(CORE_800_WORDS_V58) && CORE_800_WORDS_V58.length)
      ? new Set(CORE_800_WORDS_V58.map(w => w && w.id).filter(Boolean))
      : null;
    const isCoreId = (id) => validCoreIds ? validCoreIds.has(id) : String(id).startsWith('c0-');
    const c800Set = new Set();
    if (st.vocabSrs && typeof st.vocabSrs === 'object') {
      Object.keys(st.vocabSrs).forEach(k => { if (st.vocabSrs[k] && isCoreId(k)) c800Set.add(k); });
    }
    if (st.vocabMastery && typeof st.vocabMastery === 'object') {
      Object.entries(st.vocabMastery).forEach(([k, v]) => { if (v && isCoreId(k)) c800Set.add(k); });
    }
    const coreTarget = 400; // v87.0 Sprint 2: Mốc 1 bắt buộc (Kho 800)
    const coreDone = c800Set.size;
    const corePctRaw = Math.min(100, Math.round((coreDone / coreTarget) * 100));
    const corePct = overrides.core800 ? Math.max(80, corePctRaw) : corePctRaw;

    // Step 4: Micro-Dictation (60 sentences)
    const dictArr = Array.isArray(st.v66DictationDone) ? Array.from(new Set(st.v66DictationDone.filter(Boolean))) : [];
    const dictTotal = (typeof MICRO_DICTATION_V66 !== 'undefined' && Array.isArray(MICRO_DICTATION_V66) && MICRO_DICTATION_V66.length) || 60;
    const dictPctRaw = Math.min(100, Math.round((dictArr.length / dictTotal) * 100));
    const dictPct = overrides.dictation ? Math.max(80, dictPctRaw) : dictPctRaw;

    // Step 5: Graded Readers (50 A1-A2 stories, 3 questions each -> 2/3 = 67% passes)
    const grDoneObj = (st.v70A0 && st.v70A0.readersDone) || (st.v70Pre && st.v70Pre.readersDone) || st.readersDone || {};
    const grPassed = Object.values(grDoneObj).filter(v => {
      if (v && typeof v === 'object') return Number(v.scorePct || 0) >= 66;
      if (typeof v === 'number') return v >= 66;
      return Boolean(v);
    }).length;
    const grTotal = (typeof GRADED_READERS_50_V70 !== 'undefined' && Array.isArray(GRADED_READERS_50_V70) && GRADED_READERS_50_V70.length) || 50;
    const grPctRaw = Math.min(100, Math.round((grPassed / grTotal) * 100));
    const grPct = overrides.readers ? Math.max(80, grPctRaw) : grPctRaw;

    // Step 6: Stage 0 Grammar (12 modules)
    const comp = (st.completedItems && typeof st.completedItems === 'object') ? st.completedItems : {};
    const gDone = (st.grammarDone && typeof st.grammarDone === 'object') ? st.grammarDone : {};
    const gScores = (st.grammarScores && typeof st.grammarScores === 'object') ? st.grammarScores : {};
    const gramModMap = {};
    if (typeof GRAMMAR_MODULES !== 'undefined' && Array.isArray(GRAMMAR_MODULES)) {
      GRAMMAR_MODULES.forEach(gm => { if (gm && gm.id) gramModMap[gm.id] = (Array.isArray(gm.questions) && gm.questions.length) ? gm.questions.length : 8; });
    }
    const gramDone = STAGE0_GRAM_IDS.filter(id => {
      if (Object.prototype.hasOwnProperty.call(gScores, id)) {
        const qTot = gramModMap[id] || 8;
        return (Number(gScores[id]) / qTot) >= 0.8;
      }
      return Boolean(gDone[id] || comp['grammar:' + id] || comp[id]);
    }).length;
    const gramPctRaw = Math.min(100, Math.round((gramDone / STAGE0_GRAM_IDS.length) * 100));
    const gramPct = overrides.grammar0 ? Math.max(80, gramPctRaw) : gramPctRaw;

    // Step 7: Sentence Builder (24) + Paragraph Lab (12) = 36 writing-foundation tasks
    const bldArr = Array.isArray(st.v66BuilderDone) ? Array.from(new Set(st.v66BuilderDone.filter(Boolean))) : [];
    const paraObj = (st.v70A0 && st.v70A0.paragraphsDone) || {};
    const paraPassed = Object.values(paraObj).filter(p => p && Boolean(p.passed)).length;
    const bldTotal = 24;
    const paraTotal = (typeof PARAGRAPH_LAB_V70 !== 'undefined' && Array.isArray(PARAGRAPH_LAB_V70) && PARAGRAPH_LAB_V70.length) || 12;
    const writeA0Done = Math.min(bldTotal, bldArr.length) + Math.min(paraTotal, paraPassed);
    const writeA0Total = bldTotal + paraTotal;
    const writeA0PctRaw = Math.min(100, Math.round((writeA0Done / writeA0Total) * 100));
    const writeA0Pct = overrides.sentencePara ? Math.max(80, writeA0PctRaw) : writeA0PctRaw;

    // Step 8: Speaking A0-A2 (15 survival speaking lessons)
    const spkMap = ensureSpeakingA0Map(st);
    const spkDone = SPEAKING_A0_15_V74.filter(item => Boolean(spkMap[item.id])).length;
    const spkTotal = SPEAKING_A0_15_V74.length;
    const spkPctRaw = Math.min(100, Math.round((spkDone / spkTotal) * 100));
    const spkPct = overrides.speakingA0 ? Math.max(80, spkPctRaw) : spkPctRaw;

    const rawSteps = [
      {
        key: 'phonics', num: 1,
        title: 'Phonics — Giải mã Âm & Chữ',
        subtitle: exempt0BV79 ? 'Đã miễn theo kết quả xếp lớp 0B — đường ray bắt đầu từ Core 800 (vẫn có thể học lại để ôn)' : '30 quy tắc đánh vần + sửa bẫy phát âm người Việt',
        exemptV79: exempt0BV79,
        progressText: (exempt0BV79 ? 'Đã miễn (xếp lớp 0B) • ' : '') + phPassed + '/' + phTotal + ' bài',
        pct: phPct, actionLabel: 'Học Phonics ngay'
      },
      {
        key: 'ipa', num: 2,
        title: '44 Âm IPA — Chuẩn hóa Khẩu hình',
        subtitle: exempt0BV79 ? 'Đã miễn theo kết quả xếp lớp 0B — có thể luyện lại bất cứ lúc nào' : '6 nhóm nguyên âm & phụ âm nền tảng để nghe nói rõ âm cuối',
        exemptV79: exempt0BV79,
        progressText: (exempt0BV79 ? 'Đã miễn (xếp lớp 0B) • ' : '') + ipaArr.length + '/' + ipaTotal + ' nhóm',
        pct: ipaPct, actionLabel: 'Luyện 44 âm IPA'
      },
      {
        key: 'core800', num: 3,
        title: 'Core 800 — Từ vựng Cốt lõi A1–A2',
        subtitle: 'Core 800 theo 2 mốc: Mốc 1 bắt buộc ≥ 400 từ (cổng 80%) → Mốc 2 hoàn thiện 800 từ kèm SRS',
        progressText: coreDone + '/400 từ Mốc 1 (Kho 800 • Mốc 2: 800 từ)',
        pct: corePct, actionLabel: 'Mở Từ vựng Chặng 0'
      },
      {
        key: 'dictation', num: 4,
        title: 'Micro-Dictation — Nghe chép Câu ngắn',
        subtitle: '60 câu luyện bắt âm cuối /s, t, d/ và nối âm tự nhiên',
        progressText: dictArr.length + '/' + dictTotal + ' câu',
        pct: dictPct, actionLabel: 'Chép chính tả ngay'
      },
      {
        key: 'readers', num: 5,
        title: 'Graded Readers — Đọc hiểu Phân bậc A1–A2',
        subtitle: '50 truyện ngắn 65–125 từ rèn thói quen đọc hiểu không dịch từng chữ',
        progressText: grPassed + '/' + grTotal + ' bài',
        pct: grPct, actionLabel: 'Đọc Graded Readers'
      },
      {
        key: 'grammar0', num: 6,
        title: 'Stage 0 Grammar — 12 Chuyên đề Xây gốc',
        subtitle: 'To be, phủ định/câu hỏi, 5 mẫu câu đơn, 6 thì cốt lõi & liên từ',
        progressText: gramDone + '/' + STAGE0_GRAM_IDS.length + ' chuyên đề',
        pct: gramPct, actionLabel: 'Học Ngữ pháp Chặng 0'
      },
      {
        key: 'sentencePara', num: 7,
        title: 'Sentence Builder & Paragraph Lab — Ghép câu → Viết đoạn',
        subtitle: '24 bài xếp câu chuẩn SVO + 12 bài viết đoạn 50–120 từ có khung gợi ý',
        progressText: bldArr.length + '/24 câu • ' + paraPassed + '/' + paraTotal + ' đoạn',
        pct: writeA0Pct,
        actionLabel: 'Mở Sentence Builder',
        secondaryKey: 'paragraphLab',
        secondaryLabel: 'Mở Paragraph Lab'
      },
      {
        key: 'speakingA0', num: 8,
        title: 'Speaking A0–A2 — 15 Bài Nói Sinh tồn & Nói đuổi (Shadowing)',
        subtitle: '15 chủ đề phản xạ 2–3 câu có nghe mẫu, ghi âm tự kiểm tra & bẫy âm Việt',
        progressText: spkDone + '/' + spkTotal + ' bài nói',
        pct: spkPct, actionLabel: 'Luyện Nói A0–A2'
      }
    ];

    // v87.0 Sprint 2: Tính 4 Cụm Xoắn Ốc (Spiral Blocks) thay cho khóa cứng tuyến tính 1-1
    const capPct = (val, target) => Math.min(100, Math.round((Math.min(val, target) / Math.max(1, target)) * 100));
    const avgPcts = (arr) => Math.round(arr.reduce((a, b) => a + b, 0) / Math.max(1, arr.length));

    const b1PctRaw = avgPcts([
      exempt0BV79 ? 100 : capPct(phPassed, 10),
      exempt0BV79 ? 100 : capPct(ipaArr.length, 3),
      capPct(coreDone, 100),
      capPct(dictArr.length, 15),
      capPct(spkDone, 3)
    ]);
    const b1Pct = isAdminV7912 ? 100 : b1PctRaw;
    const b1Passed = b1Pct >= 75 || exempt0BV79;

    const b2PctRaw = avgPcts([
      exempt0BV79 ? 100 : capPct(phPassed, 20),
      exempt0BV79 ? 100 : capPct(ipaArr.length, 6),
      capPct(coreDone, 220),
      capPct(grPassed, 15),
      capPct(gramDone, 6),
      capPct(spkDone, 7)
    ]);
    const b2Pct = isAdminV7912 ? 100 : b2PctRaw;
    const b2Unlocked = b1Passed || isAdminV7912;
    const b2Passed = b2Unlocked && b2Pct >= 75;

    const b3PctRaw = avgPcts([
      exempt0BV79 ? 100 : capPct(phPassed, 24),
      capPct(coreDone, 320),
      capPct(dictArr.length, 40),
      capPct(grPassed, 30),
      capPct(gramDone, 10),
      capPct(bldArr.length, 16),
      capPct(spkDone, 11)
    ]);
    const b3Pct = isAdminV7912 ? 100 : b3PctRaw;
    const b3Unlocked = b2Passed || isAdminV7912;
    const b3Passed = b3Unlocked && b3Pct >= 80;

    const b4PctRaw = avgPcts([
      capPct(coreDone, 400),
      capPct(dictArr.length, 48),
      capPct(grPassed, 40),
      capPct(gramDone, 10),
      capPct(paraPassed, 10),
      capPct(spkDone, 12)
    ]);
    const b4Pct = isAdminV7912 ? 100 : b4PctRaw;
    const b4Unlocked = b3Passed || isAdminV7912;
    const b4Passed = b4Unlocked && b4Pct >= 80;

    const spiralBlocks = [
      {
        id: 'spiral1', num: 1, cefr: 'A0 → A1-', title: 'Cụm 1: Mở tai & Âm gốc', gate: 75,
        desc: 'Phonics 1–10 • 3 nhóm IPA • Core 100 từ • 15 Dictation • 3 Bài Nói A0',
        pct: b1Pct, unlocked: true, passed: b1Passed,
        keys: ['phonics', 'ipa', 'core800', 'dictation', 'speakingA0']
      },
      {
        id: 'spiral2', num: 2, cefr: 'A1', title: 'Cụm 2: Ghép câu & Đọc ngắn', gate: 75,
        desc: 'Phonics 11–20 • 6 nhóm IPA • Core 220 từ • 15 Readers A1 • 6 Ngữ pháp Chặng 0 • 7 Nói A1',
        pct: b2Pct, unlocked: b2Unlocked, passed: b2Passed,
        keys: ['readers', 'grammar0', 'core800', 'speakingA0']
      },
      {
        id: 'spiral3', num: 3, cefr: 'A1 → A2', title: 'Cụm 3: Phản xạ & Đoạn văn', gate: 80,
        desc: 'Phonics 24/30 • Core 320 từ • 40 Dictation • 30 Readers • 10 Ngữ pháp • 16 Sentence Builder • 11 Nói',
        pct: b3Pct, unlocked: b3Unlocked, passed: b3Passed,
        keys: ['sentencePara', 'readers', 'dictation', 'grammar0']
      },
      {
        id: 'spiral4', num: 4, cefr: 'A2 → B1', title: 'Cụm 4: Chốt cổng B1 Gate', gate: 80,
        desc: 'Core 400 từ Mốc 1 • 48 Dictation • 40 Readers • 10 Paragraph Lab (≥120t) • 12 Nói A0–A2',
        pct: b4Pct, unlocked: b4Unlocked, passed: b4Passed,
        keys: ['core800', 'sentencePara', 'readers', 'speakingA0']
      }
    ];
    window.__lastFoundationSpiralBlocksV87 = spiralBlocks;

    const blockUnlockByKey = {
      phonics: true,
      ipa: true,
      core800: true,
      dictation: true,
      speakingA0: true,
      readers: b2Unlocked || Boolean(overrides.readers),
      grammar0: b2Unlocked || Boolean(overrides.grammar0),
      sentencePara: b3Unlocked || Boolean(overrides.sentencePara)
    };
    const spiralTagByKey = {
      phonics: 'Cụm 1', ipa: 'Cụm 1', core800: 'Cụm 1→4', dictation: 'Cụm 1→4',
      speakingA0: 'Cụm 1→4', readers: 'Cụm 2→4', grammar0: 'Cụm 2→4', sentencePara: 'Cụm 3→4'
    };

    return rawSteps.map((step) => {
      const unlocked = Boolean(isAdminV7912 || blockUnlockByKey[step.key]);
      const passed = step.pct >= GATE_THRESHOLD;
      return Object.assign({}, step, { unlocked, passed, spiralTag: spiralTagByKey[step.key] || 'Cụm 1' });
    });
  }

  // ==================== MODAL 15 BÀI NÓI A0–A2 (V74.0) ====================
  let activeSpkA0Idx = 0;
  let spkA0RenderSeq = 0;
  let spkA0Recorder = null;
  let spkA0Chunks = [];
  let spkA0BlobUrl = null;
  let spkA0Stream = null;
  let spkA0MicPending = false;

  function clearSpkA0BlobUrl() {
    if (spkA0BlobUrl) {
      try { URL.revokeObjectURL(spkA0BlobUrl); } catch (e) {}
      spkA0BlobUrl = null;
    }
  }

  function stopSpkA0AudioAndRec(resetAudio) {
    spkA0RenderSeq++;
    spkA0MicPending = false;
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    try {
      if (spkA0Recorder && spkA0Recorder.state !== 'inactive') spkA0Recorder.stop();
    } catch (e) {}
    try {
      if (spkA0Stream) {
        spkA0Stream.getTracks().forEach(t => t.stop());
        spkA0Stream = null;
      }
    } catch (e) {}
    if (resetAudio) clearSpkA0BlobUrl();
  }

  function speakA0Text(text, rate) {
    try {
      if (!('speechSynthesis' in window)) {
        if (typeof showToast === 'function') showToast('Trình duyệt không hỗ trợ đọc mẫu TTS.', 'warn');
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB';
      u.rate = rate || 0.92;
      const voices = window.speechSynthesis.getVoices() || [];
      const enVoice = voices.find(v => /en-GB|en_GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
      if (enVoice) u.voice = enVoice;
      (window.safeSpeakUtteranceV843 ? window.safeSpeakUtteranceV843(u) : window.speechSynthesis.speak(u));
    } catch (e) {}
  }

  function escA0(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function openSpeakingA0StudioV74(startIdx) {
    if (typeof startIdx === 'number' && startIdx >= 0 && startIdx < SPEAKING_A0_15_V74.length) {
      activeSpkA0Idx = startIdx;
    } else {
      const st = getState();
      const map = ensureSpeakingA0Map(st);
      const firstUndone = SPEAKING_A0_15_V74.findIndex(x => !map[x.id]);
      if (firstUndone >= 0) activeSpkA0Idx = firstUndone;
    }

    let modal = document.getElementById('speakingA0ModalV74');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'speakingA0ModalV74';
      modal.className = 'fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm hidden overflow-y-auto p-3 sm:p-6';
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSpeakingA0StudioV74();
      });
    }
    modal.classList.remove('hidden');
    renderSpeakingA0StudioV74();
  }

  function closeSpeakingA0StudioV74() {
    stopSpkA0AudioAndRec(true);
    const modal = document.getElementById('speakingA0ModalV74');
    if (modal) modal.classList.add('hidden');
    renderFoundationRailV728();
  }

  function renderSpeakingA0StudioV74() {
    const modal = document.getElementById('speakingA0ModalV74');
    if (!modal) return;
    const st = getState();
    const doneMap = ensureSpeakingA0Map(st);
    const cur = SPEAKING_A0_15_V74[activeSpkA0Idx] || SPEAKING_A0_15_V74[0];
    const doneCount = SPEAKING_A0_15_V74.filter(x => Boolean(doneMap[x.id])).length;
    const isCurDone = Boolean(doneMap[cur.id]);

    const optionsHtml = SPEAKING_A0_15_V74.map((item, idx) =>
      '<option value="' + idx + '"' + (idx === activeSpkA0Idx ? ' selected' : '') + '>' +
      'Bài ' + item.num + ' [' + item.level + '] ' + escA0(item.topic) + (doneMap[item.id] ? ' ✓' : '') +
      '</option>'
    ).join('');

    modal.innerHTML =
      '<div class="spk-a0-panel max-w-3xl mx-auto my-4 rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">' +
        '<div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 bg-emerald-50/60">' +
          '<div>' +
            '<div class="flex items-center gap-2">' +
              '<span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-600 text-white">CHẶNG 8 • SPEAKING A0–A2</span>' +
              '<span class="text-xs font-bold text-emerald-900">Đã xong: ' + doneCount + '/15 bài</span>' +
            '</div>' +
            '<h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-1">15 Bài Nói Sinh tồn &amp; Shadowing cho Người Mất gốc</h3>' +
          '</div>' +
          '<button type="button" id="closeSpkA0ModalBtnV74" class="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">✕ Đóng</button>' +
        '</div>' +
        '<div class="p-5 space-y-4">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<select id="spkA0SelectV74" class="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800">' + optionsHtml + '</select>' +
            '<button type="button" id="spkA0PrevBtnV74" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700">← Trước</button>' +
            '<button type="button" id="spkA0NextBtnV74" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700">Sau →</button>' +
          '</div>' +

          '<div class="spk-a0-card rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">' +
            '<p class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Bước 1 • Nghe câu hỏi phản xạ (' + escA0(cur.level) + ')</p>' +
            '<div class="space-y-1.5 text-sm">' +
              '<p class="font-bold text-slate-900">1. ' + escA0(cur.q1) + ' <span class="font-normal text-slate-500">(' + escA0(cur.q1Vi) + ')</span></p>' +
              '<p class="font-bold text-slate-900">2. ' + escA0(cur.q2) + ' <span class="font-normal text-slate-500">(' + escA0(cur.q2Vi) + ')</span></p>' +
            '</div>' +
            '<button type="button" id="spkA0PlayQBtnV74" class="mt-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold">🔊 Nghe giám khảo hỏi</button>' +
          '</div>' +

          '<div class="spk-a0-card rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2.5">' +
            '<p class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">Bước 2 • Nghe mẫu &amp; Nói nhại (Shadowing 3 lần)</p>' +
            '<p class="text-base leading-relaxed font-semibold text-slate-900">' + escA0(cur.model) + '</p>' +
            '<p class="text-xs text-slate-600">' + escA0(cur.modelVi) + '</p>' +
            '<div class="flex flex-wrap items-center gap-2 pt-1">' +
              '<button type="button" id="spkA0PlaySlowBtnV74" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">🐢 Nghe chậm (0.78x)</button>' +
              '<button type="button" id="spkA0PlayNormBtnV74" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">🔊 Nghe chuẩn (0.95x)</button>' +
              '<button type="button" id="spkA0StopTtsBtnV74" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700">⏹ Dừng</button>' +
            '</div>' +
            '<div class="pt-2 border-t border-emerald-200/70 text-xs space-y-1">' +
              '<p class="font-mono text-emerald-900"><strong>IPA trọng điểm:</strong> ' + escA0(cur.ipaFocus) + '</p>' +
              '<p class="text-amber-900"><strong>⚠️ Bẫy phát âm người Việt:</strong> ' + escA0(cur.vnTip) + '</p>' +
            '</div>' +
          '</div>' +

          '<div class="spk-a0-card rounded-xl border border-slate-200 bg-white p-4 space-y-3">' +
            '<p class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Bước 3 • Tự ghi âm 15–30 giây &amp; Nghe lại đối chiếu</p>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<button type="button" id="spkA0RecBtnV74" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">🎙 Bắt đầu ghi âm</button>' +
              '<span id="spkA0RecStatusV74" class="text-xs font-semibold text-slate-500">Nhấn ghi âm, nói theo mẫu rồi nghe lại để sửa âm cuối.</span>' +
            '</div>' +
            '<audio id="spkA0PlaybackV74" controls playsinline class="w-full h-9' + (spkA0BlobUrl ? '' : ' hidden') + '"' + (spkA0BlobUrl ? ' src="' + spkA0BlobUrl + '"' : '') + '></audio>' +
            '<div id="spkA0SttHostV757" class="pt-1"></div>' +
            '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">' +
              '<span class="text-xs font-semibold ' + (isCurDone ? 'text-emerald-700' : 'text-slate-500') + '">' +
                (isCurDone ? '✓ Bạn đã hoàn thành bài nói này.' : 'Mẹo: Đọc to rõ âm cuối ít nhất 2 lượt trước khi đánh dấu hoàn thành.') +
              '</span>' +
              '<button type="button" id="spkA0MarkDoneBtnV74" class="px-4 py-2 rounded-xl text-xs font-extrabold ' + (isCurDone ? 'bg-slate-200 text-slate-800 hover:bg-slate-300' : 'bg-emerald-600 hover:bg-emerald-700 text-white') + '">' +
                (isCurDone ? 'Đã xong (Bấm để bỏ đánh dấu)' : '✓ Hoàn thành bài nói này') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('closeSpkA0ModalBtnV74').addEventListener('click', closeSpeakingA0StudioV74);
    document.getElementById('spkA0SelectV74').addEventListener('change', (e) => {
      stopSpkA0AudioAndRec(true);
      activeSpkA0Idx = Number(e.target.value) || 0;
      renderSpeakingA0StudioV74();
    });
    document.getElementById('spkA0PrevBtnV74').addEventListener('click', () => {
      stopSpkA0AudioAndRec(true);
      activeSpkA0Idx = (activeSpkA0Idx - 1 + SPEAKING_A0_15_V74.length) % SPEAKING_A0_15_V74.length;
      renderSpeakingA0StudioV74();
    });
    document.getElementById('spkA0NextBtnV74').addEventListener('click', () => {
      stopSpkA0AudioAndRec(true);
      activeSpkA0Idx = (activeSpkA0Idx + 1) % SPEAKING_A0_15_V74.length;
      renderSpeakingA0StudioV74();
    });
    document.getElementById('spkA0PlayQBtnV74').addEventListener('click', () => speakA0Text(cur.q1 + ' ... ' + cur.q2, 0.9));
    document.getElementById('spkA0PlaySlowBtnV74').addEventListener('click', () => speakA0Text(cur.model, 0.78));
    document.getElementById('spkA0PlayNormBtnV74').addEventListener('click', () => speakA0Text(cur.model, 0.95));
    document.getElementById('spkA0StopTtsBtnV74').addEventListener('click', () => { try { window.speechSynthesis.cancel(); } catch (e) {} });
    if (window.PronunciationSttV757 && typeof window.PronunciationSttV757.mount === 'function') {
      window.PronunciationSttV757.mount('spkA0SttHostV757', {
        kind: 'speakingA0',
        itemId: cur.id,
        targetText: cur.model,
        label: 'Chấm phát âm tự động Offline (So khớp từng từ mẫu)',
        vnHint: cur.vnTip || ''
      });
    }

    const recBtn = document.getElementById('spkA0RecBtnV74');
    const recStatus = document.getElementById('spkA0RecStatusV74');
    const audioEl = document.getElementById('spkA0PlaybackV74');
    recBtn.addEventListener('click', async () => {
      if (spkA0Recorder && spkA0Recorder.state === 'recording') {
        spkA0Recorder.stop();
        return;
      }
      if (spkA0MicPending) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        recStatus.textContent = 'Trình duyệt không hỗ trợ ghi âm micro — bạn vẫn có thể đọc to và tự kiểm tra theo IPA.';
        return;
      }
      spkA0MicPending = true;
      recBtn.disabled = true;
      let localStream = null;
      try {
        const mySeq = spkA0RenderSeq;
        localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        spkA0MicPending = false;
        if (document.body.contains(recBtn)) recBtn.disabled = false;
        if (mySeq !== spkA0RenderSeq) {
          try { localStream.getTracks().forEach(t => t.stop()); } catch (e) {}
          return;
        }
        spkA0Stream = localStream;
        spkA0Chunks = [];
        const canCheckMime = typeof MediaRecorder.isTypeSupported === 'function';
        const mime = canCheckMime
          ? (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : (MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : ''))
          : '';
        spkA0Recorder = mime ? new MediaRecorder(spkA0Stream, { mimeType: mime }) : new MediaRecorder(spkA0Stream);
        spkA0Recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) spkA0Chunks.push(ev.data); };
        spkA0Recorder.onstop = () => {
          try { if (spkA0Stream) { spkA0Stream.getTracks().forEach(t => t.stop()); spkA0Stream = null; } } catch (e) {}
          if (mySeq !== spkA0RenderSeq) return;
          if (spkA0Chunks.length) {
            const finalMime = (spkA0Recorder && spkA0Recorder.mimeType) || mime || 'audio/mp4';
            const blob = new Blob(spkA0Chunks, { type: finalMime });
            if (blob.size >= 100) {
              clearSpkA0BlobUrl();
              spkA0BlobUrl = URL.createObjectURL(blob);
              if (audioEl && document.body.contains(audioEl)) {
                audioEl.src = spkA0BlobUrl;
                audioEl.load();
                audioEl.classList.remove('hidden');
              }
            }
          }
          if (document.body.contains(recBtn)) recBtn.textContent = '🎙 Ghi âm lại';
          if (document.body.contains(recStatus)) recStatus.textContent = 'Đã lưu bản ghi! Hãy bấm Play để nghe lại và kiểm tra âm cuối.';
        };
        try { spkA0Recorder.start(1000); } catch (_) { spkA0Recorder.start(); }
        recBtn.textContent = '⏹ Dừng ghi âm';
        recStatus.textContent = 'Đang ghi âm... Hãy nói chậm, rõ và đầy đủ 2–3 câu.';
      } catch (err) {
        spkA0MicPending = false;
        if (document.body.contains(recBtn)) recBtn.disabled = false;
        if (localStream) { try { localStream.getTracks().forEach(t => t.stop()); } catch (e) {} }
        if (spkA0Stream === localStream) spkA0Stream = null;
        if (document.body.contains(recStatus)) recStatus.textContent = 'Không truy cập được micro (hãy cấp quyền micro hoặc luyện đọc to trực tiếp).';
      }
    });

    document.getElementById('spkA0MarkDoneBtnV74').addEventListener('click', () => {
      stopSpkA0AudioAndRec(false);
      const s = getState();
      const map = ensureSpeakingA0Map(s);
      if (map[cur.id]) {
        delete map[cur.id];
      } else {
        map[cur.id] = { doneAt: Date.now(), level: cur.level };
        if (!s.v74SpeakingA0XpAwarded || typeof s.v74SpeakingA0XpAwarded !== 'object') s.v74SpeakingA0XpAwarded = {};
        if (!s.v74SpeakingA0XpAwarded[cur.id]) {
          s.v74SpeakingA0XpAwarded[cur.id] = true;
          if (typeof awardUniqueCompletion === 'function') {
            try { awardUniqueCompletion('spka0:' + cur.id, 15, 'Hoàn thành bài nói A0–A2 #' + cur.num, false); } catch (e) {}
          } else if (typeof addXp === 'function') {
            try { addXp(15); } catch (e) {}
          }
        }
      }
      persistState();
      renderSpeakingA0StudioV74();
      renderFoundationRailV728();
    });
  }
  window.openSpeakingA0StudioV74 = openSpeakingA0StudioV74;

  // ==================== ĐỒNG BỘ PROGRESSIVE DISCLOSURE TRONG TAB VOCAB & LISTENING ====================
  function ensureFoundationTabNotices() {
    const vocabSec = document.getElementById('tab-vocab');
    if (vocabSec && !document.getElementById('fmodeVocabNoticeV74')) {
      const bar = document.createElement('div');
      bar.id = 'fmodeVocabNoticeV74';
      bar.className = 'fmode-tab-notice-v74 items-center justify-between gap-2 flex-wrap rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs text-emerald-900 mb-3';
      bar.innerHTML = '<span>🌱 <strong>Chế độ Nền tảng đang bật:</strong> Đã ẩn các phân khu B1–8.5+ (AWL, Word Family, Nominalization, Paraphrase, Nâng Band) để bạn tập trung vào <strong>Core 800 &amp; Ôn SRS</strong>.</span>' +
        '<button type="button" data-fmode-unlock-all="1" class="px-2.5 py-1 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 font-bold hover:bg-amber-100 whitespace-nowrap">📝 Mở khóa sớm (Mini-Test 10 câu)</button>';
      vocabSec.prepend(bar);
    }

    const listenSec = document.getElementById('tab-listening');
    if (listenSec && !document.getElementById('fmodeListenNoticeV74')) {
      const bar = document.createElement('div');
      bar.id = 'fmodeListenNoticeV74';
      bar.className = 'fmode-tab-notice-v74 items-center justify-between gap-2 flex-wrap rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs text-emerald-900 mb-3';
      bar.innerHTML = '<span>🌱 <strong>Chế độ Nền tảng đang bật:</strong> Đã ẩn đề thi học thuật, Full Test 40 câu &amp; Lộ trình 7.5 để bạn tập trung vào <strong>Chép chính tả &amp; Phản xạ Section 1</strong>.</span>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          '<button type="button" id="fmodeOpenMicroDictBtnV74" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 whitespace-nowrap">Mở 60 câu Micro-Dictation →</button>' +
          '<button type="button" data-fmode-unlock-all="1" class="px-2.5 py-1 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 font-bold hover:bg-amber-100 whitespace-nowrap">📝 Mở khóa sớm (Mini-Test 10 câu)</button>' +
        '</div>';
      listenSec.prepend(bar);
      const mdBtn = document.getElementById('fmodeOpenMicroDictBtnV74');
      if (mdBtn) mdBtn.addEventListener('click', () => {
        if (typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('dictation');
      });
    }

    document.querySelectorAll('[data-fmode-unlock-all="1"]').forEach(btn => {
      if (btn.dataset.boundV74) return;
      btn.dataset.boundV74 = '1';
      btn.addEventListener('click', () => {
        if (typeof window.requestTierChangeV75 === 'function') {
          window.requestTierChangeV75('bridge');
        } else if (typeof showToast === 'function') {
          showToast('Hãy hoàn thành cổng ≥ 80% hoặc làm Mini-Test 10 câu trên Tổng quan để mở khóa sớm.', 'info');
        }
      });
    });
  }

  function syncBeginnerSafeSubViews() {
    if (!isFoundationModeOn()) return;
    ensureFoundationTabNotices();

    // 1. Vocab tab: if user is on an advanced/hidden panel, switch safely to Core 800
    try {
      const cardsPanel = document.getElementById('vocabCardsView');
      const corePanel = document.getElementById('vocabCore800Panel');
      const learnedPanel = document.getElementById('vocabLearnedPanel');
      const dictPanel = document.getElementById('vocabDictationView');
      const fillPanel = document.getElementById('vocabFillView');
      const srsPanel = document.getElementById('vocabSrsActiveRecallPanel');
      const anyAllowedVisible = [cardsPanel, corePanel, learnedPanel, dictPanel, fillPanel, srsPanel]
        .some(el => el && !el.classList.contains('hidden'));
      if (!anyAllowedVisible) {
        const banksGrpBtn = document.querySelector('#vocabNavContainer [data-vgrp="banks"]');
        if (banksGrpBtn) banksGrpBtn.click();
        const cardsBtn = document.getElementById('vocabModeCardsBtn');
        if (cardsBtn) cardsBtn.click();
      }
    } catch (e) {}

    // 2. Listening tab: keep v75 Dictation quick bar visible and ensure a beginner-safe panel is active
    try {
      const dictPanel = document.getElementById('listeningDictationPanel');
      const s1Panel = document.getElementById('listeningS1DrillPanel');
      const sentDictPanel = document.getElementById('listeningSentenceDictationPanel');
      const anyListenAllowed = [dictPanel, s1Panel, sentDictPanel]
        .some(el => el && !el.classList.contains('hidden'));
      const quickBar = document.getElementById('listeningV75DictQuickBar');
      if (!anyListenAllowed) {
        if (typeof window.activateListenSubTabV75 === 'function') {
          window.activateListenSubTabV75('dictation');
        } else {
          const dBtn = document.getElementById('listenModeDictationBtn');
          const s1Btn = document.getElementById('listenModeS1DrillBtn');
          if (dBtn) dBtn.click();
          else if (s1Btn) s1Btn.click();
        }
      } else if (quickBar && quickBar.classList.contains('hidden')) {
        quickBar.classList.remove('hidden');
      }
    } catch (e) {}
  }

  async function launchFoundationStep(key) {
    if (key === 'phonics') {
      if (window.PreIeltsBridgeV70 && typeof window.PreIeltsBridgeV70.open === 'function') {
        window.PreIeltsBridgeV70.open('phonics');
        return;
      }
    }
    if (key === 'ipa') {
      if (typeof window.openPreIeltsHubV66 === 'function') {
        window.openPreIeltsHubV66('ipa');
        return;
      }
    }
    if (key === 'core800') {
      try {
        if (typeof switchTab === 'function') switchTab('vocab');
        if (window.IeltsLazyLoader && typeof window.IeltsLazyLoader.loadSkillChunk === 'function') {
          await window.IeltsLazyLoader.loadSkillChunk('vocab');
        }
        if (typeof activeVocabLevel !== 'undefined') activeVocabLevel = 'stage0';
        if (typeof rebuildVocabQueue === 'function') rebuildVocabQueue();
        if (typeof renderVocabLevelFilters === 'function') renderVocabLevelFilters();
        if (typeof renderVocabCard === 'function') renderVocabCard();
        if (typeof renderVocabList === 'function') renderVocabList();
        const coreBtn = document.getElementById('vocabModeCore800Btn');
        if (coreBtn) coreBtn.click();
        setTimeout(syncBeginnerSafeSubViews, 80);
      } catch (e) {}
      return;
    }
    if (key === 'dictation') {
      if (typeof window.openPreIeltsHubV66 === 'function') {
        window.openPreIeltsHubV66('dictation');
        return;
      }
    }
    if (key === 'readers') {
      if (window.PreIeltsBridgeV70 && typeof window.PreIeltsBridgeV70.open === 'function') {
        window.PreIeltsBridgeV70.open('readers');
        return;
      }
    }
    if (key === 'grammar0') {
      try {
        if (typeof switchTab === 'function') switchTab('grammar');
        if (window.IeltsLazyLoader && typeof window.IeltsLazyLoader.loadSkillChunk === 'function') {
          await window.IeltsLazyLoader.loadSkillChunk('grammar');
        }
        const g0Btn = document.querySelector('#grammarLevelFilters [data-gstage="stage0"]');
        if (g0Btn) g0Btn.click();
      } catch (e) {}
      return;
    }
    if (key === 'sentencePara') {
      if (typeof window.openPreIeltsHubV66 === 'function') {
        window.openPreIeltsHubV66('builder');
        return;
      }
    }
    if (key === 'paragraphLab') {
      if (window.PreIeltsBridgeV70 && typeof window.PreIeltsBridgeV70.open === 'function') {
        window.PreIeltsBridgeV70.open('paragraph');
        return;
      }
    }
    if (key === 'speakingA0') {
      openSpeakingA0StudioV74();
      return;
    }
  }

  function renderFoundationRailV728() {
    const dash = document.getElementById('tab-dashboard');
    if (!dash) return;

    let rail = document.getElementById('foundationRailV728');
    const active = isFoundationModeOn();

    const subBar = document.getElementById('dashSubTabsBar');
    if (subBar) {
      let toggleBtn = document.getElementById('toggleFoundationModeBtnV728');
      if (!toggleBtn) {
        toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.id = 'toggleFoundationModeBtnV728';
        toggleBtn.className = 'px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border transition-all whitespace-nowrap';
        toggleBtn.addEventListener('click', () => {
          setFoundationModeV728(!isFoundationModeOn(), { silent: false });
        });
        subBar.appendChild(toggleBtn);
      }
      if (active) {
        toggleBtn.textContent = '🌱 Chế độ Nền tảng: ĐANG BẬT';
        toggleBtn.className = 'px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition-all whitespace-nowrap';
      } else {
        toggleBtn.textContent = '🌱 Bật Chế độ Nền tảng (<4.5)';
        toggleBtn.className = 'px-2.5 py-1.5 rounded-lg text-[11px] font-bold border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-800 transition-all whitespace-nowrap';
      }
    }

    if (!active) {
      if (rail) rail.classList.add('hidden');
      return;
    }

    if (!rail) {
      rail = document.createElement('section');
      rail.id = 'foundationRailV728';
      rail.className = 'rounded-2xl border-2 border-emerald-200 bg-white p-4 sm:p-5 shadow-sm space-y-4';
      const anchor = document.getElementById('dashSubTabsBar');
      if (anchor && anchor.nextSibling) {
        dash.insertBefore(rail, anchor.nextSibling);
      } else {
        dash.prepend(rail);
      }
    }
    rail.classList.remove('hidden');

    const steps = computeFoundationRailSteps();
    const totalSteps = steps.length;
    const passedCount = steps.filter(s => s.passed).length;
    const totalPct = Math.round(steps.reduce((acc, s) => acc + (s.passed ? 100 : Math.min(99, Math.round((s.pct / GATE_THRESHOLD) * 100))), 0) / totalSteps);
    const allPassed = passedCount === totalSteps;
    const nextStep = steps.find(s => s.unlocked && !s.passed) || steps[totalSteps - 1];

    function buildStepCardHtml(s) {
      const statusBadge = s.passed
        ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800">✓ Đạt cổng ≥ 80%</span>'
        : (s.unlocked
          ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-100 text-indigo-800">▶ Đang mở</span>'
          : '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 text-slate-600">🔒 Mở ở ' + (s.spiralTag || 'Cụm sau') + '</span>');

      const cardCls = s.passed
        ? 'frail-step-card rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-2.5'
        : (s.unlocked
          ? 'frail-step-card rounded-xl border-2 border-indigo-300 bg-white p-3.5 space-y-2.5 shadow-sm'
          : 'frail-step-card frail-locked rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2.5 opacity-80');

      const barColor = s.passed ? 'bg-emerald-500' : (s.unlocked ? 'bg-indigo-600' : 'bg-slate-300');

      const secondaryBtn = (s.unlocked && s.secondaryKey && s.secondaryLabel)
        ? '<button type="button" data-frail-open="' + s.secondaryKey + '" class="px-2.5 py-1.5 rounded-lg border border-indigo-300 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-900 text-xs font-extrabold transition-all">' + s.secondaryLabel + ' →</button>'
        : '';

      const actionArea = s.unlocked
        ? '<div class="flex flex-wrap items-center gap-2 pt-1">' +
            '<button type="button" data-frail-open="' + s.key + '" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition-all">' + s.actionLabel + ' →</button>' +
            secondaryBtn +
            (!s.passed ? '<button type="button" data-frail-pass="' + s.key + '" data-frail-title="' + escA0(s.title) + '" class="px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-extrabold transition-all" title="Làm Mini-Test 10 câu (đạt ≥ 8/10) để mở khóa sớm chặng tiếp theo">📝 Mở khóa sớm (Mini-Test 10 câu)</button>' : '') +
          '</div>'
        : '<p class="text-[11px] font-semibold text-slate-500 pt-1">Đạt ngưỡng cụm trước để mở khóa nhóm học phần <strong>' + (s.spiralTag || 'tiếp theo') + '</strong>.</p>';

      return '<div class="' + cardCls + '">' +
        '<div class="flex items-start justify-between gap-2">' +
          '<div class="flex items-center gap-2.5">' +
            '<span class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold ' + (s.passed ? 'bg-emerald-600 text-white' : (s.unlocked ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600')) + '">' + s.num + '</span>' +
            '<div>' +
              '<h3 class="text-xs sm:text-sm font-extrabold text-slate-900">' + s.title + '</h3>' +
              '<p class="text-[11px] text-slate-500">' + s.subtitle + '</p>' +
            '</div>' +
          '</div>' +
          ((s.exemptV79 && s.passed) ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-sky-100 text-sky-800">✓ Đã miễn (xếp lớp 0B)</span>' : statusBadge) +
        '</div>' +
        '<div class="space-y-1">' +
          '<div class="flex items-center justify-between text-[11px] font-bold text-slate-600">' +
            '<span>Tiến độ: ' + s.progressText + '</span>' +
            '<span>' + s.pct + '% / 80%</span>' +
          '</div>' +
          '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">' +
            '<div class="h-full rounded-full transition-all ' + barColor + '" style="width:' + s.pct + '%"></div>' +
          '</div>' +
        '</div>' +
        actionArea +
      '</div>';
    }

    const activeSteps = steps.filter(s => s.unlocked || s.passed);
    const lockedSteps = steps.filter(s => !s.unlocked && !s.passed);
    const isDay1Fresh = passedCount === 0 && totalPct < 15;

    const day1HeroHtml = isDay1Fresh
      ? '<div id="foundationDay1HeroV756" class="rounded-2xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-indigo-50/70 p-4 sm:p-5 space-y-3 shadow-xs">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold">✨ BÀI HỌC ĐẦU TIÊN • CHỈ MẤT 3–5 PHÚT</span>' +
            '<span class="text-[11px] font-bold text-emerald-800">Tiến độ Chặng 1: ' + nextStep.progressText + ' (' + nextStep.pct + '% / 80%)</span>' +
          '</div>' +
          '<div class="space-y-1">' +
            '<h3 class="text-base sm:text-lg font-extrabold text-slate-900">Chặng ' + nextStep.num + ': ' + escA0(nextStep.title) + '</h3>' +
            '<p class="text-xs sm:text-sm text-slate-600 leading-relaxed">Nghe giọng đọc chuẩn, nhại theo khẩu hình và hoàn thành 1 bài đầu tiên để nhận <strong>+10 XP</strong> &amp; mở chuỗi học tập — không cần học hết 8 chặng hôm nay!</p>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2.5 pt-0.5">' +
            '<button type="button" id="frailDay1StartBtnV756" data-frail-open="' + nextStep.key + '" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all">▶ Bắt đầu Bài 1 ngay (3 phút)</button>' +
            '<button type="button" data-frail-pass="' + nextStep.key + '" data-frail-title="' + escA0(nextStep.title) + '" class="px-3 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-extrabold transition-all" title="Đã biết phát âm cơ bản? Làm Mini-Test 10 câu (≥8/10) để nhảy sang Chặng 2">📝 Đã biết? Test bỏ qua Chặng 1</button>' +
          '</div>' +
        '</div>'
      : '';

    const activeGridCls = activeSteps.length === 1 ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 md:grid-cols-2 gap-3';
    // On Day 1 Fresh with only Step 1 unlocked, Day 1 Hero already serves as the single clean Step 1 card (avoiding 3x duplicate buttons!)
    const activeStepsHtml = (isDay1Fresh && activeSteps.length === 1)
      ? ''
      : '<div class="' + activeGridCls + '">' + activeSteps.map(buildStepCardHtml).join('') + '</div>';

    const lockedStepsHtml = lockedSteps.length > 0
      ? '<details id="frailLockedStepsDetailsV756" class="rounded-xl border border-slate-200 bg-slate-50/70 p-3"' + (window.__frailLockedOpenV756 ? ' open' : '') + '>' +
          '<summary class="flex items-center justify-between gap-2 text-xs font-extrabold text-slate-700 select-none">' +
                        '<span>🔒 Xem trước ' + lockedSteps.length + ' chặng tiếp theo (Chặng ' + lockedSteps[0].num + ' → ' + totalSteps + ' • tự mở khi đạt ≥ 80%)' + (lockedSteps.some(s => s.pct > 0) ? ' <em class="not-italic ml-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px]">+' + lockedSteps.filter(s => s.pct > 0).length + ' chặng đã làm trước</em>' : '') + '</span>' +
            '<span class="v756-locked-chevron inline-block transition-transform text-slate-400">▼</span>' +
          '</summary>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">' + lockedSteps.map(buildStepCardHtml).join('') + '</div>' +
        '</details>'
      : '';

    const graduationHtml = allPassed
      ? '<div class="p-3.5 rounded-xl bg-emerald-600 text-white flex flex-wrap items-center justify-between gap-3">' +
          '<div>' +
            '<p class="text-sm font-extrabold">🎓 Chúc mừng! Bạn đã vượt Cổng Nền tảng (' + totalSteps + '/' + totalSteps + ' chặng ≥ 80%)</p>' +
            '<p class="text-xs text-emerald-100">Bạn đã đủ gốc Nghe–Nói–Đọc–Viết sơ cấp (≈ A2–B1). Bước tiếp theo là Chế độ Cầu nối: mở Reading &amp; Listening Học thuật trước; Writing, Speaking rồi Thi thử sẽ mở dần khi bạn đạt mốc điểm.</p>' +
          '</div>' +
          '<button type="button" id="frailGraduateUnlockBtn" class="px-3.5 py-2 rounded-xl bg-white text-emerald-900 text-xs font-extrabold hover:bg-emerald-50">Chuyển sang Chế độ Cầu nối 4.5–6.5 →</button>' +
        '</div>'
      : '';

    const quickToolsHtml =
      '<div data-frail-quicktools="1" class="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">' +
        '<span class="font-bold text-slate-500 mr-1">Lối tắt Chặng 0:</span>' +
        '<button type="button" data-frail-open="readers" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 font-bold text-slate-700">📖 Graded Readers (50 bài)</button>' +
        '<button type="button" data-frail-open="speakingA0" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 font-bold text-slate-700">🗣️ 15 Bài Nói A0–A2</button>' +
        '<button type="button" data-frail-open="dictation" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 font-bold text-slate-700">🎧 60 Câu Micro-Dictation</button>' +
      '</div>';

    rail.innerHTML =
      '<div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">' +
        '<div class="space-y-1">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800">🌱 CHẾ ĐỘ NỀN TẢNG v76 • MẤT GỐC / &lt;4.5</span>' +
            '<span class="text-xs font-bold text-slate-500">Đã ẩn 4 tab nâng cao để chống ngợp</span>' +
          '</div>' +
          '<h2 class="text-base sm:text-lg font-extrabold text-slate-900">Đường ray Xoắn ốc 4 Cụm Xây gốc (8 Học phần • Cổng B1 Gate ≥ 80%)</h2>' +
          '<p class="text-xs text-slate-600 hidden sm:block">Học xoắn ốc đồng bộ Âm–Từ–Nghe–Đọc–Nói theo <strong>4 Cụm (A0 → A1 → A2 → B1)</strong> thay vì phải cày xong 100% từng môn mới được mở môn tiếp theo.</p>' +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          (!isDay1Fresh ? (allPassed
            ? '<button type="button" id="frailContinueNextBtn" data-frail-graduate="1" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm">🎓 Hoàn thành Nền tảng → Lên Cầu nối</button>'
            : '<button type="button" id="frailContinueNextBtn" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm">Học tiếp Chặng ' + nextStep.num + ' →</button>') : '') +
          '<button type="button" id="frailOpenMapBtnV79" class="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[11px] font-extrabold" title="Xem bản đồ quỹ giờ 0 → 8.0+ trong Cẩm nang">🧭 Bản đồ 0 → 8.0+</button>' +
          (!isDay1Fresh ? '<button type="button" id="frailDisableBtn" class="px-2.5 py-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-extrabold">🌉 Lên Cầu nối sớm (Mini-Test)</button>' : '') +
        '</div>' +
      '</div>' +
      (() => {
        const blocks = window.__lastFoundationSpiralBlocksV87 || [];
        if (!blocks.length) return '';
        return '<div id="foundationSpiralBlocksV87" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">' +
          blocks.map(b => {
            const cls = b.passed
              ? 'border-emerald-300 bg-emerald-50/60'
              : (b.unlocked ? 'border-2 border-indigo-300 bg-indigo-50/40 shadow-2xs' : 'border-slate-200 bg-slate-50/70 opacity-75');
            const badge = b.passed
              ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">✓ Đạt</span>'
              : (b.unlocked ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-800">▶ Đang mở</span>' : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-600">🔒 Khóa</span>');
            const barCls = b.passed ? 'bg-emerald-500' : (b.unlocked ? 'bg-indigo-600' : 'bg-slate-300');
            return '<div class="rounded-xl border ' + cls + ' p-3 space-y-1.5">' +
              '<div class="flex items-center justify-between gap-1">' +
                '<span class="font-mono text-[10px] font-extrabold text-indigo-700">' + b.cefr + '</span>' + badge +
              '</div>' +
              '<div class="text-xs font-extrabold text-slate-900">' + b.title + '</div>' +
              '<p class="text-[11px] text-slate-600 leading-snug">' + b.desc + '</p>' +
              '<div class="space-y-1 pt-0.5">' +
                '<div class="flex justify-between text-[10.5px] font-bold text-slate-600"><span>Tiến độ cụm</span><span>' + b.pct + '% / ' + b.gate + '%</span></div>' +
                '<div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full rounded-full ' + barCls + '" style="width:' + b.pct + '%"></div></div>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';
      })() +
      day1HeroHtml +
      '<div class="space-y-1.5">' +
        '<div class="flex items-center justify-between text-xs font-bold text-slate-700">' +
          '<span>Tổng tiến độ Đường ray Nền tảng: <strong>' + passedCount + '/' + totalSteps + ' chặng đạt cổng ≥ 80%</strong></span>' +
          '<span class="text-emerald-700">' + totalPct + '%</span>' +
        '</div>' +
        '<div class="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">' +
          '<div class="h-full rounded-full bg-emerald-500 transition-all" style="width:' + totalPct + '%"></div>' +
        '</div>' +
      '</div>' +
      graduationHtml +
      activeStepsHtml +
      lockedStepsHtml +
      quickToolsHtml;

    rail.querySelectorAll('[data-frail-open]').forEach(btn => {
      const keyV79 = btn.dataset.frailOpen === 'paragraphLab' ? 'sentencePara' : btn.dataset.frailOpen;
      const stepV79 = steps.find(x => x.key === keyV79);
      if (stepV79 && !stepV79.unlocked && btn.closest('[data-frail-quicktools]')) {
        btn.classList.add('opacity-60');
        btn.textContent = '🔒 ' + btn.textContent.replace(/^[^A-Za-zÀ-ỹ0-9]+/, '');
      }
      btn.addEventListener('click', () => {
        if (stepV79 && !stepV79.unlocked) {
          if (typeof showToast === 'function') showToast('🔒 Chặng ' + stepV79.num + ' đang khóa — hãy đạt ≥ 80% ở Chặng ' + (stepV79.num - 1) + ' (hoặc làm Mini-Test mở khóa sớm) trước nhé.', 'info');
          return;
        }
        launchFoundationStep(btn.dataset.frailOpen);
      });
    });
    rail.querySelectorAll('[data-frail-pass]').forEach(btn => {
      btn.addEventListener('click', () => {
        const stepKey = btn.dataset.frailPass;
        const stepTitle = btn.dataset.frailTitle || ('Chặng ' + stepKey);
        if (typeof window.openMiniUnlockTestV75 === 'function') {
          window.openMiniUnlockTestV75(stepKey, 'Mở khóa sớm: ' + stepTitle, function () {
            const s = getState();
            const ov = ensureManualMap(s);
            ov[stepKey] = true;
            persistState();
            renderFoundationRailV728();
            if (typeof showToast === 'function') showToast('🎉 Đạt Mini-Test ≥ 8/10! Đã mở khóa cổng và kích hoạt chặng tiếp theo.', 'success');
          });
        }
      });
    });
    const contBtn = document.getElementById('frailContinueNextBtn');
    if (contBtn) contBtn.addEventListener('click', () => {
      if (contBtn.dataset.frailGraduate && typeof window.setLearningTierV75 === 'function') { window.setLearningTierV75('bridge', { silent: false }); return; }
      launchFoundationStep(nextStep.key);
    });
    const mapBtnV79 = document.getElementById('frailOpenMapBtnV79');
    if (mapBtnV79) mapBtnV79.addEventListener('click', () => { if (typeof window.openRoadmapMapV79 === 'function') window.openRoadmapMapV79(); else if (typeof switchTab === 'function') switchTab('handbook'); });
    if (isDay1Fresh) {
      const lateBridgeV79 = document.createElement('button');
      lateBridgeV79.type = 'button';
      lateBridgeV79.id = 'frailDisableBtn';
      lateBridgeV79.className = 'px-2.5 py-1 rounded-lg border border-amber-200 bg-amber-50/60 hover:bg-amber-100 font-bold text-amber-900';
      lateBridgeV79.textContent = '🌉 Đã có nền ≥ 4.5? Lên Cầu nối (Mini-Test)';
      const qt = rail.querySelector('[data-frail-quicktools]');
      if (qt) qt.appendChild(lateBridgeV79);
    }
    const disBtn = document.getElementById('frailDisableBtn');
    if (disBtn) disBtn.addEventListener('click', () => {
      if (typeof window.requestTierChangeV75 === 'function') {
        window.requestTierChangeV75('bridge');
      } else {
        setFoundationModeV728(false, { silent: false });
      }
    });
    const gradBtn = document.getElementById('frailGraduateUnlockBtn');
    if (gradBtn) gradBtn.addEventListener('click', () => {
      if (typeof window.setLearningTierV75 === 'function') {
        window.setLearningTierV75('bridge', { silent: false });
      } else {
        setFoundationModeV728(false, { silent: false });
      }
    });
    const lockedDet = document.getElementById('frailLockedStepsDetailsV756');
    if (lockedDet) lockedDet.addEventListener('toggle', () => {
      window.__frailLockedOpenV756 = lockedDet.open;
    });
    if (typeof window.refreshBeginnerUXV756 === 'function') {
      try { window.refreshBeginnerUXV756(); } catch (e) {}
    }
  }

  function setFoundationModeV728(enabled, opts) {
    const on = Boolean(enabled);
    const st = getState();
    st.foundationMode = on;
    try { localStorage.setItem(LS_KEY, on ? '1' : '0'); } catch (e) {}
    document.body.classList.toggle('foundation-mode-v728', on);

    if (on) {
      try {
        if (typeof activeVocabLevel !== 'undefined') activeVocabLevel = 'stage0';
        if (typeof rebuildVocabQueue === 'function') rebuildVocabQueue();
        if (typeof renderVocabLevelFilters === 'function') renderVocabLevelFilters();
        if (typeof renderVocabCard === 'function') renderVocabCard();
        if (typeof renderVocabList === 'function') renderVocabList();
      } catch (e) {}
      if (typeof window.syncSpikyTabUnlocksV88 === 'function') {
        try { window.syncSpikyTabUnlocksV88(); } catch (e) {}
      }
      const activePanel = document.querySelector('.tab-panel.active');
      const spikyUnlockedTab = (tabId) => document.body && document.body.classList.contains('v88-spiky-unlock-' + tabId);
      if (activePanel && HIDDEN_TABS.some(t => activePanel.id === 'tab-' + t && !spikyUnlockedTab(t))) {
        try { if (typeof switchTab === 'function') switchTab('dashboard'); } catch (e) {}
      }
      setTimeout(syncBeginnerSafeSubViews, 90);
    } else {
      if (typeof window.setFocusModeV61 === 'function') {
        try { window.setFocusModeV61(false, true, true); } catch (e) {}
      }
    }

    persistState();
    renderFoundationRailV728();

    if (!(opts && opts.fromV75)) {
      const nextTier = on ? 'foundation' : ((opts && opts.targetTier) || (st.learningTierV75 === 'bridge' ? 'bridge' : 'full'));
      st.learningTierV75 = nextTier;
      try { localStorage.setItem('ielts_learning_tier_v75', nextTier); } catch (e) {}
      if (typeof window.syncLearningTierUIV75 === 'function') {
        try { window.syncLearningTierUIV75(nextTier); } catch (e) {}
      }
    }

    if (!(opts && opts.silent) && typeof showToast === 'function') {
      showToast(
        on
          ? 'Đã bật Chế độ Nền tảng v74: ẩn 5 tab & phân khu B1–8.5+, mở Đường ray 8 chặng (Mastery Gate ≥ 80%).'
          : 'Đã tắt Chế độ Nền tảng — hiển thị lại toàn bộ 10 tab & phân khu IELTS.',
        'info'
      );
    }
  }

  window.setFoundationModeV728 = setFoundationModeV728;
  window.renderFoundationRailV728 = renderFoundationRailV728;
  window.computeFoundationRailStepsV728 = computeFoundationRailSteps;
  window.computeFoundationSpiralBlocksV87 = function () { computeFoundationRailSteps(); return window.__lastFoundationSpiralBlocksV87 || []; };
  window.launchFoundationStepV79 = launchFoundationStep;
  window.launchFoundationStepV79 = launchFoundationStep;

  let __fRailListenerBound = false;
  function boot() {
    const on = isFoundationModeOn();
    document.body.classList.toggle('foundation-mode-v728', on);
    ensureFoundationTabNotices();
    renderFoundationRailV728();
    if (on) {
      const activePanel = document.querySelector('.tab-panel.active');
      const curStateTab = (getState() && getState().activeTab) || '';
      if ((activePanel && HIDDEN_TABS.some(t => activePanel.id === 'tab-' + t)) || HIDDEN_TABS.includes(curStateTab)) {
        try { if (typeof switchTab === 'function') switchTab('dashboard', { replace: true, silent: true }); } catch (e) {}
      }
      setTimeout(syncBeginnerSafeSubViews, 150);
    }

    if (!__fRailListenerBound) {
      __fRailListenerBound = true;
      // Debounced progress sync whenever appState is saved (catches backdrop clicks & inline completions)
      if (typeof window.saveState === 'function' && !window.__saveStateWrappedV741) {
        window.__saveStateWrappedV741 = true;
        const _origSaveState = window.saveState;
        let _railSyncTimer = null;
        window.saveState = function wrappedSaveStateV741() {
          const ret = _origSaveState.apply(this, arguments);
          if (isFoundationModeOn()) {
            clearTimeout(_railSyncTimer);
            _railSyncTimer = setTimeout(renderFoundationRailV728, 150);
          }
          return ret;
        };
      }

      document.addEventListener('click', (e) => {
        if (!e.target || !e.target.closest) return;
        // v79.9: Keep 281 Cụm IELTS (Flashcards + SRS) as default in Kho từ even in Foundation Mode
        if (isFoundationModeOn() && e.target.closest('#vocabNavContainer [data-vgrp="banks"]')) {
          setTimeout(() => {
            if (!isFoundationModeOn()) return;
            const cardsPanel = document.getElementById('vocabCardsView');
            const corePanel = document.getElementById('vocabCore800Panel');
            const learnedPanel = document.getElementById('vocabLearnedPanel');
            const anyVis = [cardsPanel, corePanel, learnedPanel].some(p => p && !p.classList.contains('hidden'));
            if (!anyVis) {
              const cardsBtn = document.getElementById('vocabModeCardsBtn');
              if (cardsBtn) cardsBtn.click();
            }
          }, 0);
        }
        if (
          e.target.closest('[data-tab="dashboard"]') ||
          e.target.closest('#v70CloseModalBtn') ||
          e.target.closest('#closePreHubV66Btn') ||
          e.target.id === 'preIeltsV70Modal' ||
          e.target.id === 'preIeltsHubModalV66'
        ) {
          setTimeout(renderFoundationRailV728, 120);
        }
        if (e.target.closest('[data-tab="vocab"]') || e.target.closest('[data-tab="listening"]')) {
          setTimeout(syncBeginnerSafeSubViews, 120);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const spkM = document.getElementById('speakingA0ModalV74');
          if (spkM && !spkM.classList.contains('hidden')) closeSpeakingA0StudioV74();
          setTimeout(renderFoundationRailV728, 120);
        }
      });
    }
  }

  if (window.__IELTS_RUNTIME_READY__) {
    boot();
  } else {
    window.addEventListener('ielts:runtime-ready', boot, { once: true });
  }
})();
;

/* ==================== inline-core ==================== */
// ==================== V75.0: CORE 500 + BRIDGE MODE (4.5–6.5) + MINI-TEST 10 CÂU + 4 SUB-TABS VOCAB/LISTENING + IPHONE 4-TAB ====================
(function initIeltsMasteryV75() {
  'use strict';
  if (window.__IELTS_V75_BOOTED__) return;
  window.__IELTS_V75_BOOTED__ = true;

  const LS_TIER_KEY = 'ielts_learning_tier_v75';
  const LS_BRIDGE_2B_KEY = 'ielts_bridge_2b_v75';
  const MINI_PASS_SCORE = 8; // ≥ 8/10 = 80%

  function safeGetLS(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function safeSetLS(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }
  function getStateSafe() {
    try { return (typeof appState !== 'undefined' && appState) ? appState : {}; } catch (e) { return {}; }
  }
  function saveStateSafe() {
    try { if (typeof saveState === 'function') saveState(); } catch (e) {}
  }
  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ==================== 1. MINI-TEST 10 CÂU BANK ====================
  const MINI_TEST_BANKS = {
    phonics: [
      { q: 'Từ nào có âm nguyên âm dài /iː/?', opts: ['ship', 'sheep', 'sit', 'bit'], ans: 1, exp: '"sheep" đọc là /ʃiːp/ (âm /iː/ dài), còn ship/sit/bit là /ɪ/ ngắn.' },
      { q: 'Đuôi "-ed" trong từ "visited" được phát âm là gì?', opts: ['/t/', '/d/', '/ɪd/', 'Âm câm'], ans: 2, exp: 'Động từ kết thúc bằng /t/ hoặc /d/ + -ed đọc thành /ɪd/.' },
      { q: 'Chữ cái nào là âm câm trong từ "honest"?', opts: ['o', 'h', 'n', 't'], ans: 1, exp: '"honest" đọc là /ˈɒnɪst/ — chữ "h" hoàn toàn câm.' },
      { q: 'Từ nào có âm /θ/ (đặt đầu lưỡi giữa hai răng, không rung)?', opts: ['this', 'mother', 'think', 'that'], ans: 2, exp: '"think" /θɪŋk/ là âm vô thanh /θ/, các từ còn lại là /ð/.' },
      { q: 'Đuôi "-s" trong từ "books" được phát âm là gì?', opts: ['/s/', '/z/', '/ɪz/', '/ʃ/'], ans: 0, exp: 'Sau âm vô thanh /k/, đuôi -s đọc là /s/.' },
      { q: 'Từ "clothes" có bao nhiêu âm tiết khi đọc chuẩn?', opts: ['1 âm tiết', '2 âm tiết', '3 âm tiết', '4 âm tiết'], ans: 0, exp: '"clothes" đọc gọn 1 âm tiết /kləʊðz/, tránh đọc thành "clô-thít".' },
      { q: 'Chữ cái nào là âm câm trong từ "autumn"?', opts: ['a', 'u', 'm', 'n'], ans: 3, exp: 'Trong cụm -mn cuối từ ("autumn", "column"), chữ "n" là âm câm.' },
      { q: 'Từ nào chứa âm /æ/ (mở miệng rộng)?', opts: ['bed', 'bad', 'bird', 'board'], ans: 1, exp: '"bad" đọc là /bæd/ (âm /æ/), khác với "bed" /bed/.' },
      { q: 'Đuôi "-ed" trong từ "watched" được phát âm là gì?', opts: ['/ɪd/', '/d/', '/t/', '/z/'], ans: 2, exp: 'Sau âm vô thanh /tʃ/ ("watch"), đuôi -ed đọc là /t/.' },
      { q: 'Cặp từ nào là cặp tối thiểu (minimal pair) phân biệt /s/ và /ʃ/?', opts: ['sea – she', 'cat – dog', 'make – made', 'book – look'], ans: 0, exp: '"sea" /siː/ và "she" /ʃiː/ chỉ khác đúng phụ âm đầu /s/ – /ʃ/.' },
      {"q": "Từ nào có âm nguyên âm dài /uː/?", "opts": ["book", "food", "foot", "good"], "ans": 1, "exp": "\"food\" đọc là /fuːd/ (/uː/ dài), còn book/foot/good là /ʊ/ ngắn."},
      {"q": "Chữ cái nào là âm câm trong từ \"island\"?", "opts": ["i", "s", "l", "d"], "ans": 1, "exp": "\"island\" đọc là /ˈaɪlənd/, chữ \"s\" câm."},
      {"q": "Đuôi \"-s\" trong từ \"watches\" được phát âm là gì?", "opts": ["/s/", "/z/", "/ɪz/", "/t/"], "ans": 2, "exp": "Sau âm xuýt /tʃ/, đuôi -es đọc là /ɪz/."},
      {"q": "Từ nào có âm /ð/ (hữu thanh, đặt lưỡi giữa hai răng)?", "opts": ["thank", "thin", "brother", "bath"], "ans": 2, "exp": "\"brother\" /ˈbrʌðə/ có âm hữu thanh /ð/."},
      {"q": "Chữ \"k\" là âm câm trong từ nào sau đây?", "opts": ["keep", "knife", "kind", "key"], "ans": 1, "exp": "Cụm kn- đầu từ (\"knife\", \"know\", \"knee\") có chữ \"k\" câm."},
      {"q": "Đuôi \"-ed\" trong từ \"played\" được phát âm là gì?", "opts": ["/t/", "/d/", "/ɪd/", "Âm câm"], "ans": 1, "exp": "Sau nguyên âm /eɪ/, đuôi -ed đọc là /d/."},
      {"q": "Cặp từ nào phân biệt âm /p/ và /b/?", "opts": ["pat – bat", "fan – van", "sip – zip", "cat – cut"], "ans": 0, "exp": "\"pat\" (/p/) và \"bat\" (/b/) là cặp tối thiểu phân biệt /p/–/b/."},
      {"q": "Từ nào có âm nguyên âm dài /ɑː/?", "opts": ["hat", "heart", "hot", "hut"], "ans": 1, "exp": "\"heart\" đọc là /hɑːt/ (/ɑː/ dài)."},
      {"q": "Chữ cái nào là âm câm trong từ \"plumber\"?", "opts": ["p", "l", "b", "m"], "ans": 2, "exp": "Cụm -mb trong \"plumber\", \"climb\", \"thumb\" có chữ \"b\" câm."},
      {"q": "Từ nào bắt đầu bằng âm /ʃ/?", "opts": ["sugar", "sunny", "summer", "simple"], "ans": 0, "exp": "\"sugar\" đọc là /ˈʃʊɡə/, bắt đầu bằng /ʃ/."},
      {"q": "Đuôi \"-ed\" trong từ \"decided\" được phát âm là gì?", "opts": ["/t/", "/d/", "/ɪd/", "/s/"], "ans": 2, "exp": "\"decide\" kết thúc bằng /d/ nên + -ed đọc là /ɪd/."},
      {"q": "Từ nào chứa âm /ɜː/ (như trong \"bird\")?", "opts": ["work", "walk", "wall", "warm"], "ans": 0, "exp": "\"work\" đọc là /wɜːk/, khác với \"walk\" /wɔːk/."},
      {"q": "Chữ cái nào là âm câm trong từ \"listen\"?", "opts": ["l", "s", "t", "n"], "ans": 2, "exp": "\"listen\" đọc là /ˈlɪsən/, chữ \"t\" câm."},
      {"q": "Đuôi \"-s\" trong từ \"dogs\" được phát âm là gì?", "opts": ["/s/", "/z/", "/ɪz/", "/d/"], "ans": 1, "exp": "Sau phụ âm hữu thanh /ɡ/, đuôi -s đọc là /z/."},
      {"q": "Từ \"vegetable\" thường đọc mấy âm tiết trong tiếng Anh tự nhiên?", "opts": ["2 âm tiết", "3 âm tiết", "4 âm tiết", "5 âm tiết"], "ans": 1, "exp": "\"vegetable\" đọc gọn 3 âm tiết /ˈvedʒtəbəl/."},
      {"q": "Chữ \"w\" là âm câm trong từ nào?", "opts": ["window", "write", "water", "winter"], "ans": 1, "exp": "Cụm wr- đầu từ (\"write\", \"wrong\") có chữ \"w\" câm."},
      {"q": "Từ nào có âm /v/ ở cuối từ?", "opts": ["leaf", "leave", "life", "laugh"], "ans": 1, "exp": "\"leave\" /liːv/ kết thúc bằng âm rung /v/."},
      {"q": "Đuôi \"-ed\" trong từ \"stopped\" được phát âm là gì?", "opts": ["/t/", "/d/", "/ɪd/", "/p/"], "ans": 0, "exp": "Sau âm vô thanh /p/, đuôi -ed đọc là /t/."},
      {"q": "Cặp từ nào phân biệt /ɪ/ và /iː/?", "opts": ["live – leave", "pen – pan", "full – fool", "cot – coat"], "ans": 0, "exp": "\"live\" /lɪv/ (/ɪ/) và \"leave\" /liːv/ (/iː/)."},
      {"q": "Chữ \"g\" là âm câm trong từ nào?", "opts": ["green", "design", "garden", "glass"], "ans": 1, "exp": "\"design\" /dɪˈzaɪn/ có chữ \"g\" câm trước \"n\"."}
    ],
    ipa: [
      { q: 'Phiên âm /ˈbrekfəst/ tương ứng với từ nào?', opts: ['break fast', 'breakfast', 'bracket', 'broadcast'], ans: 1, exp: '"breakfast" đọc là /ˈbrekfəst/, âm tiết 2 là /fəst/.' },
      { q: 'Ký hiệu IPA nào biểu thị nguyên âm đôi (diphthong)?', opts: ['/æ/', '/ɜː/', '/aɪ/', '/ʊ/'], ans: 2, exp: '/aɪ/ (như trong "time", "bright") là nguyên âm đôi.' },
      { q: 'Dấu nháy trên (ˈ) trong /prɪˈfɜː/ báo hiệu điều gì?', opts: ['Âm câm', 'Trọng âm rơi vào âm tiết đứng sau nó', 'Nguyên âm ngắn', 'Nối âm'], ans: 1, exp: 'Dấu ˈ đặt ngay trước âm tiết mang trọng âm chính: pre-FER.' },
      { q: 'Từ nào có trọng âm rơi vào âm tiết thứ 2?', opts: ['CONvenient', 'conVEnient', 'conveNIent', 'conveniENT'], ans: 1, exp: '"convenient" /kənˈviːniənt/ nhấn âm tiết 2.' },
      { q: 'Phiên âm /ˈkwaɪət/ là của từ nào?', opts: ['quite', 'quiet', 'quit', 'quote'], ans: 1, exp: '"quiet" có 2 âm tiết /ˈkwaɪ-ət/, khác với "quite" /kwaɪt/.' },
      { q: 'Âm /ŋ/ xuất hiện trong từ nào sau đây?', opts: ['sin', 'sing', 'sun', 'sign'], ans: 1, exp: 'Cụm "ng" cuối từ "sing" đọc là âm mũi /ŋ/.' },
      { q: 'Phiên âm /tʃ/ tương ứng với âm đầu của từ nào?', opts: ['ship', 'cheap', 'keep', 'deep'], ans: 1, exp: '"cheap" /tʃiːp/ bắt đầu bằng âm /tʃ/.' },
      { q: 'Âm /ə/ (schwa) có đặc điểm gì?', opts: ['Luôn mang trọng âm', 'Là âm yếu, ngắn, không mang trọng âm', 'Chỉ đứng đầu từ', 'Chỉ dùng trong tiếng Mỹ'], ans: 1, exp: 'Schwa /ə/ là nguyên âm phổ biến nhất tiếng Anh, luôn không nhấn.' },
      { q: 'Từ nào có âm cuối là /ks/?', opts: ['relax', 'place', 'glass', 'race'], ans: 0, exp: '"relax" /rɪˈlæks/ kết thúc bằng cụm phụ âm /ks/.' },
      { q: 'Phiên âm /ˈweðə/ là của từ nào?', opts: ['water', 'weather', 'waiter', 'winter'], ans: 1, exp: '"weather" /ˈweðə/ có âm rung /ð/.' },
      {"q": "Phiên âm /ˈkʌmfətəbəl/ là của từ nào?", "opts": ["compatible", "comfortable", "comparable", "capable"], "ans": 1, "exp": "\"comfortable\" thường đọc 3–4 âm tiết /ˈkʌmf(ə)təbəl/."},
      {"q": "Ký hiệu IPA nào là phụ âm hữu thanh?", "opts": ["/p/", "/t/", "/z/", "/k/"], "ans": 2, "exp": "/z/ làm rung dây thanh quản, còn /p, t, k/ là âm vô thanh."},
      {"q": "Từ nào nhấn trọng âm vào âm tiết thứ 1?", "opts": ["hoTEL", "PHOtograph", "rePORT", "deCIDE"], "ans": 1, "exp": "\"photograph\" /ˈfəʊtəɡrɑːf/ nhấn âm tiết 1."},
      {"q": "Phiên âm /dʒ/ là âm đầu của từ nào?", "opts": ["yes", "job", "shop", "top"], "ans": 1, "exp": "\"job\" /dʒɒb/ bắt đầu bằng âm /dʒ/."},
      {"q": "Ký hiệu /j/ trong IPA tương ứng âm đầu của từ nào?", "opts": ["jump", "yellow", "juice", "jacket"], "ans": 1, "exp": "Trong IPA, /j/ là âm \"y\" như trong \"yellow\" /ˈjeləʊ/."},
      {"q": "Phiên âm /ˈfeɪməs/ là của từ nào?", "opts": ["family", "famous", "farmer", "favour"], "ans": 1, "exp": "\"famous\" đọc là /ˈfeɪməs/."},
      {"q": "Dấu hai chấm (ː) sau nguyên âm trong IPA biểu thị điều gì?", "opts": ["Trọng âm phụ", "Nguyên âm kéo dài", "Âm mũi", "Âm câm"], "ans": 1, "exp": "Dấu ː chỉ nguyên âm dài như /iː/, /uː/, /ɑː/, /ɔː/, /ɜː/."},
      {"q": "Từ nào nhấn trọng âm vào âm tiết thứ 3?", "opts": ["eduCAtion", "inFORmation", "both A and B", "NAtion"], "ans": 2, "exp": "Danh từ đuôi -tion thường nhấn ngay trước -tion: e-du-CA-tion, in-for-MA-tion."},
      {"q": "Phiên âm /θruː/ là của từ nào?", "opts": ["true", "through", "throw", "though"], "ans": 1, "exp": "\"through\" đọc là /θruː/."},
      {"q": "Âm /ʒ/ xuất hiện trong từ nào?", "opts": ["measure", "music", "major", "march"], "ans": 0, "exp": "\"measure\" /ˈmeʒə/ chứa âm /ʒ/."},
      {"q": "Từ \"record\" khi là ĐỘNG TỪ nhấn âm tiết nào?", "opts": ["Âm tiết 1 (RE-cord)", "Âm tiết 2 (re-CORD)", "Không có trọng âm", "Cả 2 âm tiết"], "ans": 1, "exp": "Danh từ REcord /ˈrekɔːd/, động từ reCORD /rɪˈkɔːd/."},
      {"q": "Phiên âm /ˈkælɪndə/ là của từ nào?", "opts": ["colleague", "calendar", "college", "culture"], "ans": 1, "exp": "\"calendar\" đọc là /ˈkælɪndə/."},
      {"q": "Nguyên âm đôi nào xuất hiện trong từ \"house\"?", "opts": ["/aɪ/", "/aʊ/", "/eɪ/", "/ɔɪ/"], "ans": 1, "exp": "\"house\" /haʊs/ chứa nguyên âm đôi /aʊ/."},
      {"q": "Phiên âm /ˈsɜːtən/ tương ứng với từ nào?", "opts": ["curtain", "certain", "captain", "cartoon"], "ans": 1, "exp": "\"certain\" /ˈsɜːtən/ bắt đầu bằng âm /s/."},
      {"q": "Từ nào có trọng âm rơi vào âm tiết 2?", "opts": ["deVElop", "DEvelop", "deveLOP", "Không nhấn"], "ans": 0, "exp": "\"develop\" /dɪˈveləp/ nhấn âm tiết 2."},
      {"q": "Ký hiệu /eɪ/ xuất hiện trong từ nào?", "opts": ["say", "sad", "saw", "sit"], "ans": 0, "exp": "\"say\" đọc là /seɪ/."},
      {"q": "Phiên âm /ˈnɒlɪdʒ/ là của từ nào?", "opts": ["college", "knowledge", "cottage", "courage"], "ans": 1, "exp": "\"knowledge\" /ˈnɒlɪdʒ/ có \"k\" câm và \"ow\" đọc là /ɒ/."},
      {"q": "Nguyên âm /ɔɪ/ có trong từ nào?", "opts": ["boy", "boat", "boot", "bought"], "ans": 0, "exp": "\"boy\" /bɔɪ/ chứa nguyên âm đôi /ɔɪ/."},
      {"q": "Phiên âm /ˈsɑːmpəl/ là của từ nào?", "opts": ["simple", "sample", "symbol", "single"], "ans": 1, "exp": "\"sample\" (Anh-Anh) đọc là /ˈsɑːmpəl/."},
      {"q": "Từ \"present\" khi là DANH TỪ (món quà) nhấn âm tiết nào?", "opts": ["Âm tiết 1 (PRE-sent)", "Âm tiết 2 (pre-SENT)", "Cả hai đều sai", "Nhấn đều"], "ans": 0, "exp": "Danh từ PREsent /ˈprezənt/, động từ preSENT /prɪˈzent/."}
    ],
    dictation: [
      { q: 'Trong câu nói tự nhiên "wake up at six", hiện tượng nào xảy ra?', opts: ['Nối phụ âm cuối với nguyên âm đầu (wake_up_at)', 'Bỏ hoàn toàn từ "up"', 'Đọc tách rời từng chữ thật chậm', 'Thêm âm /s/ vào "six"'], ans: 0, exp: 'Phụ âm cuối /k/ nối sang /ʌ/, /p/ nối sang /æ/.' },
      { q: 'Khi nghe "He ___ to work every day", dấu hiệu nào giúp nghe đúng "walks" thay vì "walk"?', opts: ['Âm /s/ cuối từ "walks"', 'Ngữ điệu lên ở cuối câu', 'Âm /d/ ở đầu câu', 'Không phân biệt được'], ans: 0, exp: 'Ngôi thứ 3 số ít hiện tại đơn cần bật rõ âm /s/ cuối.' },
      { q: 'Nghe thấy /ˈfɪfti/ và /fɪfˈtiːn/, đâu là cách phân biệt chính xác 50 và 15?', opts: ['50 nhấn âm 1 (FIF-ty), 15 nhấn âm 2 (fif-TEEN)', '50 dài hơn 15', '15 nhấn âm 1', 'Hai từ đọc giống hệt nhau'], ans: 0, exp: 'Nhóm -ty nhấn âm 1, nhóm -teen nhấn âm 2 rõ ràng.' },
      { q: 'Trong câu "I want to go", người bản xứ nói nhanh thường rút gọn "want to" thành:', opts: ['wanna', 'gonna', 'gotta', 'kinda'], ans: 0, exp: '"want to" trong lời nói tự nhiên hay rút thành /ˈwɒnə/.' },
      { q: 'Khi nghe số điện thoại "0988", "88" trong IELTS Listening thường được đọc là:', opts: ['eighty-eight', 'double eight', 'two eight', 'pair eight'], ans: 1, exp: 'Số lặp 2 lần trong số điện thoại/mã số thường đọc "double + số".' },
      { q: 'Từ nào bị nuốt âm /t/ khi nói nhanh trong cụm "next day"?', opts: ['"n" trong next', '"t" trong next', '"d" trong day', '"e" trong next'], ans: 1, exp: 'Âm /t/ đứng giữa hai phụ âm /ks/ và /d/ thường bị nuốt (elision).' },
      { q: 'Trong Listening, cụm "actually, let’s make it Tuesday instead" là dấu hiệu của:', opts: ['Từ đồng nghĩa', 'Bẫy tự sửa thông tin (Distractor)', 'Câu hỏi tu từ', 'Kết thúc bài nghe'], ans: 1, exp: '"actually / instead" thường báo hiệu người nói đổi đáp án vừa nêu.' },
      { q: 'Dạng yếu (weak form) của giới từ "for" trong câu "Wait for me" là:', opts: ['/fɔːr/', '/fə/', '/fʊ/', '/feɪ/'], ans: 1, exp: 'Từ chức năng không nhấn như "for" đọc yếu thành /fə/.' },
      { q: 'Nghe "She’s lived here since 2019", "She’s" là viết tắt của:', opts: ['She is', 'She has', 'She was', 'She does'], ans: 1, exp: 'Theo sau là phân từ 2 "lived" + "since" nên là "She has".' },
      { q: 'Chính tả đúng của từ nghe được /ˌækəˈdemɪk/ là:', opts: ['acamedic', 'academic', 'academick', 'accademic'], ans: 1, exp: 'Chính tả chuẩn: a-c-a-d-e-m-i-c.' },
      {"q": "Trong câu \"going to\" nói nhanh, người bản xứ thường rút gọn thành:", "opts": ["gonna", "wanna", "gotta", "outta"], "ans": 0, "exp": "\"going to\" trong lời nói tự nhiên hay rút thành \"gonna\"."},
      {"q": "Khi nghe \"0777 123\", cụm \"777\" trong IELTS Listening thường đọc là:", "opts": ["three seven", "triple seven", "seven hundred", "seventy-seven seven"], "ans": 1, "exp": "3 chữ số giống nhau đọc là \"triple + số\"."},
      {"q": "Trong cụm \"cup of tea\", từ \"of\" ở dạng yếu (weak form) đọc gần như:", "opts": ["/ɒf/", "/əv/ hoặc /ə/", "/uːv/", "/ɔːf/"], "ans": 1, "exp": "\"of\" là từ chức năng, đọc yếu thành /əv/ hoặc /ə/ (\"cuppa tea\")."},
      {"q": "Nghe \"thirteen\" vs \"thirty\", dấu hiệu phân biệt rõ nhất là:", "opts": ["Trọng âm: thir-TEEN vs THIR-ty", "Chữ đầu khác nhau", "Đều nhấn âm 1", "Không phân biệt được"], "ans": 0, "exp": "13 nhấn âm cuối /ˌθɜːˈtiːn/, 30 nhấn âm đầu /ˈθɜːti/."},
      {"q": "Khi nghe \"I’d like to book...\", \"I’d\" là viết tắt của:", "opts": ["I had", "I would", "I did", "I could"], "ans": 1, "exp": "\"I’d like\" = \"I would like\"."},
      {"q": "Trong Listening, từ nối \"however\" hoặc \"actually\" thường báo hiệu:", "opts": ["Thông tin trước đó có thể sắp bị sửa hoặc đảo ngược", "Kết thúc bài thi", "Lặp lại y nguyên ý cũ", "Chuyển sang bài đọc"], "ans": 0, "exp": "Từ chuyển hướng thường đi kèm bẫy distractor trong IELTS Listening."},
      {"q": "Chính tả đúng của tháng 2 khi nghe /ˈfebruəri/ là:", "opts": ["Febuary", "February", "Febrary", "Februry"], "ans": 1, "exp": "Chính tả chuẩn: F-e-b-r-u-a-r-y (hay sai thiếu chữ r đầu)."},
      {"q": "Chính tả đúng của thứ Tư khi nghe /ˈwenzdeɪ/ là:", "opts": ["Wensday", "Wednesday", "Wednsday", "Whensday"], "ans": 1, "exp": "Chữ \"d\" và \"e\" giữa bị câm khi đọc nhưng vẫn phải viết: Wednesday."},
      {"q": "Khi nghe \"two pounds fifty\", số tiền cần điền là:", "opts": ["£2.05", "£2.50", "£250", "£20.50"], "ans": 1, "exp": "\"two pounds fifty\" = £2.50."},
      {"q": "Trong câu \"Did you see him?\", cụm \"Did you\" nói nhanh thường đồng hóa thành:", "opts": ["/dɪdʒu/", "/daɪju/", "/dɪtu/", "/dɪsju/"], "ans": 0, "exp": "/d/ + /j/ đồng hóa thành /dʒ/ (\"didja / didju\")."},
      {"q": "Nghe \"a quarter past seven\" tương ứng với mấy giờ?", "opts": ["6:45", "7:15", "7:30", "7:45"], "ans": 1, "exp": "\"a quarter past seven\" = 7 giờ 15 phút."},
      {"q": "Nghe \"a quarter to nine\" tương ứng với mấy giờ?", "opts": ["8:45", "9:15", "9:45", "8:15"], "ans": 0, "exp": "\"a quarter to nine\" = 9 giờ kém 15 = 8:45."},
      {"q": "Chính tả đúng của từ \"chỗ ở\" (/əˌkɒməˈdeɪʃən/) là:", "opts": ["acommodation", "accomodation", "accommodation", "accommadation"], "ans": 2, "exp": "Nhớ quy tắc 2 chữ c, 2 chữ m: accommodation."},
      {"q": "Khi đề ghi \"NO MORE THAN TWO WORDS AND/OR A NUMBER\", đáp án nào HỢP LỆ?", "opts": ["three big red buses", "25 March", "on the second floor", "very cheap hotel room"], "ans": 1, "exp": "\"25 March\" gồm 1 số + 1 từ, đúng giới hạn đề bài."},
      {"q": "Trong \"an apple\", phụ âm /n/ nối sang nguyên âm /æ/ tạo thành:", "opts": ["a napple", "an-ple", "a apple", "n-apple"], "ans": 0, "exp": "Hiện tượng consonant-to-vowel linking: an_apple."},
      {"q": "Khi nghe \"He’s been waiting\", \"He’s\" là viết tắt của:", "opts": ["He is", "He has", "He was", "He does"], "ans": 1, "exp": "Theo sau là \"been\" (V3) nên \"He’s\" = \"He has\"."},
      {"q": "Trong IELTS Section 1, khi đánh vần mã bưu điện \"SW14 8PL\", bạn cần chú ý:", "opts": ["Chỉ ghi số", "Ghi đủ chữ cái và số đúng thứ tự", "Dịch sang tiếng Việt", "Bỏ chữ cái đầu"], "ans": 1, "exp": "Postcode của Anh gồm cả chữ và số, phải ghi chính xác từng ký tự."},
      {"q": "Nghe \"half past four\" là mấy giờ?", "opts": ["3:30", "4:30", "4:15", "5:30"], "ans": 1, "exp": "\"half past four\" = 4:30."},
      {"q": "Từ \"environment\" rất hay bị viết thiếu chữ cái nào?", "opts": ["Chữ \"n\" trước \"m\"", "Chữ \"e\" đầu", "Chữ \"t\" cuối", "Chữ \"v\""], "ans": 0, "exp": "Chính tả chuẩn: en-vi-ro-N-ment."},
      {"q": "Khi nghe \"Oh, sorry, that was last year’s price; now it’s £18\", đáp án giá hiện tại là:", "opts": ["Giá năm ngoái", "£18", "Miễn phí", "Không xác định"], "ans": 1, "exp": "Người nói tự sửa thông tin (distractor) — giá hiện tại là £18."}
    ],
    readers: [
      { q: 'Đọc: "Minh wakes up at 6 a.m. and cycles to school because the bus is always crowded." Tại sao Minh đạp xe?', opts: ['Vì trường rất xa', 'Vì xe buýt luôn đông đúc', 'Vì Minh không có tiền', 'Vì trời mát'], ans: 1, exp: 'Từ khóa "because the bus is always crowded".' },
      { q: 'Đọc: "The library closes at 8 p.m. on weekdays, but at 5 p.m. on weekends." Thứ Bảy thư viện đóng cửa lúc mấy giờ?', opts: ['8 p.m.', '6 p.m.', '5 p.m.', 'Đóng cả ngày'], ans: 2, exp: 'Thứ Bảy thuộc "weekends" → 5 p.m.' },
      { q: 'Đọc: "Although the café is small, its coffee is famous across the town." Câu nào đúng?', opts: ['Quán rất rộng', 'Quán nhỏ nhưng cà phê nổi tiếng', 'Quán ít khách', 'Cà phê rất đắt'], ans: 1, exp: '"Although" chỉ sự tương phản: nhỏ nhưng nổi tiếng.' },
      { q: 'Trong câu "Solar panels reduce electricity bills over time", từ "reduce" gần nghĩa nhất với:', opts: ['increase', 'lower', 'ignore', 'double'], ans: 1, exp: '"reduce" = giảm = "lower".' },
      { q: 'Đọc: "Most students bring lunch from home; only a few buy food at the canteen." Có bao nhiêu học sinh mua đồ ăn ở căn-tin?', opts: ['Hầu hết', 'Một nửa', 'Chỉ một vài người', 'Không ai cả'], ans: 2, exp: '"only a few" = chỉ một vài người.' },
      { q: 'Từ "it" trong câu "Tom bought a second-hand bike and painted it blue" thay thế cho:', opts: ['Tom', 'a second-hand bike', 'blue', 'painted'], ans: 1, exp: 'Đại từ "it" quy chiếu về "a second-hand bike".' },
      { q: 'Đọc: "Visitors must not feed the animals in the park." Biển báo này có nghĩa là gì?', opts: ['Nên cho thú ăn', 'Cấm cho thú ăn', 'Được cho thú ăn buổi sáng', 'Phải mua vé trước'], ans: 1, exp: '"must not" = nghiêm cấm.' },
      { q: 'Đọc: "Lan planned to go swimming, yet heavy rain forced her to stay indoors." Kết quả là gì?', opts: ['Lan vẫn đi bơi', 'Lan ở trong nhà vì mưa to', 'Trời nắng đẹp', 'Lan đi chạy bộ'], ans: 1, exp: '"forced her to stay indoors" = buộc cô ấy ở trong nhà.' },
      { q: 'Trong đoạn văn ngắn, câu mở đầu nêu ý bao quát cả đoạn gọi là gì?', opts: ['Topic sentence', 'Footnote', 'Appendix', 'Caption'], ans: 0, exp: 'Topic sentence (câu chủ đề) tóm lược ý chính của đoạn.' },
      { q: 'Đọc: "Before adopting a dog, families should consider both time and cost." Tác giả khuyên điều gì?', opts: ['Không bao giờ nuôi chó', 'Cân nhắc cả thời gian và chi phí trước khi nhận nuôi', 'Chỉ cần quan tâm chi phí', 'Nhận nuôi càng sớm càng tốt'], ans: 1, exp: 'Nêu rõ "consider both time and cost".' },
      {"q": "Đọc: \"Tom rarely eats fast food because he prefers home-cooked meals.\" Tom có thường ăn đồ ăn nhanh không?", "opts": ["Rất thường xuyên", "Hầu như không / rất hiếm", "Mỗi ngày", "Chỉ vào buổi sáng"], "ans": 1, "exp": "\"rarely\" nghĩa là hiếm khi."},
      {"q": "Đọc: \"The museum offers free entry to students on Thursdays.\" Ai được miễn phí vé vào thứ Năm?", "opts": ["Tất cả mọi người", "Chỉ sinh viên/học sinh", "Chỉ người cao tuổi", "Chỉ trẻ em dưới 5 tuổi"], "ans": 1, "exp": "\"free entry to students on Thursdays\"."},
      {"q": "Đọc: \"Although it rained heavily, the outdoor concert was not cancelled.\" Buổi hòa nhạc có diễn ra không?", "opts": ["Có, không bị hủy", "Bị hủy ngay lập tức", "Chuyển sang tuần sau", "Chỉ diễn ra trong nhà"], "ans": 0, "exp": "\"was not cancelled\" = không bị hủy."},
      {"q": "Đọc: \"Anna has lived in Da Nang since 2018.\" Hiện tại Anna còn sống ở Đà Nẵng không?", "opts": ["Có, từ 2018 đến nay", "Không, đã chuyển đi năm 2018", "Chỉ đến du lịch 1 lần", "Chưa từng đến"], "ans": 0, "exp": "Thì hiện tại hoàn thành + \"since 2018\" diễn tả hành động kéo dài đến hiện tại."},
      {"q": "Đọc: \"Passengers must arrive at least 30 minutes before departure.\" Hành khách cần đến khi nào?", "opts": ["Đúng giờ khởi hành", "Ít nhất 30 phút trước giờ khởi hành", "Sau giờ khởi hành 30 phút", "Tối đa 30 phút trước giờ đi"], "ans": 1, "exp": "\"at least 30 minutes before\" = ít nhất 30 phút trước."},
      {"q": "Đọc: \"Unlike his sister, who loves painting, David enjoys repairing bicycles.\" Ai thích vẽ tranh?", "opts": ["David", "Chị/em gái của David", "Cả hai", "Không ai"], "ans": 1, "exp": "\"Unlike his sister, who loves painting\" — chị/em gái thích vẽ."},
      {"q": "Đọc: \"The new park is twice as large as the old one.\" Công viên mới như thế nào so với công viên cũ?", "opts": ["Nhỏ hơn một nửa", "Rộng gấp đôi", "Bằng nhau", "Rộng gấp ba"], "ans": 1, "exp": "\"twice as large as\" = lớn gấp đôi."},
      {"q": "Đọc: \"You can borrow up to five books for two weeks.\" Số sách tối đa được mượn là bao nhiêu?", "opts": ["2 cuốn", "5 cuốn", "7 cuốn", "10 cuốn"], "ans": 1, "exp": "\"up to five books\" = tối đa 5 cuốn."},
      {"q": "Đọc: \"The café used to be a post office fifty years ago.\" Tòa nhà đó trước đây là gì?", "opts": ["Trường học", "Bưu điện", "Bệnh viện", "Thư viện"], "ans": 1, "exp": "\"used to be a post office\" = từng là bưu điện."},
      {"q": "Đọc: \"Because the bridge is under repair, buses will take a longer route.\" Tại sao xe buýt đi đường dài hơn?", "opts": ["Vì tắc đường", "Vì cây cầu đang được sửa chữa", "Vì tài xế đi nhầm", "Vì thời tiết xấu"], "ans": 1, "exp": "\"under repair\" = đang sửa chữa."},
      {"q": "Đọc: \"Mai speaks fluent Japanese and is now learning French.\" Mai đang học ngôn ngữ nào?", "opts": ["Tiếng Nhật", "Tiếng Pháp", "Tiếng Đức", "Tiếng Hàn"], "ans": 1, "exp": "\"is now learning French\" = hiện đang học tiếng Pháp."},
      {"q": "Đọc: \"All visitors are required to wear helmets inside the factory.\" Quy định trong nhà máy là gì?", "opts": ["Không cần đội mũ", "Bắt buộc đội mũ bảo hộ", "Chỉ công nhân mới đội", "Đội mũ khi ra ngoài"], "ans": 1, "exp": "\"are required to wear helmets\" = bắt buộc đội mũ bảo hộ."},
      {"q": "Đọc: \"The train was delayed by twenty minutes due to fog.\" Nguyên nhân tàu bị trễ là gì?", "opts": ["Hỏng động cơ", "Sương mù", "Thiếu nhân viên", "Mất điện"], "ans": 1, "exp": "\"due to fog\" = do sương mù."},
      {"q": "Đọc: \"Neither Ben nor Lucy attended the meeting.\" Ai đã dự cuộc họp?", "opts": ["Chỉ Ben", "Chỉ Lucy", "Cả hai", "Không ai trong hai người"], "ans": 3, "exp": "\"Neither A nor B\" = cả A và B đều không."},
      {"q": "Đọc: \"If you book online, you will save 15% on the ticket price.\" Cách để giảm 15% giá vé là gì?", "opts": ["Mua tại quầy", "Đặt vé trực tuyến", "Đi theo nhóm 15 người", "Đi vào thứ Hai"], "ans": 1, "exp": "\"If you book online\" = đặt vé trực tuyến."},
      {"q": "Đọc: \"The village became quieter after the highway was built outside it.\" Ngôi làng thay đổi thế nào?", "opts": ["Ồn ào hơn", "Yên tĩnh hơn", "Đông dân hơn", "Không đổi"], "ans": 1, "exp": "\"became quieter\" = trở nên yên tĩnh hơn."},
      {"q": "Đọc: \"She forgot her umbrella, so she borrowed one from a coworker.\" Cô ấy đã mượn ô của ai?", "opts": ["Bạn cùng phòng", "Đồng nghiệp", "Hàng xóm", "Người lạ"], "ans": 1, "exp": "\"coworker\" = đồng nghiệp."},
      {"q": "Đọc: \"The course lasts six weeks, with classes every Tuesday and Thursday.\" Một tuần có mấy buổi học?", "opts": ["1 buổi", "2 buổi", "4 buổi", "6 buổi"], "ans": 1, "exp": "Thứ Ba và thứ Năm = 2 buổi/tuần."},
      {"q": "Đọc: \"Despite his busy schedule, he exercises for 30 minutes daily.\" Anh ấy tập thể dục khi nào?", "opts": ["Chỉ cuối tuần", "Mỗi ngày 30 phút", "Mỗi tháng 1 lần", "Không bao giờ"], "ans": 1, "exp": "\"daily\" = hằng ngày."},
      {"q": "Đọc: \"The recipe calls for fresh herbs rather than dried ones.\" Công thức yêu cầu loại thảo mộc nào?", "opts": ["Thảo mộc khô", "Thảo mộc tươi", "Không dùng thảo mộc", "Loại nào cũng được"], "ans": 1, "exp": "\"fresh herbs rather than dried ones\" = thảo mộc tươi thay vì khô."}
    ],
    grammar0: [
      { q: 'Chọn câu đúng ngữ pháp (động từ "to be"):', opts: ['She are a student.', 'She is a student.', 'She be a student.', 'She am a student.'], ans: 1, exp: 'Chủ ngữ ngôi thứ 3 số ít "She" đi với "is".' },
      { q: 'Chọn dạng phủ định đúng ở Hiện tại đơn:', opts: ['He don’t like coffee.', 'He doesn’t likes coffee.', 'He doesn’t like coffee.', 'He not like coffee.'], ans: 2, exp: 'doesn’t + động từ nguyên thể không "s": doesn’t like.' },
      { q: 'Chọn câu hỏi đúng ở Quá khứ đơn:', opts: ['Did you went to Hanoi?', 'Did you go to Hanoi?', 'Do you went to Hanoi?', 'Were you go to Hanoi?'], ans: 1, exp: 'Did + S + V nguyên thể: Did you go...?' },
      { q: 'Điền thì đúng: "I ___ English for three years."', opts: ['study', 'studied', 'have studied', 'am study'], ans: 2, exp: 'Hành động kéo dài từ quá khứ tới hiện tại (+ for 3 years) dùng Hiện tại hoàn thành.' },
      { q: 'Chọn từ loại đúng: "She speaks English very ___."', opts: ['fluent', 'fluently', 'fluency', 'fluents'], ans: 1, exp: 'Bổ nghĩa cho động từ "speaks" cần trạng từ "fluently".' },
      { q: 'Chọn trật tự câu SVO chuẩn tiếng Anh:', opts: ['I very like music.', 'I like music very much.', 'I like very much music.', 'Music I like very much.'], ans: 1, exp: 'Trạng ngữ chỉ mức độ "very much" đứng sau tân ngữ "music".' },
      { q: 'Chọn liên từ đúng: "He was tired, ___ he finished his homework."', opts: ['because', 'so', 'but', 'if'], ans: 2, exp: 'Hai vế tương phản (mệt ↔ vẫn làm xong) dùng "but".' },
      { q: 'Chọn câu đúng với "There is / There are":', opts: ['There is many parks here.', 'There are many parks here.', 'Have many parks here.', 'It has many parks here.'], ans: 1, exp: 'Danh từ số nhiều "many parks" dùng "There are" (không dịch word-by-word thành "Have").' },
      { q: 'Điền giới từ thời gian đúng: "The exam starts ___ Monday morning."', opts: ['in', 'at', 'on', 'by'], ans: 2, exp: 'Thứ trong tuần / buổi của thứ dùng giới từ "on".' },
      { q: 'Chọn câu điều kiện loại 1 đúng:', opts: ['If it rains, we will stay home.', 'If it will rain, we stay home.', 'If it rained, we will stay home.', 'If it rain, we stay home.'], ans: 0, exp: 'If + Hiện tại đơn, S + will + V nguyên thể.' },
      {"q": "Chọn dạng đúng: \"She ___ to school by bus every morning.\"", "opts": ["go", "goes", "going", "gone"], "ans": 1, "exp": "Chủ ngữ ngôi 3 số ít \"She\" + hiện tại đơn → \"goes\"."},
      {"q": "Chọn dạng đúng: \"They ___ football in the park right now.\"", "opts": ["play", "plays", "are playing", "played"], "ans": 2, "exp": "\"right now\" → hiện tại tiếp diễn: \"are playing\"."},
      {"q": "Chọn dạng đúng: \"Yesterday, I ___ a very interesting documentary.\"", "opts": ["watch", "watched", "watching", "watches"], "ans": 1, "exp": "\"Yesterday\" → quá khứ đơn: \"watched\"."},
      {"q": "Chọn giới từ đúng: \"My birthday is ___ October.\"", "opts": ["on", "at", "in", "to"], "ans": 2, "exp": "Trước tháng/năm dùng \"in\" (in October)."},
      {"q": "Chọn giới từ đúng: \"The meeting starts ___ 9:30 a.m.\"", "opts": ["in", "on", "at", "for"], "ans": 2, "exp": "Trước giờ cụ thể dùng \"at\"."},
      {"q": "Chọn mạo từ đúng: \"He is ___ honest engineer.\"", "opts": ["a", "an", "the", "không cần mạo từ"], "ans": 1, "exp": "\"honest\" đọc /ˈɒnɪst/ bắt đầu bằng âm nguyên âm → dùng \"an\"."},
      {"q": "Chọn dạng đúng: \"There ___ two libraries in my town.\"", "opts": ["is", "are", "was", "be"], "ans": 1, "exp": "\"two libraries\" là danh từ số nhiều → \"There are\"."},
      {"q": "Chọn dạng so sánh đúng: \"This exercise is ___ than the previous one.\"", "opts": ["easy", "easier", "easiest", "more easy"], "ans": 1, "exp": "Tính từ 2 âm tiết tận cùng -y đổi thành -ier: \"easier\"."},
      {"q": "Chọn từ đúng: \"How ___ water do you drink each day?\"", "opts": ["many", "much", "few", "several"], "ans": 1, "exp": "\"water\" là danh từ không đếm được → dùng \"much\"."},
      {"q": "Chọn câu phủ định đúng ở quá khứ đơn:", "opts": ["She didn't went home.", "She didn't go home.", "She not went home.", "She doesn't went home."], "ans": 1, "exp": "Sau \"didn't\" động từ trở về nguyên mẫu \"go\"."},
      {"q": "Chọn đại từ sở hữu đúng: \"This book is mine, and that one is ___.\"", "opts": ["her", "hers", "she", "herself"], "ans": 1, "exp": "Đại từ sở hữu đứng độc lập: \"hers\" (= her book)."},
      {"q": "Chọn dạng đúng: \"I enjoy ___ English podcasts before bed.\"", "opts": ["listen", "to listen", "listening", "listened"], "ans": 2, "exp": "Cấu trúc \"enjoy + V-ing\"."},
      {"q": "Chọn dạng đúng: \"She decided ___ abroad next year.\"", "opts": ["study", "studying", "to study", "studied"], "ans": 2, "exp": "Cấu trúc \"decide + to V\"."},
      {"q": "Chọn giới từ đúng: \"We have an exam ___ Monday morning.\"", "opts": ["in", "on", "at", "by"], "ans": 1, "exp": "Trước thứ trong tuần (kể cả kèm buổi) dùng \"on\"."},
      {"q": "Chọn câu hỏi đúng ở hiện tại đơn:", "opts": ["Do he like coffee?", "Does he likes coffee?", "Does he like coffee?", "Is he like coffee?"], "ans": 2, "exp": "\"Does + S + V(nguyên mẫu)?\" → \"Does he like coffee?\"."},
      {"q": "Chọn dạng đúng: \"I have never ___ to London.\"", "opts": ["be", "was", "been", "being"], "ans": 2, "exp": "Hiện tại hoàn thành: \"have/has + V3\" → \"been\"."},
      {"q": "Chọn liên từ đúng: \"I stayed at home ___ I had a fever.\"", "opts": ["but", "because", "so", "although"], "ans": 1, "exp": "Chỉ nguyên nhân → \"because\"."},
      {"q": "Chọn dạng đúng: \"You ___ smoke in the hospital.\"", "opts": ["mustn't", "don't have to", "should", "can"], "ans": 0, "exp": "\"mustn't\" diễn tả sự cấm đoán."},
      {"q": "Chọn danh từ số nhiều ĐÚNG của \"child\":", "opts": ["childs", "childes", "children", "childrens"], "ans": 2, "exp": "Số nhiều bất quy tắc: child → children."},
      {"q": "Chọn dạng đúng: \"While I ___ dinner, the phone rang.\"", "opts": ["cook", "cooked", "was cooking", "am cooking"], "ans": 2, "exp": "Hành động đang diễn ra trong quá khứ bị cắt ngang → quá khứ tiếp diễn \"was cooking\"."}
    ],
    sentencePara: [
      { q: 'Sắp xếp thành câu đúng: [often / I / books / read / at night]', opts: ['I read often books at night.', 'I often read books at night.', 'Often I books read at night.', 'I read books at night oftenly.'], ans: 1, exp: 'Trạng từ tần suất "often" đứng trước động từ thường "read".' },
      { q: 'Câu nào mắc lỗi ghép phẩy (Comma Splice)?', opts: ['I love tea, and he loves coffee.', 'I love tea, he loves coffee.', 'Although I love tea, I drink coffee.', 'I love tea; however, I drink coffee.'], ans: 1, exp: 'Hai mệnh đề độc lập không được nối chỉ bằng dấu phẩy.' },
      { q: 'Trong đoạn văn 100 từ, trình tự mạch lạc nhất là:', opts: ['Ví dụ → Câu chủ đề → Kết luận', 'Câu chủ đề → Giải thích → Ví dụ cụ thể → Câu kết', 'Chỉ liệt kê 5 ví dụ rời rạc', 'Câu kết → Câu chủ đề'], ans: 1, exp: 'Cấu trúc PEEL (Point – Explain – Example – Link) giúp đoạn văn mạch lạc.' },
      { q: 'Từ nối nào thích hợp nhất để đưa ra ví dụ?', opts: ['However,', 'For instance,', 'Therefore,', 'In contrast,'], ans: 1, exp: '"For instance" = Ví dụ như.' },
      { q: 'Sửa câu dịch word-by-word "Go to school by bus is very cheap":', opts: ['Going to school by bus is very cheap.', 'Go to school by bus are very cheap.', 'Went to school by bus is cheap.', 'To going school by bus is cheap.'], ans: 0, exp: 'Động từ làm chủ ngữ cần dạng V-ing (Gerund): "Going...".' },
      { q: 'Từ nối nào dùng để nêu nguyên nhân – kết quả?', opts: ['As a result,', 'On the other hand,', 'Moreover,', 'Meanwhile,'], ans: 0, exp: '"As a result" = Do đó, kết quả là.' },
      { q: 'Chọn câu có cấu trúc song song (parallelism) đúng:', opts: ['She likes reading, swimming, and to cook.', 'She likes reading, swimming, and cooking.', 'She likes to read, swimming, and cook.', 'She likes read, swim, and cooking.'], ans: 1, exp: 'Cùng dạng V-ing: reading, swimming, and cooking.' },
      { q: 'Để mở rộng câu đơn "Exercise is good", cách viết nào tự nhiên và cụ thể hơn?', opts: ['Exercise is very very good.', 'Regular exercise improves both physical health and mood.', 'Exercise good for people.', 'Good is exercise every day.'], ans: 1, exp: 'Cụ thể hóa chủ ngữ (Regular exercise) và tác động (physical health & mood).' },
      { q: 'Chọn liên từ đúng: "___ the heavy traffic, we arrived on time."', opts: ['Although', 'Despite', 'Because', 'However'], ans: 1, exp: '"Despite" + cụm danh từ ("the heavy traffic"); "Although" + mệnh đề.' },
      { q: 'Câu kết đoạn (Concluding sentence) có vai trò gì?', opts: ['Đưa ra chủ đề hoàn toàn mới', 'Khẳng định lại hoặc chốt ý chính của đoạn', 'Chép nguyên văn đề bài', 'Đặt câu hỏi không liên quan'], ans: 1, exp: 'Câu kết khép lại và củng cố ý chính đã triển khai trong đoạn.' },
      {"q": "Câu chủ đề (Topic Sentence) của một đoạn văn nên đặt ở đâu để rõ mạch nhất?", "opts": ["Câu đầu tiên của đoạn", "Giữa đoạn", "Không cần câu chủ đề", "Chỉ viết ở kết bài"], "ans": 0, "exp": "Đặt Topic Sentence ở đầu đoạn giúp giám khảo nắm ngay ý chính (Coherence)."},
      {"q": "Từ nối nào dùng để đưa ra ví dụ trong đoạn văn?", "opts": ["However", "For instance", "Therefore", "Although"], "ans": 1, "exp": "\"For instance\" = \"For example\" dùng để nêu ví dụ."},
      {"q": "Câu nào KHÔNG mắc lỗi câu cụt (fragment)?", "opts": ["Because the traffic was terrible.", "Although she worked very hard.", "The traffic was terrible, so I arrived late.", "When we arrived at the station."], "ans": 2, "exp": "Câu có mệnh đề chính độc lập mới hoàn chỉnh; 3 phương án còn lại chỉ là mệnh đề phụ."},
      {"q": "Từ nối nào dùng để bổ sung thêm ý cùng chiều?", "opts": ["In contrast", "Moreover", "Otherwise", "Instead"], "ans": 1, "exp": "\"Moreover\" / \"Furthermore\" dùng để bổ sung ý."},
      {"q": "Câu nào nối 2 mệnh đề độc lập ĐÚNG ngữ pháp (tránh lỗi comma splice)?", "opts": ["It was cold, we stayed inside.", "It was cold, so we stayed inside.", "It was cold we stayed inside.", "Because it was cold, so we stayed inside."], "ans": 1, "exp": "Hai mệnh đề độc lập cần nối bằng dấu phẩy + liên từ đẳng lập (so/and/but) hoặc dấu chấm phẩy."},
      {"q": "Từ nối nào dùng để nêu kết quả?", "opts": ["As a result", "Nevertheless", "In addition", "For example"], "ans": 0, "exp": "\"As a result\" / \"Therefore\" diễn tả hệ quả."},
      {"q": "Trong đoạn 120 từ, thứ tự triển khai mạch lạc chuẩn PEEL là gì?", "opts": ["Point → Explanation → Example → Link", "Example → Link → Point", "Chỉ liệt kê 5 ví dụ", "Viết 1 câu dài 120 từ"], "ans": 0, "exp": "PEEL: Nêu luận điểm → Giải thích → Ví dụ → Liên kết lại chủ đề."},
      {"q": "Chọn câu sửa lỗi thừa liên từ: \"Although it rained, but we still went out.\"", "opts": ["Although it rained, we still went out.", "Although it rained, so we went out.", "Because it rained, but we went out.", "It rained, although we went out."], "ans": 0, "exp": "Trong tiếng Anh không dùng đồng thời \"Although\" và \"but\" trong cùng 1 câu."},
      {"q": "Từ nối nào diễn tả sự tương phản giữa hai câu?", "opts": ["On the other hand", "Furthermore", "Consequently", "Specifically"], "ans": 0, "exp": "\"On the other hand\" / \"However\" dùng để đối chiếu tương phản."},
      {"q": "Câu nào dùng mệnh đề quan hệ ĐÚNG?", "opts": ["The city where I grew up it is peaceful.", "The city where I grew up is peaceful.", "The city which I grew up is peaceful.", "The city what I grew up is peaceful."], "ans": 1, "exp": "Không lặp đại từ \"it\" sau chủ ngữ đã có mệnh đề quan hệ."},
      {"q": "Để tránh lặp từ \"students\" quá nhiều trong đoạn văn, cách nào tốt nhất?", "opts": ["Thay bằng \"learners\", \"young people\", \"they\"", "Viết tắt thành \"stds\"", "Xóa bỏ chủ ngữ", "Đổi sang tiếng Việt"], "ans": 0, "exp": "Dùng từ đồng nghĩa phù hợp ngữ cảnh và đại từ tham chiếu giúp tăng Cohesion & Lexical Resource."},
      {"q": "Câu nào rõ nghĩa và tự nhiên hơn trong văn viết học thuật?", "opts": ["Kids watch TV a lot so bad eyes.", "Excessive screen time can harm children's eyesight.", "TV very bad for eyes of kids.", "Watching TV make eye problem."], "ans": 1, "exp": "Câu hoàn chỉnh chủ–vị, từ vựng chuẩn xác và đúng văn phong."},
      {"q": "Dấu phẩy nên đặt ở đâu trong câu mở đầu bằng mệnh đề phụ?", "opts": ["When public transport improves, fewer people drive.", "When public transport improves fewer people, drive.", "When, public transport improves fewer people drive.", "Không bao giờ dùng dấu phẩy."], "ans": 0, "exp": "Mệnh đề phụ đứng đầu câu cần dấu phẩy ngăn cách với mệnh đề chính."},
      {"q": "Câu kết đoạn (Concluding/Link sentence) có vai trò gì?", "opts": ["Mở ra chủ đề hoàn toàn mới", "Chốt lại luận điểm của đoạn và nối về câu hỏi đề bài", "Chép lại nguyên văn đề bài", "Thêm số liệu ngẫu nhiên"], "ans": 1, "exp": "Câu kết giúp khép trọn ý đoạn và giữ tính thống nhất (Unity)."},
      {"q": "Chọn cách diễn đạt nguyên nhân – kết quả tự nhiên:", "opts": ["Regular exercise leads to better sleep quality.", "Regular exercise lead better sleep.", "Regular exercise is lead to better sleep.", "Regular exercise leading better sleep."], "ans": 0, "exp": "Cụm động từ \"lead to + N\" (chia ngôi 3 số ít: leads to)."},
      {"q": "Trong một đoạn văn thân bài tốt, mỗi đoạn nên tập trung vào bao nhiêu ý chính?", "opts": ["1 ý chính rõ ràng được phát triển sâu", "5–6 ý rời rạc không giải thích", "Không cần ý chính", "Càng nhiều chủ đề càng tốt"], "ans": 0, "exp": "IELTS đánh giá cao 1–2 luận điểm rõ được phát triển đầy đủ thay vì liệt kê dàn trải."},
      {"q": "Chọn câu đúng trật tự từ tiếng Anh:", "opts": ["I very like reading books.", "I like reading books very much.", "I like very much reading books.", "Very much I like reading books."], "ans": 1, "exp": "\"very much\" đứng cuối câu, không đặt \"very\" trực tiếp trước động từ \"like\"."},
      {"q": "Từ nào thích hợp thay cho \"a lot of\" trong đoạn văn bán học thuật?", "opts": ["tons of", "a significant number of / many", "super many", "loads of"], "ans": 1, "exp": "\"a significant number of\" hoặc \"many\" trang trọng và tự nhiên hơn."},
      {"q": "Chọn câu dùng \"There is/are\" ĐÚNG (tránh lỗi dịch từ tiếng Việt \"In my city has...\"):", "opts": ["In my city has many green parks.", "My city have many green parks.", "There are many green parks in my city.", "Have many green parks in my city."], "ans": 2, "exp": "Không dùng \"In + nơi chốn + has\"; dùng \"There are...\" hoặc \"My city has...\"."},
      {"q": "Cụm nào dùng để nêu quan điểm cá nhân mạch lạc?", "opts": ["In my opinion,", "According to me,", "My think is,", "For my mind,"], "ans": 0, "exp": "\"In my opinion,\" hoặc \"From my perspective,\" tự nhiên; tránh lỗi \"According to me\"."}
    ],
    speakingA0: [
      { q: 'Khi giám khảo hỏi "Where are you from?", câu trả lời nào đạt tiêu chuẩn mở rộng 2–3 câu A2?', opts: ['Vietnam.', 'I am from Hanoi, the capital of Vietnam. It is a lively city famous for its street food and old streets.', 'Yes, I am.', 'From Vietnam I come.'], ans: 1, exp: 'Trả lời trực tiếp + 1–2 chi tiết miêu tả giúp tăng Fluency.' },
      { q: 'Cách nói tự nhiên khi cần 2 giây suy nghĩ thay vì im lặng hoàn toàn:', opts: ['No comment.', 'Well, that’s an interesting question...', 'Stop please.', 'I don’t know anything.'], ans: 1, exp: 'Dùng cụm câu giờ tự nhiên giúp giữ nhịp trôi chảy.' },
      { q: 'Lỗi phát âm người Việt hay gặp nhất ở từ "thirty" (/ˈθɜːti/) là:', opts: ['Đọc âm /θ/ thành "th" tiếng Việt thay vì đặt lưỡi giữa hai răng', 'Đọc quá dài', 'Quên âm /r/', 'Không có lỗi nào'], ans: 0, exp: 'Cần đặt nhẹ đầu lưỡi giữa hai răng và thổi hơi cho âm /θ/.' },
      { q: 'Câu nào dùng đúng thì Quá khứ đơn để kể về cuối tuần trước?', opts: ['Last weekend, I go to the beach.', 'Last weekend, I went to the beach with my friends.', 'Last weekend, I am going to the beach.', 'Last weekend, I have go to the beach.'], ans: 1, exp: '"Last weekend" là mốc quá khứ xác định → dùng V2 "went".' },
      { q: 'Để nói về thói quen buổi sáng, thì nào phù hợp nhất?', opts: ['Hiện tại đơn (I usually wake up at 6:30)', 'Quá khứ hoàn thành', 'Tương lai tiếp diễn', 'Bị động quá khứ'], ans: 0, exp: 'Thói quen lặp lại hằng ngày dùng Hiện tại đơn.' },
      { q: 'Khi nói "I prefer cooking at home ___ it is healthier", từ nào điền vào chỗ trống?', opts: ['but', 'because', 'so', 'or'], ans: 1, exp: 'Nêu lý do dùng "because / since".' },
      { q: 'Từ "parents" (/ˈpeərənts/) cần chú ý bật âm nào ở cuối?', opts: ['Âm /ts/ cuối từ', 'Âm /k/', 'Âm /m/', 'Bỏ hẳn âm cuối'], ans: 0, exp: 'Không nuốt âm cuối /ts/ trong danh từ số nhiều.' },
      { q: 'Cách diễn đạt kế hoạch cuối tuần tới tự nhiên:', opts: ['Next weekend, I am going to visit my grandparents.', 'Next weekend, I visited my grandparents.', 'Next weekend, I visiting my grandparents.', 'Next weekend, I am visit my grandparents.'], ans: 0, exp: '"be going to + V" diễn tả dự định đã lên kế hoạch.' },
      { q: 'Khi được hỏi "Do you like reading?", câu trả lời nào hay nhất?', opts: ['Yes.', 'Yes, I really enjoy reading novels before bed because it helps me unwind.', 'No, I am not.', 'Reading is book.'], ans: 1, exp: 'Trả lời + thể loại cụ thể + lý do.' },
      { q: 'Kỹ thuật Shadowing (nhại giọng) giúp cải thiện mạnh nhất tiêu chí nào?', opts: ['Độ dài bài viết', 'Ngữ điệu, nối âm và nhịp nói tự nhiên', 'Chính tả viết tay', 'Tốc độ đọc lướt'], ans: 1, exp: 'Shadowing rèn trực tiếp Pronunciation và Fluency.' },
      {"q": "Khi giám khảo hỏi \"Do you work or are you a student?\", cách trả lời nào tự nhiên và đủ ý nhất?", "opts": ["Student.", "I’m a second-year university student majoring in IT, and I really enjoy coding.", "Yes, I am.", "No, I don't work."], "ans": 1, "exp": "Trả lời trực tiếp + mở rộng thêm 1 chi tiết ngắn (ngành học/cảm nhận)."},
      {"q": "Nếu bạn không nghe rõ câu hỏi trong Speaking Part 1, nên nói câu nào?", "opts": ["Im lặng luôn.", "Sorry, could you repeat the question, please?", "What? Again!", "I don't know English."], "ans": 1, "exp": "Nhờ giám khảo lặp lại lịch sự hoàn toàn không bị trừ điểm."},
      {"q": "Cụm nào giúp bạn có thêm 2–3 giây suy nghĩ tự nhiên thay vì \"ờ... à...\"?", "opts": ["That’s an interesting question. Well, I’d say...", "Wait wait wait...", "Stop a second...", "Let me translate..."], "ans": 0, "exp": "Dùng filler tự nhiên giúp giữ mạch trôi chảy (Fluency)."},
      {"q": "Để mở rộng câu trả lời Part 1, công thức 3 bước đơn giản là:", "opts": ["Trả lời trực tiếp → Lý do → Ví dụ ngắn", "Chỉ trả lời Yes/No", "Đọc thuộc lòng bài văn dài 3 phút", "Hỏi ngược lại giám khảo"], "ans": 0, "exp": "Trả lời 2–4 câu theo mạch Direct Answer → Reason → Example là tối ưu cho Part 1."},
      {"q": "Câu nào trả lời ĐÚNG ngữ pháp cho \"What do you do in your free time?\"", "opts": ["I am usually listening music.", "I usually listen to music and go jogging in the park.", "I free time listen music.", "Usually I listening music."], "ans": 1, "exp": "Thói quen dùng hiện tại đơn + giới từ \"listen to\"."},
      {"q": "Khi nói về quê hương (Hometown), cụm từ nào tự nhiên nhất?", "opts": ["It is famous for its peaceful beaches and local street food.", "It famous peaceful beach.", "My hometown have many famous.", "It is very beauty."], "ans": 0, "exp": "Cấu trúc \"be famous for + N\" rất hữu ích cho chủ đề Hometown."},
      {"q": "Khi nói \"I’m really into photography\", nghĩa là gì?", "opts": ["Tôi rất thích nhiếp ảnh", "Tôi ghét nhiếp ảnh", "Tôi đang ở trong tiệm ảnh", "Tôi chưa từng chụp ảnh"], "ans": 0, "exp": "\"be really into + N/V-ing\" = rất thích, rất đam mê (tự nhiên trong Speaking)."},
      {"q": "Câu nào diễn đạt sở thích tự nhiên hơn \"I very like coffee\"?", "opts": ["I’m quite fond of coffee, especially iced latte.", "I very love coffee.", "Coffee is I like.", "I like very coffee."], "ans": 0, "exp": "\"be fond of\" / \"really enjoy\" tự nhiên và đúng ngữ pháp."},
      {"q": "Khi kể về một kỷ niệm cuối tuần trước, bạn cần chú ý dùng thì nào chủ đạo?", "opts": ["Quá khứ đơn (Past Simple)", "Tương lai đơn", "Hiện tại tiếp diễn", "Hiện tại đơn"], "ans": 0, "exp": "Sự kiện đã xảy ra và kết thúc trong quá khứ → dùng Past Simple."},
      {"q": "Lỗi phát âm phổ biến nhất khiến người nghe hiểu nhầm giữa \"like\" và \"light\" là:", "opts": ["Bỏ mất phụ âm cuối (ending sounds /k/ và /t/)", "Nói quá to", "Đọc quá chậm", "Không nối âm"], "ans": 0, "exp": "Giữ rõ âm cuối là yếu tố then chốt giúp giám khảo hiểu đúng từ."},
      {"q": "Khi giám khảo hỏi \"Do you prefer mornings or evenings?\", câu mở đầu nào tốt?", "opts": ["I’m definitely a morning person because I feel more focused early in the day.", "Morning.", "Yes, I prefer.", "Both yes."], "ans": 0, "exp": "\"a morning person\" / \"a night owl\" là cụm idiomatic tự nhiên cho Speaking."},
      {"q": "Khi bị quên 1 từ tiếng Anh lúc đang nói, cách xử lý tốt nhất là:", "opts": ["Dừng hẳn lại", "Diễn giải vòng bằng từ đơn giản hơn (paraphrase)", "Nói luôn bằng tiếng Việt", "Bỏ qua câu hỏi"], "ans": 1, "exp": "Khả năng diễn giải khi bí từ (paraphrasing) là tiêu chí cộng điểm trong Lexical Resource."},
      {"q": "Câu nào mô tả thói quen cuối tuần đúng ngữ pháp?", "opts": ["On weekends, I often hang out with my friends.", "In weekend, I often hanging out.", "At weekends, I am hang out.", "Weekend I hang out often."], "ans": 0, "exp": "\"On weekends\" (Mỹ) hoặc \"At weekends\" (Anh) + hiện tại đơn."},
      {"q": "Cụm \"once in a blue moon\" hoặc \"every now and then\" dùng để nói về điều gì?", "opts": ["Tần suất làm việc gì đó", "Màu sắc của mặt trăng", "Thời tiết ban đêm", "Giá tiền"], "ans": 0, "exp": "\"every now and then\" = thỉnh thoảng; \"once in a blue moon\" = rất hiếm khi."},
      {"q": "Khi muốn nói \"tùy trường hợp\" trong Speaking, cụm tự nhiên là:", "opts": ["It depends on the situation.", "It is depend situation.", "Depending my mood.", "It depend on."], "ans": 0, "exp": "Động từ \"depend\" chia ngôi 3 số ít \"depends\", không kèm \"is\"."},
      {"q": "Trả lời \"How often do you cook?\" — câu nào tự nhiên và mạch lạc?", "opts": ["About three times a week, mostly simple dishes like stir-fried noodles.", "Three time week.", "Yes, I cook.", "I cooking every day."], "ans": 0, "exp": "Nêu tần suất rõ ràng + ví dụ cụ thể."},
      {"q": "Trong Speaking, ngữ điệu (Intonation) tốt có đặc điểm gì?", "opts": ["Đều đều như robot", "Có nhấn vào từ khóa mang nghĩa và lên/xuống giọng tự nhiên", "Nói thật nhanh không nghỉ", "Nhấn mạnh mọi từ như nhau"], "ans": 1, "exp": "Nhấn trọng âm câu (sentence stress) vào từ nội dung giúp lời nói tự nhiên và dễ nghe."},
      {"q": "Câu nào diễn đạt dự định tương lai ĐÚNG?", "opts": ["I’m planning to take the IELTS exam next summer.", "I planning take IELTS next summer.", "I plan taking IELTS next summer.", "I will planning take IELTS."], "ans": 0, "exp": "\"be planning to + V\" diễn tả kế hoạch đã định."},
      {"q": "Khi trả lời \"Why do you like your job/major?\", từ nối lý do tự nhiên là:", "opts": ["Mainly because it allows me to solve real-world problems.", "Because of it is interesting.", "So it is good.", "Although I like it."], "ans": 0, "exp": "\"because + S + V\"; tránh dùng \"because of + mệnh đề\"."},
      {"q": "Mục tiêu thời lượng của mỗi câu trả lời Speaking Part 1 khoảng bao lâu?", "opts": ["1–2 giây (1 từ)", "15–25 giây (2–4 câu trọn ý)", "3 phút", "5 phút"], "ans": 1, "exp": "Part 1 nên trả lời gọn gàng 2–4 câu (~15–25 giây), đủ ý mà không lan man."}
    ],
    earlyBridge: [
      { q: 'Chọn từ học thuật phù hợp: "Public transport helps ___ air pollution."', opts: ['reduce', 'decline', 'drop down', 'smaller'], ans: 0, exp: 'Collocation chuẩn: "reduce air pollution".' },
      { q: 'Chọn câu đúng ngữ pháp:', opts: ['Although it rained heavily, but we went out.', 'Although it rained heavily, we went out.', 'Despite it rained heavily, we went out.', 'Because it rained heavily, so we stayed in.'], ans: 1, exp: 'Không dùng đồng thời "Although ... but" hay "Because ... so".' },
      { q: 'Trong IELTS Reading, câu hỏi "NOT GIVEN" có nghĩa là gì?', opts: ['Thông tin sai hoàn toàn so với bài đọc', 'Bài đọc không cung cấp đủ thông tin để xác nhận đúng hay sai', 'Đáp án nằm ở đoạn cuối', 'Câu hỏi bị lỗi'], ans: 1, exp: 'FALSE = mâu thuẫn với bài; NOT GIVEN = không có thông tin xác nhận.' },
      { q: 'Chọn mệnh đề quan hệ đúng: "The city ___ I grew up has changed rapidly."', opts: ['which', 'where', 'who', 'what'], ans: 1, exp: 'Chỉ nơi chốn làm trạng ngữ (in which) dùng "where".' },
      { q: 'Từ nào đồng nghĩa với "rapidly" trong biểu đồ Task 1?', opts: ['gradually', 'sharply', 'slightly', 'barely'], ans: 1, exp: '"rapidly" = nhanh chóng ≈ "sharply".' },
      { q: 'Điền dạng bị động đúng: "Plastic bottles ___ into a sorting machine."', opts: ['feed', 'are fed', 'is feeding', 'was fed'], ans: 1, exp: 'Quy trình hiện tại (Process) với chủ ngữ số nhiều dùng "are + V3".' },
      { q: 'Chọn câu dùng mạo từ đúng:', opts: ['The education is very important for society.', 'Education is very important for society.', 'An education are important.', 'A education is important.'], ans: 1, exp: 'Danh từ trừu tượng nói chung ("Education") không dùng "the".' },
      { q: 'Trong Listening Section 1, khi nghe "It’s spelled B-R-O-W-N-E", bạn cần làm gì?', opts: ['Viết "Brown" cho ngắn', 'Viết chính xác từng chữ cái "Browne"', 'Bỏ qua chữ "E"', 'Viết hoa hết mọi từ trong bài'], ans: 1, exp: 'Sai 1 chữ cái chính tả trong Listening đều bị tính 0 điểm.' },
      { q: 'Chọn từ đúng: "There has been a significant ___ in renewable energy use."', opts: ['grow', 'growth', 'growing', 'grew'], ans: 1, exp: 'Sau mạo từ + tính từ ("a significant") cần danh từ "growth".' },
      { q: 'Từ "raise" và "rise": câu nào đúng?', opts: ['Campaigns help rise public awareness.', 'Campaigns help raise public awareness.', 'Prices raised by 10% last year.', 'The sun raises in the east.'], ans: 1, exp: '"raise" là ngoại động từ (+ tân ngữ); "rise" là nội động từ.' },
      {"q": "Trong IELTS Reading, \"FALSE\" khác \"NOT GIVEN\" ở điểm cốt lõi nào?", "opts": ["FALSE mâu thuẫn trực tiếp với bài đọc; NOT GIVEN không có thông tin để kết luận", "Giống hệt nhau", "NOT GIVEN nghĩa là sai hoàn toàn", "FALSE nghĩa là không nhắc tới"], "ans": 0, "exp": "Phân biệt mâu thuẫn trực tiếp (FALSE) với thiếu thông tin (NOT GIVEN) là kỹ năng số 1 ở Cầu nối."},
      {"q": "Kỹ thuật \"Skimming\" trong Reading dùng để làm gì?", "opts": ["Đọc lướt lấy ý chính và bố cục từng đoạn", "Dịch từng từ sang tiếng Việt", "Tìm một con số cụ thể", "Học thuộc bài đọc"], "ans": 0, "exp": "Skimming giúp nắm ý chính nhanh, rất cần cho dạng Matching Headings."},
      {"q": "Kỹ thuật \"Scanning\" dùng hiệu quả nhất cho loại từ khóa nào?", "opts": ["Tên riêng, năm, con số, thuật ngữ viết hoa", "Từ nối như \"and\", \"the\"", "Cảm xúc của tác giả", "Ý ẩn dụ"], "ans": 0, "exp": "Scanning định vị nhanh mốc tên riêng/năm/số trên trang."},
      {"q": "Trong bài đọc: \"The project cost significantly less than initially budgeted.\" Câu \"The project exceeded its original budget\" là:", "opts": ["TRUE", "FALSE", "NOT GIVEN", "Không xác định"], "ans": 1, "exp": "\"cost significantly less\" mâu thuẫn trực tiếp với \"exceeded its original budget\" → FALSE."},
      {"q": "Trong bài đọc: \"Solar panels were installed on the school roof in 2021.\" Câu \"The panels were manufactured in Germany\" là:", "opts": ["TRUE", "FALSE", "NOT GIVEN", "Đều đúng"], "ans": 2, "exp": "Bài không hề nhắc nơi sản xuất tấm pin → NOT GIVEN."},
      {"q": "Từ nào đồng nghĩa gần nhất với \"rapidly\" trong văn bản học thuật?", "opts": ["gradually", "swiftly", "rarely", "barely"], "ans": 1, "exp": "\"rapidly\" = \"swiftly\" / \"quickly\"."},
      {"q": "Trong Listening Section 2 (độc thoại giới thiệu địa điểm), dạng bài nào rất hay gặp?", "opts": ["Map / Plan Labelling & Multiple Choice", "Tranh luận 3 sinh viên", "Bài giảng tiến sĩ 40 phút", "Viết luận 250 từ"], "ans": 0, "exp": "Section 2 thường là hướng dẫn tham quan/sơ đồ (Map/Plan) và trắc nghiệm."},
      {"q": "Khi đọc câu hỏi \"NO MORE THAN THREE WORDS\", bạn điền \"a very large old building\" (5 từ) thì kết quả là:", "opts": ["Đúng một nửa", "Sai hoàn toàn (0 điểm)", "Vẫn được tính nếu đúng ý", "Trừ 0.5 điểm"], "ans": 1, "exp": "Vượt quá giới hạn số từ luôn bị chấm sai dù đúng nghĩa."},
      {"q": "Cụm \"as opposed to\" trong Reading/Listening biểu thị quan hệ gì?", "opts": ["Tương đồng", "Đối lập / trái ngược với", "Nguyên nhân", "Thứ tự thời gian"], "ans": 1, "exp": "\"as opposed to\" = trái ngược với (dấu hiệu đối chiếu quan trọng)."},
      {"q": "Trong dạng điền từ (Note Completion), bước đầu tiên trước khi nghe/đọc là:", "opts": ["Dự đoán loại từ cần điền (danh từ số ít/nhiều, động từ, số...)", "Đoán bừa đáp án", "Đọc từ cuối bài lên", "Bỏ qua hướng dẫn số từ"], "ans": 0, "exp": "Dự đoán ngữ pháp giúp bắt đúng từ và không thiếu đuôi -s/-ed."},
      {"q": "Từ đồng nghĩa học thuật của \"drawback\" là:", "opts": ["advantage", "disadvantage", "solution", "benefit"], "ans": 1, "exp": "\"drawback\" = điểm bất lợi, hạn chế."},
      {"q": "Khi gặp từ mới khó trong bài đọc Reading, bước xử lý hiệu quả nhất là:", "opts": ["Dừng lại 5 phút cố nhớ nghĩa", "Đoán nghĩa qua ngữ cảnh câu trước/sau và cấu tạo từ", "Bỏ cả đoạn văn", "Hoảng loạn chuyển bài"], "ans": 1, "exp": "Ngữ cảnh thường cung cấp định nghĩa gián tiếp hoặc sắc thái tích cực/tiêu cực."},
      {"q": "Trong Listening, cụm \"on the other side of the river, facing the entrance\" thường xuất hiện ở dạng bài nào?", "opts": ["Map Labelling", "Form Filling", "Spelling", "Matching Opinions"], "ans": 0, "exp": "Ngôn ngữ chỉ phương hướng/vị trí là chìa khóa của Map Labelling."},
      {"q": "Từ \"scarce\" trong câu \"Fresh water has become increasingly scarce\" nghĩa là:", "opts": ["dồi dào", "khan hiếm", "ô nhiễm", "rẻ tiền"], "ans": 1, "exp": "\"scarce\" = khan hiếm, thiếu hụt."},
      {"q": "Trong Reading, câu hỏi chi tiết (T/F/NG, Gap-fill) thường tuân theo quy luật nào?", "opts": ["Xuất hiện theo đúng thứ tự từ trên xuống trong bài đọc", "Xáo trộn hoàn toàn ngẫu nhiên", "Luôn nằm ở câu cuối bài", "Luôn nằm ở tiêu đề"], "ans": 0, "exp": "T/F/NG và Gap-fill đi theo thứ tự tuyến tính trong bài đọc."},
      {"q": "Cụm \"account for 40%\" trong bài đọc/biểu đồ nghĩa là:", "opts": ["tăng thêm 40%", "chiếm 40%", "giảm đi 40%", "mất đi 40%"], "ans": 1, "exp": "\"account for\" = chiếm tỷ trọng bao nhiêu phần trăm."},
      {"q": "Trong Listening Multiple Choice, vì sao KHÔNG nên chọn ngay đáp án đầu tiên nghe thấy?", "opts": ["Vì người nói thường nhắc cả 3 phương án nhưng phủ định 2 phương án bẫy", "Vì đáp án luôn là câu C", "Vì câu đầu không bao giờ đúng", "Vì băng đọc sai"], "ans": 0, "exp": "IELTS luôn cài distractor bằng cách đề cập nhiều phương án rồi mới chốt."},
      {"q": "Từ \"mitigate\" trong \"mitigate the effects of climate change\" có nghĩa gần nhất với:", "opts": ["làm trầm trọng thêm", "giảm nhẹ / làm dịu bớt", "phớt lờ", "tạo ra"], "ans": 1, "exp": "\"mitigate\" = giảm nhẹ tác hại."},
      {"q": "Phân bổ thời gian chuẩn cho 3 Passage trong IELTS Reading (60 phút) thường là:", "opts": ["~17' – 20' – 23' (tăng dần theo độ khó)", "30' – 20' – 10'", "50' cho Passage 1", "Đều nhau 10' mỗi bài"], "ans": 0, "exp": "Passage 3 thường khó và dài nhất nên nên dành dư vài phút."},
      {"q": "Khi bài đọc dùng \"the vast majority of residents\", câu hỏi nói \"all residents\" thì đáp án T/F/NG là:", "opts": ["TRUE", "FALSE", "NOT GIVEN", "Tùy ngữ cảnh"], "ans": 1, "exp": "\"the vast majority\" (phần lớn, không phải 100%) mâu thuẫn với từ tuyệt đối \"all\" → FALSE."}
    ],
    earlyWritingSpeaking: [
      { q: 'Trong IELTS Writing Task 1 Academic, đoạn nào quan trọng nhất để đạt ≥ 6.5 Task Achievement?', opts: ['Đoạn kết luận cá nhân', 'Đoạn Overview nêu xu hướng/đặc điểm nổi bật nhất', 'Liệt kê mọi con số lẻ', 'Viết trên 300 từ'], ans: 1, exp: 'Không có Overview rõ ràng, điểm Task Achievement khó vượt 5.0–6.0.' },
      { q: 'Độ dài tối thiểu bắt buộc của Writing Task 1 và Task 2 lần lượt là:', opts: ['100 và 200 từ', '150 và 250 từ', '200 và 300 từ', 'Không giới hạn'], ans: 1, exp: 'Task 1 tối thiểu 150 từ (20p), Task 2 tối thiểu 250 từ (40p).' },
      { q: 'Câu nào thể hiện ngôn ngữ rào đón (Hedging) chuẩn học thuật Band 7.0+?', opts: ['Social media always destroys teenagers’ mental health.', 'Excessive social media use may contribute to anxiety among adolescents.', 'Everyone hates social media.', 'Social media is 100% bad.'], ans: 1, exp: 'Dùng "may contribute to", tránh khẳng định tuyệt đối "always / 100%".' },
      { q: 'Trong Writing Task 2 dạng "Discuss both views and give your own opinion", thí sinh cần:', opts: ['Chỉ bàn 1 phía mình thích', 'Phân tích cân bằng cả 2 quan điểm và nêu rõ lập trường cá nhân', 'Không nêu quan điểm cá nhân', 'Chỉ liệt kê ưu nhược điểm'], ans: 1, exp: 'Thiếu 1 trong 3 yêu cầu sẽ bị trừ nặng Task Response.' },
      { q: 'Trong Speaking Part 2, thí sinh có bao nhiêu thời gian chuẩn bị và nói?', opts: ['30 giây chuẩn bị, 1 phút nói', '1 phút chuẩn bị, tối đa 2 phút nói', '2 phút chuẩn bị, 3 phút nói', 'Không có thời gian chuẩn bị'], ans: 1, exp: 'Chuẩn IELTS: 1 phút ghi chú, 1,5–2 phút trình bày.' },
      { q: 'Chọn câu dùng cấu trúc so sánh chính xác cho Task 1:', opts: ['The number of cars in City A was twice higher than City B.', 'The number of cars in City A was twice as high as that in City B.', 'Cars in City A more double City B.', 'City A has two times cars than City B.'], ans: 1, exp: 'Dùng "twice as high as that in..." tránh lỗi so sánh khập khiễng.' },
      { q: 'Trong 4 tiêu chí chấm Speaking, tiêu chí nào KHÔNG có trong Rubric chính thức của IELTS?', opts: ['Fluency and Coherence', 'Lexical Resource', 'Pronunciation', 'Handwriting & Accent (Giọng Anh-Anh bắt buộc)'], ans: 3, exp: 'IELTS không bắt buộc giọng Anh-Anh; chỉ chấm độ rõ ràng, trọng âm và ngữ điệu.' },
      { q: 'Từ nào là "Overused / Cliché" nên tránh lạm dụng ở Writing Band 7.5+?', opts: ['Every coin has two sides', 'Conversely', 'A primary driver of', 'Mitigate'], ans: 0, exp: '"Every coin has two sides" là mẫu sáo rỗng học thuộc lòng.' },
      { q: 'Câu nào tránh được lỗi lệch chủ ngữ (Dangling Modifier)?', opts: ['Walking through the park, the trees looked beautiful.', 'Walking through the park, I noticed how beautiful the trees looked.', 'Having finished the report, the computer was turned off.', 'After reading the book, the ending surprised me.'], ans: 1, exp: 'Chủ ngữ của mệnh đề chính ("I") phải là người thực hiện hành động "Walking".' },
      { q: 'Trong Writing Task 1 (1/3 điểm) và Task 2 (2/3 điểm), chiến lược phân bổ 60 phút tối ưu là:', opts: ['30p Task 1 – 30p Task 2', '20p Task 1 – 40p Task 2', '40p Task 1 – 20p Task 2', '10p Task 1 – 50p Task 2'], ans: 1, exp: 'Task 2 chiếm 2/3 tổng điểm Writing nên luôn ưu tiên 40 phút.' },
      {"q": "Trong IELTS Writing Task 1 Academic, phần BẮT BUỘC phải có để đạt Task Achievement ≥ 6.0 là:", "opts": ["Overview (khái quát xu hướng/điểm nổi bật, không liệt kê số liệu vụn)", "Ý kiến cá nhân của người viết", "Kết bài kêu gọi hành động", "Trích dẫn báo chí"], "ans": 0, "exp": "Thiếu Overview rõ ràng là lỗi phổ biến khiến TA bị kẹt ở Band 5.0."},
      {"q": "Độ dài tối thiểu khuyến nghị cho Writing Task 1 và Task 2 lần lượt là:", "opts": ["100 và 200 từ", "150 và 250 từ", "200 và 350 từ", "50 và 150 từ"], "ans": 1, "exp": "Task 1 ≥ 150 từ (20 phút), Task 2 ≥ 250 từ (40 phút)."},
      {"q": "Trọng số tính điểm Writing giữa Task 1 và Task 2 là:", "opts": ["Task 1 = 1/2, Task 2 = 1/2", "Task 1 = 1/3, Task 2 = 2/3", "Task 1 = 2/3, Task 2 = 1/3", "Chỉ chấm Task 2"], "ans": 1, "exp": "Task 2 chiếm gấp đôi trọng số Task 1."},
      {"q": "Bốn tiêu chí chấm IELTS Writing là:", "opts": ["TA/TR, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy", "Phát âm, Độ dài, Chữ đẹp, Tốc độ", "Từ vựng, Chính tả, Ý tưởng, Ký tên", "Chỉ chấm Ngữ pháp và Từ vựng"], "ans": 0, "exp": "Mỗi tiêu chí chiếm đúng 25% điểm Writing."},
      {"q": "Trong Writing Task 2 dạng \"Discuss both views and give your own opinion\", bạn cần làm gì?", "opts": ["Phân tích cả 2 quan điểm và nêu rõ quan điểm cá nhân", "Chỉ viết về 1 bên bạn thích", "Không nêu quan điểm cá nhân", "Chỉ liệt kê số liệu"], "ans": 0, "exp": "Bỏ sót một bên hoặc thiếu quan điểm cá nhân sẽ làm giảm mạnh điểm Task Response."},
      {"q": "Cấu trúc câu mô tả biểu đồ ĐÚNG ngữ pháp:", "opts": ["The number of tourists increased sharply from 2 million to 5 million.", "The number of tourists was increased sharply from 2 to 5 million.", "Tourists number increase sharp to 5 million.", "There was increased sharply in tourists."], "ans": 0, "exp": "\"increase\" dùng nội động từ chủ động khi mô tả số liệu tự tăng."},
      {"q": "Trong Speaking Part 2, thí sinh có bao nhiêu thời gian chuẩn bị và nói tối đa?", "opts": ["30 giây chuẩn bị, 1 phút nói", "1 phút chuẩn bị, 1–2 phút nói", "5 phút chuẩn bị, 5 phút nói", "Không có thời gian chuẩn bị"], "ans": 1, "exp": "Part 2 gồm 1 phút ghi chú (cue card) và tối đa 2 phút nói liên tục."},
      {"q": "Cách tận dụng 1 phút chuẩn bị Speaking Part 2 hiệu quả nhất là:", "opts": ["Viết thành câu dài hoàn chỉnh", "Ghi nhanh từ khóa (keywords) cho 4 ý + 1 câu mở/kết", "Không ghi gì cả", "Chép lại nguyên cue card"], "ans": 1, "exp": "Ghi từ khóa theo ý giúp nói tự nhiên, tránh đọc giấy."},
      {"q": "Trong Writing Task 1, nếu biểu đồ không có mốc thời gian (biểu đồ tĩnh), bạn dùng thì nào?", "opts": ["Hiện tại đơn (Present Simple)", "Quá khứ hoàn thành", "Tương lai tiếp diễn", "Quá khứ tiếp diễn"], "ans": 0, "exp": "Biểu đồ không có năm/quá khứ → dùng Present Simple."},
      {"q": "Từ nào dùng để mô tả xu hướng \"giữ ổn định\" trong Task 1?", "opts": ["fluctuated wildly", "remained stable / stayed constant", "plummeted", "soared"], "ans": 1, "exp": "\"remained stable\" / \"stayed constant\" = giữ ổn định."},
      {"q": "Trong Writing Task 2, câu nào mang văn phong học thuật phù hợp hơn?", "opts": ["Kids shouldn't play games all day, it's super bad.", "Excessive gaming can negatively affect adolescents' academic performance.", "Games are totally awful for everybody.", "I wanna say games are bad."], "ans": 1, "exp": "Tránh từ lóng/viết tắt (\"kids\", \"super\", \"wanna\") trong bài luận học thuật."},
      {"q": "Bốn tiêu chí chấm IELTS Speaking là:", "opts": ["Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, Pronunciation", "Chính tả, Chữ viết, Từ vựng, Tốc độ", "Giọng Anh-Anh, Ngữ pháp, Độ dài, Ngoại hình", "Chỉ chấm Phát âm và Từ vựng"], "ans": 0, "exp": "Mỗi tiêu chí chiếm 25% điểm Speaking; không yêu cầu bắt buộc giọng Anh hay Mỹ."},
      {"q": "Lỗi phổ biến nào làm giảm điểm Task Achievement trong Task 1?", "opts": ["Suy đoán nguyên nhân không có trong biểu đồ", "Nhóm số liệu theo xu hướng", "So sánh giá trị cao nhất – thấp nhất", "Viết Overview rõ ràng"], "ans": 0, "exp": "Task 1 chỉ báo cáo dữ liệu khách quan, không tự bịa nguyên nhân ngoài biểu đồ."},
      {"q": "Trong Speaking Part 3, câu hỏi thường có tính chất gì so với Part 1?", "opts": ["Trừu tượng, mang tính xã hội/so sánh/dự đoán hơn thay vì chỉ hỏi cá nhân", "Ngắn hơn và chỉ cần trả lời Yes/No", "Giống hệt Part 1", "Chỉ hỏi đánh vần tên"], "ans": 0, "exp": "Part 3 yêu cầu thảo luận rộng hơn (xã hội, xu hướng, nguyên nhân – giải pháp)."},
      {"q": "Cách paraphrase mở bài Task 2 hiệu quả là:", "opts": ["Đổi cấu trúc câu và dùng từ đồng nghĩa chính xác", "Chép nguyên văn đề bài", "Thay từng từ bằng từ điển bất kể ngữ cảnh", "Viết mở bài dài 120 từ"], "ans": 0, "exp": "Paraphrase tự nhiên + nêu luận điểm rõ (Thesis Statement) trong 2–3 câu."},
      {"q": "Câu nào dùng cấu trúc \"While\" để so sánh 2 số liệu trong Task 1 ĐÚNG?", "opts": ["While coal consumption fell to 20%, renewable energy rose steadily.", "While coal fell, but renewables rose.", "While coal falling, renewables rose.", "Coal fell while."], "ans": 0, "exp": "\"While + mệnh đề 1, mệnh đề 2\" là câu phức ăn điểm GRA rất tốt."},
      {"q": "Trong Writing Task 2, việc lập dàn ý 4–5 phút trước khi viết giúp ích gì nhất?", "opts": ["Giữ luận điểm mạch lạc, không lạc đề và tránh bí ý giữa chừng", "Làm tốn thời gian vô ích", "Tăng lỗi chính tả", "Không có tác dụng"], "ans": 0, "exp": "Dàn ý rõ giúp nâng đồng thời điểm TR và CC."},
      {"q": "Cụm nào dùng để nêu nhượng bộ (concession) trong Speaking Part 3 / Writing Task 2?", "opts": ["Admittedly, ...; however, ...", "And also ...", "For example ...", "Firstly ..."], "ans": 0, "exp": "\"Admittedly, ...; however, ...\" giúp lập luận cân bằng, thuyết phục (Band 7.0+)."},
      {"q": "Trong Speaking Part 2, nếu giám khảo ngắt lời ở mốc 2 phút thì có sao không?", "opts": ["Hoàn toàn bình thường — hết thời lượng quy định, không bị trừ điểm", "Bị trừ ngay 1.0 band", "Bài thi bị hủy", "Nghĩa là nói sai ngữ pháp"], "ans": 0, "exp": "Giám khảo bắt buộc giữ đúng khung thời gian 2 phút cho Part 2."},
      {"q": "Trong Writing Task 1 dạng quy trình (Process), thì và thể nào được dùng nhiều nhất?", "opts": ["Hiện tại đơn, thường kết hợp thể bị động (is heated, are sorted)", "Quá khứ đơn chủ động", "Tương lai hoàn thành", "Hiện tại hoàn thành tiếp diễn"], "ans": 0, "exp": "Quy trình sản xuất dùng hiện tại đơn bị động + từ nối trình tự (First, Next, Subsequently)."}
    ],
    earlyFull: [
      { q: 'Trong bài thi IELTS Academic Full-Length, thứ tự 3 kỹ năng làm liền mạch trên máy tính là:', opts: ['Reading → Writing → Listening', 'Listening → Reading → Writing', 'Writing → Reading → Listening', 'Speaking → Listening → Reading'], ans: 1, exp: 'Chuẩn CD-IELTS: Listening (~30p) → Reading (60p) → Writing (60p).' },
      { q: 'Để đạt Band 8.0 IELTS Academic Reading, thí sinh thường cần đúng tối thiểu khoảng bao nhiêu câu / 40?', opts: ['25–26 câu', '30–31 câu', '35–36 câu', '39–40 câu'], ans: 2, exp: 'Thang Academic Reading: ~35–36/40 câu tương ứng Band 8.0.' },
      { q: 'Danh từ hóa (Nominalization) của câu "Governments invest heavily in rail networks" là:', opts: ['Heavy government investment in rail networks', 'Governments investing heavy in rail', 'The invest of government in rail', 'Governmentally invested rail'], ans: 0, exp: 'Biến động từ "invest" thành danh từ "investment" giúp văn phong súc tích Band 8.0+.' },
      { q: 'Câu đảo ngữ nào viết đúng ngữ pháp ở Band 8.0+?', opts: ['Not only urban sprawl destroys habitats, it also raises commuting costs.', 'Not only does urban sprawl destroy habitats, but it also raises commuting costs.', 'Not only urban sprawl does destroy habitats...', 'Does not only urban sprawl destroy habitats...'], ans: 1, exp: 'Not only + trợ động từ (does) + S + V nguyên thể.' },
      { q: 'Trong IELTS Listening trên máy tính (CD-IELTS), sau khi băng kết thúc bạn có bao nhiêu thời gian kiểm tra đáp án?', opts: ['10 phút chép đáp án', '2 phút rà soát cuối bài', '15 phút', '0 giây'], ans: 1, exp: 'Thi giấy có 10 phút chuyển đáp án, còn CD-IELTS chỉ có 2 phút kiểm tra lại.' },
      { q: 'Cách tính điểm Overall IELTS khi điểm trung bình 4 kỹ năng là 7.75:', opts: ['Làm tròn xuống 7.5', 'Làm tròn lên 8.0', 'Giữ nguyên 7.75', 'Làm tròn lên 8.5'], ans: 1, exp: 'Quy tắc IELTS: .25 làm tròn lên .5; .75 làm tròn lên bậc nguyên tiếp theo (8.0).' },
      { q: 'Trong Speaking Part 3, cách trả lời tốt nhất cho câu hỏi trừu tượng (ví dụ: vai trò của AI trong giáo dục) là:', opts: ['Chỉ kể chuyện cá nhân ngắn gọn 1 câu', 'Nêu luận điểm khái quát → giải thích cơ chế → ví dụ thực tế → nhìn góc đối lập', 'Học thuộc 1 bài văn mẫu', 'Nói càng nhanh càng tốt'], ans: 1, exp: 'Part 3 kiểm tra khả năng thảo luận ý tưởng trừu tượng, so sánh và phân tích.' },
      { q: 'Chọn câu dùng từ quy chiếu (Substitution) tự nhiên kiểu Band 8.0:', opts: ['The cost of housing in London is higher than the cost of housing in Leeds.', 'The cost of housing in London is higher than that in Leeds.', 'The cost of housing in London is higher than those in Leeds.', 'The cost of housing in London is higher than Leeds.'], ans: 1, exp: '"that" thay cho danh từ số ít "the cost of housing".' },
      { q: 'Khi gặp dạng Matching Headings trong Reading, chiến lược hiệu quả nhất là:', opts: ['Đọc từng từ từ đầu tới cuối không ghi chú', 'Đọc ý chính từng đoạn (câu đầu, câu chuyển ý, câu cuối) rồi đối chiếu loại trừ', 'Chỉ tìm từ trùng khớp y hệt tiêu đề', 'Làm câu này đầu tiên trước khi đọc đề'], ans: 1, exp: 'Matching Headings đánh bẫy trùng từ vựng; cần nắm ý bao quát của cả đoạn.' },
      { q: 'Cụm từ nào thể hiện sắc thái trang trọng (Formal Register) phù hợp Writing Task 2?', opts: ['a lot of kids', 'a substantial proportion of young people', 'tons of youngsters', 'super many children'], ans: 1, exp: 'Tránh "a lot of / kids / tons of / super" trong bài luận học thuật.' },
      {"q": "Để lên Band 7.0+ ở Reading Academic (40 câu), số câu đúng mục tiêu tối thiểu khoảng:", "opts": ["20–22/40", "25–26/40", "30–32/40", "38–40/40"], "ans": 2, "exp": "Academic Reading Band 7.0 tương ứng khoảng 30–32/40 câu đúng."},
      {"q": "Để đạt Band 8.0 ở IELTS Listening (40 câu), cần đúng tối thiểu khoảng:", "opts": ["28/40", "32/40", "35/40", "39/40"], "ans": 2, "exp": "Listening Band 8.0 thường yêu cầu từ 35–36/40 câu đúng."},
      {"q": "Câu nào dùng cấu trúc đảo ngữ (Inversion) ĐÚNG chuẩn Band 7.5+?", "opts": ["Not only it reduces pollution, but it also saves money.", "Not only does it reduce pollution, but it also saves money.", "Not only reduces it pollution, but saves money.", "Not only did it reduced pollution, but it also saved money."], "ans": 1, "exp": "\"Not only + trợ động từ + S + V(nguyên mẫu)...\"."},
      {"q": "Câu nào dùng cụm phân từ (Participle Clause) ĐÚNG (tránh lỗi dangling modifier)?", "opts": ["Walking through the park, the trees looked magnificent.", "Faced with rising housing costs, many young graduates delay buying a home.", "Having finished the report, the computer was turned off.", "Being very expensive, I didn't buy the car."], "ans": 1, "exp": "Chủ ngữ của mệnh đề phân từ và mệnh đề chính phải đồng nhất (\"many young graduates\")."},
      {"q": "Trong Writing Task 2 Band 7.5–8.0, \"Hedging\" (ngôn ngữ thận trọng) là gì?", "opts": ["Dùng các cụm như \"tends to\", \"may contribute to\", \"is likely to\" thay vì khẳng định tuyệt đối", "Viết câu mơ hồ không có lập trường", "Dùng nhiều dấu chấm than", "Tránh đưa ra ví dụ"], "ans": 0, "exp": "Hedging giúp lập luận học thuật chính xác, tránh khái quát hóa quá đà."},
      {"q": "Chọn collocation học thuật TỰ NHIÊN nhất:", "opts": ["do a big mistake", "pose a serious threat to", "make a heavy harm", "give a strong influence to"], "ans": 1, "exp": "\"pose a serious threat to\" là collocation chuẩn học thuật Band 7.5+."},
      {"q": "Trong Reading Passage 3, dạng \"YES / NO / NOT GIVEN\" khác \"TRUE / FALSE / NOT GIVEN\" ở điểm nào?", "opts": ["Y/N/NG kiểm tra quan điểm/nhận định của tác giả; T/F/NG kiểm tra dữ kiện thực tế", "Hai dạng hoàn toàn khác cách chấm", "NO nghĩa là không có thông tin", "YES luôn chiếm 50%"], "ans": 0, "exp": "Y/N/NG bám sát thái độ và lập luận của tác giả."},
      {"q": "Chọn câu dùng Nominalization (danh từ hóa) giúp văn phong học thuật hơn:", "opts": ["Because cities grew fast, traffic got bad.", "Rapid urbanization has exacerbated traffic congestion.", "Cities growing fast made bad traffic.", "Traffic became very bad since cities grew."], "ans": 1, "exp": "\"Rapid urbanization\" và \"traffic congestion\" cô đọng, học thuật hơn hẳn."},
      {"q": "Trong Listening Section 4 (bài giảng học thuật), chiến lược hiệu quả nhất là:", "opts": ["Đọc trước tất cả 10 câu trong thời gian chuẩn bị, gạch từ khóa và chú ý từ chuyển ý (signposting)", "Nghe đến đâu đọc câu hỏi đến đó", "Ghi chép lại toàn bộ bài giảng", "Bỏ qua các câu cuối"], "ans": 0, "exp": "Section 4 chạy liền một mạch không nghỉ giữa chừng nên phải đọc trước toàn bộ 10 câu."},
      {"q": "Câu nào dùng câu điều kiện hỗn hợp (Mixed Conditional) ĐÚNG?", "opts": ["If the city had invested in rail earlier, commuters would face less congestion today.", "If the city invested earlier, commuters would have faced less congestion today.", "If the city had invested earlier, commuters will face less congestion today.", "If the city invests earlier, commuters would face less congestion."], "ans": 0, "exp": "Giả định quá khứ (had + V3) dẫn đến kết quả hiện tại (would + V)."},
      {"q": "Trong Writing Task 2, dấu hiệu của lỗi \"over-generalisation\" là:", "opts": ["Dùng \"all\", \"always\", \"prove\", \"undoubtedly\" cho mọi lập luận không chứng minh", "Dùng ví dụ cụ thể minh họa", "Nêu cả mặt lợi và hại", "Dùng câu phức"], "ans": 0, "exp": "Khẳng định tuyệt đối dễ làm yếu tính thuyết phục ở Band 7.0+."},
      {"q": "Chọn từ đồng nghĩa C1 của \"make a problem worse\":", "opts": ["alleviate", "exacerbate", "ameliorate", "resolve"], "ans": 1, "exp": "\"exacerbate\" = làm trầm trọng thêm vấn đề."},
      {"q": "Trong Speaking Part 3 Band 7.5+, cách phát triển câu trả lời chiều sâu là:", "opts": ["Trả lời trực tiếp → Phân tích cơ chế/nguyên nhân → Nêu góc nhìn đối lập/ngoại lệ", "Đọc thuộc câu mẫu dài nhưng lạc đề", "Lặp lại cùng 1 ý bằng 3 câu", "Chỉ trả lời 1 câu ngắn"], "ans": 0, "exp": "Phân tích đa chiều + ngoại lệ thể hiện tư duy ngôn ngữ linh hoạt ở Band 7.5–8.0+."},
      {"q": "Trong Writing Task 1, cách gộp số liệu Band 7.5+ hiệu quả nhất là:", "opts": ["Nhóm các đối tượng có cùng xu hướng/quy mô rồi so sánh chéo", "Mô tả từng năm một theo thứ tự từ trái sang phải", "Chỉ chép lại 100% số liệu trong bảng", "Bỏ qua số liệu cụ thể"], "ans": 0, "exp": "Chọn lọc và so sánh nhóm dữ liệu là tiêu chí cốt lõi phân biệt Band 6.0 với 7.5+."},
      {"q": "Câu nào dùng mệnh đề quan hệ không xác định (Non-defining) ĐÚNG?", "opts": ["Remote work, which has gained popularity since 2020, reduces commuting stress.", "Remote work, that has gained popularity since 2020, reduces commuting stress.", "Remote work which has gained popularity since 2020, reduces commuting stress.", "Remote work, what has gained popularity, reduces commuting stress."], "ans": 0, "exp": "Không dùng \"that\" sau dấu phẩy trong mệnh đề quan hệ không xác định."},
      {"q": "Trong Reading Matching Headings, bẫy phổ biến nhất là gì?", "opts": ["Tiêu đề chứa đúng từ khóa lặp trong 1 câu phụ thay vì khái quát ý chính cả đoạn", "Tiêu đề luôn là câu ngắn nhất", "Mỗi tiêu đề dùng được nhiều lần", "Đáp án luôn nằm ở câu giữa"], "ans": 0, "exp": "Luôn đối chiếu ý bao trùm toàn đoạn thay vì bắt từ khóa rời rạc."},
      {"q": "Chọn collocation đúng: \"The policy had a ___ impact on rural employment.\"", "opts": ["profound", "tall", "heavy-duty", "loud"], "ans": 0, "exp": "\"have a profound/significant impact on\" là collocation chuẩn."},
      {"q": "Trong Writing Task 2, câu nào dùng cấu trúc \"It is widely argued that...\" hợp lý nhất?", "opts": ["Dùng ở mở bài hoặc đầu đoạn phản biện để giới thiệu quan điểm phổ biến trước khi phân tích", "Dùng ở đầu mọi câu trong bài", "Dùng để kết bài", "Dùng trong Task 1 biểu đồ"], "ans": 0, "exp": "Dùng đúng chỗ giúp trung lập hóa quan điểm đầu đoạn trước khi lập luận."},
      {"q": "Khi ôn sửa bản nháp (Draft 1 → Draft 2) Writing, thứ tự rà soát hiệu quả nhất là:", "opts": ["Trả lời đủ đề (TR/TA) & Mạch logic (CC) → Nâng từ/collocation (LR) → Soát lỗi ngữ pháp/chính tả (GRA)", "Chỉ đếm số từ", "Chỉ đổi màu chữ", "Chỉ thay từ ngắn bằng từ dài nhất trong từ điển"], "ans": 0, "exp": "Sửa cấu trúc lập luận trước rồi mới tinh chỉnh từ vựng và ngữ pháp."},
      {"q": "Trong Listening Section 3 (thảo luận học thuật 2–3 người), kỹ năng quan trọng nhất là:", "opts": ["Theo dõi ai đồng ý / không đồng ý và quyết định cuối cùng của nhóm", "Chỉ nghe người nói đầu tiên", "Ghi chép tên trường đại học", "Đoán theo thứ tự A-B-C"], "ans": 0, "exp": "Section 3 tập trung vào sự đồng thuận, phản biện và thay đổi ý kiến giữa các sinh viên/giảng viên."}
    ]
  };

  function buildCore800MiniQuestions() {
    try {
      let srcPool = (typeof CORE_800_WORDS_V58 !== 'undefined' && Array.isArray(CORE_800_WORDS_V58) && CORE_800_WORDS_V58.length >= 40)
        ? CORE_800_WORDS_V58
        : null;
      if (!srcPool && Array.isArray(window.CORE_800_UPGRADED_V65) && window.CORE_800_UPGRADED_V65.length >= 40) {
        srcPool = window.CORE_800_UPGRADED_V65;
      }
      if (!srcPool && window.__INLINE_SKILL_DATA__ && typeof window.__INLINE_SKILL_DATA__.vocab === 'function') {
        const vMod = window.__INLINE_SKILL_DATA__.vocab();
        if (vMod && Array.isArray(vMod.CORE_800_WORDS_V58) && vMod.CORE_800_WORDS_V58.length >= 40) {
          srcPool = vMod.CORE_800_WORDS_V58;
        }
      }
      if (srcPool) {
        const pool = srcPool.filter(w => w && w.word && (w.meaning || w.vi));
        if (pool.length >= 40) {
          const picked = [];
          const usedIdx = new Set();
          // Deterministic spread + light shuffle across the 800 words
          const step = Math.floor(pool.length / 10);
          for (let i = 0; i < 10; i++) {
            const idx = (i * step + Math.floor(Math.random() * Math.max(1, step - 1))) % pool.length;
            if (!usedIdx.has(idx)) {
              usedIdx.add(idx);
              picked.push(pool[idx]);
            }
          }
          while (picked.length < 10) {
            const idx = Math.floor(Math.random() * pool.length);
            if (!usedIdx.has(idx)) { usedIdx.add(idx); picked.push(pool[idx]); }
          }
          return picked.map(item => {
            const correctMeaning = item.meaning || item.vi;
            const distractors = [];
            let guard = 0;
            while (distractors.length < 3 && guard < 100) {
              guard++;
              const d = pool[Math.floor(Math.random() * pool.length)];
              const dm = d.meaning || d.vi;
              if (dm && dm !== correctMeaning && !distractors.includes(dm)) distractors.push(dm);
            }
            const opts = [correctMeaning, ...distractors];
            // Shuffle options
            for (let j = opts.length - 1; j > 0; j--) {
              const k = Math.floor(Math.random() * (j + 1));
              [opts[j], opts[k]] = [opts[k], opts[j]];
            }
            const ans = opts.indexOf(correctMeaning);
            const exClean = String(item.example || item.ex || '').replace(/\*\*/g, '').trim();
            return {
              q: 'Nghĩa tiếng Việt đúng của từ "' + item.word + '"' + (item.ipa ? ' (' + item.ipa + ')' : '') + ' là gì?',
              opts,
              ans,
              exp: '"' + item.word + '" có nghĩa là: ' + correctMeaning + (exClean ? ' — VD: ' + exClean : '')
            };
          });
        }
      }
    } catch (e) {}
    return MINI_TEST_BANKS.earlyBridge;
  }

  function shuffleMiniQuestionOptsV754(rawList) {
    return (rawList || []).map(item => {
      const indexed = (item.opts || []).map((text, idx) => ({ text, isRight: idx === item.ans }));
      for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = indexed[i]; indexed[i] = indexed[j]; indexed[j] = tmp;
      }
      const newAns = indexed.findIndex(x => x.isRight);
      return { ...item, opts: indexed.map(x => x.text), ans: newAns >= 0 ? newAns : 0 };
    });
  }

  function sampleMiniQuestionsV80(rawList, count) {
    const arr = (rawList || []).slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr.slice(0, Math.min(count || 10, arr.length));
  }

  function openMiniUnlockTestV75(bankKey, title, onPass) {
    try {
      const stAdminMt = getStateSafe();
      if (stAdminMt.adminUnlockedAllV799 || safeGetLS('ielts_admin_unlocked_all_v799') === '1' || document.body.classList.contains('admin-unlocked-all')) {
        if (typeof onPass === 'function') onPass(10);
        return;
      }
    } catch (e) {}
    const cdKeyOpen = 'ielts_mt_fail_' + bankKey;
    try {
      const metaOpen = JSON.parse(localStorage.getItem(cdKeyOpen) || '{"n":0,"until":0}');
      const nowOpen = Date.now();
      if (metaOpen.until > nowOpen) {
        const remMins = Math.ceil((metaOpen.until - nowOpen) / 60000);
        const hrs = Math.floor(remMins / 60);
        const mins = remMins % 60;
        const lbl = hrs > 0 ? (hrs + ' giờ ' + mins + ' phút') : (mins + ' phút');
        if (typeof showToast === 'function') showToast('⏳ Bạn vừa chưa đạt 2 lần liên tiếp — hãy ôn lại bài cũ rồi thử lại sau ' + lbl + '.', 'warn');
        return;
      }
    } catch (e) {}
    const pool = (bankKey === 'core800')
      ? buildCore800MiniQuestions()
      : (MINI_TEST_BANKS[bankKey] || MINI_TEST_BANKS.earlyBridge);
    const rawQuestions = sampleMiniQuestionsV80(pool, 10);
    const questions = shuffleMiniQuestionOptsV754(rawQuestions);

    let modal = document.getElementById('miniTestModalV75');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'miniTestModalV75';
      modal.className = 'fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm hidden overflow-y-auto p-3 sm:p-6';
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) modal.classList.add('hidden');
      });
    }

    const answers = new Array(questions.length).fill(-1);
    let submitted = false;

    function renderModal() {
      const answeredCount = answers.filter(a => a !== -1).length;
      let score = 0;
      if (submitted) {
        questions.forEach((q, idx) => { if (answers[idx] === q.ans) score++; });
      }
      const passed = submitted && score >= MINI_PASS_SCORE;

      const qHtml = questions.map((item, idx) => {
        const chosen = answers[idx];
        const optsHtml = item.opts.map((opt, oi) => {
          let cls = 'w-full text-left px-3 py-2 rounded-lg border text-xs font-semibold transition-all ';
          if (!submitted) {
            cls += (chosen === oi)
              ? 'border-indigo-500 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-400'
              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';
          } else {
            if (oi === item.ans && (passed || chosen === oi)) cls += 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
            else if (chosen === oi && oi !== item.ans) cls += 'border-rose-400 bg-rose-50 text-rose-800';
            else cls += 'border-slate-200 bg-slate-50/60 text-slate-500';
          }
          return '<button type="button" data-mt-q="' + idx + '" data-mt-o="' + oi + '" class="' + cls + '">' +
            '<span class="inline-block w-5 font-extrabold">' + String.fromCharCode(65 + oi) + '.</span> ' + escHtml(opt) +
          '</button>';
        }).join('');

        const expHtml = submitted
          ? '<p class="text-[11px] mt-2 px-2.5 py-1.5 rounded-lg ' + (chosen === item.ans ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800') + '">' +
              (chosen === item.ans ? '✓ Chính xác: ' + escHtml(item.exp) : (passed ? '✕ Đáp án đúng ' + String.fromCharCode(65 + item.ans) + ': ' + escHtml(item.exp) : '✕ Chưa đúng — ôn lại phần này. Đáp án & giải thích chỉ hiện khi bạn đạt ≥ 8/10 để bài test giữ đúng giá trị.')) +
            '</p>'
          : '';

        return '<div class="v75-q-card rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2">' +
          '<p class="text-xs sm:text-sm font-bold text-slate-900"><span class="text-indigo-600">Câu ' + (idx + 1) + '/10:</span> ' + escHtml(item.q) + '</p>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' + optsHtml + '</div>' +
          expHtml +
        '</div>';
      }).join('');

      const resultBanner = submitted
        ? (passed
            ? '<div class="rounded-xl bg-emerald-600 text-white p-3.5 flex flex-wrap items-center justify-between gap-2">' +
                '<div><p class="text-sm font-extrabold">🎉 Đạt ' + score + '/10 (' + (score * 10) + '%) — Đủ chuẩn mở khóa!</p><p class="text-xs text-emerald-100">Bạn đã chứng minh nắm vững kiến thức cốt lõi của mốc này.</p></div>' +
                '<button type="button" id="miniTestApplyUnlockBtnV75" class="px-4 py-2 rounded-xl bg-white text-emerald-900 text-xs font-extrabold hover:bg-emerald-50">Xác nhận mở khóa ngay →</button>' +
              '</div>'
            : '<div class="rounded-xl bg-rose-50 border border-rose-200 text-rose-900 p-3.5 flex flex-wrap items-center justify-between gap-2">' +
                '<div><p class="text-sm font-extrabold">Chưa đạt ngưỡng mở khóa (' + score + '/10 — cần tối thiểu 8/10)</p><p class="text-xs text-rose-700">Các câu sai đã được đánh dấu đỏ. Hãy ôn lại kiến thức chặng này rồi làm lại — đáp án chỉ hiện khi bạn đạt ≥ 8/10.</p></div>' +
                '<button type="button" id="miniTestRetryBtnV75" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">Làm lại Mini-Test</button>' +
              '</div>')
        : '';

      const totalQ = questions.length || 10;
      const SEL_OPT_CLS = 'w-full text-left px-3 py-2 rounded-lg border text-xs font-semibold transition-all border-indigo-500 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-400';
      const IDLE_OPT_CLS = 'w-full text-left px-3 py-2 rounded-lg border text-xs font-semibold transition-all border-slate-200 bg-white hover:bg-slate-50 text-slate-700';

      modal.innerHTML =
        '<div class="v75-modal-card max-w-3xl mx-auto my-4 bg-white rounded-2xl border border-slate-200 shadow-2xl p-4 sm:p-6 space-y-4">' +
          '<div class="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">' +
            '<div>' +
              '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-900">📝 MINI-TEST MỞ KHÓA SỚM • YÊU CẦU ≥ 8/' + totalQ + ' (80%)</span>' +
              '<h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-1">' + escHtml(title) + '</h3>' +
              '<p class="text-xs text-slate-500">Hoàn thành đủ ' + totalQ + ' câu kiểm tra nhanh. Chỉ mở khóa sớm khi đạt từ 8/' + totalQ + ' câu đúng.</p>' +
            '</div>' +
            '<button type="button" id="miniTestCloseBtnV75" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold">✕ Đóng</button>' +
          '</div>' +
          resultBanner +
          '<div id="miniTestScrollBodyV75" class="space-y-3 max-h-[60vh] overflow-y-auto pr-1">' + qHtml + '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">' +
            '<span class="text-xs font-bold text-slate-600">Đã chọn: <strong id="miniTestCountLblV75">' + answeredCount + '/' + totalQ + '</strong> câu</span>' +
            (!submitted
              ? '<button type="button" id="miniTestSubmitBtnV75" class="px-4 py-2 rounded-xl text-xs font-extrabold transition-all ' + (answeredCount === totalQ ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm' : 'bg-slate-200 text-slate-500 cursor-not-allowed') + '">Nộp Mini-Test ' + totalQ + ' câu</button>'
              : '<button type="button" id="miniTestDoneCloseBtnV75" class="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold">Đóng cửa sổ</button>') +
          '</div>' +
        '</div>';

      modal.querySelectorAll('[data-mt-q]').forEach(b => {
        b.addEventListener('click', () => {
          if (submitted) return;
          const qi = Number(b.dataset.mtQ);
          const oi = Number(b.dataset.mtO);
          answers[qi] = oi;
          // In-place DOM update: zero re-render, preserves exact scroll position on Desktop & Mobile
          modal.querySelectorAll('[data-mt-q="' + qi + '"]').forEach(sib => {
            const isSelected = Number(sib.dataset.mtO) === oi;
            sib.className = isSelected ? SEL_OPT_CLS : IDLE_OPT_CLS;
            sib.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
          });
          const curCount = answers.filter(a => a !== -1).length;
          const cntEl = document.getElementById('miniTestCountLblV75');
          if (cntEl) cntEl.textContent = curCount + '/' + totalQ;
          const subEl = document.getElementById('miniTestSubmitBtnV75');
          if (subEl) {
            subEl.className = 'px-4 py-2 rounded-xl text-xs font-extrabold transition-all ' + (curCount === totalQ ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm' : 'bg-slate-200 text-slate-500 cursor-not-allowed');
          }
        });
      });
      const closeBtn = document.getElementById('miniTestCloseBtnV75');
      if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
      const doneClose = document.getElementById('miniTestDoneCloseBtnV75');
      if (doneClose) doneClose.addEventListener('click', () => modal.classList.add('hidden'));
      const submitBtn = document.getElementById('miniTestSubmitBtnV75');
      if (submitBtn) {
        submitBtn.addEventListener('click', () => {
          if (answers.some(a => a === -1)) {
            if (typeof showToast === 'function') showToast('Vui lòng chọn đủ cả 10 câu trước khi nộp bài!', 'warning');
            return;
          }
          submitted = true;
          let sc = 0;
          questions.forEach((q, idx) => { if (answers[idx] === q.ans) sc++; });
          if (sc < MINI_PASS_SCORE) {
            const cdKeySub = 'ielts_mt_fail_' + bankKey;
            let metaSub = { n: 0, until: 0 };
            try { metaSub = JSON.parse(localStorage.getItem(cdKeySub) || '{"n":0,"until":0}'); } catch (e) {}
            const nowSub = Date.now();
            metaSub.n = (Number(metaSub.n) || 0) + 1;
            if (metaSub.n >= 2) {
              metaSub.until = nowSub + 86400000;
              metaSub.n = 0;
              if (typeof showToast === 'function') showToast('⏳ Bạn đã trượt 2 lần liên tiếp — Mini-Test tạm khóa 24 giờ để bạn ôn lại bài cũ.', 'warn');
            }
            try { localStorage.setItem(cdKeySub, JSON.stringify(metaSub)); } catch (e) {}
          }
          renderModal();
        });
      }
      const retryBtn = document.getElementById('miniTestRetryBtnV75');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          const cdKey = 'ielts_mt_fail_' + bankKey;
          let meta = { n: 0, until: 0 };
          try { meta = JSON.parse(localStorage.getItem(cdKey) || '{"n":0,"until":0}'); } catch (e) {}
          const now = Date.now();
          if (meta.until > now) {
            const remMins = Math.ceil((meta.until - now) / 60000);
            const hrs = Math.floor(remMins / 60);
            const mins = remMins % 60;
            const lbl = hrs > 0 ? (hrs + ' giờ ' + mins + ' phút') : (mins + ' phút');
            if (typeof showToast === 'function') showToast('⏳ Bạn vừa chưa đạt 2 lần liên tiếp — hãy ôn lại bài cũ rồi thử lại sau ' + lbl + '.', 'warn');
            return;
          }
          openMiniUnlockTestV75(bankKey, title, onPass);
        });
      }
      const applyBtn = document.getElementById('miniTestApplyUnlockBtnV75');
      if (applyBtn) {
        applyBtn.addEventListener('click', () => {
          try { localStorage.removeItem('ielts_mt_fail_' + bankKey); } catch (e) {}
          modal.classList.add('hidden');
          if (typeof onPass === 'function') onPass(score);
        });
      }
    }

    modal.classList.remove('hidden');
    renderModal();
  }
  window.openMiniUnlockTestV75 = openMiniUnlockTestV75;

  // ==================== 2. HỆ THỐNG 3 TẦNG: NỀN TẢNG (<4.5) -> CẦU NỐI (4.5–6.5) -> TOÀN PHẦN (6.5–8.5+) ====================
  function getLearningTierV75() {
    const st = getStateSafe();
    const saved = safeGetLS(LS_TIER_KEY);
    if (saved === 'foundation' || saved === 'bridge' || saved === 'full') return saved;
    if (st.learningTierV75 === 'foundation' || st.learningTierV75 === 'bridge' || st.learningTierV75 === 'full') {
      return st.learningTierV75;
    }
    if (document.body.classList.contains('foundation-mode-v728') || st.foundationMode === true) {
      return 'foundation';
    }
    const track = String(st.roadmapTrack || '').toLowerCase();
    // v79.0: người mới bấm "Để sau" (chưa chọn lộ trình, chưa làm test) → mặc định Nền tảng, không bị band mặc định 6.0 đẩy lên Cầu nối
    const hasAssessmentV79 = Boolean(st.v66Placement) || (Array.isArray(st.diagnosticHistory) && st.diagnosticHistory.length > 0);
    if (!track && !hasAssessmentV79) return 'foundation';
    const b = st.currentBands || {};
    const avg = (Number(b.L || 5) + Number(b.R || 5) + Number(b.W || 5) + Number(b.S || 5)) / 4;
    if (['starter', 'pre0a', 'pre0b', 't0'].includes(track) || avg < 4.5) return 'foundation';
    if (track === 'foundation' || track === 't1' || track.includes('bridge') || avg < 6.25) return 'bridge';
    return 'full';
  }

  function computeBridgeProgressV75() {
    const st = getStateSafe();
    const comp = (st.completedItems && typeof st.completedItems === 'object') ? st.completedItems : {};
    const keys = Object.keys(comp).filter(k => comp[k]);

    const readCount = Math.max(
      keys.filter(k => k.startsWith('reading:') || /^r\d|^r-/.test(k)).length,
      Object.keys(st.readingScores || {}).length
    );
    const listenCount = Math.max(
      keys.filter(k => k.startsWith('listening:') || k.startsWith('fl-test:') || k.startsWith('deep-listen:') || /^l\d|^l-/.test(k)).length,
      Object.keys(st.listeningScores || {}).length
    );
    const writingHistCount = Array.isArray(st.writingHistory)
      ? st.writingHistory.length
      : (st.writingHistory && typeof st.writingHistory === 'object'
          ? Object.keys(st.writingHistory).filter(k => Array.isArray(st.writingHistory[k]) && st.writingHistory[k].length > 0).length
          : 0);
    const revHistCount = Array.isArray(st.v67RevisionHistory)
      ? new Set(st.v67RevisionHistory.map(r => r && r.promptId).filter(Boolean)).size
      : 0;
    const writeCount = Math.max(
      keys.filter(k => k.startsWith('writing:') || /^wt\d|^w\d/.test(k)).length,
      writingHistCount,
      revHistCount
    );
    const speakCount = Math.max(
      keys.filter(k => k.startsWith('speaking:') || /^s\d/.test(k)).length,
      Object.keys(st.speakingDone || {}).length
    );

    const manual2B = safeGetLS(LS_BRIDGE_2B_KEY) === '1' || Boolean(st.bridge2bUnlockedV75);
    // v79.0: cổng xét ĐIỂM thật (trung bình 3 lần gần nhất trong practiceBands), không chỉ đếm số bài
    const pbV79 = (st.practiceBands && typeof st.practiceBands === 'object') ? st.practiceBands : {};
    const avg3V79 = (arr) => {
      const a = Array.isArray(arr) ? arr.map(Number).filter(n => Number.isFinite(n) && n > 0).slice(-3) : [];
      return a.length ? Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 100) / 100 : 0;
    };
    // v87.1 Hotfix (P0-3): Quy đổi chính xác số câu đúng thô trong readingScores (correct / totalQs) sang Band IELTS, loại trừ bài Starter ngắn
    const pctToIeltsBandV87 = (pct) => (pct >= 0.88 ? 8.0 : pct >= 0.78 ? 7.0 : pct >= 0.68 ? 6.5 : pct >= 0.58 ? 6.0 : pct >= 0.48 ? 5.5 : pct >= 0.38 ? 5.0 : 4.5);
    const readLenMap = {};
    if (typeof READING_PASSAGES !== 'undefined' && Array.isArray(READING_PASSAGES)) {
      READING_PASSAGES.forEach(p => { if (p && p.id && Array.isArray(p.questions) && p.questions.length) readLenMap[p.id] = p.questions.length; });
    }
    const academicReadBands = Object.entries(st.readingScores || {})
      .filter(([k, v]) => !/^r-(?:b1|starter|s\d)/i.test(String(k)) && v != null)
      .map(([k, v]) => {
        if (typeof v === 'object') {
          if (Number.isFinite(Number(v.band))) return Number(v.band);
          if (Number.isFinite(Number(v.pct))) return pctToIeltsBandV87(Number(v.pct) / 100);
          return 0;
        }
        const raw = Number(v);
        const tot = readLenMap[k] || 10;
        if (!Number.isFinite(raw) || raw < 0) return 0;
        return pctToIeltsBandV87(Math.min(1, raw / Math.max(1, tot)));
      })
      .filter(n => Number.isFinite(n) && n >= 4.0 && n <= 9.0);
    const rAvgRaw = avg3V79(pbV79.R);
    const rAvg = academicReadBands.length >= 3 ? avg3V79(academicReadBands) : rAvgRaw;
    const lAvg = avg3V79(pbV79.L);
    const oldRule2B = readCount >= 3 && listenCount >= 3;
    const oldRuleFull = oldRule2B && writeCount >= 2 && speakCount >= 2;
    if (st && typeof st === 'object' && !st.v79BridgeGateInit && (typeof appState !== 'undefined' ? st === appState : true)) {
      // Người học cũ đã đạt mốc theo luật v78 thì giữ nguyên quyền (không khóa lại)
      st.v79BridgeGateInit = true;
      if (oldRule2B) st.bridge2bGrandfatherV79 = true;
      if (oldRuleFull) st.bridgeFullGrandfatherV79 = true;
      try { setTimeout(saveStateSafe, 0); } catch (e) {}
    }
    const scoreOk2B = rAvg >= 5.5 && lAvg >= 5.5;
    const scoreOkFull = rAvg >= 6.0 && lAvg >= 6.0;
    const isAdminUnlockedV7912 = Boolean(st.adminUnlockedAllV799) || safeGetLS('ielts_admin_unlocked_all_v799') === '1' || (document.body && document.body.classList.contains('admin-unlocked-all'));
    const stage2bUnlocked = isAdminUnlockedV7912 || manual2B || Boolean(st.bridge2bGrandfatherV79) || (oldRule2B && scoreOk2B);
    const readyForFull = isAdminUnlockedV7912 || Boolean(st.bridgeFullGrandfatherV79) || (stage2bUnlocked && writeCount >= 2 && speakCount >= 2 && scoreOkFull);
    return { readCount, listenCount, writeCount, speakCount, stage2bUnlocked, readyForFull, rAvg, lAvg, scoreOk2B, scoreOkFull, manual2B };
  }

  function applyLearningTierUI(tier) {
    const isFoundation = tier === 'foundation';
    const isBridge = tier === 'bridge';
    const prog = computeBridgeProgressV75();

    document.body.classList.toggle('foundation-mode-v728', isFoundation);
    document.body.classList.toggle('bridge-mode-v75', isBridge);
    document.body.classList.toggle('bridge-stage2b-unlocked', isBridge && prog.stage2bUnlocked);
    if (!isFoundation) {
      document.body.classList.remove('focus-stage0');
      try { localStorage.setItem('ielts_focus_mode_v60', '0'); } catch (e) {}
    }

    if (isBridge) {
      const locked = prog.stage2bUnlocked ? ['mocktest'] : ['writing', 'speaking', 'mocktest'];
      const activePanel = document.querySelector('.tab-panel.active');
      if (activePanel && locked.some(t => activePanel.id === 'tab-' + t)) {
        try { if (typeof switchTab === 'function') switchTab('dashboard'); } catch (e) {}
      }
    }
    // Explicitly sync #iphoneBottomNav 4-button layout across all 3 tiers (zero Thi thử, zero Thêm)
    const iosNav = document.getElementById('iphoneBottomNav');
    if (iosNav) {
      iosNav.style.gridTemplateColumns = 'repeat(4, minmax(0, 1fr))';
      iosNav.querySelectorAll('[data-ios-role="fmode"]').forEach(el => {
        el.style.setProperty('display', isFoundation ? 'flex' : 'none', 'important');
      });
      iosNav.querySelectorAll('[data-ios-role="non-fmode"]').forEach(el => {
        el.style.setProperty('display', isFoundation ? 'none' : 'flex', 'important');
      });
      iosNav.querySelectorAll('.ios-lbl-fmode').forEach(el => {
        el.style.setProperty('display', isFoundation ? 'inline' : 'none', 'important');
      });
      iosNav.querySelectorAll('.ios-lbl-default').forEach(el => {
        el.style.setProperty('display', isFoundation ? 'none' : 'inline', 'important');
      });
    }
    renderTierSwitcherV75(tier);
    renderBridgeRailV75(tier, prog);
    try {
      const bDet = document.getElementById('core800BrowseDetails');
      if (bDet) bDet.open = !isFoundation;
      if (typeof window.updateHeaderAndKPIs === 'function') window.updateHeaderAndKPIs();
    } catch (e) {}
  }
  window.syncLearningTierUIV75 = function syncLearningTierUIV75(explicitTier) {
    const tier = (explicitTier === 'foundation' || explicitTier === 'bridge' || explicitTier === 'full')
      ? explicitTier
      : getLearningTierV75();
    applyLearningTierUI(tier);
  };

  function setLearningTierV75(tier, opts) {
    if (!['foundation', 'bridge', 'full'].includes(tier)) return;
    const st = getStateSafe();
    st.learningTierV75 = tier;
    st.foundationMode = (tier === 'foundation');
    // v79.0: đồng bộ lộ trình (roadmapTrack) theo tầng để thẻ nhiệm vụ không phát bài của chặng cũ
    try {
      const curTrackV79 = String(st.roadmapTrack || '');
      const preTracksV79 = ['', 'starter', 'pre0a', 'pre0b', 'pre28w', 't0'];
      if (tier === 'foundation' && !['starter', 'pre0a', 'pre0b', 'pre28w'].includes(curTrackV79)) {
        st.roadmapTrack = (st.v66Placement && st.v66Placement.trackId === 'pre0b') ? 'pre0b' : 'pre0a';
      } else if (tier === 'bridge' && preTracksV79.includes(curTrackV79)) {
        st.roadmapTrack = 'foundation';
      } else if (tier === 'full' && (preTracksV79.includes(curTrackV79) || curTrackV79 === 'foundation' || curTrackV79 === 't1')) {
        st.roadmapTrack = 'accelerate';
      }
    } catch (e) {}
    try {
      localStorage.setItem(LS_TIER_KEY, tier);
      localStorage.setItem('ielts_foundation_mode_v728', tier === 'foundation' ? '1' : '0');
    } catch (e) {}

    if (typeof window.setFoundationModeV728 === 'function') {
      window.setFoundationModeV728(tier === 'foundation', { silent: true, fromV75: true });
    }
    applyLearningTierUI(tier);
    saveStateSafe();
    try { if (typeof renderRoadmap === 'function') renderRoadmap(); } catch (e) {}

    if (tier === 'foundation' || tier === 'bridge') {
      try {
        localStorage.setItem('ielts_dash_sub_v61', 'today');
        const todayBtn = document.getElementById('dashSubTodayBtn');
        if (todayBtn && !document.body.classList.contains('dash-view-today')) todayBtn.click();
      } catch (e) {}
    }
    try { if (typeof window.refreshTodayV79 === 'function') window.refreshTodayV79(); } catch (e) {}

    if (!(opts && opts.silent) && typeof showToast === 'function') {
      const msgMap = {
        foundation: '🌱 Đã bật Chế độ Nền tảng (<4.5): 8 chặng xây gốc & thanh đáy iPhone 4 nút.',
        bridge: '🌉 Đã bật Chế độ Cầu nối (4.5–6.5): Mở Reading & Listening Học thuật trước, sau đó mở dần Writing/Speaking & Thi thử.',
        full: '🏆 Đã mở Chế độ Toàn phần (6.5–8.5+): Hiển thị đủ 10 tab & Phòng Thi thử 180 phút.'
      };
      showToast(msgMap[tier], 'success');
    }
  }
  window.setLearningTierV75 = setLearningTierV75;
  window.getLearningTierV79 = getLearningTierV75;
  window.computeBridgeProgressV79 = computeBridgeProgressV75;

  function requestTierChangeV75(targetTier) {
    const current = getLearningTierV75();
    if (current === targetTier) return;
    const rank = { foundation: 0, bridge: 1, full: 2 };

    // Admin unlocked: allow free instant switching across all 3 tiers without Mini-Test
    const stAdmin = getStateSafe();
    if (stAdmin.adminUnlockedAllV799 || safeGetLS('ielts_admin_unlocked_all_v799') === '1' || document.body.classList.contains('admin-unlocked-all')) {
      setLearningTierV75(targetTier, { silent: false });
      return;
    }

    // Downgrading is always allowed without a test
    if (rank[targetTier] < rank[current]) {
      setLearningTierV75(targetTier, { silent: false });
      return;
    }

    // Check natural graduation first
    if (current === 'foundation' && targetTier === 'bridge') {
      const steps = (typeof window.computeFoundationRailStepsV728 === 'function') ? window.computeFoundationRailStepsV728() : [];
      if (steps.length && steps.every(s => s.passed)) {
        setLearningTierV75('bridge', { silent: false });
        return;
      }
      openMiniUnlockTestV75('earlyBridge', 'Mở khóa sớm Chế độ Cầu nối (4.5–6.5)', () => {
        setLearningTierV75('bridge', { silent: false });
      });
      return;
    }

    if (targetTier === 'full') {
      const prog = computeBridgeProgressV75();
      if (current === 'bridge' && prog.readyForFull) {
        setLearningTierV75('full', { silent: false });
        return;
      }
      openMiniUnlockTestV75('earlyFull', 'Mở khóa sớm Toàn bộ 10 tab & Thi thử (6.5–8.5+)', () => {
        setLearningTierV75('full', { silent: false });
      });
    }
  }
  window.requestTierChangeV75 = requestTierChangeV75;

  function renderTierSwitcherV75(activeTier) {
    const subBar = document.getElementById('dashSubTabsBar');
    if (!subBar) return;
    subBar.classList.add('v75-tier-mounted');

    let wrap = document.getElementById('tierSwitcherBarV75');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'tierSwitcherBarV75';
      wrap.className = 'inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200';
      subBar.appendChild(wrap);
    }

    const tiers = [
      { id: 'foundation', name: '🌱 Nền tảng', band: '<4.5' },
      { id: 'bridge', name: '🌉 Cầu nối', band: '4.5–6.5' },
      { id: 'full', name: '🏆 Toàn phần', band: '6.5–8.5+' }
    ];
    const activeCls = 'px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-slate-900 text-white shadow-xs transition-colors';
    const inactiveCls = 'px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-600 hover:bg-white hover:text-slate-900 transition-colors';

    // Build buttons once with structured spans so switching tiers never causes font-size zoom/shrink flicker
    if (wrap.querySelectorAll('[data-tier-v75]').length !== tiers.length) {
      wrap.innerHTML = tiers.map(t => {
        const isAct = t.id === activeTier;
        return '<button type="button" data-tier-v75="' + t.id + '" aria-pressed="' + (isAct ? 'true' : 'false') + '" class="' + (isAct ? activeCls : inactiveCls) + '">' +
          '<span class="v7913-tier-name">' + t.name + '</span>' +
          '<span class="v7913-tier-band">' + t.band + '</span>' +
        '</button>';
      }).join('');
      wrap.querySelectorAll('[data-tier-v75]').forEach(btn => {
        btn.addEventListener('click', () => requestTierChangeV75(btn.dataset.tierV75));
      });
    } else {
      wrap.querySelectorAll('[data-tier-v75]').forEach(btn => {
        const isAct = btn.dataset.tierV75 === activeTier;
        const nextCls = isAct ? activeCls : inactiveCls;
        if (btn.className !== nextCls) btn.className = nextCls;
        btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
    }
  }

  function renderBridgeRailV75(tier, prog) {
    const dash = document.getElementById('tab-dashboard');
    if (!dash) return;
    let rail = document.getElementById('bridgeRailV75');
    if (tier !== 'bridge') {
      if (rail) rail.classList.add('hidden');
      return;
    }

    if (!rail) {
      rail = document.createElement('section');
      rail.id = 'bridgeRailV75';
      rail.className = 'rounded-2xl border-2 border-indigo-200 bg-white p-4 sm:p-5 shadow-sm space-y-4';
      const anchor = document.getElementById('dashSubTabsBar');
      if (anchor && anchor.nextSibling) dash.insertBefore(rail, anchor.nextSibling);
      else dash.prepend(rail);
    }
    rail.classList.remove('hidden');

    const rlPct = Math.min(100, Math.round(((Math.min(3, prog.readCount) + Math.min(3, prog.listenCount)) / 6) * 100));
    const wsPct = Math.min(100, Math.round(((Math.min(2, prog.writeCount) + Math.min(2, prog.speakCount)) / 4) * 100));

    rail.innerHTML =
      '<div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">' +
        '<div class="space-y-1">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-indigo-100 text-indigo-800">🌉 CHẾ ĐỘ CẦU NỐI v75 • BAND 4.5 → 6.5</span>' +
            '<span class="text-xs font-bold text-slate-500">Mở dần Reading &amp; Listening trước Writing, Speaking &amp; Thi thử</span>' +
          '</div>' +
          '<h2 class="text-base sm:text-lg font-extrabold text-slate-900">Lộ trình Chuyển cấp B1 → B2 không sốc kiến thức</h2>' +
        '</div>' +
        '<button type="button" id="bridgeUnlockFullEarlyBtnV75" class="px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-extrabold">📝 Mở sớm 10 tab (Mini-Test 10 câu)</button>' +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' +
        // Stage 2A
        '<div class="rounded-xl border-2 border-indigo-300 bg-indigo-50/40 p-3.5 space-y-2.5">' +
          '<div class="flex items-center justify-between gap-2"><span class="text-xs font-extrabold text-indigo-900">Pha 2A • Input Học thuật (Đọc–Nghe)</span><span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">▶ Đang mở</span></div>' +
          '<p class="text-xs text-slate-600">Luyện <strong>Reading Academic</strong> &amp; <strong>Listening</strong> trước. Hoàn thành 3 Reading + 3 Listening <strong>và</strong> đạt điểm trung bình 3 bài gần nhất <strong>Reading &amp; Listening ≥ 5.5</strong> để mở Writing &amp; Speaking.</p>' +
          '<div class="text-[11px] font-bold text-slate-700 flex justify-between"><span>Reading: ' + prog.readCount + '/3 • Listening: ' + prog.listenCount + '/3</span><span>' + rlPct + '%</span></div>' +
          '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-indigo-600 rounded-full" style="width:' + rlPct + '%"></div></div>' +
          '<div id="bridgeScoreGateV79" class="text-[11px] font-bold ' + (prog.scoreOk2B ? 'text-emerald-700' : 'text-amber-700') + '">Điểm TB 3 bài gần nhất: Reading ' + (prog.rAvg ? prog.rAvg.toFixed(1) : '—') + ' • Listening ' + (prog.lAvg ? prog.lAvg.toFixed(1) : '—') + ' (cần ≥ 5.5)' + (prog.scoreOk2B ? ' ✓' : '') + '</div>' +
          '<div class="flex flex-wrap gap-1.5 pt-1">' +
            '<button type="button" data-bridge-go="reading" class="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">Mở Reading →</button>' +
            '<button type="button" data-bridge-go="listening" class="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold">Mở Listening →</button>' +
            '<button type="button" data-v79-slow="1" class="px-2.5 py-1.5 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-900 text-xs font-extrabold">🐢 Hội thoại chậm A2→B1 (10 bài)</button>' +
          '</div>' +
        '</div>' +
        // Stage 2B
        '<div class="rounded-xl border ' + (prog.stage2bUnlocked ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-slate-50') + ' p-3.5 space-y-2.5">' +
          '<div class="flex items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-900">Pha 2B • Output Học thuật (Viết–Nói)</span>' +
            (prog.stage2bUnlocked ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">✓ Đã mở</span>' : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-600">🔒 Đang khóa</span>') +
          '</div>' +
          '<p class="text-xs text-slate-600">Mở khóa <strong>Writing (Task 1 &amp; 2)</strong> và <strong>Speaking 3 Part</strong>. Hoàn thành 2 Writing + 2 Speaking và giữ Reading &amp; Listening ≥ 6.0 (TB 3 bài gần nhất) để lên Toàn phần, mở Phòng Thi thử.</p>' +
          '<div class="text-[11px] font-bold text-slate-700 flex justify-between"><span>Writing: ' + prog.writeCount + '/2 • Speaking: ' + prog.speakCount + '/2</span><span>' + wsPct + '%</span></div>' +
          '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-emerald-500 rounded-full" style="width:' + wsPct + '%"></div></div>' +
          (prog.stage2bUnlocked
            ? '<div class="flex flex-wrap gap-1.5 pt-1"><button type="button" data-bridge-go="writing" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">Mở Writing →</button><button type="button" data-bridge-go="speaking" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-extrabold">Mở Speaking →</button></div>'
            : '<button type="button" id="bridgeUnlock2bEarlyBtnV75" class="px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-extrabold">📝 Mở khóa sớm (Mini-Test 10 câu)</button>') +
        '</div>' +
        // Stage 3
        '<div class="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2.5">' +
          '<div class="flex items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-900">Pha 3 • Thi thử 180p (6.5–8.5+)</span>' + (prog.readyForFull ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">✓ Sẵn sàng</span>' : (prog.stage2bUnlocked ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800">⏳ Đang tích lũy</span>' : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-600">🔒 Chờ Pha 2B</span>')) + '</div>' +
          '<p class="text-xs text-slate-600">Mở khóa toàn bộ 10 tab &amp; 12 bộ Đề Thi thử Full-Length chuẩn CD-IELTS + Phiếu Báo Điểm TRF.</p>' +
          (prog.readyForFull
            ? '<button type="button" id="bridgeGraduateFullBtnV75" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">🎓 Lên Toàn phần 10 tab →</button>'
            : '<p class="text-[11px] text-slate-500 font-semibold">Cần: Writing ' + Math.min(2, prog.writeCount) + '/2 • Speaking ' + Math.min(2, prog.speakCount) + '/2 • Reading ' + (prog.rAvg ? prog.rAvg.toFixed(1) : '—') + ' &amp; Listening ' + (prog.lAvg ? prog.lAvg.toFixed(1) : '—') + ' ≥ 6.0. Hoặc vượt Mini-Test 10 câu ở nút phía trên.</p>') +
        '</div>' +
      '</div>';

    rail.querySelectorAll('[data-bridge-go]').forEach(b => {
      b.addEventListener('click', () => {
        try { if (typeof switchTab === 'function') switchTab(b.dataset.bridgeGo); } catch (e) {}
      });
    });
    const early2b = document.getElementById('bridgeUnlock2bEarlyBtnV75');
    if (early2b) {
      early2b.addEventListener('click', () => {
        if (!window.confirm('Mở khóa sớm sẽ BỎ QUA cổng điểm Reading & Listening ≥ 5.5.\n\nViết/Nói khi nền đọc–nghe còn yếu dễ dẫn tới học thuộc bài mẫu mà không tự diễn đạt được. Bạn vẫn cần đạt Mini-Test ≥ 8/10.\n\nTiếp tục?')) return;
        openMiniUnlockTestV75('earlyWritingSpeaking', 'Mở khóa sớm Writing & Speaking (Pha 2B)', () => {
          const st = getStateSafe();
          st.bridge2bUnlockedV75 = true;
          try { localStorage.setItem(LS_BRIDGE_2B_KEY, '1'); } catch (e) {}
          saveStateSafe();
          applyLearningTierUI('bridge');
          if (typeof showToast === 'function') showToast('🎉 Đạt Mini-Test ≥ 8/10! Đã mở khóa Writing & Speaking.', 'success');
        });
      });
    }
    const earlyFull = document.getElementById('bridgeUnlockFullEarlyBtnV75');
    if (earlyFull) earlyFull.addEventListener('click', () => {
      if (!window.confirm('Lên Toàn phần sớm sẽ bỏ qua cổng điểm của Cầu nối (R/L ≥ 6.0, 2 Writing + 2 Speaking). Đề thi thử 180 phút có thể quá sức nếu nền chưa chắc. Bạn vẫn cần đạt Mini-Test ≥ 8/10. Tiếp tục?')) return;
      requestTierChangeV75('full');
    });
    const gradFull = document.getElementById('bridgeGraduateFullBtnV75');
    if (gradFull) gradFull.addEventListener('click', () => setLearningTierV75('full', { silent: false }));
  }

  // Guard switchTab for Bridge Mode locked tabs
  function patchSwitchTabForBridgeV75() {
    if (typeof window.switchTab !== 'function' || window.switchTab.__v75BridgePatched) return;
    const orig = window.switchTab;
    window.switchTab = function patchedSwitchTabV75(tabId, opts) {
      // Close any stray fullscreen hub/test modals so they never block the new tab
      ['preIeltsHubModalV66', 'v70PreHubModal', 'preIeltsV70Modal', 'preIeltsModalV70', 'speakingA0ModalV74', 'miniTestModalV75'].forEach(mid => {
        const m = document.getElementById(mid);
        if (m && !m.classList.contains('hidden')) m.classList.add('hidden');
      });
      const tier = getLearningTierV75();
      if (tier === 'bridge') {
        const prog = computeBridgeProgressV75();
        const locked = prog.stage2bUnlocked ? ['mocktest'] : ['writing', 'speaking', 'mocktest'];
        if (locked.includes(tabId)) {
          if (!(opts && opts.silent) && typeof showToast === 'function') {
            showToast('🌉 Chế độ Cầu nối (4.5–6.5): Hoàn thành mốc Reading/Listening hoặc làm Mini-Test 10 câu trên Tổng quan để mở mục này.', 'info');
          }
          tabId = 'dashboard';
        }
      }
      return orig.call(this, tabId, opts);
    };
    window.switchTab.__v75BridgePatched = true;
  }

  // ==================== 3. GOM TAB CON GỌN GÀNG CHO LISTENING & TỪ VỰNG (4 TAB CON) ====================
  function setupCompactVocabSubTabsV75() {
    const navWrap = document.getElementById('vocabNavContainer');
    if (!navWrap || document.getElementById('vocabV75SubTabs')) return;

    const bar = document.createElement('div');
    bar.id = 'vocabV75SubTabs';
    bar.className = 'v75-subtabs-bar bg-slate-100 p-1.5 rounded-xl border border-slate-200';
    bar.innerHTML =
      '<button type="button" data-v75="banks" class="px-2.5 py-2 rounded-lg text-xs font-extrabold bg-slate-900 text-white shadow-xs transition-all">📚 Kho từ &amp; SRS</button>' +
      '<button type="button" data-v75="practice" class="px-2.5 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-white transition-all">✍️ Luyện tập</button>' +
      '<button type="button" data-v75="phonics" class="px-2.5 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-white transition-all">🔤 Ngữ âm (IPA)</button>' +
      '<button type="button" data-v75="advanced" class="px-2.5 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-white transition-all">🎓 Nâng cao 8.0+</button>';

    // Hide original 3-button row cleanly while keeping DOM IDs intact
    const firstRow = navWrap.firstElementChild;
    if (firstRow) firstRow.classList.add('hidden');
    navWrap.prepend(bar);

    function syncVocabV75Visuals(key) {
      bar.querySelectorAll('[data-v75]').forEach(b => {
        const on = b.dataset.v75 === key;
        b.className = on
          ? 'px-2.5 py-2 rounded-lg text-xs font-extrabold bg-slate-900 text-white shadow-xs transition-all'
          : 'px-2.5 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-white transition-all';
      });
      if (key !== 'phonics') {
        const phBar = document.getElementById('vocabGroupPhonicsBarV75');
        if (phBar) phBar.classList.add('hidden');
      }
    }
    window.syncVocabV75SubTabUI = syncVocabV75Visuals;

    function activateVocabSubTab(key) {
      syncVocabV75Visuals(key);
      const subWrap = document.getElementById('vocabSubModeWrap');
      let phBar = document.getElementById('vocabGroupPhonicsBarV75');
      if (subWrap && !phBar) {
        phBar = document.createElement('div');
        phBar.id = 'vocabGroupPhonicsBarV75';
        phBar.className = 'vocab-grp-panel hidden flex flex-wrap items-center gap-1.5 text-xs font-semibold';
        phBar.innerHTML =
          '<button type="button" id="v75OpenPhonicsBtn" class="px-3 py-1.5 rounded-lg bg-white text-indigo-700 font-extrabold shadow-xs hover:bg-indigo-50">🔤 30 Bài Phonics (Bẫy âm Việt)</button>' +
          '<button type="button" id="v75OpenIpa44Btn" class="px-3 py-1.5 rounded-lg bg-white text-emerald-700 font-extrabold shadow-xs hover:bg-emerald-50">🗣️ 44 Âm IPA chuẩn khẩu hình</button>';
        subWrap.appendChild(phBar);
        phBar.querySelector('#v75OpenPhonicsBtn').addEventListener('click', () => {
          if (window.PreIeltsBridgeV70 && typeof window.PreIeltsBridgeV70.open === 'function') window.PreIeltsBridgeV70.open('phonics');
        });
        phBar.querySelector('#v75OpenIpa44Btn').addEventListener('click', () => {
          if (typeof window.openPreIeltsHubV66 === 'function') window.openPreIeltsHubV66('ipa');
        });
      }
      if (key === 'phonics') {
        if (subWrap) {
          subWrap.querySelectorAll('.vocab-grp-panel').forEach(p => p.classList.add('hidden'));
          if (phBar) phBar.classList.remove('hidden');
        }
        // Keep clean inline Phonics & IPA 44 action bar visible without popup ambush
        return;
      }
      if (phBar) phBar.classList.add('hidden');
      const origGrpBtn = navWrap.querySelector('.vocab-grp-btn[data-vgrp="' + key + '"]');
      if (origGrpBtn) origGrpBtn.click();
    }

    bar.querySelectorAll('[data-v75]').forEach(btn => {
      btn.addEventListener('click', () => activateVocabSubTab(btn.dataset.v75));
    });
  }

  function setupCompactListeningSubTabsV75() {
    const oldTabs = document.getElementById('listeningModeTabs');
    if (!oldTabs || document.getElementById('listeningV75SubTabs')) return;

    const bar = document.createElement('div');
    bar.id = 'listeningV75SubTabs';
    bar.className = 'v75-subtabs-bar bg-white rounded-2xl border border-slate-200 p-1.5 shadow-2xs';
    bar.innerHTML =
      '<button type="button" data-l75="part" class="px-2.5 py-2 rounded-xl text-xs font-extrabold bg-brand-600 text-white shadow-xs transition-all">🎧 Luyện Part (1–4)</button>' +
      '<button type="button" data-l75="dictation" class="px-2.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">✍️ Nghe chép &amp; S1</button>' +
      '<button type="button" data-l75="fulltest" class="px-2.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">🎯 Full Test 40 câu</button>' +
      '<button type="button" data-l75="roadmap" class="px-2.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">🗺️ Lộ trình Nghe</button>';

    oldTabs.classList.add('hidden');
    oldTabs.parentNode.insertBefore(bar, oldTabs);

    // Quick sub-pill bar for Dictation + S1 + Speaking A0 (for iPhone Nghe-Nói!)
    const dictQuick = document.createElement('div');
    dictQuick.id = 'listeningV75DictQuickBar';
    dictQuick.className = 'hidden flex flex-nowrap overflow-x-auto items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200';
    dictQuick.innerHTML =
      '<button type="button" data-ldq="dictation" class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-white text-slate-900 shadow-xs">✍️ Nghe chép Dictation</button>' +
      '<button type="button" data-ldq="s1drill" class="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-white">🔤 Luyện Tên/Số S1</button>' +
      '<button type="button" data-ldq="speaka0" class="px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200">🗣️ 15 Bài Nói A0–A2</button>';
    bar.parentNode.insertBefore(dictQuick, bar.nextSibling);

    // Collapsible audio tools toggle in Listening to cut visual clutter
    const listenTab = document.getElementById('tab-listening');
    const audioBar = document.getElementById('listeningAudioControlBar');
    if (listenTab && audioBar && !document.getElementById('listenToggleToolsBtnV75')) {
      listenTab.classList.add('v75-listen-tools-collapsed');
      const toggleWrap = document.createElement('div');
      toggleWrap.className = 'flex justify-end';
      toggleWrap.innerHTML = '<button type="button" id="listenToggleToolsBtnV75" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-bold">🎚 Mở tùy chỉnh âm thanh &amp; ôn sâu</button>';
      audioBar.appendChild(toggleWrap);
      document.getElementById('listenToggleToolsBtnV75').addEventListener('click', (e) => {
        const collapsed = listenTab.classList.toggle('v75-listen-tools-collapsed');
        e.currentTarget.textContent = collapsed ? '🎚 Mở tùy chỉnh âm thanh & ôn sâu' : '▲ Thu gọn tùy chỉnh âm thanh';
      });
    }

    function setDictQuickActive(activeKey) {
      dictQuick.querySelectorAll('[data-ldq="dictation"], [data-ldq="s1drill"]').forEach(b => {
        const on = b.dataset.ldq === activeKey;
        b.className = on
          ? 'px-3 py-1.5 rounded-lg text-xs font-extrabold bg-white text-slate-900 shadow-xs'
          : 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-white';
      });
    }

    function activateListenSubTab(key, opts) {
      bar.querySelectorAll('[data-l75]').forEach(b => {
        const on = b.dataset.l75 === key;
        b.className = on
          ? 'px-2.5 py-2 rounded-xl text-xs font-extrabold bg-brand-600 text-white shadow-xs transition-all'
          : 'px-2.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all';
      });
      dictQuick.classList.toggle('hidden', key !== 'dictation');
      if (key === 'dictation') setDictQuickActive('dictation');
      if (opts && opts.visualOnly) return;
      const btnMap = {
        part: 'listenModeExamBtn',
        dictation: 'listenModeDictationBtn',
        fulltest: 'listenModeFullTestBtn',
        roadmap: 'listenModeRoadmapBtn'
      };
      const targetBtn = document.getElementById(btnMap[key]);
      if (targetBtn) targetBtn.click();
    }

    bar.querySelectorAll('[data-l75]').forEach(btn => {
      btn.addEventListener('click', () => activateListenSubTab(btn.dataset.l75));
    });

    dictQuick.querySelectorAll('[data-ldq]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.ldq;
        if (k === 'speaka0') {
          if (typeof window.openSpeakingA0StudioV74 === 'function') window.openSpeakingA0StudioV74();
          return;
        }
        setDictQuickActive(k);
        const t = document.getElementById(k === 's1drill' ? 'listenModeS1DrillBtn' : 'listenModeDictationBtn');
        if (t) t.click();
      });
    });

    window.activateListenSubTabV75 = activateListenSubTab;
  }

  // ==================== 4. THANH ĐÁY IPHONE 4 NÚT Ở CHẾ ĐỘ NỀN TẢNG ====================
  function bindIphoneFoundationNavV75() {
    const lsBtn = document.getElementById('iosFmodeListenSpeakBtn');
    if (lsBtn && !lsBtn.__v75Bound) {
      lsBtn.__v75Bound = true;
      lsBtn.addEventListener('click', () => {
        try { if (typeof switchTab === 'function') switchTab('listening'); } catch (e) {}
        if (typeof window.activateListenSubTabV75 === 'function') {
          window.activateListenSubTabV75('dictation');
        }
        // Highlight active state on iPhone nav
        document.querySelectorAll('#iphoneBottomNav .ios-tab-btn').forEach(b => b.classList.remove('text-brand-600'));
        lsBtn.classList.add('text-brand-600');
      });
    }
    const gBtn = document.getElementById('iosFmodeGrammarBtn');
    if (gBtn && !gBtn.__v75Bound) {
      gBtn.__v75Bound = true;
      gBtn.addEventListener('click', () => {
        try { if (typeof switchTab === 'function') switchTab('grammar'); } catch (e) {}
      });
    }
  }


  // ==================== P1.5 (v75.3): CORE 800 FOCUSED 10-WORD DAILY SESSION ====================
  function initCore800FocusSessionV753() {
    const startBtn = document.getElementById('core800StartFocus10Btn');
    const stage = document.getElementById('core800FocusStage');
    const browseDet = document.getElementById('core800BrowseDetails');
    if (!startBtn || !stage || startBtn.__v753Bound) return;
    startBtn.__v753Bound = true;

    // Auto-open browse list only in non-foundation modes; keep collapsed in Foundation Mode for focus
    if (browseDet) {
      browseDet.open = !document.body.classList.contains('foundation-mode-v728');
    }

    let deck = [];
    let idx = 0;
    let addedCount = 0;

    function getPool() {
      const words = (typeof CORE_800_WORDS_V58 !== 'undefined' && Array.isArray(CORE_800_WORDS_V58)) ? CORE_800_WORDS_V58 : [];
      const st = getStateSafe();
      const srs = (st && st.vocabSrs) || {};
      const unlearned = words.filter(w => w && !srs[w.id]);
      return (unlearned.length ? unlearned : words).slice(0, 10);
    }

    function speakText(txt) {
      try {
        if (typeof speakEnglish === 'function') return speakEnglish(txt);
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(String(txt || ''));
          u.lang = 'en-GB';
          u.rate = 0.92;
          (window.safeSpeakUtteranceV843 ? window.safeSpeakUtteranceV843(u) : window.speechSynthesis.speak(u));
        }
      } catch (e) {}
    }

    function addWordToSrs(w) {
      if (!w || !w.id) return;
      const st = getStateSafe();
      if (!st.vocabSrs || typeof st.vocabSrs !== 'object') st.vocabSrs = {};
      if (!st.vocabMastery || typeof st.vocabMastery !== 'object') st.vocabMastery = {};
      if (!st.vocabSrs[w.id]) {
        st.vocabSrs[w.id] = { interval: 1, ease: 2.5, reps: 1, nextReviewAt: Date.now() + 86400000, addedAt: Date.now() };
        addedCount++;
      }
      if (!st.vocabMastery[w.id]) st.vocabMastery[w.id] = 'learning';
      try {
        if (typeof window.ensureCore800CardInVocabV81 === 'function') window.ensureCore800CardInVocabV81(w);
      } catch (e) {}
      saveStateSafe();
      try {
        if (typeof rebuildVocabQueue === 'function') rebuildVocabQueue();
        if (typeof renderVocabLevelFilters === 'function') renderVocabLevelFilters();
        if (typeof renderVocabList === 'function') renderVocabList();
        if (typeof window.refreshVocabStudioHeaderV724 === 'function') window.refreshVocabStudioHeaderV724();
        if (typeof updateHeaderAndKPIs === 'function') updateHeaderAndKPIs();
        if (typeof window.renderFoundationRailV728 === 'function') window.renderFoundationRailV728();
        if (typeof window.updateCore800ProgressV59 === 'function') {
          window.updateCore800ProgressV59();
        } else {
          const progText = document.getElementById('core800ProgressText');
          const progBar = document.getElementById('core800ProgressBar');
          const words = (typeof CORE_800_WORDS_V58 !== 'undefined' && Array.isArray(CORE_800_WORDS_V58)) ? CORE_800_WORDS_V58 : [];
          const cnt = words.filter(x => st.vocabSrs[x.id]).length;
          if (progText) progText.textContent = 'Tiến độ Chặng 0: ' + cnt + ' / 800 từ đã đưa vào SRS (' + Math.round((cnt / 800) * 100) + '%)';
          if (progBar) progBar.style.width = Math.min(100, Math.round((cnt / 800) * 100)) + '%';
        }
        const stFilter = document.getElementById('core800StatusFilter');
        if (stFilter) stFilter.dispatchEvent(new Event('change'));
        if (window.VocabSrsV69 && typeof window.VocabSrsV69.refreshHub === 'function') window.VocabSrsV69.refreshHub();
      } catch (e) {}
    }

    function renderCard() {
      if (!deck.length) {
        stage.innerHTML = '<div class="rounded-xl bg-white border border-emerald-200 p-4 text-xs text-slate-700">Đang tải danh sách Core 800... Vui lòng bấm lại sau 1 giây.</div>';
        return;
      }
      if (idx >= deck.length) {
        stage.innerHTML =
          '<div class="rounded-2xl bg-white border border-emerald-300 p-5 text-center space-y-3">' +
            '<p class="text-lg font-extrabold text-emerald-800">🎉 Hoàn thành phiên 10 từ hôm nay!</p>' +
            '<p class="text-xs sm:text-sm text-slate-600">Bạn vừa đưa thêm <strong>' + addedCount + ' từ</strong> vào hệ thống lặp lại ngắt quãng SM-2 SRS.</p>' +
            '<div class="flex flex-wrap justify-center gap-2">' +
              '<button type="button" id="c800FocusAgainBtn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">▶ Học tiếp 10 từ mới</button>' +
              '<button type="button" id="c800FocusCloseBtn" class="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold">Đóng phiên</button>' +
            '</div>' +
          '</div>';
        stage.querySelector('#c800FocusAgainBtn')?.addEventListener('click', () => {
          deck = getPool(); idx = 0; addedCount = 0; renderCard();
        });
        stage.querySelector('#c800FocusCloseBtn')?.addEventListener('click', () => {
          stage.classList.add('hidden');
          startBtn.textContent = '▶ Bắt đầu phiên 10 từ hôm nay';
        });
        return;
      }
      const w = deck[idx];
      const pct = Math.round(((idx + 1) / deck.length) * 100);
      const exClean = escHtml(w.ex || '').replace(/\*\*([^*]+)\*\*/g, '<strong class="text-indigo-800">$1</strong>');
      stage.innerHTML =
        '<div class="rounded-2xl bg-white border border-emerald-200 shadow-sm p-4 sm:p-5 space-y-3.5">' +
          '<div class="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">' +
            '<span>Thẻ ' + (idx + 1) + ' / ' + deck.length + ' • ' + escHtml(w.theme || 'Core 800') + '</span>' +
            '<button type="button" id="c800FocusExitBtn" class="text-slate-400 hover:text-slate-700 font-bold">✕ Thu gọn</button>' +
          '</div>' +
          '<div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-emerald-500 transition-all" style="width:' + pct + '%"></div></div>' +
          '<div class="space-y-1.5">' +
            '<div class="flex flex-wrap items-baseline gap-2">' +
              '<span class="text-2xl font-extrabold text-slate-900">' + escHtml(w.word || '') + '</span>' +
              '<span class="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">' + escHtml(w.pos || '') + '</span>' +
              '<span class="text-sm font-mono font-semibold text-indigo-700">' + escHtml(w.ipa || '') + '</span>' +
            '</div>' +
            '<p class="text-base font-extrabold text-emerald-800">' + escHtml(w.vi || '') + '</p>' +
          '</div>' +
          '<div class="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1">' +
            '<p class="text-xs sm:text-sm text-slate-800 leading-relaxed">' + exClean + '</p>' +
            (w.exVi ? '<p class="text-xs text-slate-500">↳ ' + escHtml(w.exVi) + '</p>' : '') +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-2 pt-1">' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" id="c800SayWordBtn" class="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-indigo-50 text-xs font-bold text-slate-700">🔊 Nghe từ</button>' +
              '<button type="button" id="c800SayExBtn" class="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-indigo-50 text-xs font-bold text-slate-700">🔊 Nghe câu</button>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" id="c800SkipBtn" class="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-600">Bỏ qua</button>' +
              '<button type="button" id="c800SaveNextBtn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs">+ Lưu SRS &amp; Tiếp →</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      stage.querySelector('#c800FocusExitBtn')?.addEventListener('click', () => {
        stage.classList.add('hidden');
        startBtn.textContent = '▶ Bắt đầu phiên 10 từ hôm nay';
      });
      stage.querySelector('#c800SayWordBtn')?.addEventListener('click', () => speakText(w.word));
      stage.querySelector('#c800SayExBtn')?.addEventListener('click', () => speakText(String(w.ex || '').replace(/\*\*/g, '')));
      stage.querySelector('#c800SkipBtn')?.addEventListener('click', () => { idx++; renderCard(); });
      stage.querySelector('#c800SaveNextBtn')?.addEventListener('click', () => {
        addWordToSrs(w);
        idx++;
        renderCard();
      });
    }

    startBtn.addEventListener('click', () => {
      if (!stage.classList.contains('hidden')) {
        stage.classList.add('hidden');
        startBtn.textContent = '▶ Bắt đầu phiên 10 từ hôm nay';
        return;
      }
      deck = getPool();
      idx = 0;
      addedCount = 0;
      stage.classList.remove('hidden');
      startBtn.textContent = '⏸ Thu gọn phiên học';
      renderCard();
    });
  }

  // ==================== BOOTSTRAP ====================
  let _v75BootDone = false;
  function bootV75() {
    if (_v75BootDone) return;
    _v75BootDone = true;

    patchSwitchTabForBridgeV75();
    setupCompactVocabSubTabsV75();
    setupCompactListeningSubTabsV75();
    bindIphoneFoundationNavV75();
    initCore800FocusSessionV753();

    // Live Bridge Mode progress sync whenever appState is saved or user returns to Dashboard
    if (typeof window.saveState === 'function' && !window.__saveStateWrappedV75) {
      window.__saveStateWrappedV75 = true;
      const _origSaveV75 = window.saveState;
      let _bridgeSyncTimer = null;
      window.saveState = function wrappedSaveStateV75() {
        const ret = _origSaveV75.apply(this, arguments);
        if (getLearningTierV75() === 'bridge') {
          clearTimeout(_bridgeSyncTimer);
          _bridgeSyncTimer = setTimeout(() => applyLearningTierUI('bridge'), 150);
        }
        return ret;
      };
    }
    document.addEventListener('click', (e) => {
      if (!e.target || !e.target.closest) return;
      if (e.target.closest('[data-tab="dashboard"]') && getLearningTierV75() === 'bridge') {
        setTimeout(() => applyLearningTierUI('bridge'), 80);
      }
    });

    const tier = getLearningTierV75();
    applyLearningTierUI(tier);
    if (tier === 'foundation' && typeof window.activateListenSubTabV75 === 'function') {
      const listenActive = document.getElementById('tab-listening')?.classList.contains('active');
      window.activateListenSubTabV75('dictation', { visualOnly: !listenActive });
    }
    try { if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons(); } catch (e) {}
  }

  if (window.__IELTS_RUNTIME_READY__) {
    setTimeout(bootV75, 60);
  } else {
    window.addEventListener('ielts:runtime-ready', () => setTimeout(bootV75, 60), { once: true });
  }
})();
