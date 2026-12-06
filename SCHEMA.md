# CDSA Daily — JSON Pack Schema (`SCHEMA.md`)

Use this schema when generating new study packs (for example with Gemini) to import into **CDSA Daily**.

## Top-Level Pack Object

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `pack_id` | `string` | Yes | Unique slug identifier for the pack (e.g. `"ad-recon-01"`). |
| `pack_title` | `string` | Yes | Human-readable title displayed during import preview. |
| `cards` | `Card[]` | Yes | Non-empty array of card objects. |

---

## Card Object

All cards require:

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Globally unique card ID. Importing an existing `id` updates the card content **without overwriting** your SRS progress. |
| `topic` | `string` | Yes | Topic name (recommended to match one of the default topics below, or a custom topic). |
| `type` | `"mcq" \| "fill_blank" \| "flashcard"` | Yes | Interactive mode for the card. |
| `question` | `string` | Yes | Prompt or scenario (supports Hebrew, English, or mixed text). |
| `answer` | `string` | Yes | Exact correct option (for `mcq`), exact blank answer (for `fill_blank`), or back-of-card answer (for `flashcard`). |
| `explanation` | `string` | Yes | Concise 1–2 line SOC explanation ("Why it matters"). |
| `code_snippet` | `string` | Optional (Required for `fill_blank`) | Monospace LTR log, query, or command snippet. For `fill_blank`, include `___` (3 or more underscores) where the missing token belongs. |
| `options` | `string[]` | Required for `mcq` | Array of 2–6 choices. Must contain `answer` verbatim. |
| `chips` | `string[]` | Optional (Recommended for `fill_blank`) | Quick-tap token chips (ideally 4 items, including `answer`). |
| `difficulty` | `"easy" \| "medium" \| "hard"` | Optional | Difficulty level (`easy` = single concept, `medium` = short scenario/2-event chain, `hard` = multi-step correlation & post-connection triage). |
| `subtopic` | `string` | Optional | Optional subtopic label shown in the in-session side drawer. |

### Recommended Topics
- `Windows Event IDs & Sysmon`
- `Splunk SPL & KQL`
- `DFIR & Velociraptor`
- `Active Directory Attacks`
- `Network & Responder`
- `Linux Forensics`

---

## Complete Valid Example

```json
{
  "pack_id": "ad-recon-01",
  "pack_title": "AD Recon & Responder",
  "cards": [
    {
      "id": "win-4625-spray",
      "topic": "Windows Event IDs & Sysmon",
      "type": "mcq",
      "question": "איזה שילוב מעיד על Password Spraying ולא על Brute Force רגיל?",
      "code_snippet": "EventCode=4625 | bin span=15m _time | stats dc(user) as dc_user by src",
      "options": [
        "dc_user גבוה מאותה כתובת IP בחלון זמן קצר",
        "עשרות כשלונות על אותו משתמש בודד תוך שנייה",
        "Event ID 4624 עם Logon Type 2",
        "שינוי בערך Registry Run"
      ],
      "answer": "dc_user גבוה מאותה כתובת IP בחלון זמן קצר",
      "explanation": "ב-Password Spraying התוקף מנסה סיסמה אחת על משתמשים רבים כדי לעקוף נעילת חשבון, לכן dc(user) מזנק."
    },
    {
      "id": "ps-hidden-force",
      "topic": "DFIR & Velociraptor",
      "type": "fill_blank",
      "question": "השלם את הדגל החסר ב-PowerShell כדי לסרוק גם תיקיות מוסתרות כמו AppData:",
      "code_snippet": "Get-ChildItem -Path C:\\Users -Recurse ___ -Directory -Include x64,Win32",
      "chips": ["-Force", "-Hidden", "-All", "-Deep"],
      "answer": "-Force",
      "explanation": "תיקיית AppData מוגדרת כ-Hidden כברירת מחדל ב-Windows, ובלי -Force הפקודה מדלגת עליה לחלוטין."
    },
    {
      "id": "llmnr-ports",
      "topic": "Network & Responder",
      "type": "flashcard",
      "question": "באילו שני פרוטוקולים ופורטים כלי Responder מאזין כדי לגנוב NetNTLM Hash ברשת המקומית?",
      "answer": "LLMNR (UDP 5355) ו-NBT-NS (UDP 137) — כאשר DNS נכשל, Windows משדרת שאילתה ברשת המקומית ו-Responder מתחזה לשרת היעד.",
      "explanation": "מניעה: השבתת LLMNR ו-NBT-NS דרך Group Policy וניטור באמצעות Honeypot או Sysmon Event ID 22."
    }
  ]
}
```

---

## Gemini Prompt Template

Copy this prompt into Gemini to generate new study packs from your HTB CDSA notes:

> Convert my SOC / HTB CDSA notes below into a valid JSON pack for **CDSA Daily**. Output **only** raw JSON matching this schema:
> - Top level: `pack_id` (slug), `pack_title` (string), `cards` (array).
> - Each card has: `id` (unique slug), `topic` (one of: `Windows Event IDs & Sysmon`, `Splunk SPL & KQL`, `DFIR & Velociraptor`, `Active Directory Attacks`, `Network & Responder`, `Linux Forensics`), `type` (`mcq`, `fill_blank`, or `flashcard`), `question` (in Hebrew with English technical terms), `code_snippet` (LTR command/log; use `___` for the missing part in `fill_blank`), `options` (4 items for `mcq`, must include `answer`), `chips` (4 items for `fill_blank`, must include `answer`), `answer`, and `explanation` (concise 1–2 lines in Hebrew).
