import {
  DEFAULT_TOPICS,
  type Card,
  type CardProgress,
  type DifficultyFilter,
  type PracticeModeFilter,
  type Rating,
  type UserStats,
} from '../types';
import {
  addDaysToDateString,
  getLocalDateString,
  getYesterdayDateString,
  isShabbatDate,
} from '../utils/bidi';
import { getCardSubtopic } from '../utils/subtopics';
import { getCardDifficulty } from '../utils/difficulty';

const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;

export function createInitialProgress(cardId: string): CardProgress {
  return {
    cardId,
    easeFactor: 2.5,
    intervalDays: 0,
    dueDate: 0,
    lapses: 0,
    reps: 0,
    lastReviewedAt: null,
    totalCorrect: 0,
    totalAttempts: 0,
  };
}

export function createInitialStats(todayStr: string = getLocalDateString()): UserStats {
  return {
    dailyGoal: 10,
    currentStreak: 0,
    longestStreak: 0,
    lastCompletedDate: null,
    todayDate: todayStr,
    todayCount: 0,
    todayCorrect: 0,
    shabbatProtectionEnabled: true,
    travelModeEnabled: false,
    protectedDates: [],
  };
}

export function isCardInMistakesQueue(progress?: CardProgress): boolean {
  if (!progress) return false;
  if (typeof progress.inMistakesQueue === 'boolean') {
    return progress.inMistakesQueue;
  }
  return progress.lapses > 0 && progress.reps < 2;
}

export function scheduleCard(
  prev: CardProgress | undefined,
  cardId: string,
  rating: Rating,
  now: number = Date.now()
): CardProgress {
  const base = prev ? { ...prev } : createInitialProgress(cardId);
  const wasInMistakes = isCardInMistakesQueue(prev);
  base.totalAttempts += 1;
  base.lastReviewedAt = now;

  switch (rating) {
    case 'again': {
      base.lapses += 1;
      base.reps = 0;
      base.intervalDays = 0;
      base.dueDate = now + MINUTE_MS;
      base.easeFactor = Math.max(1.3, Number((base.easeFactor - 0.2).toFixed(2)));
      base.inMistakesQueue = true;
      base.mistakeStreak = 0;
      break;
    }
    case 'hard': {
      base.intervalDays = 0.5;
      base.dueDate = now + 12 * HOUR_MS;
      base.easeFactor = Math.max(1.3, Number((base.easeFactor - 0.15).toFixed(2)));
      base.inMistakesQueue = true;
      base.mistakeStreak = 0;
      break;
    }
    case 'good': {
      base.totalCorrect += 1;
      base.reps += 1;
      base.intervalDays =
        base.reps === 1
          ? 3
          : Math.max(3, Math.round(base.intervalDays * base.easeFactor));
      base.dueDate = now + base.intervalDays * DAY_MS;
      if (wasInMistakes) {
        const nextStreak = (base.mistakeStreak ?? 0) + 1;
        if (nextStreak >= 2) {
          base.inMistakesQueue = false;
          base.mistakeStreak = 0;
        } else {
          base.inMistakesQueue = true;
          base.mistakeStreak = nextStreak;
        }
      }
      break;
    }
    case 'easy': {
      base.totalCorrect += 1;
      base.reps += 1;
      base.intervalDays =
        base.reps === 1
          ? 7
          : Math.max(7, Math.round(base.intervalDays * base.easeFactor * 1.3));
      base.easeFactor = Math.min(3.0, Number((base.easeFactor + 0.15).toFixed(2)));
      base.dueDate = now + base.intervalDays * DAY_MS;
      if (wasInMistakes) {
        const nextStreak = (base.mistakeStreak ?? 0) + 1;
        if (nextStreak >= 2) {
          base.inMistakesQueue = false;
          base.mistakeStreak = 0;
        } else {
          base.inMistakesQueue = true;
          base.mistakeStreak = nextStreak;
        }
      }
      break;
    }
  }

  return base;
}

export function getMistakesCards(
  cards: Card[],
  progressMap: Record<string, CardProgress>
): Card[] {
  return cards.filter((c) => isCardInMistakesQueue(progressMap[c.id]));
}

