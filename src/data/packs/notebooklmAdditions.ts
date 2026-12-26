import type { Card } from '../../types';

export const NOTEBOOKLM_ADDITIONS_CARDS: Card[] = [
  // =========================================================
  // ACTIVE DIRECTORY & DEFENSE (5 cards)
  // =========================================================
  {
    id: 'nlm-ad-unconstrained',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Unconstrained Delegation',
    answer: 'הגדרה שמאפשרת לשרת לשמור בזיכרון את ה-TGT של כל משתמש שמתחבר אליו לצורך התחזות',
    explanation:
      'למה מסוכן: אם תוקף פורץ לשרת כזה ומצליח לאלץ DC להתחבר אליו (Coercion), הוא יכול לגנוב את ה-TGT של ה-DC. מוגן על ידי הגבלת Delegation ושימוש בקבוצת Protected Users.',
  },
  {
    id: 'nlm-ad-coercion',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Coerced Authentication',
    answer: 'אילוץ שרת או DC להתחבר מיוזמתו למכונה בשליטת תוקף באמצעות קריאות RPC לגיטימיות',
    explanation:
      'איך מזהים: חיבור SMB יוצא בלתי צפוי מ-DC אל תחנת משתמש. ההגנה הקריטית היא הפעלת SMB Signing והגבלת Unconstrained Delegation.',
  },
  {
    id: 'nlm-ad-gpp-cpassword',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'GPP cpassword',
    answer: 'סיסמה מוצפנת במפתח AES ציבורי ומוכר בתוך קובצי XML של Group Policy ב-SYSVOL',
    explanation:
      'מדוע חשוב ל-SOC: למרות שהוסר בעדכוני Windows, קבצים ישנים נותרים לעיתים ב-SYSVOL וקל לפענח אותם. יש למחוק קבצים אלה ולהחליף את הסיסמאות.',
  },
  {
    id: 'nlm-ad-paw',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות Active Directory',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'PAW (Privileged Access Workstation)',
    answer: 'תחנת עבודה מוקשחת ומבודדת שמשמשת אך ורק להתחברויות מנהליות (Domain Admin)',
    explanation:
      'איך מזהים חריגה: התחברות Privileged (Event 4624/4768) מתחנת משתמש רגילה שאינה PAW היא התראה בעדיפות גבוהה.',
  },
  {
    id: 'nlm-ad-honeypot-acc',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Honeypot Account (Decoy)',
    answer: 'חשבון פיתיון ב-AD עם שם ריאליסטי והרשאות דמה שנועד להתריע מיד על ניסיון התחברות אליו',
    explanation:
      'איך מזהים: מאחר שאף עובד אמיתי אינו משתמש בו, כל Event 4625, 4771 או 4776 עליו הוא התראה בעלת דיוק גבוה במיוחד (Low FP).',
  },

  // =========================================================
  // WINDOWS SECURITY & SYSMON EVENT IDS (9 cards)
  // =========================================================
  {
    id: 'nlm-win-4738',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Windows Event IDs',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 4738',
    answer: 'שינוי שבוצע בחשבון משתמש (כגון דגלי UserAccountControl, SPN או סיסמה)',
    explanation:
      'מגבלה ידועה: 4738 לא תמיד מראה איזו תכונה בדיוק השתנתה או מה הערך החדש — לכן מצליבים מול Event 5136 ב-DC.',
  },
  {
    id: 'nlm-win-4742',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Windows Event IDs',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 4742',
    answer: 'שינוי שבוצע בחשבון מחשב (Computer Account) ב-Active Directory',
    explanation:
      'איך מזהים: שימושי לזיהוי שינויי SPN או הגדרות האצלה (RBCD) על אובייקט מחשב — הצלב מול Event 5136.',
  },
  {
    id: 'nlm-win-4675',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Windows Event IDs',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Event ID 4675',
    answer: 'סינון SIDs במהלך אימות חוצה-דומיין/Forest (SID Filtering)',
    explanation:
      'למה חשוב ל-SOC: עשוי להעיד על ניסיון להשתמש ב-SIDHistory מזויף (למשל Golden Ticket בין דומיינים) שנחסם בגבול האמון.',
  },
  {
    id: 'nlm-win-4907',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Windows Event IDs',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 4907',
    answer: 'שינוי הגדרות ביקורת (SACL) על אובייקט כמו קובץ, תיקייה או מפתח Registry',
    explanation:
      'למה חשוב ל-SOC: שינוי SACL עלול לשמש תוקף כדי להשתיק תיעוד גישה לפני קריאה או מחיקה של קבצים רגישים.',
  },
  {
    id: 'nlm-win-5157',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Windows Event IDs',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 5157',
    answer: 'חומת האש / Windows Filtering Platform (WFP) חסמה חיבור רשת נכנס או יוצא',
    explanation:
      'איך מזהים: חוסך בלבול מול חיבור שהצליח — מציג את כתובת המקור/יעד, הפורט והתהליך שניסה לפתוח את החיבור ונחסם.',
  },
  {
    id: 'nlm-win-7040',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Windows Event IDs',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 7040 (System Log)',
    answer: 'שינוי מצב ההפעלה של שירות Windows (למשל מ-Manual ל-Automatic או Disabled)',
    explanation:
      'איך מזהים: תוקף משבית שירותי הגנה או מגדיר שירות חיצוני לפעולה אוטומטית באתחול (Persistence). נרשם בלוג System.',
  },
  {
    id: 'nlm-sysmon-4',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Sysmon Event IDs',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Sysmon Event ID 4',
    answer: 'שינוי במצב שירות Sysmon עצמו (Service Started / Stopped)',
    explanation:
      'למה קריטי ל-SOC: עצירה בלתי צפויה של שירות Sysmon היא אינדיקציה חמורה לניסיון Defense Evasion.',
  },
  {
    id: 'nlm-sysmon-16',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Sysmon Event IDs',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Sysmon Event ID 16',
    answer: 'עדכון או שינוי בקובץ הקונפיגורציה של Sysmon (כולל SHA1 Hash של התצורה)',
    explanation:
      'איך מזהים: בודקים אם `ConfigurationFileHash` השתנה ללא אישור — תוקפים מנסים לעיתים להחליף config ריק כדי להשתיק לוגים.',
  },
  {
    id: 'nlm-win-ppid-spoof',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'hard',
    type: 'mcq',
    question: 'איזה מנגנון עלול להציג תהליך אב לגיטימי וכוזב בתוך Sysmon Event ID 1?',
    options: [
      'DHCP Lease Renewal (שכבת רשת)',
      'DNS Cache Poisoning (שכבת יישום)',
      'Parent PID Spoofing (זיוף תהליך אב)',
      'NTP Clock Skew (הפרשי שעון)',
    ],
    answer: 'Parent PID Spoofing (זיוף תהליך אב)',
    option_notes: {
      'DHCP Lease Renewal (שכבת רשת)': 'הקצאת כתובות IP אינה משפיעה על עץ התהליכים ב-Windows.',
      'DNS Cache Poisoning (שכבת יישום)': 'זיוף DNS משנה תרגום שמות ל-IP ואינו משנה PIDs של תהליכים.',
      'NTP Clock Skew (הפרשי שעון)': 'פערי שעון משבשים ציר זמן אך אינם מחליפים את שדה ה-ParentProcessId.',
    },
    explanation:
      'ב-Parent PID Spoofing התוקף יוצר תהליך עם PID אב מזויף. Sysmon Event ID 1 מציג את האב המזויף, ולכן לאימות עמוק נעזרים בטלמטריית ETW (`Microsoft-Windows-Kernel-Process`).',
  },

  // =========================================================
  // NETWORK TRAFFIC ANALYSIS (3 cards)
  // =========================================================
  {
    id: 'nlm-net-stealth-scans',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'FIN / NULL / Xmas Scans',
    answer: 'סריקות פורטים חריגות עם דגלי TCP לא סטנדרטיים (FIN בלבד, ללא דגלים, או FIN+PSH+URG)',
    explanation:
      'איך מזהים: ב-Wireshark/IDS, פורטים סגורים משיבים RST בעוד פתוחים לעיתים שותקים. דגל נפוץ לסריקת מפה או ניסיון עקיפת Firewall.',
  },
  {
    id: 'nlm-net-icmp-tunnel',
    topic: 'Network & Responder',
    subtopic: 'Responder, C2 & Suricata',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'ICMP Tunneling',
    answer: 'הסתרת תקשורת C2 או גניבת מידע (לרוב Base64) בתוך שדה ה-Data של חבילות Ping (ICMP)',
    explanation:
      'איך מזהים: תעבורת ICMP Echo בנפח חריג, גדלים משתנים או תוכן ASCII/Hex מובנה — בשונה מ-Ping רגיל וקבוע.',
  },
  {
    id: 'nlm-net-dai',
    topic: 'Network & Responder',
    subtopic: 'Responder, C2 & Suricata',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'DAI (Dynamic ARP Inspection)',
    answer: 'מנגנון אבטחה ב-Switch שמוודא תשובות ARP מול טבלת DHCP Snooping כדי לבלום ARP Spoofing',
    explanation:
      'איך עוזר ל-SOC: עוצר מתקפות Man-in-the-Middle מקומיות בשכבה 2 עוד לפני שהתעבורה מוסטת.',
  },

  // =========================================================
  // MALWARE ANALYSIS & JS DEOBFUSCATION (5 cards)
  // =========================================================
  {
    id: 'nlm-mal-botnet',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Botnet',
    answer: 'רשת מחשבים ומכשירים נגועים הנשלטת מרחוק על ידי שרת C2 לביצוע תקיפות (כמו DDoS) או הפצת נוזקות',
    explanation:
      'איך מזהים: דפוסי Beaconing זהים ממספר תחנות פנימיות במקביל לאותו שרת C2 חיצוני.',
  },
  {
    id: 'nlm-mal-infostealer',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Information Stealer',
    answer: 'נוזקה ממוקדת לגניבת סיסמאות שמורות, Cookies מדפדפנים, ארנקי קריפטו ואסימוני סשן',
    explanation:
      'איך מזהים: תהליך לא שגרתי שקורא מסדי נתונים של Chrome/Edge (כגון Login Data, Cookies) ואז שולח קובץ ZIP ב-POST החוצה.',
  },
  {
    id: 'nlm-mal-double-extortion',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Double Extortion',
    answer: 'טקטיקת Ransomware שבה התוקף גונב ומעלה מידע רגיש החוצה לפני ההצפנה כדי לאיים בהדלפה',
    explanation:
      'למה חשוב ל-SOC: גם אם יש גיבויים מלאים לשחזור מהצפנה, חשיפת המידע דורשת ניהול משבר משפטי/רגולטורי.',
  },
  {
    id: 'nlm-mal-tls-callbacks',
    topic: 'Malware Analysis',
    subtopic: 'ניתוח נוזקות וטשטוש',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'TLS Callbacks (ב-PE)',
    answer: 'פונקציות בקובץ PE שרצות לפני נקודת הכניסה הראשית (Main) ומשמשות לעיתים ל-Anti-Debugging',
    explanation:
      'למה מפתיע חוקרים: ב-Debugger כמו x64dbg קוד זדוני עלול לפעול לפני שמגיעים לפונקציית `main`.',
  },
  {
    id: 'nlm-web-js-safe-unpack',
    topic: 'Malware Analysis',
    subtopic: 'ניתוח נוזקות וטשטוש',
    difficulty: 'medium',
    type: 'mcq',
    question: 'קיבלת סקריפט JavaScript מעורפל ומכווץ שמשתמש ב-`eval()` כדי לפרוס קוד. מהי דרך הפענוח הבטוחה ביותר?',
    options: [
      'להריץ אותו ישירות בדפדפן של תחנת העבודה',
      'להחליף eval ב-console.log בסביבה מבודדת',
      'לשלוח אותו באימייל לכל צוות ה-IT לבדיקה',
      'לפתוח אותו במצב Incognito כדי להסתיר את ה-IP',
    ],
    answer: 'להחליף eval ב-console.log בסביבה מבודדת',
    option_notes: {
      'להריץ אותו ישירות בדפדפן של תחנת העבודה': 'הרצה ישירה עלולה להפעיל מטען זדוני או לפנות לשרת C2.',
      'לשלוח אותו באימייל לכל צוות ה-IT לבדיקה': 'הפצת קוד חשוד באימייל מעלה סיכון להדבקה מקרית.',
      'לפתוח אותו במצב Incognito כדי להסתיר את ה-IP': 'מצב Incognito אינו מבודד מהרשת ואינו מסתיר IP או מונע הרצת קוד.',
    },
    explanation:
      'החלפת `eval(` ב-`console.log(` (למשל בעותק מקומי בתוך VM/Sandbox עם `node`) מדפיסה את הקוד המפוענח לטקסט בלי להריץ את ה-payload.',
  },

  // =========================================================
  // SPLUNK, ELASTIC & SOC METRICS (6 cards)
  // =========================================================
  {
    id: 'nlm-spl-rare',
    topic: 'Splunk SPL & KQL',
    subtopic: 'פקודות SPL בסיסיות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'SPL: rare',
    answer: 'מוצא את הערכים הכי נדירים של שדה (הפוך מ-top) — שימושי לאיתור תהליכים וחשבונות חריגים',
    explanation:
      'דוגמה: `index=sysmon EventCode=1 | rare limit=20 ParentImage`. מעולה ל-Threat Hunting מבוסס אנומליות.',
  },
  {
    id: 'nlm-spl-ecs',
    topic: 'Splunk SPL & KQL',
    subtopic: 'Elastic & Sentinel KQL',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'ECS (Elastic Common Schema)',
    answer: 'תקן שמות שדות אחיד ב-Elastic שמאפשר לכתוב שאילתת KQL אחת על גבי מקורות לוגים שונים',
    explanation:
      'דוגמה: `source.ip`, `event.code`, `user.name`. במקום לזכור שמות שדות שונים לכל Firewall או מערכת הפעלה.',
  },
  {
    id: 'nlm-spl-shippers',
    topic: 'Splunk SPL & KQL',
    subtopic: 'Elastic & Sentinel KQL',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Splunk UF / HF / HEC מול Elastic Beats / Logstash',
    answer: 'שולחי לוגים: Splunk UF קל / HF מעבד / HEC ל-HTTP; ב-Elastic יש Beats (Filebeat/Winlogbeat) ו-Logstash לעיבוד',
    explanation:
      'למה חשוב ל-SOC: כשחסרים לוגים משרת, בודקים אם הסוכן (UF / Winlogbeat) רץ ותקין ושולח ל-Indexer/Elasticsearch.',
  },
  {
    id: 'nlm-spl-fill-rare',
    topic: 'Splunk SPL & KQL',
    subtopic: 'שאילתות ציד ב-Splunk',
    difficulty: 'medium',
    type: 'fill_blank',
    question: 'השלם את פקודת ה-SPL שמוצאת את 15 שמות התהליכים הכי נדירים (הפוך מ-top) לציד אנומליות:',
    code_snippet: 'index=sysmon EventCode=1 | __________ limit=15 Image',
    chips: ['rare', 'dedup', 'head', 'table'],
    answer: 'rare',
    explanation:
      'הפקודה `rare` ב-Splunk מדרגת ערכים מהנדיר ביותר לשכיח ומסייעת לחשוף כלים חריגים שמוחבאים בתוך רעש שוטף.',
  },
  {
    id: 'nlm-soc-mttd-dwell',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיה ודוח CDSA',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Dwell Time מול MTTD',
    answer: 'Dwell Time = הזמן מפריצה ראשונית עד זיהוי (לעיתים שבועות); MTTD = מדד SOC לזמן הממוצע עד זיהוי התראה',
    explanation:
      'מטרת ה-Threat Hunting ו-Detection Engineering היא לקצר את שניהם — ולתפוס תוקפים בשלבים מוקדמים של ה-Kill Chain.',
  },
  {
    id: 'nlm-ti-diamond-model',
    topic: 'Threat Intelligence',
    subtopic: 'מודלים ותקני שיתוף',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Diamond Model (ניתוח חדירות)',
    answer: 'מודל מודיעיני שמחבר בין 4 קודקודים של אירוע: Adversary, Capability, Infrastructure ו-Victim',
    explanation:
      'למה שימושי בחקירה: עוזר ל-SOC לגלות תמונת איום שלמה — אם מוצאים קשר של Infrastructure, מחפשים victims נוספים או capabilities דומים.',
  },
];
