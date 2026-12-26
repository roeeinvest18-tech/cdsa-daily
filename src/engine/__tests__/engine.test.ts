import { describe, expect, it } from 'vitest';
import {
  buildDailySession,
  buildMistakesSession,
  buildProgressiveSession,
  computeMasteryPercent,
  computeTopicMasterySummaries,
  createInitialStats,
  getCombinedUnlockStatus,
  getMistakesCards,
  isCardInMistakesQueue,
  normalizeStatsForToday,
  scheduleCard,
  toggleTravelMode,
  updateStatsForAnswer,
} from '../srs';
import { validatePackJson } from '../schema';
import { STARTER_PACK } from '../../data/starterPack';
import { GUIDED_PATHS } from '../../data/guidedPaths';
import {
  CHEAT_SHEET_CATEGORIES,
  CHEAT_SHEET_ENTRIES,
} from '../../data/cheatSheet';
import { hasHebrew } from '../../utils/bidi';
import { getCardSubtopic, getSubtopicsForTopic } from '../../utils/subtopics';
import { getCardDifficulty } from '../../utils/difficulty';
import { findGuidedPathForCard } from '../../utils/pathMatcher';
import { DEFAULT_TOPICS, type CardProgress } from '../../types';

describe('SRS scheduler', () => {
  it('schedules again, hard, good, easy with bounded easeFactor and lapses', () => {
    const now = 1_700_000_000_000;

    const again = scheduleCard(undefined, 'c1', 'again', now);
    expect(again.lapses).toBe(1);
    expect(again.reps).toBe(0);
    expect(again.dueDate).toBe(now + 60_000);
    expect(again.easeFactor).toBe(2.3);

    const hard = scheduleCard(again, 'c1', 'hard', now);
    expect(hard.intervalDays).toBe(0.5);
    expect(hard.dueDate).toBe(now + 12 * 3_600_000);

    const good1 = scheduleCard(undefined, 'c2', 'good', now);
    expect(good1.reps).toBe(1);
    expect(good1.intervalDays).toBe(3);
    expect(good1.dueDate).toBe(now + 3 * 86_400_000);

    const good2 = scheduleCard(good1, 'c2', 'good', now);
    expect(good2.reps).toBe(2);
    expect(good2.intervalDays).toBe(8); // round(3 * 2.5) = 8

    const easy1 = scheduleCard(undefined, 'c3', 'easy', now);
    expect(easy1.intervalDays).toBe(7);
    expect(easy1.easeFactor).toBe(2.65);

    // Lower bound check
    let low = again;
    for (let i = 0; i < 10; i++) {
      low = scheduleCard(low, 'c1', 'again', now);
    }
    expect(low.easeFactor).toBe(1.3);
  });

  it('tracks daily streaks across consecutive local dates and resets after missed day', () => {
    let stats = createInitialStats('2026-12-01');
    for (let i = 0; i < 10; i++) {
      stats = updateStatsForAnswer(stats, true, '2026-12-01');
    }
    expect(stats.todayCount).toBe(10);
    expect(stats.currentStreak).toBe(1);
    expect(stats.lastCompletedDate).toBe('2026-12-01');

    // Consecutive day rollover
    const day2 = normalizeStatsForToday(stats, '2026-12-02');
    expect(day2.todayCount).toBe(0);
    expect(day2.currentStreak).toBe(1);

    let day2Stats = day2;
    for (let i = 0; i < 10; i++) {
      day2Stats = updateStatsForAnswer(day2Stats, true, '2026-12-02');
    }
    expect(day2Stats.currentStreak).toBe(2);
    expect(day2Stats.longestStreak).toBe(2);

    // Skipped 2026-12-03, open app on 2026-12-04 -> streak resets
    const day4 = normalizeStatsForToday(day2Stats, '2026-12-04');
    expect(day4.currentStreak).toBe(0);
    expect(day4.longestStreak).toBe(2);
  });

  it('prioritizes due/weak cards ahead of unseen and mastered cards', () => {
    const now = 1_700_000_000_000;
    const sampleCards = STARTER_PACK.cards.slice(0, 4);
    const progressMap: Record<string, CardProgress> = {
      [sampleCards[0].id]: {
        cardId: sampleCards[0].id,
        easeFactor: 2.5,
        intervalDays: 14,
        dueDate: now + 10 * 86_400_000, // far future
        lapses: 0,
        reps: 3,
        lastReviewedAt: now - 86_400_000,
        totalCorrect: 3,
        totalAttempts: 3,
      },
      [sampleCards[2].id]: {
        cardId: sampleCards[2].id,
        easeFactor: 2.1,
        intervalDays: 0,
        dueDate: now - 1000, // due & lapsed
        lapses: 2,
        reps: 0,
        lastReviewedAt: now - 60_000,
        totalCorrect: 0,
        totalAttempts: 2,
      },
    };

    const session = buildDailySession(sampleCards, progressMap, null, 2, now);
    const ids = session.map((c) => c.id);
    expect(ids).toContain(sampleCards[2].id); // due/lapsed must be included
    expect(ids).not.toContain(sampleCards[0].id); // mastered future card excluded when limit=2
    expect(computeMasteryPercent(sampleCards, progressMap)).toBeGreaterThan(0);
  });

  it('filters buildDailySession by practice mode (flashcard vs interactive)', () => {
    const fcSession = buildDailySession(
      STARTER_PACK.cards,
      {},
      null,
      20,
      Date.now(),
      'flashcard'
    );
    expect(fcSession.length).toBe(20);
    expect(fcSession.every((c) => c.type === 'flashcard')).toBe(true);

    const iqSession = buildDailySession(
      STARTER_PACK.cards,
      {},
      null,
      20,
      Date.now(),
      'interactive'
    );
    expect(iqSession.length).toBe(20);
    expect(
      iqSession.every((c) => c.type === 'mcq' || c.type === 'fill_blank')
    ).toBe(true);
  });
});

