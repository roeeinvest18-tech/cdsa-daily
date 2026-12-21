import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCw,
  Terminal,
  HelpCircle,
  BookOpen,
  Compass,
  Menu,
} from 'lucide-react';
import type { Card, CardProgress, GuidedPath, Rating } from '../types';
import { getTextDir } from '../utils/bidi';
import { getCardSubtopic } from '../utils/subtopics';
import { DIFFICULTY_META, getCardDifficulty } from '../utils/difficulty';
import { findGuidedPathForCard } from '../utils/pathMatcher';
import { isCardInMistakesQueue } from '../engine/srs';
import { CodeBlock } from './CodeBlock';
import { CardDetailsPanel } from './CardDetailsPanel';
import { BidiText } from './BidiText';

interface QueueItem {
  card: Card;
  isRetry: boolean;
}

interface StepState {
  selectedOption: string | null;
  fillInput: string;
  checkedState: 'idle' | 'correct' | 'wrong';
  flashcardFlipped: boolean;
  flashcardHasFlipped: boolean;
  rated: boolean;
}

const DEFAULT_STEP_STATE: StepState = {
  selectedOption: null,
  fillInput: '',
  checkedState: 'idle',
  flashcardFlipped: false,
  flashcardHasFlipped: false,
  rated: false,
};

export interface SessionOutcome {
  totalUnique: number;
  firstTryCorrect: number;
  weakestTopic: string | null;
  weakestMistakes: number;
}

interface PracticeSessionProps {
  initialCards: Card[];
  topicFilter: string | null;
  subtopicFilter?: string | null;
  subtopics?: Array<{ name: string; count: number }>;
  totalTopicCount?: number;
  onSelectSubtopic?: (subtopic: string | null) => void;
  sessionTitle?: string;
  isGuidedPath?: boolean;
  guidedPaths?: GuidedPath[];
  progressMap?: Record<string, CardProgress>;
  onJumpToGuidedPath?: (path: GuidedPath) => void;
  onCardReviewed: (
    cardId: string,
    rating: Rating,
    countsTowardDaily: boolean
  ) => void;
  onComplete: (outcome: SessionOutcome) => void;
  onExit: () => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const PracticeSession: React.FC<PracticeSessionProps> = ({
  initialCards,
  topicFilter,
  subtopicFilter = null,
  subtopics = [],
  totalTopicCount = 0,
  onSelectSubtopic,
  sessionTitle,
  isGuidedPath = false,
  guidedPaths = [],
  progressMap = {},
  onJumpToGuidedPath,
  onCardReviewed,
  onComplete,
  onExit,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [swipeDx, setSwipeDx] = useState(0);
  const swipeStartRef = React.useRef<{ x: number; y: number } | null>(null);
  const [queue, setQueue] = useState<QueueItem[]>(() =>
    initialCards.map((card) => ({ card, isRetry: false }))
  );
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    setDetailsOpen(false);
    setSwipeDx(0);
    swipeStartRef.current = null;
  }, [cursor]);
  const [stepStates, setStepStates] = useState<Record<number, StepState>>({});
  const [shuffledOptionsByStep, setShuffledOptionsByStep] = useState<
    Record<number, string[]>
  >({});
  const [shuffledChipsByStep, setShuffledChipsByStep] = useState<
    Record<number, string[]>
  >({});

  // Session analytics
  const [seenUniqueIds, setSeenUniqueIds] = useState<Set<string>>(
    () => new Set()
  );
  const [missedIds, setMissedIds] = useState<Set<string>>(() => new Set());
  const [topicMistakes, setTopicMistakes] = useState<Record<string, number>>(
    {}
  );

  const currentItem = queue[cursor];
  const card = currentItem?.card;
  const stepState = stepStates[cursor] ?? DEFAULT_STEP_STATE;

  const updateCurrentStepState = (
    updater: Partial<StepState> | ((prev: StepState) => StepState)
  ) => {
    setStepStates((prev) => {
      const current = prev[cursor] ?? DEFAULT_STEP_STATE;
      const next =
        typeof updater === 'function' ? updater(current) : { ...current, ...updater };
      return { ...prev, [cursor]: next };
    });
  };

