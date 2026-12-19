import type { Card, DifficultyFilter, PracticeModeFilter } from '../types';
import { getCardDifficulty } from './difficulty';

export function getCardSubtopic(card: Card): string {
  if (card.subtopic && card.subtopic.trim().length > 0) {
    return card.subtopic.trim();
  }

  const id = card.id;
  switch (card.topic) {
    case 'Windows Event IDs & Sysmon': {
      if (id.startsWith('fc-eid-')) return 'Windows Event IDs';
      if (id.startsWith('fc-logon-type-')) return 'Logon Types';
      if (id.startsWith('fc-4625-')) return '4625 Failure Codes';
      if (id.startsWith('fc-sysmon-')) return 'Sysmon Event IDs';
      return 'תרגול וחקירה (Triage)';
    }
    case 'Splunk SPL & KQL': {
      if (id.startsWith('fc-spl-')) return 'פקודות SPL בסיסיות';
      if (id.startsWith('fc-kql-') || id.startsWith('kql-')) {
        return 'Elastic & Sentinel KQL';
      }
      return 'שאילתות ציד ב-Splunk';
    }
    case 'DFIR & Velociraptor': {
      if (
        id === 'fc-dfir-mft' ||
        id === 'fc-dfir-prefetch' ||
        id === 'fc-dfir-shim-amcache' ||
        id === 'fc-dfir-srum' ||
        id === 'fc-dfir-userassist' ||
        id === 'fc-dfir-lnk-recent' ||
        id === 'fc-dfir-pshistory'
      ) {
        return 'ארטיפקטים פורנזיים';
      }
      if (
        id === 'fc-dfir-runkeys' ||
        id === 'fc-dfir-startup' ||
        id.startsWith('fc-lolbin-') ||
        id.startsWith('fc-cyberchef-')
      ) {
        return 'Persistence & LOLBins';
      }
      return 'PowerShell DFIR & Velociraptor';
    }
    case 'Active Directory Attacks': {
      if (id.includes('kerb') || id.includes('asrep')) {
        return 'Kerberos (Kerberoasting & AS-REP)';
      }
      if (id.includes('pth') || id.includes('spray')) {
        return 'NTLM, PtH & Spraying';
      }
      return 'DCSync, ADCS & GPO';
    }
    case 'Network & Responder': {
      if (id.startsWith('fc-zeek-')) return 'Zeek Logs';
      if (
        id.startsWith('fc-ws-') ||
        id.startsWith('tshark-') ||
        id.startsWith('wireshark-')
      ) {
        return 'Wireshark & TShark';
      }
      return 'Responder, C2 & Suricata';
    }
    case 'Linux Forensics': {
      if (
        id.includes('auth') ||
        id.includes('syslog') ||
        id.includes('weblog') ||
        id.includes('passwd') ||
        id.includes('ssh-failed')
      ) {
        return 'לוגים ואימות (Logs & Auth)';
      }
      if (
        id.includes('cron') ||
        id.includes('systemd') ||
        id.includes('sshkeys') ||
        id.includes('bashrc')
      ) {
        return 'Persistence בלינוקס';
      }
      return 'פקודות חקירה ו-Live Triage';
    }
    case 'SOC Interview Prep': {
      if (
        id.includes('siem') ||
        id.includes('ids') ||
        id.includes('ports') ||
        id.includes('vuln')
      ) {
        return 'מושגי יסוד וכלים';
      }
      if (
        id.includes('encode') ||
        id.includes('symmetric') ||
        id.includes('ir-lifecycle') ||
        id.includes('phishing')
      ) {
        return 'קריפטוגרפיה, פישינג ו-IR';
      }
      return 'תרחישי ריאיון מעשיים';
    }
    case 'SOC Workflow & Reporting': {
      if (id.startsWith('fc-soc-')) {
        return 'Observation / Inference / Conclusion';
      }
      return 'מתודולוגיה ודוח CDSA';
    }
    case 'Windows Internals': {
      if (id.includes('token') || id.includes('uac') || id.includes('wow64') || id.includes('service-account')) {
        return 'הרשאות, Tokens ו-UAC';
      }
      if (id.includes('scm') || id.includes('admin-share') || id.includes('named-pipe') || id.includes('start-type')) {
        return 'שירותים, Named Pipes ו-ADMIN$';
      }
      if (id.includes('mem') || id.includes('rwx') || id.includes('handles') || id.includes('injection') || id.includes('granted') || id.includes('dll')) {
        return 'זיכרון תהליכים והזרקה';
      }
      return 'תהליכים ו-Process Tree';
    }
    case 'Memory Forensics & Volatility 3': {
      if (id.includes('string') || id.includes('carving') || id.includes('static') || id.includes('shared')) {
        return 'ניתוח סטטי ומחרוזות';
      }
      if (id.includes('kape') || id.includes('mfte') || id.includes('srum') || id.includes('regripper') || id.includes('sysinternals') || id.includes('yara') || id.includes('task')) {
        return 'כלי DFIR (KAPE, Zimmerman, YARA)';
      }
      return 'Volatility 3 — תהליכים וזיכרון';
    }
    case 'Timeline & Time Sync': {
      if (id.includes('utc') || id.includes('skew') || id.includes('parsing') || id.includes('dst') || id.includes('lag')) {
        return 'שעונים, UTC ו-Clock Skew';
      }
      return 'שחזור ציר זמן וקורלציה';
    }
    case 'MITRE ATT&CK': {
      if (id.includes('hierarchy') || id.includes('evidence') || id.includes('confirmed')) {
        return 'מבנה MITRE ומתודולוגיית מיפוי';
      }
      return 'טקטיקות ליבה בחקירת SOC';
    }
    case 'Detection Engineering': {
      if (id.includes('baseline') || id.includes('fp') || id.includes('count') || id.includes('gap') || id.includes('historical')) {
        return 'Baselines, אנומליות והפחתת FP';
      }
      return 'אסטרטגיות זיהוי ו-Threat Hunting';
    }
    default:
      return 'כללי';
  }
}

export function getSubtopicsForTopic(
  cards: Card[],
  topic: string,
  modeFilter: PracticeModeFilter = 'all',
  difficultyFilter: DifficultyFilter = 'all'
): Array<{ name: string; count: number }> {
  let pool = cards.filter((c) => c.topic === topic);
  if (modeFilter === 'flashcard') {
    pool = pool.filter((c) => c.type === 'flashcard');
  } else if (modeFilter === 'interactive') {
    pool = pool.filter((c) => c.type === 'mcq' || c.type === 'fill_blank');
  }

  if (difficultyFilter !== 'all') {
    pool = pool.filter((c) => getCardDifficulty(c) === difficultyFilter);
  }

  const counts = new Map<string, number>();
  for (const c of pool) {
    const sub = getCardSubtopic(c);
    counts.set(sub, (counts.get(sub) ?? 0) + 1);
  }

  return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
}
