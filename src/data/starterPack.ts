import { STARTER_PACK_VERSION, type CardPack } from '../types';
import { WINDOWS_EVENTS_CARDS } from './packs/windowsEvents';
import { SPL_KQL_CARDS } from './packs/splKql';
import { AD_ATTACKS_CARDS } from './packs/adAttacks';
import { DFIR_FORENSICS_CARDS } from './packs/dfirForensics';
import { NETWORK_LINUX_SOC_CARDS } from './packs/networkLinuxSoc';
import { INTERVIEW_PREP_CARDS } from './packs/interviewPrep';
import { LEVELED_FLASHCARDS } from './packs/leveledFlashcards';
import { EXTRA_MCQ_CARDS } from './packs/extraMcqs';
import { WINDOWS_INTERNALS_CARDS } from './packs/windowsInternals';
import { MEMORY_FORENSICS_CARDS } from './packs/memoryForensics';
import { TIMELINE_SYNC_CARDS } from './packs/timelineSync';
import { MITRE_DETECTION_CARDS } from './packs/mitreDetection';
import { AD_AUTH_NET_EXPANSION_CARDS } from './packs/adAuthNetworkExpansion';
import { SPL_METHODOLOGY_EXPANSION_CARDS } from './packs/splMethodologyExpansion';
import { TRIP_EXPANSION_50_CARDS } from './packs/tripExpansion50';
import { INCIDENT2_ADDITIONS_CARDS } from './packs/incident2Additions';
import { SINGLE_CONCEPT_EASY_CARDS } from './packs/singleConceptEasy';
import { PRE_TRIP_NEW_CATEGORIES_CARDS } from './packs/preTripNewCategories';
import { PRE_TRIP_EXISTING_EXPANSIONS_CARDS } from './packs/preTripExistingExpansions';
import { NOTEBOOKLM_ADDITIONS_CARDS } from './packs/notebooklmAdditions';
import { ZEEK_PACK_CARDS } from './packs/zeekPack';

export const STARTER_PACK: CardPack = {
  pack_id: STARTER_PACK_VERSION,
  pack_title: 'CDSA Full Cheat Sheet, Flashcards & SOC Interview Pack',
  cards: [
    ...INTERVIEW_PREP_CARDS,
    ...WINDOWS_EVENTS_CARDS,
    ...WINDOWS_INTERNALS_CARDS,
    ...MEMORY_FORENSICS_CARDS,
    ...SPL_KQL_CARDS,
    ...AD_ATTACKS_CARDS,
    ...DFIR_FORENSICS_CARDS,
    ...TIMELINE_SYNC_CARDS,
    ...NETWORK_LINUX_SOC_CARDS,
    ...MITRE_DETECTION_CARDS,
    ...AD_AUTH_NET_EXPANSION_CARDS,
    ...SPL_METHODOLOGY_EXPANSION_CARDS,
    ...TRIP_EXPANSION_50_CARDS,
    ...INCIDENT2_ADDITIONS_CARDS,
    ...SINGLE_CONCEPT_EASY_CARDS,
    ...PRE_TRIP_NEW_CATEGORIES_CARDS,
    ...PRE_TRIP_EXISTING_EXPANSIONS_CARDS,
    ...NOTEBOOKLM_ADDITIONS_CARDS,
    ...ZEEK_PACK_CARDS,
    ...LEVELED_FLASHCARDS,
    ...EXTRA_MCQ_CARDS,
  ],
};