export function buildMistakesSession(
  cards: Card[],
  progressMap: Record<string, CardProgress>,
  limit: number = 20
): Card[] {
  const mistakes = getMistakesCards(cards, progressMap);
  mistakes.sort((a, b) => {
    const pa = progressMap[a.id];
    const pb = progressMap[b.id];
    if ((pb?.lapses ?? 0) !== (pa?.lapses ?? 0)) {
      return (pb?.lapses ?? 0) - (pa?.lapses ?? 0);
    }
    if ((pa?.mistakeStreak ?? 0) !== (pb?.mistakeStreak ?? 0)) {
      return (pa?.mistakeStreak ?? 0) - (pb?.mistakeStreak ?? 0);
    }
    return (pb?.lastReviewedAt ?? 0) - (pa?.lastReviewedAt ?? 0);
  });
  return mistakes.slice(0, Math.min(limit, mistakes.length));
}

function interleaveByType(cards: Card[]): Card[] {
  if (cards.length <= 2) return cards;
  const buckets: Record<string, Card[]> = {
    mcq: [],
    fill_blank: [],
    flashcard: [],
  };
  for (const c of cards) {
    (buckets[c.type] ?? (buckets[c.type] = [])).push(c);
  }
  const order: Array<'mcq' | 'fill_blank' | 'flashcard'> = [
    'mcq',
    'fill_blank',
    'flashcard',
  ];
  const result: Card[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const type of order) {
      const next = buckets[type].shift();
      if (next) {
        result.push(next);
        added = true;
      }
    }
  }
  return result;
}

export function buildDailySession(
  cards: Card[],
  progressMap: Record<string, CardProgress>,
  topicFilter: string | null,
  limit: number = 10,
  now: number = Date.now(),
  modeFilter: PracticeModeFilter = 'all',
  subtopicFilter: string | null = null,
  difficultyFilter: DifficultyFilter = 'all'
): Card[] {
  let pool = topicFilter
    ? cards.filter((c) => c.topic === topicFilter)
    : [...cards];

  if (subtopicFilter) {
    pool = pool.filter((c) => getCardSubtopic(c) === subtopicFilter);
  }

  if (modeFilter === 'flashcard') {
    pool = pool.filter((c) => c.type === 'flashcard');
  } else if (modeFilter === 'interactive') {
    pool = pool.filter((c) => c.type === 'mcq' || c.type === 'fill_blank');
  }

  if (difficultyFilter !== 'all') {
    pool = pool.filter((c) => getCardDifficulty(c) === difficultyFilter);
  }

  if (pool.length === 0) return [];

  const dueOrWeak: Card[] = [];
  const unseen: Card[] = [];
  const upcomingReview: Card[] = [];

  for (const card of pool) {
    const p = progressMap[card.id];
    if (!p || p.totalAttempts === 0) {
      unseen.push(card);
    } else if (p.dueDate <= now) {
      dueOrWeak.push(card);
    } else {
      upcomingReview.push(card);
    }
  }

  // Sort due/weak: highest lapses first, then earliest dueDate
  dueOrWeak.sort((a, b) => {
    const pa = progressMap[a.id];
    const pb = progressMap[b.id];
    if (pb.lapses !== pa.lapses) return pb.lapses - pa.lapses;
    return pa.dueDate - pb.dueDate;
  });

  // Sort upcoming reviews: earliest dueDate first
  upcomingReview.sort((a, b) => {
    return progressMap[a.id].dueDate - progressMap[b.id].dueDate;
  });

  const targetCount = Math.min(limit, pool.length);
  const selected: Card[] = [];

  for (const group of [dueOrWeak, unseen, upcomingReview]) {
    for (const card of group) {
      if (selected.length >= targetCount) break;
      selected.push(card);
    }
    if (selected.length >= targetCount) break;
  }

  return interleaveByType(selected);
}

export function computeMasteryPercent(
  cards: Card[],
  progressMap: Record<string, CardProgress>
): number {
  if (cards.length === 0) return 0;
  let scoreSum = 0;
  for (const card of cards) {
    const p = progressMap[card.id];
    if (!p || p.totalAttempts === 0) continue;
    // Card mastery contribution: 0..1 based on intervalDays and reps
    if (p.intervalDays >= 7) {
      scoreSum += 1;
    } else if (p.intervalDays >= 3) {
      scoreSum += 0.75;
    } else if (p.reps >= 1 || p.totalCorrect > 0) {
      scoreSum += 0.45;
    } else {
      scoreSum += 0.15;
    }
  }
  return Math.round((scoreSum / cards.length) * 100);
}

