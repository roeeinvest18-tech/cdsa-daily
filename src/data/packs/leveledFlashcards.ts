import type { Card } from '../../types';

export const LEVELED_FLASHCARDS: Card[] = [
  // =========================================================================
  // MEDIUM FLASHCARDS (בינוני — תרחיש קצר / רצף של 2 אירועים / פרשנות)
  // =========================================================================
  {
    id: 'fc-med-4624-after-4625',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'תרגול וחקירה (Triage)',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'Event ID 4624 מופיע מיד לאחר 10 ניסיונות התחברות שנכשלו (Event 4625) מאותה כתובת IP — מה המשמעות?',
    answer: 'חשד מיידי ל-Brute Force או Password Spraying שהצליח!',
    explanation:
      'הרצף הזה מעיד שהתוקף כנראה הצליח לנחש סיסמה אחרי ניסיונות כושלים. מיד בודקים ב-4624 את TargetUserName, IpAddress ו-LogonType (למשל RDP Type 10 או רשת Type 3), ועוקבים אחרי 4688/Sysmon 1 לראות מה הריץ מיד אחרי הכניסה.',
  },
  {
    id: 'fc-med-4625-0x6a-lock',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: '4625 Failure Codes',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'באירועי 4625 חוזרים קוד SubStatus 0xC000006A ואחריו 0xC0000234 על אותו משתמש — מה קרה?',
    answer: 'התוקף פגע בשם משתמש קיים, ניסה סיסמאות שגויות, ולבסוף החשבון ננעל',
    explanation:
      'קוד 0xC000006A אומר ששם המשתמש נכון אבל הסיסמה שגויה (מידע שהתוקף מנצל), והמעבר ל-0xC0000234 אומר שמנגנון הנעילה נכנס לפעולה. חשוב לבדוק את כתובת המקור (IpAddress) לפני שהתוקף יעבור לחשבון הבא.',
  },
  {
    id: 'fc-med-4648-after-4624',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'תרגול וחקירה (Triage)',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'משתמש רגיל התחבר למחשב (4624) ודקה לאחר מכן נרשם Event ID 4648 עם TargetUserName של אדמין — מה זה אומר?',
    answer: 'ניסיון להשתמש בהרשאות מפורשות (runas / Explicit Credentials) להסלמת גישה',
    explanation:
      'אירוע 4648 מתעד פתיחת תהליך או חיבור רשת תוך שימוש בשם וסיסמה של חשבון אחר. אם משתמש רגיל מנסה להריץ תהליך תחת חשבון Admin או שירות, יש לבדוק מיד את שדה ProcessName ואת השרת שאליו כוון החיבור.',
  },
  {
    id: 'fc-med-4720-4728',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'תרגול וחקירה (Triage)',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'נרשמו Event ID 4720 ודקה אחריו Event ID 4728 (או 4732) תחת אותו SubjectUserName — מה המשמעות?',
    answer: 'יצירת חשבון משתמש חדש וצירופו המיידי לקבוצת אבטחה פריבילגית (Backdoor Admin)',
    explanation:
      'כדי לשמור לעצמו גישת מנהל קבועה, תוקף יוצר משתמש מקומי או דומייני (4720) ומיד מוסיף אותו לקבוצת Administrators המקומית (4732) או Domain Admins הגלובלית (4728). בודקים מי ביצע את הפעולה (SubjectUserName) והאם מדובר בתהליך IT מאושר.',
  },
  {
    id: 'fc-med-1102-after-activity',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'תרגול וחקירה (Triage)',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'נראה רצף של הרצות PowerShell חריגות ולאחריו מופיע Event ID 1102 — מה זה אומר למתחקר?',
    answer: 'אינדיקציה מובהקת לתוקף פעיל שמנסה למחוק עקבות (Anti-Forensics)',
    explanation:
      'אירוע 1102 מתעד ניקוי מכוון של לוג ה-Security. אף על פי שהאירועים המקומיים נמחקו, השם של המבצע נשמר ב-1102 עצמו — ומיד עוברים לבדוק לוגים שכבר נשלחו ל-SIEM, לוגי Sysmon (לוג נפרד) וארטיפקטים בדיסק כמו Prefetch ו-USN.',
  },
  {
    id: 'fc-med-winword-ps',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'תרגול וחקירה (Triage)',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'ב-Sysmon ID 1 רואים ParentImage="winword.exe" שהוליד Image="powershell.exe" — מה המשמעות?',
    answer: 'הרצת Macro זדוני או ניצול חולשה מתוך מסמך Word (תחילת פשרה מפישינג)',
    explanation:
      'תוכנת אופיס תקינה לא צריכה לפתוח מפרש פקודות (cmd, powershell, mshta). יש לבדוק מיד את ה-CommandLine של PowerShell (לרוב מקודד ב-Base64 עם -enc), ואת אירועי Sysmon 11 ו-3 שיצאו מהתהליך הזה.',
  },
  {
    id: 'fc-med-w3wp-cmd',
    topic: 'Splunk SPL & KQL',
    subtopic: 'שאילתות ציד ב-Splunk',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'שאילתת Splunk מראה תהליך אב w3wp.exe (או nginx/httpd) שמריץ cmd.exe / whoami — מה המשמעות?',
    answer: 'הרצת פקודות דרך Web Shell שהושתל על שרת האינטרנט',
    explanation:
      'שרת ווב מאזין לבקשות HTTP ולא אמור להריץ פקודות מערכת אינטראקטיביות כמו whoami, net user או ipconfig. מיד בודקים את לוג הגישה של שרת הווב (IIS/Apache/Nginx) כדי למצוא את קובץ הסקריפט החשוד ואת כתובת ה-IP של התוקף.',
  },
  {
    id: 'fc-med-spl-stats-dc',
    topic: 'Splunk SPL & KQL',
    subtopic: 'שאילתות ציד ב-Splunk',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'ב-Splunk מריצים stats dc(user) as users, count by src על EventCode=4625 ורואים users=85, count=90 — מה זה אומר?',
    answer: 'מתקפת Password Spraying: כמעט כל ניסיון כושל מכוון למשתמש אחר מאותה כתובת IP',
    explanation:
      'יחס גבוה בין dc(user) ל-count (כלומר ניסיון אחד או שניים לכל משתמש על עשרות משתמשים) מעיד שהתוקף מנסה סיסמה נפוצה אחת על כל הרשימה כדי לא לנעול חשבונות, בשונה מ-Brute Force שבו dc(user)=1 ו-count=500.',
  },
  {
    id: 'fc-med-4769-rc4',
    topic: 'Active Directory Attacks',
    subtopic: 'Kerberos (Kerberoasting & AS-REP)',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'רואים Event ID 4769 עם TicketEncryptionType="0x17" על חשבון שירות שאינו מסתיים ב-$ — מה זה אומר?',
    answer: 'אינדיקציה חזקה לבקשת כרטיס ל-Kerberoasting (דרישת הצפנת RC4 חלשה)',
    explanation:
      'במערכות מודרניות Kerberos משתמש ב-AES (0x12). בקשת כרטיס TGS בהצפנת RC4 (0x17) על חשבון שירות אנושי (SPN ללא $) מאפשרת לתוקף להוריד את הכרטיס ולפצח את הסיסמה אופליין מהר יותר. בודקים את Client_Address ואת המשתמש המבקש.',
  },
  {
    id: 'fc-med-4768-preauth0',
    topic: 'Active Directory Attacks',
    subtopic: 'Kerberos (Kerberoasting & AS-REP)',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'ב-Event ID 4768 על ה-DC מופיע PreAuthType="0" יחד עם TicketEncryptionType="0x17" — מה זה אומר?',
    answer: 'בקשת TGT לחשבון שללא Kerberos Pre-Authentication (חולשת AS-REP Roasting)',
    explanation:
      'כאשר חשבון מוגדר ללא דרישת אימות מקדים (Do not require Kerberos preauthentication), כל אחד יכול לבקש עבורו TGT בלי להוכיח סיסמה ולקבל חומר לפיצוח אופליין. יש להשוות מול הגדרות החשבון ב-AD ולסגור את ההרשאה החריגה.',
  },
  {
    id: 'fc-med-sysmon-11-1',
    topic: 'DFIR & Velociraptor',
    subtopic: 'PowerShell DFIR & Velociraptor',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'רואים Sysmon ID 11 (יצירת קובץ ב-AppData\\Local\\Temp) ומיד אחריו Sysmon ID 1 שמריץ אותו קובץ — מה המשמעות?',
    answer: 'Drop & Execute: הורדה או כתיבה של Payload לתיקיית משתמש נגישה והרצתו',
    explanation:
      'מכיוון שלמשתמש רגיל אין גישת כתיבה לתיקיות מערכת, נוזקות כותבות קבצים ל-Temp, AppData או ProgramData ומיד מפעילות אותם. בודקים מה התהליך שיצר את הקובץ (דפדפן, PowerShell או Word) ואת ה-SHA256 Hash של הקובץ החדש.',
  },
  {
    id: 'fc-med-pshistory-check',
    topic: 'DFIR & Velociraptor',
    subtopic: 'PowerShell DFIR & Velociraptor',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'Event 4104 לא הופעל במכונה, אך יש חשד להקלדת פקודות PowerShell ידניות — איפה בודקים?',
    answer: 'בקובץ ConsoleHost_history.txt בתיקיית PSReadLine של כל משתמש',
    explanation:
      'גם ללא Script Block Logging, מערכת PowerShell שומרת אוטומטית את היסטוריית הפקודות האינטראקטיביות בקובץ טקסט תחת AppData\\Roaming\\Microsoft\\Windows\\PowerShell\\PSReadLine\\ConsoleHost_history.txt.',
  },
  {
    id: 'fc-med-zeek-s0',
    topic: 'Network & Responder',
    subtopic: 'Zeek Logs',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'ב-Zeek conn.log מופיעות מאות שורות מאותו IP פנימי לפורטים שונים עם conn_state="S0" — מה זה אומר?',
    answer: 'סריקת פורטים אקטיבית (SYN נשלח ללא מענה SYN-ACK) או פניות ל-C2 מושבת',
    explanation:
      'המצב S0 אומר שנשלחה בקשת פתיחת חיבור TCP (SYN) אך הצד השני לא ענה כלל. מאות חיבורים כאלו בזמן קצר לפורטים מגוונים (למשל 22, 80, 445, 3389) מצביעים על תוקף שסורק את הרשת הפנימית מתוך מכונה שנפרצה.',
  },
  {
    id: 'fc-med-linux-auth-sudo',
    topic: 'Linux Forensics',
    subtopic: 'לוגים ואימות (Logs & Auth)',
    difficulty: 'medium',
    type: 'flashcard',
    question:
      'ב-/var/log/auth.log רואים Accepted password ל-SSH מ-IP לא מוכר ומיד שורות sudo של הרצת סקריפט ב-/tmp — מה קרה?',
    answer: 'חדירה מוצלחת ב-SSH וניסיון מידי להסלמת הרשאות (Privilege Escalation) ל-root',
    explanation:
      'מרגע שהתוקף נכנס לשרת Linux כמשתמש רגיל, הוא בודק במהירות אילו פקודות מותר לו להריץ עם sudo או מריץ סקריפטים מתוך /tmp. יש לבדוק מיד את פקודות ה-sudo, תהליכים חיים (ps auxf) והאם נוסף מפתח ל-authorized_keys.',
  },

  // =========================================================================
  // HARD FLASHCARDS (קשה — שילוב רב-שלבי, מה קורה אחרי חיבור וזיהוי מתקדם)
  // =========================================================================
  {
    id: 'fc-hard-pth-chain',
    topic: 'Active Directory Attacks',
    subtopic: 'NTLM, PtH & Spraying',
    difficulty: 'hard',
    type: 'flashcard',
    question:
      'שרשרת אירועים: Sysmon 10 (LSASS) בתחנה A ← Event 4624 (Type 3, NtLmSsp) בשרת B ← Event 7045 + Sysmon 17 בשרת B. מה קרה ואיך ממשיכים לחקור?',
    answer: 'גניבת Hash מהזיכרון בתחנה A ותנועה רוחבית לשרת B עם Pass-the-Hash ו-PsExec',
    explanation:
      'בתחנה A התוקף קרא את הזיכרון של lsass.exe (Sysmon 10) וחילץ NTLM Hash. לאחר החיבור לשרת B (4624 Type 3 עם אימות NTLM וללא כרטיס Kerberos 4769), התוקף התקין שירות זמני (7045) ופתח Named Pipe של PsExec (Sysmon 17). בחקירה מצליבים LogonId בשרת B, בודקים את ImagePath של השירות, ומבודדים את שתי המכונות.',
  },
  {
    id: 'fc-hard-phish-to-c2-chain',
    topic: 'DFIR & Velociraptor',
    subtopic: 'PowerShell DFIR & Velociraptor',
    difficulty: 'hard',
    type: 'flashcard',
    question:
      'שרשרת אירועים: Sysmon 1 (winword → powershell -enc) ← 4104 ← Sysmon 11 (AppData) ← Sysmon 22 & 3 (443) ← 4698. מה רואים ומה בודקים אחרי החיבור?',
    answer: 'שרשרת פשרה מלאה: מפישינג ומאקרו עד קוד מוצפן, חיבור C2 ו-Persistence',
    explanation:
      'אחרי פתיחת Word, הופעל PowerShell מקודד: שולפים את תוכן הסקריפט מ-4104 (או מפענחים Base64 ב-UTF-16LE), בודקים איזה קובץ נכתב ל-AppData (Sysmon 11), לאיזה דומיין פנה (Sysmon 22) והאם יש תקשורת Beaconing חוזרת ברשת (Zeek conn.log / ssl.log SNI). לבסוף Event 4698 חושף משימה מתוזמנת שהתוקף שתל להישארות אחרי Restart.',
  },
  {
    id: 'fc-hard-kerb-to-dcsync',
    topic: 'Active Directory Attacks',
    subtopic: 'DCSync, ADCS & GPO',
    difficulty: 'hard',
    type: 'flashcard',
    question:
      'רואים גל אירועי 4769 (0x17), שעה אחר כך חיבור של חשבון השירות (4624 Type 3), ואז Event 4662 על ה-DC עם GUID 1131f6aa — מה המשמעות?',
    answer: 'הסלמה מלאה מ-Kerberoasting להשגת הרשאות DCSync ושליפת כל ה-Hashes של הדומיין',
    explanation:
      'התוקף אסף כרטיסי 4769 (RC4), פיצח אופליין סיסמה של חשבון שירות בעל הרשאות גבוהות ב-AD, התחבר באמצעותו ולאחר מכן הריץ מתקפת DCSync מול ה-DC (אירוע 4662 עם הרשאות Replicating Directory Changes מחשבון שאינו DC). משמעות הדבר: כל סיסמאות הדומיין (כולל krbtgt) עלולות להיות חשופות, ונדרש איפוס כפול של krbtgt ואיפוס סיסמאות.',
  },
  {
    id: 'fc-hard-adcs-esc1',
    topic: 'Active Directory Attacks',
    subtopic: 'DCSync, ADCS & GPO',
    difficulty: 'hard',
    type: 'flashcard',
    question:
      'בלוגי ה-CA רואים Event 4886 + 4887 עם SAN של Administrator, מיד אחריו Event 4768 על ה-DC ואז 4624 Type 3 — איך זה קשור?',
    answer: 'מתקפת ADCS ESC1: הנפקת תעודה מזויפת בשם המנהל וכניסה איתה ל-Kerberos ולרשת',
    explanation:
      'בתבנית תעודות פגיעה (ESC1), משתמש רגיל מבקש תעודה (4886) ומצרף בשדה SAN שם של Domain Admin, מקבל את התעודה (4887), ומשתמש בה לאימות מבוסס-תעודה ב-Kerberos (PKINIT ב-4768) כדי לקבל TGT כמנהל דומיין ולנוע ברשת (4624). מאמתים בלוג ה-CA מי ה-Requester המקורי ומבטלים מיד את התעודה (Revoke).',
  },
  {
    id: 'fc-hard-deleted-malware-dfir',
    topic: 'DFIR & Velociraptor',
    subtopic: 'ארטיפקטים פורנזיים',
    difficulty: 'hard',
    type: 'flashcard',
    question:
      'התוקף מחק את הנוזקה מהדיסק לאחר ההרצה. איך מוכיחים איפה היא ישבה, מה היה ה-Hash, מתי רצה, ואם הוציאה מידע?',
    answer: 'הצלבת USN Journal / Sysmon 23 + Prefetch + Amcache.hve + SRUM (SRUDB.dat)',
    explanation:
      'כל ארטיפקט משלים חוליה אחרת: USN Journal (או Sysmon 11/23) מוכיח שהקובץ נוצר ונמחק ובאיזה נתיב; Amcache.hve שומר את ה-SHA1 Hash גם לאחר מחיקה לבדיקה מול Threat Intel; Prefetch מוכיח שהקובץ רץ בפועל (מספר הרצות וזמנים); ו-SRUDB.dat מראה כמה Bytes שלחו או הורידו דרך אותו יישום.',
  },
  {
    id: 'fc-hard-linux-webshell-proc',
    topic: 'Linux Forensics',
    subtopic: 'פקודות חקירה ו-Live Triage',
    difficulty: 'hard',
    type: 'flashcard',
    question:
      'בשרת Linux רואים ב-access.log בקשות POST ל-cmd.php (200 OK), ב-ps auxf ש-nginx מוליד /tmp/a (deleted), ושינוי ב-/etc/crontab — איך מטפלים ומנתחים?',
    answer: 'תקיפת Web Shell, הרצת בינארי מחוק מהזיכרון והקמת Persistence ב-Cron',
    explanation:
      'אחרי חסימת הגישה החיצונית ובדיקת חיבורים חיים ב-ss -tulpn: כל עוד התהליך המחוק עדיין רץ, אפשר להעתיק את הקובץ החי ישירות מתוך /proc/<PID>/exe ולנתח את ה-Hash שלו. במקביל מסירים את ה-Web Shell מתיקיית האתר, מנקים משימות חריגות מ-/etc/crontab ומ-/var/spool/cron, ובודקים אם נוספו מפתחות ל-~/.ssh/authorized_keys.',
  },
  {
    id: 'fc-hard-suricata-verify',
    topic: 'Network & Responder',
    subtopic: 'Responder, C2 & Suricata',
    difficulty: 'hard',
    type: 'flashcard',
    question:
      'קפצה התראת Suricata קריטית ב-eve.json. איך מאמתים מקצה-לקצה אם זו חדירה אמיתית או רעש סורק?',
    answer: 'הצלבת eve.json מול Zeek (http.log / files.log / conn.log) ולוג תחנת היעד (Sysmon 1 / 4688)',
    explanation:
      'שלב 1: בודקים ב-eve.json או ב-Zeek http.log את תשובת השרת — קוד 404/403 לרוב מעיד שהניסיון נכשל, בעוד 200 OK או העברת קובץ ב-files.log מחשידים מאוד. שלב 2: בודקים באותה חותמת זמן (UTC) את לוגי תחנת הקצה (Sysmon 1 / 4688 / auth.log) לראות אם שרת היעד באמת הריץ תהליך או פתח חיבור חוזר ב-conn.log.',
  },
  {
    id: 'fc-hard-responder-relay',
    topic: 'Network & Responder',
    subtopic: 'Responder, C2 & Suricata',
    difficulty: 'hard',
    type: 'flashcard',
    question:
      'ברשת מופיעה תעבורת LLMNR/NBT-NS חשודה (UDP 5355/137), ומיד אחר כך Event 4624 Type 3 + 4776 על שרת קבצים ללא SMB Signing — מה קרה?',
    answer: 'הרעלת שמות (Responder) ו-NTLM Relay ישיר לתוך שרת היעד בלי לפצח סיסמה',
    explanation:
      'כשתחנה מחפשת שיתוף שלא קיים ב-DNS, כלי כמו Responder מתחזה לשרת ומקבל ניסיון אימות NetNTLM. אם SMB Signing כבוי בשרת יעד, התוקף יכול לבצע NTLM Relay ולהעביר את האתגר-תגובה בזמן אמת לשרת אחר כדי לקבל גישה מיידית (4624 Type 3) בלי לפצח את הסיסמה. מניעה: השבתת LLMNR/NBT-NS ב-GPO ואכיפת SMB Signing.',
  },
  {
    id: 'fc-hard-timelining-post-compromise',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיה ודוח CDSA',
    difficulty: 'hard',
    type: 'flashcard',
    question:
      '4624 מופיע ב-02:10 UTC (LogonType 10), מיד 4104 עם IEX, אחריו 4720+4732 ובסוף 1102. איך בונים את ציר הזמן והבלימה?',
    answer: 'חקירת Post-Exploitation: הצלבת SubjectUserName ו-LogonId ב-UTC ±60 דק׳ ובלימה מלאה',
    explanation:
      'רצף זה מראה גישה מרחוק ב-RDP בשעה חריגה, הרצת קוד בזיכרון (IEX), יצירת חשבון Backdoor במנהלים המקומיים (4720+4732) ומחיקת לוגים (1102). בודקים ±15–60 דקות סביב האירוע ב-UTC ב-SIEM וב-Sysmon, מבודדים את המארח ב-EDR, מוחקים את חשבון ה-Backdoor, מאפסים סיסמת החשבון הפרוץ ובודקים תנועה רוחבית מ-IP המקור.',
  },
];
