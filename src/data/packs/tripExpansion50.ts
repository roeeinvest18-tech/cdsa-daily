import type { Card } from '../../types';

export const TRIP_EXPANSION_50_CARDS: Card[] = [
  // =========================================================================
  // PART A: 30 Single-Topic Foundational & Intermediate Cards (easy / medium)
  // =========================================================================

  // --- Network & Responder (8 cards) ---
  {
    id: 'trip-net-01',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'OSI vs. TCP/IP (איך אנליסט SOC משתמש בשכבות)',
    answer: 'שכבה 3 (IP/ניתוב), שכבה 4 (TCP/UDP ופורטים) ושכבה 7 (HTTP/DNS/SMB — הפרוטוקול והתוכן)',
    explanation:
      'בחקירת רשת, בודקים קודם מאיזה IP ולאן (שכבה 3), על איזה פורט ומה מצב החיבור (שכבה 4), ורק אז מה באמת נשלח בתוכן הבקשה (שכבה 7).',
  },
  {
    id: 'trip-net-02',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'TCP Three-Way Handshake (SYN → SYN-ACK → ACK)',
    answer: 'תהליך לחיצת היד שפותח חיבור TCP מלא לפני העברת נתונים בין לקוח לשרת',
    explanation:
      'אם רואים רק SYN חוזרים ללא ACK זו לרוב סריקת פורטים או חיבור שנחסם ב-Firewall. רק לחיצת יד שהושלמה מאפשרת תקשורת מלאה.',
  },
  {
    id: 'trip-net-03',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'easy',
    type: 'mcq',
    question: 'כמה כתובות IP בסך הכל מכילה רשת בסימון CIDR `/24` (למשל `10.10.20.0/24`)?',
    options: [
      '256 כתובות (254 זמינות למארחים)',
      '65,536 כתובות ברשת ארגונית רחבה במיוחד',
      '128 כתובות בלבד ללא אפשרות ל-Broadcast',
      '512 כתובות השמורות אך ורק לשרתי DNS',
    ],
    option_notes: {
      '65,536 כתובות ברשת ארגונית רחבה במיוחד':
        '65,536 כתובות שייכות לתת-רשת /16 ולא ל-/24.',
      '128 כתובות בלבד ללא אפשרות ל-Broadcast':
        '128 כתובות שייכות לתת-רשת /25 ולא ל-/24.',
      '512 כתובות השמורות אך ורק לשרתי DNS':
        '512 כתובות שייכות ל-/23 ואינן מוגבלות לשרתי DNS.',
    },
    answer: '256 כתובות (254 זמינות למארחים)',
    explanation:
      'ב-/24 נשארים 8 ביטים למארחים (2 בחזקת 8 = 256), פחות כתובת הרשת וכתובת ה-Broadcast (254). הבנת CIDR קריטית ל-Scoping של סגמנטים שנפגעו.',
  },
  {
    id: 'trip-net-04',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'NAT מול PAT (Port Address Translation) בחקירת לוגי Firewall',
    answer: 'NAT ממפה IP ל-IP; PAT מאפשר להרבה תחנות פנימיות לצאת דרך IP ציבורי אחד בעזרת פורטים שונים',
    explanation:
      'בחקירת תעבורה חיצונית, ה-IP הציבורי לבדו לא מזהה את התחנה הפנימית בגלל PAT. חייבים לחבר את הלוג החיצוני לטבלת ה-NAT לפי Source Port וזמן UTC.',
  },
  {
    id: 'trip-net-05',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'סוגי רשומות DNS נפוצים: A, AAAA, CNAME, TXT, MX',
    answer: 'A=IPv4, AAAA=IPv6, CNAME=כינוי לשם אחר, TXT=טקסט חופשי (לעיתים DNS Tunneling), MX=דוא״ל',
    explanation:
      'קפיצה חריגה בשאילתות TXT ארוכות ומקודדות או תתי-דומיינים אקראיים מרמזת לעיתים על DNS Tunneling להעברת מידע או פקודות.',
  },
  {
    id: 'trip-net-06',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'easy',
    type: 'mcq',
    question: 'בלוגי Proxy, איזה קוד סטטוס HTTP מציין הפניה (Redirect) לכתובת או דומיין אחר?',
    options: [
      '302 (Found / Redirect)',
      '200 (OK — בקשה הושלמה בהצלחה מלאה)',
      '404 (Not Found — המשאב לא קיים בשרת)',
      '500 (Internal Server Error בשרת היעד)',
    ],
    option_notes: {
      '200 (OK — בקשה הושלמה בהצלחה מלאה)':
        '200 מציין שהתוכן הוחזר ישירות מהשרת ללא הפניה ליעד אחר.',
      '404 (Not Found — המשאב לא קיים בשרת)':
        '404 מציין שהנתיב לא נמצא; תוקפים הסורקים נתיבים מייצרים לרוב הרבה 404.',
      '500 (Internal Server Error בשרת היעד)':
        '500 הוא שגיאת שרת פנימית שלעיתים מופיעה בזמן ניסיונות הזרקה או תקלה.',
    },
    answer: '302 (Found / Redirect)',
    explanation:
      'קודי 301/302 חשובים בחקירת פישינג: קישור שנראה תמים מחזיר הפניה לדומיין זדוני. קוד 401/403 מעיד על בעיית הרשאה או ניסיון גישה חסום.',
  },
  {
    id: 'trip-net-07',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'TLS SNI (Server Name Indication) ובדיקת תעודות בחקירת HTTPS',
    answer: 'שדה SNI נשלח גלוי ב-ClientHello וחושף את שם הדומיין שאליו מתחברים גם כשהתעבורה מוצפנת',
    explanation:
      'בלוגי Zeek (`ssl.log`) אפשר לבדוק את `server_name` (SNI) ופרטי התעודה (כגון Self-Signed או Let’s Encrypt טרייה) כדי לזהות דומיין C2 בלי לפענח TLS.',
  },
  {
    id: 'trip-net-08',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'ARP וכתובת MAC מול כתובת IP ברשת המקומית',
    answer: 'IP מזהה יעד ברמה לוגית חוצה-רשתות; ARP מתרגם IP לכתובת MAC פיזית בתוך אותו VLAN בלבד',
    explanation:
      'אירועי ARP חריגים (הרבה שינויים בין IP ל-MAC) עלולים לרמוז על ARP Spoofing / MITM מקומי — ששונה מניתוב חיצוני.',
  },

  // --- Active Directory Attacks (6 cards) ---
  {
    id: 'trip-ad-01',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'היררכיית Active Directory: Forest → Tree → Domain → OU',
    answer: 'Forest הוא גבול האבטחה העליון, Domain מאגד זהויות, ו-OU (Organizational Unit) משמש להחלת GPO',
    explanation:
      'הבנת המבנה עוזרת להבין היקף פגיעה: פריצת OU מוגבלת למחשבים בו, בעוד פריצת Domain או Forest משמעותה שליטה רחבה על כל הדומיין והאמון (Trusts).',
  },
  {
    id: 'trip-ad-02',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'GPO (Group Policy Object) ו-SYSVOL',
    answer: 'GPO מגדיר תצורת אבטחה והפעלה לתחנות; הקבצים שלו מאוחסנים בשיתוף SYSVOL ב-DC',
    explanation:
      'מכיוון שכל תחנה מושכת GPO מה-SYSVOL, עריכה לא-מורשית של GPO עלולה להפיץ התמדה או שינוי הרשאות למאות תחנות במקביל.',
  },
  {
    id: 'trip-ad-03',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'easy',
    type: 'mcq',
    question: 'היכן נשמרים פרטי החשבונות וה-Hashes של כל משתמשי הדומיין ב-Domain Controller?',
    options: [
      'בקובץ NTDS.dit',
      'בקובץ מקומי C:\\Windows\\Temp\\users.log',
      'בטבלת ה-Registry של תחנת המשתמש הפעיל',
      'בתיקיית Downloads של חשבון ה-Guest המקומי',
    ],
    option_notes: {
      'בקובץ מקומי C:\\Windows\\Temp\\users.log':
        'אין קובץ כזה ששומר חומרי אימות של Active Directory.',
      'בטבלת ה-Registry של תחנת המשתמש הפעיל':
        'בתחנות נשמר קובץ SAM לחשבונות מקומיים בלבד, לא לחשבונות דומיין.',
      'בתיקיית Downloads של חשבון ה-Guest המקומי':
        'תיקיית הורדות אינה מאחסנת את מסד הנתונים של Active Directory.',
    },
    answer: 'בקובץ NTDS.dit',
    explanation:
      'SAM שומר חשבונות מקומיים בתחנה יחידה; NTDS.dit הוא מסד הנתונים המרכזי של AD ב-DC. כל גישה חריגה אליו מחייבת תגובה ברמת אירוע חמור.',
  },
  {
    id: 'trip-ad-04',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות AD וזהויות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Kerberos PAC (Privilege Attribute Certificate) וזמן תוקף כרטיס',
    answer: 'חלק חתום בתוך כרטיס Kerberos שמפרט את ה-SID והקבוצות של המשתמש (תוקף טיפוסי כ-10 שעות)',
    explanation:
      'ה-PAC חוסך לשרתי יעד לשאול את ה-DC בכל גישה באיזה קבוצות המשתמש חבר — ולכן גם אחרי הסרת משתמש מקבוצה, כרטיס קיים עשוי להישאר תקף עד לפקיעתו.',
  },
  {
    id: 'trip-ad-05',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Golden Ticket מול Silver Ticket (הבדל הגנתי)',
    answer: 'Golden מזייף TGT עם מפתח krbtgt (גישה לכל שירות בדומיין); Silver מזייף TGS לשירות יחיד',
    explanation:
      'כדי לבטל חשד ל-Golden Ticket מבצעים איפוס כפול ל-krbtgt. ל-Silver Ticket צריך להחליף את סיסמת חשבון השירות/המחשב הרלוונטי.',
  },
  {
    id: 'trip-ad-06',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'BloodHound Shortest Path (זווית הגנתית ל-Hardening)',
    answer: 'בדיקה של מסלולי הרשאות עקיפים (קבוצות מקוננות, ACL, Sessions) כדי לנתק נתיבי הסלמה ל-DA',
    explanation:
      'במניעה, אנשי Blue Team סוגרים נקודות "גשר" כמו הרשאות WriteDACL/GenericAll מיותרות או התחברויות של Domain Admin לתחנות קצה לא מוקשחות.',
  },

  // --- Windows Event IDs & Sysmon (6 cards, subtopic != 'Logon Types') ---
  {
    id: 'trip-win-01',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'יסודות EVTX ו-Sysmon',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'נתיב שמירת קובצי Windows Event Logs (.evtx)',
    answer: 'C:\\Windows\\System32\\winevt\\Logs',
    explanation:
      'כשאוספים ראיות ב-KAPE או בדיסק קשיח ללא SIEM, כאן יושבים Security.evtx, System.evtx, PowerShell Operational ו-Sysmon Operational.',
  },
  {
    id: 'trip-win-02',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'יסודות EVTX ו-Sysmon',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את ה-Event ID בלוג Security שמתעד ניקוי/מחיקה של יומן האבטחה:',
    code_snippet: 'Windows Security Event ID ___ — The audit log was cleared',
    chips: ['1102', '4624', '7045', '4740'],
    answer: '1102',
    explanation:
      'Event ID 1102 (Security) ו-Event ID 104 (System) הם התראות חמורות על מחיקת לוגים — טכניקת טשטוש ראיות נפוצה (Anti-Forensics).',
  },
  {
    id: 'trip-win-03',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'יסודות EVTX ו-Sysmon',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 4740 (Windows Security)',
    answer: 'נעילת חשבון משתמש (Account Lockout) לאחר ריבוי כישלונות אימות',
    explanation:
      'מופיע ב-Domain Controller ומציג בשדה CallerComputerName את שם התחנה שממנה הגיעו הניסיונות — מצוין לאיתור Password Spraying או שירות עם סיסמה ישנה.',
  },
  {
    id: 'trip-win-04',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'יסודות EVTX ו-Sysmon',
    difficulty: 'medium',
    type: 'mcq',
    question: 'איזה שדה ב-Event 4624 מראה אם ההתחברות בוצעה ב-Kerberos או ב-NTLM?',
    options: [
      'AuthenticationPackageName',
      'ParentProcessName בנתיב ההרצה המקורי',
      'CommandLine של התהליך המארח בתחנה',
      'DestinationHostname מתוך לוג Sysmon',
    ],
    option_notes: {
      'ParentProcessName בנתיב ההרצה המקורי':
        'שדה זה מופיע ביצירת תהליך (4688/Sysmon 1) ולא בלוג התחברות 4624.',
      'CommandLine של התהליך המארח בתחנה':
        'שדה שורת פקודה אינו מתאר את פרוטוקול האימות ב-4624.',
      'DestinationHostname מתוך לוג Sysmon':
        'שדה רשת מ-Sysmon 3 שאינו נמצא באירוע Security 4624.',
    },
    answer: 'AuthenticationPackageName',
    explanation:
      'בסביבת AD תקינה רוב החיבורים משתמשים ב-Kerberos; ריבוי כניסות NTLM מ-IP לא שגרתי (למשל לצד Logon Type 3) מדליק נורה לבדיקת PtH או Relay.',
  },
  {
    id: 'trip-win-05',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'יסודות EVTX ו-Sysmon',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Sysmon Event ID 7 (ImageLoaded)',
    answer: 'מתעד טעינת קובץ DLL לתוך תהליך פעיל כולל חתימה דיגיטלית ו-Hash',
    explanation:
      'שימושי לאיתור DLL Hijacking/Sideloading וטעינת DLL לא חתום מתיקיות חריגות כמו Temp או AppData. מומלץ לסנן היטב כי הוא רועש מאוד.',
  },
  {
    id: 'trip-win-06',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'יסודות EVTX ו-Sysmon',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את מספר אירוע Sysmon המתעד שאילתת DNS יחד עם ה-ProcessGuid שיזם אותה:',
    code_snippet: 'Sysmon Event ID ___ — DNS Query (QueryName + QueryResults + Image)',
    chips: ['22', '3', '8', '15'],
    answer: '22',
    explanation:
      'בניגוד ללוג DNS רגיל בשרת שמראה רק IP מקור, Sysmon 22 מראה בדיוק איזה תהליך בתחנה ביצע את השאילתה לדומיין החשוד.',
  },

  // --- Linux Forensics (6 cards) ---
  {
    id: 'trip-lin-01',
    topic: 'Linux Forensics',
    subtopic: 'לוגים ואימות (Logs & Auth)',
    difficulty: 'medium',
    type: 'flashcard',
    question: '/etc/passwd מול /etc/shadow ב-Linux',
    answer: '/etc/passwd קריא לכולם ומכיל רשומות משתמשים ו-UID; /etc/shadow מוגן ומכיל Hashes של סיסמאות',
    explanation:
      'בחקירת Linux, חפשו משתמשים חדשים ב-/etc/passwd עם UID 0 (שקול ל-root) או מעטפת פעילה (/bin/bash) למשתמש שירות שאמור להיות nologin.',
  },
  {
    id: 'trip-lin-02',
    topic: 'Linux Forensics',
    subtopic: 'פקודות חקירה ו-Live Triage',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'הרשאות SUID ו-SGID ב-Linux (4000 / 2000)',
    answer: 'קובץ הרצה עם SUID רץ בהרשאות בעל הקובץ (לרוב root) גם כשהמשתמש הפשוט הפעיל אותו',
    explanation:
      'תוקפים מחפשים בינאריים חריגים עם SUID כדי לבצע הסלמת הרשאות. ב-Live Triage סורקים עם `find / -perm -4000 2>/dev/null`.',
  },
  {
    id: 'trip-lin-03',
    topic: 'Linux Forensics',
    subtopic: 'לוגים ואימות (Logs & Auth)',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את הפקודה ב-Linux לצפייה בלוגי שירות SSH (systemd journal) בשעה האחרונה:',
    code_snippet: '___ -u ssh --since "1 hour ago"',
    chips: ['journalctl', 'systemctl', 'netstat', 'lsblk'],
    answer: 'journalctl',
    explanation:
      'במערכות מודרניות (Ubuntu/Debian/RHEL), journalctl מרכז את לוגי המערכת והשירותים גם כשאין rsyslog מסורתי.',
  },
  {
    id: 'trip-lin-04',
    topic: 'Linux Forensics',
    subtopic: 'פקודות חקירה ו-Live Triage',
    difficulty: 'medium',
    type: 'flashcard',
    question: '/tmp ו-/dev/shm בחקירת Linux',
    answer: 'תיקיות הניתנות לכתיבה לכל משתמש; /dev/shm יושב ישירות ב-RAM ולכן נעלם באתחול',
    explanation:
      'בדומה ל-Temp ו-ProgramData ב-Windows, אלו המקומות הראשונים לבדוק ב-Linux לאיתור סקריפטים, כלים זמניים או קובצי Staging.',
  },
  {
    id: 'trip-lin-05',
    topic: 'Linux Forensics',
    subtopic: 'פקודות חקירה ו-Live Triage',
    difficulty: 'medium',
    type: 'mcq',
    question: 'איזו פקודה ב-Linux מציגה אילו תהליכים מחזיקים קבצים פתוחים או שקעי רשת (sockets) פעילים?',
    options: [
      'lsof -i -n -P',
      'chmod 644 /etc/hosts לשינוי הרשאות קריאה',
      'crontab -l להצגת משימות מתוזמנות למשתמש',
      'sha256sum לבדיקת תקינות וחתימה של קובץ',
    ],
    option_notes: {
      'chmod 644 /etc/hosts לשינוי הרשאות קריאה':
        'chmod משנה הרשאות קבצים ולא מציגה תהליכים או חיבורי רשת.',
      'crontab -l להצגת משימות מתוזמנות למשתמש':
        'crontab מציגה משימות מתוזמנות (Persistence) ולא חיבורי רשת פעילים.',
      'sha256sum לבדיקת תקינות וחתימה של קובץ':
        'sha256sum מחשבת Hash של קובץ ואינה בודקת sockets פתוחים.',
    },
    answer: 'lsof -i -n -P',
    explanation:
      'lsof (List Open Files) יחד עם -i -n -P מראה תהליך, PID, IP ופורט ללא השהיית רזולוציית DNS — מושלם לזיהוי קשרים חשודים בזמן אמת.',
  },
  {
    id: 'trip-lin-06',
    topic: 'Linux Forensics',
    subtopic: 'Persistence בלינוקס',
    difficulty: 'medium',
    type: 'flashcard',
    question: '.bash_history וסימני שיבוש כמו HISTSIZE=0 או קישור ל-/dev/null',
    answer: 'מעידים על ניסיון להסתיר פקודות שהורצו במעטפת על ידי השבתת רישום ההיסטוריה',
    explanation:
      'היסטוריית bash אינה אמינה לבדה (קל לערוך אותה). אם מוצאים `HISTFILE=/dev/null`, הצליבו מיד מול auditd, SSH logs וזמני שינוי קבצים.',
  },

  // --- Splunk SPL & KQL (4 cards) ---
  {
    id: 'trip-spl-01',
    topic: 'Splunk SPL & KQL',
    subtopic: 'פקודות SPL בסיסיות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'stats מול eventstats ב-Splunk SPL',
    answer: 'stats מכווץ את השורות לטבלת סיכום; eventstats מוסיף את החישוב כעמודה לכל שורה מקורית',
    explanation:
      'eventstats מעולה כשצריך להשוות כל אירוע בודד מול הסטטיסטיקה הכוללת (למשל `where count > 5`) בלי לאבד את שדות המקור.',
  },
  {
    id: 'trip-spl-02',
    topic: 'Splunk SPL & KQL',
    subtopic: 'פקודות SPL בסיסיות',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את הפקודה ב-SPL כדי לחלק את האירועים לחלונות זמן של 5 דקות:',
    code_snippet: 'EventCode=4625 | ___ span=5m _time | stats count by _time src_ip',
    chips: ['bin', 'sort', 'dedup', 'head'],
    answer: 'bin',
    explanation:
      'bin (או bucket) מקבץ ערכים רציפים כמו _time לחלונות זמן אחידים — קריטי לזיהוי קפיצות Burst ב-Password Spraying ו-Beaconing.',
  },
  {
    id: 'trip-spl-03',
    topic: 'Splunk SPL & KQL',
    subtopic: 'Elastic & Sentinel KQL',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את אופרטור הקיבוץ ב-KQL (Sentinel/Defender) המקביל ל-stats ב-Splunk:',
    code_snippet: 'SecurityEvent | where EventID == 4625 | ___ count() by IpAddress',
    chips: ['summarize', 'stats', 'group', 'project'],
    answer: 'summarize',
    explanation:
      'summarize הוא האופרטור המרכזי לצבירה ב-KQL (כגון count(), dcount(), min(TimeGenerated), max(TimeGenerated)).',
  },
  {
    id: 'trip-spl-04',
    topic: 'Splunk SPL & KQL',
    subtopic: 'Elastic & Sentinel KQL',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'extend מול project ב-KQL',
    answer: 'extend מוסיף עמודה מחושבת חדשה ושומר את הקיימות; project בוחר רק את העמודות שיוצגו',
    explanation:
      'דמיינו ש-extend מקביל ל-eval ב-Splunk, ו-project מקביל ל-table. שימוש מוקדם ב-project מקל על קריאת תוצאות בחקירה מהירה.',
  },

  // =========================================================================
  // PART B: 20 Hard Cross-Topic Combined Investigation Scenarios
  // =========================================================================
  {
    id: 'trip-comb-01',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'mcq',
    question: 'ציר זמן משולב מראה: winword.exe → powershell -enc → Sysmon 3 ל-IP ציבורי → Zeek POST עם multipart/form-data. מהו השלב החמור ביותר שאומת?',
    options: [
      'חשד סביר ל-Exfiltration הדורש בדיקת Bytes',
      'זוהי רק פתיחה תמימה של מסמך Word ללא רשת',
      'הוכחה סופית לביצוע DCSync על ה-Domain Controller',
      'תקלת DNS שגרמה לשרת להחזיר שגיאות 404 חוזרות',
    ],
    option_notes: {
      'זוהי רק פתיחה תמימה של מסמך Word ללא רשת':
        'קיימת שרשרת מלאה של תהליך בן PowerShell מוצפן, חיבור יוצא ובקשת העלאה POST.',
      'הוכחה סופית לביצוע DCSync על ה-Domain Controller':
        'אין בתרחיש שום אזכור ל-Event 4662 או שכפול AD מול ה-DC.',
      'תקלת DNS שגרמה לשרת להחזיר שגיאות 404 חוזרות':
        'הראיה מראה חיבור יוצא ובקשת POST עם multipart/form-data, לא שגיאות DNS.',
    },
    answer: 'חשד סביר ל-Exfiltration הדורש בדיקת Bytes',
    explanation:
      'שרשרת Execution → C2/POST מחייבת בידוד התחנה ובדיקת נפח נתונים יוצא (BytesSent ב-Zeek/SRUM) לפני הכרזה ודאית על גניבת מידע.',
  },
  {
    id: 'trip-comb-02',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'mcq',
    question: 'מאות אירועי 4625 (0xC000006A) על 40 משתמשים → 4624 יחיד (Type 3) → 4648 → שרת 7045 חדש. מה קרה?',
    options: [
      'Password Spraying מוצלח ולאחריו תנועה והתמדה',
      'עדכון אוטומטי לגיטימי של Windows Update בדומיין',
      'בעיית Clock Skew ששיבשה את כל כרטיסי Kerberos',
      'ניסיון Enumeration של שמות משתמשים שנכשל לגמרי',
    ],
    option_notes: {
      'עדכון אוטומטי לגיטימי של Windows Update בדומיין':
        'עדכוני מערכת אינם יוצרים מאות כשלונות 4625 על משתמשים רבים.',
      'בעיית Clock Skew ששיבשה את כל כרטיסי Kerberos':
        'שגיאת 0xC000006A היא סיסמה שגויה מפורשת, לא פער זמן.',
      'ניסיון Enumeration של שמות משתמשים שנכשל לגמרי':
        'אחרי הכשלונות יש 4624 מוצלח, 4648 ו-7045 — ולכן זה לא נעצר בכישלון.',
    },
    answer: 'Password Spraying מוצלח ולאחריו תנועה והתמדה',
    explanation:
      'שילוב 4625 על משתמשים רבים עם 0xC000006A (סיסמה שגויה) + כניסת 4624 + Explicit Creds (4648) + שירות חדש (7045) הוא תבנית תקיפה רב-שלבית מלאה.',
  },
  {
    id: 'trip-comb-03',
    topic: 'Active Directory Attacks',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'mcq',
    question: 'ב-DC: קפיצה של 4769 (RC4) ממשתמש רגיל → התחברות 4624 Type 10 לשרת IT → אירוע 4662 Replication מ-WS04. מה המיקוד המיידי?',
    options: [
      'השבתת המשתמש, בידוד WS04 ואימות 4662',
      'מחיקת קובץ hosts בתחנה וסגירת ההתראה כ-FP',
      'איפוס סיסמת המשתמש בלבד ללא בדיקת krbtgt',
      'הפעלה מחדש של שירות הדפסה על ה-Domain Controller',
    ],
    option_notes: {
      'מחיקת קובץ hosts בתחנה וסגירת ההתראה כ-FP':
        'התראה משולבת של Kerberoasting + RDP + שכפול לא-מורשה אינה FP.',
      'איפוס סיסמת המשתמש בלבד ללא בדיקת krbtgt':
        'שכפול AD מחשבון לא-DC (DCSync) מסכן את כל הדומיין ומחייב בדיקת חשיפת krbtgt וסשנים פעילים.',
      'הפעלה מחדש של שירות הדפסה על ה-Domain Controller':
        'אין קשר לשירות ההדפסה; מדובר בחשד חמור לחשיפת דומיין.',
    },
    answer: 'השבתת המשתמש, בידוד WS04 ואימות 4662',
    explanation:
      'השרשרת מצביעה על Kerberoasting → שימוש בחשבון שירות עם הרשאות → חשד ל-DCSync. מכילים מיד, בודקים את DC logs ומתכננים שחזור דומיין אם השכפול הצליח.',
  },
  {
    id: 'trip-comb-04',
    topic: 'Linux Forensics',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'mcq',
    question: 'בשרת Web לינוקס: `apache` הפעיל `sh` → קובץ ב-`/tmp/.x` → שורה חדשה ב-crontab → חיבור יוצא ב-`ss -tp`. מה סדר הפעולה הנכון?',
    options: [
      'לשמר ראיות, לבודד השרת ולמפות PID ו-IP',
      'למחוק את `/tmp/.x` ולהשאיר את השרת באוויר',
      'להריץ את `/tmp/.x` כ-root כדי לבדוק מה הוא עושה',
      'לאפס רק סיסמת SSH ולהתעלם מהשורה ב-crontab',
    ],
    option_notes: {
      'למחוק את `/tmp/.x` ולהשאיר את השרת באוויר':
        'מחיקת הקובץ משמידה ראיות ומשאירה התמדה פעילה ב-crontab.',
      'להריץ את `/tmp/.x` כ-root כדי לבדוק מה הוא עושה':
        'לעולם לא מריצים קובץ חשוד על שרת ייצור (ובמיוחד לא כ-root).',
      'לאפס רק סיסמת SSH ולהתעלם מהשורה ב-crontab':
        'התמדה ב-crontab תחזיר את הגישה גם לאחר איפוס סיסמת SSH.',
    },
    answer: 'לשמר ראיות, לבודד השרת ולמפות PID ו-IP',
    explanation:
      'התהליך מציג ניצול שרת Web → Staging ב-`/tmp` → Persistence ב-cron → תקשורת יוצאת. חובה לתעד, לבודד, להסיר את ההתמדה רק אחרי שימור ולתקן את הפירצה המקורית.',
  },
  {
    id: 'trip-comb-05',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'mcq',
    question: 'ב-Memory Dump: תהליך `svchost.exe` מופיע רק ב-`psscan`, עם אזור RWX ב-`vadinfo` ו-Parent `explorer.exe`. מה החזקה המדויקת?',
    options: [
      'חשד חזק להזרקה או התחזות שמחייב dump ו-hashes',
      'פעילות תקינה כי explorer.exe הוא אב רשמי של svchost',
      'תקלה מקרית ב-BIOS שאינה קשורה לחקירת אבטחה כלל',
      'הוכחה שהתוקף מחק פיזית את כרטיס הזיכרון מהמחשב',
    ],
    option_notes: {
      'פעילות תקינה כי explorer.exe הוא אב רשמי של svchost':
        'האב התקין היחיד של svchost.exe הוא services.exe ולא explorer.exe.',
      'תקלה מקרית ב-BIOS שאינה קשורה לחקירת אבטחה כלל':
        'שילוב של הסתרה מ-pslist, הרשאות RWX והורה לא תקין הוא אנומליה אבטחתית מובהקת.',
      'הוכחה שהתוקף מחק פיזית את כרטיס הזיכרון מהמחשב':
        'הזיכרון נלכד ונותח בהצלחה — מדובר בתהליך מוסתר או שהסתיים.',
    },
    answer: 'חשד חזק להזרקה או התחזות שמחייב dump ו-hashes',
    explanation:
      'שילוב של שלושה דגלים אדומים ב-Windows Internals ו-Volatility 3 (`explorer` כאב ל-`svchost`, פער `psscan`/`pslist`, ואזור RWX פרטי) מצדיק חילוץ מיידי והצלבה חוצת-תחנות.',
  },
  {
    id: 'trip-comb-06',
    topic: 'Timeline & Time Sync',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'mcq',
    question: 'שרת A (UTC+2) מראה Event 4648 ב-15:00, שרת B (UTC) מראה 4624 ב-13:01, ו-NTP בשרת B מאחר ב-2 דקות. מתי התרחש 4624 בפועל?',
    options: [
      'ב-13:03 UTC (כ-3 דקות אחרי 4648)',
      'ב-12:59 UTC (לפני שנשלח אירוע 4648)',
      'ב-15:01 UTC (שעתיים אחרי אירוע 4648)',
      'ב-11:01 UTC (שעתיים לפני שרת A)',
    ],
    option_notes: {
      'ב-12:59 UTC (לפני שנשלח אירוע 4648)':
        'שרת B מאחר, כלומר השעון שלו מציג שעה מוקדמת מדי — יש להוסיף 2 דקות, לא לחסר.',
      'ב-15:01 UTC (שעתיים אחרי אירוע 4648)':
        'שרת B כבר ב-UTC, בעוד שרת A הוא UTC+2 (15:00 מקומי = 13:00 UTC).',
      'ב-11:01 UTC (שעתיים לפני שרת A)':
        'שגיאה בכיוון ההמרה: אין להוריד שעתיים משרת שכבר מדווח ב-UTC.',
    },
    answer: 'ב-13:03 UTC (כ-3 דקות אחרי 4648)',
    explanation:
      'נירמול: שרת A 15:00 (UTC+2) = 13:00 UTC. שרת B מאחר ב-2 דקות, לכן 13:01 בשעונו = 13:03 UTC. הסדר לוגי לחלוטין (4648 → 4624).',
  },
  {
    id: 'trip-comb-07',
    topic: 'DFIR & Velociraptor',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'mcq',
    question: 'ב-KAPE: `invoice.pdf.exe` נמצא עם ZoneId=3, קובץ Prefetch תואם, ואפס חתימה דיגיטלית — אך אין לוג Sysmon 1. מהי המסקנה?',
    options: [
      'הקובץ הורד מהאינטרנט והורץ בתחנה לפחות פעם אחת',
      'הקובץ רק ירד לתיקיית ההורדות ומעולם לא הופעל',
      'אין שום ראיית הרצה כי Sysmon 1 חסר ב-SIEM',
      'הקובץ הועבר דרך USB מקומי ללא גישה לאינטרנט',
    ],
    option_notes: {
      'הקובץ רק ירד לתיקיית ההורדות ומעולם לא הופעל':
        'קיום קובץ Prefetch תואם מהווה ראיית הרצה חזקה ב-Windows.',
      'אין שום ראיית הרצה כי Sysmon 1 חסר ב-SIEM':
        'היעדר Sysmon אינו מבטל ארטיפקט פורנזי מקומי כמו Prefetch.',
      'הקובץ הועבר דרך USB מקומי ללא גישה לאינטרנט':
        'ZoneId=3 (Mark of the Web) מציין הורדה מאזור האינטרנט.',
    },
    answer: 'הקובץ הורד מהאינטרנט והורץ בתחנה לפחות פעם אחת',
    explanation:
      'ZoneId=3 מאמת מקור אינטרנטי (MOTW), ו-Prefetch משלים את פערי הלוג של Sysmon ומאמת שהבינארי הופעל לפחות פעם אחת.',
  },
  {
    id: 'trip-comb-08',
    topic: 'Detection Engineering',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'mcq',
    question: 'חוק זיהוי ל-Beaconing מציף 500 התראות ביום משרתים שמדברים עם ספק ענן CDN מוכר. מהו השיפור הנכון ביותר?',
    options: [
      'לצלב מול ProcessGuid, דומיין SNI ובייסליין היסטורי',
      'להשבית את חוק ה-Beaconing לחלוטין כדי להוריד עומס',
      'לחסום את כל טווח ה-IP של ספק הענן בחומת האש',
      'להוסיף החרגה גורפת לכל חיבור יוצא על פורט 443',
    ],
    option_notes: {
      'להשבית את חוק ה-Beaconing לחלוטין כדי להוריד עומס':
        'השבתה מלאה יוצרת Blind Spot מסוכן (False Negative).',
      'לחסום את כל טווח ה-IP של ספק הענן בחומת האש':
        'חסימת ספק CDN תשבית אפליקציות עסקיות לגיטימיות רבות.',
      'להוסיף החרגה גורפת לכל חיבור יוצא על פורט 443':
        'פורט 443 הוא הפורט הנפוץ ביותר גם לתעבורת C2 מוצפנת.',
    },
    answer: 'לצלב מול ProcessGuid, דומיין SNI ובייסליין היסטורי',
    explanation:
      'הקטנת FP ללא עיוורון דורשת החרגה מדויקת: שילוב של תהליך חתום + דומיין SNI מאושר + השוואה להתנהגות היסטורית של התחנה.',
  },
  {
    id: 'trip-comb-09',
    topic: 'Splunk SPL & KQL',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'fill_blank',
    question: 'השלם את הפקודה לחיבור אירועי Sysmon 1 (יצירה) ו-Sysmon 3 (רשת) לאותו תהליך ייחודי:',
    code_snippet: 'index=sysmon (EventCode=1 OR EventCode=3) | stats values(Image) values(DestinationIp) by ___',
    chips: ['ProcessGuid', 'ProcessId', 'TargetUserName', 'EventRecordID'],
    answer: 'ProcessGuid',
    explanation:
      'ProcessGuid אינו ממוחזר כמו ProcessId (PID), ולכן הוא המפתח האמין ביותר לקורלציית Event 1 → Event 3 → Event 11 באותו תהליך.',
  },
  {
    id: 'trip-comb-10',
    topic: 'Splunk SPL & KQL',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'fill_blank',
    question: 'השלם את שדה ה-Event Code לאיתור שכפול AD חשוד מחשבון שאינו Domain Controller:',
    code_snippet: 'index=winsec EventCode=___ AccessMask=0x100 NOT Account_Name="*DC*"',
    chips: ['4662', '4769', '4625', '7045'],
    answer: '4662',
    explanation:
      'Event ID 4662 עם AccessMask 0x100 (Control Access) וזכויות שכפול, כשהחשבון אינו DC מאושר, הוא ליבת זיהוי ה-DCSync.',
  },
  {
    id: 'trip-comb-11',
    topic: 'Splunk SPL & KQL',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'fill_blank',
    question: 'השלם את הסינון ב-KQL לאיתור כניסות רשת/RDP מוצלחות שהגיעו מ-IP חיצוני:',
    code_snippet: 'SecurityEvent | where EventID == 4624 and ___ in (3, 10) and not(ipv4_is_private(IpAddress))',
    chips: ['LogonType', 'Status', 'SubjectLogonId', 'AuthenticationPackageName'],
    answer: 'LogonType',
    explanation:
      'LogonType 3 (Network/SMB) ו-LogonType 10 (RDP) מ-IP לא פרטי (`!ipv4_is_private`) הם שילוב קריטי בציד חדירה חיצונית.',
  },
  {
    id: 'trip-comb-12',
    topic: 'DFIR & Velociraptor',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'fill_blank',
    question: 'השלם את הדגל ב-PowerShell לאיתור זרמי ADS (כגון Zone.Identifier) על קובץ חשוד:',
    code_snippet: 'Get-Item -Path C:\\Users\\bob\\Downloads\\invoice.zip ___ *',
    chips: ['-Stream', '-Force', '-Recurse', '-Include'],
    answer: '-Stream',
    explanation:
      'דגל -Stream * מציג את כל הזרמים הנסתרים בקובץ NTFS, כולל Zone.Identifier שמכיל את URL ההורדה (MOTW).',
  },
  {
    id: 'trip-comb-13',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'fill_blank',
    question: 'השלם את המזהה המדויק לקורלציית סשן שלם בין 4624 → 4672 → 4688:',
    code_snippet: 'index=winsec (EventCode=4624 OR EventCode=4672 OR EventCode=4688) | stats values(EventCode) values(NewProcessName) by host ___',
    chips: ['LogonId', 'ProcessId', 'SourcePort', 'RecordNumber'],
    answer: 'LogonId',
    explanation:
      'LogonId (או SubjectLogonId / TargetLogonId בהתאם לאירוע) קושר את ההרשאות המיוחדות והתהליכים ישירות לאותו סשן התחברות.',
  },
  {
    id: 'trip-comb-14',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'fill_blank',
    question: 'השלם את התוסף ב-Volatility 3 לאיתור אזורי זיכרון פרטיים עם הרשאות RWX:',
    code_snippet: 'vol -f mem.raw ___ --pid 3412',
    chips: ['windows.vadinfo', 'windows.pslist', 'windows.sessions', 'windows.filescan'],
    answer: 'windows.vadinfo',
    explanation:
      'windows.vadinfo חושף טווחי זיכרון וירטואליים והרשאות הגנה (כמו PAGE_EXECUTE_READWRITE) כדי לאתר הזרקות קוד בזיכרון.',
  },
  {
    id: 'trip-comb-15',
    topic: 'Network & Responder',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'flashcard',
    question: 'תרחיש משולב: LLMNR (5355) + 4624 NTLM + SMB (445) + 7045 משרת לא-מוכר',
    answer: 'זיהום מקומי דרך Responder/Relay שהמשיך לשימוש באישורים ותנועה רוחבית עם שירות מרוחק',
    explanation:
      'סדר האימות: לבדוק שאילתת DNS שנכשלה → NetNTLM שנלכד או הועבר → חיבור SMB ל-ADMIN$ → יצירת שירות מרוחק. הקשחה: השבתת LLMNR/NBT-NS ואכיפת SMB Signing.',
  },
  {
    id: 'trip-comb-16',
    topic: 'Active Directory Attacks',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'flashcard',
    question: 'תרחיש משולב: 4799 + 5379 + BloodHound JSON/ZIP בתיקיית ProgramData',
    answer: 'שלב Discovery & Collection מקדים לתנועה רוחבית — יש למפות את היקף ההרשאות שנאספו ולוודא אם יצא ZIP החוצה',
    explanation:
      '4799 מציג מניית קבוצות מקומיות, 5379 קריאת Credential Manager, ו-ZIP מ-SharpHound מצביע על איסוף מפת AD. לאמת עם לוגי רשת אם הייתה יציאה (Exfiltration).',
  },
  {
    id: 'trip-comb-17',
    topic: 'DFIR & Velociraptor',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'flashcard',
    question: 'תרחיש משולב: חיבור `\\\\tsclient` ב-RDP + חותמת `SIGN.MEDIA` + עלייה ב-BytesSent ב-SRUM',
    answer: 'חשד להעברת קבצים אל/מהתחנה המקומית דרך מיפוי כונן RDP או מדיה חיצונית + שליחה החוצה',
    explanation:
      'כדי לאמת מה יצא: הצליבו Shellbags/LNK/USBSTOR עם `SRUDB.dat` (SrumECmd) ולוגי Event 4624 Type 10 + 5140/5145.',
  },
  {
    id: 'trip-comb-18',
    topic: 'MITRE ATT&CK',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'flashcard',
    question: 'תרחיש מיפוי: כיצד ממפים שרשרת `Macro → PowerShell → Run Key → RDP → ZIP` בדוח מקצועי?',
    answer: 'Initial Access / Execution → Persistence → Lateral Movement → Collection (ו-Exfiltration רק אם אומתה יציאה)',
    explanation:
      'כל שלב מקבל סטטוס Confirmed רק עם ראיה ישירה מתאימה, ומקפידים לא לסמן Exfiltration או Credential Access ללא הוכחה טכנית.',
  },
  {
    id: 'trip-comb-19',
    topic: 'Windows Internals',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'flashcard',
    question: 'תרחיש משולב: Sysmon 10 (`lsass.exe`) + 4648 (Explicit Creds) + WmiPrvSE.exe בשרת יעד',
    answer: 'חשד לגישה לחומרי אימות בזיכרון ולאחריה הרצה מרוחקת באמצעות WMI בשרת שכן',
    explanation:
      'אמת ב-Sysmon 10 את `GrantedAccess` ו-`SourceImage` (לשלול AV/EDR). אחר כך עקוב אחרי `TargetUserName` ב-4648 ותהליך הבן של `WmiPrvSE.exe` בשרת היעד.',
  },
  {
    id: 'trip-comb-20',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'תרחישים משולבים (חוצה-נושאים)',
    difficulty: 'hard',
    isCombinedScenario: true,
    type: 'flashcard',
    question: 'תרחיש סגירה: אחרי זיהוי חדירה מלאה עד DC — אילו 4 בדיקות מוכיחות Eradication & Recovery אמיתי?',
    answer: '1) אימות ניתוק סשנים ואיפוס krbtgt כפול 2) הסרת התמדות/שירותים 3) Reimage לתחנות נגועות 4) ניטור נקי רציף',
    explanation:
      'סגירת כרטיס לפני אימות פעיל עלולה להשאיר את התוקף בפנים. תמיד מצרפים גם כללי זיהוי חדשים ושיפורי הקשחה (ASR, gMSA, MFA, סגירת פערי לוגים).',
  },
];
