import type { Card, GuidedPath } from '../types';

export function findGuidedPathForCard(
  card: Card,
  paths: GuidedPath[]
): GuidedPath | null {
  if (paths.length === 0) return null;

  const id = card.id.toLowerCase();

  // Specific high-precision matches first
  if (
    card.topic === 'Active Directory Attacks' &&
    (id.includes('pth') || id.includes('dcsync') || id.includes('lsass'))
  ) {
    return (
      paths.find((p) => p.id === 'path-creds-lateral') ??
      paths.find((p) => p.id === 'path-kerberoasting-root') ??
      null
    );
  }

  if (
    card.topic === 'Windows Event IDs & Sysmon' &&
    (id.includes('lsass') || id.includes('logon'))
  ) {
    return (
      paths.find((p) => p.id === 'path-creds-lateral') ??
      paths.find((p) => p.id === 'path-windows-sysmon') ??
      null
    );
  }

  const topicMap: Record<string, string> = {
    'Active Directory Attacks': 'path-kerberoasting-root',
    'Windows Event IDs & Sysmon': 'path-windows-sysmon',
    'Windows Internals': 'path-windows-sysmon',
    'Memory Forensics & Volatility 3': 'path-memory-volatility',
    'Splunk SPL & KQL': 'path-splunk-kql-hunt',
    'DFIR & Velociraptor': 'path-dfir-velociraptor',
    'Timeline & Time Sync': 'path-timeline-methodology',
    'Network & Responder': 'path-network-linux',
    'Linux Forensics': 'path-network-linux',
    'MITRE ATT&CK': 'path-phishing-to-c2',
    'Detection Engineering': 'path-splunk-kql-hunt',
    'SOC Interview Prep': 'path-interview-master',
    'SOC Workflow & Reporting': 'path-timeline-methodology',
    'Web Attacks': 'path-network-linux',
    'Malware Analysis': 'path-phishing-to-c2',
    'Threat Intelligence': 'path-splunk-kql-hunt',
  };

  const targetId = topicMap[card.topic];
  if (targetId) {
    const exact = paths.find((p) => p.id === targetId);
    if (exact) return exact;
  }

  // Fallback: first path containing cards of the same topic
  return (
    paths.find((p) => p.cards.some((c) => c.topic === card.topic)) ?? null
  );
}
