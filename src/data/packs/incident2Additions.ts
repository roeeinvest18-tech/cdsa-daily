import type { Card } from '../../types';

export const INCIDENT2_ADDITIONS_CARDS: Card[] = [
  // --- 10 Single-Concept Flashcards ---
  {
    id: 'inc2-fc-4756',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 4756 (Windows Security)',
    answer: 'הוספת חבר לקבוצת אבטחה אוניברסלית (Security-Enabled Universal Group)',
    explanation:
      'נרשם ב-Domain Controllers תחת הקטגוריה Account Management / Security Group Management (דורש מדיניות Audit Security Group Management). קבוצות אוניברסליות חוצות דומיינים ב-Forest, ולכן כדאי לנטר את 4756 לצד 4728 (גלובלית) ו-4732 (מקומית).',
    details: {
      definition: 'אירוע אבטחה ב-DC המתעד צירוף משתמש, מחשב או קבוצה אחרת לקבוצת אבטחה אוניברסלית.',
      investigate: 'בדוק Subject (מי ביצע), Member (מי נוסף, SID/שם) ו-Group (שם קבוצת היעד ו-SID).',
      tools: 'Windows Security Log (DC), SIEM Correlation',
      mitre: 'Persistence / Privilege Escalation',
      mistakes: 'לבלבל בין 4756 (Universal) ל-4728 (Global) או 4732 (Domain Local).',
    },
  },
  {
    id: 'inc2-fc-rep-guids',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'AD Replication Extended Rights GUIDs (כולל 89e95b76)',
    answer:
      '1131f6aa (Get-Changes), 1131f6ad (Get-Changes-All), 89e95b76 (In-Filtered-Set)',
    explanation:
      'המזהים הרשמיים ב-Microsoft Docs: `1131f6aa-9c07-11d1-f79f-00c04fc2dcd2` (Get-Changes), `1131f6ad-9c07-11d1-f79f-00c04fc2dcd2` (Get-Changes-All, גישה לסודות/Hashes) ו-`89e95b76-444d-4c62-991a-0facbeda640c` (In-Filtered-Set). מספר אירועי 4662 אינו מספר הסיסמאות שהוחזרו.',
    details: {
      definition: 'שלוש זכויות מורחבות (Extended Rights) של שכפול AD המופיעות בשדה Properties של Event 4662.',
      investigate: 'השווה את ה-GUID ב-Properties מול הרשימה הרשמית, ואמת אם ה-Subject אינו DC או חשבון סנכרון מאושר.',
      tools: 'Windows Event 4662 (DC), AD Auditing, SIEM',
      mitre: 'Credential Access',
      mistakes: 'להניח שספירת אירועי 4662 שווה למספר החשבונות או ה-Hashes שנחשפו בפועל.',
    },
  },
  {
    id: 'inc2-fc-ptt',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Pass-the-Ticket (PTT — MITRE T1550.003)',
    answer: 'שימוש בכרטיס Kerberos גנוב או מזויף (TGT/TGS) להזדהות ללא ידיעת הסיסמה',
    explanation:
      'במקום לבצע אימות מחדש עם סיסמה, תוקף ממחזר כרטיס Kerberos קיים או מזויף (כמו Golden/Silver Ticket) כדי לגשת לשירותים ברשת. היעדר Event 4768 בחלון זמן קצר אינו מוכיח לבדו PTT, כי ייתכן שהכרטיס הונפק לפני כן או שהאירוע לא תועד.',
    details: {
      definition: 'טכניקת שימוש בחומר אימות חלופי (כרטיסי Kerberos) לתנועה רוחבית או גישה לשירותים.',
      investigate: 'הצלב אירועי 4624 (Kerberos), 4768, 4769 ו-4648 יחד עם כתובת המקור, החשבון והמגבלות בחלון הזמן.',
      tools: 'Windows Security Log (4768/4769/4624), EDR, SIEM',
      mitre: 'Lateral Movement',
      mistakes: 'לקבוע שהתבצע PTT רק בגלל שחסר Event 4768 בטווח הזמן שנבדק.',
    },
  },
  {
    id: 'inc2-fc-temp-service',
    topic: 'Windows Internals',
    subtopic: 'הרשאות, Tokens ו-Services',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Temporary Service Execution (הרצה דרך שירות זמני)',
    answer: 'יצירת שירות Windows לזמן קצר לצורך הרצת קוד/פקודה ומחיקתו מיד לאחר מכן',
    explanation:
      'משמש גם כלי ניהול לגיטימיים וגם כלים לתנועה רוחבית (כמו PsExec או שירותים זמניים של Impacket). Event 7045 נרשם בלוג System כברירת מחדל ללא פרטי המשתמש המתקין; Event 4697 בלוג Security מוסיף בלוק Subject עם Logon ID אם Audit Security System Extension הופעל.',
    details: {
      definition: 'טכניקת הרצה מרוחקת או העלאת הרשאות דרך יצירת שירות קצר-מועד (MITRE T1543.003).',
      investigate: 'קשר בין 7045 (System) / 4697 (Security), שינויי Registry תחת Services (Sysmon 12–14) ותהליכי ילד.',
      tools: 'Windows System/Security Logs, Sysmon, Registry',
      mitre: 'Persistence / Privilege Escalation',
      mistakes: 'לקבוע ששירות עם שם אקראי הוא בהכרח זדוני בלי לבדוק את נתיב ההרצה, החשבון וההקשר.',
    },
  },
  {
    id: 'inc2-fc-indextime',
    topic: 'Timeline & Time Sync',
    subtopic: 'שעונים, UTC ו-Clock Skew',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Splunk _indextime (מול _time ו-UtcTime)',
    answer: 'שדה פנימי נסתר המציין מתי האירוע נכתב בפועל לאינדקס ב-Splunk (ב-epoch)',
    explanation:
      'לפי תיעוד Splunk, `_time` הוא חותמת הזמן שפוענחה מהאירוע עצמו (מוצג כברירת מחדל ומוזן ב-Time Picker), בעוד ש-`_indextime` נקבע אוטומטית על ידי ה-Indexer בעת הכתיבה לדיסק. פער גדול (`_indextime - _time`) מצביע על עיכוב הזרמה (ingestion lag) או טעינה היסטורית.',
    details: {
      definition: 'חותמת זמן של שלב ה-Indexing ב-Splunk, נסתרת בסרגל השדות אלא אם קוראים לה במפורש.',
      investigate: 'הרץ `| eval lag_sec = _indextime - _time` כדי למדוד עיכובי קליטה בין המקור ל-SIEM.',
      tools: 'Splunk SPL',
      mistakes: 'לבלבל בין `_time` (זמן התרחשות מפוענח) ל-`_indextime` (זמן אחסון באינדקס).',
    },
  },
  {
    id: 'inc2-fc-index-overlap',
    topic: 'Splunk SPL & KQL',
    subtopic: 'שאילתות ציד ב-Splunk',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Index Overlap (כפילות נתונים בין אינדקסים)',
    answer: 'מצב שבו אותו אירוע נאסף ליותר מאינדקס אחד, ומנפח ספירות אם לא מסננים כפילויות',
    explanation:
      'בחיפושים רחבים (למשל `index=*`) אותו לוג עלול להופיע הן באינדקס ייעודי והן באינדקס כללי. לפני שמדווחים על כמות אירועים בדוח SOC, חובה לבדוק `index` ו-`source`, להשוות מזהים ייחודיים (כמו EventRecordID + Computer) ולמנוע ספירה כפולה.',
    details: {
      definition: 'כפילות רשומות כתוצאה מניתוב מקביל של אותו מקור מידע ליותר מאינדקס אחד ב-SIEM.',
      investigate: 'הוסף `by index, sourcetype` או `dc(EventRecordID)` ב-stats כדי לזהות חפיפה בין אינדקסים.',
      tools: 'Splunk SPL',
      mistakes: 'לדווח על כמות גולמית של `count` מחיפוש רחב ככמות פעולות ממשית של תוקף.',
    },
  },
  {
    id: 'inc2-fc-visibility-gaps',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיה ודוח CDSA',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Visibility Gaps (פערי נראות בחקירה)',
    answer: 'חוסר בלוגים, במדיניות Audit או בתוכן סקריפטים שמגביל את מה שניתן לאמת',
    explanation:
      'כאשר חיפוש מחזיר 0 תוצאות עקב פער נראות (למשל Sysmon לא מותקן או Script Block Logging כבוי), אין לכתוב "הפעולה לא קרתה". יש לתעד במפורש אילו מקורות חסרו, מה נבדק בפועל ומה נותר ללא אימות.',
    details: {
      definition: 'שטחים מתים בטלמטריה שמונעים מהאנליסט לראות או להפריך פעילות חשודה.',
      investigate: 'רשום בסעיף המגבלות של הדוח את מקורות הלוג החסרים, חלונות הזמן וההמלצה לסגירת הפער.',
      tools: 'SIEM Coverage Matrix, Audit Policy, Report Template',
      mistakes: 'להציג היעדר ממצאים כראיה לביטחון סביבתי כשהלוגים כלל לא נאספו.',
    },
  },
  {
    id: 'inc2-fc-attribution',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיה ודוח CDSA',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Attribution (שיוך פעולה לאדם מול חשבון)',
    answer: 'זהות חשבון שביצע פעולה אינה מוכיחה לבדה את זהות האדם הפיזי מאחוריו',
    explanation:
      'חשבון משתמש עלול להיות משותף, פרוץ, בשימוש באמצעות Delegate/Explicit Credentials (4648) או מופעל על ידי אוטומציה. לכן בדוח SOC משייכים פעולה לחשבון ולמכונה שנצפו, ומפרידים זאת מהשאלה מי האדם שפעל בפועל.',
    details: {
      definition: 'הבחנה מתודולוגית בין מזהה החשבון הדיגיטלי בלוג לבין האדם הפיזי שמאחורי המקלדת.',
      investigate: 'הצלב כתובת מקור, תחנה, תהליך, שעת עבודה ואישורי צוות לפני קביעת אחריות אנושית.',
      tools: 'SIEM Logs, HR/Access Tickets, VPN/Badge Logs',
      mistakes: 'לכתוב בדוח "העובד ביצע מתקפה" רק משום ששם המשתמש שלו הופיע באירוע.',
    },
  },
  {
    id: 'inc2-fc-reproducibility',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיה ודוח CDSA',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Reproducibility (שחזור ממצא וספירה)',
    answer: 'צירוף השאילתה, טווח הזמן, המסננים והשדות כך שכל בודק יוכל לקבל את אותה תוצאה',
    explanation:
      'שאילתה שמציגה אירוע בודד אינה משחזרת טענה על עשרות אירועים. בכל דוח חקירה מצרפים את פקודת החיפוש המלאה (SPL/KQL), טווח הזמן המדויק ב-UTC ואזור הזמן ששימש להצגה, כדי לאפשר ביקורת עצמאית.',
    details: {
      definition: 'יכולת של אנליסט או מבקר אחר להריץ שוב את אותה בדיקה ולקבל בדיוק את אותה תוצאה.',
      investigate: 'בדוק שכל מספר או טבלה בדוח מלווים ב-query, earliest/latest, אינדקס ומסנני מפתח.',
      tools: 'Splunk SPL, KQL, IR Documentation',
      mistakes: 'לצרף צילום מסך חלקי או משפט מסכם בלי פירוט טווח הזמן והמסננים.',
    },
  },
  {
    id: 'inc2-fc-traceability',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיה ודוח CDSA',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Evidence Traceability (עקיבות וקישור מסקנה לראיה)',
    answer: 'קישור ישיר של כל טענה משמעותית בדוח למקור ניתן לאימות (לוג, ארטיפקט או פלט כלי)',
    explanation:
      'עקיבות מונעת מסקנות באוויר ומאפשרת ביקורת אמינות מהירה. כל ממצא צריך להפנות ל-Event ID, מכונה, חותמת זמן UTC, נתיב קובץ או SHA-256 ומזהה ראיה שמתוכו נגזרה הקביעה.',
    details: {
      definition: 'שרשרת הפניות ברורה שמחברת בין כל מסקנה בדוח ה-SOC לבין הראיה הגולמית שתומכת בה.',
      investigate: 'עבור על כל פסקת מסקנות וודא שיש לה הפניה ממוספרת ללוג, צילום או פלט כלי.',
      tools: 'Case Management, Evidence Log, IR Report',
      mistakes: 'לנסח מסקנה נחרצת בלי להציג מה המקור שממנו הוסקה.',
    },
  },

  // --- 6 Balanced MCQs ---
  {
    id: 'inc2-mcq-4756',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'easy',
    type: 'mcq',
    question: 'לאיזה סוג קבוצת אבטחה ב-Active Directory מתייחס Event ID 4756?',
    options: [
      'הוספת חבר לקבוצת אבטחה גלובלית',
      'הוספת חבר לקבוצת אבטחה מקומית',
      'הוספת חבר לקבוצת אבטחה אוניברסלית',
      'יצירת קבוצת אבטחה מקומית חדשה',
    ],
    answer: 'הוספת חבר לקבוצת אבטחה אוניברסלית',
    option_notes: {
      'הוספת חבר לקבוצת אבטחה גלובלית': 'מתועדת ב-Event ID 4728 (ולא 4756).',
      'הוספת חבר לקבוצת אבטחה מקומית': 'מתועדת ב-Event ID 4732 (ולא 4756).',
      'יצירת קבוצת אבטחה מקומית חדשה': 'מתועדת ב-Event ID 4731; 4756 עוסק בהוספת חבר לקבוצה אוניברסלית.',
    },
    explanation:
      'לפי תיעוד Microsoft Learn, אירוע 4756 נרשם ב-DC כאשר מוסיפים חבר לקבוצת אבטחה אוניברסלית (Security-Enabled Universal Group).',
  },
  {
    id: 'inc2-mcq-rep-count',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מה ניתן להסיק מספירת אירועי 4662 עם GUID של זכות שכפול ב-AD?',
    options: [
      'כמה סיסמאות נגנבו בפועל מהשרת',
      'מה היה תוכן התגובה שהוחזרה ללקוח',
      'כמה אירועים תועדו עבור הזכות שנבדקה',
      'מי האדם הפיזי שהריץ את הבקשה מרחוק',
    ],
    answer: 'כמה אירועים תועדו עבור הזכות שנבדקה',
    option_notes: {
      'כמה סיסמאות נגנבו בפועל מהשרת': 'אירוע 4662 מתעד בקשה/גישה לזכות שכפול, לא את מספר הסודות שחולצו.',
      'מה היה תוכן התגובה שהוחזרה ללקוח': 'לוג האבטחה אינו שומר את תוכן האובייקטים או ה-Hashes שנמסרו בתגובה.',
      'מי האדם הפיזי שהריץ את הבקשה מרחוק': 'האירוע מזהה חשבון ומזהה סשן (Logon ID), לא את האדם הפיזי.',
    },
    explanation:
      'זכויות השכפול (`1131f6aa`, `1131f6ad`, `89e95b76`) באירוע 4662 מצביעות על הפעלת הזכות בלבד — ספירת האירועים אינה ספירת סיסמאות או הוכחה לתוכן שהוחזר.',
  },
  {
    id: 'inc2-mcq-ptt-4768',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'medium',
    type: 'mcq',
    question: 'האם היעדר Event 4768 בחלון זמן קצר מוכיח שבוצע Pass-the-Ticket?',
    options: [
      'כן, בכל התחברות מסוג 3',
      'כן, אם מופיע גם Event 4624',
      'כן, אם מדובר בשרת ייצור',
      'לא, ייתכן שהכרטיס קדם לחלון',
    ],
    answer: 'לא, ייתכן שהכרטיס קדם לחלון',
    option_notes: {
      'כן, בכל התחברות מסוג 3': 'התחברות רשת רגילה יכולה להשתמש ב-TGT קיים שכבר הונפק שעות קודם.',
      'כן, אם מופיע גם Event 4624': 'TGT תקף למשך שעות (לרוב 10), ולכן 4624 בלי 4768 קרוב הוא תקין.',
      'כן, אם מדובר בשרת ייצור': 'גם שרתים ממחזרים כרטיסים תקפים ואינם מנפיקים 4768 בכל גישה.',
    },
    explanation:
      'לפי MITRE ATT&CK T1550.003 ומבנה Kerberos, היעדר 4768 לבדו אינו הוכחה ל-Pass-the-Ticket — ייתכן שה-TGT הונפק לפני חלון החיפוש או שחסר כיסוי לוגים.',
  },
  {
    id: 'inc2-mcq-indextime',
    topic: 'Timeline & Time Sync',
    subtopic: 'שעונים, UTC ו-Clock Skew',
    difficulty: 'easy',
    type: 'mcq',
    question: 'איזה שדה פנימי ב-Splunk מציין מתי האירוע נכתב בפועל לאינדקס?',
    options: [
      '_time של האירוע המפוענח',
      '_indextime הפנימי ב-epoch',
      'UtcTime שמגיע מלוג Sysmon',
      'Logon ID של סשן המשתמש',
    ],
    answer: '_indextime הפנימי ב-epoch',
    option_notes: {
      '_time של האירוע המפוענח': '_time מייצג את זמן ההתרחשות שפוענח מתוך הטקסט של האירוע.',
      'UtcTime שמגיע מלוג Sysmon': 'UtcTime הוא חותמת הזמן של מנגנון Sysmon בתחנה במקור.',
      'Logon ID של סשן המשתמש': 'Logon ID הוא מזהה הקסדצימלי לסשן כניסה, לא חותמת זמן.',
    },
    explanation:
      'בתיעוד Splunk, `_indextime` הוא שדה פנימי נסתר (ב-epoch) שנוצר ב-Indexer בזמן הכתיבה לדיסק. חישוב `_indextime - _time` חושף עיכובי הזרמה.',
  },
  {
    id: 'inc2-mcq-index-overlap',
    topic: 'Splunk SPL & KQL',
    subtopic: 'שאילתות ציד ב-Splunk',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מהי הסכנה העיקרית בספירת אירועים בחיפוש רחב על פני כמה אינדקסים?',
    options: [
      'אותו אירוע עלול להיספר כפול',
      'שעון התחנה עלול להתאפס בלוג',
      'תוקף מקבל התראה על החיפוש',
      'ערכי החתימות מוצפנים מחדש',
    ],
    answer: 'אותו אירוע עלול להיספר כפול',
    option_notes: {
      'שעון התחנה עלול להתאפס בלוג': 'שאילתת קריאה ב-SIEM אינה משנה את השעון או את הלוג המקורי.',
      'תוקף מקבל התראה על החיפוש': 'חיפוש פנימי ב-Splunk אינו שולח חיווי לתחנה או לתוקף.',
      'ערכי החתימות מוצפנים מחדש': 'שדות וערכי Hash אינם משתנים בגלל איחוד אינדקסים בחיפוש.',
    },
    explanation:
      'בגלל Index Overlap (ניתוב כפול לאינדקסים שונים), ספירה גולמית מ-`index=*` עלולה לנפח כמויות. יש לבדוק `index`/`source` ולנכות כפילויות לפי מזהים.',
  },
  {
    id: 'inc2-mcq-attribution',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיה ודוח CDSA',
    difficulty: 'easy',
    type: 'mcq',
    question: 'האם שימוש באותו שם חשבון בשני אירועים מוכיח שאותו אדם ביצע את שניהם?',
    options: [
      'כן, בכל אירוע על תחנה אחת',
      'כן, כל עוד אין שינוי סיסמה',
      'לא, זהות חשבון ואדם נפרדות',
      'לא, אלא אם החשבון הוא מקומי',
    ],
    answer: 'לא, זהות חשבון ואדם נפרדות',
    option_notes: {
      'כן, בכל אירוע על תחנה אחת': 'גם על אותה תחנה חשבון עלול להיפרץ, להיות משותף או להיות מנוצל מרחוק.',
      'כן, כל עוד אין שינוי סיסמה': 'שימוש בפרטי הזדהות גנובים או שמורים אינו דורש שינוי סיסמה.',
      'לא, אלא אם החשבון הוא מקומי': 'גם חשבונות מקומיים (כמו Administrator) משותפים לעיתים או מנוצלים על ידי תוקפים.',
    },
    explanation:
      'במתודולוגיית SOC, שיוך (Attribution) מפריד בין החשבון הטכני שהופיע בלוג לבין האדם הפיזי מאחוריו — ייתכן שהחשבון נגנב, שותף או הופעל על ידי תהליך.',
  },
];
