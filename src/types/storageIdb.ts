import type { AppStateShape, ErrorLogEntry, SyncQueueItem, VocabSrsRecord } from '../types/app';

const DB_NAME = 'IeltsMasteryStudioDB';
const DB_VERSION = 3;
const STORES = {
  STATE: 'app_state',
  SRS: 'srs_records',
  ERRORS: 'error_log',
  DRAFTS: 'essays_drafts',
  SYNC_QUEUE: 'sync_queue',
  KV_PREFS: 'kv_prefs'
} as const;

// Real legacy localStorage keys from app-runtime.js (prioritizing ielts_mastery_state_v2)
export const LEGACY_LS_KEYS = [
  'ielts_mastery_state_v2',
  'ieltsMasteryState_v64',
  'ieltsMasteryState_v55',
  'ieltsMasteryState',
  'ielts_mastery_state'
];

export const LEGACY_AUX_KEYS = [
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

export interface StorageStats {
  backend: 'IndexedDB' | 'MemoryFallback';
  migratedFromLocalStorage: boolean;
  srsCount: number;
  errorCount: number;
  draftCount: number;
  pendingSync: number;
  lastSavedAt: number | null;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORES.STATE)) db.createObjectStore(STORES.STATE, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.SRS)) db.createObjectStore(STORES.SRS, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.ERRORS)) db.createObjectStore(STORES.ERRORS, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.DRAFTS)) db.createObjectStore(STORES.DRAFTS, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.SYNC_QUEUE)) db.createObjectStore(STORES.SYNC_QUEUE, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.KV_PREFS)) db.createObjectStore(STORES.KV_PREFS, { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

function txPut(db: IDBDatabase, storeName: string, value: unknown): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function txDelete(db: IDBDatabase, storeName: string, key: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function txGet<T>(db: IDBDatabase, storeName: string, key: string): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

function txGetAll<T>(db: IDBDatabase, storeName: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve((req.result || []) as T[]);
    req.onerror = () => reject(req.error);
  });
}

export class IeltsStorageEngine {
  private db: IDBDatabase | null = null;
  private memoryFallback: AppStateShape | null = null;
  private kvCache = new Map<string, string>();
  private migrated = false;
  private lastSavedAt: number | null = null;
  private syncTimer: number | null = null;

  async init(): Promise<AppStateShape | null> {
    try {
      this.db = await openDatabase();
    } catch {
      this.db = null;
    }

    // 1. Load KV prefs cache from IndexedDB
    if (this.db) {
      try {
        const kvs = await txGetAll<{ id: string; value: string }>(this.db, STORES.KV_PREFS);
        kvs.forEach(item => this.kvCache.set(item.id, item.value));
      } catch {
        // ignore read error
      }
    }

    // 2. Load existing IndexedDB primary state
    let loaded = await this.loadFullState();

    // 3. Zero-loss migration from real legacy localStorage keys
    if (!loaded) {
      const legacy = this.readLegacyLocalStorage();
      if (legacy) {
        loaded = legacy;
        await this.saveFullState(legacy);
        this.migrated = true;
        this.pruneHeavyLocalStorage(legacy);
      }
    }
    await this.migrateAuxKeysFromLocalStorage();

    // 4. Reconcile with Firestore Cloud if signed in
    const merged = await this.reconcileWithCloud(loaded);
    if (merged) loaded = merged;

    return loaded;
  }

  private readLegacyLocalStorage(): AppStateShape | null {
    if (typeof localStorage === 'undefined') return null;
    for (const k of LEGACY_LS_KEYS) {
      try {
        const raw = localStorage.getItem(k);
        if (raw && raw.length > 2) {
          const parsed = JSON.parse(raw) as AppStateShape;
          if (parsed && typeof parsed === 'object') return parsed;
        }
      } catch {
        // ignore malformed legacy key
      }
    }
    return null;
  }

  private async migrateAuxKeysFromLocalStorage(): Promise<void> {
    if (typeof localStorage === 'undefined') return;
    for (const key of LEGACY_AUX_KEYS) {
      try {
        const val = localStorage.getItem(key);
        if (val !== null) {
          await this.setKv(key, val);
          if (key === 'ielts_v59_writing_drafts') {
            localStorage.removeItem(key);
          }
        }
      } catch {
        // ignore storage errors
      }
    }
  }

  private pruneHeavyLocalStorage(state: AppStateShape): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem('ielts_idb_migrated_v71', JSON.stringify({
        migratedAt: Date.now(),
        srsKeys: Object.keys(state.vocabSrs || {}).length,
        errors: (state.errorLog || []).length
      }));
      for (const k of LEGACY_LS_KEYS) {
        localStorage.removeItem(k);
      }
    } catch {
      // ignore
    }
  }

  async setKv(key: string, value: string): Promise<void> {
    this.kvCache.set(key, value);
    if (this.db) {
      try {
        await txPut(this.db, STORES.KV_PREFS, { id: key, value, updatedAt: Date.now() });
      } catch {
        // ignore IDB write error
      }
    }
  }

  getKvSync(key: string): string | null {
    if (this.kvCache.has(key)) return this.kvCache.get(key) ?? null;
    try {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  }

  removeKv(key: string): void {
    this.kvCache.delete(key);
    if (this.db) {
      void txDelete(this.db, STORES.KV_PREFS, key).catch(() => {});
    }
    try {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }

  installLegacyStorageBridge(): void {
    if (typeof window === 'undefined' || typeof Storage === 'undefined') return;
    const proto = Storage.prototype;
    const w = window as unknown as Record<string, unknown>;
    if (w.__IDB_STORAGE_BRIDGE_INSTALLED__) return;
    w.__IDB_STORAGE_BRIDGE_INSTALLED__ = true;

    const origGet = proto.getItem;
    const origSet = proto.setItem;
    const origRemove = proto.removeItem;
    const engine = this;

    proto.getItem = function (key: string): string | null {
      if (this === window.localStorage && String(key).startsWith('ielts_')) {
        if (engine.kvCache.has(key)) return engine.kvCache.get(key) ?? null;
      }
      return origGet.call(this, key);
    };

    proto.setItem = function (key: string, value: string): void {
      if (this === window.localStorage && String(key).startsWith('ielts_')) {
        const strVal = String(value);
        engine.kvCache.set(key, strVal);
        void engine.setKv(key, strVal).catch(() => {});
        if (key === 'ielts_mastery_state_v2' || key === 'ielts_v59_writing_drafts' || strVal.length > 8192) {
          return;
        }
      }
      origSet.call(this, key, value);
    };

    proto.removeItem = function (key: string): void {
      if (this === window.localStorage && String(key).startsWith('ielts_')) {
        engine.kvCache.delete(key);
        if (engine.db) {
          void txDelete(engine.db, STORES.KV_PREFS, key).catch(() => {});
        }
      }
      origRemove.call(this, key);
    };
  }

  async saveFullState(state: AppStateShape): Promise<void> {
    const now = Date.now();
    const stamped: AppStateShape = { ...state, updatedAt: now };
    this.lastSavedAt = now;
    this.memoryFallback = stamped;
    this.kvCache.set('ielts_mastery_state_v2', JSON.stringify(stamped));

    if (!this.db) return;

    const srsMap = (stamped.vocabSrs || {}) as Record<string, VocabSrsRecord>;
    const errors = Array.isArray(stamped.errorLog) ? (stamped.errorLog as ErrorLogEntry[]) : [];
    const drafts = (stamped.v67Drafts || {}) as Record<string, unknown>;

    await txPut(this.db, STORES.STATE, { id: 'primary', data: stamped, updatedAt: now });
    await txPut(this.db, STORES.SRS, { id: 'all_srs', records: srsMap, count: Object.keys(srsMap).length, updatedAt: now });
    await txPut(this.db, STORES.ERRORS, { id: 'all_errors', items: errors, count: errors.length, updatedAt: now });
    await txPut(this.db, STORES.DRAFTS, { id: 'all_drafts', records: drafts, count: Object.keys(drafts).length, updatedAt: now });

    // Maintain a single rolling latest-pending sync entry instead of unbounded growth
    const qItem: SyncQueueItem = {
      id: 'sync-latest',
      store: STORES.STATE,
      payload: { updatedAt: now },
      updatedAt: now,
      synced: false
    };
    await txPut(this.db, STORES.SYNC_QUEUE, qItem);
    this.scheduleCloudFlush(stamped);
  }

  async loadFullState(): Promise<AppStateShape | null> {
    if (!this.db) return this.memoryFallback;
    const rec = await txGet<{ id: string; data: AppStateShape; updatedAt: number }>(this.db, STORES.STATE, 'primary');
    if (!rec || !rec.data) return null;

    const srsRec = await txGet<{ records: Record<string, VocabSrsRecord> }>(this.db, STORES.SRS, 'all_srs');
    const errRec = await txGet<{ items: ErrorLogEntry[] }>(this.db, STORES.ERRORS, 'all_errors');
    const drfRec = await txGet<{ records: Record<string, unknown> }>(this.db, STORES.DRAFTS, 'all_drafts');

    const hydrated: AppStateShape = {
      ...rec.data,
      vocabSrs: srsRec?.records || rec.data.vocabSrs || {},
      errorLog: errRec?.items || rec.data.errorLog || [],
      v67Drafts: drfRec?.records || rec.data.v67Drafts || {}
    };
    this.kvCache.set('ielts_mastery_state_v2', JSON.stringify(hydrated));
    return hydrated;
  }

  private scheduleCloudFlush(state: AppStateShape): void {
    if (this.syncTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.syncTimer);
    }
    if (typeof window !== 'undefined') {
      this.syncTimer = window.setTimeout(() => {
        void this.flushToCloud(state);
      }, 2500);
    }
  }

  async flushToCloud(state: AppStateShape): Promise<boolean> {
    try {
      const fb = typeof window !== 'undefined' ? window.firebase : undefined;
      const user = fb?.auth?.()?.currentUser;
      if (!user || !fb?.firestore) return false;
      const db = fb.firestore();
      await db.collection('users').doc(user.uid).set(
        {
          masteryStateV71: state,
          updatedAt: state.updatedAt || Date.now(),
          buildVersion: typeof __APP_BUILD_VERSION__ !== 'undefined' ? __APP_BUILD_VERSION__ : 'v71.2'
        },
        { merge: true }
      );
      if (this.db) {
        const queued = await txGetAll<SyncQueueItem>(this.db, STORES.SYNC_QUEUE);
        for (const q of queued) {
          await txDelete(this.db, STORES.SYNC_QUEUE, q.id);
        }
      }
      return true;
    } catch {
      return false;
    }
  }

  async reconcileWithCloud(localState: AppStateShape | null): Promise<AppStateShape | null> {
    try {
      const fb = typeof window !== 'undefined' ? window.firebase : undefined;
      const user = fb?.auth?.()?.currentUser;
      if (!user || !fb?.firestore) return localState;
      const snap = await fb.firestore().collection('users').doc(user.uid).get();
      if (!snap.exists) return localState;
      const remoteData = snap.data()?.masteryStateV71 as AppStateShape | undefined;
      if (!remoteData) return localState;
      const localTs = Number(localState?.updatedAt || 0);
      const remoteTs = Number(remoteData.updatedAt || 0);
      if (remoteTs > localTs) {
        await this.saveFullState(remoteData);
        return remoteData;
      }
      return localState;
    } catch {
      return localState;
    }
  }

  exportBackupJson(state: AppStateShape): string {
    return JSON.stringify(
      {
        schema: 'ielts-mastery-backup-v71',
        exportedAt: new Date().toISOString(),
        state
      },
      null,
      2
    );
  }

  async importBackupJson(rawJson: string): Promise<AppStateShape> {
    const parsed = JSON.parse(rawJson) as { state?: AppStateShape } & AppStateShape;
    const nextState = parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;
    await this.saveFullState(nextState);
    return nextState;
  }

  async getStats(): Promise<StorageStats> {
    const st = (await this.loadFullState()) || this.memoryFallback || {};
    let pendingSync = 0;
    if (this.db) {
      const q = await txGetAll<SyncQueueItem>(this.db, STORES.SYNC_QUEUE);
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

export const storageIdb = new IeltsStorageEngine();