export const COMBINED_UNLOCK_TOPICS_REQUIRED = 3;
export const TOPIC_UNLOCK_MASTERY_THRESHOLD = 60;

export interface TopicMasterySummary {
  topic: string;
  masteryPct: number;
  totalCards: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  dueCount: number;
  masteredCount: number;
  isMasteredForUnlock: boolean;
}

export interface CombinedUnlockStatus {
  unlockedCount: number;
  requiredCount: number;
  isUnlocked: boolean;
  recommendedTopic: string;
}

const FUNDAMENTALS_ORDER: string[] = [
  'Network & Responder',
  'Active Directory Attacks',
  'Windows Event IDs & Sysmon',
  'Linux Forensics',
  'Windows Internals',
  'Splunk SPL & KQL',
  'DFIR & Velociraptor',
  'Memory Forensics & Volatility 3',
  'Timeline & Time Sync',
  'MITRE ATT&CK',
  'Detection Engineering',
  'SOC Interview Prep',
  'SOC Workflow & Reporting',
];

export function computeTopicMasterySummaries(
  cards: Card[],
  progressMap: Record<string, CardProgress>,
  topics: readonly string[] = DEFAULT_TOPICS,
  now: number = Date.now()
): TopicMasterySummary[] {
  const byTopic = new Map<string, Card[]>();
  for (const t of topics) byTopic.set(t, []);
  for (const c of cards) {
    const list = byTopic.get(c.topic) ?? [];
    list.push(c);
    byTopic.set(c.topic, list);
  }

  const summaries: TopicMasterySummary[] = [];
  for (const [topic, list] of byTopic.entries()) {
    if (list.length === 0) continue;
    let easyCount = 0;
    let mediumCount = 0;
    let hardCount = 0;
    let dueCount = 0;
    let masteredCount = 0;
    for (const c of list) {
      const diff = getCardDifficulty(c);
      if (diff === 'easy') easyCount += 1;
      else if (diff === 'medium') mediumCount += 1;
      else hardCount += 1;
      const p = progressMap[c.id];
      if (p && p.totalAttempts > 0) {
        if (p.dueDate <= now) dueCount += 1;
        if (p.intervalDays >= 7) masteredCount += 1;
      }
    }
    const masteryPct = computeMasteryPercent(list, progressMap);
    summaries.push({
      topic,
      masteryPct,
      totalCards: list.length,
      easyCount,
      mediumCount,
      hardCount,
      dueCount,
      masteredCount,
      isMasteredForUnlock: masteryPct >= TOPIC_UNLOCK_MASTERY_THRESHOLD,
    });
  }
  return summaries;
}

export function getCombinedUnlockStatus(
  summaries: TopicMasterySummary[]
): CombinedUnlockStatus {
  const unlockedCount = summaries.filter((s) => s.isMasteredForUnlock).length;
  const ordered = [...summaries].sort((a, b) => {
    const ia = FUNDAMENTALS_ORDER.indexOf(a.topic);
    const ib = FUNDAMENTALS_ORDER.indexOf(b.topic);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });
  const recommended =
    ordered.find((s) => !s.isMasteredForUnlock)?.topic ??
    ordered[0]?.topic ??
    DEFAULT_TOPICS[0];
  return {
    unlockedCount,
    requiredCount: COMBINED_UNLOCK_TOPICS_REQUIRED,
    isUnlocked: unlockedCount >= COMBINED_UNLOCK_TOPICS_REQUIRED,
    recommendedTopic: recommended,
  };
}

export interface ProgressiveSessionOptions {
  topic: string | null;
  difficulty: DifficultyFilter;
  mode: PracticeModeFilter;
  subtopic?: string | null;
  limit?: number;
  now?: number;
  combinedHardMode?: boolean;
}

