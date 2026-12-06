import type {
  Card,
  CardProgress,
  DifficultyFilter,
  PracticeModeFilter,
  Rating,
  UserStats,
} from '../types';
import { getLocalDateString, getYesterdayDateString } from '../utils/bidi';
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
  };
}

export function scheduleCard(
  prev: CardProgress | undefined,
  cardId: string,
  rating: Rating,
  now: number = Date.now()
): CardProgress {
  const base = prev ? { ...prev } : createInitialProgress(cardId);
  base.totalAttempts += 1;
  base.lastReviewedAt = now;

  switch (rating) {
    case 'again': {
      base.lapses += 1;
      base.reps = 0;
      base.intervalDays = 0;
      base.dueDate = now + MINUTE_MS;
      base.easeFactor = Math.max(1.3, Number((base.easeFactor - 0.2).toFixed(2)));
      break;
    }
    case 'hard': {
      base.intervalDays = 0.5;
      base.dueDate = now + 12 * HOUR_MS;
      base.easeFactor = Math.max(1.3, Number((base.easeFactor - 0.15).toFixed(2)));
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
      break;
    }
  }

  return base;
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

export function normalizeStatsForToday(
  stats: UserStats,
  todayStr: string = getLocalDateString()
): UserStats {
  const yesterdayStr = getYesterdayDateString(todayStr);
  let currentStreak = stats.currentStreak;

  if (
    stats.lastCompletedDate &&
    stats.lastCompletedDate !== todayStr &&
    stats.lastCompletedDate !== yesterdayStr
  ) {
    currentStreak = 0;
  }

  if (stats.todayDate === todayStr) {
    return {
      ...stats,
      currentStreak,
    };
  }

  return {
    ...stats,
    currentStreak,
    todayDate: todayStr,
    todayCount: 0,
    todayCorrect: 0,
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
    currentStreak =
      lastCompletedDate === yesterdayStr ? currentStreak + 1 : 1;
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
