export type CardType = 'mcq' | 'fill_blank' | 'flashcard';
export type PracticeModeFilter = 'all' | 'flashcard' | 'interactive';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type DifficultyFilter = 'all' | DifficultyLevel;

export const STARTER_PACK_VERSION = 'cdsa-cheatsheet-v14';

export const DEFAULT_TOPICS = [
  'SOC Interview Prep',
  'Active Directory Attacks',
  'Windows Event IDs & Sysmon',
  'Windows Internals',
  'Memory Forensics & Volatility 3',
  'Splunk SPL & KQL',
  'DFIR & Velociraptor',
  'Timeline & Time Sync',
  'Network & Responder',
  'Linux Forensics',
  'MITRE ATT&CK',
  'Detection Engineering',
  'SOC Workflow & Reporting',
  'Web Attacks',
  'Malware Analysis',
  'Threat Intelligence',
] as const;

export interface CardDetails {
  definition?: string;
  howItWorks?: string;
  investigate?: string;
  tools?: string;
  mitre?: string;
  mistakes?: string;
  related?: string[];
}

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
  isCombinedScenario?: boolean;
  type: CardType;
  question: string;
  code_snippet?: string;
  options?: string[];
  option_notes?: Record<string, string>;
  chips?: string[];
  answer: string;
  explanation: string;
  details?: CardDetails;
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
  inMistakesQueue?: boolean;
  mistakeStreak?: number;
}

export interface UserStats {
  dailyGoal: number;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  todayDate: string;
  todayCount: number;
  todayCorrect: number;
  shabbatProtectionEnabled?: boolean;
  travelModeEnabled?: boolean;
  protectedDates?: string[];
}

export type CheatSheetCategory =
  | 'Windows Event IDs'
  | 'Sysmon IDs'
  | 'Splunk SPL'
  | 'KQL'
  | 'PowerShell & DFIR'
  | 'Velociraptor'
  | 'Active Directory'
  | 'Network & Responder'
  | 'Linux Forensics';

export interface CheatSheetEntry {
  id: string;
  category: CheatSheetCategory;
  title: string;
  command: string;
  summary: string;
  tags: string[];
}

export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  cards: Card[];
  progress: CardProgress[];
  stats: UserStats;
}
