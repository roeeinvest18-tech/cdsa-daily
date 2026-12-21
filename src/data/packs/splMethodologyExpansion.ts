import type { Card } from '../../types';

export const SPL_METHODOLOGY_EXPANSION_CARDS: Card[] = [
  // =========================================================================
  // TOPIC: Splunk SPL & KQL
  // =========================================================================
  {
    id: 'splx-index-sourcetype',
    topic: 'Splunk SPL & KQL',
    subtopic: 'SPL מתקדם ופונקציות eval',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Index, Sourcetype ו-Raw Event Analysis ב-Splunk',
    answer: 'index מגדיר מאגר אחסון, sourcetype מגדיר פורמט ופירוש שדות, ו-_raw הוא הטקסט המקורי',
    explanation:
      'סינון תמיד לפי index ו-sourcetype בתחילת השאילתה משפר ביצועים פי כמה. כששדה נראה ריק או משובש, בדקו את _raw כדי לאמת אם הפענוח (Field Extraction) שגוי.',
  },
  {
    id: 'splx-search-fields-head',
    topic: 'Splunk SPL & KQL',
    subtopic: 'SPL מתקדם ופונקציות eval',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'search, fields ו-head ב-SPL',
    answer: 'search מסנן אירועים בכל שלב, fields מצמצם עמודות להאצה, ו-head מחזיר רק N תוצאות ראשונות',
    explanation:
      'כדי לא לחכות לשאילתה כבדה בציד על חודש שלם, מצמצמים עמודות עם fields מוקדם ובודקים את מבנה הנתונים עם head 20.',
  },
  {
    id: 'splx-streamstats-format',
    topic: 'Splunk SPL & KQL',
    subtopic: 'SPL מתקדם ופונקציות eval',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'streamstats ו-format ב-SPL',
    answer: 'streamstats מחשב סטטיסטיקה רציפה שורה-אחר-שורה, ו-format הופך תוצאות subsearch לפילטר',
    explanation:
      'streamstats חיוני לחישוב הפרש זמן בין אירוע אחד לקודמו (למשל זיהוי Beaconing). format פועל מאחורי הקלעים בסאב-חיפוש ([search ... | format]) וממיר טבלת תוצאות לביטויי OR/AND.',
  },
  {
    id: 'splx-eval-strings',
    topic: 'Splunk SPL & KQL',
    subtopic: 'SPL מתקדם ופונקציות eval',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'פונקציות eval למחרוזות ומערכים: lower(), like(), match(), mvindex()',
    answer: 'lower ממיר לאותיות קטנות, like בודק wildcard, match בודק regex, ו-mvindex שולף איבר ממערך',
    explanation:
      'שימושי מאוד בשדות Windows מרובי ערכים (Multivalue) או בחיפוש נתיבים שאינו רגיש לאותיות גדולות/קטנות (case-insensitive).',
  },
  {
    id: 'splx-eval-time-math',
    topic: 'Splunk SPL & KQL',
    subtopic: 'SPL מתקדם ופונקציות eval',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'strptime(), strftime() ו-round() ב-SPL',
    answer: 'strptime ממיר טקסט לזמן Epoch, strftime ממיר Epoch לתאריך קריא, ו-round מעגל מספרים',
    explanation:
      'כדי לחשב פערים מדויקים בין Sysmon UtcTime לזמן אחר או להציג FirstSeen / LastSeen בצורה ברורה בדוח, משתמשים בצמד strptime/strftime ו-round לעיגול מרווחים.',
  },
  {
    id: 'splx-subsearch-dedup',
    topic: 'Splunk SPL & KQL',
    subtopic: 'SPL מתקדם ופונקציות eval',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מתי עלולה פקודת dedup להסתיר מידע חשוב בחקירת SOC?',
    options: [
      'כשהיא מוחקת מופעים נוספים עם מידע ייחודי',
      'כאשר השאילתה משתמשת בסינון זמן של יותר משלוש שעות בלבד',
      'כאשר הפקודה מופיעה בסוף החיפוש אחרי פקודת table',
      'כשהיא רצה על לוגי אבטחה של Windows במקום על לוגי Linux',
    ],
    option_notes: {
      'כאשר השאילתה משתמשת בסינון זמן של יותר משלוש שעות בלבד':
        'הסיכון של dedup קשור לאיבוד שורות שונות עם אותו שדה, לא לאורך חלון הזמן.',
      'כאשר הפקודה מופיעה בסוף החיפוש אחרי פקודת table':
        'למעשה dedup לאחר table משמרת לעיתים סדר ברור יותר; הבעיה היא כשהיא מסירה מופעים נחוצים.',
      'כשהיא רצה על לוגי אבטחה של Windows במקום על לוגי Linux':
        'ההשפעה של dedup זהה בכל סוגי הלוגים.',
    },
    answer: 'כשהיא מוחקת מופעים נוספים עם מידע ייחודי',
    explanation:
      'לדוגמה, dedup user יציג רק שורה אחת לכל משתמש ויסתיר כניסות מכתובות IP אחרות או שעות חשודות. כדי לבדוק כפילויות אמיתיות, השתמשו בשילוב שדות מדויק (כמו EventRecordID + host).',
  },
  {
    id: 'splx-firstseen-lastseen-fill',
    topic: 'Splunk SPL & KQL',
    subtopic: 'תבניות ציד וקורלציה ב-SIEM',
    difficulty: 'easy',
    type: 'fill_blank',
    question: 'השלם את פקודת ה-SPL לחישוב FirstSeen ו-LastSeen לכל כתובת יעד:',
    code_snippet: '| ___ min(_time) as FirstSeen max(_time) as LastSeen count by DestinationIp',
    chips: ['stats', 'streamstats', 'dedup', 'table'],
    answer: 'stats',
    explanation:
      'stats min(_time) ו-max(_time) מאפשרים לראות מיד מתי הופיע חיבור או Hash לראשונה ומתי לאחרונה — אבן יסוד ב-Scoping ובכתיבת ציר זמן.',
  },
  {
    id: 'splx-beacon-fill',
    topic: 'Splunk SPL & KQL',
    subtopic: 'תבניות ציד וקורלציה ב-SIEM',
    difficulty: 'hard',
    type: 'fill_blank',
    question: 'השלם את הפקודה לחישוב הפרש הזמן (delta) בין חיבור רשת אחד לקודמו:',
    code_snippet: '| sort 0 _time | ___ current=f last(_time) as prev_time by SourceIp DestinationIp | eval delta=round(_time-prev_time,1)',
    chips: ['streamstats', 'stats', 'eval', 'mvindex'],
    answer: 'streamstats',
    explanation:
      'streamstats עם current=f שולף את ה-_time של השורה הקודמת עבור אותו זוג מקור-יעד. סטיית תקן קטנה של delta מצביעה על Beaconing מחזורי.',
  },
  {
    id: 'splx-id-searches',
    topic: 'Splunk SPL & KQL',
    subtopic: 'תבניות ציד וקורלציה ב-SIEM',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'חיפושי קורלציה ממוקדים לפי ProcessGuid, LogonId, Hash ו-SID',
    answer: 'במקום לחפש לפי שמות כלליים, מסננים לפי מזהה ייחודי כדי לעקוב אחר שרשרת מלאה בין לוגים ותחנות',
    explanation:
      'ProcessGuid קושר את כל פעולות התהליך ב-Sysmon; LogonId קושר סשן אימות אחד; Hash מאתר אותו קובץ חוצה-תחנות; ו-SID נשאר קבוע גם אם שינו למשתמש שם.',
  },
  {
    id: 'splx-zero-results-mcq',
    topic: 'Splunk SPL & KQL',
    subtopic: 'תבניות ציד וקורלציה ב-SIEM',
    difficulty: 'medium',
    type: 'mcq',
    question: 'שאילתת SPL בציד איומים החזירה 0 תוצאות. מה הדבר הראשון שחובה לבדוק לפני שמסכמים "נקי"?',
    options: [
      'שהאינדקס, טווח הזמן, שמות השדות ואיסוף הלוג תקינים',
      'שמחיר רישיון ה-Splunk שולם גם עבור שרת ה-DNS המקומי',
      'שכל המשתמשים בדומיין שינו סיסמה בשבועיים האחרונים',
      'שאין עוד לשוניות פתוחות בדפדפן של האנליסט בזמן החיפוש',
    ],
    option_notes: {
      'שמחיר רישיון ה-Splunk שולם גם עבור שרת ה-DNS המקומי':
        'תקלת רישיון אינה סיבת המפתח ל-0 תוצאות בחיפוש שגוי או ב-field name לא תואם.',
      'שכל המשתמשים בדומיין שינו סיסמה בשבועיים האחרונים':
        'שינויי סיסמאות אינם מוחקים או מונעים תוצאות של שאילתות היסטוריות.',
      'שאין עוד לשוניות פתוחות בדפדפן של האנליסט בזמן החיפוש':
        'ריבוי לשוניות אינו משפיע על לוגיקת ה-SPL או על התוצאות.',
    },
    answer: 'שהאינדקס, טווח הזמן, שמות השדות ואיסוף הלוג תקינים',
    explanation:
      'Investigating zero-result searches: שגיאת כתיב אחת בשם שדה, טווח זמן קצר מדי, או פער בטלמטריה יגרמו לאפס תוצאות גם במהלך מתקפה פעילה.',
  },

  // =========================================================================
  // TOPIC: SOC Workflow & Reporting (מתודולוגיית חקירה + תגובה לאירוע IR)
  // =========================================================================
  {
    id: 'methx-corr-vs-causation',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיית חקירה והוכחת ממצאים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Correlation vs. Causation ו-Observation vs. Inference',
    answer: 'קורלציה היא הופעה סמוכה, סיבתיות היא הוכחה שא׳ גרם לב׳; תצפית היא עובדה, והסקה היא פרשנות',
    explanation:
      'לדוגמה, תצפית: "תהליך X פתח חיבור IP". הסקה: "ייתכן שמדובר ב-C2". אנליסט איכותי מציג את העובדות קודם ומציין במפורש את רמת הביטחון (Confidence Level) של ההסקה.',
  },
  {
    id: 'methx-absence-evidence',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיית חקירה והוכחת ממצאים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Absence of Evidence vs. Evidence of Absence',
    answer: 'היעדר ראיה בלוגים לא מוכיח שפעולה לא התרחשה — ייתכן שהלוג לא נאסף או שנמחק',
    explanation:
      'כשאין לוג PowerShell 4104, אי אפשר לומר "לא רץ סקריפט זדוני". צריך לכתוב: "לא נמצאו ראיות עקב היעדר טלמטריית 4104 בתחנה זו".',
  },
  {
    id: 'methx-backward-dcsync',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיית חקירה והוכחת ממצאים',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'Investigating Backward from a DCSync Alert',
    answer: 'להתחיל מההתראה המאוחרת על ה-DC ולחזור אחורה: חשבון מקור → תחנת מקור → תהליך → גישה ראשונית',
    explanation:
      'התראת DCSync היא לרוב סוף התקיפה. בחקירה לאחור בודקים מי השיג הרשאת Replication, מאיזה שרת נשלחה הבקשה, איך התוקף הגיע לאותו שרת, ומה הייתה פעולת הכניסה הראשונית (Root Cause).',
  },
  {
    id: 'methx-root-vs-first',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיית חקירה והוכחת ממצאים',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מה ההבדל בין Root Cause לבין First Observed Activity בחקירת אירוע?',
    options: [
      'Root Cause הוא מקור החדירה; First Observed היא הפעולה הראשונה שנצפתה',
      'Root Cause נרשם רק בחומת האש; First Observed נרשם רק ב-Sysmon 1',
      'שני המונחים זהים לחלוטין ואין צורך להפריד ביניהם בדוח סופי',
      'First Observed תמיד קורה אחרי שתוכנית השחזור (Recovery) מסתיימת',
    ],
    option_notes: {
      'Root Cause נרשם רק בחומת האש; First Observed נרשם רק ב-Sysmon 1':
        'שניהם מונחי חקירה כלליים ואינם מוגבלים למקור לוג ספציפי.',
      'שני המונחים זהים לחלוטין ואין צורך להפריד ביניהם בדוח סופי':
        'יש הבדל חשוב: לעיתים איבדנו את לוג הכניסה המקורי ויש בידינו רק פעילות מאוחרת יותר.',
      'First Observed תמיד קורה אחרי שתוכנית השחזור (Recovery) מסתיימת':
        'מדובר בפעילות הראשונה שתועדה באירוע עצמו, הרבה לפני שלב השחזור.',
    },
    answer: 'Root Cause הוא מקור החדירה; First Observed היא הפעולה הראשונה שנצפתה',
    explanation:
      'אם לוג המייל נמחק, הפעילות הראשונה שנצפתה (First Observed) יכולה להיות הרצת PowerShell, אך ה-Root Cause האמיתי עדיין נותר פישינג או פירצה לא ידועה.',
  },
  {
    id: 'methx-alt-hypotheses',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיית חקירה והוכחת ממצאים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Investigation Hypotheses ו-Alternative Hypothesis Testing',
    answer: 'ניסוח הסבר חלופי לגיטימי לכל ממצא חשוד ובדיקת ראיות שמפריכות או מאשרות כל השערה',
    explanation:
      'כדי להימנע מהטיית אישור (Confirmation Bias), שאלו תמיד: "איזו פעילות IT שגרתית יכולה לייצר בדיוק את אותו לוג?" ואמתו מול עובדות.',
  },
  {
    id: 'methx-verify-claims',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיית חקירה והוכחת ממצאים',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'Persistence Config vs. Execution & Archive Creation vs. Exfiltration',
    answer: 'הגדרת משימה/שירות אינה מוכיחה שרצה, ויצירת קובץ ZIP אינה מוכיחה שהוא הוצא החוצה',
    explanation:
      'כל שלב חמור דורש הוכחה ייעודית: הרצה (Process/Logon), גניבת אישורים (אישוש גישה/שימוש חריג), הסלמת הרשאות (Token/Group Change) ו-Exfiltration (תעבורת רשת יוצאת תואמת).',
  },
  {
    id: 'methx-ioc-ioa-defang',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיית חקירה והוכחת ממצאים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'IoC מול IoA ו-Indicator Defanging',
    answer: 'IoC הוא מזהה סטטי (IP/Hash/Domain), IoA הוא דפוס התנהגות; Defanging מנטרל לחיצה בטעות',
    explanation:
      'בדוחות ובמיילים מנטרלים קישורים וכתובות, למשל hxxps://example[.]com או 185[.]10[.]20[.]30, כדי שאנליסט או מנהל לא ילחצו עליהם בטעות.',
  },
  {
    id: 'methx-exec-summary',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיית חקירה והוכחת ממצאים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Executive Summary מול Technical Timeline בדוח אירוע',
    answer: 'תקציר מנהלים מציג השפעה, סיכון והמלצות בשפה עסקית; הציר הטכני מפרט לוגים וראיות עם UTC',
    explanation:
      'מנהל בכיר צריך להבין ב-30 שניות מה קרה, מה נפגע ומה הפעולות הנדרשות. צוות ה-IR/SOC צריך את ממצאי השטח המלאים, IoCs והסברי מגבלות החקירה.',
  },
  {
    id: 'methx-cleanup-artifacts',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיית חקירה והוכחת ממצאים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Artifact Removal ו-Evidence of Cleanup',
    answer: 'אינדיקציות למחיקת קבצים, ניקוי לוגים (כגון 1102/104) או ביטול היסטוריית PowerShell',
    explanation:
      'ניקוי לוגים או מחיקת כלים זמניים מותירים בעצמם ראיות ב-Event Logs, USN Journal ו-$MFT — ומהווים חיזוק משמעותי להערכת כוונה זדונית.',
  },
  {
    id: 'methx-triage-scoping',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'תגובה לאירוע, הכלה ושחזור (IR)',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Incident Triage, Severity ו-Incident Scoping',
    answer: 'Triage מתעדף דחיפות לפי השפעה ואמינות; Scoping ממפה את כל החשבונות והתחנות המושפעים',
    explanation:
      'אסור לבודד תחנה אחת ולסגור אירוע בלי לסיים Scoping: אחרת תוקף שכבר זז לשרת שני יישאר בפנים.',
  },
  {
    id: 'methx-containment-steps',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'תגובה לאירוע, הכלה ושחזור (IR)',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Host Isolation, Account Disabling, Session Revocation ו-Credential Rotation',
    answer: 'ניתוק רשת של תחנות נגועות, השבתת חשבונות, ניתוק סשנים פעילים והחלפת סיסמאות ומפתחות',
    explanation:
      'איפוס סיסמה לבדו אינו סוגר סשנים פעילים או כרטיסי Kerberos קיימים! חייבים גם לנתק סשנים (Revoke Sessions) ולוודא תוקף כרטיסים.',
  },
  {
    id: 'methx-ntds-rebuild',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'תגובה לאירוע, הכלה ושחזור (IR)',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'NTDS.dit Exposure, Unauthorized Service Removal ו-Host Rebuilding',
    answer: 'חשד לחשיפת NTDS.dit מחייב התאוששות סיסמאות ברמת דומיין; שרת שנפרץ עמוקות עדיף לבנות מחדש',
    explanation:
      'קובץ NTDS.dit מכיל את כל חומרי האימות של הדומיין. בתחנות/שרתים עם חדירה עמוקה, הסרת שירות זדוני לבדה אינה מספיקה — בונים מחדש (Reimage) מהבסיס ומוודאים אימות הכלה.',
  },
  {
    id: 'methx-hardening-asr-lsass',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'תגובה לאירוע, הכלה ושחזור (IR)',
    difficulty: 'medium',
    type: 'mcq',
    question: 'איזו הקשחה של Microsoft Defender חוסמת מסמכי Office (כמו invoice.doc) מלהפעיל תהליכי משנה חשודים?',
    options: [
      'Attack Surface Reduction (ASR) — חסימת תהליכי בן מ-Office',
      'שינוי הרשאות קריאה בתיקיית Downloads למשתמשי אורח בלבד',
      'השבתת מוחלטת של שירות Event Log ו-Sysmon על תחנות הקצה',
      'החלפת כל הפורטים של HTTP מפורט 80 לפורט חלופי 8080 ברשת',
    ],
    option_notes: {
      'שינוי הרשאות קריאה בתיקיית Downloads למשתמשי אורח בלבד':
        'לא מונע ממסמך שכבר נפתח על ידי משתמש להפעיל סקריפטים או תהליכי בן.',
      'השבתת מוחלטת של שירות Event Log ו-Sysmon על תחנות הקצה':
        'פעולה זו תעוור את ה-SOC לחלוטין ותפגע ביכולת הגילוי והחקירה.',
      'החלפת כל הפורטים של HTTP מפורט 80 לפורט חלופי 8080 ברשת':
        'שינוי פורט אינו מונע הרצת מאקרו או הפעלת PowerShell מתוך Word/Excel.',
    },
    answer: 'Attack Surface Reduction (ASR) — חסימת תהליכי בן מ-Office',
    explanation:
      'כללי ASR לצד LSASS Protection (PPL / Credential Guard) והקשחת חשבונות שירות מקטינים דרמטית את משטח התקיפה ומקשים על שלב ה-Execution ההתחלתי.',
  },
  {
    id: 'methx-lessons-verify',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'תגובה לאירוע, הכלה ושחזור (IR)',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Containment / Eradication / Recovery Verification ו-Lessons Learned',
    answer: 'בדיקה פעילה שההכלה וההשמדה באמת תפסו לפני החזרה לפעילות, ותחקיר לשיפור זיהוי והגנה',
    explanation:
      'סוגרים אירוע רק לאחר ניטור יציב שמאשר שהתוקף לא חזר, ומתרגמים את ממצאי האירוע לכללי זיהוי חדשים, שיפור הרשאות והשלמת פערי לוגים.',
  },
];
