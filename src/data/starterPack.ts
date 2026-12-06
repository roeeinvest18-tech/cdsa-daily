import { STARTER_PACK_VERSION, type CardPack } from '../types';
import { WINDOWS_EVENTS_CARDS } from './packs/windowsEvents';
import { SPL_KQL_CARDS } from './packs/splKql';
import { AD_ATTACKS_CARDS } from './packs/adAttacks';
import { DFIR_FORENSICS_CARDS } from './packs/dfirForensics';
import { NETWORK_LINUX_SOC_CARDS } from './packs/networkLinuxSoc';
import { INTERVIEW_PREP_CARDS } from './packs/interviewPrep';
import { LEVELED_FLASHCARDS } from './packs/leveledFlashcards';
import { EXTRA_MCQ_CARDS } from './packs/extraMcqs';

export const STARTER_PACK: CardPack = {
  pack_id: STARTER_PACK_VERSION,
  pack_title: 'CDSA Full Cheat Sheet, Flashcards & SOC Interview Pack',
  cards: [
    ...INTERVIEW_PREP_CARDS,
    ...WINDOWS_EVENTS_CARDS,
    ...SPL_KQL_CARDS,
    ...AD_ATTACKS_CARDS,
    ...DFIR_FORENSICS_CARDS,
    ...NETWORK_LINUX_SOC_CARDS,
    ...LEVELED_FLASHCARDS,
    ...EXTRA_MCQ_CARDS,
  ],
};
