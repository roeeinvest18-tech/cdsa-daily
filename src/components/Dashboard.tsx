import React, { useMemo, useState } from 'react';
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
  BookMarked,
  RotateCcw,
  Plane,
  Lock,
  Unlock,
  Check,
  RefreshCw,
} from 'lucide-react';
import {
  DEFAULT_TOPICS,
  type Card,
  type CardProgress,
  type CheatSheetCategory,
  type CheatSheetEntry,
  type DifficultyFilter,
  type GuidedPath,
  type PracticeModeFilter,
  type UserStats,
} from '../types';
import {
  computeMasteryPercent,
  computeTopicMasterySummaries,
  getCombinedUnlockStatus,
  getMistakesCards,
} from '../engine/srs';
import { DIFFICULTY_META, getCardDifficulty } from '../utils/difficulty';
import { CheatSheetView } from './CheatSheetView';
import { BidiText } from './BidiText';

type DashboardTab = 'daily' | 'paths' | 'cheatsheet';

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
  cheatSheetCategories: CheatSheetCategory[];
  cheatSheetEntries: CheatSheetEntry[];
  onStartGuidedPath: (path: GuidedPath) => void;
  onStartSession: (override?: {
    topic?: string | null;
    difficulty?: DifficultyFilter;
    combinedHardMode?: boolean;
  }) => void;
  onStartMistakes: () => void;
  onToggleTravelMode: () => void;
  onQuickExportBackup: () => Promise<void>;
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
  cheatSheetCategories,
  cheatSheetEntries,
  onStartGuidedPath,
  onStartSession,
  onStartMistakes,
  onToggleTravelMode,
  onQuickExportBackup,
  onOpenImport,
  onOpenBackup,
  isOffline,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('daily');
  const [exportToast, setExportToast] = useState(false);
  const [refreshState, setRefreshState] = useState<
    'idle' | 'checking' | 'offline'
  >('idle');

  const handleRefreshApp = async () => {
    if (refreshState === 'checking') return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setRefreshState('offline');
      window.setTimeout(() => setRefreshState('idle'), 2200);
      return;
    }
    setRefreshState('checking');
    try {
      // Clear only HTTP Cache Storage (never IndexedDB or localStorage progress)
      if (typeof caches !== 'undefined') {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(
          regs.map(async (reg) => {
            try {
              await reg.update();
              if (reg.waiting) {
                reg.waiting.postMessage({ type: 'SKIP_WAITING' });
              }
            } catch {
              // ignore individual update failure
            }
          })
        );
      }
    } catch {
      // proceed to reload anyway
    }
    window.location.reload();
  };

  const masteryPct = useMemo(
    () => computeMasteryPercent(cards, progressMap),
    [cards, progressMap]
  );

  const allTopics = useMemo(() => {
    const topicSet = new Set<string>(DEFAULT_TOPICS);
    for (const c of cards) topicSet.add(c.topic);
    return Array.from(topicSet);
  }, [cards]);

  const topicSummaries = useMemo(
    () => computeTopicMasterySummaries(cards, progressMap, allTopics),
    [cards, progressMap, allTopics]
  );

  const unlockStatus = useMemo(
    () => getCombinedUnlockStatus(topicSummaries),
    [topicSummaries]
  );

  const mistakesCards = useMemo(
    () => getMistakesCards(cards, progressMap),
    [cards, progressMap]
  );

  const isCombinedHardMode =
    difficultyFilter === 'hard' && selectedTopic === null;

  const activeSingleTopic =
    selectedTopic ?? unlockStatus.recommendedTopic ?? allTopics[0];

  const {
    dueCount,
    newCount,
    masteredCount,
    filteredCount,
    topicTotalCount,
    flashcardCount,
    interactiveCount,
    difficultyCounts,
    combinedHardCount,
  } = useMemo(() => {
    const now = Date.now();
    const scopedPool = isCombinedHardMode
      ? cards.filter(
          (c) => c.isCombinedScenario === true || getCardDifficulty(c) === 'hard'
        )
      : cards.filter((c) => c.topic === activeSingleTopic);

    const combinedPool = cards.filter(
      (c) => c.isCombinedScenario === true || getCardDifficulty(c) === 'hard'
    );

    let fcCount = 0;
    let iqCount = 0;
    for (const c of scopedPool) {
      if (c.type === 'flashcard') fcCount += 1;
      else iqCount += 1;
    }

    const modePool =
      modeFilter === 'flashcard'
        ? scopedPool.filter((c) => c.type === 'flashcard')
        : modeFilter === 'interactive'
          ? scopedPool.filter((c) => c.type === 'mcq' || c.type === 'fill_blank')
          : scopedPool;

    const singleTopicBase = cards.filter((c) => c.topic === activeSingleTopic);
    const singleModePool =
      modeFilter === 'flashcard'
        ? singleTopicBase.filter((c) => c.type === 'flashcard')
        : modeFilter === 'interactive'
          ? singleTopicBase.filter(
              (c) => c.type === 'mcq' || c.type === 'fill_blank'
            )
          : singleTopicBase;

    const diffCounts = { easy: 0, medium: 0, hard: 0 };
    for (const c of singleModePool) {
      diffCounts[getCardDifficulty(c)] += 1;
    }

    const pool = isCombinedHardMode
      ? modePool
      : difficultyFilter === 'all'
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
      topicTotalCount: scopedPool.length,
      flashcardCount: fcCount,
      interactiveCount: iqCount,
      difficultyCounts: diffCounts,
      combinedHardCount: combinedPool.length,
    };
  }, [
    cards,
    progressMap,
    activeSingleTopic,
    isCombinedHardMode,
    modeFilter,
    difficultyFilter,
  ]);

  const goalProgressPct = Math.min(
    100,
    Math.round((stats.todayCount / stats.dailyGoal) * 100)
  );
  const goalComplete = stats.todayCount >= stats.dailyGoal;
  const sessionSize = Math.min(10, filteredCount);
  const shabbatEnabled = stats.shabbatProtectionEnabled ?? true;
  const travelEnabled = Boolean(stats.travelModeEnabled);

  const handleQuickExport = async () => {
    await onQuickExportBackup();
    setExportToast(true);
    window.setTimeout(() => setExportToast(false), 2200);
  };

  const renderPrimaryCta = () => (
    <button
      type="button"
      dir="rtl"
      onClick={() =>
        onStartSession({
          topic: isCombinedHardMode ? null : activeSingleTopic,
          difficulty: difficultyFilter,
          combinedHardMode: isCombinedHardMode,
        })
      }
      disabled={filteredCount === 0}
      className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#19C3D6] px-4 py-3 text-sm font-extrabold text-[#0B1F3A] shadow-lg shadow-[#19C3D6]/20 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
    >
      <Play className="h-5 w-5 shrink-0 fill-current" />
      <span className="truncate">
        {isCombinedHardMode ? (
          `התחל ${sessionSize} תרחישים משולבים`
        ) : (
          <>
            תרגל {sessionSize} ב־
            <span dir="ltr" className="bidi-ltr-token">
              {activeSingleTopic}
            </span>
          </>
        )}
      </span>
    </button>
  );

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-safe pb-40 lg:max-w-5xl lg:px-6 lg:pb-10">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#19C3D6]/40 bg-[#11294B] text-[#19C3D6] shadow-sm">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-white">
              CDSA Daily
            </h1>
            <p className="text-xs text-slate-300">SOC Tier 1 &amp; HTB CDSA</p>
          </div>
        </div>

        {/* Desktop 3-Tab Navigation */}
        <nav
          dir="rtl"
          aria-label="ניווט ראשי"
          className="hidden items-center gap-1 rounded-2xl border border-slate-700/70 bg-[#11294B] p-1 lg:flex"
        >
          <button
            type="button"
            onClick={() => setActiveTab('daily')}
            className={`flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold transition ${
              activeTab === 'daily'
                ? 'bg-[#19C3D6] text-[#0B1F3A]'
                : 'text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Play className="h-4 w-4" />
            <span>תרגול</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('paths')}
            className={`flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold transition ${
              activeTab === 'paths'
                ? 'bg-[#10B981] text-[#0B1F3A]'
                : 'text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>מסלולים ({guidedPaths.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cheatsheet')}
            className={`flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold transition ${
              activeTab === 'cheatsheet'
                ? 'bg-cyan-300 text-[#0B1F3A]'
                : 'text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <BookMarked className="h-4 w-4" />
            <span>שליפים ({cheatSheetEntries.length})</span>
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            dir="rtl"
            onClick={() => void handleRefreshApp()}
            disabled={refreshState === 'checking'}
            aria-label="רענן ובדוק עדכונים"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#19C3D6]/45 bg-[#11294B] px-3 py-1.5 text-xs font-bold text-[#19C3D6] transition active:scale-95 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 shrink-0 ${
                refreshState === 'checking' ? 'animate-spin' : ''
              }`}
            />
            <span>
              {refreshState === 'checking'
                ? 'מעדכן...'
                : refreshState === 'offline'
                  ? 'אין רשת'
                  : 'רענן'}
            </span>
          </button>
          {isOffline ? (
            <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <WifiOff className="h-3.5 w-3.5" />
              Offline
            </span>
          ) : (
            <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-1 text-xs font-semibold text-[#10B981]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Offline Ready
            </span>
          )}
        </div>
      </header>

      {/* Top Metrics Bar */}
      <section className="mt-1 grid grid-cols-3 gap-2.5">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-700/60 bg-[#11294B] p-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <Flame
              className={`h-4 w-4 shrink-0 ${
                stats.currentStreak > 0 ? 'text-amber-400' : 'text-slate-500'
              }`}
            />
            <span>Streak</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-white">
              {stats.currentStreak}
            </span>
            <span className="text-xs text-slate-300">
              {stats.currentStreak === 1 ? 'day' : 'days'}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-700/60 bg-[#11294B] p-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <Target className="h-4 w-4 shrink-0 text-[#19C3D6]" />
            <span>Today</span>
          </div>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-white">
              {stats.todayCount}
            </span>
            <span className="text-xs text-slate-300">/ {stats.dailyGoal}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-700/60 bg-[#11294B] p-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <Layers className="h-4 w-4 shrink-0 text-[#10B981]" />
            <span>Mastery</span>
          </div>
          <div className="mt-1 flex items-baseline gap-0.5">
            <span className="text-2xl font-extrabold text-white">
              {masteryPct}
            </span>
            <span className="text-xs text-slate-300">%</span>
          </div>
        </div>
      </section>

      {/* Shabbat / Travel Streak Freeze Bar */}
      <section
        dir="rtl"
        className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-700/60 bg-[#11294B]/85 px-3.5 py-2.5"
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-lg border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-1 font-semibold text-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
            <span>{shabbatEnabled ? 'שבת מוגנת אוטומטית' : 'שבת לא מוגנת'}</span>
          </span>
          {travelEnabled && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 font-semibold text-amber-200">
              <Plane className="h-3.5 w-3.5" />
              <span>מצב טיול פעיל — הרצף מוקפא</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleTravelMode}
          aria-pressed={travelEnabled}
          className={`flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition active:scale-95 ${
            travelEnabled
              ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
              : 'border-slate-600/80 bg-[#0B1F3A] text-slate-200'
          }`}
        >
          <Plane className="h-4 w-4" />
          <span>{travelEnabled ? 'כבה מצב טיול' : 'הקפאת רצף לטיול'}</span>
        </button>
      </section>

      {/* Main Content By Active Tab */}
      {activeTab === 'cheatsheet' ? (
        <CheatSheetView
          categories={cheatSheetCategories}
          entries={cheatSheetEntries}
        />
      ) : activeTab === 'paths' ? (
        <section dir="rtl" className="mt-3 space-y-3">
          <div className="rounded-2xl border border-[#10B981]/30 bg-[#11294B]/85 p-3.5 text-right">
            <h2 className="text-sm font-bold text-[#10B981]">
              למידה הדרגתית מהשורש לענפים (מכוון לריאיונות SOC)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-200">
              <BidiText text="כל מסלול בונה נושא גדול שלב-אחר-שלב בסדר קבוע — מהמושג הבסיסי ועד זיהוי בלוגים ושאלות ריאיון." />
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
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
                  className="flex flex-col justify-between rounded-2xl border border-slate-700/70 bg-[#11294B] p-4 shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold leading-snug text-white">
                        <BidiText text={path.title} />
                      </h3>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-600/70 bg-[#0B1F3A] px-2 py-1 text-[11px] font-semibold text-slate-200">
                        <Clock className="h-3 w-3 text-[#19C3D6]" />~
                        {path.estimatedMinutes} דק׳
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      <BidiText text={path.subtitle} />
                    </p>

                    <div className="mt-2.5 rounded-xl border border-slate-700/60 bg-[#071528] px-3 py-2 text-[11px] font-medium text-cyan-200">
                      <BidiText text={path.roadmap} />
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>
                        {completedSteps} / {totalSteps} שלבים הושלמו
                      </span>
                      <span className="font-mono font-bold text-[#10B981]">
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
                      className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-bold text-[#0B1F3A] transition active:scale-[0.98]"
                    >
                      <Compass className="h-4 w-4" />
                      <span>
                        {completedSteps > 0
                          ? `המשך מסלול (${totalSteps} שלבים)`
                          : `התחל מסלול מהשורש (${totalSteps} שלבים)`}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Primary Study Column (Desktop 7 cols) */}
          <div className="space-y-3 lg:col-span-7">
            {/* Daily Goal Progress */}
            <section className="rounded-2xl border border-slate-700/60 bg-[#11294B] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-100">
                  {goalComplete
                    ? 'Daily Goal Complete! Keep your edge sharp.'
                    : `Daily Goal: ${stats.todayCount} / ${stats.dailyGoal} questions`}
                </span>
                <span className="font-mono font-bold text-[#19C3D6]">
                  {goalProgressPct}%
                </span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#0B1F3A]">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    goalComplete ? 'bg-[#10B981]' : 'bg-[#19C3D6]'
                  }`}
                  style={{ width: `${goalProgressPct}%` }}
                />
              </div>
            </section>

            {/* Progressive Single-Topic Focus Banner */}
            <section
              dir="rtl"
              className={`rounded-2xl border p-3.5 ${
                isCombinedHardMode
                  ? 'border-[#EF4444]/45 bg-[#EF4444]/10'
                  : 'border-[#19C3D6]/40 bg-[#19C3D6]/10'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-extrabold text-white">
                  {isCombinedHardMode ? (
                    <span>מצב קשה · תרחישים משולבים (חוצה-נושאים)</span>
                  ) : (
                    <span>
                      מיקוד נושא יחיד:{' '}
                      <span dir="ltr" className="bidi-ltr-token text-[#19C3D6]">
                        {activeSingleTopic}
                      </span>
                    </span>
                  )}
                </div>
                <span className="shrink-0 rounded-lg bg-[#0B1F3A] px-2 py-0.5 font-mono text-xs font-bold text-slate-200">
                  {filteredCount} כרטיסים
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {isCombinedHardMode
                  ? 'שילוב של מספר מקורות לוג, קשר בין נושאים וחקירה רב-שלבית ברמת CDSA.'
                  : 'ללא ערבוב נושאים — בונים יסודות חזקים בנושא אחד לפני שעוברים לתרחישים משולבים.'}
              </p>
            </section>

            {/* Mode Selector */}
            <section dir="rtl">
              <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-700/60 bg-[#11294B] p-1">
                <button
                  type="button"
                  onClick={() => onSelectMode('all')}
                  className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-bold transition ${
                    modeFilter === 'all'
                      ? 'bg-[#19C3D6] text-[#0B1F3A]'
                      : 'text-slate-200'
                  }`}
                >
                  הכל ({topicTotalCount})
                </button>
                <button
                  type="button"
                  onClick={() => onSelectMode('flashcard')}
                  className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-bold transition ${
                    modeFilter === 'flashcard'
                      ? 'bg-[#19C3D6] text-[#0B1F3A]'
                      : 'text-slate-200'
                  }`}
                >
                  כרטיסיות ({flashcardCount})
                </button>
                <button
                  type="button"
                  onClick={() => onSelectMode('interactive')}
                  className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-bold transition ${
                    modeFilter === 'interactive'
                      ? 'bg-[#19C3D6] text-[#0B1F3A]'
                      : 'text-slate-200'
                  }`}
                >
                  שאלות ({interactiveCount})
                </button>
              </div>
            </section>

            {/* Difficulty & Progression Stage Selector */}
            <section dir="rtl">
              <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-700/60 bg-[#11294B] p-1 sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() => {
                    onSelectDifficulty('easy');
                    if (selectedTopic === null) {
                      onSelectTopic(activeSingleTopic);
                    }
                  }}
                  className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-bold transition ${
                    difficultyFilter === 'easy'
                      ? 'bg-[#10B981] text-[#0B1F3A]'
                      : 'text-slate-200'
                  }`}
                >
                  קל · יחיד ({difficultyCounts.easy})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectDifficulty('medium');
                    if (selectedTopic === null) {
                      onSelectTopic(activeSingleTopic);
                    }
                  }}
                  className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-bold transition ${
                    difficultyFilter === 'medium'
                      ? 'bg-amber-400 text-[#0B1F3A]'
                      : 'text-slate-200'
                  }`}
                >
                  בינוני · יחיד ({difficultyCounts.medium})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectDifficulty('hard');
                    onSelectTopic(null);
                  }}
                  className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-bold transition ${
                    isCombinedHardMode
                      ? 'bg-[#EF4444] text-white'
                      : 'text-slate-200'
                  }`}
                >
                  קשה · משולב ({combinedHardCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectDifficulty('all');
                    if (selectedTopic === null) {
                      onSelectTopic(activeSingleTopic);
                    }
                  }}
                  className={`min-h-[44px] rounded-xl px-2 py-1.5 text-xs font-bold transition ${
                    difficultyFilter === 'all'
                      ? 'bg-slate-200 text-[#0B1F3A]'
                      : 'text-slate-200'
                  }`}
                >
                  הכל · יחיד
                </button>
              </div>
              {difficultyFilter !== 'all' && (
                <p className="mt-1.5 text-center text-xs text-slate-300">
                  רמה {DIFFICULTY_META[difficultyFilter].label}:{' '}
                  {DIFFICULTY_META[difficultyFilter].description}
                </p>
              )}
            </section>

            {/* Desktop Primary CTA */}
            <div className="hidden lg:block">{renderPrimaryCta()}</div>

            {/* Pool Snapshot */}
            <section className="rounded-2xl border border-slate-700/50 bg-[#11294B]/70 p-3.5">
              <div className="grid grid-cols-4 divide-x divide-slate-700/60 text-center">
                <div>
                  <div className="text-base font-bold text-amber-300">
                    {dueCount}
                  </div>
                  <div className="text-xs text-slate-300">Due</div>
                </div>
                <div>
                  <div className="text-base font-bold text-[#19C3D6]">
                    {newCount}
                  </div>
                  <div className="text-xs text-slate-300">New</div>
                </div>
                <div>
                  <div className="text-base font-bold text-[#10B981]">
                    {masteredCount}
                  </div>
                  <div className="text-xs text-slate-300">Mastered</div>
                </div>
                <div>
                  <div className="text-base font-bold text-white">
                    {filteredCount}
                  </div>
                  <div className="text-xs text-slate-300">Pool</div>
                </div>
              </div>
            </section>

            {/* Mistakes-Only Drill Mode Card */}
            <section
              dir="rtl"
              className="rounded-2xl border border-[#EF4444]/40 bg-[#11294B] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <RotateCcw className="h-5 w-5 text-[#EF4444]" />
                  <div>
                    <h2 className="text-sm font-bold text-white">
                      חזרה על טעויות בלבד (Mistakes Review)
                    </h2>
                    <p className="text-xs text-slate-300">
                      2 תשובות נכונות רצופות מנקות כרטיסייה מהתור
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-xl border border-[#EF4444]/50 bg-[#EF4444]/15 px-3 py-1 font-mono text-sm font-extrabold text-red-200">
                  {mistakesCards.length}
                </span>
              </div>

              <button
                type="button"
                disabled={mistakesCards.length === 0}
                onClick={onStartMistakes}
                className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#EF4444]/60 bg-[#EF4444]/20 px-4 text-sm font-bold text-red-100 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <RotateCcw className="h-4 w-4" />
                <span>
                  {mistakesCards.length > 0
                    ? `תרגל ${Math.min(20, mistakesCards.length)} טעויות פתוחות`
                    : 'אין טעויות פתוחות כרגע — כל הכבוד!'}
                </span>
              </button>
            </section>
          </div>

          {/* Right Column: Topic Progression, Combined Unlock & Backup (Desktop 5 cols) */}
          <div className="space-y-3 lg:col-span-5">
            {/* Combined Hard Unlock Card */}
            <section
              dir="rtl"
              className={`rounded-2xl border p-4 ${
                unlockStatus.isUnlocked
                  ? 'border-[#10B981]/50 bg-[#10B981]/10'
                  : 'border-slate-700/70 bg-[#11294B]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {unlockStatus.isUnlocked ? (
                    <Unlock className="h-5 w-5 text-[#10B981]" />
                  ) : (
                    <Lock className="h-5 w-5 text-amber-300" />
                  )}
                  <h2 className="text-sm font-bold text-white">
                    פתיחת תרחישים משולבים (קשה)
                  </h2>
                </div>
                <span className="font-mono text-xs font-bold text-cyan-200">
                  {unlockStatus.unlockedCount}/{unlockStatus.requiredCount}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {unlockStatus.isUnlocked
                  ? 'שלטת בלפחות 3 נושאי יסוד (60%+) — מצב תרחישים משולבים פתוח!'
                  : `הגע ל-60% שליטה ב-${unlockStatus.requiredCount} נושאים כדי לפתוח אוטומטית (או קפוץ ידנית לתרגול).`}
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectDifficulty('hard');
                  onSelectTopic(null);
                  onStartSession({
                    topic: null,
                    difficulty: 'hard',
                    combinedHardMode: true,
                  });
                }}
                className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-[#0B1F3A] px-3 text-xs font-bold text-amber-200 transition active:scale-[0.98]"
              >
                <Play className="h-4 w-4" />
                <span>
                  {unlockStatus.isUnlocked
                    ? 'התחל תרחישים משולבים'
                    : 'קפוץ לתרחישים משולבים עכשיו'}
                </span>
              </button>
            </section>

            {/* Single-Topic Mastery Progression List */}
            <section
              dir="rtl"
              className="rounded-2xl border border-slate-700/70 bg-[#11294B] p-4"
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-white">
                  התקדמות לפי נושא יחיד
                </h2>
                <span className="text-xs text-slate-300">
                  {cards.length} כרטיסיות
                </span>
              </div>

              <div className="space-y-2 lg:max-h-[420px] lg:overflow-y-auto lg:pl-1">
                {topicSummaries.map((item) => {
                  const isActive =
                    !isCombinedHardMode && activeSingleTopic === item.topic;
                  return (
                    <button
                      key={item.topic}
                      type="button"
                      onClick={() => {
                        onSelectTopic(item.topic);
                        if (difficultyFilter === 'hard') {
                          onSelectDifficulty('easy');
                        }
                      }}
                      className={`flex min-h-[54px] w-full flex-col gap-1.5 rounded-xl border px-3 py-2.5 text-right transition active:scale-[0.99] ${
                        isActive
                          ? 'border-[#19C3D6] bg-[#19C3D6]/15'
                          : 'border-slate-700/70 bg-[#0B1F3A]/85 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          dir="ltr"
                          className="truncate text-xs font-bold text-white"
                        >
                          {item.topic}
                        </span>
                        <div className="flex shrink-0 items-center gap-1.5">
                          {item.isMasteredForUnlock && (
                            <Check className="h-3.5 w-3.5 text-[#10B981]" />
                          )}
                          <span className="font-mono text-xs font-bold text-cyan-200">
                            {item.masteryPct}%
                          </span>
                        </div>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#11294B]">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            item.isMasteredForUnlock
                              ? 'bg-[#10B981]'
                              : 'bg-[#19C3D6]'
                          }`}
                          style={{ width: `${item.masteryPct}%` }}
                        />
                      </div>
                      <div className="flex w-full items-center justify-between text-[11px] text-slate-300">
                        <span>{item.totalCards} כרטיסיות</span>
                        <span>
                          קל {item.easyCount} · בינוני {item.mediumCount} · קשה{' '}
                          {item.hardCount}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* One-Tap Backup & Import */}
            <section className="rounded-2xl border border-slate-700/70 bg-[#11294B] p-3.5">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleQuickExport}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#10B981]/50 bg-[#0B1F3A] px-3 text-xs font-bold text-emerald-200 transition active:scale-[0.98]"
                >
                  {exportToast ? (
                    <>
                      <Check className="h-4 w-4 text-[#10B981]" />
                      <span>יוצא JSON!</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 text-[#10B981]" />
                      <span>ייצוא גיבוי מהיר</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onOpenBackup}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-600/80 bg-[#0B1F3A] px-3 text-xs font-bold text-slate-200 transition active:scale-[0.98]"
                >
                  <Upload className="h-4 w-4 text-[#19C3D6]" />
                  <span>שחזור / העתקת גיבוי</span>
                </button>
              </div>
              <button
                type="button"
                onClick={onOpenImport}
                className="mt-2.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#19C3D6]/40 bg-[#19C3D6]/10 px-3 text-xs font-bold text-[#19C3D6] transition active:scale-[0.98]"
              >
                <Upload className="h-4 w-4" />
                <span>ייבוא חבילת JSON חדשה</span>
              </button>
            </section>
          </div>
        </div>
      )}

      {/* Mobile Bottom Thumb-Zone Dock (iPhone 16 Pro One-Handed UX) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-700/80 bg-[#0B1F3A]/95 px-3 pt-2 pb-safe backdrop-blur-md lg:hidden">
        <div className="mx-auto max-w-lg space-y-2">
          {activeTab === 'daily' && renderPrimaryCta()}

          <nav
            dir="rtl"
            aria-label="ניווט תחתון"
            className="grid grid-cols-3 gap-1.5"
          >
            <button
              type="button"
              onClick={() => setActiveTab('daily')}
              className={`flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-bold transition ${
                activeTab === 'daily'
                  ? 'bg-[#19C3D6] text-[#0B1F3A]'
                  : 'bg-[#11294B] text-slate-200'
              }`}
            >
              <Play className="h-4 w-4" />
              <span>תרגול</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('paths')}
              className={`flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-bold transition ${
                activeTab === 'paths'
                  ? 'bg-[#10B981] text-[#0B1F3A]'
                  : 'bg-[#11294B] text-slate-200'
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>מסלולים</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('cheatsheet')}
              className={`flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-bold transition ${
                activeTab === 'cheatsheet'
                  ? 'bg-cyan-300 text-[#0B1F3A]'
                  : 'bg-[#11294B] text-slate-200'
              }`}
            >
              <BookMarked className="h-4 w-4" />
              <span>שליפים</span>
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};
