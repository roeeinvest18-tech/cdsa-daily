import type { Card } from '../../types';

export const WINDOWS_INTERNALS_CARDS: Card[] = [
  // === תהליכים ו-Process Tree ===
  {
    id: 'wi-pid-ppid-reuse',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'מה ההבדל בין PID ל-Process GUID, ולמה חשוב להכיר PID Reuse?',
    answer: 'PID הוא מזהה זמני שממוחזר אחרי סגירת תהליך, ו-Process GUID ייחודי לכל הרצה',
    explanation:
      'מערכת Windows משתמשת שוב ב-PID פנוי לאחר שתהליך נסגר. לכן בחקירה לאורך זמן אסור לקשר אירועים רק לפי PID או PPID, אלא לפי Process GUID וזמן יצירת התהליך.',
    details: {
      definition: 'PID מזהה תהליך פעיל בלבד; Process GUID (למשל ב-Sysmon) הוא מזהה ייחודי גלובלית להרצה ספציפית.',
      howItWorks: 'בעת יצירת תהליך, הליבה מקצה PID זמין. עם סיום התהליך המספר חוזר למאגר ועלול להינתן לתהליך חדש לחלוטין.',
      investigate: 'אמת תמיד שזמן היצירה של תהליך האב קודם לזמן יצירת הבן, ובדוק ProcessGuid / ParentProcessGuid כשזמינים.',
      tools: 'Sysmon Event 1, Splunk/KQL, Volatility windows.pstree',
      mistakes: 'קישור שגוי בין תהליך זדוני לתהליך לגיטימי שקיבל את אותו PID מאוחר יותר.',
      related: ['Process Tree', 'Sysmon Event 1', 'Correlation'],
    },
  },
  {
    id: 'wi-process-tree-ancestry',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Process Tree / Ancestry',
    answer: 'מבנה היררכי שמציג מי הפעיל את מי — מתהליך אב (Parent) לתהליכי בן (Child)',
    explanation:
      'ניתוח שושלת תהליכים הוא כלי ליבה ב-SOC: הוא עוזר לזהות קשרים חריגים, כמו WINWORD.EXE שמפעיל cmd.exe או powershell.exe, לעומת היררכיה תקינה כמו explorer.exe שמפעיל אפליקציית משתמש.',
    details: {
      definition: 'ייצוג גרפי או טבלאי של קשרי הורה-בן בין תהליכים במערכת.',
      investigate: 'בדוק Image, CommandLine, User, Integrity Level וזמן יצירה לכל חוליה בשרשרת.',
      tools: 'Process Explorer, Sysmon, Volatility windows.pstree',
      mitre: 'Execution',
      mistakes: 'הסתמכות על שם התהליך בלבד בלי לבדוק את נתיב ההפעלה (Image) ואת תהליך האב.',
      related: ['PID vs Process GUID', 'LOLBins', 'Masquerading'],
    },
  },
  {
    id: 'wi-image-vs-cmdline',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Image vs. CommandLine (בתהליך Windows)',
    answer: 'Image הוא הנתיב המלא לקובץ ההרצה, ו-CommandLine כולל גם את הפרמטרים והדגלים',
    explanation:
      'בחקירה, שדה Image חושף התחזות מיקום (למשל svchost.exe מתוך Temp במקום System32), בעוד שדה CommandLine חושף את הפעולה עצמה, כמו סקריפטים, כתובות URL או דגלים חשודים.',
  },
  {
    id: 'wi-exec-context',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Process Execution Context',
    answer: 'הסביבה והזהות שבהן תהליך רץ: משתמש, הרשאות, Integrity Level, ו-Session',
    explanation:
      'אותה פקודה מקבלת משמעות אחרת לגמרי כשהיא רצה כ-SYSTEM מול משתמש רגיל. בחקירה חייבים להבין מי הפעיל את התהליך ובאילו הרשאות כדי להעריך השפעה.',
  },
  {
    id: 'wi-parent-child-mcq',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'mcq',
    question: 'איזה קשר הורה-בן הוא הנורמלי והצפוי ביותר במערכת Windows תקינה?',
    options: [
      'services.exe מפעיל svchost.exe',
      'winword.exe מפעיל powershell.exe עם דגל מוסתר',
      'notepad.exe מפעיל rundll32.exe מול כתובת חיצונית',
      'RuntimeBroker.exe מפעיל cmd.exe תחת הרשאות SYSTEM',
    ],
    option_notes: {
      'winword.exe מפעיל powershell.exe עם דגל מוסתר':
        'תהליך Office שמפעיל מעטפת פקודה הוא אינדיקטור קלאסי להרצת מאקרו או קובץ מסמך זדוני.',
      'notepad.exe מפעיל rundll32.exe מול כתובת חיצונית':
        'עורך טקסט אינו אמור להריץ קבצי DLL או לפתוח חיבורי רשת חיצוניים.',
      'RuntimeBroker.exe מפעיל cmd.exe תחת הרשאות SYSTEM':
        'RuntimeBroker מנהל הרשאות של אפליקציות משתמש ואינו מפעיל מעטפת פקודה בהרשאות מערכת.',
    },
    answer: 'services.exe מפעיל svchost.exe',
    explanation:
      'מנהל השירותים (services.exe) הוא האב התקין של svchost.exe מתוך System32. כל אב אחר ל-svchost.exe (או מיקום שגוי) מחייב חקירה מיידית.',
    details: {
      definition: 'תבנית אב-בן תקינה מאפשרת להבחין במהירות בין פעילות מערכת לאנומליה.',
      investigate: 'חפש svchost.exe שאביו אינו services.exe או שמורץ ללא דגל -k.',
      tools: 'Sysmon Event 1, Process Hacker, Volatility pstree',
      mitre: 'Defense Evasion / Execution',
      mistakes: 'סגירת התראה רק כי שם הקובץ נשמע לגיטימי.',
    },
  },
  {
    id: 'wi-winlogon-sihost',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'winlogon.exe ו-sihost.exe',
    answer: 'winlogon מנהל את סשן הכניסה והנעילה, ו-sihost את תשתיות הממשק של המשתמש',
    explanation:
      'winlogon.exe (תחת smss.exe) מטפל ב-Logon/Logoff ומפעיל את userinit.exe שמביא ל-explorer.exe. sihost.exe (Shell Infrastructure Host) מריץ רכיבי ממשק מודרניים כמו תפריט ההתחלה.',
  },
  {
    id: 'wi-explorer-runtimebroker',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'explorer.exe ו-RuntimeBroker.exe',
    answer: 'explorer הוא מעטפת שולחן העבודה של המשתמש, ו-RuntimeBroker מנהל הרשאות אפליקציות UWP',
    explanation:
      'כשהמשתמש פותח תוכנה מלחיצה כפולה, explorer.exe הוא לרוב תהליך האב. RuntimeBroker.exe פועל כמתווך הרשאות לאפליקציות Windows Store/UWP (לרוב תחת svchost.exe).',
  },
  {
    id: 'wi-svchost-services',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'services.exe ו-svchost.exe',
    answer: 'services.exe הוא ה-SCM שמנהל שירותים, ו-svchost.exe מארח שירותים שרצים מתוך DLL',
    explanation:
      'לכל מופע תקין של svchost.exe יש אב services.exe, נתיב ב-System32 (או SysWOW64), ופרמטר -k שמגדיר את קבוצת השירותים. אנומליה באחד מאלה מצביעה על התחזות (Masquerading).',
  },
  {
    id: 'wi-lsass-process',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'lsass.exe (Local Security Authority Subsystem Service)',
    answer: 'תהליך ליבה שמאמת משתמשים, אוכף מדיניות אבטחה ושומר אסימוני גישה בזיכרון',
    explanation:
      'בגלל ש-LSASS מחזיק חומרי אימות רגישים (כגון hashes ו-Kerberos tickets), הוא יעד מרכזי לתקיפות Credential Access. ניטור גישה חריגה אליו הוא קריטי ב-SOC.',
    details: {
      definition: 'רכיב מרכזי בתהליך האימות המקומי והדומייני של Windows.',
      investigate: 'חפש גישה חריגה ל-lsass.exe מתהליכים לא מוכרים (בדיקת GrantedAccess ו-CallTrace).',
      tools: 'Sysmon Event 10, Windows Defender Credential Guard, PPL',
      mitre: 'Credential Access',
      mistakes: 'התעלמות מכלי גישה לגיטימיים בלי לבנות baseline של המערכות המאושרות (AV/EDR).',
      related: ['Credential Dumping', 'Pass-the-Hash', 'LSASS Protection'],
    },
  },
  {
    id: 'wi-rundll32-lolbin',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'rundll32.exe, cmd.exe, powershell.exe ו-SystemSettingsAdminFlows.exe',
    answer: 'כלים מובנים ב-Windows (LOLBins/מערכת) שלגיטימיים לניהול אך מנוצלים לעיתים לרעה',
    explanation:
      'rundll32 מריץ פונקציות מתוך DLL, ו-SystemSettingsAdminFlows מריץ פעולות הגדרות מערכת בעלות הרשאה גבוהה. בחקירה בודקים ארגומנטים, אב והקשר ולא רק את שם הבינארי.',
    details: {
      definition: 'Living off the Land Binaries הם קבצי מערכת חתומים שתוקפים עשויים לנצל כדי להיטמע ברעש התקין.',
      investigate: 'בדוק נתיבי קבצים לא שגרתיים ב-CommandLine (כגון Temp או ProgramData) וחיבורי רשת חיצוניים.',
      tools: 'Sysmon Event 1 & 3, Windows Security 4688',
      mitre: 'Defense Evasion / Execution',
      mistakes: 'חסימה או התראה עיוורת על עצם קיום rundll32.exe בלי לבחון פרמטרים ותהליך אב.',
    },
  },
  {
    id: 'wi-process-impersonation',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'hard',
    type: 'mcq',
    question: 'מתי ניתן לחשוד בהתחזות תהליך (Process Impersonation / Masquerading) בזמן חקירה?',
    options: [
      'שם המוכר רץ מנתיב חריג או מאב לא מתאים',
      'התהליך מופיע עם חתימה דיגיטלית תקפה של Microsoft מ-System32',
      'התהליך נרשם בלוג פעמיים עם שני Process GUID שונים לאחר אתחול',
      'המשתמש הפעיל את notepad.exe בלחיצה כפולה מתוך explorer.exe',
    ],
    option_notes: {
      'התהליך מופיע עם חתימה דיגיטלית תקפה של Microsoft מ-System32':
        'חתימה תקפה ומיקום מערכת סטנדרטי מעידים לרוב על בינארי לגיטימי (אם כי עדיין בודקים CommandLine).',
      'התהליך נרשם בלוג פעמיים עם שני Process GUID שונים לאחר אתחול':
        'ריצה חוזרת לאחר אתחול המערכת עם GUID חדש היא התנהגות תקינה לחלוטין.',
      'המשתמש הפעיל את notepad.exe בלחיצה כפולה מתוך explorer.exe':
        'זוהי דוגמה קלאסית לקשר הורה-בן תקין ושגרתי של משתמש קצה.',
    },
    answer: 'שם המוכר רץ מנתיב חריג או מאב לא מתאים',
    explanation:
      'תוקפים נותנים לקובץ זדוני שם של תהליך מערכת (כגון svchost.exe או lsass.exe) כדי להטעות אנליסטים. בדיקת נתיב מלא (Image), אב (ParentImage) וחתימה דיגיטלית חושפת את ההתחזות.',
  },
  {
    id: 'wi-multi-host-creation',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'למה בודקים קורלציית זמני יצירת תהליכים (Process Creation Time) בין מספר תחנות?',
    answer: 'כדי לזהות התפשטות רוחבית, פריסה מתואמת או שלבים חוזרים של תקיפה ברשת',
    explanation:
      'כאשר אותו hash, שם שירות או דפוס CommandLine מופיע בהפרש של דקות בין שרתים ותחנות, השוואת זמנים מנורמלים ל-UTC עוזרת לבנות את סדר ההתפשטות ולמצוא את תחנת המקור (Patient Zero).',
  },

  // === הרשאות, Tokens ו-UAC ===
  {
    id: 'wi-access-tokens',
    topic: 'Windows Internals',
    subtopic: 'הרשאות, Tokens ו-UAC',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Access Tokens ו-Integrity Levels ב-Windows',
    answer: 'ה-Token נושא את הזהות וההרשאות של התהליך, ו-Integrity Level מגביל לאילו משאבים הוא ייגש',
    explanation:
      'לכל תהליך יש Access Token עם SID, קבוצות, ו-Privileges. רמות היושרה (Low, Medium, High, System) מונעות למשל מתהליך Medium (משתמש רגיל) לכתוב לזיכרון של תהליך High או System.',
    details: {
      definition: 'מנגנון הליבה לבקרת גישה ברמת המערכת של Windows.',
      howItWorks: 'בעת התחברות נוצר Token; כל תהליך שהמשתמש מפעיל יורש עותק ממנו. UAC מפצל Token של אדמין ל-Medium ו-High.',
      investigate: 'השווה Token / Integrity Level בלוגי יצירת תהליכים והרצת פקודות ניהוליות (whoami /all).',
      tools: 'whoami /all, Process Explorer, Windows Security Logs',
      mitre: 'Privilege Escalation',
      mistakes: 'להניח שמשתמש בקבוצת Administrators רץ תמיד בהרשאות High בכל תהליך.',
    },
  },
  {
    id: 'wi-service-accounts',
    topic: 'Windows Internals',
    subtopic: 'הרשאות, Tokens ו-UAC',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'SYSTEM / LocalSystem מול LocalService ו-NetworkService',
    answer: 'SYSTEM הוא בעל הרשאה מקומית מלאה; השניים האחרים מוגבלים יותר להפחתת נזק',
    explanation:
      'LocalService ו-NetworkService נועדו לשירותים שאינם צריכים גישה מלאה למחשב. ההבדל המרכזי ביניהם הוא ש-NetworkService יכול להזדהות ברשת כחשבון המחשב (MACHINE$).',
  },
  {
    id: 'wi-uac-fodhelper',
    topic: 'Windows Internals',
    subtopic: 'הרשאות, Tokens ו-UAC',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'UAC Bypass ושימוש חריג ב-DelegateExecute (כגון Fodhelper ברמה קונספטואלית)',
    answer: 'מנגנון שבו בינארי עם Auto-Elevate קורא מפתחות HKCU שבשליטת משתמש רגיל',
    explanation:
      'במערכת עם UAC, תהליכים מסוימים של Windows עולים אוטומטית להרשאות High בלי חלון אישור. שינוי זמני בנתיבי Registry תחת HKCU (כולל ערך DelegateExecute) עלול לגרום להם להפעיל קוד שרירותי באותן הרשאות גבוהות.',
    details: {
      definition: 'ניצול התנהגות Auto-Elevate של תוכניות מערכת כדי לעקוף את אישור ה-UAC עבור משתמש שכבר נמצא בקבוצת Administrators.',
      howItWorks: 'תהליך עם הרשאה גבוהה פונה למפתח HKCU שהמשתמש יכול לערוך כדי למצוא פקודה להרצה.',
      investigate: 'חפש כתיבה ל-HKCU\\Software\\Classes\\ms-settings או מפתחות DelegateExecute ואחריה השקה של מעטפת בהרשאת High.',
      tools: 'Sysmon Event 12/13 (Registry) + Event 1 (Process)',
      mitre: 'Privilege Escalation / Defense Evasion',
      mistakes: 'לסווג UAC Bypass כ-Remote Exploit — הוא דורש שהתוקף כבר יפעל כמשתמש מקומי עם השתייכות ל-Administrators.',
    },
  },
  {
    id: 'wi-uac-mcq',
    topic: 'Windows Internals',
    subtopic: 'הרשאות, Tokens ו-UAC',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מה ההבדל המהותי בין ענפי ה-Registry המרכזיים HKLM ל-HKCU?',
    options: [
      'HKLM חל על כל המחשב, ו-HKCU רק על המשתמש הפעיל',
      'HKLM מנוהל בלעדית על ידי ה-Domain Controller, ו-HKCU נשמר בענן בלבד',
      'HKLM מיועד רק ללוגים של אבטחה, ו-HKCU מיועד לקובצי תצורה זמניים בלבד',
      'HKLM ניתן לעריכה על ידי כל משתמש רגיל, ו-HKCU נעול להרשאות SYSTEM בלבד',
    ],
    option_notes: {
      'HKLM מנוהל בלעדית על ידי ה-Domain Controller, ו-HKCU נשמר בענן בלבד':
        'שני הענפים הם מקומיים בתחנה (HKCU נטען מתוך NTUSER.DAT בפרופיל המשתמש).',
      'HKLM מיועד רק ללוגים של אבטחה, ו-HKCU מיועד לקובצי תצורה זמניים בלבד':
        'לוגים של אבטחה נשמרים בקובצי EVTX, לא בענפי Registry.',
      'HKLM ניתן לעריכה על ידי כל משתמש רגיל, ו-HKCU נעול להרשאות SYSTEM בלבד':
        'ההיפך הוא הנכון: HKLM דורש לרוב הרשאות ניהול, בעוד HKCU ניתן לעריכה על ידי המשתמש עצמו.',
    },
    answer: 'HKLM חל על כל המחשב, ו-HKCU רק על המשתמש הפעיל',
    explanation:
      'מסיבה זו, שינוי ב-HKLM דורש לרוב הרשאות מנהל ומשפיע על כלל המשתמשים בתחנה (Persistence רחבה), בעוד התאמות תחת HKCU זמינות למשתמש הרגיל בלבד.',
  },
  {
    id: 'wi-wow64',
    topic: 'Windows Internals',
    subtopic: 'הרשאות, Tokens ו-UAC',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'WOW64 — ההבדל בין System32 ל-SysWOW64',
    answer: 'System32 מכיל קבצים של 64-bit, ו-SysWOW64 מכיל קבצים של 32-bit לצורך תאימות',
    explanation:
      'זה אחד המלכודות הקלאסיות ב-Windows: מסיבות היסטוריות, השם הפוך ממה שמצפים. תהליך 32-bit שמנסה לגשת ל-System32 מופנה אוטומטית על ידי WOW64 ל-SysWOW64.',
  },

  // === שירותים, Named Pipes ו-ADMIN$ ===
  {
    id: 'wi-scm-services',
    topic: 'Windows Internals',
    subtopic: 'שירותים, Named Pipes ו-ADMIN$',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'SCM (Service Control Manager) ו-ImagePath',
    answer: 'SCM מנהל שירותי Windows, ו-ImagePath הוא הנתיב והפקודה שהשירות מריץ בעלייתו',
    explanation:
      'הגדרות השירותים נשמרות תחת HKLM\\SYSTEM\\CurrentControlSet\\Services. בעת חקירת התמדה (Persistence), בודקים תמיד את ImagePath ואת סוג ההפעלה (Start Type) כמו Automatic או Demand.',
    details: {
      definition: 'רכיב מערכת האחראי על רישום, הפעלה ועצירה של Windows Services.',
      howItWorks: 'בעליית המערכת (או לפי דרישה), services.exe קורא את הגדרת Start ו-ImagePath ומפעיל את השירות.',
      investigate: 'בדוק Event 7045 (System) / 4697 (Security) והשווה ImagePath מול נתיבים חשודים או פקודות cmd/powershell.',
      tools: 'sc qc, PowerShell Get-Service, Autoruns, Event Viewer',
      mitre: 'Persistence / Privilege Escalation',
      mistakes: 'בדיקת שם השירות בלבד במקום הנתיב המלא ב-ImagePath והרשאות השירות.',
    },
  },
  {
    id: 'wi-service-start-types',
    topic: 'Windows Internals',
    subtopic: 'שירותים, Named Pipes ו-ADMIN$',
    difficulty: 'medium',
    type: 'mcq',
    question: 'איזה ערך ב-Registry (Start) מגדיר שירות שמופעל אוטומטית בכל אתחול של המערכת?',
    options: [
      '2 (Automatic)',
      '3 (Manual / Demand Start)',
      '4 (Disabled — כבוי לחלוטין)',
      '5 (Archive Only — לא קיים במערכת)',
    ],
    option_notes: {
      '3 (Manual / Demand Start)':
        'ערך 3 מגדיר הפעלה ידנית לפי דרישה בלבד, ולא הפעלה אוטומטית באתחול.',
      '4 (Disabled — כבוי לחלוטין)':
        'ערך 4 משבית את השירות לחלוטין ומונע את הפעלתו.',
      '5 (Archive Only — לא קיים במערכת)':
        'אין סוג הפעלה כזה ב-Windows Service Control Manager.',
    },
    answer: '2 (Automatic)',
    explanation:
      '0=Boot, 1=System (מנהלי התקן), 2=Automatic (עלייה בכל אתחול), 3=Manual, 4=Disabled. שירות זדוני שמיועד להתמדה מוגדר פעמים רבות כ-2 (Automatic) ותחת LocalSystem.',
  },
  {
    id: 'wi-admin-share',
    topic: 'Windows Internals',
    subtopic: 'שירותים, Named Pipes ו-ADMIN$',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'ADMIN$ Share',
    answer: 'שיתוף מנהלי נסתר ב-SMB המצביע לתיקיית מערכת ההפעלה (C:\\Windows)',
    explanation:
      'מנהלי מערכת (וכלי ניהול/תנועה רוחבית כמו PsExec) משתמשים ב-ADMIN$ כדי להעתיק קבצים לתחנות מרוחקות דרך פורט 445. גישה אליו מתועדת באירועי Security 5140 ו-5145.',
  },
  {
    id: 'wi-named-pipes',
    topic: 'Windows Internals',
    subtopic: 'שירותים, Named Pipes ו-ADMIN$',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Named Pipes ב-Windows',
    answer: 'ערוץ תקשורת בין תהליכים (IPC) מקומי או מרוחק על גבי SMB (פורט 445)',
    explanation:
      'Named Pipes משמשים באופן תקין על ידי שירותי מערכת, אך כלים זדוניים ותנועה רוחבית משתמשים בהם לפיקוד או העברת מידע בין תהליכים. ב-Sysmon מנטרים יצירה וחיבור ב-Event 17 ו-18.',
  },

  // === זיכרון תהליכים והזרקה ===
  {
    id: 'wi-virt-phys-mem',
    topic: 'Windows Internals',
    subtopic: 'זיכרון תהליכים והזרקה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Virtual Memory מול Physical Memory ו-VAD (Virtual Address Descriptor)',
    answer: 'כל תהליך רואה מרחב כתובות וירטואלי נפרד; VAD מתאר את האזורים והרשאותיהם בזיכרון',
    explanation:
      'מערכת ההפעלה ממפה כתובות וירטואליות לזיכרון הפיזי (RAM) או לקובץ הדפדוף. בחקירת זיכרון, עץ ה-VAD חושף אזורים פרטיים עם הרשאות הרצה לא שגרתיות (למשל ללא קובץ מגבה בדיסק).',
    details: {
      definition: 'VAD הוא מבנה נתונים בליבת Windows שממפה טווחי זיכרון וירטואליים והרשאות גישה (Read/Write/Execute) לכל תהליך.',
      investigate: 'חפש אזורי Private Memory עם הגנת PAGE_EXECUTE_READWRITE שאינם מקושרים לקובץ DLL חוקי.',
      tools: 'Volatility windows.vadinfo, Process Hacker / System Informer',
      mitre: 'Defense Evasion / Execution',
      mistakes: 'לצפות שכתובת וירטואלית זהה תהיה אותו תוכן בשני תהליכים שונים.',
    },
  },
  {
    id: 'wi-handles-offsets-shared',
    topic: 'Windows Internals',
    subtopic: 'זיכרון תהליכים והזרקה',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'Memory Handles, Memory Offsets ו-Shared Memory Pages',
    answer: 'Handle הוא מצביע מאובטח למשאב, Offset הוא מיקום יחסי, ו-Shared Page משותף בין תהליכים',
    explanation:
      'דפי זיכרון של קובצי DLL מערכת (כגון kernel32.dll) משותפים לעיתים בין תהליכים לחיסכון ב-RAM. לכן מציאת מחרוזת בדף משותף אינה מוכיחה בהכרח שאותו תהליך ספציפי השתמש בה.',
  },
  {
    id: 'wi-rwx-in-memory',
    topic: 'Windows Internals',
    subtopic: 'זיכרון תהליכים והזרקה',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'Executable Memory Permissions (RWX) ומושגי VirtualAlloc / Marshal.Copy',
    answer: 'מנגנוני הקצאה והעתקה לזיכרון המאפשרים להריץ קוד ישירות מ-RAM ללא כתיבה לדיסק',
    explanation:
      'לצורך הגנה, אזורי נתונים אמורים להיות קריאה/כתיבה (RW) ואזורי קוד קריאה/הרצה (RX). שילוב PAGE_EXECUTE_READWRITE (RWX) בתהליך סקריפט או אפליקציה משרדית הוא אינדיקציה חזקה לבדיקת הזרקת קוד או ביצוע בזיכרון.',
    details: {
      definition: 'עקרון הגנתי המבוסס על הפרדת זיכרון נתונים מזיכרון קוד (W^X).',
      howItWorks: 'מטענים בזיכרון מקצים אזור (קונספטואלית דרך API כמו VirtualAlloc), מעתיקים אליו בתים (כמו Marshal.Copy ב-.NET) ומעניקים הרשאת הרצה.',
      investigate: 'אמת הרשאות הגנה של אזורי VAD ובדוק חריגות בסקריפטים/תהליכי מערכת לא צפויים.',
      tools: 'Volatility vadinfo, malfind, EDR memory telemetry',
      mitre: 'Defense Evasion / Execution',
      mistakes: 'לסמן כל JIT compiler (כמו דפדפנים או .NET runtime תקין) כהזרקה זדונית בלי בדיקת הקשר.',
    },
  },
  {
    id: 'wi-granted-access-injection',
    topic: 'Windows Internals',
    subtopic: 'זיכרון תהליכים והזרקה',
    difficulty: 'medium',
    type: 'mcq',
    question: 'איזה שדה ב-Sysmon Event 10 (ProcessAccess) מציין אילו הרשאות ביקש תהליך המקור על תהליך היעד?',
    options: [
      'GrantedAccess',
      'ParentCommandLine',
      'SignatureStatus',
      'DestinationPortName',
    ],
    option_notes: {
      'ParentCommandLine':
        'שדה זה מופיע ב-Event 1 ומתאר את פקודת תהליך האב, לא הרשאות גישה לזיכרון.',
      'SignatureStatus':
        'שדה חתימה דיגיטלית שאינו מתאר מסכת הרשאות גישה לתהליך יעד.',
      'DestinationPortName':
        'שדה של Sysmon Event 3 המתאר תעבורת רשת, לא גישה לתהליך מקומי.',
    },
    answer: 'GrantedAccess',
    explanation:
      'השדה GrantedAccess מציג מסכת הרשאות (bitmask) שהוענקה לתהליך הפונה (SourceImage) מול תהליך היעד (TargetImage), למשל בעת פתיחת handle ל-lsass.exe.',
  },
  {
    id: 'wi-create-remote-thread-fill',
    topic: 'Windows Internals',
    subtopic: 'זיכרון תהליכים והזרקה',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את שם אירוע Sysmon שמנטר יצירת Thread בתהליך מרוחק (Process Injection):',
    code_snippet: 'Sysmon Event ID ___ — CreateRemoteThread (SourceImage → TargetImage)',
    chips: ['8', '1', '3', '11'],
    answer: '8',
    explanation:
      'Sysmon Event ID 8 מתעד כאשר תהליך אחד (Source) מפעיל Thread בתוך תהליך אחר (Target). זוהי אינדיקציה מרכזית לחקירת הזרקת קוד (Process Injection).',
  },
  {
    id: 'wi-dll-masquerading',
    topic: 'Windows Internals',
    subtopic: 'זיכרון תהליכים והזרקה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'DLL Execution ו-DLL Masquerading',
    answer: 'הרצת קוד מתוך ספרייה דינמית (DLL), לעיתים תחת שם או סיומת שמטעים אנליסטים',
    explanation:
      'קבצי DLL אינם רצים לבדם אלא נטענים על ידי תהליך מארח (כמו rundll32.exe או svchost.exe). ב-DLL Masquerading משתמשים בשם דומה לספריית מערכת או במיקום לא צפוי כדי לעקוף בדיקה שטחית.',
  },
];