export function buildProgressiveSession(
  cards: Card[],
  progressMap: Record<string, CardProgress>,
  options: ProgressiveSessionOptions
): { cards: Card[]; resolvedTopic: string | null; isCombinedMode: boolean } {
  const limit = options.limit ?? 10;
  const now = options.now ?? Date.now();
  const isCombinedMode =
    Boolean(options.combinedHardMode) ||
    (options.difficulty === 'hard' && options.topic === null);

  const filterByMode = (list: Card[]) => {
    if (options.mode === 'flashcard') {
      return list.filter((c) => c.type === 'flashcard');
    }
    if (options.mode === 'interactive') {
      return list.filter((c) => c.type === 'mcq' || c.type === 'fill_blank');
    }
    return list;
  };

  if (isCombinedMode) {
    let pool = filterByMode(cards).filter(
      (c) => c.isCombinedScenario === true || getCardDifficulty(c) === 'hard'
    );
    if (options.topic) {
      const topicScoped = pool.filter((c) => c.topic === options.topic);
      if (topicScoped.length > 0) pool = topicScoped;
    }
    if (pool.length === 0) {
      return { cards: [], resolvedTopic: null, isCombinedMode: true };
    }

    const dueOrWeak: Card[] = [];
    const combinedUnseen: Card[] = [];
    const otherHardUnseen: Card[] = [];
    const upcoming: Card[] = [];

    for (const c of pool) {
      const p = progressMap[c.id];
      if (!p || p.totalAttempts === 0) {
        if (c.isCombinedScenario) combinedUnseen.push(c);
        else otherHardUnseen.push(c);
      } else if (p.dueDate <= now) {
        dueOrWeak.push(c);
      } else {
        upcoming.push(c);
      }
    }

    dueOrWeak.sort((a, b) => {
      const pa = progressMap[a.id];
      const pb = progressMap[b.id];
      if (pb.lapses !== pa.lapses) return pb.lapses - pa.lapses;
      return pa.dueDate - pb.dueDate;
    });
    upcoming.sort(
      (a, b) => progressMap[a.id].dueDate - progressMap[b.id].dueDate
    );

    const selected: Card[] = [];
    const targetCount = Math.min(limit, pool.length);
    for (const grp of [dueOrWeak, combinedUnseen, otherHardUnseen, upcoming]) {
      for (const c of grp) {
        if (selected.length >= targetCount) break;
        selected.push(c);
      }
      if (selected.length >= targetCount) break;
    }
    return {
      cards: interleaveByType(selected),
      resolvedTopic: null,
      isCombinedMode: true,
    };
  }

  // Strict Single-Topic-First Mode (Easy, Medium, and All-single-topic): ZERO cross-topic mixing.
  const summaries = computeTopicMasterySummaries(cards, progressMap);
  const unlock = getCombinedUnlockStatus(summaries);

  const topicMatchesRequest = (topicName: string) => {
    let list = filterByMode(cards.filter((c) => c.topic === topicName));
    if (options.subtopic) {
      list = list.filter((c) => getCardSubtopic(c) === options.subtopic);
    }
    if (options.difficulty !== 'all') {
      list = list.filter((c) => getCardDifficulty(c) === options.difficulty);
    }
    return list;
  };

  let resolvedTopic: string | null = options.topic;
  let pool: Card[] = resolvedTopic ? topicMatchesRequest(resolvedTopic) : [];

  if (!resolvedTopic || pool.length === 0) {
    const candidates = [
      unlock.recommendedTopic,
      ...FUNDAMENTALS_ORDER,
      ...Array.from(new Set(cards.map((c) => c.topic))),
    ];
    const seen = new Set<string>();
    for (const candidate of candidates) {
      if (seen.has(candidate)) continue;
      seen.add(candidate);
      const attempt = topicMatchesRequest(candidate);
      if (attempt.length > 0) {
        resolvedTopic = candidate;
        pool = attempt;
        break;
      }
    }
  }

  if (!resolvedTopic || pool.length === 0) {
    return { cards: [], resolvedTopic: null, isCombinedMode: false };
  }

  const dueOrWeak: Card[] = [];
  const unseen: Card[] = [];
  const upcoming: Card[] = [];

  for (const c of pool) {
    const p = progressMap[c.id];
    if (!p || p.totalAttempts === 0) {
      unseen.push(c);
    } else if (p.dueDate <= now) {
      dueOrWeak.push(c);
    } else {
      upcoming.push(c);
    }
  }

  dueOrWeak.sort((a, b) => {
    const pa = progressMap[a.id];
    const pb = progressMap[b.id];
    if (pb.lapses !== pa.lapses) return pb.lapses - pa.lapses;
    return pa.dueDate - pb.dueDate;
  });

  // In 'all' single-topic mode, build fundamentals cleanly: easy -> medium -> hard
  if (options.difficulty === 'all') {
    const diffRank = { easy: 0, medium: 1, hard: 2 };
    unseen.sort(
      (a, b) => diffRank[getCardDifficulty(a)] - diffRank[getCardDifficulty(b)]
    );
  }
  upcoming.sort(
    (a, b) => progressMap[a.id].dueDate - progressMap[b.id].dueDate
  );

  const selected: Card[] = [];
  const targetCount = Math.min(limit, pool.length);
  for (const grp of [dueOrWeak, unseen, upcoming]) {
    for (const c of grp) {
      if (selected.length >= targetCount) break;
      selected.push(c);
    }
    if (selected.length >= targetCount) break;
  }

  return {
    cards: selected,
    resolvedTopic,
    isCombinedMode: false,
  };
}