describe('Starter Pack completeness & Hebrew explanations', () => {
  it('every card in STARTER_PACK has unique ID, Hebrew explanation, covers all 16 topics, and valid Event Code 4624 flashcard', () => {
    expect(STARTER_PACK.cards.length).toBe(606);
    const seenIds = new Set<string>();
    for (const card of STARTER_PACK.cards) {
      expect(seenIds.has(card.id)).toBe(false);
      seenIds.add(card.id);
      expect(hasHebrew(card.explanation)).toBe(true);
      if (card.type === 'fill_blank') {
        expect(card.code_snippet).toMatch(/_{3,}/);
      }
    }

    for (const topic of DEFAULT_TOPICS) {
      expect(STARTER_PACK.cards.some((c) => c.topic === topic)).toBe(true);
    }

    const c4624 = STARTER_PACK.cards.find((c) => c.id === 'fc-eid-4624');
    expect(c4624).toBeDefined();
    expect(c4624?.type).toBe('flashcard');
    expect(c4624?.question).toBe('Event Code 4624');
    expect(hasHebrew(c4624?.answer ?? '')).toBe(true);

    const interviewCards = STARTER_PACK.cards.filter(
      (c) => c.topic === 'SOC Interview Prep'
    );
    expect(interviewCards.length).toBeGreaterThanOrEqual(12);
  });

  it('all GUIDED_PATHS are schema-valid, Hebrew-explained, mix flashcards & MCQs, and map to every topic', () => {
    expect(GUIDED_PATHS.length).toBe(10);
    const allIds = new Set<string>();
    for (const path of GUIDED_PATHS) {
      const check = validatePackJson(
        JSON.stringify({
          pack_id: path.id,
          pack_title: path.title,
          cards: path.cards,
        }),
        new Set()
      );
      expect(check.ok).toBe(true);
      expect(path.cards.some((c) => c.type === 'flashcard')).toBe(true);
      expect(path.cards.some((c) => c.type === 'mcq')).toBe(true);
      for (const card of path.cards) {
        expect(allIds.has(card.id)).toBe(false);
        allIds.add(card.id);
        expect(hasHebrew(card.explanation)).toBe(true);
      }
    }
    const kerbPath = GUIDED_PATHS.find((p) => p.id === 'path-kerberoasting-root');
    expect(kerbPath?.cards.some((c) => c.question.includes('Rubeus'))).toBe(
      true
    );

    // Every STARTER_PACK card resolves to a Guided Path for deep-dive study after mistakes
    for (const card of STARTER_PACK.cards) {
      const matched = findGuidedPathForCard(card, GUIDED_PATHS);
      expect(matched).not.toBeNull();
    }
  });

  it('MCQ correct answers are balanced in length and do not leak hints by being longest', () => {
    const allMcqs = [
      ...STARTER_PACK.cards,
      ...GUIDED_PATHS.flatMap((p) => p.cards),
    ].filter((c) => c.type === 'mcq');

    let longestCount = 0;
    for (const card of allMcqs) {
      const opts = card.options ?? [];
      const avg = opts.reduce((sum, o) => sum + o.length, 0) / opts.length;
      const maxLen = Math.max(...opts.map((o) => o.length));
      expect(card.answer.length / avg).toBeLessThanOrEqual(1.25);
      if (card.answer.length === maxLen) {
        longestCount += 1;
      }
    }
    expect(longestCount / allMcqs.length).toBeLessThanOrEqual(0.4);
  });

  it('classifies every card into subtopics and filters buildDailySession by subtopic', () => {
    for (const card of STARTER_PACK.cards) {
      expect(getCardSubtopic(card).length).toBeGreaterThan(0);
    }

    const winSubs = getSubtopicsForTopic(
      STARTER_PACK.cards,
      'Windows Event IDs & Sysmon'
    ).map((s) => s.name);

    expect(winSubs).toEqual(
      expect.arrayContaining([
        'Windows Event IDs',
        'Logon Types',
        '4625 Failure Codes',
        'Sysmon Event IDs',
        'תרגול וחקירה (Triage)',
      ])
    );

    const logonSession = buildDailySession(
      STARTER_PACK.cards,
      {},
      'Windows Event IDs & Sysmon',
      10,
      Date.now(),
      'all',
      'Logon Types'
    );
    expect(logonSession.length).toBe(9);
    expect(
      logonSession.every((c) => getCardSubtopic(c) === 'Logon Types')
    ).toBe(true);
  });

  it('classifies and filters flashcards by easy, medium, and hard difficulty', () => {
    const flashcards = STARTER_PACK.cards.filter(
      (c) => c.type === 'flashcard'
    );
    const easy = flashcards.filter((c) => getCardDifficulty(c) === 'easy');
    const medium = flashcards.filter((c) => getCardDifficulty(c) === 'medium');
    const hard = flashcards.filter((c) => getCardDifficulty(c) === 'hard');

    expect(easy.length).toBeGreaterThanOrEqual(80);
    expect(medium.length).toBeGreaterThanOrEqual(14);
    expect(hard.length).toBeGreaterThanOrEqual(9);

    const medSession = buildDailySession(
      STARTER_PACK.cards,
      {},
      null,
      10,
      Date.now(),
      'flashcard',
      null,
      'medium'
    );
    expect(medSession.length).toBe(10);
    expect(medSession.every((c) => getCardDifficulty(c) === 'medium')).toBe(
      true
    );

    const hardSession = buildDailySession(
      STARTER_PACK.cards,
      {},
      null,
      10,
      Date.now(),
      'flashcard',
      null,
      'hard'
    );
    expect(hardSession.length).toBeGreaterThanOrEqual(9);
    expect(hardSession.every((c) => getCardDifficulty(c) === 'hard')).toBe(
      true
    );
  });
});

