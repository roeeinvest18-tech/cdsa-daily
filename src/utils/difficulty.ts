import type { Card, DifficultyLevel } from '../types';

export const DIFFICULTY_META: Record<
  DifficultyLevel,
  { label: string; description: string; badgeClass: string }
> = {
  easy: {
    label: 'קל',
    description: 'מושג בודד והגדרה',
    badgeClass:
      'border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]',
  },
  medium: {
    label: 'בינוני',
    description: 'תרחיש קצר וקישור אירועים',
    badgeClass:
      'border-amber-400/40 bg-amber-500/15 text-amber-300',
  },
  hard: {
    label: 'קשה',
    description: 'קורלציה מתקדמת וחקירה מלאה',
    badgeClass:
      'border-[#EF4444]/40 bg-[#EF4444]/15 text-red-300',
  },
};

const HARD_CARD_IDS = new Set<string>([
  'ad-dcsync-4662',
  'ad-adcs-4886',
  'dfir-deleted-tool-artifacts',
  'dfir-usn-notmatch',
  'linux-deleted-proc',
  'linux-ssh-failed-awk',
  'suricata-ids-triage',
  'spl-bruteforce-eval',
  'spl-tstats-fast',
  'int-bruteforce-success',
  'int-alert-triage-priority',
  'gp-kerb-09',
  'gp-kerb-10',
  'gp-phish-06',
  'gp-phish-08',
  'gp-cred-06',
  'gp-cred-07',
  'gp-cred-08',
  'gp-net-08',
]);

const MEDIUM_CARD_IDS = new Set<string>([
  'win-4625-spray',
  'sysmon-eid-10-lsass',
  'win-4688-parent',
  'win-4625-status-triage',
  'spl-dedup-earliest',
  'kql-ago-window',
  'spl-webshell-parent',
  'spl-powershell-enc',
  'spl-persistence-events',
  'spl-outbound-rfc1918',
  'spl-sysmon11-paths',
  'kql-elastic-suricata',
  'ad-4769-kerberoast',
  'ad-4768-asrep',
  'ad-pth-ntlm',
  'ps-hidden-force',
  'velo-vql-glob',
  'dfir-prefetch-purpose',
  'dfir-renamed-tool-hunt',
  'dfir-lnk-targetpath',
  'dfir-velo-json-head',
  'dfir-getwinevent-sysmon',
  'dfir-linux-iconv-utf16',
  'dfir-redflag-parent-child',
  'tshark-http-filter',
  'net-beacon-jitter',
  'tshark-conv-tcp',
  'wireshark-export-objects',
  'linux-auth-log',
  'linux-find-suid',
  'linux-find-mtime',
  'linux-ss-ps',
  'soc-workflow-timeline',
  'soc-evidence-triage-psexec',
  'soc-report-qa-checklist',
  'int-symmetric-asymmetric',
  'int-phishing-headers',
  'int-tp-fp-fn-tn',
  'int-safe-url-file-check',
  'gp-kerb-02',
  'gp-kerb-04',
  'gp-kerb-05',
  'gp-kerb-06',
  'gp-kerb-07',
  'gp-kerb-08',
  'gp-phish-02',
  'gp-phish-03',
  'gp-phish-04',
  'gp-phish-05',
  'gp-phish-07',
  'gp-cred-02',
  'gp-cred-03',
  'gp-cred-04',
  'gp-cred-05',
  'gp-net-01',
  'gp-net-02',
  'gp-net-03',
  'gp-net-04',
  'gp-net-05',
  'gp-net-06',
  'gp-net-07',
]);

export function getCardDifficulty(card: Card): DifficultyLevel {
  if (
    card.difficulty === 'easy' ||
    card.difficulty === 'medium' ||
    card.difficulty === 'hard'
  ) {
    return card.difficulty;
  }

  if (card.id.startsWith('fc-hard-') || HARD_CARD_IDS.has(card.id)) {
    return 'hard';
  }
  if (card.id.startsWith('fc-med-') || MEDIUM_CARD_IDS.has(card.id)) {
    return 'medium';
  }
  if (card.id.startsWith('fc-') || card.type === 'flashcard') {
    return 'easy';
  }
  return 'medium';
}
