import type { Card } from '../../types';

export const MEMORY_FORENSICS_CARDS: Card[] = [
  // === Volatility 3 — תהליכים וזיכרון ===
  {
    id: 'mem-dump-basics',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Memory Dump Analysis',
    answer: 'חקירת צילום מצב של הזיכרון הנדיף (RAM) למציאת תהליכים, חיבורים וקוד שרץ רק בזיכרון',
    explanation:
      'ה-RAM מחזיק מידע שאינו נשמר תמיד בדיסק: תהליכים פעילים, מפתחות, שורות פקודה, חיבורי רשת ואפילו קוד שהופעל ישירות בזיכרון (fileless). חשוב לאסוף אותו מוקדם ככל האפשר לפני כיבוי המחשב.',
    details: {
      definition: 'תהליך פורנזי של רכישת וניתוח תכולת ה-RAM ממערכת חשודה.',
      investigate: 'מפה תהליכים, בדוק שורות פקודה, זהה חיבורי רשת והצל מול לוגי SIEM ו-Disk.',
      tools: 'Volatility 3, WinPmem, DumpIt, Belkasoft RAM Capturer',
      mistakes: 'אתחול המחשב לפני איסוף זיכרון — פעולה שמוחקת את הראיות הנדיפות.',
      related: ['Volatility 3', 'Chain of Custody', 'Fileless Malware'],
    },
  },
  {
    id: 'mem-pslist-psscan-pstree',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'windows.pslist מול windows.psscan מול windows.pstree',
    answer: 'pslist עובר על הרשימה המקושרת, psscan סורק זיכרון לתהליכים שנסגרו/הוסתרו, ו-pstree מציג עץ',
    explanation:
      'הצלבה בין pslist ל-psscan היא טכניקת חקירה קלאסית: תהליך שמופיע ב-psscan אך לא ב-pslist עשוי להיות תהליך שכבר הסתיים או תהליך שהוסתר במכוון (DKOM / unlinked).',
    details: {
      definition: 'שלושת התוספים המרכזיים למיפוי תהליכים ב-Volatility 3 עבור תמונות זיכרון של Windows.',
      howItWorks: 'pslist קורא את רשימת EPROCESS הפעילה; psscan מחפש תבניות pool tag בזיכרון הגולמי; pstree מארגן לפי PPID.',
      investigate: 'חפש הפרשים בין pslist ל-psscan, וודא קשרי הורה-בן הגיוניים ב-pstree.',
      tools: 'vol -f dump.raw windows.pslist / windows.psscan / windows.pstree',
      mistakes: 'להניח שכל תהליך ב-psscan שאינו ב-pslist הוא בהכרח rootkit — לעיתים הוא פשוט נסגר לפני הצילום.',
    },
  },
  {
    id: 'mem-cmdline',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'windows.cmdline (Volatility 3)',
    answer: 'מציג את ארגומנטי שורת הפקודה (Command Line) שבהם הופעל כל תהליך',
    explanation:
      'תוסף זה קורא את מבנה ה-PEB של התהליך כדי לחשוף סקריפטים, נתיבים ודגלים. הוא משלים את pstree ועוזר להבין מה בדיוק הריץ cmd.exe, powershell.exe או rundll32.exe.',
  },
  {
    id: 'mem-sessions-handles',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'windows.sessions ו-windows.handles',
    answer: 'sessions מציג סשני משתמשים ותהליכים בכל session; handles מציג קבצים, מפתחות ו-pipes פתוחים',
    explanation:
      'באמצעות windows.handles אפשר לראות באילו קבצים, מפתחות Registry, תהליכים אחרים או Named Pipes החזיק תהליך חשוד ברגע צילום הזיכרון.',
  },
  {
    id: 'mem-filescan',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'windows.filescan (Volatility 3)',
    answer: 'סורק את הזיכרון הפיזי לאיתור אובייקטי קבצים (FILE_OBJECT) שהיו בשימוש או במטמון',
    explanation:
      'filescan מאפשר למצוא נתיבי קבצים פתוחים או שנוצרו לאחרונה (למשל סקריפטים זמניים או קובצי dump) וגם לקבל את ה-Physical Offset שלהם לצורך בדיקה או חילוץ.',
  },
  {
    id: 'mem-memmap-vadinfo',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'windows.memmap מול windows.vadinfo',
    answer: 'memmap ממפה כתובות וירטואליות לפיזיות, ו-vadinfo מציג טווחי זיכרון והרשאות גישה',
    explanation:
      'כדי לאמת אם כתובת מסוימת בקובץ ה-dump אכן שייכת לתהליך ספציפי, משתמשים ב-memmap. כדי לבדוק אילו אזורים הם בעלי הרשאת הרצה חריגה (RWX) או אינם ממופים לקובץ בדיסק, משתמשים ב-vadinfo.',
  },
  {
    id: 'mem-vol-fill-pid',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את הדגל ב-Volatility 3 כדי לסנן את הפלט לתהליך ספציפי (למשל 4120):',
    code_snippet: 'vol -f memory.raw windows.cmdline ___ 4120',
    chips: ['--pid', '-p', '--guid', '--filter'],
    answer: '--pid',
    explanation:
      'רוב תוספי התהליכים ב-Volatility 3 (כמו cmdline, handles, vadinfo, memmap) מקבלים את הדגל --pid (ובחלקם גם --dump לחילוץ הקובץ או האזור).',
  },
  {
    id: 'mem-vol-fill-pstree',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את שם התוסף ב-Volatility 3 להצגת היררכיית אב-בן של תהליכים:',
    code_snippet: 'vol -f memory.raw ___',
    chips: ['windows.pstree', 'windows.psscan', 'windows.filescan', 'windows.vadinfo'],
    answer: 'windows.pstree',
    explanation:
      'windows.pstree בונה עץ הורה-בן שמקל לזהות קשרים חריגים כמו יישום Office שמפעיל PowerShell.',
  },
  {
    id: 'mem-process-dump-mcq',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מה המטרה של שיוך File Offset לכתובת פיזית (Physical Address) בחקירת זיכרון?',
    options: [
      'לזהות איזה תהליך באמת מיפה את המחרוזת לזיכרון שלו',
      'להפוך קובץ זיכרון של Windows לקובץ הפעלה Linux תקין',
      'למחוק לצמיתות את הזיכרון של התהליך החשוד מתוך קובץ הראיות',
      'לקבל גישה ישירה לסיסמאות הדומיין מתוך שרתי ה-DNS בארגון',
    ],
    option_notes: {
      'להפוך קובץ זיכרון של Windows לקובץ הפעלה Linux תקין':
        'מיפוי כתובות משמש לשיוך ראיות לתהליכים ולא להמרת פורמטי קבצי הרצה.',
      'למחוק לצמיתות את הזיכרון של התהליך החשוד מתוך קובץ הראיות':
        'בפורנזיקה שומרים על שלמות הראיות ואינם עורכים או מוחקים את קובץ ה-dump.',
      'לקבל גישה ישירה לסיסמאות הדומיין מתוך שרתי ה-DNS בארגון':
        'DNS אינו שומר סיסמאות דומיין, ומיפוי כתובות עוסק אך ורק בזיכרון המקומי שנאסף.',
    },
    answer: 'לזהות איזה תהליך באמת מיפה את המחרוזת לזיכרון שלו',
    explanation:
      'כשמוצאים מחרוזת חשודה באמצעות strings על קובץ dump גולמי, ה-File Offset לבדו לא אומר מי הבעלים שלה. המיפוי דרך windows.memmap מאמת איזה תהליך (PID) מחזיק אותה.',
  },
  {
    id: 'mem-dumping-concept',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Process Memory Dumping (למשל עם --dump)',
    answer: 'חילוץ הקוד או דפי הזיכרון של תהליך ספציפי מתוך ה-RAM לקובץ נפרד לניתוח סטטי',
    explanation:
      'לאחר זיהוי תהליך חשוד, חילוץ מרחב הזיכרון שלו מאפשר לחשב hash, להריץ YARA או לבצע ניתוח סטטי בסביבה מבודדת — גם אם הקובץ המקורי נמחק מהדיסק.',
  },

  // === ניתוח סטטי ומחרוזות ===
  {
    id: 'mem-strings-ascii-unicode',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'ניתוח סטטי ומחרוזות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'ASCII מול Unicode (UTF-16LE) בחילוץ מחרוזות (strings)',
    answer: 'ASCII משתמש בבית אחד לתו, ו-Windows שומרת מחרוזות רבות ב-UTF-16LE (שני בתים לתו)',
    explanation:
      'אם מריצים strings רק במצב ASCII על קובץ או זיכרון Windows, מפספסים נתיבים, URL ודגלי PowerShell רבים. תמיד צריך לבדוק גם ASCII וגם Unicode (UTF-16LE).',
  },
  {
    id: 'mem-file-carving',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'ניתוח סטטי ומחרוזות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'File Carving',
    answer: 'שחזור קבצים מתוך נתונים גולמיים לפי חתימות פתיחה/סיום (headers/footers) ללא מטא-דאטה',
    explanation:
      'שימושי כשטבלת הקבצים (MFT) אינה זמינה או כשהקובץ נמחק/יושב בזיכרון. לדוגמה, זיהוי חתימות של קובצי PE או מסמכים בתוך מרחב זיכרון או שטח לא מוקצה.',
  },
  {
    id: 'mem-static-analysis',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'ניתוח סטטי ומחרוזות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Static Malware Analysis',
    answer: 'ניתוח קובץ חשוד ללא הרצתו: hashes, מחרוזות, כותרות PE, ייבוא פונקציות וחתימות',
    explanation:
      'בניגוד לניתוח דינמי שבו מריצים את הקובץ בסנדבוקס, ניתוח סטטי בטוח ומהיר ונותן רמזים ראשוניים על יכולות הקובץ, כתובות רשת ו-strings חשודים.',
  },
  {
    id: 'mem-shared-vs-specific-mcq',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'ניתוח סטטי ומחרוזות',
    difficulty: 'hard',
    type: 'mcq',
    question: 'מצאת את שם הכלי "Mimikatz" כמחרוזת בזיכרון. מה המסקנה המקצועית המדויקת ביותר?',
    options: [
      'דרוש אימות הקשר — זו יכולה להיות חתימת EDR או טקסט בלוג',
      'הכלי בוודאות רץ והצליח לגנוב סיסמאות Domain Admin מהתחנה',
      'המחרוזת מוכיחה שמדובר בקובץ מערכת תקין של Microsoft Windows',
      'יש למחוק מיד את המחשב בלי לשמור ראיות או לבצע ניתוח תהליכים',
    ],
    option_notes: {
      'הכלי בוודאות רץ והצליח לגנוב סיסמאות Domain Admin מהתחנה':
        'מחרוזת בודדת אינה מוכיחה הרצה, ובוודאי לא הצלחת חילוץ סיסמאות; ייתכן שזה זיכרון של דפדפן, מסמך, לוג או מנוע AV.',
      'המחרוזת מוכיחה שמדובר בקובץ מערכת תקין של Microsoft Windows':
        'Mimikatz אינו כלי מערכת תקין, אך שמו מופיע גם בהקשרים הגנתיים כמו חתימות YARA/EDR.',
      'יש למחוק מיד את המחשב בלי לשמור ראיות או לבצע ניתוח תהליכים':
        'מחיקה מיידית בלי אימות משמידה ראיות חיוניות ומסתירה את הסיכון האמיתי.',
    },
    answer: 'דרוש אימות הקשר — זו יכולה להיות חתימת EDR או טקסט בלוג',
    explanation:
      'הבחנה בין Embedded Tool Strings לבין הוכחת הרצה בפועל היא יסוד מרכזי ב-DFIR: שמו של כלי עלול להופיע בזיכרון משותף, בהודעות אזהרה, בחתימות אבטחה או ב-buffer של דפדפן.',
  },
  {
    id: 'mem-shared-mem-trap',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'ניתוח סטטי ומחרוזות',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'Shared Memory מול Process-Specific Evidence',
    answer: 'ראיה בדף זיכרון משותף אינה מוכיחה שאותו תהליך ספציפי ביצע את הפעולה',
    explanation:
      'בזמן חקירת זיכרון צריך להבחין בין דפי DLL/מטמון משותפים בין תהליכים לבין Private Memory, ערימות (heap) או מחסניות (stack) ששייכות בלעדית לתהליך חשוד.',
  },

  // === כלי DFIR (KAPE, Zimmerman, YARA) ===
  {
    id: 'mem-kape',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'כלי DFIR (KAPE, Zimmerman, YARA)',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'KAPE (Kroll Artifact Parser and Extractor)',
    answer: 'כלי מהיר לאיסוף ארטיפקטים ממוקדים (Targets) ולעיבודם לפורמטים קריאים (Modules)',
    explanation:
      'במקום לבצע imaging של דיסק שלם של מאות ג׳יגה-בייט, KAPE אוסף תוך דקות את הקבצים הכי חשובים לחקירה (Event Logs, Registry, MFT, Prefetch, SRUM) ומריץ עליהם מנתחים אוטומטיים.',
  },
  {
    id: 'mem-mftecmd',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'כלי DFIR (KAPE, Zimmerman, YARA)',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'MFTECmd ($MFT)',
    answer: 'כלי מבית Eric Zimmerman שמנתח את טבלת הקבצים הראשית של NTFS ל-CSV',
    explanation:
      'באמצעות MFTECmd אפשר לחקור יצירה, שינוי, גישה, שמות ומיקומים של קבצים ב-NTFS כולל ראיות לקבצים שנמחקו והשוואת חותמות זמן $STANDARD_INFORMATION מול $FILE_NAME.',
  },
  {
    id: 'mem-srumecmd',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'כלי DFIR (KAPE, Zimmerman, YARA)',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'SrumECmd ו-SRUDB.dat (SRUM Analysis)',
    answer: 'מנתח את מסד נתוני SRUM לתיעוד שימוש של יישומים ב-CPU, זיכרון ותעבורת רשת לאורך זמן',
    explanation:
      'הקובץ SRUDB.dat (תחת System32\\sru) שומר עד כ-30–60 יום של סטטיסטיקות — גם אם הכלי כבר נמחק. מעולה לאיתור יישום ששלח כמויות חריגות של Bytes החוצה (Exfiltration).',
    details: {
      definition: 'System Resource Usage Monitor — מנגנון ניטור מובנה ב-Windows לשימוש משאבים לפי יישום ומשתמש.',
      investigate: 'חפש קפיצה ב-BytesSent עבור תהליכים לא שגרתיים או בינאריים מתיקיות משתמש.',
      tools: 'SrumECmd.exe, ESEDatabaseView, Timeline Explorer',
      mitre: 'Exfiltration / Execution',
      mistakes: 'לצפות ש-SRUM ירשום כל פקודה בזמן אמת — הנתונים נאספים במרווחים (לרוב כשעה).',
    },
  },
  {
    id: 'mem-regripper',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'כלי DFIR (KAPE, Zimmerman, YARA)',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'RegRipper',
    answer: 'כלי קוד פתוח שמריץ תוספים לחילוץ ממצאים פורנזיים מקובצי Registry Hives',
    explanation:
      'RegRipper מאפשר להפיק במהירות דוח טקסט מתוך SAM, SYSTEM, SOFTWARE או NTUSER.DAT — כולל מפתחות הפעלה אוטומטית (Run), חיבורי USB (USBSTOR) ומשתמשים אחרונים.',
  },
  {
    id: 'mem-sysinternals',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'כלי DFIR (KAPE, Zimmerman, YARA)',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Sysinternals Suite',
    answer: 'חבילת כלי אבחון רשמית של Microsoft הכוללת Process Explorer, Autoruns, Procmon ו-Strings',
    explanation:
      'שימושית במיוחד ב-Live Triage: Autoruns ממפה מנגנוני Persistence, Process Explorer מציג עץ תהליכים ו-handles/חתימות, ו-Procmon עוקב אחר גישה לקבצים, Registry ורשת בזמן אמת.',
  },
  {
    id: 'mem-yara',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'כלי DFIR (KAPE, Zimmerman, YARA)',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'YARA',
    answer: 'שפה וכלי לסיווג וזיהוי קבצים או זיכרון באמצעות חוקי תבניות (מחרוזות ותנאים לוגיים)',
    explanation:
      'חוקי YARA מאפשרים לצוד משפחות נוזקות או רכיבים משותפים על בסיס שילוב של מחרוזות טקסט, בתים הקסדצימליים ומטא-דאטה, גם כשחתימת ה-hash של הקובץ השתנתה.',
  },
  {
    id: 'mem-task-xml',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'כלי DFIR (KAPE, Zimmerman, YARA)',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מה הכי חשוב לבדוק כשמנתחים קובץ XML של משימה מתוזמנת (Scheduled Task)?',
    options: [
      'את הטריגר (Trigger), זהות המשתמש והפקודה (Exec)',
      'רק את גודל הקובץ בבתים ואת צבע האייקון של היישום המוגדר',
      'את מספר הקבוצות ב-AD שבהן חבר המנכ״ל בזמן התקנת המערכת',
      'רק את כתובת ה-MAC של כרטיס הרשת האלחוטי בתחנה המרוחקת',
    ],
    option_notes: {
      'רק את גודל הקובץ בבתים ואת צבע האייקון של היישום המוגדר':
        'גודל הקובץ או אייקון אינם אומרים דבר על מה שהמשימה מריצה ומתי.',
      'את מספר הקבוצות ב-AD שבהן חבר המנכ״ל בזמן התקנת המערכת':
        'מידע זה אינו נמצא בקובץ XML של משימה מתוזמנת בתחנה.',
      'רק את כתובת ה-MAC של כרטיס הרשת האלחוטי בתחנה המרוחקת':
        'קובץ XML של משימה מתוזמנת אינו מתעד כתובות MAC של תחנות אחרות.',
    },
    answer: 'את הטריגר (Trigger), זהות המשתמש והפקודה (Exec)',
    explanation:
      'בניתוח משימות מתוזמנות (תחת Windows\\System32\\Tasks), שילוב של UserId (למשל SYSTEM), מועד/טריגר ההרצה (Logon/Boot/Time), ו-Command/Arguments חושף האם מדובר בהתמדה לגיטימית או חשודה.',
  },
];
