export type SkillKey =
  | 'dashboard'
  | 'vocab'
  | 'grammar'
  | 'reading'
  | 'listening'
  | 'writing'
  | 'speaking'
  | 'mocktest'
  | 'errorlog';

export interface VocabSrsRecord {
  interval: number;
  ease: number;
  reps: number;
  lastRatedAt?: number;
  nextReviewAt: number;
}

export interface ErrorLogEntry {
  id: string;
  skill?: string;
  type?: string;
  prompt?: string;
  userAns?: string;
  correctAns?: string;
  explain?: string;
  resolved?: boolean;
  resolvedAt?: number;
  createdAt?: number;
}

export interface ActiveOutputMissionItem {
  id: string;
  kind: 'vocab' | 'error';
  label: string;
  targetText: string;
  avoidText?: string;
  hint: string;
  completed: boolean;
}

export interface ActiveOutputMissionSet {
  mode: 'writing' | 'speaking';
  generatedAt: number;
  items: ActiveOutputMissionItem[];
}

export interface AppStateShape {
  vocabSrs?: Record<string, VocabSrsRecord>;
  errorLog?: ErrorLogEntry[];
  v67Drafts?: Record<string, unknown>;
  v70A0?: Record<string, unknown>;
  activeOutputHistory?: Array<{
    mode: 'writing' | 'speaking';
    completedIds: string[];
    completedAt: number;
  }>;
  updatedAt?: number;
  [key: string]: unknown;
}

export interface SyncQueueItem {
  id: string;
  store: string;
  payload: unknown;
  updatedAt: number;
  synced: boolean;
}

declare global {
  const __APP_BUILD_VERSION__: string;
  interface Window {
    appState?: AppStateShape;
    saveState?: () => void;
    saveStateDebounced?: () => void;
    loadState?: () => void;
    addDailyXp?: (xp: number) => void;
    showToast?: (msg: string, type?: string) => void;
    updateVocabSrsRecord?: (vocabId: string, rate: 'new' | 'learning' | 'mastered') => VocabSrsRecord;
    VocabSrsV69?: {
      getCatalog: () => Array<{
        id: string;
        bank: string;
        word: string;
        vi: string;
        example: string;
      }>;
    };
    IeltsStorageIDB?: unknown;
    IeltsLazyLoader?: unknown;
    ActiveOutputLoopV71?: unknown;
    firebase?: {
      auth?: () => { currentUser?: { uid: string; email?: string } | null };
      firestore?: () => {
        collection: (name: string) => {
          doc: (id: string) => {
            set: (data: unknown, opts?: { merge?: boolean }) => Promise<void>;
            get: () => Promise<{ exists: boolean; data: () => Record<string, unknown> | undefined }>;
          };
        };
      };
    };
  }
}

declare module '../data/*.js' {
  const mod: Record<string, unknown>;
  export default mod;
}
