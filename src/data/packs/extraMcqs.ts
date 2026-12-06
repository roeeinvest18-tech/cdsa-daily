import type { Card } from '../../types';

export const EXTRA_MCQ_CARDS: Card[] = [
  // === Active Directory Attacks (4 new MCQs) ===
  {
    id: 'mcq-ad-tgt-vs-tgs',
    topic: 'Active Directory Attacks',
    subtopic: 'Kerberos (Kerberoasting & AS-REP)',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'מה ההבדל המרכזי בין Event ID 4768 ל-Event ID 4769 בלוגי ה-Domain Controller?',
    options: [
      '4768 הוא בקשת TGT, ו-4769 הוא בקשת TGS לשירות',
      '4768 מתעד כישלון אימות NTLM, ו-4769 מתעד התחברות מוצלחת ל-RDP',
      '4768 מתעד בקשת כרטיס לשירות (TGS), ו-4769 מתעד בקשת TGT ראשונית',
      '4768 נרשם בעת מחיקת משתמש ב-AD, ו-4769 בעת הוספתו לקבוצה',
    ],
    option_notes: {
      '4768 מתעד כישלון אימות NTLM, ו-4769 מתעד התחברות מוצלחת ל-RDP':
        'אימות NTLM מתועד ב-Event 4776 והתחברות RDP מוצלחת ב-Event 4624 (LogonType 10); שניהם אינם Kerberos 4768/4769.',
      '4768 מתעד בקשת כרטיס לשירות (TGS), ו-4769 מתעד בקשת TGT ראשונית':
        'הסדר הפוך: קודם מקבלים TGT מה-AS (4768), ורק אחר כך משתמשים בו כדי לבקש Service Ticket מה-TGS (4769).',
      '4768 נרשם בעת מחיקת משתמש ב-AD, ו-4769 בעת הוספתו לקבוצה':
        'הוספת משתמש לקבוצה היא 4728/4732; אירועי 4768 ו-4769 עוסקים בהנפקת כרטיסי Kerberos.',
    },
    answer: '4768 הוא בקשת TGT, ו-4769 הוא בקשת TGS לשירות',
    explanation:
      '4768 הוא שלב ה-AS-REQ (קבלת "צמיד הכניסה" TGT), ולכן מזהים בו AS-REP Roasting (PreAuthType=0). 4769 הוא שלב ה-TGS-REQ (בקשת כרטיס לשירות ספציפי עם SPN), ולכן מזהים בו Kerberoasting (RC4 0x17).',
  },
  {
    id: 'mcq-ad-kerb-why-rc4',
    topic: 'Active Directory Attacks',
    subtopic: 'Kerberos (Kerberoasting & AS-REP)',
    difficulty: 'hard',
    type: 'mcq',
    question:
      'למה תוקף שמבצע Kerberoasting מבקש כרטיס TGS עם הצפנת RC4 (0x17) ולא AES256 (0x12)?',
    options: [
      'RC4 חלשה ומהירה לפיצוח אופליין מ-AES256 המודרנית',
      'RC4 עוקפת את הצורך של המשתמש להיות מחובר ל-Active Directory',
      'AES256 מתעדת התראת נעילת חשבון ב-4625 ו-RC4 אינה נרשמת כלל',
      'RC4 חושפת את סיסמת ה-krbtgt המלאה ישירות בתוך תעודת ה-TGS',
    ],
    option_notes: {
      'RC4 עוקפת את הצורך של המשתמש להיות מחובר ל-Active Directory':
        'בכל סוג הצפנה עדיין נדרש חשבון משתמש תקין בדומיין כדי לבקש TGS מה-KDC.',
      'AES256 מתעדת התראת נעילת חשבון ב-4625 ו-RC4 אינה נרשמת כלל':
        'בקשות TGS מוצלחות נרשמות ב-4769 ללא קשר לאלגוריתם — דווקא RC4 (0x17) בולטת בלוגים כי מערכות מודרניות מעדיפות AES.',
      'RC4 חושפת את סיסמת ה-krbtgt המלאה ישירות בתוך תעודת ה-TGS':
        'תעודת TGS מוצפנת במפתח של חשבון השירות המבוקש (SPN), לא במפתח krbtgt (שמצפין את ה-TGT).',
    },
    answer: 'RC4 חלשה ומהירה לפיצוח אופליין מ-AES256 המודרנית',
    explanation:
      'כרטיס TGS מוצפן ב-RC4 (0x17) מאפשר לכלים כמו Hashcat לנסות מיליארדי סיסמאות בשנייה על כרטיס מסך — מהיר פי כמה מפיצוח AES256 (0x12).',
  },
  {
    id: 'mcq-ad-bloodhound-logs',
    topic: 'Active Directory Attacks',
    subtopic: 'DCSync, ADCS & GPO',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'משתמש רגיל מתחיל להריץ BloodHound (SharpHound) מתחנת העבודה שלו לאיסוף מידע על הדומיין. מה נראה בלוגים?',
    options: [
      'זינוק בשאילתות LDAP וגישות SMB (5140) לתחנות ושרתים',
      'מחיקה אוטומטית של יומן האבטחה בכל תחנות הרשת (1102)',
      'התקנת שירותי Windows חדשים (7045) בכל מחשב בדומיין',
      'קריאת זיכרון של תהליך lsass.exe על גבי ה-Domain Controller',
    ],
    option_notes: {
      'מחיקה אוטומטית של יומן האבטחה בכל תחנות הרשת (1102)':
        'BloodHound הוא כלי איסוף מידע (Enumeration) בלבד ואינו מוחק לוגים במחשבים.',
      'התקנת שירותי Windows חדשים (7045) בכל מחשב בדומיין':
        'התקנת שירות 7045 קורה בהפעלה מרחוק כמו PsExec — איסוף של BloodHound רק קורא הרשאות וחיבורים.',
      'קריאת זיכרון של תהליך lsass.exe על גבי ה-Domain Controller':
        'קריאת LSASS היא שלב גניבת סיסמאות (Credential Dumping), לא סריקת BloodHound.',
    },
    answer: 'זינוק בשאילתות LDAP וגישות SMB (5140) לתחנות ושרתים',
    explanation:
      'BloodHound ממפה את הדומיין דרך המון בקשות LDAP ל-DC כדי לקרוא קבוצות והרשאות, וגם פונה ב-SMB/RPC לתחנות כדי לבדוק מי מחובר ומי Local Admin.',
  },
  {
    id: 'mcq-ad-pth-vs-kerberos',
    topic: 'Active Directory Attacks',
    subtopic: 'NTLM, PtH & Spraying',
    difficulty: 'hard',
    type: 'mcq',
    question:
      'מה הסימן בלוגים המבדיל בין חיבור Pass-the-Hash לבין התחברות Kerberos רגילה ברשת הארגונית?',
    options: [
      '4624 Type 3 עם NtLmSsp וללא 4768/4769 קודם',
      'אירוע 4624 Type 2 עם מנגנון Kerberos ובקשת TGT ב-4768',
      'אירוע 4720 ליצירת משתמש מיד אחרי התחברות RDP ב-Type 10',
      'אירוע 4886 בשרת התעודות הכולל בקשה לתבנית מחשב תקינה',
    ],
    option_notes: {
      'אירוע 4624 Type 2 עם מנגנון Kerberos ובקשת TGT ב-4768':
        'Logon Type 2 הוא התחברות מקומית פיזית עם Kerberos רגיל — לא תנועה רוחבית של Pass-the-Hash.',
      'אירוע 4720 ליצירת משתמש מיד אחרי התחברות RDP ב-Type 10':
        'יצירת משתמש לאחר RDP מצביעה על Persistence אחרי כניסה, אך אינה מאפיינת Pass-the-Hash דווקא.',
      'אירוע 4886 בשרת התעודות הכולל בקשה לתבנית מחשב תקינה':
        'Event 4886 שייך לשירות התעודות (ADCS), לא לאימות NTLM של Pass-the-Hash.',
    },
    answer: '4624 Type 3 עם NtLmSsp וללא 4768/4769 קודם',
    explanation:
      'בדומיין Windows תקין, חיבור בין מכונות משתמש ב-Kerberos (שמשאיר 4768/4769). כשרואים חיבור רשת (Type 3) שעוקף את ה-DC ומשתמש ב-NTLM / NtLmSsp (ובנוסף 4776), זה דגל אדום חזק ל-Pass-the-Hash.',
  },

  // === Windows Event IDs & Sysmon (3 new MCQs) ===
  {
    id: 'mcq-win-4624-vs-4648',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'תרגול וחקירה (Triage)',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'מה ההבדל בין Event ID 4624 לבין Event ID 4648 בעת חקירת תנועה רוחבית?',
    options: [
      '4624 נרשם ביעד כהצלחה, ו-4648 במקור בעת Runas',
      '4624 נרשם ככישלון אימות, ו-4648 נרשם כשהמשתמש מתנתק',
      '4624 מתעד יצירת משימה מתוזמנת, ו-4648 מתעד התקנת שירות',
      '4624 מופיע רק ב-Sysmon, ו-4648 מופיע רק בלוגי Linux',
    ],
    option_notes: {
      '4624 נרשם ככישלון אימות, ו-4648 נרשם כשהמשתמש מתנתק':
        'כישלון אימות הוא 4625 והתנתקות היא 4634; שניהם אינם 4624 או 4648.',
      '4624 מתעד יצירת משימה מתוזמנת, ו-4648 מתעד התקנת שירות':
        'יצירת משימה מתוזמנת היא 4698 והתקנת שירות היא 7045/4697.',
      '4624 מופיע רק ב-Sysmon, ו-4648 מופיע רק בלוגי Linux':
        'שני האירועים הם אירועי Security Log של Windows ולא של Sysmon או Linux.',
    },
    answer: '4624 נרשם ביעד כהצלחה, ו-4648 במקור בעת Runas',
    explanation:
      'Event 4648 מתעד על מכונת המקור שמשתמש ניסה להזין הרשאות של חשבון אחר (Explicit Credentials / runas). Event 4624 מתעד במכונת היעד שההתחברות הצליחה בפועל.',
  },
  {
    id: 'mcq-win-sysmon-2-vs-11',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Sysmon Event IDs',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'תוקף הוריד נוזקה לתיקיית Temp ושינה לה את תאריך היצירה לשנת 2019 כדי להסתתר. באילו שני Sysmon IDs נראה זאת?',
    options: [
      'ID 11 (יצירת קובץ) ו-ID 2 (שינוי זמן קובץ)',
      'ID 1 (יצירת תהליך) ו-ID 10 (גישת זיכרון ל-lsass.exe)',
      'ID 3 (חיבור רשת) ו-ID 22 (שאילתת DNS של תהליך)',
      'ID 12 (יצירת רג׳יסטרי) ו-ID 17 (יצירת Named Pipe)',
    ],
    option_notes: {
      'ID 1 (יצירת תהליך) ו-ID 10 (גישת זיכרון ל-lsass.exe)':
        'ID 1 ו-ID 10 עוקבים אחרי תהליכים וזיכרון, לא אחרי כתיבת קבצים ושינוי תאריכים בדיסק.',
      'ID 3 (חיבור רשת) ו-ID 22 (שאילתת DNS של תהליך)':
        'ID 3 ו-ID 22 עוקבים אחרי תקשורת רשת ו-DNS ולא אחרי שינוי תאריכי קבצים.',
      'ID 12 (יצירת רג׳יסטרי) ו-ID 17 (יצירת Named Pipe)':
        'ID 12 עוקב אחרי Registry ו-ID 17 אחרי Named Pipes, ללא קשר לשינוי חותמת זמן.',
    },
    answer: 'ID 11 (יצירת קובץ) ו-ID 2 (שינוי זמן קובץ)',
    explanation:
      'Sysmon ID 11 תיעד את יצירת הקובץ בזמן האמת, ו-Sysmon ID 2 תיעד את הפעולה החשודה של החזרת זמן היצירה אחורה (PreviousCreationUtcTime לעומת CreationUtcTime).',
  },
  {
    id: 'mcq-win-4104-vs-4103',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'תרגול וחקירה (Triage)',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'מדוע Event ID 4104 (Script Block Logging) חשוב במיוחד בזיהוי פקודות PowerShell מוצפנות?',
    options: [
      'מתעד את תוכן הסקריפט המפוענח כפי שרץ בזיכרון PowerShell',
      'שומר אוטומטית את ה-PCAP המלא של כל תעבורת ה-HTTP היוצאת',
      'מתעד רק את קודי השגיאה של ניסיונות התחברות שנכשלו ב-AD',
      'חוסם אוטומטית הרצה של כל קובץ עם סיומת ps1 בתחנת הקצה',
    ],
    option_notes: {
      'שומר אוטומטית את ה-PCAP המלא של כל תעבורת ה-HTTP היוצאת':
        'Event 4104 שייך ללוג PowerShell ואינו לוכד חבילות רשת PCAP.',
      'מתעד רק את קודי השגיאה של ניסיונות התחברות שנכשלו ב-AD':
        'קודי שגיאה של כשלונות התחברות מתועדים ב-Event ID 4625 ולא ב-4104.',
      'חוסם אוטומטית הרצה של כל קובץ עם סיומת ps1 בתחנת הקצה':
        '4104 הוא מנגנון תיעוד (Logging) בלבד; חסימת סקריפטים נעשית ב-ExecutionPolicy / AppLocker / EDR.',
    },
    answer: 'מתעד את תוכן הסקריפט המפוענח כפי שרץ בזיכרון PowerShell',
    explanation:
      'גם אם התוקף מריץ פקודת Base64 או שרשרת ערפול (Obfuscation), המנוע של PowerShell מפענח אותה לפני הביצוע ורושם את הקוד הגלוי ב-ScriptBlockText של Event 4104.',
  },

  // === Splunk SPL & KQL (3 new MCQs) ===
  {
    id: 'mcq-spl-values-vs-dc',
    topic: 'Splunk SPL & KQL',
    subtopic: 'פקודות SPL בסיסיות',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'מה ההבדל בין הפונקציות values(ip) לבין dc(ip) בתוך פקודת stats ב-Splunk?',
    options: [
      'values מציגה רשימת ערכים, ו-dc סופרת ייחודיים',
      'values סופרת את מספר השורות הכללי, ו-dc ממיינת בסדר יורד',
      'values מוחקת אירועים מהאינדקס, ו-dc מחלצת דומיין ב-Regex',
      'values עובדת רק על מספרים שלמים, ו-dc עובדת רק על זמנים',
    ],
    option_notes: {
      'values סופרת את מספר השורות הכללי, ו-dc ממיינת בסדר יורד':
        'ספירת שורות כללית היא count, ומיון יורד מתבצע עם sort -.',
      'values מוחקת אירועים מהאינדקס, ו-dc מחלצת דומיין ב-Regex':
        'חיפושי SPL אינם מוחקים נתונים מהאינדקס, וחילוץ Regex נעשה בפקודת rex.',
      'values עובדת רק על מספרים שלמים, ו-dc עובדת רק על זמנים':
        'שתי הפונקציות פועלות על כל סוגי השדות (מחרוזות, כתובות IP ומספרים).',
    },
    answer: 'values מציגה רשימת ערכים, ו-dc סופרת ייחודיים',
    explanation:
      'כשרוצים לדעת *כמה* משתמשים או כתובות ייחודיות היו (למשל סף של >10), משתמשים ב-dc(). כשרוצים לראות בפועל *אילו* ערכים היו ברשימה, משתמשים ב-values().',
  },
  {
    id: 'mcq-spl-dedup-vs-stats',
    topic: 'Splunk SPL & KQL',
    subtopic: 'שאילתות ציד ב-Splunk',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'מתי ב-Splunk עדיף להשתמש ב-stats count by src_ip ולא ב-dedup src_ip?',
    options: [
      'כשצריך למדוד נפח חזרות לכל IP, ולא רק דוגמה אחת',
      'כשרוצים להציג את הלוג הגולמי המלא כולל שורות כפולות זהות',
      'כשרוצים לחסום את כתובת ה-IP ישירות מתוך ממשק החיפוש',
      'כשהאינדקס מכיל לוגים של מערכות Linux בלבד ולא Windows',
    ],
    option_notes: {
      'כשרוצים להציג את הלוג הגולמי המלא כולל שורות כפולות זהות':
        'הן dedup והן stats מצמצמות שורות כפולות; לשורות גולמיות לא משתמשים באף אחת מהן.',
      'כשרוצים לחסום את כתובת ה-IP ישירות מתוך ממשק החיפוש':
        'פקודות חיפוש ב-SPL מנתחות לוגים בלבד ואינן מבצעות חסימה ב-Firewall.',
      'כשהאינדקס מכיל לוגים של מערכות Linux בלבד ולא Windows':
        'הבחירה בין dedup ל-stats תלויה בשאלה האנליטית, לא במערכת ההפעלה.',
    },
    answer: 'כשצריך למדוד נפח חזרות לכל IP, ולא רק דוגמה אחת',
    explanation:
      'dedup משאירה דוגמה אחת מכל ערך וזורקת את השאר, ולכן לא תדע אם IP נכשל פעם אחת או 5,000 פעם. stats count סופרת את הנפח המדויק.',
  },
  {
    id: 'mcq-kql-summarize-vs-project',
    topic: 'Splunk SPL & KQL',
    subtopic: 'Elastic & Sentinel KQL',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'בשאילתת Sentinel KQL, איזו פקודה בוחרת אילו עמודות להציג (בדומה ל-table ב-Splunk) ולא מסכמת שורות?',
    options: [
      'project — בחירה וסידור של עמודות קיימות לתצוגה',
      'summarize — קיבוץ שורות וחישוב ספירה או ממוצע לפי קבוצה',
      'ago — חישוב חותמת זמן יחסית לאחור מהזמן הנוכחי',
      'mv-expand — פיצול שדה דינמי בעל מערך לשורות מרובות',
    ],
    option_notes: {
      'summarize — קיבוץ שורות וחישוב ספירה או ממוצע לפי קבוצה':
        'summarize דומה ל-stats ב-Splunk ומצמצמת שורות לקבוצות אגרגציה.',
      'ago — חישוב חותמת זמן יחסית לאחור מהזמן הנוכחי':
        'ago(24h) משמשת בתנאי where להגבלת טווח הזמן, לא לבחירת עמודות.',
      'mv-expand — פיצול שדה דינמי בעל מערך לשורות מרובות':
        'mv-expand דומה ל-mvexpand ב-Splunk ומרחיבה מערכים לשורות נפרדות.',
    },
    answer: 'project — בחירה וסידור של עמודות קיימות לתצוגה',
    explanation:
      'ב-Kusto KQL הפקודה project בוחרת עמודות (כמו table ב-SPL), בעוד summarize מבצעת אגרגציה (כמו stats ב-SPL).',
  },

  // === DFIR & Velociraptor (3 new MCQs) ===
  {
    id: 'mcq-dfir-shimcache-vs-prefetch',
    topic: 'DFIR & Velociraptor',
    subtopic: 'ארטיפקטים פורנזיים',
    difficulty: 'hard',
    type: 'mcq',
    question:
      'מה ההבדל המרכזי בין Shimcache לבין Prefetch כהוכחה לכך שתוכנה אכן הורצה ב-Windows?',
    options: [
      'Prefetch מוכיח הרצה; Shimcache מתעד גם קובץ שנצפה',
      'Shimcache שומר צילום מסך של התוכנה; Prefetch שומר סיסמאות',
      'Prefetch קיים רק ב-Linux; Shimcache קיים רק בשרתי DC',
      'Shimcache נמחק אוטומטית כל דקה; Prefetch נשמר רק ב-RAM',
    ],
    option_notes: {
      'Shimcache שומר צילום מסך של התוכנה; Prefetch שומר סיסמאות':
        'אף אחד מהם אינו שומר צילומי מסך או סיסמאות — שניהם מתעדים מטא-דאטה של קובצי הרצה.',
      'Prefetch קיים רק ב-Linux; Shimcache קיים רק בשרתי DC':
        'שניהם ארטיפקטים מרכזיים של Windows בתחנות עבודה ובשרתים (ולא ב-Linux).',
      'Shimcache נמחק אוטומטית כל דקה; Prefetch נשמר רק ב-RAM':
        'שניהם נשמרים בדיסק (Shimcache ב-SYSTEM Registry Hive ו-Prefetch בתיקיית Windows\\Prefetch).',
    },
    answer: 'Prefetch מוכיח הרצה; Shimcache מתעד גם קובץ שנצפה',
    explanation:
      'קובץ .pf ב-Prefetch נוצר על ידי מערכת ההפעלה רק כשבינארי רץ בפועל (לרוב בתחנות עבודה). לעומת זאת, ב-Shimcache ייתכן תיעוד של קובץ רק כי נפתח בתיקייה או נסרק לתאימות — לכן כדאי להצליב גם עם Amcache ו-BAM/Prefetch.',
  },
  {
    id: 'mcq-dfir-lolbins-why',
    topic: 'DFIR & Velociraptor',
    subtopic: 'Persistence & LOLBins',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'מדוע תוקפים משתמשים בכלים כמו certutil.exe ו-mshta.exe (LOLBins) במקום להביא כלי פריצה משלהם?',
    options: [
      'כלי מערכת חתומים שעוקפים בדיקות בסיסיות',
      'כלים חיצוניים שהותקנו אוטומטית יחד עם התקנת Sysmon',
      'כלים שמוחקים את עצמם מהדיסק מיד עם סיום הפעלת הפקודה',
      'כלים שעובדים רק על שרתי Linux ללא צורך בהרשאות קובץ',
    ],
    option_notes: {
      'כלים חיצוניים שהותקנו אוטומטית יחד עם התקנת Sysmon':
        'certutil.exe ו-mshta.exe הם כלים מובנים של Windows ואינם קשורים להתקנת Sysmon.',
      'כלים שמוחקים את עצמם מהדיסק מיד עם סיום הפעלת הפקודה':
        'אלו קובצי מערכת קבועים של Windows שלא נמחקים — דווקא הקוד המרוחק שהם מריצים עשוי לרוץ בזיכרון בלבד.',
      'כלים שעובדים רק על שרתי Linux ללא צורך בהרשאות קובץ':
        'LOLBins אלו הם קובצי EXE ייעודיים למערכת Windows (בלינוקס המושג המקביל הוא GTFOBins).',
    },
    answer: 'כלי מערכת חתומים שעוקפים בדיקות בסיסיות',
    explanation:
      'Living off the Land Binaries הם כלים לגיטימיים וחתומים של Microsoft שיושבים ב-System32. כך התוקף מוריד קבצים או מריץ סקריפטים תוך התחזות לפעילות מערכת תקינה.',
  },
  {
    id: 'mcq-dfir-base64-utf16',
    topic: 'DFIR & Velociraptor',
    subtopic: 'PowerShell DFIR & Velociraptor',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'פיענחת מחרוזת -EncodedCommand מ-PowerShell ב-Base64 וראית רווחים/נקודות בין כל אות (כמו "w.h.o.a.m.i"). מה שכחת?',
    options: [
      'המרת קידוד מ-UTF-16LE ל-UTF-8 אחרי ה-Base64',
      'להפעיל פענוח XOR עם מפתח קבוע לפני הרצת ה-Base64',
      'לדחוס את המחרוזת מחדש באמצעות Gunzip לפני ההדפסה למסך',
      'להפוך את סדר התווים בקידוד ROT13 לפני פענוח ה-Base64',
    ],
    option_notes: {
      'להפעיל פענוח XOR עם מפתח קבוע לפני הרצת ה-Base64':
        'אם אתה כבר רואה אותיות קריאות עם רווחים ביניהן, הטקסט אינו מוצפן ב-XOR אלא פשוט מקודד ב-UTF-16LE.',
      'לדחוס את המחרוזת מחדש באמצעות Gunzip לפני ההדפסה למסך':
        'Gunzip מיועד לנתונים דחוסי gzip (בפורמט בינארי), לא לתווי UTF-16LE מרווחים.',
      'להפוך את סדר התווים בקידוד ROT13 לפני פענוח ה-Base64':
        'ROT13 משמש לערפול אותיות פשוט (כמו ב-UserAssist), לא לפרמטר -EncodedCommand של PowerShell.',
    },
    answer: 'המרת קידוד מ-UTF-16LE ל-UTF-8 אחרי ה-Base64',
    explanation:
      'ב-Windows וב-PowerShell מחרוזות Unicode של -EncodedCommand מיוצגות ב-UTF-16LE (כל תו אנגלי מלווה בבית 0x00). ב-CyberChef מוסיפים Decode Text (UTF-16LE), וב-Linux משתמשים ב-iconv -f UTF-16LE -t UTF-8.',
  },

  // === Network & Linux & SOC (6 new MCQs) ===
  {
    id: 'mcq-net-tshark-y-vs-f',
    topic: 'Network & Responder',
    subtopic: 'Wireshark & TShark',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'מה ההבדל בין הדגלים -Y לבין -f בכלי שורת הפקודה tshark?',
    options: [
      '-Y מפעיל Display Filter, ו-f מפעיל Capture Filter',
      '-Y מיועד לשמירת פלט לקובץ חדש, ו-f לקריאת קובץ PCAP קיים',
      '-Y מסנן רק תעבורת DNS, ו-f מסנן רק חבילות HTTP בפורט 80',
      '-Y מוחק חבילות מהקובץ, ו-f מציג סטטיסטיקת שיחות TCP בלבד',
    ],
    option_notes: {
      '-Y מיועד לשמירת פלט לקובץ חדש, ו-f לקריאת קובץ PCAP קיים':
        'שמירה לקובץ נעשית עם -w וקריאת קובץ PCAP קיים נעשית עם -r.',
      '-Y מסנן רק תעבורת DNS, ו-f מסנן רק חבילות HTTP בפורט 80':
        'שני הדגלים תומכים בכל הפרוטוקולים — ההבדל הוא בתחביר ובשלב הפעלת הפילטר.',
      '-Y מוחק חבילות מהקובץ, ו-f מציג סטטיסטיקת שיחות TCP בלבד':
        'סטטיסטיקת שיחות TCP מופקת עם -q -z conv,tcp, לא עם -f.',
    },
    answer: '-Y מפעיל Display Filter, ו-f מפעיל Capture Filter',
    explanation:
      'כשמנתחים קובץ PCAP שכבר הוקלט (-r capture.pcap), משתמשים ב--Y עם תחביר עשיר של Wireshark (כמו http.request.method == POST). הדגל -f משמש בזמן לכידה חיה עם תחביר BPF (כמו port 443).',
  },
  {
    id: 'mcq-net-zeek-conn-states',
    topic: 'Network & Responder',
    subtopic: 'Zeek Logs',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'ב-Zeek conn.log, איזה ערך בשדה conn_state מעיד על חיבור TCP שנשלח אך נתקל בחסימה או פורט סגור עם RST (דחייה אקטיבית)?',
    options: [
      'REJ — החיבור נדחה אקטיבית עם חבילת RST מהיעד',
      'SF — החיבור נפתח והושלם בצורה תקינה (SYN עד FIN)',
      'S0 — נשלח SYN ולא התקבלה שום תשובה מהצד השני',
      'OTH — תעבורה שנצפתה באמצע סשן קיים ללא SYN ראשוני',
    ],
    option_notes: {
      'SF — החיבור נפתח והושלם בצורה תקינה (SYN עד FIN)':
        'SF (Normal SYN/FIN) אומר שהשיחה הצליחה ונסגרה תקין, לא שהיא נדחתה.',
      'S0 — נשלח SYN ולא התקבלה שום תשובה מהצד השני':
        'S0 אומר שנותר שקט מוחלט מהיעד (לרוב Firewall שהפיל בלי לענות או שרת כבוי), לא RST.',
      'OTH — תעבורה שנצפתה באמצע סשן קיים ללא SYN ראשוני':
        'OTH מציין לכידה חלקית שבה פספסנו את תחילת הלחיצת יד, לא דחייה אקטיבית.',
    },
    answer: 'REJ — החיבור נדחה אקטיבית עם חבילת RST מהיעד',
    explanation:
      'REJ (Rejected) מציין שהשרת שלח RST מיד בתגובה ל-SYN. בסריקות פורטים רואים שילוב של המון S0 (Firewall מפיל בשקט) או REJ (פורט סגור שמחזיר RST), ורק פורטים פתוחים מגיעים ל-SF.',
  },
  {
    id: 'mcq-linux-suid-risk',
    topic: 'Linux Forensics',
    subtopic: 'פקודות חקירה ו-Live Triage',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'בחיפוש find / -perm -4000 נמצא קובץ בינארי חריג בבעלות root עם הרשאת SUID. למה זה מסוכן?',
    options: [
      'כל משתמש שיריץ אותו יקבל זמנית את הרשאות הבעלים (root)',
      'הקובץ משדר את כל תוכן /etc/shadow ב-HTTP מחוץ לשרת',
      'הקובץ מוחק אוטומטית את /var/log/auth.log בכל הפעלה שלו',
      'הקובץ מונע מכל שירותי systemd לעלות באתחול הבא של השרת',
    ],
    option_notes: {
      'הקובץ משדר את כל תוכן /etc/shadow ב-HTTP מחוץ לשרת':
        'הרשאת SUID קובעת תחת אילו הרשאות התוכנית רצה — היא אינה גורמת לשידור קבצים ברשת מעצמה.',
      'הקובץ מוחק אוטומטית את /var/log/auth.log בכל הפעלה שלו':
        'ביט SUID הוא תכונת הרשאות בקובץ, לא מנגנון מחיקת לוגים.',
      'הקובץ מונע מכל שירותי systemd לעלות באתחול הבא של השרת':
        'הרשאת 4000 על בינארי אינה עוצרת את עליית שירותי systemd.',
    },
    answer: 'כל משתמש שיריץ אותו יקבל זמנית את הרשאות הבעלים (root)',
    explanation:
      'ביט SUID (4000) גורם לתהליך לרוץ עם Effective UID של בעל הקובץ. אם תוקף מוצא כלי עם SUID של root שאפשר לברוח ממנו ל-Shell (לפי GTFOBins), הוא משיג root מלא.',
  },
  {
    id: 'mcq-linux-persistence-check',
    topic: 'Linux Forensics',
    subtopic: 'Persistence בלינוקס',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'איפסת את הסיסמה של המשתמש בשרת Linux שנפרץ, אך התוקף עדיין נכנס ב-SSH בלי סיסמה. איפה שכחת לבדוק?',
    options: [
      'בקובץ ~/.ssh/authorized_keys שבו שתול מפתח SSH של התוקף',
      'בקובץ /var/log/dpkg.log המתעד התקנת עדכוני חבילות במערכת',
      'בקובץ /etc/resolv.conf המגדיר את שרתי ה-DNS של המערכת',
      'בפלט של פקודת df -h המציגה את אחוזי הניצול של הדיסקים',
    ],
    option_notes: {
      'בקובץ /var/log/dpkg.log המתעד התקנת עדכוני חבילות במערכת':
        'dpkg.log רק מתעד התקנת חבילות apt, ולא קשור להזדהות ב-SSH.',
      'בקובץ /etc/resolv.conf המגדיר את שרתי ה-DNS של המערכת':
        'resolv.conf מגדיר שרתי DNS ואינו שומר הרשאות או מפתחות התחברות.',
      'בפלט של פקודת df -h המציגה את אחוזי הניצול של הדיסקים':
        'df -h מציגה שטח דיסק פנוי ותפוס בלבד.',
    },
    answer: 'בקובץ ~/.ssh/authorized_keys שבו שתול מפתח SSH של התוקף',
    explanation:
      'מפתחות ציבוריים בקובץ ~/.ssh/authorized_keys מאפשרים כניסת SSH ישירה ללא תלות בסיסמה. בטיפול בפריצת Linux חובה למחוק מפתחות לא מורשים וגם לבדוק cron ו-systemd.',
  },
  {
    id: 'mcq-int-ioc-vs-ioa',
    topic: 'SOC Interview Prep',
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'שאלת ריאיון: מה ההבדל בין IOC (Indicator of Compromise) לבין IOA (Indicator of Attack)?',
    options: [
      'IOC הוא ממצא סטטי; IOA הוא דפוס התנהגות חשוד',
      'IOC מתעד רק מתקפות Linux; IOA מתעד רק מתקפות Windows AD',
      'IOC מונע את המתקפה לפני התחלתה; IOA משחזר גיבויים לאחר הפריצה',
      'IOC הוא כלי קוד פתוח להצפנה; IOA הוא פרוטוקול אימות רשתי ישן',
    ],
    option_notes: {
      'IOC מתעד רק מתקפות Linux; IOA מתעד רק מתקפות Windows AD':
        'שני המושגים רלוונטיים לכל מערכות ההפעלה ואינם מוגבלים לפלטפורמה אחת.',
      'IOC מונע את המתקפה לפני התחלתה; IOA משחזר גיבויים לאחר הפריצה':
        'שניהם אינדיקטורים לזיהוי וחקירה — לא מנגנוני גיבוי או חסימה בפני עצמם.',
      'IOC הוא כלי קוד פתוח להצפנה; IOA הוא פרוטוקול אימות רשתי ישן':
        'IOC ו-IOA הם מושגי אבטחה לזיהוי תקיפות, לא כלי הצפנה או פרוטוקולי אימות.',
    },
    answer: 'IOC הוא ממצא סטטי; IOA הוא דפוס התנהגות חשוד',
    explanation:
      'IOCs הם "עקבות" כמו SHA256, דומיין C2 או נתיב קובץ. IOAs הם התנהגות תקיפה שקשה יותר לתוקף לשנות — למשל Word שמפעיל PowerShell, או קריאת זיכרון ל-lsass.exe.',
  },
  {
    id: 'mcq-soc-containment-first',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיה ודוח CDSA',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'בזיהוי תחנה פעילה עם כופרה/נוזקה מתפשטת ברשת, למה לא מכבים מיד את התחנה פיזית מהחשמל לפני בידוד ב-EDR?',
    options: [
      'כיבוי מוחק ראיות מה-RAM; עדיף לבודד ב-EDR קודם',
      'כיבוי מפעיל מחדש את שרת ה-DC ומוחק את כל ה-Active Directory',
      'כיבוי משאיר את חיבור ה-RDP פתוח לתוקף גם כשהמחשב כבוי',
      'כיבוי שולח אוטומטית את מפתחות ההצפנה של BitLocker לתוקף',
    ],
    option_notes: {
      'כיבוי מפעיל מחדש את שרת ה-DC ומוחק את כל ה-Active Directory':
        'כיבוי של תחנת קצה אינו מוחק את ה-AD ואינו מפעיל מחדש את ה-Domain Controller.',
      'כיבוי משאיר את חיבור ה-RDP פתוח לתוקף גם כשהמחשב כבוי':
        'מחשב כבוי אינו מקבל חיבורי רשת או RDP.',
      'כיבוי שולח אוטומטית את מפתחות ההצפנה של BitLocker לתוקף':
        'כיבוי המחשב אינו משדר מפתחות הצפנה לתוקף.',
    },
    answer: 'כיבוי מוחק ראיות מה-RAM; עדיף לבודד ב-EDR קודם',
    explanation:
      'בידוד רשתי דרך ה-EDR (Network Isolation) מנתק מיד את התחנה משאר הרשת והאינטרנט כדי לעצור התפשטות, אבל משאיר אותה דולקת כדי שאנליסט ה-IR יוכל למשוך תהליכים חיים, חיבורים ודמפ זיכרון (RAM).',
  },
];
