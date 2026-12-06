import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Flame,
  ShieldCheck,
  Play,
  Upload,
  Download,
  WifiOff,
  CheckCircle2,
  Target,
  Layers,
  Compass,
  Clock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  DEFAULT_TOPICS,
  type Card,
  type CardProgress,
  type DifficultyFilter,
  type GuidedPath,
  type PracticeModeFilter,
  type UserStats,
} from '../types';
import { computeMasteryPercent } from '../engine/srs';
import { DIFFICULTY_META, getCardDifficulty } from '../utils/difficulty';

interface DashboardProps {
  cards: Card[];
  progressMap: Record<string, CardProgress>;
  stats: UserStats;
  selectedTopic: string | null;
  onSelectTopic: (topic: string | null) => void;
  modeFilter: PracticeModeFilter;
  onSelectMode: (mode: PracticeModeFilter) => void;
  difficultyFilter: DifficultyFilter;
  onSelectDifficulty: (difficulty: DifficultyFilter) => void;
  guidedPaths: GuidedPath[];
  onStartGuidedPath: (path: GuidedPath) => void;
  onStartSession: () => void;
  onOpenImport: () => void;
  onOpenBackup: () => void;
  isOffline: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  cards,
  progressMap,
  stats,
  selectedTopic,
  onSelectTopic,
  modeFilter,
  onSelectMode,
  difficultyFilter,
  onSelectDifficulty,
  guidedPaths,
  onStartGuidedPath,
  onStartSession,
  onOpenImport,
  onOpenBackup,
  isOffline,
}) => {
  const [activeTab, setActiveTab] = useState<'daily' | 'paths'>('daily');
  const topicScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollArrows = useCallback(() => {
    const el = topicScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    if (activeTab !== 'daily') return;
    const el = topicScrollRef.current;
    if (!el) return;

    updateScrollArrows();

    const handleWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('resize', updateScrollArrows);

    return () => {
      el.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', updateScrollArrows);
    };
  }, [activeTab, cards.length, updateScrollArrows]);

  const scrollTopicsBy = (delta: number) => {
    topicScrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };
  const masteryPct = useMemo(
    () => computeMasteryPercent(cards, progressMap),
    [cards, progressMap]
  );

  const allTopics = useMemo(() => {
    const topicSet = new Set<string>(DEFAULT_TOPICS);
    for (const c of cards) {
      topicSet.add(c.topic);
    }
    return Array.from(topicSet);
  }, [cards]);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of cards) {
      counts[c.topic] = (counts[c.topic] ?? 0) + 1;
    }
    return counts;
  }, [cards]);

  const {
    dueCount,
    newCount,
    masteredCount,
    filteredCount,
    topicTotalCount,
    flashcardCount,
    interactiveCount,
    difficultyCounts,
  } = useMemo(() => {
    const now = Date.now();
    const topicPool = selectedTopic
      ? cards.filter((c) => c.topic === selectedTopic)
      : cards;

    let fcCount = 0;
    let iqCount = 0;
    for (const c of topicPool) {
      if (c.type === 'flashcard') fcCount += 1;
      else iqCount += 1;
    }

    const modePool =
      modeFilter === 'flashcard'
        ? topicPool.filter((c) => c.type === 'flashcard')
        : modeFilter === 'interactive'
          ? topicPool.filter((c) => c.type === 'mcq' || c.type === 'fill_blank')
          : topicPool;

    const diffCounts = { easy: 0, medium: 0, hard: 0 };
    for (const c of modePool) {
      diffCounts[getCardDifficulty(c)] += 1;
    }

    const pool =
      difficultyFilter === 'all'
        ? modePool
        : modePool.filter((c) => getCardDifficulty(c) === difficultyFilter);

    let due = 0;
    let fresh = 0;
    let mastered = 0;
    for (const c of pool) {
      const p = progressMap[c.id];
      if (!p || p.totalAttempts === 0) {
        fresh += 1;
      } else {
        if (p.dueDate <= now) due += 1;
        if (p.intervalDays >= 7) mastered += 1;
      }
    }
    return {
      dueCount: due,
      newCount: fresh,
      masteredCount: mastered,
      filteredCount: pool.length,
      topicTotalCount: topicPool.length,
      flashcardCount: fcCount,
      interactiveCount: iqCount,
      difficultyCounts: diffCounts,
    };
  }, [cards, progressMap, selectedTopic, modeFilter, difficultyFilter]);

  const goalProgressPct = Math.min(
    100,
    Math.round((stats.todayCount / stats.dailyGoal) * 100)
  );
  const goalComplete = stats.todayCount >= stats.dailyGoal;
  const sessionSize = Math.min(10, filteredCount);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-safe pb-safe">
      {/* Header */}
      <header className="flex items-center justify-between py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#19C3D6]/40 bg-[#11294B] text-[#19C3D6] shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              CDSA Daily
            </h1>
            <p className="text-xs text-slate-400">SOC Tier 1 &amp; HTB CDSA</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isOffline ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300">
              <WifiOff className="h-3 w-3" />
              Offline
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 text-[11px] font-medium text-[#10B981]">
              <CheckCircle2 className="h-3 w-3" />
              Offline Ready
            </span>
          )}
        </div>
      </header>

      {/* Top Metrics Bar */}
      <section className="mt-2 grid grid-cols-3 gap-2.5">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-700/60 bg-[#11294B] p-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <Flame
              className={`h-4 w-4 ${
                stats.currentStreak > 0 ? 'text-amber-400' : 'text-slate-500'
              }`}
            />
            <span>Streak</span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-white">
              {stats.currentStreak}
            </span>
            <span className="text-xs text-slate-400">
              {stats.currentStreak === 1 ? 'day' : 'days'}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-700/60 bg-[#11294B] p-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <Target className="h-4 w-4 text-[#19C3D6]" />
            <span>Today</span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-white">
              {stats.todayCount}
            </span>
            <span className="text-xs text-slate-400">/ {stats.dailyGoal}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-700/60 bg-[#11294B] p-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <Layers className="h-4 w-4 text-[#10B981]" />
            <span>Mastery</span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-0.5">
            <span className="text-2xl font-extrabold text-white">
              {masteryPct}
            </span>
            <span className="text-xs text-slate-400">%</span>
          </div>
        </div>
      </section>

      {/* Top-Level Category Switcher: Daily Drill vs Guided Deep-Dive Paths */}
      <section className="mt-3">
        <div
          dir="rtl"
          className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-700/70 bg-[#11294B] p-1"
        >
          <button
            type="button"
            onClick={() => setActiveTab('daily')}
            className={`flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold transition ${
              activeTab === 'daily'
                ? 'bg-[#19C3D6] text-[#0B1F3A] shadow-sm'
                : 'text-slate-300'
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            <span>תרגול יומי</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('paths')}
            className={`flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold transition ${
              activeTab === 'paths'
                ? 'bg-[#10B981] text-[#0B1F3A] shadow-sm'
                : 'text-slate-300'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>מסלולי עומק ({guidedPaths.length})</span>
          </button>
        </div>
      </section>

      {activeTab === 'paths' ? (
        <section dir="rtl" className="mt-3 space-y-3">
          <div className="rounded-2xl border border-[#10B981]/30 bg-[#11294B]/80 p-3.5 text-right">
            <h2 className="text-sm font-bold text-[#10B981]">
              למידה הדרגתית מהשורש לענפים (מכוון לריאיונות SOC)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              כל מסלול בונה נושא גדול שלב-אחר-שלב בסדר קבוע — מהמושג הבסיסי ועד זיהוי בלוגים ושאלות ריאיון, עם אפשרות לחזור ולהתקדם בקצב שלך.
            </p>
          </div>

          {guidedPaths.map((path) => {
            const totalSteps = path.cards.length;
            const completedSteps = path.cards.filter(
              (c) => (progressMap[c.id]?.totalAttempts ?? 0) > 0
            ).length;
            const pct =
              totalSteps > 0
                ? Math.round((completedSteps / totalSteps) * 100)
                : 0;

            return (
              <div
                key={path.id}
                className="rounded-2xl border border-slate-700/70 bg-[#11294B] p-4 shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold leading-snug text-white">
                    {path.title}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-600/70 bg-[#0B1F3A] px-2 py-1 text-[11px] font-semibold text-slate-300">
                    <Clock className="h-3 w-3 text-[#19C3D6]" />
                    ~{path.estimatedMinutes} דק׳
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {path.subtitle}
                </p>

                <div className="mt-2.5 rounded-xl border border-slate-700/60 bg-[#071528] px-3 py-2 text-[11px] font-medium text-cyan-200">
                  {path.roadmap}
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                  <span className="rounded-lg border border-[#19C3D6]/30 bg-[#19C3D6]/10 px-2 py-0.5 text-[#19C3D6]">
                    {path.cards.filter((c) => c.type === 'flashcard').length} כרטיסיות היפוך
                  </span>
                  <span className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-amber-200">
                    {path.cards.filter((c) => c.type === 'mcq').length} שאלות אמריקאיות
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    {completedSteps} / {totalSteps} שלבים הושלמו
                  </span>
                  <span className="font-mono font-semibold text-[#10B981]">
                    {pct}%
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#0B1F3A]">
                  <div
                    className="h-full rounded-full bg-[#10B981] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onStartGuidedPath(path)}
                  className="mt-3.5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-bold text-[#0B1F3A] transition active:scale-[0.98]"
                >
                  <Compass className="h-4 w-4" />
                  <span>
                    {completedSteps > 0
                      ? `חזור / המשך מסלול (${totalSteps} שלבים)`
                      : `התחל מסלול מהשורש (${totalSteps} שלבים)`}
                  </span>
                </button>
              </div>
            );
          })}
        </section>
      ) : (
        <>
          {/* Today's Progress Bar Card */}
          <section className="mt-3 rounded-2xl border border-slate-700/60 bg-[#11294B] p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-200">
            {goalComplete
              ? 'Daily Goal Complete! Keep your edge sharp.'
              : `Daily Goal: ${stats.todayCount} / ${stats.dailyGoal} questions`}
          </span>
          <span className="font-mono font-semibold text-[#19C3D6]">
            {goalProgressPct}%
          </span>
        </div>
        <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#0B1F3A]">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              goalComplete ? 'bg-[#10B981]' : 'bg-[#19C3D6]'
            }`}
            style={{ width: `${goalProgressPct}%` }}
          />
        </div>
      </section>

      {/* Mode Selector */}
      <section className="mt-4">
        <div
          dir="rtl"
          className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-700/60 bg-[#11294B] p-1"
        >
          <button
            type="button"
            onClick={() => onSelectMode('all')}
            className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-semibold transition ${
              modeFilter === 'all'
                ? 'bg-[#19C3D6] text-[#0B1F3A] shadow-sm'
                : 'text-slate-300'
            }`}
          >
            הכל ({topicTotalCount})
          </button>
          <button
            type="button"
            onClick={() => onSelectMode('flashcard')}
            className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-semibold transition ${
              modeFilter === 'flashcard'
                ? 'bg-[#19C3D6] text-[#0B1F3A] shadow-sm'
                : 'text-slate-300'
            }`}
          >
            כרטיסיות ({flashcardCount})
          </button>
          <button
            type="button"
            onClick={() => onSelectMode('interactive')}
            className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-semibold transition ${
              modeFilter === 'interactive'
                ? 'bg-[#19C3D6] text-[#0B1F3A] shadow-sm'
                : 'text-slate-300'
            }`}
          >
            שאלות ופקודות ({interactiveCount})
          </button>
        </div>
      </section>

      {/* Difficulty Level Selector */}
      <section className="mt-2.5" dir="rtl">
        <div className="grid grid-cols-4 gap-1.5 rounded-2xl border border-slate-700/60 bg-[#11294B] p-1">
          <button
            type="button"
            onClick={() => onSelectDifficulty('all')}
            className={`min-h-[40px] rounded-xl px-2 py-1 text-xs font-semibold transition ${
              difficultyFilter === 'all'
                ? 'bg-slate-200 text-[#0B1F3A] shadow-sm'
                : 'text-slate-300'
            }`}
          >
            הכל
          </button>
          <button
            type="button"
            onClick={() => onSelectDifficulty('easy')}
            className={`min-h-[40px] rounded-xl px-2 py-1 text-xs font-semibold transition ${
              difficultyFilter === 'easy'
                ? 'bg-[#10B981] text-[#0B1F3A] shadow-sm'
                : 'text-slate-300'
            }`}
          >
            קל ({difficultyCounts.easy})
          </button>
          <button
            type="button"
            onClick={() => onSelectDifficulty('medium')}
            className={`min-h-[40px] rounded-xl px-2 py-1 text-xs font-semibold transition ${
              difficultyFilter === 'medium'
                ? 'bg-amber-400 text-[#0B1F3A] shadow-sm'
                : 'text-slate-300'
            }`}
          >
            בינוני ({difficultyCounts.medium})
          </button>
          <button
            type="button"
            onClick={() => onSelectDifficulty('hard')}
            className={`min-h-[40px] rounded-xl px-2 py-1 text-xs font-semibold transition ${
              difficultyFilter === 'hard'
                ? 'bg-[#EF4444] text-white shadow-sm'
                : 'text-slate-300'
            }`}
          >
            קשה ({difficultyCounts.hard})
          </button>
        </div>
        {difficultyFilter !== 'all' && (
          <p className="mt-1.5 text-center text-[11px] text-slate-400">
            רמה {DIFFICULTY_META[difficultyFilter].label}:{' '}
            {DIFFICULTY_META[difficultyFilter].description}
          </p>
        )}
      </section>

      {/* Primary CTA */}
      <section className="mt-3">
        <button
          type="button"
          onClick={onStartSession}
          disabled={filteredCount === 0}
          className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#19C3D6] px-5 py-3.5 text-base font-bold text-[#0B1F3A] shadow-lg shadow-[#19C3D6]/20 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Play className="h-5 w-5 fill-current" />
          <span>
            {selectedTopic
              ? `Drill ${sessionSize} Cards (~${Math.max(1, Math.round(sessionSize * 0.4))} min)`
              : `Start Daily ${sessionSize} (~4 min)`}
          </span>
        </button>
        <p className="mt-2 text-center text-xs text-slate-400">
          {dueCount > 0
            ? `${dueCount} due for review · ${newCount} unseen · smart SRS mix`
            : `${newCount} new · ${masteredCount} mastered · ${filteredCount} cards in pool`}
        </p>
      </section>

      {/* Topic Filter Pills */}
      <section className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Topic Filter
          </h2>
          <div className="flex items-center gap-1.5">
            {selectedTopic && (
              <button
                type="button"
                onClick={() => onSelectTopic(null)}
                className="mr-1 text-xs font-medium text-[#19C3D6]"
              >
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => scrollTopicsBy(-220)}
              disabled={!canScrollLeft}
              aria-label="Scroll topics left"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-[#11294B] text-slate-200 transition active:scale-95 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTopicsBy(220)}
              disabled={!canScrollRight}
              aria-label="Scroll topics right"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-[#11294B] text-slate-200 transition active:scale-95 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={topicScrollRef}
          onScroll={updateScrollArrows}
          className="topic-scrollbar flex snap-x gap-2 overflow-x-auto pb-2.5"
        >
          <button
            type="button"
            onClick={() => onSelectTopic(null)}
            className={`min-h-[48px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              selectedTopic === null
                ? 'border-[#19C3D6] bg-[#19C3D6]/15 text-[#19C3D6]'
                : 'border-slate-700/70 bg-[#11294B] text-slate-300'
            }`}
          >
            All Topics ({cards.length})
          </button>

          {allTopics.map((topic) => {
            const count = topicCounts[topic] ?? 0;
            if (count === 0) return null;
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => onSelectTopic(active ? null : topic)}
                className={`min-h-[48px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[#19C3D6] bg-[#19C3D6]/15 text-[#19C3D6]'
                    : 'border-slate-700/70 bg-[#11294B] text-slate-300'
                }`}
              >
                {topic} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Knowledge Bank Snapshot */}
      <section className="mt-5 rounded-2xl border border-slate-700/50 bg-[#11294B]/70 p-3.5">
        <div className="grid grid-cols-4 divide-x divide-slate-700/60 text-center">
          <div>
            <div className="text-base font-bold text-amber-300">{dueCount}</div>
            <div className="text-[11px] text-slate-400">Due</div>
          </div>
          <div>
            <div className="text-base font-bold text-[#19C3D6]">{newCount}</div>
            <div className="text-[11px] text-slate-400">New</div>
          </div>
          <div>
            <div className="text-base font-bold text-[#10B981]">
              {masteredCount}
            </div>
            <div className="text-[11px] text-slate-400">Mastered</div>
          </div>
          <div>
            <div className="text-base font-bold text-white">{filteredCount}</div>
            <div className="text-[11px] text-slate-400">Total</div>
          </div>
        </div>
      </section>
        </>
      )}

      {/* Bottom Utility Buttons */}
      <footer className="mt-auto pt-5 pb-2">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onOpenImport}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#11294B] px-3 py-2.5 text-sm font-semibold text-slate-200 transition active:scale-[0.98]"
          >
            <Upload className="h-4 w-4 text-[#19C3D6]" />
            <span>Import JSON Pack</span>
          </button>

          <button
            type="button"
            onClick={onOpenBackup}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#11294B] px-3 py-2.5 text-sm font-semibold text-slate-200 transition active:scale-[0.98]"
          >
            <Download className="h-4 w-4 text-[#10B981]" />
            <span>Backup / Export</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
