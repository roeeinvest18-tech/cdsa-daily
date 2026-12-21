import type { Card } from '../../types';

export const TIMELINE_SYNC_CARDS: Card[] = [
  // === שעונים, UTC ו-Clock Skew ===
  {
    id: 'tl-utc-normalization',
    topic: 'Timeline & Time Sync',
    subtopic: 'שעונים, UTC ו-Clock Skew',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'UTC Timestamps ו-Timestamp Normalization',
    answer: 'המרת כל חותמות הזמן מלוגים ותחנות שונות לסטנדרט אחיד (UTC) כדי להרכיב ציר זמן אמין',
    explanation:
      'כשאוספים לוגים ממשרדים באזורי זמן שונים או מכלים שמציגים שעון מקומי לעומת UTC, אי-המרה גורמת לערבוב סדר האירועים וליצירת סיפור חקירה שגוי.',
    details: {
      definition: 'Coordinated Universal Time (UTC) הוא בסיס הזמן האחיד בחקירות DFIR ו-SOC.',
      investigate: 'תעד תמיד את אזור הזמן המקורי של כל מקור לוג ונרמל הכל ל-UTC בדוח הטכני.',
      tools: 'Splunk eval strptime/strftime, Timeline Explorer, Timesketch',
      mistakes: 'השוואת חותמת זמן בשעון ישראל (UTC+2/+3) ישירות מול חותמת UTC של Sysmon.',
      related: ['Clock Skew', 'Sysmon UtcTime', 'Splunk _time'],
    },
  },
  {
    id: 'tl-sysmon-utctime-vs-splunk',
    topic: 'Timeline & Time Sync',
    subtopic: 'שעונים, UTC ו-Clock Skew',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Sysmon UtcTime מול Splunk _time מול Raw Event Timestamp',
    answer: 'UtcTime הוא זמן היצירה במקור (UTC), _time הוא זמן האירוע המפוענח ב-Splunk (לא _indextime), וה-Raw הוא הטקסט המקורי',
    explanation:
      'לפי תיעוד Splunk, _time נגזר מחותמת הזמן שבאירוע עצמו, בעוד ש-_indextime הוא הזמן שבו האירוע נכתב לאינדקס. פער בין _time ל-UtcTime מעיד לרוב על parsing או אזור זמן, ופער בין _indextime ל-_time מעיד על עיכוב הזרמה (ingestion lag).',
  },
  {
    id: 'tl-clock-skew-vs-display',
    topic: 'Timeline & Time Sync',
    subtopic: 'שעונים, UTC ו-Clock Skew',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מה ההבדל בין Display Offset לבין Clock Skew אמיתי בתחנה?',
    options: [
      'Display Offset הוא הבדל תצוגה; Clock Skew הוא סטייה בשעון התחנה',
      'Display Offset מתרחש רק ב-Linux; Clock Skew מתרחש רק במערכות Windows הישנות',
      'שניהם נגרמים תמיד מתוקף שמחק ידנית את כל הלוגים ב-Domain Controller',
      'Display Offset משבש חתימות SHA-256; Clock Skew משפיע רק על מהירות האינטרנט',
    ],
    option_notes: {
      'Display Offset מתרחש רק ב-Linux; Clock Skew מתרחש רק במערכות Windows הישנות':
        'שתי התופעות יכולות להתרחש בכל מערכת הפעלה או SIEM.',
      'שניהם נגרמים תמיד מתוקף שמחק ידנית את כל הלוגים ב-Domain Controller':
        'לרוב אלו תופעות תצורה או סנכרון NTP תקול, לא מחיקת לוגים.',
      'Display Offset משבש חתימות SHA-256; Clock Skew משפיע רק על מהירות האינטרנט':
        'שעוני תצוגה או סנכרון זמן אינם משנים את ערך ה-hash של קובץ.',
    },
    answer: 'Display Offset הוא הבדל תצוגה; Clock Skew הוא סטייה בשעון התחנה',
    explanation:
      'ב-Display Offset (כגון שעון דפדפן ב-UTC+2 מול UTC) הזמן האמיתי מדויק ורק הפורמט משתנה. ב-Clock Skew השעון הפיזי/לוגי של השרת עצמו מקדים או מאחר (למשל בגלל NTP שלא עובד).',
  },
  {
    id: 'tl-parsing-discrepancy',
    topic: 'Timeline & Time Sync',
    subtopic: 'שעונים, UTC ו-Clock Skew',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Timestamp Parsing Discrepancies',
    answer: 'טעות בפענוח תאריך/זמן (כגון החלפה בין MM/DD ל-DD/MM או חסרון של אזור זמן) ב-SIEM',
    explanation:
      'כששדות זמן אינם מפורשים נכון בזמן האינדוקס, אירוע מ-03/04 עשוי להיראות כאילו קרה בחודש אחר. במקרה של חריגה מוזרה, בדקו תמיד את השורה הגולמית (_raw).',
  },
  {
    id: 'tl-local-vs-utc-mcq',
    topic: 'Timeline & Time Sync',
    subtopic: 'שעונים, UTC ו-Clock Skew',
    difficulty: 'easy',
    type: 'mcq',
    question: 'לוג חומת אש מציג 14:00 (UTC+2) ו-Sysmon מציג 12:00Z. מה היחס האמיתי בין שני האירועים?',
    options: [
      'שני האירועים התרחשו בדיוק באותה השעה',
      'לוג חומת האש התרחש שעתיים אחרי אירוע ה-Sysmon בתחנה',
      'אירוע ה-Sysmon התרחש שעתיים אחרי לוג חומת האש ברשת',
      'אי אפשר לדעת גם לאחר המרה כי Z מציין זמן אקראי',
    ],
    option_notes: {
      'לוג חומת האש התרחש שעתיים אחרי אירוע ה-Sysmon בתחנה':
        '14:00 ב-UTC+2 שווה ל-12:00 UTC, ולכן אין כאן הפרש של שעתיים.',
      'אירוע ה-Sysmon התרחש שעתיים אחרי לוג חומת האש ברשת':
        'הסיומת Z מסמנת UTC (UTC+0), הזהה כאן ל-14:00 ב-UTC+2.',
      'אי אפשר לדעת גם לאחר המרה כי Z מציין זמן אקראי':
        'האות Z (Zulu) מציינת באופן תקני את אזור הזמן UTC.',
    },
    answer: 'שני האירועים התרחשו בדיוק באותה השעה',
    explanation:
      'הסיומת Z (Zulu) מציינת UTC+0. הפחתת שעתיים מ-14:00 (UTC+2) נותנת 12:00Z — כלומר מדובר באותו רגע בדיוק (בהנחה שאין Clock Skew).',
  },
  {
    id: 'tl-ingestion-lag',
    topic: 'Timeline & Time Sync',
    subtopic: 'שעונים, UTC ו-Clock Skew',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'למה זמן קבלת הלוג ב-SIEM אינו זהה תמיד לזמן ההתרחשות בתחנה?',
    answer: 'בגלל עיכוב רשת, חלוקת תורים בסוכן (forwarder), או ניתוק זמני של התחנה מהרשת',
    explanation:
      'תחנה ניידת שהייתה במצב טיסה תעלה את הלוגים שלה ל-SIEM רק שעות מאוחר יותר. בחקירה סמכו על זמן המקור באירוע והצליבו מול זמני אינדוקס כדי לזהות פערים.',
  },

  // === שחזור ציר זמן וקורלציה ===
  {
    id: 'tl-cross-host-ordering',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Cross-Host Timeline Reconstruction ו-Event Ordering Uncertainty',
    answer: 'חיבור אירועים ממספר תחנות לציר זמן אחד תוך סימון מפורש כשאין ודאות בסדר המדויק',
    explanation:
      'בפער של מילי-שניות או שניות בודדות בין שני שרתים, ייתכן שסטייה זעירה בשעון תשנה את הסדר הנראה. אנליסט מקצועי מציין את אי-הוודאות ולא מסיק סיבתיות רק מהספרה האחרונה של השנייה.',
  },
  {
    id: 'tl-stable-ids',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Correlation through Stable Identifiers (לעומת זמנים בלבד)',
    answer: 'קישור אירועים לפי מזהים יציבים כמו ProcessGuid, LogonId, SID או Hash ולא רק לפי סמיכות זמנים',
    explanation:
      'שני אירועים שקרו באותה שנייה על אותו שרת עשויים להיות שייכים לשני משתמשים שונים לגמרי. רק שדה מזהה משותף מוכיח קשר ישיר בין יצירת תהליך, חיבור רשת וכתיבת קובץ.',
    details: {
      definition: 'שיטה לחיבור ממצאים מבוזרים על בסיס מפתחות ייחודיים שאינם תלויים בשעון.',
      investigate: 'חבר Sysmon Event 1 → 3 → 11 לפי ProcessGuid; חבר 4624 → 4672 → 4688 לפי LogonId.',
      tools: 'Splunk stats/transaction, KQL join, Timeline Explorer',
      mistakes: 'לנחש שאירוע רשת התרחש בגלל תהליך סמוך רק כי שניהם נרשמו באותה דקה.',
    },
  },
  {
    id: 'tl-ntfs-si-fn',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'NTFS: $STANDARD_INFORMATION מול $FILE_NAME',
    answer: 'שתי קבוצות חותמות זמן ב-$MFT; קל יותר לזייף (timestomp) את SI, בעוד FN מנוהל על ידי הליבה',
    explanation:
      'כאשר זמן השינוי/יצירה ב-$STANDARD_INFORMATION מוקדם באופן חשוד מ-$FILE_NAME, זו אינדיקציה אפשרית ל-Timestomping — ניסיון להסוות את זמן ההגעה האמיתי של קובץ לדיסק.',
    details: {
      definition: 'שני attributes מרכזיים בכל רשומת MFT במערכת קבצים NTFS.',
      howItWorks: 'ממשקי Win32 רגילים משנים את $SI; הליבה מעדכנת את $FN בפעולות יצירה, העתקה ושינוי שם.',
      investigate: 'השווה SI Created מול FN Created ב-MFTECmd. שים לב של-FN יש חוקי עדכון ייחודיים בעת העברה/שינוי שם.',
      tools: 'MFTECmd, Eric Zimmerman Timeline Explorer',
      mitre: 'Defense Evasion',
      mistakes: 'להניח שכל פער בין SI ל-FN הוא תמיד timestomping — גם העתקת קובץ לגיטימית עלולה ליצור הבדל.',
    },
  },
  {
    id: 'tl-ntfs-created-vs-mod',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מתי ייתכן שזמן היצירה (Created) של קובץ ב-Windows יהיה מאוחר יותר מזמן השינוי (Modified)?',
    options: [
      'כאשר הקובץ הועתק ממיקום אחר או מ-ZIP לתיקייה חדשה',
      'רק כאשר תוקף מוחק את כל תיקיית System32 מהדיסק הקשיח',
      'רק במערכות שבהן כבוי שירות ה-DNS והאינטרנט אינו זמין',
      'מצב כזה בלתי אפשרי מבחינה טכנית בכל מערכת קבצים NTFS',
    ],
    option_notes: {
      'רק כאשר תוקף מוחק את כל תיקיית System32 מהדיסק הקשיח':
        'מחיקת תיקיית מערכת אינה מסבירה את התופעה הסטנדרטית הזו של זמני קבצים.',
      'רק במערכות שבהן כבוי שירות ה-DNS והאינטרנט אינו זמין':
        'אין שום קשר בין זמינות רשת לבין חותמות זמן מקומיות ב-NTFS.',
      'מצב כזה בלתי אפשרי מבחינה טכנית בכל מערכת קבצים NTFS':
        'זו תופעה נפוצה מאוד בעת העתקה, הורדה או חילוץ ארכיון ב-Windows.',
    },
    answer: 'כאשר הקובץ הועתק ממיקום אחר או מ-ZIP לתיקייה חדשה',
    explanation:
      'בעת העתקת קובץ חדש לתיקייה, Windows מקבלת Created חדש לרגע ההעתקה, אך שומרת את זמן ה-Modified המקורי של התוכן — ולכן Modified נראה ״ישן״ יותר מ-Created.',
  },
  {
    id: 'tl-deleted-artifacts',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Deleted File Artifacts בחקירת ציר זמן',
    answer: 'שאריות ב-$MFT, Prefetch, LNK, USN Journal ו-Recycle Bin שמוכיחות שקובץ היה קיים גם אם נמחק',
    explanation:
      'מחיקת קובץ מהתיקייה לא מוחקת את עקבותיו מכל המערכת. חיבור המטא-דאטה של קובץ שנמחק לציר הזמן עוזר לזהות גם שלבי ניקוי (Artifact Removal) שביצע התוקף.',
  },
  {
    id: 'tl-timestamps-alone-mcq',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'medium',
    type: 'mcq',
    question: 'אירוע התחברות (4624) ואירוע הרצת PowerShell קרו בהפרש של 2 שניות. מה הצעד המקצועי הבא?',
    options: [
      'לאמת את הקשר לפי LogonId או שם המשתמש ותהליך האב',
      'לקבוע מיד שהמשתמש שהתחבר הוא התוקף שהריץ את הפקודה',
      'להתעלם מה-PowerShell כי פער של 2 שניות ארוך מדי לתקיפה',
      'לבצע אתחול מיידי ל-DC בלי לתעד את פרטי הסשן וה-GUID',
    ],
    option_notes: {
      'לקבוע מיד שהמשתמש שהתחבר הוא התוקף שהריץ את הפקודה':
        'סמיכות זמנים אינה הוכחה לסיבתיות — יש לוודא קשר באמצעות מזהים יציבים.',
      'להתעלם מה-PowerShell כי פער של 2 שניות ארוך מדי לתקיפה':
        'תקיפות ותהליכים מתוזמנים פועלים לעיתים גם דקות או שעות לאחר התחברות.',
      'לבצע אתחול מיידי ל-DC בלי לתעד את פרטי הסשן וה-GUID':
        'אתחול ללא אימות הורס ראיות ואינו פותר את הבעיה בתחנה הרלוונטית.',
    },
    answer: 'לאמת את הקשר לפי LogonId או שם המשתמש ותהליך האב',
    explanation:
      'אסור להסיק מסקנה חותכת מסמיכות זמנים בלבד (Avoiding false conclusions from timestamps alone). אימות LogonId, SessionId או ProcessGuid מוכיח אם באמת מדובר באותו סשן.',
  },
  {
    id: 'tl-kerberos-skew',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'למה Clock Skew גדול משבש גם את Kerberos עצמו?',
    answer: 'בברירת מחדל Kerberos דוחה אימות אם הפער בין הלקוח ל-DC גדול מ-5 דקות',
    explanation:
      'כדי להגן מפני Replay Attacks, מנגנון Kerberos מחייב סנכרון זמן הדוק (NTP). אם שרת או תחנה סוטים מעל 5 דקות, משתמשים עלולים להיחסם או להיכשל לאחור ל-NTLM.',
  },
  {
    id: 'tl-time-range-pitfall',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'למה בחקירת ציר זמן כדאי להרחיב את חלון החיפוש לפני ההתראה?',
    answer: 'כי ההתראה תופסת לרוב שלב מאוחר בשרשרת, והגישה הראשונית קרתה שעות או ימים קודם',
    explanation:
      'חיפוש צר סביב שעת ההתראה מפספס את קובץ הפישינג, איסוף המידע או הפעולות המוקדמות. תמיד מומלץ להתרחק אחורה בזמן (pivot backward) עד לזמן החדירה הראשונית.',
  },
  {
    id: 'tl-si-fn-mcq',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'hard',
    type: 'mcq',
    question: 'איזו תכונה ב-$MFT מאפשרת לאנליסטים לזהות חשד ל-Timestomping?',
    options: [
      'השוואת חותמות זמן בין $STANDARD_INFORMATION ל-$FILE_NAME',
      'בדיקת ההבדל בין גודל הקובץ ב-KB לגודל האייקון בשולחן העבודה',
      'ספירת מספר הרווחים בשם הקובץ ביחס לנתיב תיקיית היעד',
      'חיפוש כתובות DNS פנימיות בתוך קובצי הסשן של הדפדפן המקומי',
    ],
    option_notes: {
      'בדיקת ההבדל בין גודל הקובץ ב-KB לגודל האייקון בשולחן העבודה':
        'גודל אייקון וגודל קובץ אינם קשורים לזיוף חותמות זמן במערכת הקבצים.',
      'ספירת מספר הרווחים בשם הקובץ ביחס לנתיב תיקיית היעד':
        'מספר הרווחים בשם הקובץ אינו מעיד על שינוי מכוון של תאריכים.',
      'חיפוש כתובות DNS פנימיות בתוך קובצי הסשן של הדפדפן המקומי':
        'אלו נתוני רשת ודפדפן ולא מטא-דאטה של $MFT לזיהוי זיוף זמנים.',
    },
    answer: 'השוואת חותמות זמן בין $STANDARD_INFORMATION ל-$FILE_NAME',
    explanation:
      'כלים סטנדרטיים לשינוי תאריכי קבצים מעדכנים בעיקר את $STANDARD_INFORMATION, בעוד $FILE_NAME מתעדכן רק על ידי ליבת Windows — ולכן פער חריג ביניהם מהווה סימן לבדיקה נוספת.',
  },
  {
    id: 'tl-timezone-dst',
    topic: 'Timeline & Time Sync',
    subtopic: 'שחזור ציר זמן וקורלציה',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'שעון קיץ/חורף (DST) בחקירות DFIR',
    answer: 'מעבר DST מזיז שעון מקומי בשעה, בעוד UTC אינו משתנה לעולם',
    explanation:
      'באירועים חוצי-עונות או בהשוואת לוגים ישנים (כמו ציד היסטורי של חודשים), שימוש בזמן מקומי מבלבל בין UTC+2 ל-UTC+3 בישראל. UTC פותר את הבעיה לחלוטין.',
  },
];
