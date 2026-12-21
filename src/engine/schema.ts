import type {
  BackupPayload,
  Card,
  CardDetails,
  CardPack,
  CardType,
  DifficultyLevel,
} from '../types';

export interface PackValidationSuccess {
  ok: true;
  pack: CardPack;
  newCount: number;
  updatedCount: number;
  topics: string[];
}

export interface PackValidationFailure {
  ok: false;
  errors: string[];
}

export type PackValidationResult = PackValidationSuccess | PackValidationFailure;

const VALID_TYPES = new Set<CardType>(['mcq', 'fill_blank', 'flashcard']);
const VALID_DIFFICULTIES = new Set<DifficultyLevel>(['easy', 'medium', 'hard']);

function isNonEmptyString(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}

export function validatePackJson(
  rawText: string,
  existingCardIds: Set<string>
): PackValidationResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    return {
      ok: false,
      errors: [
        `Invalid JSON syntax: ${err instanceof Error ? err.message : 'Unable to parse'}`,
      ],
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      errors: ['Root value must be a JSON object with pack_id, pack_title, and cards.'],
    };
  }

  const obj = parsed as Record<string, unknown>;
  const errors: string[] = [];

  if (!isNonEmptyString(obj.pack_id)) {
    errors.push('Missing or empty "pack_id" (string).');
  }
  if (!isNonEmptyString(obj.pack_title)) {
    errors.push('Missing or empty "pack_title" (string).');
  }
  if (!Array.isArray(obj.cards) || obj.cards.length === 0) {
    errors.push('"cards" must be a non-empty array.');
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const rawCards = obj.cards as unknown[];
  const seenIds = new Set<string>();
  const validatedCards: Card[] = [];
  const topicSet = new Set<string>();

  for (let i = 0; i < rawCards.length; i++) {
    const item = rawCards[i];
    const label = `cards[${i}]`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      errors.push(`${label}: must be an object.`);
      continue;
    }

    const c = item as Record<string, unknown>;

    if (!isNonEmptyString(c.id)) {
      errors.push(`${label}: missing or empty "id".`);
    } else if (seenIds.has(c.id.trim())) {
      errors.push(`${label}: duplicate card id "${c.id.trim()}" inside pack.`);
    } else {
      seenIds.add(c.id.trim());
    }

    if (!isNonEmptyString(c.topic)) {
      errors.push(`${label}: missing or empty "topic".`);
    }
    if (!isNonEmptyString(c.type) || !VALID_TYPES.has(c.type as CardType)) {
      errors.push(`${label}: "type" must be "mcq", "fill_blank", or "flashcard".`);
    }
    if (!isNonEmptyString(c.question)) {
      errors.push(`${label}: missing or empty "question".`);
    }
    if (!isNonEmptyString(c.answer)) {
      errors.push(`${label}: missing or empty "answer".`);
    }
    if (!isNonEmptyString(c.explanation)) {
      errors.push(`${label}: missing or empty "explanation".`);
    }
    if (
      c.difficulty !== undefined &&
      (!isNonEmptyString(c.difficulty) ||
        !VALID_DIFFICULTIES.has(c.difficulty as DifficultyLevel))
    ) {
      errors.push(`${label}: "difficulty" must be "easy", "medium", or "hard".`);
    }

    if (c.type === 'mcq') {
      if (!Array.isArray(c.options) || c.options.length < 2) {
        errors.push(`${label}: "mcq" card requires "options" array with at least 2 strings.`);
      } else {
        const cleanOpts = c.options.filter((o): o is string => isNonEmptyString(o));
        if (cleanOpts.length !== c.options.length) {
          errors.push(`${label}: all "options" must be non-empty strings.`);
        } else if (
          isNonEmptyString(c.answer) &&
          !cleanOpts.some((opt) => opt.trim() === c.answer!.toString().trim())
        ) {
          errors.push(`${label}: "answer" must exactly match one of the "options".`);
        }
      }
    }

    if (c.type === 'fill_blank') {
      if (!isNonEmptyString(c.code_snippet)) {
        errors.push(`${label}: "fill_blank" card requires a non-empty "code_snippet".`);
      }
      if (c.chips !== undefined) {
        if (!Array.isArray(c.chips) || c.chips.some((ch) => !isNonEmptyString(ch))) {
          errors.push(`${label}: "chips" must be an array of non-empty strings when provided.`);
        }
      }
    }

    if (errors.length === 0) {
      const cardTopic = (c.topic as string).trim();
      topicSet.add(cardTopic);
      validatedCards.push({
        id: (c.id as string).trim(),
        topic: cardTopic,
        subtopic: isNonEmptyString(c.subtopic) ? c.subtopic.trim() : undefined,
        difficulty: isNonEmptyString(c.difficulty)
          ? (c.difficulty as DifficultyLevel)
          : undefined,
        isCombinedScenario:
          typeof c.isCombinedScenario === 'boolean'
            ? c.isCombinedScenario
            : undefined,
        type: c.type as CardType,
        question: (c.question as string).trim(),
        code_snippet: isNonEmptyString(c.code_snippet) ? c.code_snippet : undefined,
        options: Array.isArray(c.options)
          ? (c.options as string[]).map((o) => o.trim())
          : undefined,
        chips: Array.isArray(c.chips)
          ? (c.chips as string[]).map((ch) => ch.trim())
          : undefined,
        answer: (c.answer as string).trim(),
        explanation: (c.explanation as string).trim(),
        option_notes:
          c.option_notes && typeof c.option_notes === 'object' && !Array.isArray(c.option_notes)
            ? (c.option_notes as Record<string, string>)
            : undefined,
        details:
          c.details && typeof c.details === 'object' && !Array.isArray(c.details)
            ? (c.details as CardDetails)
            : undefined,
        pack_id: (obj.pack_id as string).trim(),
        pack_title: (obj.pack_title as string).trim(),
      });
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors: errors.slice(0, 10) };
  }

  let newCount = 0;
  let updatedCount = 0;
  for (const card of validatedCards) {
    if (existingCardIds.has(card.id)) {
      updatedCount += 1;
    } else {
      newCount += 1;
    }
  }

  return {
    ok: true,
    pack: {
      pack_id: (obj.pack_id as string).trim(),
      pack_title: (obj.pack_title as string).trim(),
      cards: validatedCards,
    },
    newCount,
    updatedCount,
    topics: Array.from(topicSet),
  };
}

