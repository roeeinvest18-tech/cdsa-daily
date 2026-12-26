import type { Card } from '../../types';

export const PRE_TRIP_NEW_CATEGORIES_CARDS: Card[] = [
  // =========================================================
  // A. WEB ATTACKS (14 cards)
  // =========================================================
  {
    id: 'web-fc-http-req-res',
    topic: 'Web Attacks',
    subtopic: 'יסודות HTTP ושרת ווב',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'HTTP Request & Response',
    answer: 'בקשת HTTP (שיטה, נתיב, כותרות, גוף) ותשובת שרת (קוד סטטוס, כותרות, גוף)',
    explanation:
      'מה זה: מבנה התקשורת הבסיסי בין דפדפן לשרת ווב.\nלמה חשוב ל-SOC: זיהוי בקשות חריגות בלוגי Proxy/IIS/Apache/Zeek (למשל POST חשוד, User-Agent מוזר או נתיבים שמנסים לפתוח קבצים רגישים).',
  },
  {
    id: 'web-fc-sqli',
    topic: 'Web Attacks',
    subtopic: 'הזרקות והרצת קוד',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'SQL Injection (SQLi)',
    answer: 'הזרקת פקודות SQL דרך קלט לא מסונן במטרה לשלוף, לשנות או למחוק מידע ממסד הנתונים',
    explanation:
      'איך מזהים: תווים וביטויים חשודים ב-URI או בגוף בקשת POST (כמו גרש, UNION SELECT, OR 1=1). קוד HTTP 200 לבדו לא מוכיח ניצול — בודקים שגיאות DB, גודל תגובה חריג ולוגי שרת.',
  },
  {
    id: 'web-fc-xss-stored',
    topic: 'Web Attacks',
    subtopic: 'הזרקות והרצת קוד',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Stored XSS',
    answer: 'הזרקת קוד JavaScript שנשמרת בשרת (למשל בתגובה או פרופיל) ומוצגת לכל משתמש שפותח את הדף',
    explanation:
      'למה חשוב ל-SOC: נחשב למסוכן במיוחד מבין סוגי ה-XSS כי הוא פוגע אוטומטית בהרבה משתמשים ומאפשר גניבת Cookies או ביצוע פעולות בשם הקורבן.',
  },
  {
    id: 'web-fc-xss-reflected',
    topic: 'Web Attacks',
    subtopic: 'הזרקות והרצת קוד',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Reflected XSS',
    answer: 'הזרקת קוד JavaScript דרך קישור או פרמטר שמוחזר מיד בתשובת השרת ללא שמירה ב-DB',
    explanation:
      'איך מזהים: דורש לרוב שהקורבן ילחץ על קישור מעוות המכיל `<script>` או אירוע JS מקודד ב-URL. בודקים בלוגי הווב את הפרמטרים שבבקשה.',
  },
  {
    id: 'web-fc-xss-dom',
    topic: 'Web Attacks',
    subtopic: 'הזרקות והרצת קוד',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'DOM-based XSS (מול Reflected/Stored)',
    answer: 'פגיעות שמתבצעת כולו בצד הלקוח כשקוד JS בדף כותב קלט לא בטוח ישירות ל-DOM',
    explanation:
      'מה מיוחד: השרת לא בהכרח מחזיר את ה-payload (למשל אחרי `#` ב-URL), ולכן הוא עלול לא להופיע בלוגי שרת הווב. נדרש לבדוק את קוד ה-JS בדפדפן ולוגי Proxy/EDR.',
  },
  {
    id: 'web-fc-csrf',
    topic: 'Web Attacks',
    subtopic: 'זהות, גישה ותקיפות שרת',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'CSRF (Cross-Site Request Forgery)',
    answer: 'מתקפה שגורמת לדפדפן של משתמש מחובר לשלוח פעולה לא רצויה לאתר אחר עם ה-Cookie שלו',
    explanation:
      'דוגמה: אתר חיצוני מפעיל בקשה לשינוי אימייל או העברת כספים בחשבון שבו הקורבן כבר מחובר. מוגן לרוב על ידי Anti-CSRF Token ו-SameSite Cookie.',
  },
  {
    id: 'web-fc-ssrf',
    topic: 'Web Attacks',
    subtopic: 'זהות, גישה ותקיפות שרת',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'SSRF (Server-Side Request Forgery)',
    answer: 'ניצול השרת כדי לשלוח בקשות רשת פנימיות אל משאבים שאינם נגישים ישירות מבחוץ',
    explanation:
      'למה קריטי ל-SOC: עלול לשמש לגישה לממשקי ניהול פנימיים או לשירותי Metadata בענן (`169.254.169.254`). בודקים חיבורי רשת יוצאים משרת הווב לכתובות פנימיות.',
  },
  {
    id: 'web-fc-xxe',
    topic: 'Web Attacks',
    subtopic: 'הזרקות והרצת קוד',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'XXE (XML External Entity)',
    answer: 'ניצול מפענח XML שמאפשר הפניות חיצוניות לקריאת קבצים מקומיים בשרת או ביצוע SSRF',
    explanation:
      'איך מזהים: חפש `<!DOCTYPE` או `SYSTEM "file://` בגופי בקשות XML/SOAP או קבצים שהועלו לשרת. פתרון: השבתת External Entities במפענח.',
  },
  {
    id: 'web-fc-dir-traversal',
    topic: 'Web Attacks',
    subtopic: 'זהות, גישה ותקיפות שרת',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Directory Traversal',
    answer: 'שימוש ברצפים כמו `../` בנתיב כדי לצאת מתיקיית האפליקציה ולקרוא קבצי מערכת',
    explanation:
      'איך מזהים: חפש בלוגי הווב `../`, `%2e%2e%2f`, `/etc/passwd` או `win.ini`. בדוק גודל תגובה ולוגי גישה לקבצים כדי לאמת אם תוכן רגיש נמסר בפועל.',
  },
  {
    id: 'web-fc-file-upload',
    topic: 'Web Attacks',
    subtopic: 'זהות, גישה ותקיפות שרת',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'File Upload Vulnerability (ו-Web Shell)',
    answer: 'העלאת קובץ הרצה או סקריפט (כגון `.aspx` / `.php`) לתיקייה ציבורית כדי להריץ קוד בשרת',
    explanation:
      'איך מזהים: בקשת POST עם `multipart/form-data` לקובץ לא צפוי, ולאחר מכן בקשת GET אליו ותהליך בן חריג של שרת הווב (`w3wp.exe` / `httpd` מפעיל `cmd`/`sh`).',
  },
  {
    id: 'web-fc-waf',
    topic: 'Web Attacks',
    subtopic: 'יסודות HTTP ושרת ווב',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'WAF (Web Application Firewall)',
    answer: 'מגן ייעודי לאפליקציות ווב (שכבה 7) שמסנן וחוסם בקשות כמו SQLi ו-XSS',
    explanation:
      'למה חשוב ל-SOC: לוגי WAF מציגים אם הבקשה נחסמה (Block) או רק תועדה (Detect/Alert). בקשה שה-WAF לא חסם עדיין אינה הוכחה שהניצול הצליח בשרת.',
  },
  {
    id: 'web-mcq-http200',
    topic: 'Web Attacks',
    subtopic: 'יסודות HTTP ושרת ווב',
    difficulty: 'hard',
    type: 'mcq',
    question: 'בלוג Apache נמצאה בקשת SQLi חשודה עם קוד תשובה HTTP 200. מה המסקנה המדויקת ביותר?',
    code_snippet: 'GET /search?q=1%27+OR+1%3D1-- HTTP/1.1" 200 1842',
    options: [
      'אין סיבה להמשיך לבדוק כי הקוד הוא 200',
      'מסד הנתונים נפרץ בוודאות והמידע נשלף',
      'הבקשה נחסמה בהצלחה על ידי חומת האש',
      'נדרשת בדיקת תוכן, גודל תגובה ולוגי שרת',
    ],
    answer: 'נדרשת בדיקת תוכן, גודל תגובה ולוגי שרת',
    option_notes: {
      'מסד הנתונים נפרץ בוודאות והמידע נשלף': 'HTTP 200 יכול להחזיר גם דף שגיאה מותאם או תוצאה ריקה — אינו מוכיח ניצול.',
      'הבקשה נחסמה בהצלחה על ידי חומת האש': 'חסימת WAF מחזירה לרוב 403 ולא 200 (למעט דף חסימה ייעודי שחייבים לאמת).',
      'אין סיבה להמשיך לבדוק כי הקוד הוא 200': 'קוד 200 מצביע שהשרת השיב תקין ברמת HTTP — דווקא מצדיק אימות מעמיק.',
    },
    explanation:
      'כלל ברזל ב-SOC: קוד HTTP 200 לבדו אינו מוכיח ניצול מוצלח. חייבים להשוות את גודל התגובה (Bytes) לבקשה רגילה, לבדוק לוגי WAF/אפליקציה/DB ולוודא אם יצא מידע חריג.',
  },
  {
    id: 'web-mcq-authn-authz',
    topic: 'Web Attacks',
    subtopic: 'זהות, גישה ותקיפות שרת',
    difficulty: 'medium',
    type: 'mcq',
    question: 'משתמש רגיל מחובר שינה את `user_id=102` ל-`user_id=105` ב-URL וראה חשבונית של עובד אחר. איזו בעיה זו?',
    options: [
      'Reflected Cross-Site Scripting (XSS)',
      'עקיפת אימות (Authentication Bypass)',
      'זיהום מטמון DNS (DNS Cache Poisoning)',
      'Authorization Bypass (IDOR / BOLA)',
    ],
    answer: 'Authorization Bypass (IDOR / BOLA)',
    option_notes: {
      'Reflected Cross-Site Scripting (XSS)': 'כאן לא הוזרק קוד JS — המשתמש ניגש לאובייקט שאינו מורשה עבורו.',
      'עקיפת אימות (Authentication Bypass)': 'המשתמש כבר היה מזוהה ומחובר כחוק; השרת לא בדק הרשאת גישה למשאב.',
      'זיהום מטמון DNS (DNS Cache Poisoning)': 'תקלת הרשאות באפליקציית ווב אינה קשורה לתרגום שמות ב-DNS.',
    },
    explanation:
      'Authentication בודק מי אתה; Authorization בודק מה מותר לך. כאשר משתמש מחובר צופה בנתוני משתמש אחר דרך שינוי מזהה — מדובר בכשל Authorization (IDOR).',
  },
  {
    id: 'web-fill-ssrf-imds',
    topic: 'Web Attacks',
    subtopic: 'זהות, גישה ותקיפות שרת',
    difficulty: 'medium',
    type: 'fill_blank',
    question: 'השלם את כתובת ה-Metadata הפנימית המוכרת בענן (AWS/Azure) שתוקפי SSRF מנסים לגשת אליה:',
    code_snippet: 'GET /fetch?url=http://__________/latest/meta-data/',
    chips: ['169.254.169.254', '127.0.0.1', '192.168.1.1', '8.8.8.8'],
    answer: '169.254.169.254',
    explanation:
      'כתובת 169.254.169.254 (Link-Local) משמשת שרתים בענן לשליפת Metadata ואישורי גישה זמניים. בקשת SSRF אליה משרת ווב היא אינדיקציה חמורה לבדיקה.',
  },

  // =========================================================
  // B. MALWARE ANALYSIS (12 cards)
  // =========================================================
  {
    id: 'mal-fc-worm-vs-virus',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Virus מול Worm',
    answer: 'Virus נצמד לקובץ ומצריך פעולת משתמש; Worm מפיץ את עצמו ברשת אוטומטית',
    explanation:
      'מה ההבדל המעשי ל-SOC: התפשטות Virus עוברת לרוב בפתיחת קובץ/מאקרו, בעוד Worm (או Ransomware עם מנגנון Worm) מייצר סריקות פורטים וחיבורים רוחביים מרובים בזמן קצר.',
  },
  {
    id: 'mal-fc-trojan',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Trojan',
    answer: 'תוכנה זדונית שמתחזה לקובץ או תוכנה לגיטימית כדי לגרום למשתמש להריץ אותה',
    explanation:
      'איך מזהים: חוסר התאמה בין שם הקובץ/אייקון לחתימה הדיגיטלית, תהליכים לא צפויים או חיבורי רשת יוצאים מיד לאחר פתיחתו.',
  },
  {
    id: 'mal-fc-rat',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'RAT (Remote Access Trojan)',
    answer: 'נוזקה שמעניקה לתוקף שליטה מרוחקת מלאה בתחנה (פקודות, קבצים, צילום מסך)',
    explanation:
      'איך מזהים: תעבורת C2 מחזורית (Beaconing) בלוגי Proxy/Zeek, תהליכי ילד חריגים והתמדה (Run Key / Scheduled Task / Service).',
  },
  {
    id: 'mal-fc-ransomware',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Ransomware',
    answer: 'נוזקה שמצפינה קבצים בתחנה וברשת ודורשת כופר עבור מפתח הפענוח',
    explanation:
      'איך מזהים: שינוי מהיר של קבצים רבים וסיומות, מחיקת Shadow Copies (`vssadmin delete shadows`) והופעת קובצי דרישת כופר.',
  },
  {
    id: 'mal-fc-supply-chain',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Supply Chain Attack',
    answer: 'פגיעה בספק תוכנה או עדכון לגיטימי כדי להפיץ קוד זדוני לכל הלקוחות שלו',
    explanation:
      'למה קשה לזיהוי: הקובץ עשוי להיות חתום דיגיטלית בתעודה אמיתית של הספק, ולכן מזהים לפי התנהגות רשת ותהליכים חריגה ולא רק לפי חתימה.',
  },
  {
    id: 'mal-fc-downloader-dropper',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Downloader מול Dropper',
    answer: 'Downloader מוריד את המטען מהרשת; Dropper מכיל את המטען בתוכו וכותב אותו לדיסק',
    explanation:
      'איך מזהים: Downloader מייצר חיבור יוצא (Sysmon 3 / HTTP / DNS) מיד אחרי ההרצה; Dropper יוצר קובץ חדש (Sysmon 11) גם ללא גישה לרשת.',
  },
  {
    id: 'mal-fc-static-dynamic',
    topic: 'Malware Analysis',
    subtopic: 'ניתוח נוזקות וטשטוש',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Static Analysis מול Dynamic Analysis',
    answer: 'Static בוחן את הקובץ בלי להריץ אותו; Dynamic מריץ אותו בסביבה מבודדת ובודק התנהגות',
    explanation:
      'ב-SOC מתחילים תמיד ב-Static (Hash, מחרוזות, כותרות, חתימה דיגיטלית) לפני שמחליטים על הרצה דינמית ב-Sandbox מבודד.',
  },
  {
    id: 'mal-fc-sandbox',
    topic: 'Malware Analysis',
    subtopic: 'ניתוח נוזקות וטשטוש',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Sandbox',
    answer: 'סביבה מבודדת ומפוקחת להרצת קובץ או קישור חשוד בלי לסכן את הרשת הארגונית',
    explanation:
      'מגבלה חשובה: נוזקות מסוימות מזהות שהן ב-Sandbox (Evasion) ונשארות שקטות — לכן הרצה נקייה אינה מוכיחה ב-100% שהקובץ בטוח.',
  },
  {
    id: 'mal-fc-packing',
    topic: 'Malware Analysis',
    subtopic: 'ניתוח נוזקות וטשטוש',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Packing (בנוזקות)',
    answer: 'דחיסה או הצפנה של קובץ ההרצה כך שמתחיל ב-stub שפורס את הקוד האמיתי בזיכרון',
    explanation:
      'איך מזהים: אנטרופיה גבוהה (Entropy), מעט מאוד Strings קריאים וכניסות Import מינימליות — מצריך לעיתים Dynamic Analysis או פריקה (Unpacking).',
  },
  {
    id: 'mal-fc-js-deobf',
    topic: 'Malware Analysis',
    subtopic: 'ניתוח נוזקות וטשטוש',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'JavaScript Deobfuscation',
    answer: 'פישוט וקריאת קוד JS מעורפל (שמות משתנים אקראיים, Base64/Hex, `eval`) כדי לחשוף URLs והתנהגות',
    explanation:
      'איך עובדים בטוח: משתמשים בכלים כמו CyberChef או Beautifier על עותק טקסטואלי ומחליפים `eval()` בהדפסה — לעולם לא מריצים קובץ חשוד על תחנה ארגונית.',
  },
  {
    id: 'mal-mcq-sandbox-clean',
    topic: 'Malware Analysis',
    subtopic: 'ניתוח נוזקות וטשטוש',
    difficulty: 'hard',
    type: 'mcq',
    question: 'הרצת קובץ מצורף חשוד ב-Sandbox ולא נצפתה פעילות זדונית. מה הצעד המקצועי הנכון?',
    options: [
      'לפתוח את הקובץ ישירות בתחנה של עובד',
      'למחוק את הלוגים כדי לא לבלבל אנליסטים',
      'לבדוק אינדיקטורים סטטיים ותלויות סביבה',
      'לסמן את הקובץ בטוח ולסגור את ההתראה',
    ],
    answer: 'לבדוק אינדיקטורים סטטיים ותלויות סביבה',
    option_notes: {
      'לסמן את הקובץ בטוח ולסגור את ההתראה': 'נוזקות עושות Sandbox Evasion (שינה, בדיקת עכבר/VM) ולכן תוצאה נקייה אינה ודאות.',
      'לפתוח את הקובץ ישירות בתחנה של עובד': 'אסור לפתוח קובץ חשוד בסביבת ייצור — עלול לגרום להדבקה מיידית.',
      'למחוק את הלוגים כדי לא לבלבל אנליסטים': 'מחיקת ראיות פוגעת בחקירה ובשרשרת המשמורת (Chain of Custody).',
    },
    explanation:
      'תוצאה נקייה ב-Sandbox אינה שוללת נוזקה: ייתכן שהיא ממתינה לפעולת משתמש, כתובת רשת פנימית או תאריך מסוים. מצליבים תמיד Strings, Macros, Imports וטלמטריית קצה.',
  },
  {
    id: 'mal-mcq-dropper-vs-dl',
    topic: 'Malware Analysis',
    subtopic: 'סוגי נוזקות והתנהגות',
    difficulty: 'medium',
    type: 'mcq',
    question: 'בתחנה מנותקת מהאינטרנט קובץ חשוד נפתח ויצר מיד `updater.exe` חדש בתיקיית Temp. מהו כנראה הקובץ?',
    options: [
      'Downloader שתלוי בשרת C2 חיצוני',
      'סורק DNS מסוג Zone Transfer',
      'Dropper שמחזיק את המטען בתוכו',
      'תעודת SSL/TLS של שרת דואר',
    ],
    answer: 'Dropper שמחזיק את המטען בתוכו',
    option_notes: {
      'Downloader שתלוי בשרת C2 חיצוני': 'במכונה מנותקת מהאינטרנט Downloader לא יכול למשוך את המטען מרשת חיצונית.',
      'סורק DNS מסוג Zone Transfer': 'Zone Transfer הוא פרוטוקול DNS ולא יצירת בינארי מתוך קובץ במכונה מנותקת.',
      'תעודת SSL/TLS של שרת דואר': 'תעודה היא קובץ אימות/הצפנה ולא יוצרת קובצי EXE להרצה.',
    },
    explanation:
      'מכיוון שהתחנה מנותקת והקובץ החדש נכתב מיד לדיסק (Sysmon 11), המטען היה ארוז בתוך הקובץ הראשוני — דפוס אופייני ל-Dropper.',
  },

  // =========================================================
  // C. THREAT INTELLIGENCE (8 cards)
  // =========================================================
  {
    id: 'ti-fc-ioc-vs-ioa',
    topic: 'Threat Intelligence',
    subtopic: 'מושגי יסוד ומודיעין',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'IOC מול IOA',
    answer: 'IOC הוא שריד סטטי מהעבר (IP, Hash, דומיין); IOA מתאר התנהגות ודפוס תקיפה בזמן אמת',
    explanation:
      'למה חשוב ל-SOC: IOC קל לתוקף להחליף (Hash חדש, דומיין חדש), בעוד IOA (כמו Office מפעיל PowerShell) עמיד יותר ומזהה את טכניקת התקיפה עצמה.',
  },
  {
    id: 'ti-fc-ttp',
    topic: 'Threat Intelligence',
    subtopic: 'מושגי יסוד ומודיעין',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'TTP (Tactics, Techniques, Procedures)',
    answer: 'האופן שבו תוקף פועל: היעד (Tactic), השיטה (Technique) והביצוע המדויק (Procedure)',
    explanation:
      'למה זה בראש הפירמידה: הכי קשה לתוקף לשנות הרגלי עבודה וטכניקות, ולכן זיהוי מבוסס TTPs מעניק הגנה ארוכת טווח יותר מרשימת IPs.',
  },
  {
    id: 'ti-fc-pyramid-of-pain',
    topic: 'Threat Intelligence',
    subtopic: 'מודלים ותקני שיתוף',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Pyramid of Pain (דייוויד ביאנקו)',
    answer: 'מודל שמדרג עד כמה קשה לתוקף להתאושש כשחוסמים כל סוג אינדיקטור (מ-Hash עד TTP)',
    explanation:
      'הסדר מלמטה למעלה: Hashes → IPs → Domains → Network/Host Artifacts → Tools → TTPs. זיהוי מבוסס TTP גורם לתוקף את המאמץ הגבוה ביותר.',
  },
  {
    id: 'ti-fc-ti-levels',
    topic: 'Threat Intelligence',
    subtopic: 'מושגי יסוד ומודיעין',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Tactical / Operational / Strategic Intelligence',
    answer: 'Tactical = IOCs ל-SOC; Operational = קמפיין ו-TTPs; Strategic = סיכון עסקי להנהלה',
    explanation:
      'כל שכבה פונה לקהל אחר: Tactical מוזנת לכללי SIEM/EDR, Operational עוזרת ל-Threat Hunting, ו-Strategic מכוונת החלטות תקציב והגנה.',
  },
  {
    id: 'ti-fc-stix',
    topic: 'Threat Intelligence',
    subtopic: 'מודלים ותקני שיתוף',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'STIX',
    answer: 'פורמט סטנדרטי (JSON) לתיאור מובנה של איומים, IOCs וקשרים בין גורמי תקיפה',
    explanation:
      'מאפשר לכלי אבטחה שונים (SIEM, TIP, EDR) להבין את אותו דוח איום בצורה אוטומטית בלי פענוח ידני של PDF.',
  },
  {
    id: 'ti-fc-taxii',
    topic: 'Threat Intelligence',
    subtopic: 'מודלים ותקני שיתוף',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'TAXII',
    answer: 'פרוטוקול תקשורת (מעל HTTPS) להעברה ושיתוף אוטומטי של מודיעין בפורמט STIX',
    explanation:
      'אנלוגיה קצרה: STIX הוא השפה שבה כתוב הדוח; TAXII הוא צינור המשלוח שמעביר אותו בין ארגונים ומערכות.',
  },
  {
    id: 'ti-fc-reputation',
    topic: 'Threat Intelligence',
    subtopic: 'מושגי יסוד ומודיעין',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Reputation Check (IP / Domain / URL / Hash)',
    answer: 'בדיקת מוניטין של אינדיקטור מול מאגרי מודיעין (כמו VirusTotal / AbuseIPDB) לפני הסלמה',
    explanation:
      'זהירות ל-SOC: לוקחים בחשבון תאריך דיווח ותשתית משותפת (CDN/Cloud) — IP עם דיווח ישן או ציון נמוך לא תמיד מעיד על אירוע פעיל.',
  },
  {
    id: 'ti-mcq-validation',
    topic: 'Threat Intelligence',
    subtopic: 'מושגי יסוד ומודיעין',
    difficulty: 'hard',
    type: 'mcq',
    question: 'התקבלה התראה על חיבור יוצא ל-IP שסומן כזדוני לפני שנתיים במאגר TI (וכעת שייך ל-CDN גדול). מה נכון לעשות?',
    options: [
      'לחסום מיד את כל טווח ה-IP של ה-CDN בארגון',
      'להכריז על אירוע חדירה חמור ולבודד את כל הרשת',
      'להתעלם לחלוטין מכל התראת TI בעתיד בגלל טעות',
      'לאמת הקשר, תהליך יוזם ודומיין SNI לפני חסימה',
    ],
    answer: 'לאמת הקשר, תהליך יוזם ודומיין SNI לפני חסימה',
    option_notes: {
      'לחסום מיד את כל טווח ה-IP של ה-CDN בארגון': 'חסימת CDN עלולה להשבית שירותים עסקיים לגיטימיים רבים.',
      'להכריז על אירוע חדירה חמור ולבודד את כל הרשת': 'התאמה למודיעין ישן על תשתית משותפת אינה ראיה לחדירה פעילה.',
      'להתעלם לחלוטין מכל התראת TI בעתיד בגלל טעות': 'מודיעין דורש תיקוף (Validation) ו-aging — לא התעלמות גורפת.',
    },
    explanation:
      'מודיעין איומים (TI) מתיישן וכתובות IP מתחלפות. תמיד בודקים מה התהליך שפתח את החיבור (Sysmon 3), מה ה-SNI/URL (Zeek/Proxy) ומתי הדיווח ב-TI עודכן לאחרונה.',
  },
];
