export type CardType = 'mcq' | 'fill_blank' | 'flashcard';
export type PracticeModeFilter = 'all' | 'flashcard' | 'interactive';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type DifficultyFilter = 'all' | DifficultyLevel;

export const STARTER_PACK_VERSION = 'cdsa-cheatsheet-v7';

export const DEFAULT_TOPICS = [
  'SOC Interview Prep',
  'Windows Event IDs & Sysmon',
  'Splunk SPL & KQL',
  'DFIR & Velociraptor',
  'Active Directory Attacks',
  'Network & Responder',
  'Linux Forensics',
  'SOC Workflow & Reporting',
] as const;

export interface GuidedPath {
  id: string;
  title: string;
  subtitle: string;
  roadmap: string;
  estimatedMinutes: number;
  cards: Card[];
}

export interface Card {
  id: string;
  topic: string;
  subtopic?: string;
  difficulty?: DifficultyLevel;
  type: CardType;
  question: string;
  code_snippet?: string;
  options?: string[];
  option_notes?: Record<string, string>;
  chips?: string[];
  answer: string;
  explanation: string;
  pack_id?: string;
  pack_title?: string;
}

export interface CardPack {
  pack_id: string;
  pack_title: string;
  cards: Card[];
}

export interface CardProgress {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  dueDate: number;
  lapses: number;
  reps: number;
  lastReviewedAt: number | null;
  totalCorrect: number;
  totalAttempts: number;
}

export interface UserStats {
  dailyGoal: number;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  todayDate: string;
  todayCount: number;
  todayCorrect: number;
}

export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  cards: Card[];
  progress: CardProgress[];
  stats: UserStats;
}