  // Cache shuffled options/chips per step index so Back/Next preserves order
  const shuffledOptions = useMemo(() => {
    if (!card || card.type !== 'mcq' || !card.options) return [];
    if (shuffledOptionsByStep[cursor]) return shuffledOptionsByStep[cursor];
    const shuffled = shuffleArray(card.options);
    setShuffledOptionsByStep((prev) => ({ ...prev, [cursor]: shuffled }));
    return shuffled;
  }, [card, cursor, shuffledOptionsByStep]);

  const shuffledChips = useMemo(() => {
    if (!card || card.type !== 'fill_blank' || !card.chips) return [];
    if (shuffledChipsByStep[cursor]) return shuffledChipsByStep[cursor];
    const shuffled = shuffleArray(card.chips);
    setShuffledChipsByStep((prev) => ({ ...prev, [cursor]: shuffled }));
    return shuffled;
  }, [card, cursor, shuffledChipsByStep]);

  if (!card) {
    return null;
  }

  const totalUnique = initialCards.length;
  const completedUniqueCount = seenUniqueIds.size;
  const progressPct = isGuidedPath
    ? Math.round(((cursor + 1) / queue.length) * 100)
    : Math.round((completedUniqueCount / totalUnique) * 100);

  const finishSession = (
    nextMissed: Set<string>,
    nextTopicMistakes: Record<string, number>
  ) => {
    let weakestTopic: string | null = null;
    let weakestMistakes = 0;
    for (const [topic, count] of Object.entries(nextTopicMistakes)) {
      if (count > weakestMistakes) {
        weakestMistakes = count;
        weakestTopic = topic;
      }
    }
    onComplete({
      totalUnique,
      firstTryCorrect: Math.max(0, totalUnique - nextMissed.size),
      weakestTopic,
      weakestMistakes,
    });
  };

  const advanceQueue = (
    shouldRequeue: boolean,
    nextMissed: Set<string>,
    nextTopicMistakes: Record<string, number>
  ) => {
    const canRequeue = shouldRequeue && !isGuidedPath && !stepState.rated;
    const nextQueue = canRequeue
      ? [...queue, { card, isRetry: true }]
      : queue;

    if (canRequeue) {
      setQueue(nextQueue);
    }

    const nextCursor = cursor + 1;
    if (nextCursor >= nextQueue.length) {
      finishSession(nextMissed, nextTopicMistakes);
      return;
    }

    setCursor(nextCursor);
  };

  const recordOutcome = (rating: Rating, isCorrect: boolean) => {
    if (stepState.rated) {
      return { nextMissed: missedIds, nextTopicMistakes: topicMistakes };
    }

    const isFirstAttempt = !seenUniqueIds.has(card.id);
    onCardReviewed(card.id, rating, isFirstAttempt);

    const nextSeen = new Set(seenUniqueIds);
    nextSeen.add(card.id);
    setSeenUniqueIds(nextSeen);

    const nextMissed = new Set(missedIds);
    const nextTopicMistakes = { ...topicMistakes };

    if (!isCorrect) {
      if (isFirstAttempt) {
        nextMissed.add(card.id);
      }
      nextTopicMistakes[card.topic] = (nextTopicMistakes[card.topic] ?? 0) + 1;
      setMissedIds(nextMissed);
      setTopicMistakes(nextTopicMistakes);
    }

    return { nextMissed, nextTopicMistakes };
  };

  // === Handlers ===
  const handleSelectMcq = (option: string) => {
    if (stepState.checkedState !== 'idle') return;
    const isCorrect =
      option.trim().toLowerCase() === card.answer.trim().toLowerCase();
    recordOutcome(isCorrect ? 'good' : 'again', isCorrect);
    updateCurrentStepState({
      selectedOption: option,
      checkedState: isCorrect ? 'correct' : 'wrong',
      rated: true,
    });
  };

