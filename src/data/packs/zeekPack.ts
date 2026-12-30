import type { Card } from '../../types';

const ZEEK_TOPIC = 'Network & Responder';

export const ZEEK_PACK_CARDS: Card[] = [
  // =========================================================================
  // PART A — 65 Zeek Concepts (5 progressive sections)
  // =========================================================================

  // 1. בסיס וארכיטקטורה (13 cards)
  {
    id: 'zeek65-01-zeek',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Zeek (לשעבר Bro)',
    answer: 'מנוע ניתוח רשת מבוסס קוד פתוח הממיר תעבורה ללוגים מובנים ועשירים',
    explanation:
      'Zeek (ששמו הוחלף מ-Bro בשנת 2018) מאזין לתעבורת רשת ומייצר לוגים מובנים לפי פרוטוקול, ולא רק התראות חתימה כמו IDS מסורתי. הוא אינו חוסם תעבורה בעצמו.',
  },
  {
    id: 'zeek65-02-nsm',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'NSM (Network Security Monitoring)',
    answer: 'גישה של איסוף, ניתוח ושימור נתוני רשת לזיהוי חדירות וחקירת אירועים',
    explanation:
      'NSM מתמקדת בראיות רשת רציפות (לוגי קשרים, פרוטוקולים וקבצים) כדי שניתן יהיה לזהות תקיפות ולשחזר ציר זמן גם אחרי האירוע.',
  },
  {
    id: 'zeek65-03-passive-monitoring',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Passive Monitoring ב-Zeek',
    answer: 'האזנה פסיבית לתעבורה דרך Mirror Port (SPAN) או Network TAP ללא חסימה',
    explanation:
      'בזכות ההאזנה הפסיבית, Zeek אינו מאט את הרשת ואינו מהווה נקודת כשל בנתיב התעבורה (Inline). אם הוא עמוס, עלולים להופיע חסרים בשדה missed_bytes.',
  },
  {
    id: 'zeek65-04-zeek-logs',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Zeek Logs',
    answer: 'קבצי יומן שנוצרים לפי פרוטוקול או קטגוריה בפורמט TSV או JSON',
    explanation:
      'כל פרוטוקול שמפוענח על ידי Zeek מקבל לוג ייעודי (כגון conn.log, dns.log, http.log), וכל שורה מתעדת אירוע או חיבור מובנה לחקירה.',
  },
  {
    id: 'zeek65-05-tsv-format',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'TSV Format ב-Zeek',
    answer: 'פורמט ברירת המחדל שבו עמודות מופרדות בטאב עם כותרות מטא-דאטה (#)',
    explanation:
      'השורות הפותחות בסימן # מגדירות את שמות השדות (#fields) והסוגים (#types). הכלי zeek-cut יודע לקרוא את המבנה הזה ולשלוף עמודות לפי שם.',
  },
  {
    id: 'zeek65-06-json-format',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'JSON Format ב-Zeek',
    answer: 'פורמט פלט שבו כל שורה היא אובייקט מפתח-ערך הנוח לקליטה ב-SIEM',
    explanation:
      'מומלץ כשמעבירים לוגים ישירות ל-Splunk או Elastic, ונוח לניתוח מקומי באמצעות jq. הפורמט חוסך תלות בניתוח שורות הכותרת של TSV.',
  },
  {
    id: 'zeek65-07-event-engine',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Zeek Event Engine',
    answer: 'מנוע הליבה המנתח חבילות בזמן אמת וממיר פעולות רשת לאירועים',
    explanation:
      'ה-Event Engine מפענח חבילות וחיבורים ומייצר אירועים כמו connection_established או http_request. הוא עצמו אינו מחליט מה "חשוד" אלא מעביר את האירועים לשכבת הסקריפטים.',
  },
  {
    id: 'zeek65-08-script-engine',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Zeek Script Engine',
    answer: 'שכבת הלוגיקה שמגיבה לאירועי המנוע, מפיקה לוגים ומריצה זיהויים',
    explanation:
      'בשונה מ-Event Engine (C++), כאן האנליסט יכול לכתוב סקריפטים מותאמים, להגדיר ספים, להוסיף שדות ללוגים ולייצר התראות ב-notice.log.',
  },
  {
    id: 'zeek65-09-protocol-analyzer',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Protocol Analyzer',
    answer: 'רכיב פנימי שמזהה ומפענח פרוטוקול ספציפי (HTTP, DNS, TLS, SMB) מתוך התעבורה',
    explanation:
      'האנלייזר הופך זרם בתים גולמי לאירועים מובנים ברמת היישום, כך שהלוגים משקפים את תוכן הבקשות והתגובות ולא רק כתובות ופורטים.',
  },
  {
    id: 'zeek65-10-dpd',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'DPD (Dynamic Protocol Detection)',
    answer: 'זיהוי פרוטוקול לפי תוכן התעבורה וחתימותיה ולא רק לפי מספר הפורט',
    explanation:
      'חיוני לאיתור תעבורה שמתחבאת על פורטים לא תקניים — למשל שרת HTTP או C2 שרץ על פורט 8443 או 4444. במקרה כזה יופיע השדה service ב-conn.log.',
  },
  {
    id: 'zeek65-11-live-capture',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Live Capture ב-Zeek',
    answer: 'הרצת Zeek בזמן אמת על ממשק רשת כדי להפיק לוגים שוטפים בסביבה ארגונית',
    explanation:
      'מבוצע לרוב על שרת חיישן שמקבל שיקוף תעבורה ומנוהל בעזרת zeekctl (ZeekControl) לשמירה על יציבות ורוטציית לוגים.',
  },
  {
    id: 'zeek65-12-offline-pcap',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Offline PCAP Processing (zeek -r)',
    answer: 'הרצת Zeek על קובץ PCAP קיים לחילוץ לוגים מסודרים במהלך חקירה',
    explanation:
      'הפקודה zeek -r capture.pcap מייצרת את כל קבצי הלוג הרלוונטיים בתיקייה הנוכחית. כלי חיוני בבחינות CDSA ובחקירות פורנזיות של תעבורה שמורה.',
  },
  {
    id: 'zeek65-13-zeek-cluster',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: בסיס וארכיטקטורה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'ZeekCluster',
    answer: 'ארכיטקטורה מבוזרת (workers, proxies, manager, logger) לטיפול בעומסי רשת גבוהים',
    explanation:
      'ה-workers מנתחים את החבילות, ה-proxies משתפים מצב/מטמון ביניהם, ה-manager מרכז ניהול ואילו ה-logger כותב את הלוגים לדיסק כדי למנוע צוואר בקבוק ואובדן חבילות.',
  },

  // 2. קבצי הלוג המרכזיים ב-Zeek (16 cards)
  {
    id: 'zeek65-14-conn-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'conn.log',
    answer: 'הלוג הבסיסי והחשוב ביותר: סיכום כל חיבור IP (TCP/UDP/ICMP) כולל נפחים ומצב סיום',
    explanation:
      'מהווה נקודת פתיחה לכל חקירת רשת. מכיל duration, orig_bytes/resp_bytes, conn_state, history ואת ה-uid לקישור ללוגים אחרים.',
  },
  {
    id: 'zeek65-15-dns-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'dns.log',
    answer: 'תיעוד שאילתות ותשובות DNS כולל דומיין, סוג רשומה, קוד תשובה וכתובות IP',
    explanation:
      'שימושי לאיתור דומיינים זדוניים, DNS Tunneling, DGA ו-C2 שמסתתר מאחורי שאילתות TXT או A חריגות.',
  },
  {
    id: 'zeek65-16-http-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'http.log',
    answer: 'תיעוד בקשות ותגובות HTTP לא מוצפנות (Method, URI, Host, User-Agent, Status)',
    explanation:
      'חיוני לזיהוי ניסיונות ניצול אפליקציית Web, הורדת כלים והשוואת User-Agent חריגים. שימו לב: קוד 200 לבדו אינו מוכיח שניצול הצליח.',
  },
  {
    id: 'zeek65-17-ssl-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'ssl.log',
    answer: 'תיעוד לחיצות יד SSL/TLS: גרסת פרוטוקול, צופן נבחר, שם שרת SNI ופרטי תעודה',
    explanation:
      'גם כשהתוכן מוצפן, ssl.log מאפשר לראות לאיזה דומיין (SNI) התבצע חיבור ולבדוק שדות זיהוי כמו validation_status או טביעות אצבע JA3/JA3S.',
  },
  {
    id: 'zeek65-18-x509-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'x509.log',
    answer: 'פרטי תעודות דיגיטליות שנראו בתעבורה: מנפיק (Issuer), תוקף ושם נושא (Subject)',
    explanation:
      'עוזר לזהות תעודות Self-Signed או תעודות ברירת מחדל של כלי C2 (כמו Cobalt Strike או Metasploit) המשומשות מחדש בין שרתים.',
  },
  {
    id: 'zeek65-19-files-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'files.log',
    answer: 'תיעוד קבצים שעברו ברשת (HTTP, SMB, FTP, SMTP) כולל גודל, MIME ו-Hashes',
    explanation:
      'מאפשר לעקוב אחר כל קובץ דרך השדה fuid ולהשוות MD5/SHA1/SHA256 מול מודיעין איומים (כגון VirusTotal) גם בלי לשמור את הקובץ לדיסק.',
  },
  {
    id: 'zeek65-20-smb-files-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'smb_files.log',
    answer: 'תיעוד פעולות על קבצים ב-SMB: פתיחה, קריאה, כתיבה ומחיקה בשיתופים פנימיים',
    explanation:
      'חיוני לחקירת תנועה רוחבית (כמו פריסת Payload לשיתוף ADMIN$) או זליגת מידע משיתופי קבצים ארגוניים.',
  },
  {
    id: 'zeek65-21-smb-mapping-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'smb_mapping.log',
    answer: 'תיעוד התחברות ומיפוי של שיתופי רשת SMB כגון ADMIN$, C$ או IPC$',
    explanation:
      'אינדיקטור מרכזי לזיהוי תנועה רוחבית ושימוש בכלים כמו PsExec, Impacket או מיפוי שיתופים ידני על ידי תוקף.',
  },
  {
    id: 'zeek65-22-kerberos-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'kerberos.log',
    answer: 'תיעוד בקשות אימות Kerberos ב-AD: סוג בקשה, משתמש, שירות (SPN) ושגיאות',
    explanation:
      'מאפשר לזהות Kerberoasting, AS-REP Roasting וניסיונות אימות חריגים ישירות מתעבורת הרשת, גם אם לוגי Windows חלקיים.',
  },
  {
    id: 'zeek65-23-ntlm-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'ntlm.log',
    answer: 'תיעוד אימותי NTLM ברשת: שם משתמש, דומיין, שם תחנה ותוצאת אימות',
    explanation:
      'עוזר לזהות Pass-the-Hash, NTLM Relay וכישלונות אימות חוזרים (Brute Force / Spraying) בסביבות Active Directory.',
  },
  {
    id: 'zeek65-24-rdp-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'rdp.log',
    answer: 'תיעוד חיבורי שולחן עבודה מרוחק RDP כולל cookie/משתמש, גרסת אבטחה ומצב חיבור',
    explanation:
      'מצליב מצוין עם Event ID 4624 Type 10 ו-Event 1149 לאיתור חיבורים מרוחקים חשודים מתחנות לא מורשות.',
  },
  {
    id: 'zeek65-25-ssh-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'ssh.log',
    answer: 'תיעוד חיבורי SSH: גרסאות לקוח ושרת, אלגוריתמים והערכת הצלחת התחברות',
    explanation:
      'כולל את השדה auth_success (הערכה היוריסטית המבוססת על דפוס התעבורה המוצפנת) ומאפשר זיהוי ניסיונות Brute Force או כלים חריגים.',
  },
  {
    id: 'zeek65-26-smtp-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'smtp.log',
    answer: 'תיעוד משלוח דואר אלקטרוני ב-SMTP: שולח, נמענים, נושא (Subject) וקבצים מצורפים',
    explanation:
      'חיוני בחקירת קמפייני Phishing, זליגת מידע דרך דוא"ל ושימוש לא מורשה בשרתי Mail Relay פנימיים.',
  },
  {
    id: 'zeek65-27-ftp-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'ftp.log',
    answer: 'תיעוד פקודות FTP, שם משתמש, העלאות והורדות קבצים ותגובת השרת',
    explanation:
      'מאחר ש-FTP אינו מוצפן, ftp.log חושף גם פרטי התחברות וגם פעולות העברת קבצים (שניתן להצליב עם files.log).',
  },
  {
    id: 'zeek65-28-notice-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'notice.log',
    answer: 'לוג התראות ייעודי המציג אירועים חריגים שזוהו על ידי סקריפטי Zeek',
    explanation:
      'מכיל התראות כגון סריקת פורטים, Brute Force ב-SSH או התאמה לרשימת Intel. תלוי באילו סקריפטים וחבילות טעונים ב-local.zeek.',
  },
  {
    id: 'zeek65-29-weird-log',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: קבצי לוג',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'weird.log',
    answer: 'תיעוד חריגות ברמת הפרוטוקול או חבילות רשת משובשות שאינן עומדות בתקן',
    explanation:
      'עשוי להצביע על באג תמים, אך לעיתים חושף כלי סריקה, ניצול חולשות, פרגמנטציה חריגה או תעבורת מנהרה לא תקנית.',
  },

  // 3. שדות נפוצים ופענוח קודים (13 cards)
  {
    id: 'zeek65-30-uid',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'uid (Unique Connection ID)',
    answer: 'מזהה חיבור ייחודי לכל סשן המקשר בין conn.log לבין לוגי פרוטוקול אחרים',
    explanation:
      'העוגן המרכזי לקורלציה ב-Zeek: בעזרת אותו uid ניתן לקפוץ מ-conn.log אל השורות התואמות ב-http.log, dns.log, ssl.log ו-files.log.',
  },
  {
    id: 'zeek65-31-fuid',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'fuid (File Unique ID)',
    answer: 'מזהה ייחודי לקובץ ב-files.log למעקב אחריו גם בין חיבורים שונים',
    explanation:
      'מאפשר לחבר בין רשומת הקובץ ב-files.log לבין לוג הפרוטוקול שבו הועבר (כמו http.log, smb_files.log או smtp.log).',
  },
  {
    id: 'zeek65-32-ts',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'ts (Timestamp)',
    answer: 'חותמת הזמן של האירוע בפורמט Unix Epoch בשניות כולל שברי שנייה',
    explanation:
      'פורמט נוח לחישובים ולמיון כרונולוגי. לקריאה אנושית משתמשים ב-zeek-cut -d (זמן מקומי) או zeek-cut -u (זמן UTC מומלץ ב-SOC).',
  },
  {
    id: 'zeek65-33-id-orig',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'id.orig_h ו-id.orig_p',
    answer: 'כתובת ה-IP והפורט של הצד שיזם את החיבור (Originator)',
    explanation:
      'הסיומת _h מייצגת Host (כתובת IP) והסיומת _p מייצגת Port. בחקירת תקיפה, orig הוא מי ששלח את החבילה הראשונה.',
  },
  {
    id: 'zeek65-34-id-resp',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'id.resp_h ו-id.resp_p',
    answer: 'כתובת ה-IP והפורט של צד היעד שאליו החיבור הופנה (Responder)',
    explanation:
      'ברוב המקרים id.resp_p הוא פורט השירות שאליו התחברו (כגון 443 ל-HTTPS או 445 ל-SMB).',
  },
  {
    id: 'zeek65-35-duration',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'duration',
    answer: 'משך הזמן הכולל של החיבור בשניות מתחילתו ועד סיומו',
    explanation:
      'חיבורים ארוכים מאוד עלולים להעיד על מנהרה פתוחה (Reverse Shell / C2 Session), בעוד ערכים קצרים ואחידים חוזרים מעידים לעיתים על Beaconing.',
  },
  {
    id: 'zeek65-36-orig-resp-bytes',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'orig_bytes ו-resp_bytes',
    answer: 'כמות בתים של תוכן ממשי (Payload) שנשלחה מהיוזם ומהמשיב בהתאמה',
    explanation:
      'יחס חריג של orig_bytes גבוה מאוד מול resp_bytes נמוך עשוי להצביע על זליגת מידע (Exfiltration). ב-TCP הערך נגזר ממספרי רצף (Sequence Numbers).',
  },
  {
    id: 'zeek65-37-orig-resp-ip-bytes',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'orig_ip_bytes ו-resp_ip_bytes',
    answer: 'כמות הבתים הכוללת ברמת IP כולל כותרות TCP/UDP ו-IP',
    explanation:
      'השוואה מול orig_bytes עוזרת כשלא קיים Payload (למשל סריקות SYN או ACKs ריקים): אז orig_bytes הוא 0 אך orig_ip_bytes גדול מ-0.',
  },
  {
    id: 'zeek65-38-conn-state',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'conn_state',
    answer: 'קוד קצר המסכם את מצב ההקמה והסיום של החיבור (למשל SF, S0, REJ)',
    explanation:
      'מאפשר לסנן אלפי חיבורים בשנייה ולהבדיל בין חיבורים שהצליחו (SF) לבין ניסיונות כושלים או סריקות (S0/REJ).',
  },
  {
    id: 'zeek65-39-s0',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'conn_state: S0',
    answer: 'נשלחה בקשת SYN אך לא התקבלה שום תגובה מהיעד',
    explanation:
      'נפוץ בסריקת פורטים כש-Firewall מפיל חבילות בשקט (Drop), או כשהשרת/C2 אינו זמין.',
  },
  {
    id: 'zeek65-40-sf',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'conn_state: SF',
    answer: 'חיבור TCP תקין שהוקם והסתיים באופן רגיל ומסודר (SYN עד FIN)',
    explanation:
      'הקוד הנפוץ בתעבורה תקינה, אך כמובן גם תוקף שמצליח להתחבר לשירות או להוריד קובץ יפיק חיבור מסוג SF.',
  },
  {
    id: 'zeek65-41-rej',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'conn_state: REJ',
    answer: 'חיבור שנדחה אקטיבית ומיידית עם דגל RST מהיעד',
    explanation:
      'מבדיל בין פורט סגור שמחזיר RST (REJ) לבין Firewall שמפיל בשקט ללא תגובה (S0).',
  },
  {
    id: 'zeek65-42-history',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: שדות וקודים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'history (conn.log)',
    answer: 'מחרוזת אותיות המתארת את רצף דגלי ה-TCP בחיבור (גדולות=יוזם, קטנות=משיב)',
    explanation:
      'לדוגמה, ShADadFf מתארת לחיצת יד מלאה (S, h), ACK (A), העברת נתונים משני הצדדים (D, d) וסגירה תקינה (F, f). שימושי לאבחון מדויק של חריגות חיבור.',
  },

  // 4. כלי עבודה, ניתוח ושאילתות (11 cards)
  {
    id: 'zeek65-43-zeek-cut',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'zeek-cut',
    answer: 'כלי CLI ייעודי לקריאת לוגי TSV של Zeek ושליפת עמודות נבחרות לפי שם',
    explanation:
      'לדוגמה: cat conn.log | zeek-cut ts id.orig_h id.resp_h id.resp_p conn_state. יודע לדלג אוטומטית על שורות המטא-דאטה (#).',
  },
  {
    id: 'zeek65-44-zeek-cut-d',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'zeek-cut -d',
    answer: 'אפשרות הממירה עמודת זמן (ts) מ-Unix Epoch לתאריך ושעה קריאים',
    explanation:
      'הדגל -d ממיר לזמן המקומי של המכונה. בקורלציה מול מקורות לוג שונים בצוות SOC עדיף לעיתים להשתמש ב-zeek-cut -u כדי להציג זמן UTC אחיד.',
  },
  {
    id: 'zeek65-45-jq',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'jq (ללוגי Zeek JSON)',
    answer: 'כלי CLI לסינון, חילוץ ועיבוד לוגי Zeek כאשר הם בפורמט JSON',
    explanation:
      'לדוגמה: jq \'select(.conn_state=="S0") | {orig: ."id.orig_h", resp: ."id.resp_h"}\' conn.log. שדות עם נקודה דורשים מירכאות ב-jq.',
  },
  {
    id: 'zeek65-46-zeek-control',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'ZeekControl (zeekctl)',
    answer: 'כלי ניהול להתקנה, הרצה, עצירה, בדיקת סטטוס וארכוב לוגים בסביבת ייצור',
    explanation:
      'משמש בעיקר לניהול Live Capture או ZeekCluster דרך פקודות כמו zeekctl deploy, zeekctl status ו-zeekctl diag.',
  },
  {
    id: 'zeek65-47-log-rotation',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Log Rotation ב-Zeek',
    answer: 'דחיסה וארכוב תקופתי של לוגים ישנים בתיקיות לפי תאריך לשמירה על ביצועים',
    explanation:
      'בסביבת ייצור ZeekControl מסובב לוגים אוטומטית כדי למנוע קבצי ענק שקשה לקרוא או שממלאים את הדיסק.',
  },
  {
    id: 'zeek65-48-file-extraction',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'File Extraction ב-Zeek',
    answer: 'שמירת עותק של קבצים שעברו ברשת לדיסק לצורך ניתוח נוזקות ובדיקת Hash',
    explanation:
      'מבוצע דרך מסגרת File Analysis (למשל פילטר לפי MIME Type כדי לשמור רק קבצי הרצה או מסמכים חשודים) ונוח לבדיקה בסביבת Sandbox.',
  },
  {
    id: 'zeek65-49-mime-type',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'MIME Type ב-files.log',
    answer: 'זיהוי סוג הקובץ האמיתי לפי תוכן הכותרות שלו (Magic Bytes) ולא רק לפי סיומת',
    explanation:
      'עוזר לתפוס תוקף שמסווה קובץ הרצה (application/x-dosexec) תחת סיומת תמימה כמו .txt או .jpg בעת הורדה מ-HTTP או SMB.',
  },
  {
    id: 'zeek65-50-local-orig-resp',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'local_orig ו-local_resp',
    answer: 'שדות בוליאניים (T/F) המסמנים האם כתובות המקור והיעד שייכות לרשת הארגונית',
    explanation:
      'מקלים מאוד על הפרדה בין תנועה פנימית (T/T), יוצאת (T/F) ונכנסת (F/T). תלויים בהגדרה נכונה של תתי-הרשתות ב-networks.cfg.',
  },
  {
    id: 'zeek65-51-networks-cfg',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'networks.cfg',
    answer: 'קובץ הגדרה שבו מציינים את טווחי ה-IP הפנימיים (Site::local_nets) של הארגון',
    explanation:
      'ללא הגדרה מדויקת בקובץ זה, השדות local_orig ו-local_resp לא ישקפו נכונה מהי תנועה פנימית מול חיצונית.',
  },
  {
    id: 'zeek65-52-missed-bytes',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'missed_bytes',
    answer: 'שדה המתריע על בתים שאבדו בלכידה עקב עומס או אובדן חבילות',
    explanation:
      'כש-missed_bytes גדול מאפס, ייתכן שפענוח הפרוטוקול או חילוץ הקבצים באותו חיבור חלקי בלבד. ריבוי missed_bytes מעיד לרוב על צורך ב-Cluster או כוונון חיישן.',
  },
  {
    id: 'zeek65-53-tunnel-parents',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: כלי ניתוח ושאילתות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'tunnel_parents',
    answer: 'שדה שמצביע האם החיבור עבר בתוך מנהרה כגון GRE, IPv6-in-IPv4 או Teredo',
    explanation:
      'חושף שימוש במנהרות לעקיפת חסימות או הסתרת תנועה (Tunneling), ומכיל את ה-uid של חיבור המנהרה העוטף.',
  },

  // 5. אנליסט מתקדם, זיהוי אנומליות וסקריפטינג (12 cards)
  {
    id: 'zeek65-54-ja3',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'JA3 Fingerprint',
    answer: 'טביעת אצבע של לקוח TLS המחושבת מפרמטרים גלויים בלחיצת היד Client Hello',
    explanation:
      'מאפשרת לזהות תוכנות או כלי C2/נוזקות גם כשהתוכן מוצפן ב-TLS (מותקן ב-Zeek כחבילת קהילה דרך zkg ומופיע ב-ssl.log).',
  },
  {
    id: 'zeek65-55-ja3s',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'JA3S Fingerprint',
    answer: 'טביעת אצבע של שרת TLS המחושבת מהתשובה Server Hello',
    explanation:
      'משלימה את JA3 ועוזרת לזהות שרתי C2 מוכרים לפי אופן תגובתם ללחיצת היד, בשילוב עם נתוני SNI ותעודות ב-x509.log.',
  },
  {
    id: 'zeek65-56-ja4',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'JA4 Fingerprint',
    answer: 'דור מתקדם וקריא יותר של טביעות אצבע לתעבורת TLS ורשת לצורך Threat Hunting',
    explanation:
      'מספק מבנה מחרוזת קריא לאנליסט ומאפשר קיבוץ והתאמה גמישים יותר בהשוואה ל-JA3 המבוסס MD5.',
  },
  {
    id: 'zeek65-57-hassh',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'HASSH Fingerprint',
    answer: 'טביעת אצבע של לקוח ושרת SSH לזיהוי כלים או קליינטים בחיבורים מוצפנים',
    explanation:
      'מחושבת מאלגוריתמי החלפת המפתחות וההצפנה בלחיצת היד של SSH (זמין ב-Zeek כחבילת zkg ומופיע ב-ssh.log).',
  },
  {
    id: 'zeek65-58-beacon-detection',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'Beacon Detection ב-conn.log',
    answer: 'זיהוי תקשורת C2 מחזורית לפי מרווחי זמן קבועים ונפחי בתים דומים לאותו יעד',
    explanation:
      'אנליסטים מחפשים חזרות קבועות (או עם Jitter קטן) מאותה תחנה לאותו IP/פורט עם נפחים אחידים — גם כאשר התוכן מוצפן לחלוטין.',
  },
  {
    id: 'zeek65-59-dns-tunneling',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'DNS Tunneling ב-dns.log',
    answer: 'זליגת מידע או C2 דרך DNS המאופיינים בתת-דומיינים ארוכים, אנטרופיה גבוהה ונפח חריג',
    explanation:
      'בחיפוש ב-dns.log בודקים ריבוי שאילתות לאותו דומיין בסיס (למשל TXT או A), אורך שאילתות חריג וסטיות מ-Baseline ארגוני.',
  },
  {
    id: 'zeek65-60-scripting-language',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Zeek Scripting Language',
    answer: 'שפת סקריפטים ייעודית מבוססת אירועים לשינוי לוגים, קביעת ספים ויצירת התראות',
    explanation:
      'מאפשרת להגיב לאירועי רשת (event handlers) ולהרחיב את Zeek מעבר ללוגי ברירת המחדל בהתאם לצרכי הארגון.',
  },
  {
    id: 'zeek65-61-input-framework',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Input Framework',
    answer: 'מנגנון לטעינת קבצי נתונים חיצוניים בזמן ריצה (כגון רשימות היתר או אינדיקטורים)',
    explanation:
      'מאפשר לעדכן רשימות ומבני נתונים בסקריפטים בלי לעצור או להפעיל מחדש את תהליכי Zeek.',
  },
  {
    id: 'zeek65-62-intel-framework',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'Intel Framework',
    answer: 'מסגרת מובנית להצלבת תעבורת רשת בזמן אמת מול רשימות מודיעין איומים (IOCs)',
    explanation:
      'תומכת בכתובות IP, דומיינים, URLs, כתובות דוא"ל ו-Hashes. בהתאמה נרשמת רשומה ב-intel.log וניתן גם לייצר התראה ב-notice.log.',
  },
  {
    id: 'zeek65-63-notice-framework',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'Notice Framework',
    answer: 'מנגנון המפיק התראות מובנות ל-notice.log ותומך בפעולות המשך כמו שליחת מייל',
    explanation:
      'מפריד בין עצם הזיהוי בסקריפט לבין המדיניות (למשל סינון, דיכוי התראות כפולות או אסקלציה ל-SOC).',
  },
  {
    id: 'zeek65-64-zkg',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Zeek Package Manager (zkg)',
    answer: 'כלי להתקנה וניהול חבילות קהילה ותוספים כגון JA3, JA4, HASSH וגילוי Beacons',
    explanation:
      'דומה ל-pip/npm בעולם ה-Zeek: מפשט הוספת אנלייזרים וסקריפטי Threat Hunting מאומתים מהקהילה.',
  },
  {
    id: 'zeek65-65-local-zeek',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: זיהוי מתקדם וסקריפטינג',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'local.zeek',
    answer: 'קובץ התצורה המרכזי לטעינת סקריפטים, חבילות ומדיניות ניטור מותאמת בארגון',
    explanation:
      'בכל שינוי ב-local.zeek (כגון הוספת פלט JSON או טעינת חבילה חדשה) מריצים zeekctl deploy בסביבת Cluster כדי להחיל את השינוי.',
  },

  // =========================================================================
  // PART B — 20 Balanced MCQs (7 Easy, 7 Medium, 6 Hard)
  // Correct answer indices balanced evenly: 5× index 0, 5× index 1, 5× index 2, 5× index 3
  // =========================================================================

  // Easy (1–7)
  {
    id: 'zeek65-mcq-01',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'easy',
    type: 'mcq',
    question: 'מה התפקיד המרכזי של Zeek בסביבה ארגונית?',
    options: [
      'לנתח תעבורה פסיבית ולהמיר אותה ללוגים מובנים',
      'לחסום תעבורה זדונית בזמן אמת כמו Firewall',
      'להחליף את מערכת ההפעלה במחשבי הקצה הארגוניים',
      'להצפין תעבורת רשת בין סניפים מרוחקים בארגון',
    ],
    option_notes: {
      'לחסום תעבורה זדונית בזמן אמת כמו Firewall':
        'Zeek פועל בהאזנה פסיבית ואינו חוסם תעבורה Inline בעצמו.',
      'להחליף את מערכת ההפעלה במחשבי הקצה הארגוניים':
        'Zeek הוא חיישן ניתוח רשת (NSM), לא מערכת הפעלה.',
      'להצפין תעבורת רשת בין סניפים מרוחקים בארגון':
        'הצפנת תעבורה בין סניפים היא תפקיד של VPN/IPsec, לא של Zeek.',
    },
    answer: 'לנתח תעבורה פסיבית ולהמיר אותה ללוגים מובנים',
    explanation:
      'Zeek מאזין פסיבית לתעבורה (דרך SPAN/TAP) ומייצר לוגים עשירים ומובנים לפי פרוטוקול לצורך ניטור וחקירה.',
  },
  {
    id: 'zeek65-mcq-02',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'easy',
    type: 'mcq',
    question:
      'באיזה קובץ לוג של Zeek תמצא סיכום של כל חיבור IP כולל זמן, נפחים וסטטוס סיום?',
    options: ['http.log', 'files.log', 'conn.log', 'weird.log'],
    option_notes: {
      'http.log': 'מתעד רק בקשות ותגובות HTTP לא מוצפנות.',
      'files.log': 'מתעד קבצים שהועברו ברשת (MIME, גודל, Hashes).',
      'weird.log': 'מתעד חריגות פרוטוקול וחבילות משובשות בלבד.',
    },
    answer: 'conn.log',
    explanation:
      'conn.log הוא קובץ הליבה של Zeek שמתעד את כל החיבורים ברמת IP (TCP/UDP/ICMP).',
  },
  {
    id: 'zeek65-mcq-03',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'easy',
    type: 'mcq',
    question: 'מהו הערך המרכזי של השדה uid בלוגים של Zeek?',
    options: [
      'מזהה המשתמש של מחשב היעד ב-Active Directory',
      'מזהה חיבור ייחודי לקישור בין לוגים של סשן',
      'מספר גרסת מערכת ההפעלה של מחשב הלקוח ברשת',
      'מפתח ההצפנה הזמני המשמש בתעבורת TLS מוצפנת',
    ],
    option_notes: {
      'מזהה המשתמש של מחשב היעד ב-Active Directory':
        'זהו SID/Username בלוגי AD, לא uid של Zeek.',
      'מספר גרסת מערכת ההפעלה של מחשב הלקוח ברשת':
        'Zeek אינו שומר גרסת OS בשדה uid.',
      'מפתח ההצפנה הזמני המשמש בתעבורת TLS מוצפנת':
        'Zeek לא מחלץ או שומר מפתחות סשן בשדה uid.',
    },
    answer: 'מזהה חיבור ייחודי לקישור בין לוגים של סשן',
    explanation:
      'השדה uid מאפשר לבצע קישור מדויק בין רשומות של אותו חיבור ב-conn.log, http.log, dns.log, ssl.log ולוגים נוספים.',
  },
  {
    id: 'zeek65-mcq-04',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'easy',
    type: 'mcq',
    question: 'איזה קובץ לוג של Zeek מתעד תעודות הצפנה דיגיטליות שנצפו ברשת?',
    options: ['ssh.log', 'rdp.log', 'notice.log', 'x509.log'],
    option_notes: {
      'ssh.log': 'מתעד חיבורי SSH ואלגוריתמי הצפנה, לא תעודות X.509.',
      'rdp.log': 'מתעד חיבורי שולחן עבודה מרוחק RDP.',
      'notice.log': 'מתעד התראות מסקריפטי זיהוי של Zeek.',
    },
    answer: 'x509.log',
    explanation:
      'x509.log שומר מידע על תעודות הצפנה שנחשפו בתעבורת TLS, כולל מנפיק (Issuer), תוקף ושם נושא.',
  },
  {
    id: 'zeek65-mcq-05',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'easy',
    type: 'mcq',
    question:
      'באיזה קוד conn_state נצפה לרוב כאשר שרת יעד לא מגיב כלל לבקשת חיבור TCP?',
    options: ['S0', 'SF', 'REJ', 'EST'],
    option_notes: {
      SF: 'מציין חיבור TCP תקין שהוקם והסתיים באופן מסודר.',
      REJ: 'מציין דחייה אקטיבית ומיידית עם חבילת RST מהיעד.',
      EST: 'אינו קוד תקני של conn_state ב-Zeek (אולי התכוונת ל-S1).',
    },
    answer: 'S0',
    explanation:
      'S0 מציין שנשלחה בקשת SYN אך לא התקבלה שום תגובה — אופייני לסריקת פורטים מול Firewall שמפיל בשקט או יעד כבוי.',
  },
  {
    id: 'zeek65-mcq-06',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'easy',
    type: 'mcq',
    question: 'איזה שדה בלוגי Zeek מציין את כתובת ה-IP של המחשב שיזם את החיבור?',
    options: ['id.resp_h', 'id.orig_h', 'id.orig_p', 'orig_bytes'],
    option_notes: {
      'id.resp_h': 'מציין את כתובת ה-IP של צד היעד (Responder), לא היוזם.',
      'id.orig_p': 'מציין את פורט המקור (_p), לא את כתובת ה-IP (_h).',
      orig_bytes: 'מציין את כמות בתים של תוכן שנשלחה מהיוזם.',
    },
    answer: 'id.orig_h',
    explanation:
      'orig מסמן את יוזם החיבור ו-h מסמן host (כתובת IP), ולכן id.orig_h היא כתובת המקור שיזמה את הסשן.',
  },
  {
    id: 'zeek65-mcq-07',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'easy',
    type: 'mcq',
    question: 'מה המשמעות של מצב חיבור SF בקובץ conn.log?',
    options: [
      'החיבור נחסם מיד על ידי חומת אש מקומית',
      'החיבור נותר פתוח עקב מתקפת Denial of Service',
      'החיבור הוקם והסתיים באופן תקין ומסודר',
      'נצפו בתים חסרים בלכידת הרשת באותו סשן',
    ],
    option_notes: {
      'החיבור נחסם מיד על ידי חומת אש מקומית':
        'חסימה מיידית מופיעה לרוב כ-REJ (RST) או S0 (Drop).',
      'החיבור נותר פתוח עקב מתקפת Denial of Service':
        'SF דורש סיום תקין של החיבור, לא חיבור שנשאר תקוע.',
      'נצפו בתים חסרים בלכידת הרשת באותו סשן':
        'בתים חסרים מסומנים בשדה missed_bytes ולא בערך SF.',
    },
    answer: 'החיבור הוקם והסתיים באופן תקין ומסודר',
    explanation:
      'SF (SYN/FIN) מסמן חיבור TCP רגיל שהוקם, פעל ונסגר באופן מסודר משני הצדדים.',
  },

  // Medium (8–14)
  {
    id: 'zeek65-mcq-08',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'medium',
    type: 'mcq',
    question: 'איך Zeek מזהה פרוטוקול HTTP גם אם תוקף מריץ אותו על פורט 8443?',
    options: [
      'באמצעות שינוי קובץ hosts בכל תחנות הקצה',
      'על ידי בדיקת אורך השדה duration בלבד',
      'לא ניתן לזהות תעבורה שאינה על פורט תקני',
      'באמצעות מנגנון Dynamic Protocol Detection',
    ],
    option_notes: {
      'באמצעות שינוי קובץ hosts בכל תחנות הקצה':
        'קובץ hosts ממפה שמות דומיין ל-IP ואינו קשור לפענוח פרוטוקולים.',
      'על ידי בדיקת אורך השדה duration בלבד':
        'משך חיבור לא מזהה את סוג הפרוטוקול.',
      'לא ניתן לזהות תעבורה שאינה על פורט תקני':
        'Zeek מיועד במיוחד להתמודד עם פרוטוקולים על פורטים לא שגרתיים.',
    },
    answer: 'באמצעות מנגנון Dynamic Protocol Detection',
    explanation:
      'DPD בודק את חתימות התוכן עצמו ולא מסתמך רק על מספר הפורט, כך ש-HTTP על פורט 8443 עדיין יפוענח ויירשם ב-http.log.',
  },
  {
    id: 'zeek65-mcq-09',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'איזה כלי שורת פקודה ייעודי נוצר כדי לסנן עמודות מתוך קובצי TSV של Zeek?',
    options: [
      'zeek-cut — כלי שליפת עמודות של Zeek',
      'tcpdump — כלי לכידת חבילות בפורמט PCAP',
      'jq — כלי לסינון ועיבוד קובצי JSON בלבד',
      'strings — כלי חילוץ מחרוזות מקובץ בינארי',
    ],
    option_notes: {
      'tcpdump — כלי לכידת חבילות בפורמט PCAP':
        'מיועד ללכידה וקריאה של קובצי PCAP, לא TSV של Zeek.',
      'jq — כלי לסינון ועיבוד קובצי JSON בלבד':
        'מיועד לסינון קובצי JSON, לא פורמט TSV המופרד בטאבים.',
      'strings — כלי חילוץ מחרוזות מקובץ בינארי':
        'מחלץ מחרוזות קריאות מקבצים בינאריים.',
    },
    answer: 'zeek-cut — כלי שליפת עמודות של Zeek',
    explanation:
      'zeek-cut הוא הכלי הייעודי של Zeek עבור קבצי TSV — הוא קורא את שורות הכותרת (#fields) ומאפשר שליפה נוחה לפי שם עמודה.',
  },
  {
    id: 'zeek65-mcq-10',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'איזו אפשרות בכלי zeek-cut ממירה את השדה ts מ-Unix Epoch לתאריך ושעה קריאים?',
    options: ['zeek-cut -t', 'zeek-cut -d', 'zeek-cut -j', 'zeek-cut -h'],
    option_notes: {
      'zeek-cut -t': 'דגל לא קיים להמרת זמן ב-zeek-cut.',
      'zeek-cut -j': 'לא קיים דגל -j להמרת חותמות זמן ב-zeek-cut.',
      'zeek-cut -h': 'מציג עזרה (Help) בלבד.',
    },
    answer: 'zeek-cut -d',
    explanation:
      'הדגל -d ממיר חותמות זמן Unix Epoch לפורמט קריא בזמן מקומי (ולזמן UTC אחיד בצוות SOC משתמשים ב-zeek-cut -u).',
  },
  {
    id: 'zeek65-mcq-11',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'medium',
    type: 'mcq',
    question:
      'איזה קובץ לוג הוא הרלוונטי ביותר לזיהוי התחברות לשיתופי רשת פנימיים כמו ADMIN$ בתנועה רוחבית?',
    options: [
      'dns.log — תיעוד שאילתות ותשובות DNS',
      'ftp.log — תיעוד פקודות והעברות FTP',
      'smb_mapping.log — תיעוד מיפוי שיתופי SMB',
      'ssl.log — תיעוד לחיצות יד SSL ו-TLS',
    ],
    option_notes: {
      'dns.log — תיעוד שאילתות ותשובות DNS':
        'מתעד שאילתות DNS, לא חיבור לשיתופי קבצים.',
      'ftp.log — תיעוד פקודות והעברות FTP':
        'מתעד תעבורת FTP, לא שיתופי Windows/SMB.',
      'ssl.log — תיעוד לחיצות יד SSL ו-TLS':
        'מתעד לחיצות יד SSL/TLS, לא מיפוי שיתופי רשת.',
    },
    answer: 'smb_mapping.log — תיעוד מיפוי שיתופי SMB',
    explanation:
      'smb_mapping.log מתעד מיפוי והתחברות לשיתופי רשת ב-SMB כמו ADMIN$, C$ ו-IPC$ — עוגן חשוב בזיהוי תנועה רוחבית.',
  },
  {
    id: 'zeek65-mcq-12',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מה ההבדל בין orig_bytes לבין orig_ip_bytes בלוג conn.log?',
    options: [
      'אין הבדל מעשי, אלו שני שמות נרדפים לשדה',
      'orig_ip_bytes סופר רק תעבורת רשת מוצפנת',
      'orig_bytes מציג אך ורק גודל קבצים על הדיסק',
      'orig_bytes סופר תוכן, orig_ip_bytes כולל כותרות',
    ],
    option_notes: {
      'אין הבדל מעשי, אלו שני שמות נרדפים לשדה':
        'מדובר בשתי מדידות שונות לחלוטין (תוכן מול סך חבילות IP).',
      'orig_ip_bytes סופר רק תעבורת רשת מוצפנת':
        'orig_ip_bytes נספר לכל חיבור IP, מוצפן או לא.',
      'orig_bytes מציג אך ורק גודל קבצים על הדיסק':
        'orig_bytes סופר נתוני תעבורה מהיוזם ברשת, לא גודל קובץ בדיסק.',
    },
    answer: 'orig_bytes סופר תוכן, orig_ip_bytes כולל כותרות',
    explanation:
      'orig_bytes מתאר את נפח התוכן הממשי (Payload), בעוד orig_ip_bytes כולל גם את תקורת כותרות ה-TCP וה-IP.',
  },
  {
    id: 'zeek65-mcq-13',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'medium',
    type: 'mcq',
    question: 'במה מסייע השדה missed_bytes במהלך חקירת אירוע?',
    options: [
      'מתריע שאבדו חבילות בלכידה והניתוח חלקי',
      'מציג את כמות המידע שנגנבה על ידי התוקף',
      'מציין כמה פעמים החיבור חודש אחרי ניתוק',
      'מחליף את השדה duration בחיבורי UDP בלבד',
    ],
    option_notes: {
      'מציג את כמות המידע שנגנבה על ידי התוקף':
        'לא מדובר בזליגת מידע אלא באובדן חבילות בצד הלכידה.',
      'מציין כמה פעמים החיבור חודש אחרי ניתוק':
        'אין קשר לחידושי חיבור.',
      'מחליף את השדה duration בחיבורי UDP בלבד':
        'duration ו-missed_bytes הם שדות שונים ובלתי תלויים.',
    },
    answer: 'מתריע שאבדו חבילות בלכידה והניתוח חלקי',
    explanation:
      'כאשר missed_bytes גדול מ-0, פירוש הדבר ש-Zeek פספס בתים בגלל עומס או אובדן חבילות, ולכן פענוח הפרוטוקול או חילוץ הקבצים עלול להיות חסר.',
  },
  {
    id: 'zeek65-mcq-14',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'medium',
    type: 'mcq',
    question: 'כיצד ניתן להפריד בקלות בין תעבורה פנימית ליוצאת בלוגי Zeek?',
    options: [
      'על ידי הפעלת סקריפט notice.log בלבד על החיישן',
      'באמצעות networks.cfg והשדות local_orig ו-local_resp',
      'באמצעות שינוי סיומת קבצי הלוג ל-JSON מובנה בלבד',
      'רק על ידי בדיקה ידנית של השדה history בכל חיבור',
    ],
    option_notes: {
      'על ידי הפעלת סקריפט notice.log בלבד על החיישן':
        'notice.log מפיק התראות ואינו מגדיר רשתות פנימיות.',
      'באמצעות שינוי סיומת קבצי הלוג ל-JSON מובנה בלבד':
        'הפורמט (JSON מול TSV) אינו מגדיר אילו כתובות פנימיות.',
      'רק על ידי בדיקה ידנית של השדה history בכל חיבור':
        'השדה history מתאר דגלי TCP ולא שייכות לרשת הארגונית.',
    },
    answer: 'באמצעות networks.cfg והשדות local_orig ו-local_resp',
    explanation:
      'הקובץ networks.cfg מגדיר את תתי-הרשתות הפנימיות (Site::local_nets) כך ש-Zeek מסמן נכון את local_orig ו-local_resp.',
  },

  // Hard (15–20)
  {
    id: 'zeek65-mcq-15',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'hard',
    type: 'mcq',
    question:
      'תוקף מפעיל כלי C2 שמתקשר החוצה באמצעות TLS. כיצד אנליסט יכול לזהות את סוג הלקוח ללא פענוח התעבורה?',
    options: [
      'חילוץ כותרת User-Agent מתוך http.log המוצפן',
      'חיפוש פקודות גלויות בתוך קובץ smb_files.log',
      'השוואת טביעת האצבע JA3 מלחיצת היד Client Hello',
      'בדיקת הופעת קוד REJ בתוך קובץ conn.log',
    ],
    option_notes: {
      'חילוץ כותרת User-Agent מתוך http.log המוצפן':
        'תעבורת TLS מוצפנת לא חושפת כותרות HTTP גלויות ב-http.log.',
      'חיפוש פקודות גלויות בתוך קובץ smb_files.log':
        'smb_files.log מתעד פעולות קבצים ברשת פנימית, לא C2 מעל TLS.',
      'בדיקת הופעת קוד REJ בתוך קובץ conn.log':
        'REJ מעיד על דחיית חיבור TCP ולא מזהה את תוכנת הלקוח.',
    },
    answer: 'השוואת טביעת האצבע JA3 מלחיצת היד Client Hello',
    explanation:
      'JA3 מפיק טביעת אצבע ייחודית של לקוח TLS מתוך פרמטרים גלויים בלחיצת היד Client Hello (וניתן להיעזר גם ב-JA3S או JA4).',
  },
  {
    id: 'zeek65-mcq-16',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'hard',
    type: 'mcq',
    question:
      'איזה שילוב סימנים בקובץ dns.log עשוי להצביע בסבירות גבוהה על DNS Tunneling?',
    options: [
      'שאילתות קצרות ומעטות לאתרי אינטרנט מוכרים',
      'חיבורים שמסתיימים רק בסטטוס תקין מסוג SF',
      'הופעה של קובץ חדש ומזוהה בקובץ x509.log',
      'תת-דומיינים ארוכים, אנטרופיה גבוהה ונפח חריג',
    ],
    option_notes: {
      'שאילתות קצרות ומעטות לאתרי אינטרנט מוכרים':
        'זהו דפוס גלישה שגרתי ותקין, לא DNS Tunneling.',
      'חיבורים שמסתיימים רק בסטטוס תקין מסוג SF':
        'סטטוס SF שייך ל-conn.log בחיבורי TCP ואינו מצביע על זליגת DNS.',
      'הופעה של קובץ חדש ומזוהה בקובץ x509.log':
        'x509.log מתעד תעודות TLS ואינו קשור לזיהוי DNS Tunneling.',
    },
    answer: 'תת-דומיינים ארוכים, אנטרופיה גבוהה ונפח חריג',
    explanation:
      'זליגת מידע דרך DNS מצפינה נתונים בתת-דומיינים ארוכים ולא טבעיים (אנטרופיה גבוהה) ויוצרת נפח שאילתות חריג לאותו דומיין בסיס.',
  },
  {
    id: 'zeek65-mcq-17',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'hard',
    type: 'mcq',
    question: 'מתי כדאי לאנליסט לשים לב לקובץ weird.log במהלך חקירה?',
    options: [
      'כשהוא מחפש חבילות פגומות או חריגות פרוטוקול',
      'כשהוא רוצה לספור את כמות המיילים שנשלחו',
      'כשהוא בודק הרשאות של משתמשים ב-Active Directory',
      'כשהוא רוצה לחלץ קבצים שהועברו בפרוטוקול FTP',
    ],
    option_notes: {
      'כשהוא רוצה לספור את כמות המיילים שנשלחו':
        'לצורך כך בודקים את smtp.log.',
      'כשהוא בודק הרשאות של משתמשים ב-Active Directory':
        'הרשאות AD נבדקות בלוגי Windows/LDAP, לא ב-weird.log.',
      'כשהוא רוצה לחלץ קבצים שהועברו בפרוטוקול FTP':
        'למעקב וחילוץ קבצים משתמשים ב-files.log ו-ftp.log.',
    },
    answer: 'כשהוא מחפש חבילות פגומות או חריגות פרוטוקול',
    explanation:
      'weird.log לוכד התנהגויות לא תקניות שעשויות להעיד על באג, כלי פריצה, ניצול חולשות או תקשורת חריגה.',
  },
  {
    id: 'zeek65-mcq-18',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'hard',
    type: 'mcq',
    question: 'מה תפקידו המרכזי של Intel Framework בסביבת Zeek?',
    options: [
      'ניהול עדכוני מערכת הפעלה בשרתי הליבה בארגון',
      'הצלבת תעבורה בזמן אמת מול רשימות IOCs',
      'חלוקת עומסים בין צמתי העיבוד ב-ZeekCluster',
      'המרת קובצי לוג מפורמט JSON לפורמט PCAP',
    ],
    option_notes: {
      'ניהול עדכוני מערכת הפעלה בשרתי הליבה בארגון':
        'Intel Framework מיועד למודיעין איומים, לא ל-Patch Management.',
      'חלוקת עומסים בין צמתי העיבוד ב-ZeekCluster':
        'חלוקת עומסים מבוצעת בארכיטקטורת ה-Cluster דרך workers ו-zeekctl.',
      'המרת קובצי לוג מפורמט JSON לפורמט PCAP':
        'Zeek מפיק לוגים מתוך תעבורה/PCAP ואינו הופך JSON בחזרה ל-PCAP.',
    },
    answer: 'הצלבת תעבורה בזמן אמת מול רשימות IOCs',
    explanation:
      'Intel Framework מחבר בין זרם הרשת לבין אינדיקטורים חיצוניים (כתובות IP, דומיינים, URLs ו-Hashes) ומפיק רשומות התאמה ב-intel.log.',
  },
  {
    id: 'zeek65-mcq-19',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'hard',
    type: 'mcq',
    question:
      'כיצד אנליסט מתקדם מאתר Beaconing של שרת C2 על בסיס קובץ conn.log בלבד?',
    options: [
      'חיפוש של קבצים גדולים בלבד בשדה fuid',
      'בדיקת השדה host בתוך קובץ smtp.log בלבד',
      'חיבורים מחזוריים במרווחי זמן ונפחים דומים',
      'חיפוש חיבורים עם duration שווה אפס פעם אחת',
    ],
    option_notes: {
      'חיפוש של קבצים גדולים בלבד בשדה fuid':
        'השדה fuid נמצא ב-files.log ואינו מעיד על קצב תקשורת מחזורי.',
      'בדיקת השדה host בתוך קובץ smtp.log בלבד':
        'לא רלוונטי לניתוח conn.log בלבד או לתקשורת C2 מחזורית.',
      'חיפוש חיבורים עם duration שווה אפס פעם אחת':
        'אירוע בודד עם duration=0 אינו דפוס Beaconing (נדרשת מחזוריות).',
    },
    answer: 'חיבורים מחזוריים במרווחי זמן ונפחים דומים',
    explanation:
      'תבנית מחזורית של מרווחי זמן קבועים (או עם Jitter קטן) ונפחי בתים דומים לאותו יעד ב-conn.log היא חתימה אופיינית של Beaconing.',
  },
  {
    id: 'zeek65-mcq-20',
    topic: ZEEK_TOPIC,
    subtopic: 'Zeek: תרגול ושאלות',
    difficulty: 'hard',
    type: 'mcq',
    question:
      'במערכת Zeek פעילה בעומס גבוה, מדוע משתמשים בארכיטקטורת Cluster במקום תהליך בודד?',
    options: [
      'להמיר את כל הלוגים אוטומטית לפורמט PCAP',
      'להשבית את מנוע הסקריפטים ולחסוך בשטח אחסון',
      'למנוע מהמשתמשים גישה אל הרשת הפנימית בארגון',
      'לפזר עומס בין workers ולמנוע missed_bytes',
    ],
    option_notes: {
      'להמיר את כל הלוגים אוטומטית לפורמט PCAP':
        'Cluster נועד לביצועי עיבוד, לא להמרת לוגים ל-PCAP.',
      'להשבית את מנוע הסקריפטים ולחסוך בשטח אחסון':
        'מנוע הסקריפטים ממשיך לפעול גם בארכיטקטורת Cluster.',
      'למנוע מהמשתמשים גישה אל הרשת הפנימית בארגון':
        'Zeek הוא חיישן פסיבי ואינו חוסם גישה למשתמשים.',
    },
    answer: 'לפזר עומס בין workers ולמנוע missed_bytes',
    explanation:
      'פיזור ניתוח החבילות בין מספר workers (ולצידם proxies, manager ו-logger) שומר על ביצועים ומונע אובדן מידע ועלייה ב-missed_bytes בעומסים גבוהים.',
  },
];
