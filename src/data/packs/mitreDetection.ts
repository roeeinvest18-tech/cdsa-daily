import type { Card } from '../../types';

export const MITRE_DETECTION_CARDS: Card[] = [
  // === MITRE ATT&CK: מבנה ומתודולוגיית מיפוי ===
  {
    id: 'mitre-hierarchy',
    topic: 'MITRE ATT&CK',
    subtopic: 'מבנה MITRE ומתודולוגיית מיפוי',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Tactic vs. Technique vs. Sub-technique vs. Procedure ב-MITRE ATT&CK',
    answer: 'Tactic = המטרה ("למה"), Technique/Sub = השיטה ("איך"), Procedure = היישום המדויק בשטח',
    explanation:
      'לדוגמה: המטרה (Tactic) היא Credential Access, השיטה (Technique) היא גישה למידע רגיש או כרטיסי Kerberos, וה-Procedure הוא הדרך הספציפית שבה תוקף או כלי ביצעו את הפעולה באירוע הנחקר.',
    details: {
      definition: 'מסגרת הידע הסטנדרטית של התעשייה לתיאור התנהגויות תוקפים ושפה משותפת בין SOC, DFIR ו-Threat Hunting.',
      investigate: 'תמיד התחל מראיה מוכחת בלוג ורק אז מפה אותה לטקטיקה או טכניקה מתאימה — לא להיפך.',
      mistakes: 'לערבב בין Tactic (כמו Persistence) לבין Technique או לייחס פעולה רק בגלל שראינו שם של כלי.',
      related: ['Confirmed vs Suspected', 'Detection Engineering', 'Incident Report'],
    },
  },
  {
    id: 'mitre-evidence-based',
    topic: 'MITRE ATT&CK',
    subtopic: 'מבנה MITRE ומתודולוגיית מיפוי',
    difficulty: 'medium',
    type: 'mcq',
    question: 'מתי נכון לסמן טכניקה ב-MITRE ATT&CK כ-"Confirmed" בדוח חקירה?',
    options: [
      'רק כשיש ראיה ישירה שמוכיחה ביצוע בפועל של השיטה',
      'בכל פעם שמופיע שם של כלי תקיפה בתוך קובץ זמני או הערה בלוג',
      'מייד עם פתיחת ההתראה האוטומטית ב-SIEM עוד לפני בדיקת הלוגים',
      'כאשר לקוחות אחרים באותו ענף דיווחו על התנהגות דומה בעבר',
    ],
    option_notes: {
      'בכל פעם שמופיע שם של כלי תקיפה בתוך קובץ זמני או הערה בלוג':
        'אזכור שם או חתימה מעיד לכל היותר על חשד (Suspected) ולא על הרצה מאומתת.',
      'מייד עם פתיחת ההתראה האוטומטית ב-SIEM עוד לפני בדיקת הלוגים':
        'התראת SIEM היא נקודת התחלה בלבד ועלולה להיות False Positive.',
      'כאשר לקוחות אחרים באותו ענף דיווחו על התנהגות דומה בעבר':
        'מודיעין איומים חיצוני אינו מחליף ראיות טכניות מתוך הסביבה הנחקרת.',
    },
    answer: 'רק כשיש ראיה ישירה שמוכיחה ביצוע בפועל של השיטה',
    explanation:
      'Evidence-based mapping דורש להפריד בבירור בין Confirmed (יש לוג/ארטיפקט ישיר שמאמת הרצה) לבין Suspected (סימנים חלקיים הדורשים אימות נוסף).',
  },
  {
    id: 'mitre-confirmed-vs-suspected',
    topic: 'MITRE ATT&CK',
    subtopic: 'מבנה MITRE ומתודולוגיית מיפוי',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Confirmed vs. Suspected Techniques בדוח CDSA',
    answer: 'Confirmed מגובה בראיה ישירה, ו-Suspected מבוסס על אינדיקציות עקיפות או טלמטריה חסרה',
    explanation:
      'דיוק זה שומר על אמינות האנליסט: לדוגמה, יצירת ארכיון ZIP לבדה היא אינדיקציה לאיסוף (Collection), ולא הוכחה ודאית לגניבת מידע (Exfiltration) אם אין ראיית רשת יוצאת.',
  },
  {
    id: 'mitre-tactic-initial-exec',
    topic: 'MITRE ATT&CK',
    subtopic: 'טקטיקות ליבה בחקירת SOC',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Initial Access ו-Execution (טקטיקות ליבה)',
    answer: 'Initial Access עוסקת בכניסה הראשונית לרשת, ו-Execution בהרצת הקוד הראשוני בתחנה',
    explanation:
      'דוגמאות שכיחות בחקירות SOC: כניסה דרך מסמך Office זדוני עם מאקרו או קובץ מצורף (Spearphishing), שמובילה להפעלת מעטפת פקודה או סקריפט PowerShell.',
  },
  {
    id: 'mitre-tactic-persist-privesc',
    topic: 'MITRE ATT&CK',
    subtopic: 'טקטיקות ליבה בחקירת SOC',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Persistence ו-Privilege Escalation (טקטיקות ליבה)',
    answer: 'Persistence שומרת גישה לאחר אתחול, ו-Privilege Escalation מעלה רמת הרשאות',
    explanation:
      'התמדה מושגת לעיתים דרך שירותים, משימות מתוזמנות או מפתחות Registry Run; העלאת הרשאות כוללת מעקפי UAC, ניצול הרשאות שירותים או צירוף חשבון לקבוצה רגישה.',
  },
  {
    id: 'mitre-tactic-evasion-cred',
    topic: 'MITRE ATT&CK',
    subtopic: 'טקטיקות ליבה בחקירת SOC',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Defense Evasion ו-Credential Access (טקטיקות ליבה)',
    answer: 'Defense Evasion מסווה פעילות מפני גילוי, ו-Credential Access עוסקת בהשגת סיסמאות או אסימונים',
    explanation:
      'הסתרת פעילות כוללת קידוד (Base64/XOR), התחזות שמות קבצים וניצול LOLBins (כמו rundll32). גישה לזהויות כוללת פגיעה ב-LSASS, מתקפות Kerberos (כגון Kerberoasting) ושכפול AD חריג.',
  },
  {
    id: 'mitre-tactic-disc-lat',
    topic: 'MITRE ATT&CK',
    subtopic: 'טקטיקות ליבה בחקירת SOC',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Discovery ו-Lateral Movement (טקטיקות ליבה)',
    answer: 'Discovery ממפה את הסביבה והזהויות, ו-Lateral Movement עוברת מתחנה לשרתים אחרים',
    explanation:
      'לאחר נחיתה בתחנה, שלבי מיפוי בוחנים חשבונות, קבוצות ושירותים ב-AD. התנועה הרוחבית נעשית לעיתים עם חשבונות לגיטימיים דרך RDP, WMI או שיתופי SMB מנהליים.',
  },
  {
    id: 'mitre-tactic-coll-c2',
    topic: 'MITRE ATT&CK',
    subtopic: 'טקטיקות ליבה בחקירת SOC',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Collection, Exfiltration ו-Command and Control (C2)',
    answer: 'איסוף ואריזת מידע רגיש, הוצאתו מחוץ לארגון, וערוץ פיקוד ושליטה מול שרת חיצוני',
    explanation:
      'בחקירה חייבים להפריד ביניהם: תקשורת C2 מחזורית (כגון מעל HTTP/HTTPS) אינה מוכיחה לבדה שהוצא מידע, ואריזת קבצים מקומית אינה מוכיחה לבדה שליחה החוצה.',
  },
  {
    id: 'mitre-obfuscation-concept',
    topic: 'MITRE ATT&CK',
    subtopic: 'טקטיקות ליבה בחקירת SOC',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Obfuscated Code: ההבדל בין Base64 ל-XOR בניתוח SOC',
    answer: 'Base64 הוא קידוד סטנדרטי ללא מפתח, ו-XOR משתמש במפתח כדי לטשטש תוכן או shellcode',
    explanation:
      'כאשר נתקלים במחרוזת ארוכה ולא קריאה בפקודות או סקריפטים, מפענחים אותה בסביבה בטוחה (כגון CyberChef) ולא מריצים אותה כדי להבין מה מטרתה.',
  },
  {
    id: 'mitre-mapping-mcq',
    topic: 'MITRE ATT&CK',
    subtopic: 'טקטיקות ליבה בחקירת SOC',
    difficulty: 'medium',
    type: 'mcq',
    question: 'יצירת שירות Windows חדש שמוגדר ל-Automatic כדי לחזור לאחר אתחול מתאימה לטקטיקה:',
    options: [
      'Persistence',
      'Reconnaissance לפני כניסה ראשונית לרשת הארגונית',
      'Exfiltration של קובצי מסמכים לשרת אחסון חיצוני',
      'Initial Access דרך תיבת דוא״ל או אתר פישינג ציבורי',
    ],
    option_notes: {
      'Reconnaissance לפני כניסה ראשונית לרשת הארגונית':
        'סיור מתרחש מחוץ לארגון לפני החדירה; יצירת שירות פנימי היא שלב לאחר קבלת גישה.',
      'Exfiltration של קובצי מסמכים לשרת אחסון חיצוני':
        'הוצאת מידע דורשת ראיה להעברת נתונים החוצה מהרשת.',
      'Initial Access דרך תיבת דוא״ל או אתר פישינג ציבורי':
        'כניסה ראשונית מתארת את אופן החדירה הראשון ולא את שמירת הגישה לאחריה.',
    },
    answer: 'Persistence',
    explanation:
      'הטקטיקה שמייצגת שמירה על אחיזה במערכת גם לאחר הפעלה מחדש היא Persistence (ולעיתים גם Privilege Escalation אם השירות רץ תחת SYSTEM).',
  },
  {
    id: 'mitre-tactic-order-mcq',
    topic: 'MITRE ATT&CK',
    subtopic: 'טקטיקות ליבה בחקירת SOC',
    difficulty: 'easy',
    type: 'mcq',
    question: 'לפי סדר שלבים טיפוסי של תקיפה, איזו טקטיקה מגיעה לרוב מיד לאחר Initial Access?',
    options: [
      'Execution',
      'Impact של השבתה והצפנת כל השרתים בארגון',
      'Exfiltration של כל מסד הנתונים אל ענן חיצוני',
      'Resource Development של רכישת דומיינים לפני המתקפה',
    ],
    option_notes: {
      'Impact של השבתה והצפנת כל השרתים בארגון':
        'השפעה הרסנית מגיעה לרוב בסוף שרשרת התקיפה, לא מיד לאחר הכניסה.',
      'Exfiltration של כל מסד הנתונים אל ענן חיצוני':
        'הוצאת מידע קורית רק לאחר ביסוס, הרשאות, מיפוי ואיסוף נתונים.',
      'Resource Development של רכישת דומיינים לפני המתקפה':
        'פיתוח משאבים הוא שלב הכנה מוקדם שקודם ל-Initial Access.',
    },
    answer: 'Execution',
    explanation:
      'לאחר שהתוקף השיג גישה ראשונית (למשל קובץ שהתקבל במייל), השלב המיידי הבא הוא הרצת קוד (Execution) על מנת להמשיך לשלבי התמדה, העלאת הרשאות ומיפוי.',
  },

  // === Detection Engineering ===
  {
    id: 'det-baselines-anomaly',
    topic: 'Detection Engineering',
    subtopic: 'Baselines, אנומליות והפחתת FP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Detection Baselines ו-Anomaly Detection',
    answer: 'בניית תמונת מצב של פעילות שגרתית כדי לזהות חריגות אמיתיות ולא לרדוף אחר רעש',
    explanation:
      'לפני שכותבים כלל התראה על הרצת PowerShell, שימוש ב-WMI או בקשות Kerberos, צריך לדעת אילו מחשבים וחשבונות ניהול עושים זאת באופן לגיטימי ויומיומי (Baseline).',
    details: {
      definition: 'השוואת פעילות חדשה מול היסטוריית הסביבה (Historical Activity Comparison) לצמצום התראות שווא.',
      investigate: 'בחן תדירות, שעות פעילות, תהליכי אב וחשבונות שירות קבועים לאורך 14–30 יום.',
      tools: 'Splunk stats/baseline lookups, KQL timechart, SIEM dashboards',
      mistakes: 'לכתוב כלל קשיח מדי שמציף את ה-SOC ב-Alert Fatigue או כללי מדי שמפספס תוקף (False Negative).',
    },
  },
  {
    id: 'det-fp-reduction',
    topic: 'Detection Engineering',
    subtopic: 'Baselines, אנומליות והפחתת FP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'שיטות מרכזיות להפחתת False Positives (FP Reduction)',
    answer: 'הוספת הקשר (תהליך אב, חשבון, נתיב), ספים חכמים, החרגות מדויקות ותעדוף לפי סיכון',
    explanation:
      'החרגה גורפת של שם קובץ מסוכנת ועלולה ליצור Blind Spot. עדיף להחריג שילוב צר ומדויק (כמו נתיב חתום + תהליך אב תקין + חשבון שירות מאושר) ולבדוק את החוק תקופתית.',
  },
  {
    id: 'det-count-vs-unique',
    topic: 'Detection Engineering',
    subtopic: 'Baselines, אנומליות והפחתת FP',
    difficulty: 'medium',
    type: 'mcq',
    question: 'למה לעיתים חשוב יותר למדוד Unique Processes / Sessions מאשר ספירת אירועים (Event Count)?',
    options: [
      'אירוע יחיד עלול להירשם כפול ולייצר רושם מוטעה',
      'ספירת אירועים אינה נתמכת במערכות Splunk או Elastic המודרניות',
      'מזהה Unique Process מוחק אוטומטית את כל התראות השווא ב-SIEM',
      'אירועים כפולים נוצרים תמיד רק על ידי תוכנת האנטי-וירוס של השרת',
    ],
    option_notes: {
      'ספירת אירועים אינה נתמכת במערכות Splunk או Elastic המודרניות':
        'ספירה (stats count) נתמכת תמיד; השאלה היא כיצד מפרשים אותה נכון.',
      'מזהה Unique Process מוחק אוטומטית את כל התראות השווא ב-SIEM':
        'ספירה ייחודית (dc) מודדת היקף אמיתי אך אינה מוחקת התראות אוטומטית.',
      'אירועים כפולים נוצרים תמיד רק על ידי תוכנת האנטי-וירוס של השרת':
        'כפילויות נגרמות משינויי פורוורדר, חיבורים חוזרים או שלבי אימות מרובים ב-Windows.',
    },
    answer: 'אירוע יחיד עלול להירשם כפול ולייצר רושם מוטעה',
    explanation:
      'אותה פעילות או אותו תהליך יכולים להפיק עשרות שורות לוג. שימוש ב-distinct count (כמו dc(ProcessGuid) או dc(TargetUserName)) נותן תמונה מדויקת של היקף הפעולה בפועל.',
  },
  {
    id: 'det-logging-gaps',
    topic: 'Detection Engineering',
    subtopic: 'Baselines, אנומליות והפחתת FP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Identifying Logging Gaps / Missing Telemetry',
    answer: 'איתור תחנות, מקורות לוג או שדות שחסרים במערכת הניטור ועלולים להסתיר תקיפה',
    explanation:
      'כשחיפוש חוזר ללא תוצאות, השאלה הראשונה של מהנדס זיהוי ואנליסט SOC היא: "האם המערכת באמת שקטה, או שפשוט אין לנו לוגים מהתחנה/הסוג הזה?"',
  },
  {
    id: 'det-dcsync-concept',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'עקרון הזיהוי ההגנתי של DCSync (שכפול AD חריג)',
    answer: 'זיהוי בקשות הרשאת Replication מכל חשבון או שרת שאינו Domain Controller מוכר',
    explanation:
      'שכפול בין שרתי DC הוא פעולה תקינה ושוטפת. לכן כלל זיהוי איכותי בוחן אירועי גישה לאובייקט (4662) של זכויות שכפול תוך החרגה מדויקת של חשבונות מחשב של שרתי ה-DC המורשים.',
    details: {
      definition: 'גישה הגנתית ממוקדת להפרדה בין Active Directory Replication תקין לפעילות חשודה.',
      investigate: 'אמת אם חשבון המקור שייך ל-DC מאושר, ובדוק גם שינויים קודמים ב-ACL והרשאות דלגציה.',
      tools: 'SIEM correlation rules, Windows Security logs, AD ACL Auditing',
      mitre: 'Credential Access',
      mistakes: 'לסגור התראה על שכפול רק כי היא הגיעה מחשבון שירות או מנהל IT בלי לאמת מול צוות התשתיות.',
    },
  },
  {
    id: 'det-kerberoast-concept',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'עקרון הזיהוי של Kerberoasting ו-RC4 Ticket Bursts',
    answer: 'איתור קפיצה בבקשות Service Ticket חריגות עם הצפנה חלשה (RC4) מחשבון משתמש בודד',
    explanation:
      'בסביבות מודרניות רוב בקשות Kerberos משתמשות ב-AES256. זיהוי התנהגותי משלב מעקב אחר מספר רב של שירותים ייחודיים שנדרשו תוך זמן קצר והצלבה להצפנה חלשה.',
  },
  {
    id: 'det-lat-movement-concept',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'אסטרטגיית זיהוי לתנועה רוחבית (RDP / WMI / Explicit Credentials)',
    answer: 'חיבור בין שימוש חריג באישורים מפורשים, התחברויות רשת והרצת תהליכים מרוחקים בין תחנות',
    explanation:
      'תחנת קצה של עובד רגיל כמעט אף פעם לא פונה ב-RDP או WMI לעשרות תחנות אחרות. זיהוי יעיל מצליב מקור, יעד, חשבון ותהליך מרוחק (כגון WmiPrvSE.exe) מול ה-Baseline של הסביבה.',
  },
  {
    id: 'det-beacon-hunting',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'זיהוי Beaconing ותעבורת DNS חשודה',
    answer: 'חיפוש מרווחי זמן קבועים (נפילת שונות נמוכה) בחיבורים יוצאים ושאילתות DNS חריגות',
    explanation:
      'תעבורת C2 נוטה להיות מחזורית ודלילת-נפח לעומת גלישה אנושית אקראית. כדי להפחית FP, מחריגים עדכונים אוטומטיים ושירותי ענן/טלמטריה מוכרים.',
  },
  {
    id: 'det-hunting-pivots',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Threat Hunting בעזרת Hashes, IPs, Paths ו-Accounts',
    answer: 'סריקה פרואקטיבית לאחור בכל הארגון כדי לבדוק היכן עוד הופיעו מזהי אירוע (IoCs)',
    explanation:
      'כשמגלים חשבון חשוד, נתיב או Hash בתחנה אחת, משתמשים בהם לציד רוחבי (Scoping) בכל שאר התחנות כדי לגלות אם האירוע התפשט.',
  },
  {
    id: 'det-service-group-mcq',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'medium',
    type: 'mcq',
    question: 'איזה מאפיין הופך כלל זיהוי של התקנת שירות חדש למדויק יותר ומפחית התראות שווא?',
    options: [
      'קורלציה של ImagePath חריג או פקודת סקריפט בהרשאת SYSTEM',
      'שליחת התראה קריטית על כל עדכון של Microsoft Defender בכל המחשבים',
      'חסימה של שירותים רק אם השם שלהם מתחיל באות האנגלית S או M',
      'בדיקת ההתראה פעם בחודש בלבד ללא התייחסות למשתמש שהתקין את השירות',
    ],
    option_notes: {
      'שליחת התראה קריטית על כל עדכון של Microsoft Defender בכל המחשבים':
        'פעילות שוטפת זו תגרום להצפת התראות (Alert Fatigue) ללא ערך אבטחתי.',
      'חסימה של שירותים רק אם השם שלהם מתחיל באות האנגלית S או M':
        'האות הראשונה בשם השירות אינה מעידה על לגיטימיות או זדוניות.',
      'בדיקת ההתראה פעם בחודש בלבד ללא התייחסות למשתמש שהתקין את השירות':
        'זמן תגובה של חודש מאוחר מדי לאירוע התמדה והתעלמות מזהות המתקין פוגעת בחקירה.',
    },
    answer: 'קורלציה של ImagePath חריג או פקודת סקריפט בהרשאת SYSTEM',
    explanation:
      'שירותי מערכת ותוכנות לגיטימיות מתקינים שירותים בקביעות. הדגל האדום הוא נתיב לא שגרתי (כמו Temp/ProgramData) או שורת פקודה הכוללת מעטפות כמו cmd/powershell.',
  },
  {
    id: 'det-historical-comp',
    topic: 'Detection Engineering',
    subtopic: 'Baselines, אנומליות והפחתת FP',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Historical Activity Comparison (בחקירת אנומליה)',
    answer: 'השוואת פעילות ההווה של משתמש או תחנה להתנהגות שלהם בשבועות האחרונים',
    explanation:
      'פקודה שעלולה להיראות חריגה בארגון כולו יכולה להיות שגרתית לחשבון צוות DevOps. השוואה היסטורית עונה מיד על השאלה "האם ראינו את זה כאן פעם?"',
  },
];