export function areGapDaysProtected(
  fromDateStr: string,
  toDateStr: string,
  stats: UserStats
): boolean {
  if (!fromDateStr || fromDateStr >= toDateStr) return true;
  const shabbatEnabled = stats.shabbatProtectionEnabled ?? true;
  const travelEnabled = Boolean(stats.travelModeEnabled);
  const protectedSet = new Set(stats.protectedDates ?? []);

  let cursor = addDaysToDateString(fromDateStr, 1);
  let guard = 0;
  while (cursor < toDateStr && guard < 365) {
    const isProtected =
      (shabbatEnabled && isShabbatDate(cursor)) ||
      travelEnabled ||
      protectedSet.has(cursor);
    if (!isProtected) {
      return false;
    }
    cursor = addDaysToDateString(cursor, 1);
    guard += 1;
  }
  return guard < 365;
}

export function toggleTravelMode(
  stats: UserStats,
  todayStr: string = getLocalDateString()
): UserStats {
  const nextTravel = !stats.travelModeEnabled;
  const protectedSet = new Set(stats.protectedDates ?? []);
  if (nextTravel) {
    protectedSet.add(todayStr);
  }
  return {
    ...stats,
    shabbatProtectionEnabled: stats.shabbatProtectionEnabled ?? true,
    travelModeEnabled: nextTravel,
    protectedDates: Array.from(protectedSet).sort(),
  };
}

export function normalizeStatsForToday(
  stats: UserStats,
  todayStr: string = getLocalDateString()
): UserStats {
  const yesterdayStr = getYesterdayDateString(todayStr);
  const shabbatProtectionEnabled = stats.shabbatProtectionEnabled ?? true;
  const travelModeEnabled = Boolean(stats.travelModeEnabled);
  const protectedDates = stats.protectedDates ?? [];
  let currentStreak = stats.currentStreak;

  if (
    stats.lastCompletedDate &&
    stats.lastCompletedDate !== todayStr &&
    stats.lastCompletedDate !== yesterdayStr &&
    !areGapDaysProtected(stats.lastCompletedDate, todayStr, {
      ...stats,
      shabbatProtectionEnabled,
      travelModeEnabled,
      protectedDates,
    })
  ) {
    currentStreak = 0;
  }

  if (stats.todayDate === todayStr) {
    return {
      ...stats,
      currentStreak,
      shabbatProtectionEnabled,
      travelModeEnabled,
      protectedDates,
    };
  }

  return {
    ...stats,
    currentStreak,
    todayDate: todayStr,
    todayCount: 0,
    todayCorrect: 0,
    shabbatProtectionEnabled,
    travelModeEnabled,
    protectedDates,
  };
}

export function updateStatsForAnswer(
  stats: UserStats,
  isCorrect: boolean,
  todayStr: string = getLocalDateString()
): UserStats {
  const normalized = normalizeStatsForToday(stats, todayStr);
  const todayCount = normalized.todayCount + 1;
  const todayCorrect = normalized.todayCorrect + (isCorrect ? 1 : 0);

  let currentStreak = normalized.currentStreak;
  let longestStreak = normalized.longestStreak;
  let lastCompletedDate = normalized.lastCompletedDate;

  if (todayCount >= normalized.dailyGoal && lastCompletedDate !== todayStr) {
    const yesterdayStr = getYesterdayDateString(todayStr);
    const continuesStreak =
      lastCompletedDate === yesterdayStr ||
      (lastCompletedDate !== null &&
        areGapDaysProtected(lastCompletedDate, todayStr, normalized));
    currentStreak = continuesStreak ? currentStreak + 1 : 1;
    longestStreak = Math.max(longestStreak, currentStreak);
    lastCompletedDate = todayStr;
  }

  return {
    ...normalized,
    todayCount,
    todayCorrect,
    currentStreak,
    longestStreak,
    lastCompletedDate,
  };
}
