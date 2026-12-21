import type { BackupPayload, Card, CardPack, CardProgress, UserStats } from '../types';
import { createInitialStats, normalizeStatsForToday } from '../engine/srs';
import { getLocalDateString } from '../utils/bidi';

const DB_NAME = 'cdsa_daily_db';
const DB_VERSION = 1;
const STORE_CARDS = 'cards';
const STORE_PROGRESS = 'progress';
const STORE_META = 'meta';
const STATS_KEY = 'user_stats';
const STARTER_VERSION_KEY = 'starter_pack_version';

const LS_CARDS_KEY = 'cdsa_daily_cards_v1';
const LS_PROGRESS_KEY = 'cdsa_daily_progress_v1';
const LS_STATS_KEY = 'cdsa_daily_stats_v1';
const LS_STARTER_VERSION_KEY = 'cdsa_daily_starter_ver_v1';
const LS_MISTAKES_KEY = 'cdsa_daily_mistakes_v1';

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openDb(): Promise<IDBDatabase | null> {
  if (dbPromise) return dbPromise;

  if (typeof indexedDB === 'undefined') {
    dbPromise = Promise.resolve(null);
    return dbPromise;
  }

  dbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_CARDS)) {
          db.createObjectStore(STORE_CARDS, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
          db.createObjectStore(STORE_PROGRESS, { keyPath: 'cardId' });
        }
        if (!db.objectStoreNames.contains(STORE_META)) {
          db.createObjectStore(STORE_META, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

function idbGetAll<T>(db: IDBDatabase, storeName: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result as T[]);
    req.onerror = () => reject(req.error);
  });
}

function idbGet<T>(db: IDBDatabase, storeName: string, key: string): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