describe('Schema validator', () => {
  it('validates starter pack cleanly, preserves card details, and counts new vs updated cards', () => {
    const existing = new Set<string>(['win-4625-spray']);
    const raw = JSON.stringify(STARTER_PACK);
    const res = validatePackJson(raw, existing);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.updatedCount).toBe(1);
      expect(res.newCount).toBe(STARTER_PACK.cards.length - 1);
      const pidCard = res.pack.cards.find((c) => c.id === 'wi-pid-ppid-reuse');
      expect(pidCard?.details?.definition).toBeTruthy();
      expect(pidCard?.details?.related?.length).toBeGreaterThan(0);
    }
  });

  it('rejects malformed pack when mcq answer is not in options or fill_blank lacks snippet', () => {
    const badPack = {
      pack_id: 'bad-01',
      pack_title: 'Broken',
      cards: [
        {
          id: 'c-bad-mcq',
          topic: 'Splunk SPL & KQL',
          type: 'mcq',
          question: 'Pick one',
          options: ['A', 'B'],
          answer: 'C',
          explanation: 'Because C',
        },
        {
          id: 'c-bad-fill',
          topic: 'Linux Forensics',
          type: 'fill_blank',
          question: 'Fill it',
          answer: '-perm',
          explanation: 'SUID',
        },
      ],
    };
    const res = validatePackJson(JSON.stringify(badPack), new Set());
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.errors.length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('Trip Upgrade: Progressive engine, Mistakes queue, Shabbat/Travel freeze & Cheat Sheet', () => {
  it('enforces single-topic-only sessions for easy and medium, and multi-topic for combined hard mode', () => {
    const easyRes = buildProgressiveSession(STARTER_PACK.cards, {}, {
      topic: null,
      difficulty: 'easy',
      mode: 'all',
      limit: 10,
    });
    expect(easyRes.isCombinedMode).toBe(false);
    expect(easyRes.resolvedTopic).not.toBeNull();
    expect(easyRes.cards.length).toBeGreaterThan(0);
    expect(new Set(easyRes.cards.map((c) => c.topic)).size).toBe(1);

    const medRes = buildProgressiveSession(STARTER_PACK.cards, {}, {
      topic: 'Active Directory Attacks',
      difficulty: 'medium',
      mode: 'all',
      limit: 10,
    });
    expect(medRes.isCombinedMode).toBe(false);
    expect(medRes.resolvedTopic).toBe('Active Directory Attacks');
    expect(medRes.cards.every((c) => c.topic === 'Active Directory Attacks')).toBe(true);

    const hardRes = buildProgressiveSession(STARTER_PACK.cards, {}, {
      topic: null,
      difficulty: 'hard',
      mode: 'all',
      limit: 12,
      combinedHardMode: true,
    });
    expect(hardRes.isCombinedMode).toBe(true);
    expect(hardRes.cards.length).toBe(12);
    expect(new Set(hardRes.cards.map((c) => c.topic)).size).toBeGreaterThan(1);
    expect(hardRes.cards.some((c) => c.isCombinedScenario === true)).toBe(true);

    const summaries = computeTopicMasterySummaries(STARTER_PACK.cards, {});
    const unlock = getCombinedUnlockStatus(summaries);
    expect(unlock.isUnlocked).toBe(false);
    expect(unlock.requiredCount).toBe(3);
  });

  it('tracks mistakes queue persistently and clears a card only after 2 consecutive correct answers', () => {
    const cardId = STARTER_PACK.cards[0].id;
    const miss = scheduleCard(undefined, cardId, 'again', 1_700_000_000_000);
    expect(isCardInMistakesQueue(miss)).toBe(true);
    expect(miss.mistakeStreak).toBe(0);

    const map1: Record<string, CardProgress> = { [cardId]: miss };
    expect(getMistakesCards(STARTER_PACK.cards, map1).map((c) => c.id)).toContain(cardId);
    expect(buildMistakesSession(STARTER_PACK.cards, map1, 10).length).toBe(1);

    const pass1 = scheduleCard(miss, cardId, 'good', 1_700_000_060_000);
    expect(isCardInMistakesQueue(pass1)).toBe(true);
    expect(pass1.mistakeStreak).toBe(1);

    const pass2 = scheduleCard(pass1, cardId, 'good', 1_700_000_120_000);
    expect(isCardInMistakesQueue(pass2)).toBe(false);
    expect(pass2.mistakeStreak).toBe(0);
    expect(getMistakesCards(STARTER_PACK.cards, { [cardId]: pass2 }).length).toBe(0);
  });

  it('preserves streak across Shabbat and toggled travel days', () => {
    // Friday 2026-12-04 completed
    let fri = createInitialStats('2026-12-04');
    for (let i = 0; i < 10; i++) {
      fri = updateStatsForAnswer(fri, true, '2026-12-04');
    }
    expect(fri.currentStreak).toBe(1);

    // Skip Saturday 2026-12-05 (Shabbat) -> open Sunday 2026-12-06
    const sun = normalizeStatsForToday(fri, '2026-12-06');
    expect(sun.currentStreak).toBe(1);

    let sunDone = sun;
    for (let i = 0; i < 10; i++) {
      sunDone = updateStatsForAnswer(sunDone, true, '2026-12-06');
    }
    expect(sunDone.currentStreak).toBe(2);

    // Travel mode freezes streak on Monday 2026-12-07 -> resume Tuesday 2026-12-08
    const travel = toggleTravelMode(sunDone, '2026-12-07');
    expect(travel.travelModeEnabled).toBe(true);
    const tue = normalizeStatsForToday(travel, '2026-12-08');
    expect(tue.currentStreak).toBe(2);
  });

  it('includes all 9 required offline Cheat Sheet categories with Hebrew summaries', () => {
    expect(CHEAT_SHEET_CATEGORIES.length).toBe(9);
    for (const cat of CHEAT_SHEET_CATEGORIES) {
      expect(CHEAT_SHEET_ENTRIES.some((e) => e.category === cat)).toBe(true);
    }
    for (const entry of CHEAT_SHEET_ENTRIES) {
      expect(entry.title.trim().length).toBeGreaterThan(0);
      expect(entry.command.trim().length).toBeGreaterThan(0);
      expect(hasHebrew(entry.summary)).toBe(true);
    }
  });
});
