import type { Card } from '../../types';

const TOPIC = 'Windows Event IDs & Sysmon';

export const WINDOWS_EVENTS_CARDS: Card[] = [
  // === Table A: 26 Core Windows Event IDs (Flashcards) ===
  {
    id: 'fc-eid-4624',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4624',
    answer: 'התחברות מוצלחת לחשבון (Successful Logon)',
    explanation:
      'אירוע Security המתעד התחברות תקינה למערכת. בחקירה יש לבדוק את LogonType, TargetUserName, IpAddress ו-WorkstationName כדי לזהות התחברות חריגה או תנועה רוחבית.',
  },
  {
    id: 'fc-eid-4625',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4625',
    answer: 'ניסיון התחברות שנכשל (Failed Logon)',
    explanation:
      'אירוע Security המתעד כישלון אימות. יש לבדוק את קודי השגיאה Status ו-SubStatus יחד עם TargetUserName ו-IpAddress כדי להבדיל בין טעות אנוש, Brute Force או Password Spraying.',
  },
  {
    id: 'fc-eid-4634',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4634',
    answer: 'התנתקות של חשבון (Account Logged Off)',
    explanation:
      'אירוע Security המתעד סגירת סשן של משתמש. הצלבת שדה LogonId מול 4624 מאפשרת לחשב את משך הסשן המדויק של התוקף או המשתמש.',
  },
  {
    id: 'fc-eid-4648',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4648',
    answer: 'ניסיון התחברות עם הרשאות מפורשות (Runas / Explicit Credentials)',
    explanation:
      'מתעד מצב שבו תהליך או משתמש מנסה להתחבר באמצעות שם משתמש וסיסמה אחרים (למשל פקודת runas או הזרקת הרשאות). בודקים את SubjectUserName מול TargetUserName.',
  },
  {
    id: 'fc-eid-4672',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4672',
    answer: 'הקצאת הרשאות מיוחדות להתחברות (Special Privileges / Admin Logon)',
    explanation:
      'נרשם מיד בעת התחברות של חשבון מנהל (Admin) או בעל הרשאות רגישות. יש לבדוק את PrivilegeList (כמו SeDebugPrivilege) כדי לוודא שמדובר בהרשאה לגיטימית.',
  },
  {
    id: 'fc-eid-4688',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4688',
    answer: 'יצירת תהליך חדש (Process Creation)',
    explanation:
      'מתעד כל תהליך חדש שנפתח במערכת ב-Security Log. בחקירה בודקים את NewProcessName, CommandLine ו-ParentProcessName (תואם ל-Sysmon ID 1).',
  },
  {
    id: 'fc-eid-4697',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4697',
    answer: 'התקנת שירות (Service) חדש — לוג Security',
    explanation:
      'אירוע Security המתעד התקנת Windows Service חדש. בודקים את ServiceName ואת ServiceFileName (נתיב קובץ ההרצה) לזיהוי Persistence או Lateral Movement.',
  },
  {
    id: 'fc-eid-4698',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4698',
    answer: 'יצירת משימה מתוזמנת (Scheduled Task Created)',
    explanation:
      'טכניקת Persistence נפוצה ב-Windows. יש לבדוק את TaskName ואת TaskContent (XML) כדי לראות אילו פקודות הוגדרו לרוץ אוטומטית.',
  },
  {
    id: 'fc-eid-4702',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4702',
    answer: 'עדכון משימה מתוזמנת (Scheduled Task Updated)',
    explanation:
      'תוקפים משנים לעיתים משימה מתוזמנת קיימת במקום ליצור חדשה כדי להסתתר. יש להשוות את TaskName ולבדוק מה שונה בהגדרות ההרצה.',
  },
  {
    id: 'fc-eid-4720',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4720',
    answer: 'יצירת חשבון משתמש חדש (User Account Created)',
    explanation:
      'מתעד הקמת משתמש חדש ב-Windows או ב-AD. יש לבדוק מי יצר את החשבון (SubjectUserName) ומה שם החשבון החדש (TargetUserName) לאיתור Backdoor Account.',
  },
  {
    id: 'fc-eid-4724',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4724',
    answer: 'ניסיון איפוס סיסמה של חשבון אחר (Password Reset)',
    explanation:
      'מתעד איפוס סיסמה שבוצע על ידי גורם אחר עבור חשבון יעד. בודקים את SubjectUserName (המבצע) מול TargetUserName (החשבון שאופס) לזיהוי השתלטות.',
  },
  {
    id: 'fc-eid-4728',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4728',
    answer: 'הוספת משתמש לקבוצת אבטחה גלובלית (Global Group)',
    explanation:
      'מתעד צירוף של חבר חדש (MemberName) לקבוצה גלובלית בדומיין (TargetUserName) כמו Domain Admins. סימן קריטי להסלמת הרשאות.',
  },
  {
    id: 'fc-eid-4732',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4732',
    answer: 'הוספת משתמש לקבוצת אבטחה מקומית (Local Group)',
    explanation:
      'מתעד הוספת חשבון לקבוצה מקומית בתחנה או בשרת (למשל קבוצת Administrators המקומית). יש לבדוק את TargetUserName ו-MemberName.',
  },
  {
    id: 'fc-eid-4768',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4768',
    answer: 'בקשת כרטיס Kerberos ראשוני (TGT Requested)',
    explanation:
      'נרשם ב-Domain Controller בעת בקשת Ticket Granting Ticket. בודקים TargetUserName, IpAddress ו-PreAuthType — הערך 0 מצביע על מתקפת AS-REP Roasting.',
  },
  {
    id: 'fc-eid-4769',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4769',
    answer: 'בקשת כרטיס שירות ב-Kerberos (Service Ticket / TGS)',
    explanation:
      'נרשם ב-DC בעת בקשת גישה לשירות בדומיין. בודקים ServiceName ו-TicketEncryptionType — הצפנת RC4 (0x17) עבור חשבון שירות מעידה על Kerberoasting.',
  },
  {
    id: 'fc-eid-4771',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4771',
    answer: 'כישלון אימות מקדים ב-Kerberos (Pre-Authentication Failed)',
    explanation:
      'המקבילה של 4625 בפרוטוקול Kerberos מול ה-Domain Controller. יש לבדוק FailureCode ו-TargetUserName לזיהוי Brute Force או Password Spraying בדומיין.',
  },
  {
    id: 'fc-eid-4776',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4776',
    answer: 'אימות הרשאות NTLM מול ה-Domain Controller',
    explanation:
      'מתעד בדיקת סיסמה/Hash בפרוטוקול NTLM (TargetUserName ו-Workstation). חיוני לזיהוי Pass-the-Hash או מתקפות NTLM Relay.',
  },
  {
    id: 'fc-eid-4662',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4662',
    answer: 'ביצוע פעולה על אובייקט ב-Active Directory (זיהוי DCSync)',
    explanation:
      'מתעד גישה לאובייקטים רגישים ב-AD. בודקים Properties ו-AccessMask — בקשת הרשאות Replication מחשבון שאינו Domain Controller מוכיחה מתקפת DCSync.',
  },
  {
    id: 'fc-eid-4886',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4886',
    answer: 'קבלת בקשה להנפקת תעודה דיגיטלית (ADCS Request Received)',
    explanation:
      'אירוע Directory Service בשרת תעודות (CA). יש לבדוק את Attributes ו-Subject לזיהוי בקשות חשודות המנצלות תצורה שגויה ב-ADCS (כמו ESC1).',
  },
  {
    id: 'fc-eid-4887',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4887',
    answer: 'אישור והנפקת תעודה דיגיטלית (ADCS Certificate Issued)',
    explanation:
      'מעיד שה-CA הנפיק בפועל את התעודה המבוקשת. בודקים Requester ו-SubjectName כדי לוודא שלא הונפקה תעודת התחזות למשתמש פריבילגי.',
  },
  {
    id: 'fc-eid-5140',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 5140',
    answer: 'גישה לשיתוף רשת (Network Share Accessed)',
    explanation:
      'מתעד התחברות ראשונית לתיקייה משותפת ב-SMB (כמו ADMIN$ או C$ או SYSVOL). בודקים ShareName, IpAddress ו-SubjectUserName לזיהוי תנועה רוחבית או סריקת AD.',
  },
  {
    id: 'fc-eid-5145',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 5145',
    answer: 'בדיקת הרשאות גישה לקובץ בתוך שיתוף רשת (SMB File Access)',
    explanation:
      'מפורט יותר מ-5140 וחושף את שם הקובץ המדויק שניגשו אליו ברשת בשדה RelativeTargetName יחד עם ShareName.',
  },
  {
    id: 'fc-eid-7045',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 7045',
    answer: 'התקנת שירות חדש במערכת — לוג System',
    explanation:
      'נמצא בלוג System ומופיע תמיד כאשר PsExec, Impacket smbexec או נוזקה מתקינים שירות חדש. בודקים ServiceName, ImagePath ו-ServiceType.',
  },
  {
    id: 'fc-eid-1102',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 1102',
    answer: 'לוג האבטחה נוקה/נמחק (Audit Log Cleared)',
    explanation:
      'התראה קריטית המעידה על ניסיון של תוקף לטשטש עקבות לאחר הפריצה. בודקים את SubjectUserName כדי לדעת תחת איזה חשבון בוצעה המחיקה.',
  },
  {
    id: 'fc-eid-4103',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4103',
    answer: 'תיעוד הרצת מודולים ופקודות ב-PowerShell (Module Logging)',
    explanation:
      'מתעד פקודות PowerShell ספציפיות שהופעלו ואת הפלט החלקי שלהן בשדות ContextInfo ו-Payload.',
  },
  {
    id: 'fc-eid-4104',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Event Code 4104',
    answer: 'תיעוד תוכן סקריפט מלא ב-PowerShell (Script Block Logging)',
    explanation:
      'אירוע זהב לזיהוי סקריפטים זדוניים: שדה ScriptBlockText שומר את קוד הסקריפט המלא כפי שפוענח בזיכרון, גם אם הופעל עם קידוד או ערפול.',
  },

  // === Table B: 9 Windows Logon Types (Flashcards) ===
  {
    id: 'fc-logon-type-2',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Logon Type 2 (Interactive)',
    answer: 'התחברות פיזית ישירה במקלדת ומסך המכונה',
    explanation:
      'מייצג ישיבה פיזית מול התחנה או השרת (Console). נורה אדומה ב-SOC: התחברות מקומית בשעות חריגות לשרתים רגישים.',
  },
  {
    id: 'fc-logon-type-3',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Logon Type 3 (Network)',
    answer: 'התחברות רשת מרחוק (SMB, WinRM, PsExec)',
    explanation:
      'מתעד גישה מרחוק למשאבים ללא שולחן עבודה גרפי. נפוץ מאוד בזיהוי תנועה רוחבית (Lateral Movement) ומתקפות Pass-the-Hash.',
  },
  {
    id: 'fc-logon-type-4',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Logon Type 4 (Batch)',
    answer: 'הרצת משימה מתוזמנת (Scheduled Task / Batch Job)',
    explanation:
      'נוצר כאשר מתזמן המשימות של Windows מריץ סקריפט או משימה. יש לבדוק סקריפטים חשודים שרצים אוטומטית תחת חשבונות פריבילגיים.',
  },
  {
    id: 'fc-logon-type-5',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Logon Type 5 (Service)',
    answer: 'הפעלת שירות Windows (Service Start)',
    explanation:
      'נוצר בעת הפעלת Service הרשום במערכת. נורה אדומה: שירות חדש או זדוני שהותקן ורץ בהרשאות SYSTEM.',
  },
  {
    id: 'fc-logon-type-7',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Logon Type 7 (Unlock)',
    answer: 'שחרור נעילת מסך של עמדה (Workstation Unlock)',
    explanation:
      'מתעד חזרה למחשב נעול והזנת סיסמה. שימושי בבדיקת גישה פיזית של גורם לא מורשה לאחר שעות העבודה.',
  },
  {
    id: 'fc-logon-type-8',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Logon Type 8 (NetworkCleartext)',
    answer: 'התחברות רשת שבה הסיסמה נשלחת בטקסט גלוי (Cleartext)',
    explanation:
      'מופיע לרוב בשרתי IIS, FTP או אימות HTTP Basic. מהווה סיכון חמור לחשיפת סיסמאות ברשת במידה ואין הצפנה.',
  },
  {
    id: 'fc-logon-type-9',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Logon Type 9 (NewCredentials)',
    answer: 'פתיחת תהליך עם הרשאות רשת חדשות (runas /netonly)',
    explanation:
      'מצב שבו משתמש מריץ תהליך מקומי אבל מזדהה ברשת עם חשבון אחר. נורה אדומה מובהקת לשימוש ב-Mimikatz sekurlsa::pth או Pass-the-Hash.',
  },
  {
    id: 'fc-logon-type-10',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Logon Type 10 (RemoteInteractive)',
    answer: 'התחברות בשלט רחוק באמצעות RDP',
    explanation:
      'מתעד חיבור שולחן עבודה מרוחק (Remote Desktop). נורה אדומה: התחברות RDP מ-IP חיצוני או התחברות של Service Accounts שאמורים לרוץ ברקע בלבד.',
  },
  {
    id: 'fc-logon-type-11',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Logon Type 11 (CachedInteractive)',
    answer: 'התחברות באמצעות הרשאות שמורות במטמון (ללא גישה ל-DC)',
    explanation:
      'קורה למשל במחשב נייד המנותק מהרשת הארגונית כאשר המשתמש מתחבר בעזרת Hash שמור מקומית בלי לאמת מול ה-Domain Controller.',
  },

  // === Table C: Event 4625 Failure Status Codes (Flashcards) ===
  {
    id: 'fc-4625-0xc0000064',
    topic: TOPIC,
    type: 'flashcard',
    question: '4625 Status: 0xC0000064',
    answer: 'שם המשתמש אינו קיים במערכת',
    explanation:
      'התוקף ניסה להתחבר עם שם משתמש שגוי. ריבוי אירועים עם קוד זה מצביע על User Enumeration או Password Spraying מול רשימת שמות מנוחשת.',
  },
  {
    id: 'fc-4625-0xc000006a',
    topic: TOPIC,
    type: 'flashcard',
    question: '4625 Status: 0xC000006A',
    answer: 'שם המשתמש נכון, אך הסיסמה שגויה',
    explanation:
      'קוד זה מאשר לתוקף שהחשבון קיים בפועל! ריבוי אירועים מול אותו משתמש מצביע על Brute Force ממוקד על חשבון קיים.',
  },
  {
    id: 'fc-4625-0xc000006d',
    topic: TOPIC,
    type: 'flashcard',
    question: '4625 Status: 0xC000006D',
    answer: 'שגיאת אימות כללית (שם משתמש או סיסמה שגויים)',
    explanation:
      'קוד כללי שמופיע ב-Status כאשר מערכת האימות דוחה את הפרטים. במקרה כזה יש לבדוק את שדה SubStatus לקבלת הסיבה המדויקת.',
  },
  {
    id: 'fc-4625-0xc000006e',
    topic: TOPIC,
    type: 'flashcard',
    question: '4625 Status: 0xC000006E',
    answer: 'מגבלת חשבון מונעת התחברות (Account Restriction)',
    explanation:
      'החשבון תקין אך נחסם בגלל מדיניות, כגון שעות התחברות אסורות או ניסיון התחברות ממחשב שאינו מורשה לחשבון זה.',
  },
  {
    id: 'fc-4625-0xc0000072',
    topic: TOPIC,
    type: 'flashcard',
    question: '4625 Status: 0xC0000072',
    answer: 'החשבון מושבת כרגע (Account Disabled)',
    explanation:
      'ניסיון התחברות לחשבון שנוטרל בארגון (למשל עובד שעזב). ניסיונות חוזרים לחשבונות מושבתים מחזקים חשד לסריקת רשימות ישנות או דליפת מידע.',
  },
  {
    id: 'fc-4625-0xc0000234',
    topic: TOPIC,
    type: 'flashcard',
    question: '4625 Status: 0xC0000234',
    answer: 'החשבון ננעל עקב ריבוי כשלונות (Account Locked Out)',
    explanation:
      'מנגנון ההגנה נעל את החשבון לאחר מעבר סף הניסיונות הכושלים. סימן מובהק ל-Brute Force פעיל או לתוכנה שמנסה להתחבר עם סיסמה ישנה.',
  },

  // === Section 5: 18 Sysmon Event IDs (Flashcards) ===
  {
    id: 'fc-sysmon-1',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 1',
    answer: 'יצירת תהליך חדש (Process Creation)',
    explanation:
      'מתעד כל תהליך שנוצר כולל Image, CommandLine, ParentImage, ParentCommandLine ו-Hashes. חיוני לזיהוי LOLBins, סקריפטים מוצפנים ו-Web Shells.',
  },
  {
    id: 'fc-sysmon-2',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 2',
    answer: 'שינוי חותמת הזמן של קובץ (Timestomping)',
    explanation:
      'מתעד שינוי מלאכותי של זמן יצירת הקובץ (CreationUtcTime לעומת PreviousCreationUtcTime). תוקפים עושים זאת כדי להסתיר נוזקות בין קבצי מערכת ישנים.',
  },
  {
    id: 'fc-sysmon-3',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 3',
    answer: 'חיבור רשת יוצא או נכנס של תהליך (Network Connection)',
    explanation:
      'מקשר בין שם התהליך (Image) לכתובת היעד (DestinationIp) והפורט (DestinationPort). חיוני לאיתור תקשורת C2, סריקות והוצאת מידע (Exfiltration).',
  },
  {
    id: 'fc-sysmon-6',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 6',
    answer: 'טעינת דרייבר קרנל (Driver Loaded)',
    explanation:
      'שומר את ImageLoaded, Hashes ומצב החתימה הדיגיטלית (Signed / SignatureStatus). משמש לזיהוי מתקפות BYOVD (טעינת דרייבר פגיע לעקיפת EDR).',
  },
  {
    id: 'fc-sysmon-7',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 7',
    answer: 'טעינת קובץ DLL לתוך תהליך (Image Loaded)',
    explanation:
      'מתעד כל DLL שנטען על ידי תהליך (Image ו-ImageLoaded). עוזר לזהות הזרקת DLL, טכניקת DLL Side-Loading או טעינת ספריות לא חתומות.',
  },
  {
    id: 'fc-sysmon-8',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 8',
    answer: 'יצירת Thread בתהליך אחר (CreateRemoteThread)',
    explanation:
      'אינדיקציה חזקה להזרקת קוד (Process Injection / Process Hollowing). מציג את תהליך המקור (SourceImage), תהליך היעד (TargetImage) וכתובת ההתחלה.',
  },
  {
    id: 'fc-sysmon-10',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 10',
    answer: 'גישה לזיכרון של תהליך אחר (ProcessAccess / LSASS Dump)',
    explanation:
      'אירוע קריטי לזיהוי שליפת סיסמאות מ-lsass.exe על ידי Mimikatz או כלים דומים. בודקים SourceImage, TargetImage, GrantedAccess ו-CallTrace.',
  },
  {
    id: 'fc-sysmon-11',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 11',
    answer: 'יצירת קובץ חדש בדיסק (FileCreate)',
    explanation:
      'מתעד איזה תהליך (Image) יצר איזה קובץ (TargetFilename). מצוין לזיהוי הורדת נוזקות לתיקיות Temp/AppData/ProgramData או שתילת Web Shells.',
  },
  {
    id: 'fc-sysmon-12',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 12',
    answer: 'יצירה או מחיקה של אובייקט ב-Registry',
    explanation:
      'מתעד יצירה או מחיקה של מפתחות Registry (TargetObject על ידי Image). חיוני לזיהוי ניסיונות Persistence או שינויי תצורת הגנה.',
  },
  {
    id: 'fc-sysmon-13',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 13',
    answer: 'שינוי או כתיבת ערך ב-Registry (Value Set)',
    explanation:
      'חושף את הערך המדויק שנכתב (Details) לתוך המפתח (TargetObject), כגון הוספת פקודה זדונית למפתח Run לצורך Persistence.',
  },
  {
    id: 'fc-sysmon-14',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 14',
    answer: 'שינוי שם למפתח או ערך ב-Registry (Key/Value Rename)',
    explanation:
      'מתעד שינוי שם ברג׳יסטרי (TargetObject ו-NewName) שלעיתים משמש תוקפים להסוואת עקבות או עקיפת חוקי זיהוי.',
  },
  {
    id: 'fc-sysmon-15',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 15',
    answer: 'יצירת זרם מידע חלופי — Alternate Data Stream (FileCreateStreamHash)',
    explanation:
      'מאתר הורדת קבצים מהאינטרנט (סימון MOTW Zone.Identifier) או הסתרת קובץ הרצה בתוך ADS של קובץ לגיטימי.',
  },
  {
    id: 'fc-sysmon-17',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 17',
    answer: 'יצירת צינור תקשורת פנימי (Named Pipe Created)',
    explanation:
      'שומר את PipeName ו-Image. כלים כמו PsExec (psexecsvc) ו-Cobalt Strike יוצרים Named Pipes ייחודיים המשמשים לתקשורת פנימית.',
  },
  {
    id: 'fc-sysmon-18',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 18',
    answer: 'התחברות לצינור תקשורת פנימי (Named Pipe Connected)',
    explanation:
      'מתעד תהליך שמתחבר ל-Named Pipe קיים. הצלבה עם אירוע 17 חושפת תקשורת C2 מקומית או תנועה רוחבית בין תהליכים.',
  },
  {
    id: 'fc-sysmon-19-21',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Sysmon Event IDs 19 / 20 / 21',
    answer: 'ניטור התמדה מבוססת WMI (WMI Event Subscriptions)',
    explanation:
      'ID 19 מתעד יצירת EventFilter, ID 20 מתעד EventConsumer (הפקודה שרצה), ו-ID 21 מתעד את הקישור ביניהם (ConsumerToFilterBinding) כ-Persistence שקט.',
  },
  {
    id: 'fc-sysmon-22',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 22',
    answer: 'שאילתת DNS של תהליך (DNSEvent)',
    explanation:
      'מקשר בין התהליך (Image) לבין הדומיין שנשאל (QueryName) והתוצאות (QueryResults). חיוני לאיתור פניות לדומיינים זדוניים ו-DNS Tunneling.',
  },
  {
    id: 'fc-sysmon-23',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 23',
    answer: 'מחיקת קובץ ושמירת עותק בארכיון (FileDelete Archived)',
    explanation:
      'מתעד מחיקת נוזקה או כלי תקיפה על ידי התוקף לצורך טשטוש עקבות, ושומר את ה-Hash של הקובץ שנמחק לצורך ניתוח פורנזי.',
  },
  {
    id: 'fc-sysmon-25',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Sysmon Event ID 25',
    answer: 'שינוי מניפולטיבי בתהליך רץ (ProcessTampering)',
    explanation:
      'מאתר טכניקות מתקדמות להתחמקות מ-EDR כגון Process Herpaderping ו-Process Doppelgänging שבהן משנים את התמונה בזיכרון מול הקובץ בדיסק.',
  },

  // === Applied MCQ & Fill-in-the-Blank ===
  {
    id: 'win-4625-spray',
    topic: TOPIC,
    type: 'mcq',
    question:
      'איזה שילוב מעיד על Password Spraying ולא על Brute Force רגיל?',
    code_snippet:
      'EventCode=4625 | bin span=15m _time | stats dc(user) as dc_user by src',
    options: [
      'dc_user גבוה מאותה כתובת IP בחלון זמן קצר',
      'עשרות כשלונות על אותו משתמש בודד תוך שנייה',
      'Event ID 4624 עם Logon Type 2 מתחנה מקומית',
      'שינוי בערך Registry Run של המשתמש הנוכחי',
    ],
    answer: 'dc_user גבוה מאותה כתובת IP בחלון זמן קצר',
    explanation:
      'ב-Password Spraying התוקף מנסה סיסמה אחת על משתמשים רבים כדי לעקוף נעילת חשבון, לכן הערך dc(user) מזנק מכתובת מקור אחת.',
  },
  {
    id: 'sysmon-eid-10-lsass',
    topic: TOPIC,
    type: 'mcq',
    question:
      'איזה Sysmon Event ID מתעד גישה לזיכרון של תהליך אחר (כמו Mimikatz שקורא את lsass.exe)?',
    code_snippet:
      'TargetImage="C:\\Windows\\System32\\lsass.exe" GrantedAccess="0x1010"',
    options: [
      'Sysmon Event ID 10 (ProcessAccess)',
      'Sysmon Event ID 1 (ProcessCreate)',
      'Sysmon Event ID 3 (NetworkConnect)',
      'Sysmon Event ID 11 (FileCreate)',
    ],
    answer: 'Sysmon Event ID 10 (ProcessAccess)',
    explanation:
      'אירוע Sysmon ID 10 מתעד ProcessAccess עם השדות SourceImage, TargetImage ו-GrantedAccess — חיוני לזיהוי גניבת סיסמאות מהזיכרון.',
  },
  {
    id: 'win-4688-parent',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את ה-Event ID ב-Windows Security Log המתעד יצירת תהליך חדש (כולל CommandLine אם הופעל ב-GPO):',
    code_snippet:
      'LogName=Security EventCode=___ NewProcessName="*\\powershell.exe"',
    chips: ['4688', '4624', '4672', '7045'],
    answer: '4688',
    explanation:
      'אירוע 4688 מתעד יצירת תהליך (Process Creation) בלוג Security; המקביל שלו ב-Sysmon הוא Event ID 1.',
  },
  {
    id: 'win-4625-status-triage',
    topic: TOPIC,
    type: 'mcq',
    question:
      'באירוע 4625 התוקף מייצר מאות כשלונות עם קוד SubStatus 0xC000006A ואז עובר ל-0xC0000234. מה משמעות הרצף?',
    code_snippet:
      'EventCode=4625 TargetUserName="j.doe" SubStatus="0xC000006A" -> "0xC0000234"',
    options: [
      'המשתמש קיים אך הסיסמה שגויה, ולבסוף החשבון ננעל',
      'שם המשתמש לא קיים ב-AD ולכן הבקשה נדחתה בשרת',
      'התחברות RDP נחסמה עקב מגבלת שעות פעילות לחשבון',
      'פג תוקפו של כרטיס Kerberos TGT עקב הפרש שעון מקומי',
    ],
    answer:
      'המשתמש קיים אך הסיסמה שגויה, ולבסוף החשבון ננעל',
    explanation:
      'קוד 0xC000006A אומר שהמשתמש קיים אך הסיסמה שגויה, וקוד 0xC0000234 אומר שהחשבון ננעל אוטומטית בגלל ריבוי ניסיונות כושלים.',
  },
];
