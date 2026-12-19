import { useCallback, useEffect, useMemo, useState } from 'react';
import { STARTER_PACK } from './data/starterPack';
import { GUIDED_PATHS } from './data/guidedPaths';
import {
  CHEAT_SHEET_CATEGORIES,
  CHEAT_SHEET_ENTRIES,
} from './data/cheatSheet';
import {
  buildMistakesSession,
  buildProgressiveSession,
  createInitialStats,
  scheduleCard,
  toggleTravelMode,
  updateStatsForAnswer,
} from './engine/srs';
import {
  exportFullBackup,
  importFullBackup,
  initStorage,
  mergePack,
  saveProgress,
  saveStats,
} from './storage/db';
import {
  STARTER_PACK_VERSION,
  type BackupPayload,
  type Card,
  type CardPack,
  type CardProgress,
  type DifficultyFilter,
  type GuidedPath,
  type PracticeModeFilter,
  type Rating,
  type UserStats,
} from './types';
import { getLocalDateString } from './utils/bidi';
import { getSubtopicsForTopic } from './utils/subtopics';
import { Dashboard } from './components/Dashboard';
import {
  PracticeSession,
  type SessionOutcome,
} from './components/PracticeSession';
import {
  SessionSummary,
  type SessionSummaryData,
} from './components/SessionSummary';
import { ImportModal } from './components/ImportModal';
import { BackupModal } from './components/BackupModal';

type ViewMode = 'dashboard' | 'session' | 'summary';