function idbPutMany<T>(db: IDBDatabase, storeName: string, items: T[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    for (const item of items) {
      store.put(item);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function lsReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function lsWriteJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in fallback
  }
}

export async function getAllCards(): Promise<Card[]> {
  const db = await openDb();
  if (db) {
    try {
      return await idbGetAll<Card>(db, STORE_CARDS);
    } catch {
      // Fall back to localStorage
    }
  }
  return lsReadJson<Card[]>(LS_CARDS_KEY, []);
}

export async function saveCards(cards: Card[]): Promise<void> {
  const db = await openDb();
  if (db) {
    try {
      await idbPutMany(db, STORE_CARDS, cards);
    } catch {
      // Fallback below
    }
  }
  const existing = lsReadJson<Card[]>(LS_CARDS_KEY, []);
  const map = new Map<string, Card>(existing.map((c) => [c.id, c]));
  for (const card of cards) {
    map.set(card.id, card);
  }
  lsWriteJson(LS_CARDS_KEY, Array.from(map.values()));
}

export async function getAllProgress(): Promise<Record<string, CardProgress>> {
  let list: CardProgress[] = [];
  const db = await openDb();
  if (db) {
    try {
      list = await idbGetAll<CardProgress>(db, STORE_PROGRESS);
    } catch {
      list = lsReadJson<CardProgress[]>(LS_PROGRESS_KEY, []);
    }
  } else {
    list = lsReadJson<CardProgress[]>(LS_PROGRESS_KEY, []);
  }

  const map: Record<string, CardProgress> = {};
  for (const item of list) {
    map[item.cardId] = item;
  }
  return map;
}

function syncMistakesQueueToLocalStorage(items: CardProgress[]): void {
  const ids = items
    .filter((p) =>
      typeof p.inMistakesQueue === 'boolean'
        ? p.inMistakesQueue
        : p.lapses > 0 && p.reps < 2
    )
    .map((p) => p.cardId);
  lsWriteJson(LS_MISTAKES_KEY, ids);
}

export function getMistakesQueueIds(): string[] {
  return lsReadJson<string[]>(LS_MISTAKES_KEY, []);
}

export async function saveProgress(progress: CardProgress): Promise<void> {
  const db = await openDb();
  if (db) {
    try {
      await idbPutMany(db, STORE_PROGRESS, [progress]);
    } catch {
      // Fallback below
    }
  }
  const existing = lsReadJson<CardProgress[]>(LS_PROGRESS_KEY, []);
  const map = new Map<string, CardProgress>(existing.map((p) => [p.cardId, p]));
  map.set(progress.cardId, progress);
  const all = Array.from(map.values());
  lsWriteJson(LS_PROGRESS_KEY, all);
  syncMistakesQueueToLocalStorage(all);
}

export async function getStats(): Promise<UserStats> {
  const todayStr = getLocalDateString();
  const db = await openDb();
  if (db) {
    try {
      const record = await idbGet<{ key: string; value: UserStats }>(
        db,
        STORE_META,
        STATS_KEY
      );
      if (record?.value) {
        return normalizeStatsForToday(record.value, todayStr);
      }
    } catch {
      // Fallback below
    }
  }

  const lsStats = lsReadJson<UserStats | null>(LS_STATS_KEY, null);
  if (lsStats) {
    return normalizeStatsForToday(lsStats, todayStr);
  }

  return createInitialStats(todayStr);
}

export async function saveStats(stats: UserStats): Promise<void> {
  const db = await openDb();
  if (db) {
    try {
      await idbPutMany(db, STORE_META, [{ key: STATS_KEY, value: stats }]);
    } catch {
      // Fallback below
    }
  }
  lsWriteJson(LS_STATS_KEY, stats);
}

export async function mergePack(
  pack: CardPack
): Promise<{ cards: Card[]; added: number; updated: number }> {
  const existing = await getAllCards();
  const existingIds = new Set(existing.map((c) => c.id));
  let added = 0;
  let updated = 0;

  const taggedCards: Card[] = pack.cards.map((c) => {
    if (existingIds.has(c.id)) {
      updated += 1;
    } else {
      added += 1;
    }
    return {
      ...c,
      pack_id: pack.pack_id,
      pack_title: pack.pack_title,
    };
  });

  // Only updates card content in STORE_CARDS; STORE_PROGRESS is untouched
  await saveCards(taggedCards);
  const all = await getAllCards();
  return { cards: all, added, updated };
}

async function getStoredStarterVersion(): Promise<string | null> {
  const db = await openDb();
  if (db) {
    try {
      const record = await idbGet<{ key: string; value: string }>(
        db,
        STORE_META,
        STARTER_VERSION_KEY
      );
      if (record?.value) return record.value;
    } catch {
      // Fallback below
    }
  }
  return lsReadJson<string | null>(LS_STARTER_VERSION_KEY, null);
}

async function saveStarterVersion(version: string): Promise<void> {
  const db = await openDb();
  if (db) {
    try {
      await idbPutMany(db, STORE_META, [
        { key: STARTER_VERSION_KEY, value: version },
      ]);
    } catch {
      // Fallback below
    }
  }
  lsWriteJson(LS_STARTER_VERSION_KEY, version);
}

export async function initStorage(
  starterPack: CardPack,
  starterVersion?: string
): Promise<{
  cards: Card[];
  progressMap: Record<string, CardProgress>;
  stats: UserStats;
}> {
  if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
    navigator.storage.persist().catch(() => undefined);
  }

  let cards = await getAllCards();
  const storedVersion = await getStoredStarterVersion();
  const targetVersion = starterVersion ?? starterPack.pack_id;

  if (cards.length === 0 || storedVersion !== targetVersion) {
    await mergePack(starterPack);
    await saveStarterVersion(targetVersion);
    cards = await getAllCards();
  }

  const progressMap = await getAllProgress();
  const stats = await getStats();

  return { cards, progressMap, stats };
}

export async function exportFullBackup(): Promise<BackupPayload> {
  const [cards, progressMap, stats] = await Promise.all([
    getAllCards(),
    getAllProgress(),
    getStats(),
  ]);

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    cards,
    progress: Object.values(progressMap),
    stats,
  };
}

export async function importFullBackup(backup: BackupPayload): Promise<{
  cards: Card[];
  progressMap: Record<string, CardProgress>;
  stats: UserStats;
}> {
  await saveCards(backup.cards);

  const db = await openDb();
  if (db && backup.progress.length > 0) {
    try {
      await idbPutMany(db, STORE_PROGRESS, backup.progress);
    } catch {
      // Fallback below
    }
  }
  const existingProgress = lsReadJson<CardProgress[]>(LS_PROGRESS_KEY, []);
  const pMap = new Map<string, CardProgress>(existingProgress.map((p) => [p.cardId, p]));
  for (const p of backup.progress) {
    pMap.set(p.cardId, p);
  }
  const allProgress = Array.from(pMap.values());
  lsWriteJson(LS_PROGRESS_KEY, allProgress);
  syncMistakesQueueToLocalStorage(allProgress);

  const normalizedStats = normalizeStatsForToday(backup.stats, getLocalDateString());
  await saveStats(normalizedStats);

  const [cards, progressMap, stats] = await Promise.all([
    getAllCards(),
    getAllProgress(),
    getStats(),
  ]);

  return { cards, progressMap, stats };
}
