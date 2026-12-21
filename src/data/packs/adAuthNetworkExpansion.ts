import type { Card } from '../../types';

export const AD_AUTH_NET_EXPANSION_CARDS: Card[] = [
  // =========================================================================
  // TOPIC: Active Directory Attacks (יסודות AD + תנועה רוחבית והקשחה)
  // =========================================================================
  {
    id: 'adx-sid-rid',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'SID (Security Identifier) מול RID (Relative Identifier)',
    answer: 'SID הוא המזהה הייחודי המלא של זהות ב-Windows, ו-RID הוא הסיומת שמזהה את האובייקט בדומיין',
    explanation:
      'מערכת ההרשאות משתמשת ב-SID ולא בשם המשתמש (כי שמות אפשר לשנות). RID של 500 מציין למשל את חשבון ה-Administrator המובנה, ו-512 את קבוצת Domain Admins.',
    details: {
      definition: 'מזהה מספרי בלתי ניתן לשינוי שמייצג משתמשים, מחשבים וקבוצות ב-AD ובמחשב מקומי.',
      investigate: 'חפש בלוגים לפי SID כדי לא לפספס חשבון ששינו לו שם (Account Rename).',
      tools: 'whoami /user, Get-ADUser, PowerShell, Splunk',
      mistakes: 'לזהות משתמש אך ורק לפי שם התצוגה שלו (DisplayName) במקום לפי SID.',
    },
  },
  {
    id: 'adx-local-vs-domain',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Local Accounts מול Domain Accounts מול Computer Accounts ($)',
    answer: 'מקומיים מנוהלים בתחנה עצמה (SAM), דומייניים ב-DC (AD), וחשבונות מחשב מסתיימים ב-$',
    explanation:
      'שימוש חריג בחשבונות מחשב (כגון WEB01$) או בחשבונות מקומיים זהים בין שרתים עלול להקל על תנועה רוחבית והסתתרות בתוך פעילות מערכת שוטפת.',
  },
  {
    id: 'adx-groups-local-global',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Local vs. Global Security Groups ו-Privileged Groups נפוצות',
    answer: 'קבוצות Global מאגדות משתמשים מהדומיין; Domain Local מנהלות גישה למשאבים מקומיים',
    explanation:
      'בחקירת הרשאות עקבו במיוחד אחרי קבוצות רגישות כגון Domain Admins, Remote Desktop Users (RDP), Remote Management Users (WinRM/PSRemoting) ו-Distributed COM Users (DCOM).',
  },
  {
    id: 'adx-ad-replication-delegation',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'Active Directory Replication, Delegated Permissions ו-Access Control Rights',
    answer: 'מנגנון סנכרון הנתונים בין שרתי DC; דלגציה לא מבוקרת מאפשרת לחשבון לא-מורשה למשוך סודות',
    explanation:
      'שרתי DC מסתנכרנים ביניהם דרך פרוטוקולי Replication. אם הוענקו בטעות זכויות Access Control של Replication (Delegation) לחשבון משתמש רגיל או שירות, נפתח סיכון חמור ל-DCSync.',
  },
  {
    id: 'adx-krbtgt-double-reset',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'hard',
    type: 'mcq',
    question: 'מדוע מבצעים איפוס כפול (Double Reset) לחשבון krbtgt בעת שחזור מפריצת דומיין?',
    options: [
      'כדי לבטל כרטיסי TGT ישנים (המערכת שומרת 2 גרסאות מפתח)',
      'כי המערכת מחייבת שתי סיסמאות שונות לכל שרת DHCP פעיל ברשת',
      'מפני שכל איפוס יחיד מעביר אוטומטית את כל המחשבים ל-Workgroup',
      'כדי למחוק את כל קובצי הלוגים ההיסטוריים מכל ה-Domain Controllers',
    ],
    option_notes: {
      'כי המערכת מחייבת שתי סיסמאות שונות לכל שרת DHCP פעיל ברשת':
        'חשבון krbtgt שייך ל-Kerberos KDC ואינו קשור להגדרות שרתי DHCP.',
      'מפני שכל איפוס יחיד מעביר אוטומטית את כל המחשבים ל-Workgroup':
        'איפוס krbtgt אינו מוציא תחנות מהדומיין; הוא רק מחליף את מפתח ההצפנה של כרטיסי TGT.',
      'כדי למחוק את כל קובצי הלוגים ההיסטוריים מכל ה-Domain Controllers':
        'איפוס סיסמאות אינו מוחק לוגים אלא מונע שימוש בכרטיסי TGT שנחתמו במפתח הישן.',
    },
    answer: 'כדי לבטל כרטיסי TGT ישנים (המערכת שומרת 2 גרסאות מפתח)',
    explanation:
      'Kerberos מאפשרת חפיפה ומחזיקה את הסיסמה הנוכחית ואת הקודמת. ממתינים לפחות את זמן תוקף ה-TGT (לרוב מעל 10 שעות + מרווח שכפול) בין האיפוס הראשון לשני כדי לא לשבור אימות לגיטימי.',
    details: {
      definition: 'תהליך שחזור חירום ברמת דומיין (Domain-Wide Credential Recovery) לאחר חשד לחשיפת מפתח krbtgt.',
      investigate: 'ודא בריאות Active Directory Replication בין כל ה-DCs לפני ואחרי כל איפוס.',
      mitre: 'Credential Access',
      mistakes: 'ביצוע שני האיפוסים בהפרש של דקות בודדות — דבר שעלול להפיל אימות בכל הארגון.',
    },
  },
  {
    id: 'adx-ldap-global-catalog',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'LDAP (389) מול Global Catalog (3268)',
    answer: 'LDAP משמש לשאילתות ועדכונים בדומיין הנוכחי, ו-Global Catalog מאפשר חיפוש חוצה-דומיינים ביער',
    explanation:
      'ה-Global Catalog שומר תת-קבוצה חלקית וקריאה בלבד של מאפייני כל האובייקטים ב-Forest כדי להאיץ חיפושים והתחברויות בארגונים מרובי דומיינים.',
  },
  {
    id: 'adx-dcsync-vs-legit',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'DCSync מול Replication תקין (רמה הגנתית)',
    answer: 'ההבדל הוא בזהות המקור: שכפול מ-DC מאושר הוא תקין; מחשבון או תחנה לא-DC הוא חשד חמור',
    explanation:
      'בשני המקרים עשויים להופיע אירועי 4662 עם Access Mask 0x100 (Control Access) וזכויות שכפול כגון DS-Replication-Get-Changes / Get-Changes-All / In-Filtered-Set. האמת נקבעת לפי חשבון המקור והנכס, והצלבה עם Write Property.',
    details: {
      definition: 'בדיקה הגנתית שמבדילה בין פעילות Replication שוטפת לניסיון שליפת מידע סודי מה-DC.',
      investigate: 'אמת אם AccountName מסתיים ב-$ ושייך לרשימת שרתי DC מוכרים; הבחן בין ניסיון שנחסם להצלחה.',
      tools: 'Windows Event 4662, SIEM Correlation, AD Replication Health Tools',
      mitre: 'Credential Access',
      mistakes: 'לסמן אוטומטית כל אירוע 4662 כפריצה בלי להפריד בין שרתי DC ללגיטימיים לבין חשבונות אחרים.',
    },
  },
  {
    id: 'adx-attempt-vs-extraction',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Credential Access Attempt מול Successful Extraction',
    answer: 'ניסיון כושל או חסום (Access Denied) שונה מחילוץ מוצלח שמחייב איפוס סיסמאות נרחב',
    explanation:
      'לדוגמה, אזכור של כלי כמו Mimikatz / Invoke-Mimikatz או ניסיון גישה שנחסם על ידי EDR/PPL דורשים חקירה, אך אינם מוכיחים שהסיסמאות אכן נגנבו בפועל.',
  },
  {
    id: 'adx-wmi-psexec-rpc-dcom',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'WMI (WMIC/WmiPrvSE.exe), PsExec (PSEXESVC.exe), RPC ו-DCOM',
    answer: 'פרוטוקולים וכלי ניהול מרוחק לגיטימיים המנוצלים לעיתים לתנועה רוחבית והרצת פקודות',
    explanation:
      'בחקירת WMI חפשו תהליכים חריגים שנוצרים תחת WmiPrvSE.exe (ולא רק WMIC.exe בתחנת המקור). ב-PsExec חפשו שירות PSEXESVC.exe וגישה ל-ADMIN$ דרך SMB. השוו תמיד מול פעילות IT מאושרת.',
  },
  {
    id: 'adx-bloodhound-sharphound',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'BloodHound / SharpHound וארטיפקטים של JSON / ZIP',
    answer: 'כלי מיפוי קשרים והרשאות ב-AD; נזהה ריצות שלהם לפי פרץ שאילתות LDAP ויצירת קובצי JSON/ZIP',
    explanation:
      'מגינים משתמשים ב-BloodHound כדי לסגור מסלולי הרשאה מיותרים, ותוקפים משתמשים באותו מידע לגילוי דרכים ל-Domain Admin. יצירת ZIP עם קובצי JSON של AD היא ראיה ל-Collection אך לא בהכרח ל-Exfiltration.',
  },
  {
    id: 'adx-discovery-tools-mcq',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'easy',
    type: 'mcq',
    question: 'איזו פקודת Windows מובנית משמשת לאיתור ורישום Service Principal Names (SPNs) ב-AD?',
    options: [
      'setspn.exe',
      'nslookup.exe לשאילתות DNS בלבד מול שרת השמות',
      'whoami /all להצגת הרשאות מקומיות של המשתמש הפעיל',
      'Get-FileHash לחישוב חתימות SHA-256 של קבצים בדיסק',
    ],
    option_notes: {
      'nslookup.exe לשאילתות DNS בלבד מול שרת השמות':
        'nslookup מבצע שאילתות רזולוציה ב-DNS ואינו בודק SPNs ב-Active Directory.',
      'whoami /all להצגת הרשאות מקומיות של המשתמש הפעיל':
        'whoami מציג SID, קבוצות ו-privileges של הטוקן הנוכחי ולא רשימת SPNs בדומיין.',
      'Get-FileHash לחישוב חתימות SHA-256 של קבצים בדיסק':
        'פקודה פורנזית לקבצים מקומיים שאינה קשורה ל-Active Directory.',
    },
    answer: 'setspn.exe',
    explanation:
      'מנהלי מערכת משתמשים ב-setspn.exe לניהול SPNs, ותוקפים מריצים אותו לעיתים לגילוי חשבונות שירות לקראת Kerberoasting. במקביל מנטרים גם שאילתות LDAP חריגות.',
  },
  {
    id: 'adx-hardening-gmsa-rc4',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'הקשחת AD: gMSA, ביטול RC4, MFA והגבלות RDP/WMI',
    answer: 'חשבונות שירות מנוהלים (gMSA) מחליפים סיסמאות אוטומטית; ביטול RC4 מקשה על פיצוח כרטיסים',
    explanation:
      'השילוב של gMSA (סיסמאות ארוכות ואקראיות המנוהלות ב-AD), השבתת RC4 לטובת AES256, אכיפת MFA וביקורת קבוצות פריבילגיות/דלגציה סוגר את רוב מסלולי התקיפה הנפוצים.',
  },
  {
    id: 'adx-valid-accounts-tracking',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Tracking Source/Dest Hosts & Valid Account Abuse',
    answer: 'מעקב אחר חשבון לגיטימי שמופיע מתחנה או שעה לא צפויה כדי למפות תנועה רוחבית',
    explanation:
      'כשתוקף משתמש בחשבון חוקי אין התראת "פריצת סיסמה". הקורלציה מתבססת על צירוף שרת מקור → שרת יעד, שימוש ב-Explicit Credentials ואופי הפעילות שלאחר הכניסה.',
  },

  // =========================================================================
  // TOPIC: Windows Event IDs & Sysmon (NO new cards in 'Logon Types'!)
  // =========================================================================
  {
    id: 'evx-subject-vs-target',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Subject Account מול Target Account באירועי Windows Security',
    answer: 'Subject הוא החשבון שיזם את הפעולה (מי לחץ/הריץ), ו-Target הוא החשבון שעליו הפעולה בוצעה',
    explanation:
      'זה מקור לטעויות קלאסיות בחקירה! למשל ב-Event 4648 (Explicit Credentials) או 4728 (הוספה לקבוצה), בלבול ביניהם הופך את התוקף לקורבן ולהיפך.',
  },
  {
    id: 'evx-logon-id-corr',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Logon ID Correlation (למשל SubjectLogonId / TargetLogonId)',
    answer: 'מזהה הקסדצימלי ייחודי לסשן התחברות שמאפשר לקשור כניסה (4624) לפעולות שבוצעו באותו סשן',
    explanation:
      'בניגוד לשם המשתמש שעלול להיות פתוח במספר סשנים במקביל, LogonId מאפשר לעקוב במדויק מ-4624 → 4672 (הרשאות מיוחדות) → 4688 (יצירת תהליך) → 4634 (ניתוק).',
  },
  {
    id: 'evx-runas-netonly-4648',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'RunAs /netonly, NewCredentials ו-Event 4648',
    answer: 'הרצת תוכנה מקומית שמזדהה ברשת מול שרתים מרוחקים עם אישורים שונים מהמשתמש המחובר',
    explanation:
      'בלוגים זה מופיע כ-Event 4648 (Explicit Credentials) ולרוב Logon Type 9 (NewCredentials). זהו דפוס שגרתי אצל מנהלי IT, אך משמש גם תוקפים לביצוע פעולות עם הרשאות גבוהות.',
  },
  {
    id: 'evx-5379-cred-manager',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 5379 (Windows Security)',
    answer: 'קריאת אישורים (Credentials) מתוך Windows Credential Manager',
    explanation:
      'קפיצה חריגה באירועי 5379 מתהליך לא שגרתי או ממשתמש שאין לו צורך בכך עשויה להעיד על חיפוש ואיסוף סיסמאות שמורות (Credential Manager Enumeration).',
  },
  {
    id: 'evx-4663-4799',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Event ID 4663 ו-Event ID 4799',
    answer: '4663 מתעד גישה לאובייקט (קובץ/מפתח/תהליך), ו-4799 מתעד מנייה של קבוצה מקומית (Enumeration)',
    explanation:
      'שני האירועים רועשים מאוד אם לא מסננים. 4663 נדרש להוכחת גישה ספציפית לקבצים מוגדרים ב-SACL; 4799 מצביע על תהליך ששאל מי חבר בקבוצת Administrators המקומית.',
  },
  {
    id: 'evx-4727-4737',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Event ID 4727 ו-Event ID 4737',
    answer: '4727 הוא יצירת קבוצת אבטחה גלובלית חדשה, ו-4737 הוא שינוי בקבוצת אבטחה גלובלית',
    explanation:
      'לצד 4728 (הוספת חבר לקבוצה גלובלית) ו-4732 (מקומית), אירועי 4727/4737 חושפים שינויי מבנה והרשאות בקבוצות AD לצורך התמדה או הסלמת הרשאות.',
  },
  {
    id: 'evx-task-106-140',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Task Scheduler Events 106 ו-140',
    answer: '106 מתעד רישום משימה מתוזמנת חדשה, ו-140 מתעד עדכון/שינוי של משימה קיימת',
    explanation:
      'אירועים אלו (בלוג Microsoft-Windows-TaskScheduler/Operational) משלימים את לוג Security 4698 ועוזרים לזהות התמדה באמצעות שינוי משימה קיימת.',
  },
  {
    id: 'evx-sysmon-5-29',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Sysmon Event 5 ו-Sysmon Event 29',
    answer: 'Event 5 הוא סיום תהליך (Process Terminated), ו-29 הוא זיהוי יצירת קובץ הרצה (PE)',
    explanation:
      'Event 5 עוזר לחשב כמה זמן תהליך רץ לפני שנסגר (והאם מדובר בכלי קצר-טווח). Event 29 מזהה קבצי הרצה חדשים עם Hash גם אם שונתה להם הסיומת.',
  },
  {
    id: 'evx-log-sources-mcq',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'easy',
    type: 'mcq',
    question: 'באיזה ערוץ לוגים של Windows נרשם Event ID 7045 (התקנת שירות חדש במערכת)?',
    options: [
      'System',
      'Application של יישומי משתמש בלבד',
      'Security (שם מופיע רק המקבילה 4697)',
      'PowerShell Operational לסקריפטים בלבד',
    ],
    option_notes: {
      'Application של יישומי משתמש בלבד':
        'לוג Application שומר הודעות של תוכנות ולא של ה-Service Control Manager.',
      'Security (שם מופיע רק המקבילה 4697)':
        'בלוג Security נרשם Event 4697 (אם ביקורת מופעלת), ואילו 7045 נמצא ב-System.',
      'PowerShell Operational לסקריפטים בלבד':
        'ערוץ זה מיועד ללוגים 4103 ו-4104 של PowerShell בלבד.',
    },
    answer: 'System',
    explanation:
      'הבדל בין ערוצי לוג: Security שומר אימותים והרשאות, System שומר פעילות ליבה/שירותים (כמו 7045), Application שומר הודעות תוכנות, ו-Sysmon מוסיף טלמטריה עשירה כגון ProcessGuid ו-DNS.',
  },
  {
    id: 'evx-etw-silk-ldap',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'ETW, SilkService Collector ו-Windows LDAP Client Telemetry',
    answer: 'מנגנון מעקב פנימי ב-Windows (ETW) וכלים שאוספים ממנו שאילתות LDAP או פעילות בזיכרון',
    explanation:
      'בברירת מחדל Windows לא תמיד מתעדת כל שאילתת LDAP של תהליכים. Event Tracing for Windows (ETW) מאפשר איסוף טלמטריה עמוקה, ו-SilkService/SilkETW הם אספנים נפוצים לניטור חקירות ומחקר הגנתי.',
  },
  {
    id: 'evx-unknown-vs-bad-pw',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'medium',
    type: 'mcq',
    question: 'כשחוקרים Event 4625, למה חשוב להבחין בין "שם משתמש לא קיים" לבין "סיסמה שגויה"?',
    options: [
      'לזהות האם מדובר בסריקת שמות (Enum) או בניחוש סיסמאות',
      'כי שם משתמש לא קיים מעיד תמיד על גישה מוצלחת של מנהל רשת',
      'כי סיסמה שגויה נרשמת רק במערכות Linux ולא קיימת ב-Windows',
      'אין שום הבדל מעשי ביניהם לצורך ניתוח חקירה או נעילת חשבונות',
    ],
    option_notes: {
      'כי שם משתמש לא קיים מעיד תמיד על גישה מוצלחת של מנהל רשת':
        '4625 מתעד תמיד כישלון התחברות, לא הצלחה.',
      'כי סיסמה שגויה נרשמת רק במערכות Linux ולא קיימת ב-Windows':
        'Windows מתעדת בבירור את סיבת הכישלון בשדות Status ו-SubStatus.',
      'אין שום הבדל מעשי ביניהם לצורך ניתוח חקירה או נעילת חשבונות':
        'ההבחנה עוזרת להבין האם התוקף כבר מחזיק רשימת משתמשים תקפה (Spray) או מנחש שמות.',
    },
    answer: 'לזהות האם מדובר בסריקת שמות (Enum) או בניחוש סיסמאות',
    explanation:
      'ריבוי שגיאות 0xC0000064 (משתמש לא קיים) מצביע על User Enumeration; ריבוי 0xC000006A (סיסמה שגויה) על משתמשים רבים מעיד על Password Spraying.',
  },

  // =========================================================================
  // TOPIC: Network & Responder (פרוטוקולים, פורטים, HTTP ו-C2 Beaconing)
  // =========================================================================
  {
    id: 'netx-rfc1918-loopback',
    topic: 'Network & Responder',
    subtopic: 'פרוטוקולים, פורטים ו-HTTP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'RFC1918 Private IPs מול External IPs מול Loopback',
    answer: '10/8, 172.16/12, 192.168/16 הם פרטיים (פנימיים), 127.0.0.1 הוא מקומי (Loopback), והשאר חיצוניים',
    explanation:
      'זיהוי מהיר של כיוון התעבורה: חיבור מ-IP פרטי ל-IP ציבורי על פורטים לא שגרתיים דורש בדיקה, בעוד חיבור ל-127.0.0.1 מעיד על תקשורת בתוך אותו מחשב בלבד.',
  },
  {
    id: 'netx-core-ports',
    topic: 'Network & Responder',
    subtopic: 'פרוטוקולים, פורטים ו-HTTP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'מפת הפורטים המרכזיים בחקירות AD ו-SOC',
    answer: '53 DNS · 88 Kerberos · 135 RPC · 389 LDAP · 445 SMB · 3268 GC · 3389 RDP · 80/443/8080 HTTP(S)',
    explanation:
      'הכרת הפורטים מאפשרת לפענח מיד סיפור רשת: 135 + פורטים דינמיים גבוהים מצביעים על RPC/WMI; 3268 על Global Catalog; 8080 משמש לעיתים כ-HTTP חלופי לשרתי פרוקסי או C2.',
  },
  {
    id: 'netx-dynamic-rpc',
    topic: 'Network & Responder',
    subtopic: 'פרוטוקולים, פורטים ו-HTTP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Dynamic RPC Ports (49152–65535)',
    answer: 'טווח פורטים זמני שהשרת מקצה אחרי פנייה ראשונית ל-RPC Endpoint Mapper (פורט 135)',
    explanation:
      'בחקירת WMI או AD Replication, הגיוני לראות תחילה חיבור לפורט 135 ומיד אחריו חיבור לפורט גבוה דינמי. לא כל חיבור לפורט 49xxx הוא סימן ל-C2.',
  },
  {
    id: 'netx-winrm-ssh',
    topic: 'Network & Responder',
    subtopic: 'פרוטוקולים, פורטים ו-HTTP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'WinRM (5985/5986) מול SSH (22)',
    answer: 'WinRM הוא ממשק ניהול מרוחק ל-Windows (HTTP/HTTPS), ו-SSH לגישה מוצפנת ל-Linux וציוד רשת',
    explanation:
      'בסביבות היברידיות, חיבורי WinRM/SSH תקינים מגיעים לרוב משרתי ניהול (Jump Hosts). חיבורים כאלה מתחנות משתמש רגילות הם אנומליה שכדאי לבחון.',
  },
  {
    id: 'netx-http-fields',
    topic: 'Network & Responder',
    subtopic: 'פרוטוקולים, פורטים ו-HTTP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'HTTP GET/POST, User-Agent, Content-Disposition ו-multipart/form-data',
    answer: 'GET מושך מידע, POST שולח מידע; multipart ו-Content-Disposition מעידים לרוב על העלאת קובץ',
    explanation:
      'בבדיקת דגימת HTTP או פרוקסי, בקשת POST עם multipart/form-data לשרת חיצוני לא מוכר היא אינדיקציה חזקה לבדיקת Exfiltration. User-Agent לא שגרתי או מיושן רומז על סקריפט או כלי לא-דפדפני.',
  },
  {
    id: 'netx-beacon-interval',
    topic: 'Network & Responder',
    subtopic: 'ניתוח C2, Beaconing וקורלציה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Beaconing ו-Beacon Interval Analysis',
    answer: 'תקשורת מחזורית קצרה ודלילת-נפח בין תחנה לשרת C2, לרוב עם מרווח זמן קבוע (או Jitter קל)',
    explanation:
      'אם מחשב פונה לאותה כתובת חיצונית כל 60 שניות (±5% Jitter) במשך שעות גם כשהמשתמש לא עובד, זהו דפוס קלאסי ל-Beaconing המחייב קורלציה מול ProcessGuid.',
  },
  {
    id: 'netx-conn-vs-transfer',
    topic: 'Network & Responder',
    subtopic: 'ניתוח C2, Beaconing וקורלציה',
    difficulty: 'medium',
    type: 'mcq',
    question: 'איזה ממצא מוכיח תעבורת HTTP C2 לעומת סתם חיבור TCP חשוד שנראה ב-Sysmon Event 3?',
    options: [
      'בדיקת פרוקסי או PCAP שמראה בקשות/תגובות HTTP בפועל',
      'עצם קיומו של חיבור יוצא כלפי כתובת IP חיצונית על פורט 80',
      'רשימה של פורטים מקומיים פתוחים בתחנה בזמן ההתחברות ל-AD',
      'זיהוי העובדה שהחיבור התבצע בשעה שלאחר שעות העבודה הרגילות',
    ],
    option_notes: {
      'עצם קיומו של חיבור יוצא כלפי כתובת IP חיצונית על פורט 80':
        'Sysmon 3 מתעד חיבור רשת ברמת TCP/UDP בלבד ואינו מראה מה עבר בתוכן הבקשה.',
      'רשימה של פורטים מקומיים פתוחים בתחנה בזמן ההתחברות ל-AD':
        'פורטים מאזינים מקומית אינם מוכיחים תקשורת HTTP מול שרת C2.',
      'זיהוי העובדה שהחיבור התבצע בשעה שלאחר שעות העבודה הרגילות':
        'שעת פעילות היא רמז לתיעדוף, אך אינה מאמתת את פרוטוקול או מטרת התעבורה.',
    },
    answer: 'בדיקת פרוקסי או PCAP שמראה בקשות/תגובות HTTP בפועל',
    explanation:
      'Distinguishing suspicious TCP from confirmed HTTP C2: חיבור TCP לפורט 80 או 443 מראה רק פתיחת סשן; להוכחת פרוטוקול HTTP, כותרות ותוכן נדרשת טלמטריית אפליקציה (Proxy/Zeek/PCAP).',
  },
  {
    id: 'netx-initiated-procguid',
    topic: 'Network & Responder',
    subtopic: 'ניתוח C2, Beaconing וקורלציה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שדה Initiated=true ו-ProcessGuid ב-Sysmon Event 3',
    answer: 'Initiated=true מראה שהתחנה יזמה את החיבור החוצה, ו-ProcessGuid קושר אותו לתהליך שיזם אותו',
    explanation:
      'כדי לא לבלבל בין חיבור נכנס ליוצא בודקים Initiated; ואז מקשרים את ה-ProcessGuid חזרה ל-Event 1 כדי לראות איזו פקודה ותחת איזה משתמש נפתח החיבור.',
  },
  {
    id: 'netx-shared-infra-fp',
    topic: 'Network & Responder',
    subtopic: 'ניתוח C2, Beaconing וקורלציה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Shared Infrastructure ו-False Positives בזיהוי כתובות IP',
    answer: 'המון שירותים לגיטימיים וחשודים חולקים את אותו IP בענן (CDN/SaaS), ולכן IP לבדו עלול להטעות',
    explanation:
      'לפני שחוסמים כתובת IP של ספק ענן גדול, בודקים את שם הדומיין (SNI / DNS), חותמת הזמן, התהליך שיצר את החיבור ואופי הבקשה.',
  },
  {
    id: 'netx-c2-vs-exfil',
    topic: 'Network & Responder',
    subtopic: 'ניתוח C2, Beaconing וקורלציה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'C2 Communication מול Data Exfiltration',
    answer: 'C2 כולל לרוב מנות קטנות והדדיות לפיקוד; Exfiltration מתאפיין בזרימה גדולה יוצאת של נתונים',
    explanation:
      'השוואת Bytes Sent מול Bytes Received (ב-NetFlow/Zeek/SRUM) מאפשרת להבחין בין שמירת קשר קטנה (heartbeat) לבין גניבת קבצים בפועל.',
  },

  // =========================================================================
  // TOPIC: DFIR & Velociraptor (קבצים, Registry, USB וחקירת PowerShell)
  // =========================================================================
  {
    id: 'dfirx-hashes-corr',
    topic: 'DFIR & Velociraptor',
    subtopic: 'פורנזיקת קבצים, USB ו-Registry',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'SHA-256 מול MD5 ו-File Hash Correlation',
    answer: 'SHA-256 הוא המזהה המומלץ לאימות קבצים ומניעת התנגשויות; MD5 ישן ומופיע עדיין בלוגים רבים',
    explanation:
      'ה-hash מאפשר לצוד את אותו קובץ בדיוק בכל התחנות גם אם התוקף שינה את שמו — ולוודא שלמות ראיות (Evidence Integrity).',
  },
  {
    id: 'dfirx-creation-vs-exec',
    topic: 'DFIR & Velociraptor',
    subtopic: 'פורנזיקת קבצים, USB ו-Registry',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'File Creation מול File Execution ו-Payload Delivery',
    answer: 'קיום קובץ ב-Downloads או ProgramData מוכיח יצירה בלבד — לא שהוא הורץ או הופעל',
    explanation:
      'להוכחת הרצה נדרשת ראיה ישירה כגון Sysmon 1, Event 4688 או Prefetch. ממצאי Amcache ו-Shimcache לבדם אינם מוכיחים בהכרח שהקובץ הורץ בפועל.',
  },
  {
    id: 'dfirx-ads-motw',
    topic: 'DFIR & Velociraptor',
    subtopic: 'פורנזיקת קבצים, USB ו-Registry',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Alternate Data Streams (ADS), Zone.Identifier ו-Mark of the Web (MOTW)',
    answer: 'ערוץ נסתר בקובצי NTFS ששומר מהיכן הורד הקובץ (ZoneId, HostUrl, ReferrerUrl)',
    explanation:
      'כשמשתמש מוריד קובץ מהאינטרנט, Windows מוסיפה זרם :Zone.Identifier (שנרשם גם ב-Sysmon Event 15). כך אפשר לאתר את אתר המקור או לאמת שהקובץ הגיע מדפדפן ולא מהעתקה מקומית.',
    details: {
      definition: 'מנגנון NTFS שמאפשר לקובץ אחד להכיל מספר זרמי מידע נסתרים במקביל לנתוניו הראשיים.',
      investigate: 'חפש Sysmon Event 15 (FileCreateStreamHash) או הצג זרמים עם PowerShell Get-Item -Stream *.',
      tools: 'Sysmon 15, PowerShell, MFTECmd',
      mitre: 'Defense Evasion / Initial Access',
      mistakes: 'לצפות שלכל קובץ זדוני יהיה Zone.Identifier — קובץ שמחולץ בעזרת כלי מסוימים או מגיע דרך SMB עשוי להיות ללא MOTW.',
    },
  },
  {
    id: 'dfirx-pca-appcompat-signmedia',
    topic: 'DFIR & Velociraptor',
    subtopic: 'פורנזיקת קבצים, USB ו-Registry',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'PCA (Program Compatibility Assistant), AppCompatFlags ו-SIGN.MEDIA',
    answer: 'ארטיפקטי Registry וקבצים של Windows המעידים שקובץ הרצה הופעל, לעיתים מתוך מדיה נשלפת',
    explanation:
      'SIGN.MEDIA הוא ערך אופייני ב-PCA/Compatibility Assistant שמופיע כאשר קובץ מורץ מכונן חיצוני (כגון USB). מצוין להוכחת הרצה מוקדמת גם אחרי שהכונן נותק.',
  },
  {
    id: 'dfirx-usbstor-tsclient',
    topic: 'DFIR & Velociraptor',
    subtopic: 'פורנזיקת קבצים, USB ו-Registry',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'USBSTOR Registry Artifacts ו-RDP Drive Redirection (tsclient)',
    answer: 'USBSTOR מתעד התקני USB שחוברו פיזית; \\\\tsclient מסמן גישה לכונני תחנה מקומית דרך RDP',
    explanation:
      'כדי לברר איך קובץ הגיע לשרת או הוצא ממנו, בודקים גם יציאת USB פיזית (SYSTEM\\CurrentControlSet\\Enum\\USBSTOR) וגם מיפוי כונן ב-RDP דרך הנתיב \\\\tsclient.',
  },
  {
    id: 'dfirx-chain-of-custody',
    topic: 'DFIR & Velociraptor',
    subtopic: 'פורנזיקת קבצים, USB ו-Registry',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Evidence Preservation ו-Chain of Custody (שרשרת משמורת)',
    answer: 'תיעוד רציף ומאובטח של מי אסף כל ראיה, מתי, איך נשמרה ואימות שה-Hash שלה לא השתנה',
    explanation:
      'בלעדיו ראיות עלולות להיפסל בבדיקה משפטית או ארגונית. תמיד עובדים על עותק לקריאה בלבד ומשווים SHA-256 מול רגע האיסוף.',
  },
  {
    id: 'dfirx-ps-deobfuscation-concept',
    topic: 'DFIR & Velociraptor',
    subtopic: 'חקירת PowerShell וסקריפטים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'ניתוח פקודות PowerShell: IEX, Net.WebClient, DownloadString ו-EncodedCommand',
    answer: 'דפוסים נפוצים של הורדה והרצה ישירה בזיכרון (ללא כתיבה לדיסק) שמחייבים פיענוח ותיעוד',
    explanation:
      'כשנתקלים ב-PowerShell עם -EncodedCommand או אזכור של PowerSploit, מפענחים את הקוד בצורה סטטית ומחפשים Script Block Logging (4104), Module Logging (4103) וקורלציה ל-Sysmon 3.',
  },
  {
    id: 'dfirx-script-ref-vs-verified',
    topic: 'DFIR & Velociraptor',
    subtopic: 'חקירת PowerShell וסקריפטים',
    difficulty: 'medium',
    type: 'mcq',
    question: 'בלוג תהליך מופיעה הרצה של סקריפט זמני `C:\\Temp\\run.ps1`, אבל הקובץ כבר נמחק ואינו ב-4104. מה כותבים בדוח?',
    options: [
      'קיימת הפניה לסקריפט, אך תוכנו אינו מאומת',
      'הסקריפט בוודאות הריץ מתקפת ransomware על כל התחנה',
      'מדובר בקובץ מערכת לגיטימי של Microsoft שנמחק בעדכון',
      'אין לתעד את ההפניה הזו כי הקובץ עצמו כבר אינו זמין בדיסק',
    ],
    option_notes: {
      'הסקריפט בוודאות הריץ מתקפת ransomware על כל התחנה':
        'בלי תוכן הסקריפט או לוגי 4104/ראיות נוספות אסור לנחש מה הקוד ביצע.',
      'מדובר בקובץ מערכת לגיטימי של Microsoft שנמחק בעדכון':
        'קבצי מערכת של Microsoft אינם רצים בדרך כלל כסקריפט זמני מתוך C:\\Temp.',
      'אין לתעד את ההפניה הזו כי הקובץ עצמו כבר אינו זמין בדיסק':
        'חשוב לתעד הן את הפניית ההרצה והן את פער הטלמטריה (Missing Telemetry).',
    },
    answer: 'קיימת הפניה לסקריפט, אך תוכנו אינו מאומת',
    explanation:
      'Script references vs. verified script contents: חובה להבחין בין "נצפתה הרצת סקריפט בשם X" לבין "תוכן הסקריפט נבדק ואומת". תמיד ציינו מגבלות חקירה וטלמטריה חסרה.',
  },
  {
    id: 'dfirx-ps-hash-fill',
    topic: 'DFIR & Velociraptor',
    subtopic: 'חקירת PowerShell וסקריפטים',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את פקודת PowerShell שמחשבת חתימת SHA-256 לקובץ חשוד:',
    code_snippet: '___ -Path C:\\ProgramData\\update.bin -Algorithm SHA256',
    chips: ['Get-FileHash', 'Get-Content', 'Select-String', 'Import-Csv'],
    answer: 'Get-FileHash',
    explanation:
      'Get-FileHash מפיקה SHA-256 (ברירת מחדל) לבדיקת שלמות ראיות והשוואת IoCs מול תחנות אחרות.',
  },
  {
    id: 'dfirx-ps-triage-cmdlets',
    topic: 'DFIR & Velociraptor',
    subtopic: 'חקירת PowerShell וסקריפטים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'PowerShell Pipeline לניתוח CSV ולוגים מקומיים',
    answer: 'Import-Csv · Where-Object · Select-Object · Select-String · Group-Object · Sort-Object · Format-List',
    explanation:
      'סט הפקודות הזה מאפשר לבצע Triage מהיר על פלטי KAPE/MFTECmd/SrumECmd גם ללא SIEM: לייבא CSV, לסנן שורות, לחפש מחרוזות, לקבץ לפי ערך ולמיין לפי תאריך.',
  },
  {
    id: 'dfirx-reg-exe',
    topic: 'DFIR & Velociraptor',
    subtopic: 'חקירת PowerShell וסקריפטים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'reg.exe (בחקירה ובתגובת IR)',
    answer: 'כלי שורת פקודה מובנה לתשאול, ייצוא, הוספה או הסרה של מפתחות Registry ב-Windows',
    explanation:
      'בחקירה, reg query מאפשר לבדוק מפתחות Run/Services. לעומת זאת reg add/delete או ייצוא hives רגישים (כגון SAM/SYSTEM) מחייבים בדיקה מיידית בלוגי יצירת תהליכים.',
  },
];
