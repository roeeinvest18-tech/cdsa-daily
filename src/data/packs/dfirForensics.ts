import type { Card } from '../../types';

const TOPIC = 'DFIR & Velociraptor';

export const DFIR_FORENSICS_CARDS: Card[] = [
  // === Key Windows Forensic Artifacts Flashcards (7) ===
  {
    id: 'fc-dfir-mft',
    topic: TOPIC,
    type: 'flashcard',
    question: '$MFT (Master File Table)',
    answer: 'מסד הנתונים המרכזי של NTFS המתעד כל קובץ ותיקייה בדיסק',
    explanation:
      'מספק היסטוריית קבצים מלאה, מאפשר איתור קבצים שנמחקו ושומר שתי מערכות חותמות זמן (STANDARD_INFORMATION ו-FILE_NAME) לחשיפת Timestomping.',
  },
  {
    id: 'fc-dfir-prefetch',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Windows Prefetch (C:\\Windows\\Prefetch)',
    answer: 'ארטיפקט הוכחת הרצה (Evidence of Execution) של תוכנות',
    explanation:
      'קבצי .pf מוכיחים שתוכנה רצה בפועל, שומרים את מספר ההרצות, הנתיב המקורי, קבצים שנטענו, ועד 8 חותמות זמן של ההרצאות האחרונות — גם אם ה-EXE נמחק.',
  },
  {
    id: 'fc-dfir-shim-amcache',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Shimcache / Amcache (Amcache.hve)',
    answer: 'ארטיפקטים לזיהוי קבצי הרצה שנצפו או הורצו ושמירת SHA1 Hash',
    explanation:
      'Shimcache (ב-SYSTEM Hive) מתעד קבצים שנצפו על ידי מנגנון AppCompat ואינו מוכיח לבדו הרצה. Amcache.hve שומר נתיב מלא, גודל קובץ וערך SHA1 של קבצים שנצפו/הותקנו — וגם הוא אינו מוכיח לבדו שהקובץ הורץ.',
  },
  {
    id: 'fc-dfir-srum',
    topic: TOPIC,
    type: 'flashcard',
    question: 'SRUM (C:\\Windows\\System32\\SRU\\SRUDB.dat)',
    answer: 'מסד נתונים המתעד שימוש ברשת ובמשאבים לפי אפליקציה',
    explanation:
      'שומר היסטוריה של עד 30 יום המראה נפח תעבורה (Bytes Sent/Received) לפי תוכנה ומשתמש. שים לב: נפח תעבורה גבוה ב-SRUM לבדו אינו מוכיח גניבת מידע (Exfiltration) — צריך להצליב מול יעד החיבור, תהליך ולוגי רשת/קבצים.',
  },
  {
    id: 'fc-dfir-userassist',
    topic: TOPIC,
    type: 'flashcard',
    question: 'UserAssist (NTUSER.DAT)',
    answer: 'מפתח Registry המתעד הפעלת תוכנות דרך הממשק הגרפי (GUI)',
    explanation:
      'שמור בתיקיית המשתמש (NTUSER.DAT) ומקודד ב-ROT13; מתעד כמה פעמים ומתי המשתמש הפעיל תוכנות דרך Windows Explorer.',
  },
  {
    id: 'fc-dfir-lnk-recent',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'LNK / Jump Lists (תיקיית Recent)',
    answer: 'קיצורי דרך המוכיחים אילו מסמכים או קבצים המשתמש פתח לאחרונה',
    explanation:
      'קבצי .lnk ב-AppData\\Roaming\\Microsoft\\Windows\\Recent שומרים את הנתיב המקורי (TargetPath), זמני גישה ופרטי כונן חיצוני — גם אם הקובץ המקורי נמחק או נותק.',
  },
  {
    id: 'fc-dfir-pshistory',
    topic: TOPIC,
    type: 'flashcard',
    question: 'PowerShell History (ConsoleHost_history.txt)',
    answer: 'קובץ טקסט השומר את היסטוריית הפקודות שהוקלדו ב-PowerShell',
    explanation:
      'נמצא תחת %APPDATA%\\Microsoft\\Windows\\PowerShell\\PSReadLine\\ ומכיל את הפקודות המלאות שהוקלדו אינטראקטיבית על ידי משתמש או תוקף, גם ללא Event 4104.',
  },

  // === Persistence Locations Flashcards (2) ===
  {
    id: 'fc-dfir-runkeys',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Registry Run & RunOnce Keys',
    answer: 'מפתחות Registry להרצה אוטומטית של תוכנות בעליית המשתמש או המערכת',
    explanation:
      'נמצאים תחת HKLM ו-HKCU בנתיב Software\\Microsoft\\Windows\\CurrentVersion\\Run (או RunOnce). כל ערך כאן מופעל אוטומטית עם הכניסה למחשב (Persistence).',
  },
  {
    id: 'fc-dfir-startup',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Windows Startup Folders',
    answer: 'תיקיות הפעלה שכל קובץ או קיצור דרך בהן רץ בעליית Windows',
    explanation:
      'קיימות ברמת המשתמש (AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup) וברמת כלל המשתמשים (ProgramData\\...\\Startup).',
  },

  // === LOLBins & Deobfuscation Flashcards (7) ===
  {
    id: 'fc-lolbin-certutil',
    topic: TOPIC,
    type: 'flashcard',
    question: 'LOLBin: certutil.exe',
    answer: 'כלי ניהול תעודות שמשמש תוקפים להורדת קבצים ופענוח Base64',
    explanation:
      'הרצה עם דגלים כמו -urlcache -split -f http://... מורידה קבצים זדוניים מהרשת תוך התחזות לכלי מערכת לגיטימי של Windows.',
  },
  {
    id: 'fc-lolbin-bitsadmin',
    topic: TOPIC,
    type: 'flashcard',
    question: 'LOLBin: bitsadmin.exe',
    answer: 'כלי ניהול הורדות ברקע שמשמש להורדת Payloads והתמדה',
    explanation:
      'הרצה עם /transfer מאפשרת לתוקף להוריד נוזקה ישירות לנתיב זמני כמו C:\\Temp\\payload.exe דרך מנגנון ה-BITS של Windows.',
  },
  {
    id: 'fc-lolbin-mshta',
    topic: TOPIC,
    type: 'flashcard',
    question: 'LOLBin: mshta.exe',
    answer: 'כלי להרצת יישומי HTML וסקריפטים מרוחקים (HTA / VBScript)',
    explanation:
      'מאפשר להריץ קוד זדוני ישירות מכתובת URL מרוחקת (mshta.exe http://.../script.hta) בלי לשמור קובץ EXE בדיסק.',
  },
  {
    id: 'fc-lolbin-rundll32',
    topic: TOPIC,
    type: 'flashcard',
    question: 'LOLBin: rundll32.exe',
    answer: 'כלי מערכת להרצת פונקציות מתוך קובצי DLL',
    explanation:
      'תוקפים משתמשים בו להפעלת נוזקות ארוזות כ-DLL (למשל rundll32.exe payload.dll,EntryPoint) או להרצת JavaScript זדוני.',
  },
  {
    id: 'fc-lolbin-regsvr32',
    topic: TOPIC,
    type: 'flashcard',
    question: 'LOLBin: regsvr32.exe (Squiblydoo)',
    answer: 'רישום אובייקטי COM להרצת סקריפטים מרוחקים ללא כתיבה לדיסק',
    explanation:
      'באמצעות הדגלים /s /n /u /i:http://.../script.sct scrobj.dll התוקף עוקף הגבלות AppLocker ומריץ סקריפט ישירות מהרשת.',
  },
  {
    id: 'fc-lolbin-wmic',
    topic: TOPIC,
    type: 'flashcard',
    question: 'LOLBin: wmic.exe',
    answer: 'ממשק WMI להרצת תהליכים מקומיים ומרוחקים',
    explanation:
      'הפקודה wmic process call create "..." משמשת להפעלת פקודות ותהליכים תחת הקשר של WMI ולעיתים לביצוע Lateral Movement.',
  },
  {
    id: 'fc-cyberchef-utf16le',
    topic: TOPIC,
    type: 'flashcard',
    question: 'CyberChef: Base64 + UTF-16LE',
    answer: 'צמד הפעולות התקני לפענוח פקודות PowerShell EncodedCommand',
    explanation:
      'PowerShell מקודד פקודות Base64 בקידוד תווים UTF-16LE (שני בתים לכל תו). לכן בפענוח בוחרים From Base64 ואז Decode Text (UTF-16LE), ובמקרים נוספים בודקים Hex, XOR, ROT13 או Gunzip.',
  },

  // === Applied PowerShell DFIR, Velociraptor & Malware Triage (MCQ / Fill-in-Blank) ===
  {
    id: 'ps-hidden-force',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את הדגל החסר ב-PowerShell כדי לסרוק גם תיקיות מוסתרות כמו AppData:',
    code_snippet:
      'Get-ChildItem -Path C:\\Users, C:\\ProgramData -Recurse ___ -Directory -Include x64,Win32',
    chips: ['-Force', '-Hidden', '-All', '-Deep'],
    answer: '-Force',
    explanation:
      'תיקיית AppData מוגדרת כ-Hidden כברירת מחדל ב-Windows, ובלי הדגל -Force הפקודה מדלגת עליה לחלוטין.',
  },
  {
    id: 'velo-vql-glob',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את ה-VQL Plugin ב-Velociraptor שסורק מערכת קבצים לפי Glob Pattern:',
    code_snippet:
      'SELECT FullPath, Size, Mtime FROM ___ (globs="C:/Users/*/AppData/Local/Temp/*.exe")',
    chips: ['glob', 'read_file', 'pslist', 'parse_pe'],
    answer: 'glob',
    explanation:
      'הפלאגין glob() ב-VQL מאפשר חיפוש מהיר של קבצים ותיקיות על פני תחנות רבות עם תמיכה בתבניות חיפוש כמו **.',
  },
  {
    id: 'dfir-prefetch-purpose',
    topic: TOPIC,
    type: 'mcq',
    question:
      'איזה מידע פורנזי קריטי נשמר בקובצי Windows Prefetch (C:\\Windows\\Prefetch\\*.pf)?',
    code_snippet:
      'C:\\Windows\\Prefetch\\MIMIKATZ.EXE-8A1B2C3D.pf',
    options: [
      'הוכחת הרצה של הקובץ, מספר הרצות וזמני הפעלה אחרונים',
      'תוכן הפלט המלא שהתוכנה הדפיסה למסוף (Standard Output)',
      'מפתח ההצפנה הפנימי של BitLocker המשמש לשחזור הכונן',
      'היסטוריית השאילתות שנשלחו מהתחנה אל שרתי DNS חיצוניים',
    ],
    answer:
      'הוכחת הרצה של הקובץ, מספר הרצות וזמני הפעלה אחרונים',
    explanation:
      'Prefetch הוא ארטיפקט הוכחת הרצה (Evidence of Execution) מרכזי — גם אם התוקף מחק את ה-EXE מהדיסק, קובץ ה-.pf נשאר וחושף את שם התוכנה וזמני ההרצה.',
  },
  {
    id: 'dfir-renamed-tool-hunt',
    topic: TOPIC,
    type: 'mcq',
    question:
      'חיפוש השם "mimikatz" בתחנת הקצה לא החזיר כלום, למרות שידוע שהכלי הורד לתחנה. מה הצעד הנכון לפי מתודולוגיית DFIR?',
    code_snippet:
      'Get-ChildItem -Path C:\\Users, C:\\ProgramData -Recurse -Force -Directory -Include x64,Win32',
    options: [
      'חיפוש לפי מבנה תיקיות או קבצים נלווים כמו x64 ו-Win32',
      'חיפוש ממוקד בתיקיית C:\\Windows\\System32 בלבד ללא דגל -Force',
      'הגדרת ההתראה כ-False Positive מאחר שהקובץ לא נמצא בנתיב',
      'בדיקת הרשאות של קובץ /etc/passwd במערכת ההפעלה של התחנה',
    ],
    answer:
      'חיפוש לפי מבנה תיקיות או קבצים נלווים כמו x64 ו-Win32',
    explanation:
      'תוקפים משנים לעיתים קרובות את שם התיקייה או ה-EXE (למשל ל-mimik.exe) כדי לעקוף חיפושים פשוטים, אך המבנה הפנימי של x64/Win32 וה-DLLs הנלווים נותר זהה.',
  },
  {
    id: 'dfir-deleted-tool-artifacts',
    topic: TOPIC,
    type: 'mcq',
    question:
      'סריקת הדיסק החי עם -Force חזרה ריקה, אך ידוע שכלי תקיפה רץ בתחנה ונמחק. באילו ארטיפקטים נשתמש?',
    code_snippet:
      'Windows.Forensics.Usn.json | Prefetch | Amcache.hve | Sysmon ID 11 & 1',
    options: [
      'יומן USN Journal, קובצי Prefetch, Amcache ואירועי Sysmon 11 ו-1',
      'קובץ hosts המקומי יחד עם רשומות ה-DNS Cache של הדפדפן',
      'יומן המערכת של שרת ההדפסות המקומי (Print Spooler Logs)',
      'תיקיית הגופנים של מערכת ההפעלה והגדרות התצוגה של המשתמש',
    ],
    answer:
      'יומן USN Journal, קובצי Prefetch, Amcache ואירועי Sysmon 11 ו-1',
    explanation:
      'כאשר הקובץ נמחק מהדיסק, הארטיפקטים ההיסטוריים מתעדים שהוא נוצר (USN / Sysmon 11), מה היה ה-Hash שלו (Amcache / Sysmon 23) ומתי הוא הורץ (Prefetch / Sysmon 1).',
  },
  {
    id: 'dfir-lnk-targetpath',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את המאפיין באובייקט WScript.Shell שמחזיר את הנתיב המקורי של הקובץ מתוך קיצור דרך (.lnk) בתיקיית Recent:',
    code_snippet:
      '$sh = New-Object -ComObject WScript.Shell; Get-ChildItem C:\\Users\\*\\AppData\\Roaming\\Microsoft\\Windows\\Recent\\*.lnk -Force | ForEach-Object { $sh.CreateShortcut($_.FullName).___ }',
    chips: ['TargetPath', 'FullName', 'FileHash', 'Arguments'],
    answer: 'TargetPath',
    explanation:
      'השדה TargetPath שולף מתוך קובץ ה-.lnk את הנתיב המלא של המסמך (.docx, .pdf, .xlsx) שהמשתמש פתח לאחרונה — חיוני בחקירות פישינג או זליגת מידע.',
  },
  {
    id: 'dfir-velo-json-head',
    topic: TOPIC,
    type: 'mcq',
    question:
      'קיבלת ארכיון איסוף (Collection ZIP) של Velociraptor. מה יש לעשות לפני הרצת Select-String על קבצי ה-JSON?',
    code_snippet:
      'Get-Content C:\\Temp\\Evidence\\1\\results\\Windows.Forensics.Usn.json -TotalCount 3',
    options: [
      'חילוץ לתיקייה והדפסת 3 שורות ראשונות לזיהוי שמות השדות',
      'הרצת חיפוש Regex ישירות על קובץ ה-ZIP הדחוס ללא חילוץ',
      'מחיקת התיקייה results והתמקדות בתיקיית הלוגים המרכזית בלבד',
      'המרת קבצי ה-JSON לפורמט PCAP לפני תחילת הסינון ב-PowerShell',
    ],
    answer:
      'חילוץ לתיקייה והדפסת 3 שורות ראשונות לזיהוי שמות השדות',
    explanation:
      'הצצה ל-3 השורות הראשונות (-TotalCount 3) חושפת מיד את מבנה השדות בקובץ ה-JSON ומונעת בזבוז זמן על חיפושי Regex שלא תואמים לפורמט.',
  },
  {
    id: 'dfir-usn-notmatch',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את הדגל ב-Select-String לסינון רעש מערכת מתוך קובץ USN Journal (החרגת תיקיות Windows ו-WinSxS):',
    code_snippet:
      'Get-Content .\\Windows.Forensics.Usn.json | Select-String -Pattern \'"Filename":"x64"\' | Select-String ___ "Windows|Program Files|Microsoft|WinSxS"',
    chips: ['-NotMatch', '-Exclude', '-Filter', '-Ignore'],
    answer: '-NotMatch',
    explanation:
      'הדגל -NotMatch ב-Select-String משמיט שורות המכילות רעש לגיטימי של מערכת ההפעלה ומשאיר רק שורות חשודות ב-USN Journal.',
  },
  {
    id: 'dfir-getwinevent-sysmon',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את שם פקודת PowerShell לשליפה מקומית של אירועי Sysmon (ID 1 ו-11) ישירות בתחנת הקצה:',
    code_snippet:
      "___ -LogName 'Microsoft-Windows-Sysmon/Operational' -FilterXPath \"*[System[(EventID=11 or EventID=1)]]\"",
    chips: ['Get-WinEvent', 'Get-EventLog', 'Get-Process', 'Get-Content'],
    answer: 'Get-WinEvent',
    explanation:
      'פקודת Get-WinEvent תומכת בלוגים מודרניים כמו Sysmon/Operational וסינון מהיר באמצעות FilterXPath, בניגוד ל-Get-EventLog הישנה.',
  },
  {
    id: 'dfir-linux-iconv-utf16',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את הקידוד החסר בפקודת לינוקס לפענוח מחרוזת Base64 שמקורה ב-PowerShell EncodedCommand:',
    code_snippet:
      'echo "aABlAGwAbABvAA==" | base64 -d | iconv -f ___ -t UTF-8',
    chips: ['UTF-16LE', 'ASCII', 'ISO-8859-1', 'UTF-32'],
    answer: 'UTF-16LE',
    explanation:
      'PowerShell משתמש בקידוד UTF-16LE עבור פרמטר -EncodedCommand; בלי המרה מ-UTF-16LE הפלט יופיע עם תווי Null מיותרים בין כל אות.',
  },
  {
    id: 'dfir-redflag-parent-child',
    topic: TOPIC,
    type: 'mcq',
    question:
      'איזו שרשרת תהליכים (Parent -> Child) מעידה בסבירות גבוהה על הפעלת Macro זדוני מתוך מסמך אופיס?',
    code_snippet:
      'ParentImage="...\\winword.exe" -> Image="...\\powershell.exe" / "mshta.exe"',
    options: [
      'winword.exe או excel.exe שמפעילים powershell.exe או mshta.exe',
      'explorer.exe שמפעיל את הדפדפן chrome.exe או msedge.exe',
      'svchost.exe שמפעיל תהליך רקע של מערכת ההפעלה taskhostw.exe',
      'w3wp.exe שמפעיל worker process של שירות האינטרנט IIS',
    ],
    answer:
      'winword.exe או excel.exe שמפעילים powershell.exe או mshta.exe',
    explanation:
      'תוכנות אופיס אינן אמורות לפתוח מעטפת פקודות או mshta; שרשרת כזו היא דגל אדום מובהק למאקרו זדוני בקובץ פישינג (לעומת w3wp.exe -> cmd שמעיד על Web Shell).',
  },
];