  const handleCheckFillBlank = () => {
    if (stepState.checkedState !== 'idle' || !stepState.fillInput.trim()) return;
    const isCorrect =
      stepState.fillInput.trim().toLowerCase() ===
      card.answer.trim().toLowerCase();
    recordOutcome(isCorrect ? 'good' : 'again', isCorrect);
    updateCurrentStepState({
      checkedState: isCorrect ? 'correct' : 'wrong',
      rated: true,
    });
  };

  const handleRateFlashcard = (rating: Rating) => {
    const isCorrect = rating === 'good' || rating === 'easy';
    const { nextMissed, nextTopicMistakes } = recordOutcome(
      rating,
      isCorrect
    );
    const shouldRequeue = rating === 'again' || rating === 'hard';
    updateCurrentStepState({ rated: true });
    advanceQueue(shouldRequeue, nextMissed, nextTopicMistakes);
  };

  const handlePrevious = () => {
    if (cursor > 0) {
      setCursor(cursor - 1);
    }
  };

  const handleNext = () => {
    // For flashcards that were flipped (or skipped in guided path) without rating yet, record as 'good'
    if (card.type === 'flashcard' && !stepState.rated) {
      const { nextMissed, nextTopicMistakes } = recordOutcome('good', true);
      updateCurrentStepState({ rated: true });
      advanceQueue(false, nextMissed, nextTopicMistakes);
      return;
    }
    const shouldRequeue =
      card.type !== 'flashcard' &&
      stepState.checkedState === 'wrong' &&
      !isGuidedPath &&
      !queue.slice(cursor + 1).some((q) => q.card.id === card.id);
    advanceQueue(shouldRequeue, missedIds, topicMistakes);
  };

  const modeMeta =
    card.type === 'mcq'
      ? { label: 'Quick Triage', Icon: HelpCircle }
      : card.type === 'fill_blank'
        ? { label: 'Command & Flag Builder', Icon: Terminal }
        : { label: 'כרטיסיית היפוך', Icon: BookOpen };

  const ModeIcon = modeMeta.Icon;

  const isLastStep = cursor + 1 >= queue.length;
  const hasSideMenu =
    !isGuidedPath &&
    topicFilter !== null &&
    subtopics.length > 0 &&
    Boolean(onSelectSubtopic);
  const currentSubtopic = getCardSubtopic(card);
  const difficultyMeta = DIFFICULTY_META[getCardDifficulty(card)];
  const recommendedPath = useMemo(
    () =>
      !isGuidedPath && guidedPaths.length > 0
        ? findGuidedPathForCard(card, guidedPaths)
        : null,
    [card, guidedPaths, isGuidedPath]
  );
  const chosenAnswer =
    card.type === 'mcq'
      ? stepState.selectedOption
      : card.type === 'fill_blank'
        ? stepState.fillInput
        : null;
  const wrongChoiceNote =
    chosenAnswer && card.option_notes?.[chosenAnswer]
      ? card.option_notes[chosenAnswer]
      : null;
  const canAdvance =
    isGuidedPath ||
    (card.type === 'flashcard'
      ? stepState.flashcardHasFlipped || stepState.rated
      : stepState.checkedState !== 'idle');

  const activeProgress = progressMap[card.id];
  const inMistakesQueue = isCardInMistakesQueue(activeProgress);
  const mistakeStreak = activeProgress?.mistakeStreak ?? 0;

  const canSwipe =
    card.type === 'flashcard'
      ? stepState.flashcardHasFlipped
      : stepState.checkedState !== 'idle';

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (!canSwipe || e.touches.length !== 1) return;
    swipeStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (!canSwipe || !swipeStartRef.current || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - swipeStartRef.current.x;
    const dy = e.touches[0].clientY - swipeStartRef.current.y;
    if (Math.abs(dx) < Math.abs(dy) * 1.4) {
      return;
    }
    setSwipeDx(Math.max(-130, Math.min(130, dx)));
  };

