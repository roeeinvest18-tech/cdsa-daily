# CDSA Daily

Lightweight, offline-first PWA for daily SOC Tier 1 & HTB CDSA knowledge retention, interview prep, and DFIR revision on mobile (iPhone 16 Pro friendly) and desktop.

- **Live site:** https://roeeinvest18-tech.github.io/cdsa-daily/
- **Starter pack version:** `cdsa-cheatsheet-v14` (**606** cards across **16** categories, **10** guided paths, and **79** offline cheat-sheet entries)

## Categories (16)
1. `SOC Interview Prep`
2. `Active Directory Attacks`
3. `Windows Event IDs & Sysmon`
4. `Windows Internals`
5. `Memory Forensics & Volatility 3`
6. `Splunk SPL & KQL`
7. `DFIR & Velociraptor`
8. `Timeline & Time Sync`
9. `Network & Responder`
10. `Linux Forensics`
11. `MITRE ATT&CK`
12. `Detection Engineering`
13. `SOC Workflow & Reporting`
14. `Web Attacks` *(added in v13)*
15. `Malware Analysis` *(added in v13)*
16. `Threat Intelligence` *(added in v13)*

## Key Features
- **Single-topic-first progression:** Easy and Medium focus on one topic at a time (Easy flashcards keep one concept per card); Hard Combined Scenarios unlock after mastering 3 topics (or via manual jump).
- **Mistakes Review queue:** Tracks missed cards persistently in `localStorage` and clears a card after 2 consecutive correct answers.
- **Offline Cheat Sheet:** 73 instant-searchable entries across 9 categories with one-tap copy.
- **Mobile Travel UX:** Bottom thumb dock, swipe gestures, automatic Shabbat/Travel streak freeze, JSON progress export/import, clean Hebrew RTL / English LTR isolation (`BidiText`), and one-tap header **רענן** button to clear stale HTTP cache and fetch the latest deployed build without touching IndexedDB progress.
- **100% Offline PWA:** Custom Service Worker precaches all HTML, JS, CSS, and icon assets (`ignoreSearch`, `ignoreVary`).

## Local Development & Validation
```bash
npm.cmd test -- --run   # Unit & pack integrity tests (schema, Hebrew, MCQ balance, SRS)
npm.cmd run build       # TypeScript check (tsc -b) + Vite production build
```

## Notes
- Card IDs are stable across pack versions (`STORE_CARDS.put`) so upgrading `STARTER_PACK_VERSION` adds new cards and updates wording without wiping `STORE_PROGRESS` or streaks.
