import type { Card } from '../../types';

const TOPIC = 'Splunk SPL & KQL';

export const SPL_KQL_CARDS: Card[] = [
  // === Basic SPL & KQL Command Flashcards (10) ===
  {
    id: 'fc-spl-stats',
    topic: TOPIC,
    type: 'flashcard',
    question: 'SPL: stats count by field1, field2',
    answer: 'קיבוץ וספירה של אירועים לפי שדות נבחרים',
    explanation:
      'פקודת אגרגציה מרכזית ב-Splunk המאפשרת לסכם כמה אירועים הופיעו לכל שילוב של שדות (למשל ספירת כשלונות לפי משתמש וכתובת IP).',
  },
  {
    id: 'fc-spl-table',
    topic: TOPIC,
    type: 'flashcard',
    question: 'SPL: table _time, host, user, process',
    answer: 'הצגת טבלה נקייה של עמודות נבחרות בלבד',
    explanation:
      'מצמצמת את התצוגה לשדות החשובים לחקירה בלבד, מה שמקל מאוד על קריאת התוצאות ותיעוד צילומי המסך בדוח.',
  },
  {
    id: 'fc-spl-dedup',
    topic: TOPIC,
    type: 'flashcard',
    question: 'SPL: dedup field',
    answer: 'הסרת שורות כפולות לפי ערך של שדה מוגדר',
    explanation:
      'משאירה רק את האירוע הראשון (העדכני ביותר כברירת מחדל) לכל ערך ייחודי של השדה, ומסננת רעש חוזר בתוצאות החיפוש.',
  },
  {
    id: 'fc-spl-sort',
    topic: TOPIC,
    type: 'flashcard',
    question: 'SPL: sort - _time / sort - count',
    answer: 'מיון תוצאות בסדר יורד (מהגבוה/חדש לנמוך/ישן)',
    explanation:
      'המינוס (-) לפני שם השדה ממיין מהערך הגדול לקטן או מהאירוע החדש לישן; בלי מינוס המיון הוא בסדר עולה (למשל לבניית ציר זמן כרונולוגי).',
  },
  {
    id: 'fc-spl-eval',
    topic: TOPIC,
    type: 'flashcard',
    question: 'SPL: eval new_field=if(...)',
    answer: 'יצירת שדה מחושב או מותנה בזמן החיפוש',
    explanation:
      'מאפשרת לחשב ערכים חדשים, להמיר יחידות (למשל Bytes ל-MB) או לספור תנאים ספציפיים בתוך stats.',
  },
  {
    id: 'fc-spl-rex',
    topic: TOPIC,
    type: 'flashcard',
    question: 'SPL: rex field=CommandLine "(?<ip>...)"',
    answer: 'חילוץ שדה חדש מטקסט באמצעות Regex',
    explanation:
      'שולפת נתונים מתוך שדה טקסטואלי ארוך (כמו חילוץ כתובת IP או שם קובץ מתוך CommandLine) לתוך שדה חדש שניתן לסנן או לקבץ לפיו.',
  },
  {
    id: 'fc-spl-mvexpand',
    topic: TOPIC,
    type: 'flashcard',
    question: 'SPL: mvexpand field',
    answer: 'פיצול שדה בעל ערכים מרובים לשורות נפרדות',
    explanation:
      'כאשר אירוע מכיל רשימה (Multi-value) של ערכים באותו שדה, mvexpand פותחת שורה נפרדת לכל ערך כדי לאפשר סינון מדויק.',
  },
  {
    id: 'fc-spl-where',
    topic: TOPIC,
    type: 'flashcard',
    question: 'SPL: where count > 5',
    answer: 'סינון שורות לאחר חישוב אגרגטיבי (כמו stats)',
    explanation:
      'משמשת להשוואה בין שדות או לסינון על סמך תוצאות של stats (בניגוד לחיפוש בסיסי בתחילת השאילתה).',
  },
  {
    id: 'fc-kql-operators',
    topic: TOPIC,
    type: 'flashcard',
    question: 'KQL (Elastic): AND / OR / NOT',
    answer: 'אופרטורים לוגיים שחובה לכתוב באותיות גדולות',
    explanation:
      'בחיפושי Kibana/Elastic KQL אופרטורים באותיות קטנות (and, or) יתפרשו כמילות חיפוש רגילות ולא כתנאי לוגי — חובה להקליד באותיות רישיות.',
  },
  {
    id: 'fc-kql-exists',
    topic: TOPIC,
    type: 'flashcard',
    question: 'KQL (Elastic): destination.ip: *',
    answer: 'בדיקה שהשדה קיים ומכיל ערך כלשהו באירוע',
    explanation:
      'הכוכבית (*) בודקת קיום של השדה בלוג; ניתן לשלב עם AND NOT לסינון כתובות פנימיות (כמו 10.* או 192.168.*).',
  },

  // === Applied Hunting Queries (MCQ & Fill-in-the-Blank) ===
  {
    id: 'spl-dedup-earliest',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את הפקודה ב-Splunk SPL שמחשבת כמות ייחודית (Distinct Count) של כתובות IP מקור לכל משתמש:',
    code_snippet:
      'index=windows EventCode=4624 | stats ___(src_ip) as unique_ips by TargetUserName',
    chips: ['dc', 'count', 'values', 'distinct'],
    answer: 'dc',
    explanation:
      'ב-SPL הפונקציה dc(field) מחשבת Distinct Count (ספירה ייחודית), בניגוד ל-values() שמחזירה רשימה של הערכים עצמם.',
  },
  {
    id: 'kql-ago-window',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את הפונקציה ב-KQL (Sentinel / Defender) לסינון אירועים מה-24 שעות האחרונות:',
    code_snippet:
      'SecurityEvent | where TimeGenerated > ___(24h) | where EventID == 4625',
    chips: ['ago', 'now', 'since', 'last'],
    answer: 'ago',
    explanation:
      'הפונקציה ago(24h) מחזירה את חותמת הזמן של לפני 24 שעות יחסית לזמן הנוכחי, ומהווה את הדרך התקנית להגבלת טווח זמן.',
  },
  {
    id: 'spl-tstats-fast',
    topic: TOPIC,
    type: 'mcq',
    question:
      'מדוע אנליסט SOC יעדיף להריץ tstats על פני חיפוש רגיל ב-Splunk בעת בדיקת Data Model גדול?',
    code_snippet:
      '| tstats count from datamodel=Endpoint.Processes by Processes.process_name',
    options: [
      'שולף מקובצי tsidx מואצים ולכן מהיר משמעותית מחיפוש מלא',
      'עוקף הגבלות הרשאה ומאפשר תשאול של אינדקסים סגורים ב-SIEM',
      'מבטל את הצורך בהגדרת טווח זמנים ומחזיר היסטוריה מלאה תמיד',
      'מבצע פענוח אוטומטי של מחרוזות Base64 מתוך שדות CommandLine',
    ],
    answer:
      'שולף מקובצי tsidx מואצים ולכן מהיר משמעותית מחיפוש מלא',
    explanation:
      'פקודת tstats מתשאלת רק קובצי אינדקס (.tsidx) של Accelerated Data Models במקום לסרוק גלם בדיסק, ולכן חוסכת זמן ומשאבים.',
  },
  {
    id: 'spl-bruteforce-eval',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את השאילתה ב-Splunk שסופרת בנפרד כשלונות (4625) והצלחות (4624) כדי לזהות פריצת Brute Force שהצליחה:',
    code_snippet:
      'index=* (EventCode=4625 OR EventCode=4624) | stats count(___(EventCode=4625)) as failed, count(eval(EventCode=4624)) as success by TargetUserName, IpAddress | where failed > 5',
    chips: ['eval', 'if', 'where', 'case'],
    answer: 'eval',
    explanation:
      'שילוב count(eval(condition)) בתוך stats מאפשר לספור באותה שאילתה גם ניסיונות כושלים וגם התחברות מוצלחת שבאה אחריהם.',
  },
  {
    id: 'spl-webshell-parent',
    topic: TOPIC,
    type: 'mcq',
    question:
      'איזו שאילתת Splunk מיועדת לאיתור הרצת Web Shell בשרת IIS, Apache או Nginx?',
    code_snippet:
      'index=* EventCode=1 (ParentImage="*w3wp.exe" OR ParentImage="*httpd*" OR ParentImage="*nginx*")',
    options: [
      'זיהוי תהליך שרת ווב (ParentImage) שפתח Shell כמו cmd או bash',
      'איתור משתמש חדש שנוצר ב-AD דרך EventCode=4720 בשרת הווב',
      'ספירת חיבורי RDP מוצלחים בלוג 4624 שמגיעים מכתובות חיצוניות',
      'ניטור שינוי חתימת זמן של קבצים ב-Sysmon EventCode=2 בתיקיית הווב',
    ],
    answer:
      'זיהוי תהליך שרת ווב (ParentImage) שפתח Shell כמו cmd או bash',
    explanation:
      'שרת אינטרנט כמו w3wp.exe או httpd לא אמור לפתוח מפרש פקודות (cmd/powershell/sh). זיהוי קשר אב-בן כזה הוא סימן מובהק ל-Web Shell.',
  },
  {
    id: 'spl-powershell-enc',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את שאילתת הציד ב-Splunk לאיתור פקודות PowerShell מוצפנות או טעונות בזיכרון:',
    code_snippet:
      'index=* (EventCode=1 OR EventCode=4688) (CommandLine="*-enc*" OR CommandLine="*___*" OR CommandLine="*IEX*")',
    chips: ['FromBase64String', 'whoami', 'ipconfig', 'netstat'],
    answer: 'FromBase64String',
    explanation:
      'צירוף המילים FromBase64String יחד עם הדגל -enc או פקודת IEX (Invoke-Expression) אופייני לסקריפטים ערפוליים ונוזקות בזיכרון.',
  },
  {
    id: 'spl-persistence-events',
    topic: TOPIC,
    type: 'mcq',
    question:
      'מה מחפשת שאילתת ה-Splunk המשלבת את מזהי האירוע 7045, 4697 ו-4698?',
    code_snippet:
      'index=* (EventCode=7045 OR EventCode=4697 OR EventCode=4698) | table _time, host, EventCode, ServiceName, TaskName',
    options: [
      'Persistence דרך שירותים חדשים או משימות מתוזמנות',
      'תעבורת DNS Tunneling יוצאת אל שרתי שליטה חיצוניים',
      'שליפת סיסמאות מזיכרון LSASS באמצעות כלים כמו Mimikatz',
      'ניסיון טשטוש עקבות על ידי מחיקת יומן האבטחה הראשי',
    ],
    answer:
      'Persistence דרך שירותים חדשים או משימות מתוזמנות',
    explanation:
      'אירועים 7045 ו-4697 מתעדים התקנת Windows Service חדש, ו-4698 מתעד יצירת Scheduled Task — שתי שיטות ההתמדה הנפוצות ביותר ב-Windows.',
  },
  {
    id: 'spl-outbound-rfc1918',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את סינון ה-Sysmon Event 3 כדי למצוא רק תקשורת יוצאת לאינטרנט (תוך החרגת רשתות פנימיות):',
    code_snippet:
      'index=* EventCode=3 DestinationIp!="10.*" DestinationIp!="192.168.*" DestinationIp!="___"',
    chips: ['127.0.0.1', '8.8.8.8', '0.0.0.0', '255.255.255.255'],
    answer: '127.0.0.1',
    explanation:
      'החרגת 10.*, 192.168.* וכתובת ה-Loopback המקומית 127.0.0.1 משאירה רק תעבורה לכתובות IP חיצוניות (פוטנציאל C2 או Exfiltration).',
  },
  {
    id: 'spl-sysmon11-paths',
    topic: TOPIC,
    type: 'mcq',
    question:
      'אילו נתיבים מופיעים בשאילתת Sysmon EventCode=11 לאיתור Drop של קבצים זדוניים?',
    code_snippet:
      'index=* EventCode=11 (TargetFilename="*\\Temp\\*" OR TargetFilename="*\\ProgramData\\*" OR TargetFilename="*\\Public\\*" OR TargetFilename="*\\AppData\\*")',
    options: [
      'תיקיות זמניות ונגישות לכתיבה של משתמשים רגילים',
      'תיקיות מערכת מוגנות כמו System32 ו-WinSxS בלבד',
      'תיקיות קונפיגורציה של שרת ווב בסביבת לינוקס בלבד',
      'מחיצות אתחול מוגנות כמו מחיצת ה-EFI של הכונן',
    ],
    answer:
      'תיקיות זמניות ונגישות לכתיבה של משתמשים רגילים',
    explanation:
      'למשתמש רגיל אין הרשאת כתיבה ל-Program Files או System32, ולכן נוזקות וכלי תקיפה מורידים את עצמם ל-Temp, ProgramData, Public או AppData.',
  },
  {
    id: 'kql-elastic-suricata',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את שאילתת KQL (Elastic/Kibana) לשליפת התראות Suricata IDS בלבד:',
    code_snippet:
      'event.module: "suricata" ___ event.kind: "alert"',
    chips: ['AND', 'and', 'OR', 'WITH'],
    answer: 'AND',
    explanation:
      'ב-KQL של Elastic חובה לכתוב אופרטורים לוגיים באותיות גדולות (AND, OR, NOT) כדי לסנן התראות Suricata בצורה תקינה.',
  },
];