export function App() {
  const [loading, setLoading] = useState(true);
  const [cards, setCards] = useState<Card[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, CardProgress>>(
    {}
  );
  const [stats, setStats] = useState<UserStats>(() => createInitialStats());
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [modeFilter, setModeFilter] = useState<PracticeModeFilter>('all');
  const [difficultyFilter, setDifficultyFilter] =
    useState<DifficultyFilter>('all');

  const [view, setView] = useState<ViewMode>('dashboard');
  const [sessionCards, setSessionCards] = useState<Card[]>([]);
  const [sessionTopic, setSessionTopic] = useState<string | null>(null);
  const [sessionSubtopic, setSessionSubtopic] = useState<string | null>(null);
  const [sessionTitleOverride, setSessionTitleOverride] = useState<
    string | undefined
  >(undefined);
  const [sessionNonce, setSessionNonce] = useState(0);
  const [activeGuidedPath, setActiveGuidedPath] = useState<GuidedPath | null>(
    null
  );
  const [streakBeforeSession, setStreakBeforeSession] = useState(0);
  const [summaryData, setSummaryData] = useState<SessionSummaryData | null>(
    null
  );

  const [showImport, setShowImport] = useState(false);
  const [showBackup, setShowBackup] = useState(false);
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    let active = true;
    initStorage(STARTER_PACK, STARTER_PACK_VERSION).then((data) => {
      if (!active) return;
      setCards(data.cards);
      setProgressMap(data.progressMap);
      setStats(data.stats);
      setLoading(false);
    });

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      active = false;
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const existingCardIds = useMemo(
    () => new Set(cards.map((c) => c.id)),
    [cards]
  );

  const startSessionWithTopic = useCallback(
    (
      topic: string | null,
      overrideMode?: PracticeModeFilter,
      subtopic: string | null = null,
      overrideDifficulty?: DifficultyFilter,
      combinedHardMode?: boolean
    ) => {
      const activeMode = overrideMode ?? modeFilter;
      const activeDifficulty = overrideDifficulty ?? difficultyFilter;
      const result = buildProgressiveSession(cards, progressMap, {
        topic,
        difficulty: activeDifficulty,
        mode: activeMode,
        subtopic,
        limit: 10,
        now: Date.now(),
        combinedHardMode,
      });
      if (result.cards.length === 0) return;
      setStreakBeforeSession(stats.currentStreak);
      setActiveGuidedPath(null);
      setSessionTopic(result.resolvedTopic);
      setSessionSubtopic(subtopic);
      setSessionTitleOverride(
        result.isCombinedMode
          ? 'תרחישים משולבים (קשה)'
          : undefined
      );
      setSessionCards(result.cards);
      setSessionNonce((n) => n + 1);
      setView('session');
    },
    [cards, progressMap, stats.currentStreak, modeFilter, difficultyFilter]
  );

  const startMistakesSession = useCallback(() => {
    const queue = buildMistakesSession(cards, progressMap, 20);
    if (queue.length === 0) return;
    setStreakBeforeSession(stats.currentStreak);
    setActiveGuidedPath(null);
    setSessionTopic(null);
    setSessionSubtopic(null);
    setSessionTitleOverride('חזרה על טעויות');
    setSessionCards(queue);
    setSessionNonce((n) => n + 1);
    setView('session');
  }, [cards, progressMap, stats.currentStreak]);

  const handleToggleTravelMode = useCallback(() => {
    setStats((prev) => {
      const next = toggleTravelMode(prev, getLocalDateString());
      saveStats(next).catch(() => undefined);
      return next;
    });
  }, []);

  const handleQuickExportBackup = useCallback(async () => {
    const payload = await exportFullBackup();
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cdsa-daily-backup-${getLocalDateString()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  const activeSessionSubtopics = useMemo(() => {
    if (!sessionTopic) return [];
    return getSubtopicsForTopic(
      cards,
      sessionTopic,
      modeFilter,
      difficultyFilter
    );
  }, [cards, sessionTopic, modeFilter, difficultyFilter]);

  const activeTopicCardCount = useMemo(
    () =>
      activeSessionSubtopics.reduce((sum, item) => sum + item.count, 0),
    [activeSessionSubtopics]
  );

  const handleSwitchSubtopic = useCallback(
    (subtopic: string | null) => {
      if (!sessionTopic) return;
      const result = buildProgressiveSession(cards, progressMap, {
        topic: sessionTopic,
        difficulty: difficultyFilter,
        mode: modeFilter,
        subtopic,
        limit: 10,
        now: Date.now(),
      });
      if (result.cards.length === 0) return;
      setSessionSubtopic(subtopic);
      setSessionCards(result.cards);
      setSessionNonce((n) => n + 1);
    },
    [cards, progressMap, sessionTopic, modeFilter, difficultyFilter]
  );

  const startGuidedPath = useCallback(
    (path: GuidedPath) => {
      if (path.cards.length === 0) return;
      setStreakBeforeSession(stats.currentStreak);
      setActiveGuidedPath(path);
      setSessionTopic(null);
      setSessionSubtopic(null);
      setSessionTitleOverride(undefined);
      setSessionCards(path.cards);
      setSessionNonce((n) => n + 1);
      setView('session');
    },
    [stats.currentStreak]
  );

  const handleCardReviewed = useCallback(
    (cardId: string, rating: Rating, countsTowardDaily: boolean) => {
      setProgressMap((prevMap) => {
        const updated = scheduleCard(prevMap[cardId], cardId, rating);
        saveProgress(updated).catch(() => undefined);
        return { ...prevMap, [cardId]: updated };
      });

      if (countsTowardDaily) {
        const isCorrect = rating === 'good' || rating === 'easy';
        setStats((prevStats) => {
          const nextStats = updateStatsForAnswer(
            prevStats,
            isCorrect,
            getLocalDateString()
          );
          saveStats(nextStats).catch(() => undefined);
          return nextStats;
        });
      }
    },
    []
  );

  const handleSessionComplete = useCallback(
    (outcome: SessionOutcome) => {
      setSummaryData({
        totalUnique: outcome.totalUnique,
        firstTryCorrect: outcome.firstTryCorrect,
        weakestTopic: outcome.weakestTopic,
        weakestMistakes: outcome.weakestMistakes,
        streakBefore: streakBeforeSession,
        statsAfter: stats,
      });
      setView('summary');
    },
    [stats, streakBeforeSession]
  );

  const handleSavePack = useCallback(async (pack: CardPack) => {
    const res = await mergePack(pack);
    setCards(res.cards);
    return { added: res.added, updated: res.updated };
  }, []);

  const handleRestoreBackup = useCallback(async (backup: BackupPayload) => {
    const restored = await importFullBackup(backup);
    setCards(restored.cards);
    setProgressMap(restored.progressMap);
    setStats(restored.stats);
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#0B1F3A] text-sm font-semibold text-[#19C3D6]">
        Loading CDSA Daily...
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[#0B1F3A] text-slate-100">
      {view === 'dashboard' && (
        <Dashboard
          cards={cards}
          progressMap={progressMap}
          stats={stats}
          selectedTopic={selectedTopic}
          onSelectTopic={setSelectedTopic}
          modeFilter={modeFilter}
          onSelectMode={setModeFilter}
          difficultyFilter={difficultyFilter}
          onSelectDifficulty={setDifficultyFilter}
          guidedPaths={GUIDED_PATHS}
          cheatSheetCategories={CHEAT_SHEET_CATEGORIES}
          cheatSheetEntries={CHEAT_SHEET_ENTRIES}
          onStartGuidedPath={startGuidedPath}
          onStartSession={(override) =>
            startSessionWithTopic(
              override?.topic !== undefined ? override.topic : selectedTopic,
              undefined,
              null,
              override?.difficulty,
              override?.combinedHardMode
            )
          }
          onStartMistakes={startMistakesSession}
          onToggleTravelMode={handleToggleTravelMode}
          onQuickExportBackup={handleQuickExportBackup}
          onOpenImport={() => setShowImport(true)}
          onOpenBackup={() => setShowBackup(true)}
          isOffline={isOffline}
        />
      )}

      {view === 'session' && (
        <PracticeSession
          key={`${sessionTopic ?? 'all'}-${sessionSubtopic ?? 'all'}-${difficultyFilter}-${activeGuidedPath?.id ?? 'daily'}-${sessionNonce}`}
          initialCards={sessionCards}
          topicFilter={sessionTopic}
          subtopicFilter={sessionSubtopic}
          subtopics={activeSessionSubtopics}
          totalTopicCount={activeTopicCardCount}
          onSelectSubtopic={handleSwitchSubtopic}
          sessionTitle={activeGuidedPath?.title ?? sessionTitleOverride}
          isGuidedPath={activeGuidedPath !== null}
          guidedPaths={GUIDED_PATHS}
          progressMap={progressMap}
          onJumpToGuidedPath={startGuidedPath}
          onCardReviewed={handleCardReviewed}
          onComplete={handleSessionComplete}
          onExit={() => setView('dashboard')}
        />
      )}

      {view === 'summary' && summaryData && (
        <SessionSummary
          summary={{ ...summaryData, statsAfter: stats }}
          onBackHome={() => setView('dashboard')}
          onDrillWeakest={(topic) => {
            setSelectedTopic(topic);
            startSessionWithTopic(topic);
          }}
          onStartAnother={() => {
            if (activeGuidedPath) {
              startGuidedPath(activeGuidedPath);
            } else {
              startSessionWithTopic(sessionTopic, undefined, sessionSubtopic);
            }
          }}
        />
      )}

      {showImport && (
        <ImportModal
          existingCardIds={existingCardIds}
          onSavePack={handleSavePack}
          onClose={() => setShowImport(false)}
        />
      )}

      {showBackup && (
        <BackupModal
          onExportBackup={exportFullBackup}
          onRestoreBackup={handleRestoreBackup}
          onClose={() => setShowBackup(false)}
        />
      )}
    </div>
  );
}

export default App;