export function validateBackupJson(
  rawText: string
): { ok: true; backup: BackupPayload } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    return {
      ok: false,
      error: `Invalid JSON: ${err instanceof Error ? err.message : 'Unable to parse'}`,
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Backup root must be a JSON object.' };
  }

  const obj = parsed as Record<string, unknown>;
  if (obj.version !== 1 || !Array.isArray(obj.cards) || !Array.isArray(obj.progress)) {
    return {
      ok: false,
      error: 'Invalid backup format. Expected version: 1, cards[], and progress[].',
    };
  }

  if (!obj.stats || typeof obj.stats !== 'object') {
    return { ok: false, error: 'Backup is missing "stats" object.' };
  }

  const rawBackup = parsed as BackupPayload;
  const normalizedProgress = rawBackup.progress.map((item) => ({
    ...item,
    inMistakesQueue:
      typeof item.inMistakesQueue === 'boolean'
        ? item.inMistakesQueue
        : undefined,
    mistakeStreak:
      typeof item.mistakeStreak === 'number' ? item.mistakeStreak : undefined,
  }));
  const normalizedStats = {
    ...rawBackup.stats,
    shabbatProtectionEnabled:
      typeof rawBackup.stats.shabbatProtectionEnabled === 'boolean'
        ? rawBackup.stats.shabbatProtectionEnabled
        : undefined,
    travelModeEnabled:
      typeof rawBackup.stats.travelModeEnabled === 'boolean'
        ? rawBackup.stats.travelModeEnabled
        : undefined,
    protectedDates: Array.isArray(rawBackup.stats.protectedDates)
      ? rawBackup.stats.protectedDates.filter((d) => typeof d === 'string')
      : undefined,
  };

  return {
    ok: true,
    backup: {
      ...rawBackup,
      progress: normalizedProgress,
      stats: normalizedStats,
    },
  };
}