  const handleTouchEnd = () => {
    if (!canSwipe || !swipeStartRef.current) return;
    const dx = swipeDx;
    swipeStartRef.current = null;
    setSwipeDx(0);

    if (dx > 72) {
      if (card.type === 'flashcard') {
        handleRateFlashcard('good');
      } else {
        handleNext();
      }
    } else if (dx < -72) {
      if (card.type === 'flashcard') {
        handleRateFlashcard('again');
      } else {
        const { nextMissed, nextTopicMistakes } = recordOutcome('again', false);
        advanceQueue(true, nextMissed, nextTopicMistakes);
      }
    }
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col overflow-x-clip px-4 pt-safe pb-safe lg:max-w-2xl">
      {/* Top Progress Header */}
      <header className="flex items-center gap-2.5 py-3">
        <button
          type="button"
          onClick={onExit}
          aria-label="Exit session"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-[#11294B] text-slate-300 transition active:scale-95"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex-1">
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#11294B]">
            <div
              className="h-full rounded-full bg-[#19C3D6] transition-all duration-300"
              style={{ width: `${Math.max(6, progressPct)}%` }}
            />
          </div>
        </div>

        <span className="shrink-0 font-mono text-xs font-semibold text-slate-300">
          {cursor + 1}/{queue.length}
        </span>

        {hasSideMenu && (
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="פתח תפריט תתי נושאים"
            className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-[#19C3D6]/40 bg-[#11294B] px-3 text-xs font-bold text-[#19C3D6] transition active:scale-95"
          >
            <Menu className="h-4 w-4" />
            <span>תתי נושאים</span>
          </button>
        )}
      </header>

      {/* Topic & Mode Badges */}
      <div className="mt-1 flex flex-wrap items-center gap-2">
        {isGuidedPath && sessionTitle && (
          <span
            dir="rtl"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200"
          >
            <Compass className="h-3.5 w-3.5 shrink-0" />
            <span>
              שלב {cursor + 1} מתוך {queue.length} · {sessionTitle}
            </span>
          </span>
        )}
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#19C3D6]/30 bg-[#19C3D6]/10 px-2.5 py-1 text-[11px] font-semibold text-[#19C3D6]">
          <ModeIcon className="h-3.5 w-3.5" />
          {modeMeta.label}
        </span>
        <span
          dir="rtl"
          className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-bold ${difficultyMeta.badgeClass}`}
        >
          רמה: {difficultyMeta.label}
        </span>
        {!isGuidedPath && (
          <span className="rounded-lg border border-slate-700/70 bg-[#11294B] px-2.5 py-1 text-[11px] font-medium text-slate-300">
            {topicFilter ?? card.topic}
          </span>
        )}
        {hasSideMenu && (
          <button
            type="button"
            dir="rtl"
            onClick={() => setDrawerOpen(true)}
            className="min-h-[44px] rounded-lg border border-[#19C3D6]/40 bg-[#19C3D6]/10 px-3 py-2 text-xs font-semibold text-cyan-200 transition active:scale-95"
          >
            {subtopicFilter ? subtopicFilter : currentSubtopic}
          </button>
        )}
        {inMistakesQueue && (
          <span
            dir="rtl"
            className="inline-flex items-center gap-1 rounded-lg border border-[#EF4444]/50 bg-[#EF4444]/15 px-2.5 py-1 text-[11px] font-bold text-red-200"
          >
            תור טעויות · {mistakeStreak}/2 לניקוי
          </span>
        )}
        {currentItem.isRetry && (
          <span className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
            <RotateCw className="h-3 w-3" />
            Review Again
          </span>
        )}
      </div>

      {/* Main Card Surface (with One-Handed Swipe Support) */}
      <main
        className="relative mt-3 flex flex-1 flex-col"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        {canSwipe && Math.abs(swipeDx) > 20 && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-2 z-20 mx-auto w-fit rounded-full border px-4 py-1.5 text-xs font-extrabold shadow-lg ${
              swipeDx > 0
                ? 'border-[#10B981] bg-[#10B981]/25 text-emerald-100'
                : 'border-[#EF4444] bg-[#EF4444]/25 text-red-100'
            }`}
          >
            {swipeDx > 0 ? 'ידעתי ✓' : 'לחזרה ↺'}
          </div>
        )}
        <div
          className="flex min-w-0 flex-1 flex-col"
          style={
            swipeDx !== 0
              ? {
                  transform: `translateX(${swipeDx * 0.35}px) rotate(${swipeDx * 0.025}deg)`,
                  transition: 'none',
                }
              : {
                  transform: 'translateX(0px) rotate(0deg)',
                  transition: 'transform 0.2s ease-out',
                }
          }
        >
        {card.type !== 'flashcard' && (
          <div className="rounded-2xl border border-slate-700/60 bg-[#11294B] p-4 shadow-lg">
            <p
              dir={getTextDir(card.question)}
              className="text-base font-semibold leading-relaxed text-white"
            >
              <BidiText text={card.question} />
            </p>

            {card.code_snippet && (
              <div className="mt-3.5">
                <CodeBlock
                  snippet={card.code_snippet}
                  fillValue={
                    card.type === 'fill_blank' ? stepState.fillInput : undefined
                  }
                  status={
                    card.type === 'fill_blank' ? stepState.checkedState : 'idle'
                  }
                />
              </div>
            )}
          </div>
        )}

