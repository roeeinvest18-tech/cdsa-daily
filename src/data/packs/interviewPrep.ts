import type { Card } from '../../types';

const TOPIC = 'SOC Interview Prep';

export const INTERVIEW_PREP_CARDS: Card[] = [
  {
    id: 'int-siem-edr-soar',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שאלת ריאיון: מה ההבדל בין SIEM, EDR ו-SOAR?',
    answer: 'SIEM אוסף ומצליב לוגים, EDR מגן ומנטר תחנות קצה, ו-SOAR מריץ אוטומציה לתגובה',
    explanation:
      'SIEM (כמו Splunk או Sentinel) הוא "המוח המרכזי" שאוסף לוגים מהחומות אש, שרתים ותחנות ומחפש דפוסי תקיפה (קורלציה). EDR (כמו Defender או CrowdStrike) הוא סוכן שיושב על כל מחשב קצה, רואה תהליכים בזיכרון ויודע לבודד תחנה. SOAR מחבר ביניהם ומבצע אוטומציה (Playbooks), כמו בדיקת IP ב-VirusTotal או חסימה אוטומטית.',
  },
  {
    id: 'int-ids-vs-ips',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שאלת ריאיון: מה ההבדל בין IDS ל-IPS?',
    answer: 'IDS רק מזהה ומתריע מהצד (Detection), בעוד IPS יושב על הקו ויכול לחסום (Prevention)',
    explanation:
      'IDS (Intrusion Detection System, כמו Suricata במצב פסיבי) מקבל עותק של תעבורת הרשת ומוציא התראה ל-SOC בלי לעצור את המנות. IPS (Intrusion Prevention System) יושב פיזית בנתיב התעבורה (Inline) ויודע להפיל חבילות זדוניות בזמן אמת — אך כלל שגוי בו עלול להפיל תעבורה עסקית תקינה.',
  },
  {
    id: 'int-encode-encrypt-hash',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שאלת ריאיון: מה ההבדל בין Encoding, Encryption ו-Hashing?',
    answer: 'Encoding להמרת פורמט ללא סוד, Encryption להצפנה הפיכה עם מפתח, ו-Hashing חד-כיווני',
    explanation:
      'Encoding (כמו Base64) רק משנה את ייצוג התווים כדי להעביר נתונים בבטחה — כל אחד יכול לפענח אותו בלי מפתח. Encryption (כמו AES) מסתיר מידע בצורה הפיכה שניתנת לפתיחה רק עם מפתח סודי. Hashing (כמו SHA256) יוצר "טביעת אצבע" חד-כיוונית באורך קבוע שאי אפשר לשחזר ממנה את הקובץ או הסיסמה המקוריים.',
  },
  {
    id: 'int-symmetric-asymmetric',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שאלת ריאיון: הצפנה סימטרית מול א-סימטרית — ואיך זה עובד ב-HTTPS?',
    answer: 'סימטרית מהירה עם מפתח משותף אחד; א-סימטרית משתמשת בזוג מפתחות (ציבורי ופרטי)',
    explanation:
      'בהצפנה סימטרית (כמו AES) משתמשים באותו מפתח להצפנה ולפענוח — היא מהירה מאוד אבל קשה להעביר את המפתח ברשת חשופה. בהצפנה א-סימטרית (כמו RSA) יש מפתח ציבורי להצפנה ומפתח פרטי לפענוח. לכן ב-HTTPS מתחילים בא-סימטרית כדי לאמת זהות ולהסכים בבטחה על מפתח סשן סודי, ואז מעבירים את כל המידע בהצפנה סימטרית מהירה.',
  },
  {
    id: 'int-vuln-threat-risk',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שאלת ריאיון: מה ההבדל בין Vulnerability, Threat ו-Risk?',
    answer: 'Vulnerability היא החולשה, Threat הוא התוקף שמנצל אותה, ו-Risk הוא הסיכון המשולב',
    explanation:
      'דוגמה פשוטה לריאיון: תוכנה לא מעודכנת עם באג היא Vulnerability (פגיעות); האקר או נוזקת כופרה שרוצים לנצל את הבאג הם Threat (איום); והסיכוי שזה יקרה בפועל יחד עם הנזק הכספי והתפעולי לארגון הם ה-Risk (סיכון).',
  },
  {
    id: 'int-common-ports',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שאלת ריאיון חובה: אילו פרוטוקולים יושבים על פורטים 22, 53, 80, 88, 443, 445, 3389?',
    answer: '22 SSH | 53 DNS | 80 HTTP | 88 Kerberos | 443 HTTPS | 445 SMB | 3389 RDP',
    explanation:
      'פורט 22 (SSH) לשליטה מרחוק ב-Linux; פורט 53 (DNS) לתרגום שמות דומיין ל-IP; פורטים 80/443 לגלישת HTTP/HTTPS; פורט 88 לאימות Kerberos ב-AD; פורט 445 (SMB) לשיתוף קבצים ותנועה רוחבית ב-Windows; ופורט 3389 (RDP) לשולחן עבודה מרוחק.',
  },
  {
    id: 'int-port-22',
    topic: TOPIC,
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Port 22',
    answer: 'SSH (Secure Shell) — התחברות ושליטה מרחוק מוצפנת, בעיקר לשרתי Linux',
    explanation:
      'מחליף את Telnet הלא-מוצפן. בחקירת SOC בודקים ניסיונות Brute Force וכניסות מוצלחות ב-/var/log/auth.log או /var/log/secure, ומוודאים שאין חשיפה ישירה לאינטרנט.',
  },
  {
    id: 'int-port-53',
    topic: TOPIC,
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Port 53',
    answer: 'DNS (Domain Name System) — תרגום שמות דומיין לכתובות IP (UDP/TCP)',
    explanation:
      'עובד בעיקר על UDP לשאילתות רגילות ועל TCP להעברת אזורים (Zone Transfer) או תשובות גדולות. ב-SOC מחפשים שאילתות לדומיינים חשודים (Sysmon 22) או סימנים ל-DNS Tunneling.',
  },
  {
    id: 'int-port-80',
    topic: TOPIC,
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Port 80',
    answer: 'HTTP — גלישה ותעבורת אינטרנט לא מוצפנת (Plaintext)',
    explanation:
      'מכיוון שהתעבורה לא מוצפנת, ניתן לראות כותרות מלאות (URL, User-Agent, POST data) בלוגי Proxy/Zeek. תעבורת HTTP יוצאת מתהליך לא-דפדפני (כמו PowerShell) היא אינדיקציה חשודה להורדה או C2.',
  },
  {
    id: 'int-port-88',
    topic: TOPIC,
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Port 88',
    answer: 'Kerberos — פרוטוקול האימות הראשי בסביבות Active Directory',
    explanation:
      'תעבורה מול ה-Domain Controller (KDC) להנפקת TGT (אירוע 4768) וכרטיסי שירות TGS (אירוע 4769). ב-SOC מחפשים חריגות כמו בקשות RC4 מרובות (Kerberoasting) או ניסיונות Brute Force.',
  },
  {
    id: 'int-port-443',
    topic: TOPIC,
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Port 443',
    answer: 'HTTPS (HTTP מעל TLS/SSL) — תעבורת רשת מוצפנת',
    explanation:
      'רוב התקשורת הלגיטימית וגם תקשורת C2 רבה עוברים ב-443 כדי להשתלב ברעש. בחקירת SOC נעזרים ב-SNI, תעודת ה-SSL, JA3/JA4 ותבניות Beaconing מחזוריות.',
  },
  {
    id: 'int-port-445',
    topic: TOPIC,
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Port 445',
    answer: 'SMB (Server Message Block) — שיתוף קבצים, מדפסות וגישה מרוחקת ל-ADMIN$',
    explanation:
      'פרוטוקול קריטי לתנועה רוחבית (כמו PsExec והעתקת קבצים ל-ADMIN$/C$). ב-SOC מצליבים תעבורת 445 עם אירועי 5140/5145 ו-4624 מסוג 3 (Network).',
  },
  {
    id: 'int-port-3389',
    topic: TOPIC,
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Port 3389',
    answer: 'RDP (Remote Desktop Protocol) — שולחן עבודה מרוחק ב-Windows',
    explanation:
      'מאפשר שליטה גרפית מלאה בתחנה או בשרת. ב-SOC מנטרים אירוע 4624 עם Logon Type 10 (RemoteInteractive), בודקים את כתובת המקור ומוודאים ש-3389 לא פתוח ישירות לאינטרנט.',
  },
  {
    id: 'int-ir-lifecycle',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שאלת ריאיון: מהם 6 שלבי הטיפול באירוע אבטחה (NIST / PICERL)?',
    answer: 'Preparation ← Identification ← Containment ← Eradication ← Recovery ← Lessons Learned',
    explanation:
      'הסדר הקריטי בריאיון: Preparation (הכנת כלים, נהלים ולוגים מראש), Identification (זיהוי והערכת ההתראה), Containment (בלימה מהירה כמו בידוד תחנה), Eradication (ניקוי מוחלט של נוזקות ו-Persistence), Recovery (החזרת מערכות לייצור ובקרה), ו-Lessons Learned (דוח סיום ושיפור זיהויים).',
  },
  {
    id: 'int-phishing-headers',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שאלת ריאיון: מה בודקים בכותרות אימייל חשוד לפישינג?',
    answer: 'תוצאות SPF, DKIM ו-DMARC, והשוואת שדה From מול Return-Path / Reply-To',
    explanation:
      'השם שמופיע ב-From קל לזיוף. לכן בודקים ב-Email Headers: האם שרת השליחה מורשה לדומיין (SPF), האם החתימה הקריפטוגרפית של ההודעה תקינה (DKIM), מה מדיניות האכיפה (DMARC), והאם כתובת החזרה (Return-Path או Reply-To) מצביעה לדומיין זר שמנסה לגנוב תשובות.',
  },
  {
    id: 'int-tp-fp-fn-tn',
    topic: TOPIC,
    type: 'mcq',
    question: 'שאלת ריאיון: איזה מצב הוא המסוכן ביותר לארגון בניהול התראות SOC?',
    options: [
      'False Negative (FN) — מתקפה אמיתית שהתרחשה בפועל אך לא הופיעה עליה התראה',
      'False Positive (FP) — התראה שגויה על פעילות תקינה שגורמת לבזבוז זמן בחקירה',
      'True Positive (TP) — זיהוי מדויק של פעילות זדונית שדורש תגובה והסלמה מיידית',
      'True Negative (TN) — פעילות מערכת רגילה ושגרתית שלא הפיקה התראת שווא מיותרת',
    ],
    answer:
      'False Negative (FN) — מתקפה אמיתית שהתרחשה בפועל אך לא הופיעה עליה התראה',
    explanation:
      'False Positive יוצר עומס ("עייפות התראות"), אבל הצוות מודע לאירוע ובודק אותו. ב-False Negative מתקפה אמיתית מצליחה לחדור מבלי שאף מנגנון הגנה מדווח על כך, ולכן זהו הסיכון החמור ביותר.',
  },
  {
    id: 'int-bruteforce-success',
    topic: TOPIC,
    type: 'mcq',
    question: 'שאלת ריאיון: ראית 200 כשלונות התחברות (4625) מ-IP חיצוני, ומיד אחריהם התחברות מוצלחת אחת (4624). מה סדר הפעולות?',
    options: [
      'בדיקת LogonType ופקודות בסשן (4688), איפוס סיסמת המשתמש וחסימת ה-IP',
      'איפוס סיסמה אוטומטי למשתמש וסגירת ההתראה כתקלה של תוכנת מייל ישנה',
      'המתנה של 24 שעות למעקב אחרי אירוע 4634 כדי לוודא שהסשן נסגר כרגיל',
      'בדיקת הרשאות קבצים בתיקיית SYSVOL והפעלת סריקת אנטי-וירוס מלאה לשרת',
    ],
    answer:
      'בדיקת LogonType ופקודות בסשן (4688), איפוס סיסמת המשתמש וחסימת ה-IP',
    explanation:
      'רצף של מאות כשלונות מ-IP אחד שמסתיים בהתחברות מוצלחת הוא תבנית קלאסית של Brute Force שהצליח. מיד בודקים באיזה LogonType בוצעה הגישה (למשל RDP Type 10), מה המשתמש הריץ מיד אחרי ההתחברות (4688 / Sysmon 1), חוסמים את התוקף ומאפסים סיסמה.',
  },
  {
    id: 'int-safe-url-file-check',
    topic: TOPIC,
    type: 'mcq',
    question: 'שאלת ריאיון: עובד שלח לך קובץ מצורף או קישור חשוד. איך בודקים אותו בצורה בטוחה?',
    options: [
      'בדיקת SHA256 Hash ב-OSINT והרצת הקובץ או ה-URL ב-Sandbox מבודד בלבד',
      'פתיחת הקישור בדפדפן הדומיין במצב Incognito לאחר ניקוי קובצי Cookie קיימים',
      'העלאת הקובץ לעמדת בדיקה פנימית ברשת הארגונית ללא חיבור לאינטרנט החיצוני',
      'בדיקת כותרת המייל בלבד והפעלת סריקת Windows Defender מקומית על הקובץ',
    ],
    answer:
      'בדיקת SHA256 Hash ב-OSINT והרצת הקובץ או ה-URL ב-Sandbox מבודד בלבד',
    explanation:
      'לעולם לא פותחים קישור או קובץ חשוד על המחשב האישי או הארגוני (מצב Incognito אינו מבודד מהרשת ומהמערכת). מחלצים SHA256 Hash לבדיקה במאגרים כמו VirusTotal (ולא מעלים קבצים פנימיים רגישים לציבור), ומשתמשים ב-Sandbox מבודד לניתוח התנהגות.',
  },
  {
    id: 'int-alert-triage-priority',
    topic: TOPIC,
    type: 'mcq',
    question: 'שאלת ריאיון: בתחילת משמרת יש 15 התראות פתוחות במקביל. לפי מה מתעדפים במה לטפל קודם?',
    options: [
      'לפי חומרת ההתראה, קריטיות הנכס (DC/שרתים), ואינדיקציות להצלחת תקיפה',
      'לפי זמן ההגעה מהחדשה ביותר לישנה ביותר כדי לשמור על זמני תגובה קצרים',
      'לפי כמות האירועים החוזרים כדי לסגור קודם התראות רועשות שמעמיסות על התור',
      'לפי מיקום הרשת של התחנה ומתן עדיפות קבועה למחשבים המחוברים מרחוק ב-VPN',
    ],
    answer:
      'לפי חומרת ההתראה, קריטיות הנכס (DC/שרתים), ואינדיקציות להצלחת תקיפה',
    explanation:
      'תחת עומס התראות, אנליסט SOC בודק קודם כל אירועים בעלי השפעה פוטנציאלית מקסימלית: נכסים קריטיים (Domain Controller, שרתי ייצור, חשבונות מנהל) והתראות שמצביעות על פעילות שהצליחה (כגון הרצת קוד או חיבור C2 פעיל) לפני סריקות שנחסמו.',
  },
];
