import React from 'react';
import {
  Trophy,
  Flame,
  AlertTriangle,
  CheckCircle2,
  Home,
  RotateCcw,
  Target,
} from 'lucide-react';
import type { UserStats } from '../types';

export interface SessionSummaryData {
  totalUnique: number;
  firstTryCorrect: number;
  weakestTopic: string | null;
  weakestMistakes: number;
  streakBefore: number;
  statsAfter: UserStats;
}

interface SessionSummaryProps {
  summary: SessionSummaryData;
  onBackHome: () => void;
  onDrillWeakest: (topic: string) => void;
  onStartAnother: () => void;
}

export const SessionSummary: React.FC<SessionSummaryProps> = ({
  summary,
  onBackHome,
  onDrillWeakest,
  onStartAnother,
}) => {
  const accuracyPct =
    summary.totalUnique > 0
      ? Math.round((summary.firstTryCorrect / summary.totalUnique) * 100)
      : 0;
  const streakUpdated =
    summary.statsAfter.currentStreak > summary.streakBefore;
  const goalDone =
    summary.statsAfter.todayCount >= summary.statsAfter.dailyGoal;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-between px-4 pt-safe pb-safe">
      <div className="pt-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]">
          <Trophy className="h-8 w-8" />
        </div>

        <h1 className="mt-4 text-center text-2xl font-extrabold text-white">
          Session Complete
        </h1>
        <p className="mt-1 text-center text-sm text-slate-400">
          {accuracyPct >= 80
            ? 'Sharp triage! Your SOC reflexes are locked in.'
            : 'Solid reps! Missed cards are scheduled sooner in SRS.'}
        </p>

        {/* Key Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-700/60 bg-[#11294B] p-4 text-center">
            <div className="text-xs font-medium text-slate-400">Accuracy</div>
            <div
              className={`mt-1 text-3xl font-extrabold ${
                accuracyPct >= 75 ? 'text-[#10B981]' : 'text-[#19C3D6]'
              }`}
            >
              {accuracyPct}%
            </div>
            <div className="mt-0.5 text-xs text-slate-400">
              {summary.firstTryCorrect} / {summary.totalUnique} first-try
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700/60 bg-[#11294B] p-4 text-center">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-400">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              <span>Daily Streak</span>
            </div>
            <div className="mt-1 text-3xl font-extrabold text-white">
              {summary.statsAfter.currentStreak}
            </div>
            <div className="mt-0.5 text-xs text-slate-400">
              {streakUpdated
                ? 'Streak updated!'
                : goalDone
                  ? 'Daily goal met'
                  : `${summary.statsAfter.todayCount}/${summary.statsAfter.dailyGoal} today`}
            </div>
          </div>
        </div>

        {/* Weakest Topic Card */}
        <div className="mt-3 rounded-2xl border border-slate-700/60 bg-[#11294B] p-4">
          <div className="flex items-start gap-3">
            {summary.weakestTopic ? (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
            )}
            <div className="flex-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Weakest Topic Today
              </div>
              {summary.weakestTopic ? (
                <>
                  <div className="mt-1 text-base font-bold text-white">
                    {summary.weakestTopic}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    {summary.weakestMistakes}{' '}
                    {summary.weakestMistakes === 1 ? 'miss/hard' : 'misses/hard'}{' '}
                    during this session
                  </div>
                </>
              ) : (
                <div className="mt-1 text-base font-bold text-[#10B981]">
                  Clean sweep — no weak spots today!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 space-y-3 pb-2">
        {summary.weakestTopic && (
          <button
            type="button"
            onClick={() => onDrillWeakest(summary.weakestTopic!)}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-amber-400/50 bg-amber-500/15 px-4 py-3 text-sm font-bold text-amber-200 transition active:scale-[0.98]"
          >
            <Target className="h-4 w-4" />
            <span>Drill {summary.weakestTopic}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onStartAnother}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#19C3D6] px-4 py-3 text-sm font-bold text-[#0B1F3A] transition active:scale-[0.98]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Start Another Session</span>
        </button>

        <button
          type="button"
          onClick={onBackHome}
          className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-slate-700/80 bg-[#11294B] px-4 py-3 text-sm font-semibold text-slate-200 transition active:scale-[0.98]"
        >
          <Home className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
      </div>
    </div>
  );
};