        {/* Mode 1: Quick Triage (MCQ) */}
        {card.type === 'mcq' && (
          <div className="mt-4 space-y-2.5">
            {shuffledOptions.map((option, idx) => {
              const isSelected = stepState.selectedOption === option;
              const isCorrectOption =
                option.trim().toLowerCase() === card.answer.trim().toLowerCase();

              let cardClasses =
                'border-slate-700/70 bg-[#11294B] text-slate-100';
              if (stepState.checkedState !== 'idle') {
                if (isCorrectOption) {
                  cardClasses =
                    'border-[#10B981] bg-[#10B981]/15 text-emerald-100';
                } else if (isSelected && !isCorrectOption) {
                  cardClasses =
                    'border-[#EF4444] bg-[#EF4444]/15 text-red-100';
                } else {
                  cardClasses =
                    'border-slate-800 bg-[#11294B]/50 text-slate-400';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={stepState.checkedState !== 'idle'}
                  onClick={() => handleSelectMcq(option)}
                  dir={getTextDir(option)}
                  className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-start text-sm font-medium transition active:scale-[0.99] ${cardClasses}`}
                >
                  <span className="flex-1 leading-snug">
                    <BidiText text={option} />
                  </span>
                  {stepState.checkedState !== 'idle' && isCorrectOption && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10B981]" />
                  )}
                  {stepState.checkedState !== 'idle' &&
                    isSelected &&
                    !isCorrectOption && (
                      <XCircle className="h-5 w-5 shrink-0 text-[#EF4444]" />
                    )}
                </button>
              );
            })}
          </div>
        )}

        {/* Mode 2: Command & Flag Builder (fill_blank) */}
        {card.type === 'fill_blank' && (
          <div className="mt-4 space-y-3">
            {shuffledChips.length > 0 && (
              <div>
                <div className="mb-1.5 text-xs font-medium text-slate-400">
                  Tap a token or type below:
                </div>
                <div dir="ltr" className="flex flex-wrap gap-2">
                  {shuffledChips.map((chip) => {
                    const active =
                      stepState.fillInput.trim().toLowerCase() ===
                      chip.trim().toLowerCase();
                    return (
                      <button
                        key={chip}
                        type="button"
                        disabled={stepState.checkedState !== 'idle'}
                        onClick={() =>
                          updateCurrentStepState({ fillInput: chip })
                        }
                        className={`min-h-[48px] rounded-xl border px-3.5 py-2 font-mono text-sm font-semibold transition active:scale-95 ${
                          active
                            ? 'border-[#19C3D6] bg-[#19C3D6]/20 text-[#19C3D6]'
                            : 'border-slate-700/80 bg-[#11294B] text-slate-200'
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <input
                type="text"
                dir="ltr"
                value={stepState.fillInput}
                disabled={stepState.checkedState !== 'idle'}
                onChange={(e) =>
                  updateCurrentStepState({ fillInput: e.target.value })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCheckFillBlank();
                }}
                placeholder="Type flag, Event ID, or token..."
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                className="min-h-[48px] flex-1 rounded-xl border border-slate-700/80 bg-[#071528] px-3.5 font-mono text-sm text-white placeholder-slate-500 focus:border-[#19C3D6] focus:outline-none"
              />
              {stepState.checkedState === 'idle' && (
                <button
                  type="button"
                  disabled={!stepState.fillInput.trim()}
                  onClick={handleCheckFillBlank}
                  className="min-h-[48px] shrink-0 rounded-xl bg-[#19C3D6] px-5 text-sm font-bold text-[#0B1F3A] transition active:scale-95 disabled:opacity-40"
                >
                  בדוק
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mode 3: 3D Tap-to-Flip Flashcard */}
        {card.type === 'flashcard' && (
          <div className="flex flex-1 flex-col justify-between gap-4">
            <div className="flip-scene w-full">
              <button
                type="button"
                onClick={() =>
                  updateCurrentStepState((prev) => ({
                    ...prev,
                    flashcardFlipped: !prev.flashcardFlipped,
                    flashcardHasFlipped: true,
                  }))
                }
                aria-label={
                  stepState.flashcardFlipped
                    ? 'Flip card back to term'
                    : 'Flip card to reveal answer'
                }
                className={`flip-card min-h-[260px] rounded-3xl text-start focus:outline-none ${
                  stepState.flashcardFlipped ? 'is-flipped' : ''
                }`}
              >
                {/* Front Face */}
                <div className="flip-face flex min-h-[260px] flex-col justify-between rounded-3xl border-2 border-[#19C3D6]/40 bg-[#11294B] p-5 shadow-xl">
                  <div
                    dir="rtl"
                    className="flex items-center justify-between text-xs font-semibold text-[#19C3D6]"
                  >
                    <span>לחץ להפיכת הכרטיס</span>
                    <RotateCw className="h-4 w-4" />
                  </div>

                  <div className="my-auto min-w-0 py-4 text-center">
                    <div
                      dir={getTextDir(card.question)}
                      className={`max-w-full break-words font-extrabold tracking-tight text-white ${
                        getTextDir(card.question) === 'ltr' &&
                        card.question.length <= 42
                          ? 'font-mono text-xl sm:text-3xl'
                          : 'text-xl leading-relaxed'
                      }`}
                    >
                      <BidiText text={card.question} />
                    </div>
                    {card.code_snippet && (
                      <div className="mt-3.5 text-left">
                        <CodeBlock snippet={card.code_snippet} />
                      </div>
                    )}
                  </div>

                  <div className="text-center text-[11px] font-medium text-slate-400">
                    Tap card to flip
                  </div>
                </div>

                {/* Back Face */}
                <div
                  dir="rtl"
                  className="flip-face flip-back flex min-h-[260px] flex-col justify-between rounded-3xl border-2 border-[#10B981]/50 bg-[#11294B] p-5 text-right shadow-xl"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#10B981]">
                    <span>תשובה והסבר (לחץ לחזרה)</span>
                    <RotateCw className="h-4 w-4" />
                  </div>

                  <div className="my-auto py-3">
                    <div className="text-xl font-extrabold leading-snug text-[#19C3D6]">
                      <BidiText text={card.answer} />
                    </div>

                    <div className="mt-3.5 border-t border-slate-700/70 pt-3">
                      <div className="text-[11px] font-bold text-slate-400">
                        הסבר ומה לבדוק בחקירה:
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-200">
                        <BidiText text={card.explanation} />
                      </p>
                    </div>
                  </div>

                  <div className="text-center text-[11px] font-medium text-slate-400">
                    דרג למטה או לחץ המשך
                  </div>
                </div>
              </button>
            </div>

            {stepState.flashcardHasFlipped && card.details && (
              <CardDetailsPanel
                details={card.details}
                open={detailsOpen}
                onToggle={() => setDetailsOpen((prev) => !prev)}
              />
            )}

            {stepState.flashcardHasFlipped && (
              <div className="grid grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => handleRateFlashcard('again')}
                  className="flex min-h-[54px] flex-col items-center justify-center rounded-xl border border-[#EF4444]/60 bg-[#EF4444]/15 px-1 py-2 text-red-200 transition active:scale-95"
                >
                  <span className="text-xs font-bold">שוב</span>
                  <span className="text-[10px] text-red-300/80">1m</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRateFlashcard('hard')}
                  className="flex min-h-[54px] flex-col items-center justify-center rounded-xl border border-amber-400/50 bg-amber-500/15 px-1 py-2 text-amber-200 transition active:scale-95"
                >
                  <span className="text-xs font-bold">קשה</span>
                  <span className="text-[10px] text-amber-300/80">12h</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRateFlashcard('good')}
                  className="flex min-h-[54px] flex-col items-center justify-center rounded-xl border border-[#19C3D6]/60 bg-[#19C3D6]/15 px-1 py-2 text-cyan-100 transition active:scale-95"
                >
                  <span className="text-xs font-bold">טוב</span>
                  <span className="text-[10px] text-cyan-300/80">3d</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRateFlashcard('easy')}
                  className="flex min-h-[54px] flex-col items-center justify-center rounded-xl border border-[#10B981]/60 bg-[#10B981]/15 px-1 py-2 text-emerald-100 transition active:scale-95"
                >
                  <span className="text-xs font-bold">קל</span>
                  <span className="text-[10px] text-emerald-300/80">7d</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Instant Explanation & Mistake Contrast for MCQ & Fill-in-Blank */}
        {card.type !== 'flashcard' && stepState.checkedState !== 'idle' && (
          <div
            className={`mt-4 space-y-3 rounded-2xl border p-4 ${
              stepState.checkedState === 'correct'
                ? 'border-[#10B981]/50 bg-[#10B981]/10'
                : 'border-[#EF4444]/50 bg-[#EF4444]/10'
            }`}
          >
            <div className="flex items-center gap-2">
              {stepState.checkedState === 'correct' ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10B981]" />
              ) : (
                <XCircle className="h-5 w-5 shrink-0 text-[#EF4444]" />
              )}
              <span
                dir={getTextDir(card.answer)}
                className={`text-sm font-bold ${
                  stepState.checkedState === 'correct'
                    ? 'text-[#10B981]'
                    : 'text-[#EF4444]'
                }`}
              >
                {stepState.checkedState === 'correct'
                  ? 'תשובה נכונה!'
                  : `התשובה הנכונה: ${card.answer}`}
              </span>
            </div>

            {stepState.checkedState === 'wrong' && chosenAnswer && (
              <div
                dir="rtl"
                className="rounded-xl border border-[#EF4444]/35 bg-[#071528]/80 p-3 text-xs"
              >
                <div className="font-bold text-red-300">
                  מה שבחרת ({chosenAnswer}) וההבדל:
                </div>
                <p className="mt-1 leading-relaxed text-slate-200">
                  <BidiText
                    text={
                      wrongChoiceNote ??
                      'האפשרות שבחרת מתארת מצב אחר ואינה עונה על התנאים שבשאלה, בעוד התשובה הנכונה מתארת בדיוק את הסימן או המנגנון הנדרש.'
                    }
                  />
                </p>
              </div>
            )}

            <div dir="rtl">
              <div className="text-[11px] font-bold text-slate-400">
                {stepState.checkedState === 'wrong'
                  ? 'הסבר על התשובה הנכונה:'
                  : 'למה זה חשוב:'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                <BidiText text={card.explanation} />
              </p>
            </div>

            {card.details && (
              <CardDetailsPanel
                details={card.details}
                open={detailsOpen}
                onToggle={() => setDetailsOpen((prev) => !prev)}
              />
            )}

            {stepState.checkedState === 'wrong' &&
              recommendedPath &&
              onJumpToGuidedPath && (
                <button
                  type="button"
                  dir="rtl"
                  onClick={() => onJumpToGuidedPath(recommendedPath)}
                  className="flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border border-[#10B981]/60 bg-[#10B981]/15 px-3.5 py-2.5 text-right text-xs font-bold text-emerald-200 transition active:scale-[0.98]"
                >
                  <span className="flex items-center gap-2">
                    <Compass className="h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>
                      למד את הנושא לעומק: {recommendedPath.title}
                    </span>
                  </span>
                  <ArrowLeft className="h-4 w-4 shrink-0 text-[#10B981]" />
                </button>
              )}
          </div>
        )}

        </div>

        {/* One-Handed Swipe Hint */}
        {canSwipe && (
          <p
            dir="rtl"
            className="mt-3 text-center text-[11px] font-medium text-slate-400"
          >
            החלק ימינה = ידעתי · החלק שמאלה = לחזרה
          </p>
        )}

        {/* Persistent Previous / Next Navigation Bar (Thumb Zone) */}
        <div
          dir="rtl"
          className="mt-auto grid grid-cols-2 gap-3 pt-4 pb-2"
        >
          <button
            type="button"
            disabled={cursor === 0}
            onClick={handlePrevious}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-slate-700/80 bg-[#11294B] px-4 py-3 text-sm font-bold text-slate-200 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowRight className="h-4 w-4" />
            <span>חזור לשאלה</span>
          </button>

          <button
            type="button"
            disabled={!canAdvance}
            onClick={handleNext}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#19C3D6] px-4 py-3 text-sm font-bold text-[#0B1F3A] shadow-md shadow-[#19C3D6]/15 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span>{isLastStep ? 'סיום' : 'המשך'}</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      </main>

      {/* Slide-Over Side Drawer for Subtopics */}
      {drawerOpen && hasSideMenu && onSelectSubtopic && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-[1px]">
          <button
            type="button"
            aria-label="Close subtopics drawer"
            onClick={() => setDrawerOpen(false)}
            className="flex-1 cursor-default"
          />
          <aside
            dir="rtl"
            className="flex h-full w-72 max-w-[82vw] flex-col border-l border-slate-700/80 bg-[#0B1F3A] p-4 pt-safe pb-safe shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-700/70 pb-3">
              <div>
                <div className="text-[11px] font-semibold text-[#19C3D6]">
                  תתי נושאים בתוך
                </div>
                <h2 className="text-sm font-bold text-white">{topicFilter}</h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="סגור תפריט"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-[#11294B] text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex-1 space-y-2 overflow-y-auto">
              <button
                type="button"
                onClick={() => {
                  onSelectSubtopic(null);
                  setDrawerOpen(false);
                }}
                className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-right text-xs font-bold transition ${
                  subtopicFilter === null
                    ? 'border-[#19C3D6] bg-[#19C3D6]/15 text-[#19C3D6]'
                    : 'border-slate-700/70 bg-[#11294B] text-slate-200'
                }`}
              >
                <span>כל תתי הנושאים</span>
                <span className="rounded-lg bg-[#071528] px-2 py-0.5 font-mono text-[11px]">
                  {totalTopicCount}
                </span>
              </button>

              {subtopics.map((sub) => {
                const active = subtopicFilter === sub.name;
                return (
                  <button
                    key={sub.name}
                    type="button"
                    onClick={() => {
                      onSelectSubtopic(sub.name);
                      setDrawerOpen(false);
                    }}
                    className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-right text-xs font-semibold transition ${
                      active
                        ? 'border-[#19C3D6] bg-[#19C3D6]/15 text-[#19C3D6]'
                        : 'border-slate-700/70 bg-[#11294B] text-slate-200'
                    }`}
                  >
                    <span className="leading-snug">{sub.name}</span>
                    <span className="shrink-0 rounded-lg bg-[#071528] px-2 py-0.5 font-mono text-[11px]">
                      {sub.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
