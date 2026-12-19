import type { GuidedPath } from '../types';

export const GUIDED_PATHS: GuidedPath[] = [
  {
    id: 'path-kerberoasting-root',
    title: 'Active Directory, Kerberos ו-Kerberoasting — מהשורש לענפים',
    subtitle:
      'מסלול הדרגתי מאפס: מה זה AD ו-DC, איך באמת עובדים כרטיסי Kerberos (KDC, TGT, TGS) מול NTLM, מה זה Rubeus, ואיך מזהים ומונעים Kerberoasting בריאיון SOC.',
    roadmap: 'AD → NTLM vs Kerberos → KDC → TGT → TGS & SPN → Kerberoasting → Rubeus → זיהוי והגנה',
    estimatedMinutes: 6,
    cards: [
      {
        id: 'gp-kerb-01',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 1: מה זה Active Directory (AD) ומה תפקיד ה-Domain Controller (DC)?',
        answer: 'מסד הנתונים המרכזי של הרשת הארגונית שמנהל זהויות, מחשבים והרשאות',
        explanation:
          'Active Directory מאחסן את כל חשבונות המשתמשים, המחשבים, הקבוצות ומדיניות האבטחה (GPO) בארגון Windows. השרת שמריץ את ה-AD נקרא Domain Controller (DC): בכל פעם שעובד מתחבר למחשב או פותח תיקיית רשת, ה-DC הוא זה שבודק את זהותו וקובע לאילו שרתים מותר לו לגשת.',
      },
      {
        id: 'gp-kerb-02',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 2 (שאלת ריאיון): מה ההבדל בין NTLM לבין Kerberos?',
        answer: 'Kerberos מנפיק ״כרטיס״ זמני וחתום מה-DC, בעוד NTLM משתמש באתגר-תגובה ישן',
        explanation:
          'ב-Kerberos (פורט 88), במקום שהמשתמש ישלח סיסמה לכל שרת, ה-DC מנפיק לו קובץ מוצפן וזמני (לרוב ל-10 שעות) שנקרא Ticket (״כרטיס כניסה״) שמוכיח את זהותו, וגם השרת מוכיח את זהותו חזרה (אימות הדדי). ב-NTLM אין כרטיסים: השרת שולח מספר אקראי (Challenge) והלקוח מצפין אותו עם ה-Hash של הסיסמה (Response) — שיטה ישנה שפגיעה ל-Pass-the-Hash ו-NTLM Relay.',
      },
      {
        id: 'gp-kerb-03',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 3: מה זה KDC (Key Distribution Center) ומהם AS ו-TGS?',
        answer: 'מנוע האימות בתוך ה-DC שמתפצל לשניים: כניסה ראשונית (AS) וכרטיסי שירות (TGS)',
        explanation:
          'ה-KDC הוא שירות מרכזי שרץ על גבי ה-Domain Controller ואחראי לחלק כרטיסי Kerberos. הוא מורכב משני רכיבים: ה-AS (Authentication Service) שבודק את הסיסמה שלך פעם אחת בתחילת היום, וה-TGS (Ticket Granting Service) שמאשר בהמשך כרטיסים לשירותים ספציפיים כמו שרת קבצים או בסיס נתונים.',
      },
      {
        id: 'gp-kerb-04',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 4: מה זה TGT (Ticket Granting Ticket)?',
        answer: 'אישור הכניסה הראשוני מה-KDC שמאפשר לבקש גישה לשרתים בלי להקליד סיסמה שוב',
        explanation:
          'תחשוב על TGT כמו על צמיד כניסה בפסטיבל: כשאתה מתחבר למחשב בבוקר, ה-AS בודק את הסיסמה שלך (אירוע Event 4768) ומחזיר לך TGT — קובץ מוצפן במפתח סודי שרק ה-KDC מכיר (מפתח חשבון krbtgt). כל עוד הצמיד בתוקף, המחשב שלך מציג אותו אוטומטית כדי לבקש גישה לשירותים אחרים.',
      },
      {
        id: 'gp-kerb-05',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 5: מה זה Service Ticket (TGS) ומה זה SPN?',
        answer: 'כרטיס גישה ספציפי לשירות יעד (כמו SQL), המזוהה לפי שם השירות הרשום (SPN)',
        explanation:
          'SPN (Service Principal Name) הוא מזהה ייחודי ב-AD שמקשר בין שירות לבין החשבון שמריץ אותו (למשל MSSQLSvc/db01). כשאתה ניגש לשרת SQL, המחשב שולח את ה-TGT ל-KDC ומקבל בתמורה Service Ticket (מתועד ב-Event 4769) — קובץ שמוצפן ב-Hash של סיסמת חשבון השירות, כדי ששרת ה-SQL יפתח אותו בעצמו ויאמין לך בלי לשאול את ה-DC.',
      },
      {
        id: 'gp-kerb-06',
        topic: 'Active Directory Attacks',
        type: 'mcq',
        question: 'שלב 6 (בדיקת הבנה לריאיון): מהו סדר השלבים הנכון כשמשתמש ניגש לשרת קבצים ב-Kerberos?',
        options: [
          'אימות מול AS לקבלת TGT (4768) ← בקשת Service Ticket (4769) ← גישה לשרת',
          'פנייה לשרת הקבצים ← בקשת TGT משרת הקבצים ← אישור מול שרת ה-DNS',
          'בקשת Service Ticket (4769) ← קבלת TGT (4768) ← שליחת הסיסמה לשרת',
          'שליחת NTLM Hash ל-DC ← קבלת תעודת SSL ← גישה ישירה לתיקיית SYSVOL',
        ],
        answer:
          'אימות מול AS לקבלת TGT (4768) ← בקשת Service Ticket (4769) ← גישה לשרת',
        explanation:
          'קודם המשתמש מזדהה מול ה-AS ומקבל TGT (אירוע 4768). לאחר מכן, כשהוא פונה לשרת הקבצים, המחשב מציג את ה-TGT ל-TGS ומקבל Service Ticket לשירות הקבצים (אירוע 4769), ורק אותו הוא מוסר לשרת היעד.',
      },
      {
        id: 'gp-kerb-07',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 7: מהי מתקפת Kerberoasting ולמה כל משתמש רגיל בדומיין יכול לבצע אותה?',
        answer: 'שליפת כרטיסי Service Ticket של חשבונות שירות כדי לפצח את הסיסמה שלהם אופליין',
        explanation:
          'לכל משתמש רגיל ב-AD מותר לבקש Service Ticket עבור כל SPN קיים. מכיוון שהכרטיס שמתקבל מוצפן באמצעות ה-Hash של סיסמת חשבון השירות, התוקף שומר את הכרטיס במחשב שלו ומנסה לפצח אותו אופליין (Brute Force מקומי) — בלי לשלוח אף ניסיון כושל ל-DC ובלי להקפיץ התראות נעילת חשבון.',
      },
      {
        id: 'gp-kerb-08',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 8: מה זה Rubeus בעולם ה-Active Directory?',
        answer: 'כלי C# מוכר לבדיקה וניצול של כרטיסי Kerberos (כגון בקשת TGS ל-Kerberoasting)',
        explanation:
          'Rubeus הוא כלי מרכזי שבו משתמשים בודקי חדירה ותוקפים כדי לתקשר ישירות עם פרוטוקול Kerberos: לאתר חשבונות עם SPN, לבקש עבורם כרטיסי TGS (לעיתים תוך דרישת הצפנה חלשה), או לנהל כרטיסים בזיכרון. כאנליסט SOC תזהה אותו לפי זינוק חריג של אירועי 4769 עם RC4 והרצת תהליך חשוד (Sysmon ID 1).',
      },
      {
        id: 'gp-kerb-09',
        topic: 'Active Directory Attacks',
        type: 'mcq',
        question: 'שלב 9 (שאלת ריאיון קלאסית): איך מזהים Kerberoasting בלוגים של Windows?',
        code_snippet: 'EventCode=4769 TicketEncryptionType="0x17" ServiceName!="*$"',
        options: [
          'Event 4769 עם הצפנת RC4 (0x17) לחשבון שירות ללא $',
          'Event 4625 עם קוד שגיאה 0xC000006A מאותה כתובת IP',
          'Event 4768 עם הצפנת AES256 (0x12) עבור חשבון מכונה',
          'Event 4624 עם Logon Type 2 מתחנה מקומית אל שרת ה-DC',
        ],
        answer:
          'Event 4769 עם הצפנת RC4 (0x17) לחשבון שירות ללא $',
        explanation:
          'חשבונות מחשב (שמסתיימים בסימן $) מחזיקים סיסמה אקראית של 120 תווים שמתחלפת אוטומטית ולכן בלתי אפשרי לפצח אותם. תוקפים מכוונים לחשבונות שירות אנושיים (ללא $) ומבקשים הצפנת RC4 (קוד 0x17) כי היא מהירה בהרבה לפיצוח אופליין לעומת AES.',
      },
      {
        id: 'gp-kerb-10',
        topic: 'Active Directory Attacks',
        type: 'mcq',
        question: 'שלב 10 (שאלת ריאיון מסכמת): מהי הדרך הטובה ביותר להגן על הארגון מפני Kerberoasting?',
        options: [
          'שימוש ב-gMSA, סיסמאות ארוכות והעדפת AES על RC4',
          'הגבלת התחברות מקומית ב-Logon Type 2 לשרתי קבצים',
          'ביטול מוחלט של אימות Kerberos ומעבר מלא לפרוטוקול NTLM',
          'הוספת כל חשבונות השירות לקבוצת Protected Users בלבד',
        ],
        answer:
          'שימוש ב-gMSA, סיסמאות ארוכות והעדפת AES על RC4',
        explanation:
          'חשבונות gMSA (Group Managed Service Accounts) מנוהלים על ידי Windows ומחליפים לעצמם סיסמה אקראית של 120 תווים אוטומטית — כך שפיצוח אופליין חסר סיכוי. בנוסף, חובה להגדיר סיסמאות של 25+ תווים לחשבונות שירות רגילים ולאכוף הצפנת AES במקום RC4.',
      },
    ],
  },
  {
    id: 'path-phishing-to-c2',
    title: 'מפישינג ומאקרו עד C2 ותגובה לאירוע',
    subtitle:
      'איך שרשרת פריצה טיפוסית נראית בעיני SOC Tier 1: ממייל פישינג וקובץ אופיס, דרך LOLBins ו-Persistence, ועד תקשורת C2 וצעדי הבלימה בריאיון.',
    roadmap: 'Phishing → Macro (winword) → LOLBins → Persistence → C2 Beaconing → לוגים → Containment',
    estimatedMinutes: 5,
    cards: [
      {
        id: 'gp-phish-01',
        topic: 'SOC Workflow & Reporting',
        type: 'flashcard',
        question: 'שלב 1: מהו Spearphishing בהקשר של Initial Access?',
        answer: 'מייל פישינג ממוקד ותפור אישית להשגת דריסת רגל ראשונה בארגון (Initial Access)',
        explanation:
          'בניגוד למייל ספאם המוני, ב-Spearphishing התוקף לומד את הארגון ושולח הודעה מותאמת לתפקיד הנמען (למשל "חשבונית דחופה" למנהלת חשבונות) עם קובץ מצורף או קישור זדוני, במטרה לפתוח ערוץ גישה ראשוני לתוך הרשת הפנימית.',
      },
      {
        id: 'gp-phish-02',
        topic: 'DFIR & Velociraptor',
        type: 'flashcard',
        question: 'שלב 2: למה winword.exe שמפעיל powershell.exe הוא דגל אדום מובהק?',
        answer: 'תוכנת אופיס לעולם לא אמורה לפתוח מפרש פקודות — סימן למאקרו זדוני בקובץ',
        explanation:
          'בקובצי Word/Excel ניתן להטמיע סקריפטים אוטומטיים (Macros) שרצים כשהמשתמש לוחץ "Enable Content". בלוגים של יצירת תהליכים (Sysmon ID 1 / Event 4688) בודקים את עץ האב-בן (Parent-Child): מעבד תמלילים לא צריך להפעיל cmd.exe, powershell.exe או mshta.exe.',
      },
      {
        id: 'gp-phish-03',
        topic: 'DFIR & Velociraptor',
        type: 'flashcard',
        question: 'שלב 3: מהם LOLBins (Living off the Land Binaries) ולמה תוקפים אוהבים אותם?',
        answer: 'כלי מערכת לגיטימיים שמותקנים מראש ב-Windows ומשמשים תוקפים להרצת קוד והורדות',
        explanation:
          'במקום להוריד כלי פריצה חדש שייחסם מיד על ידי האנטי-וירוס, התוקף משתמש בכלים חתומים של Microsoft שכבר נמצאים במחשב — כמו certutil.exe להורדת קבצים, rundll32.exe להרצת DLL או mshta.exe להרצת סקריפט מרחוק — וכך מתמזג בפעילות השגרתית.',
      },
      {
        id: 'gp-phish-04',
        topic: 'DFIR & Velociraptor',
        type: 'flashcard',
        question: 'שלב 4: מהם 3 מנגנוני ה-Persistence הנפוצים ביותר ב-Windows?',
        answer: 'מפתחות Run ברג׳יסטרי, משימות מתוזמנות (4698), ושירותים חדשים (7045)',
        explanation:
          'Persistence הוא האופן שבו התוקף מבטיח שהגישה שלו לא תיעלם כשהמחשב יעבור אתחול (Restart). הוא מוסיף פקודת הפעלה במפתח Registry Run (מתועד ב-Sysmon 13), יוצר Scheduled Task שרץ בכל התחברות (Event 4698), או מתקין Service ברקע (Event 7045 / 4697).',
      },
      {
        id: 'gp-phish-05',
        topic: 'Network & Responder',
        type: 'flashcard',
        question: 'שלב 5: מה זה C2 Beaconing ומה זה Jitter?',
        answer: 'תקשורת תקופתית שהנוזקה יוזמת מול שרת השליטה של התוקף, עם סטייה אקראית בזמנים',
        explanation:
          'C2 (Command & Control) הוא השרת שממנו התוקף שולח פקודות. הנוזקה "דופקת על הדלת" (Beaconing) כל כמה שניות בבקשות HTTP/HTTPS קטנות. כדי שלא נזהה מרווח מדויק בגרף (למשל בדיוק כל 60.0 שניות), התוקף מוסיף Jitter — סטייה אקראית של ±15% בין פנייה לפנייה.',
      },
      {
        id: 'gp-phish-06',
        topic: 'Windows Event IDs & Sysmon',
        type: 'mcq',
        question: 'שלב 6 (שאלת ריאיון): איזה שילוב של Sysmon Event IDs סוגר לנו את התמונה מהרצת המאקרו עד הפנייה החוצה?',
        options: [
          'Sysmon ID 1 (תהליך), ID 11 (קובץ), ID 22 (DNS) ו-ID 3 (רשת)',
          'Sysmon ID 2 (זמן קובץ), ID 6 (דרייבר), ID 12 (רג׳יסטרי) ו-ID 14',
          'Event ID 4624 (התחברות), 4634 (התנתקות) ו-4672 (הרשאות)',
          'Sysmon ID 15 (זרם חלופי), ID 17 (Pipe) ו-ID 23 (מחיקת קובץ)',
        ],
        answer:
          'Sysmon ID 1 (תהליך), ID 11 (קובץ), ID 22 (DNS) ו-ID 3 (רשת)',
        explanation:
          'ארבעת האירועים האלו מספרים את הסיפור המלא: Sysmon 1 מתעד מי הריץ איזה תהליך (winword -> powershell), Sysmon 11 מראה אילו קבצים נכתבו לדיסק, Sysmon 22 חושף לאיזה שם דומיין התהליך פנה, ו-Sysmon 3 מתעד את החיבור ל-IP החיצוני והפורט.',
      },
      {
        id: 'gp-phish-07',
        topic: 'SOC Workflow & Reporting',
        type: 'mcq',
        question: 'שלב 7: בניתוח האירוע, מה נחשב Observation (תצפית) ולא Conclusion (מסקנה)?',
        options: [
          'ב-UTC 14:22, winword.exe הפעיל powershell.exe שפנה ל-192.0.2.45:443',
          'התוקף שלח פישינג מתוחכם כדי לגנוב סיסמאות ולהתבסס בארגון',
          'מדובר בתקיפת כופרה מתוכננת שחדרה דרך תיבת המייל של ההנהלה',
          'המשתמש פתח קובץ זדוני עקב מחדל אבטחה וחוסר מודעות בארגון',
        ],
        answer:
          'ב-UTC 14:22, winword.exe הפעיל powershell.exe שפנה ל-192.0.2.45:443',
        explanation:
          'בדוח אבטחה ובשיחה עם מנהלים מבדילים בין עובדות יבשות לפרשנות: Observation מתאר אך ורק מה הופיע בלוג ובאילו שעות (ב-UTC), בלי להניח מי התוקף או מה הייתה כוונתו.',
      },
      {
        id: 'gp-phish-08',
        topic: 'SOC Workflow & Reporting',
        type: 'mcq',
        question: 'שלב 8 (שאלת ריאיון): אימתת שזה True Positive. מהם צעדי ה-Containment וה-Remediation המיידיים?',
        options: [
          'בידוד התחנה ב-EDR, איפוס סיסמה ו-Tokens, וחסימת IOCs בפרמטר',
          'אתחול שרת האימייל הארגוני ומחיקת ההתראות הדומות מה-SIEM',
          'שדרוג גרסת האופיס בתחנה והרצת סריקת דיסק מלאה לפני בדיקה',
          'ניתוק כל תחנות המחלקה מהחשמל והמתנה להנחיות מצוות התשתיות',
        ],
        answer:
          'בידוד התחנה ב-EDR, איפוס סיסמה ו-Tokens, וחסימת IOCs בפרמטר',
        explanation:
          'סדר הפעולות הנכון לבלימה (Containment): קודם מבודדים את התחנה מהרשת דרך ה-EDR כדי לעצור תקשורת C2 ותנועה רוחבית; במקביל מאפסים סיסמה ומבטלים סשנים (Tokens) למשתמש, חוסמים את כתובת ה-IP/דומיין ב-Firewall, ומחפשים את אותם מזהים (Scoping) בתחנות אחרות.',
      },
    ],
  },
  {
    id: 'path-creds-lateral',
    title: 'גניבת הרשאות ותנועה רוחבית (LSASS → PtH → Lateral Movement)',
    subtitle:
      'איך תוקף עובר מתחנה רגילה להשתלטות על תחנות אחרות ועל ה-Domain Controller, ואיך אנליסט SOC מזהה ועוצר כל שלב בדרך.',
    roadmap: 'lsass.exe → NTLM Hash → Credential Dump (Sysmon 10) → Pass-the-Hash → Lateral Movement → DCSync',
    estimatedMinutes: 5,
    cards: [
      {
        id: 'gp-cred-01',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 1: מה זה תהליך lsass.exe ולמה תוקפים מכוונים אליו?',
        answer: 'תהליך הליבה של Windows שמאמת משתמשים ושומר Hashes וכרטיסים בזיכרון (RAM)',
        explanation:
          'תהליך lsass.exe (Local Security Authority Subsystem Service) אחראי על אכיפת האבטחה והאימות במחשב. כדי שהמשתמש יוכל לגשת למשאבים בלי להקליד סיסמה מחדש (SSO), ה-LSASS מחזיק בזיכרון העבודה (RAM) את ה-NTLM Hashes וכרטיסי Kerberos של כל מי שמחובר למכונה.',
      },
      {
        id: 'gp-cred-02',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 2 (שאלת ריאיון): מה ההבדל בין סיסמה בטקסט גלוי לבין NTLM Hash?',
        answer: 'NTLM Hash הוא ייצוג חד-כיווני (MD4) של הסיסמה שמספיק בפני עצמו להתחברות ברשת',
        explanation:
          'Windows לא שומר סיסמאות כטקסט קריא אלא מעביר אותן פונקציית גיבוב חד-כיוונית (MD4 של הסיסמה בקידוד UTF-16LE) שנקראת NTLM Hash. הבעיה היא שבפרוטוקול NTLM, שרת היעד מסתפק בהוכחה שהמתחבר יודע את ה-Hash עצמו — כך שגניבת ה-Hash שקולה לגניבת הסיסמה.',
      },
      {
        id: 'gp-cred-03',
        topic: 'Windows Event IDs & Sysmon',
        type: 'flashcard',
        question: 'שלב 3: איך מזהים ניסיון קריאת זיכרון מ-lsass.exe (Credential Dumping)?',
        answer: 'Sysmon Event ID 10 (ProcessAccess) כאשר תהליך חריג ניגש לזיכרון של lsass.exe',
        explanation:
          'מלבד תהליכי מערכת לגיטימיים ואנטי-וירוס, אף תוכנה לא אמורה לפתוח את הזיכרון של lsass.exe ולקרוא אותו. כשכלי כמו Mimikatz או Task Manager מבצע Dump לזיכרון LSASS, נרשם Sysmon ID 10 שמציג את תהליך התוקף (SourceImage) ואת רמת הגישה (GrantedAccess).',
      },
      {
        id: 'gp-cred-04',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 4: מה זה Pass-the-Hash (PtH)?',
        answer: 'התחברות מרוחקת למכונות אחרות ברשת באמצעות NTLM Hash גנוב בלי לדעת את הסיסמה',
        explanation:
          'מרגע שלתוקף יש את ה-NTLM Hash של משתמש בעל הרשאות מנהל, הוא לא מבזבז זמן על פיצוח הסיסמה המקורית. הוא מזריק את ה-Hash לכלי תקיפה שמתחבר ישירות דרך SMB (פורט 445) או WinRM לשרתים אחרים ברשת ומריץ עליהם פקודות.',
      },
      {
        id: 'gp-cred-05',
        topic: 'Windows Event IDs & Sysmon',
        type: 'mcq',
        question: 'שלב 5 (שאלת ריאיון חובה): באילו Logon Types של Event 4624 נזהה תנועה רוחבית (PtH / SMB / RDP)?',
        options: [
          'Logon Type 3 (רשת), Type 9 (NewCredentials) ו-Type 10 (RDP)',
          'Logon Type 2 (מקומי), Type 7 (Unlock) ו-Type 11 (Cached)',
          'Logon Type 4 (Batch), Type 5 (Service) ו-Type 8 (Cleartext)',
          'Logon Type 2 (Interactive) ו-Logon Type 5 (Service) בלבד',
        ],
        answer:
          'Logon Type 3 (רשת), Type 9 (NewCredentials) ו-Type 10 (RDP)',
        explanation:
          'לכל סוג התחברות ב-Windows יש מספר: Logon Type 3 הוא גישה מרוחקת ברשת (SMB/WinRM/PsExec), Type 10 הוא חיבור גרפי מרחוק (RDP), ו-Type 9 נוצר בתחנת המקור כשמריצים פקודה עם הרשאות רשת מוזרקות (runas /netonly או Pass-the-Hash).',
      },
      {
        id: 'gp-cred-06',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 6: אילו עקבות משאיר כלי כמו PsExec בתנועה רוחבית (Lateral Movement)?',
        answer: 'Event 4624 (LogonType 3) + שיתוף ADMIN$ (5140) + Event 7045 (שירות) + Sysmon ID 17',
        explanation:
          'PsExec מעתיק קובץ הרצה לתחנת היעד דרך שיתוף המנהלים ADMIN$ (Event 5140) תוך יצירת סשן רשת (4624 Type 3). לאחר מכן הוא מתקין שירות חדש במכונת היעד (Event 7045 / 4697) ופותח צינור תקשורת פנימי להעברת פקודות (Named Pipe כמו psexecsvc, המתועד ב-Sysmon ID 17).',
      },
      {
        id: 'gp-cred-07',
        topic: 'Active Directory Attacks',
        type: 'flashcard',
        question: 'שלב 7: מה זה DCSync ואיך מזהים אותו?',
        answer: 'התחזות ל-Domain Controller כדי לשלוף מרחוק את כל סיסמאות הארגון (Event 4662)',
        explanation:
          'בדומיין עם כמה שרתי DC, השרתים מסנכרנים ביניהם שינויי סיסמאות דרך פרוטוקול Replication. תוקף שהשיג הרשאות גבוהות מדמה שרת DC ומבקש מה-DC הראשי לשלוח לו את ה-Hashes של כל המשתמשים. ב-DC נרשם Event 4662 עם בקשת Replication מחשבון שאינו Domain Controller.',
      },
      {
        id: 'gp-cred-08',
        topic: 'Active Directory Attacks',
        type: 'mcq',
        question: 'שלב 8 (שאלת ריאיון): איך ארגון מקשיח את עצמו נגד Pass-the-Hash ותנועה רוחבית?',
        options: [
          'הפעלת LAPS, Credential Guard והפרדת הרשאות (Tiering)',
          'החלפת סיסמת ה-Local Admin המשותפת פעם בשנה בלבד',
          'פתיחת גישת RDP מכל תחנות הקצה ישירות אל שרתי ה-DC',
          'השבתת פרוטוקול Kerberos והסתמכות על אימות NTLM בלבד',
        ],
        answer:
          'הפעלת LAPS, Credential Guard והפרדת הרשאות (Tiering)',
        explanation:
          'LAPS יוצר סיסמת Local Admin ייחודית לכל תחנה — כך שפריצה למחשב אחד לא מאפשרת Pass-the-Hash לשאר התחנות. Credential Guard נועל את זיכרון ה-LSASS באמצעות וירטואליזציה, ו-Tiering מונע ממנהלי DC להתחבר לתחנות עבודה רגילות ולהשאיר בהן Hashes.',
      },
    ],
  },
  {
    id: 'path-network-linux',
    title: 'יסודות רשת עד חקירת שרת Linux (TCP/DNS/HTTP → Web Shell → Triage)',
    subtitle:
      'מסלול מעשי מרמת הפרוטוקול (TCP/DNS/HTTP) ועד זיהוי סריקות, תעבורה מוצפנת, Web Shell, ובדיקה ראשונית של שרת Linux בריאיון SOC.',
    roadmap: 'TCP/UDP → SYN Scan → DNS Tunneling → HTTP/SNI → Web Shell → Linux Triage → IDS Decision',
    estimatedMinutes: 5,
    cards: [
      {
        id: 'gp-net-01',
        topic: 'Network & Responder',
        type: 'flashcard',
        question: 'שלב 1 (שאלת ריאיון): מה ההבדל בין TCP ל-UDP ומהו 3-Way Handshake?',
        answer: 'TCP מוודא הגעת מידע דרך פתיחת שיחה ב-3 שלבים, בעוד UDP שולח ישירות בלי אישור',
        explanation:
          'לפני העברת מידע ב-TCP (כמו HTTP, HTTPS, SMB, SSH), הצדדים מבצעים לחיצת יד ב-3 שלבים: לקוח שולח בקשת פתיחה (SYN), שרת מאשר ופותח חזרה (SYN-ACK), ולקוח מאשר התחלה (ACK). ב-UDP (כמו DNS) אין לחיצת יד ואין וידוא הגעה — שולחים חבילות מהר יותר אך בלי בקרת קבלה.',
      },
      {
        id: 'gp-net-02',
        topic: 'Network & Responder',
        type: 'flashcard',
        question: 'שלב 2: איך נזהה סריקת פורטים (Port Scan) ב-Wireshark וב-Zeek?',
        answer: 'זרם חבילות SYN ללא תשובות ACK (מופיע ב-Zeek כחיבור במצב conn_state="S0")',
        explanation:
          'כשסורק כמו Nmap בודק אילו פורטים פתוחים בשרת, הוא שולח עשרות/אלפי חבילות SYN לפורטים שונים בזה אחר זה. פורטים סגורים לא משלימים חיבור (נרשם ב-Zeek conn.log כמצב S0 — נשלח SYN ללא מענה), וב-Wireshark הפילטר tcp.flags.syn == 1 && tcp.flags.ack == 0 מציף את הסריקה מיד.',
      },
      {
        id: 'gp-net-03',
        topic: 'Network & Responder',
        type: 'flashcard',
        question: 'שלב 3: מה זה DNS Tunneling ומה הסימנים שלו?',
        answer: 'הברחת נתונים או תקשורת C2 מתחת לרדאר באמצעות תת-דומיינים ארוכים בשאילתות DNS',
        explanation:
          'מכיוון שפורט 53 (DNS) פתוח החוצה כמעט בכל רשת כדי שהאינטרנט יעבוד, תוקפים מקודדים מידע גנוב או פקודות לתוך שם הדומיין עצמו (למשל aGVsbG8xMjM0.evil.com). בחקירה (Zeek dns.log / Sysmon 22) נזהה שמות דומיין ארוכים ואקראיים מאוד ונפח שאילתות חריג לאותו דומיין שורש.',
      },
      {
        id: 'gp-net-04',
        topic: 'Network & Responder',
        type: 'flashcard',
        question: 'שלב 4 (שאלת ריאיון): אם התעבורה היא HTTPS מוצפנת, מה בכל זאת ניתן לראות בחקירת רשת?',
        answer: 'כתובות IP, פורטים, נפח תעבורה, פרטי תעודה, ואת שם הדומיין (SNI) בלחיצת היד',
        explanation:
          'ההצפנה ב-HTTPS מגנה על תוכן הבקשה (URL פנימי, עוגיות ונתונים), אבל לא מסתירה את פרטי ההקשר של החיבור. בשלב הפתיחה הלא-מוצפן (TLS ClientHello) השרת והלקוח מחליפים שדה SNI (Server Name Indication) שחושף לאיזה דומיין התחברו — והוא מתועד ב-Zeek ssl.log וב-Wireshark.',
      },
      {
        id: 'gp-net-05',
        topic: 'Linux Forensics',
        type: 'mcq',
        question: 'שלב 5: מה זה Web Shell ואיך מזהים אותו בשרת Linux?',
        options: [
          'סקריפט שמריץ פקודות ב-HTTP; מזוהה כש-nginx פותח sh/bash',
          'תוסף דפדפן ארגוני שמנהל חיבורי SSH מהעמדה אל השרת',
          'עדכון אבטחה של חבילות PHP המופעל אוטומטית על ידי systemd',
          'קובץ הקונפיגורציה של ה-Firewall המקומי בשרת ה-Linux',
        ],
        answer:
          'סקריפט שמריץ פקודות ב-HTTP; מזוהה כש-nginx פותח sh/bash',
        explanation:
          'Web Shell הוא קובץ קטן (למשל cmd.php) שהתוקף שותל בשרת הווב כדי להריץ פקודות מערכת דרך כתובת אתר רגילה. הסימן המובהק הוא שתהליך שרת הווב (nginx, apache2, w3wp.exe) מוליד תהליכי Shell כמו sh או bash, ובלוג access.log רואים בקשות עם פרמטרים כמו ?cmd=whoami.',
      },
      {
        id: 'gp-net-06',
        topic: 'Linux Forensics',
        type: 'flashcard',
        question: 'שלב 6 (שאלת ריאיון): קיבלת גישה לשרת Linux חשוד — אילו 3 בדיקות תעשה ב-2 הדקות הראשונות?',
        answer: 'חיבורי רשת פתוחים (ss -tulpn), עץ תהליכים (ps auxf), ולוגי אימות (/var/log/auth.log)',
        explanation:
          'הפקודה ss -tulpn חושפת מיד אילו תוכניות מאזינות על אילו פורטים (למשל Reverse Shell פתוח); ps auxf מראה איזה תהליך הפעיל איזה תהליך (כמו שרת ווב שהפעיל bash); ו-/var/log/auth.log מתעד התחברויות SSH ושימוש בהרשאות sudo.',
      },
      {
        id: 'gp-net-07',
        topic: 'Linux Forensics',
        type: 'flashcard',
        question: 'שלב 7: היכן מחפשים Persistence בשרת Linux?',
        answer: 'משימות Cron, שירותי systemd, מפתחות authorized_keys, וסקריפטי Shell (.bashrc)',
        explanation:
          'כדי לשמור על גישה לאחר אתחול, תוקפים מוסיפים הרצה אוטומטית במשימות מתוזמנות (/etc/crontab), יוצרים שירות רקע חדש ב-/etc/systemd/system/, שותלים מפתח SSH ציבורי משלהם ב-~/.ssh/authorized_keys כדי להיכנס בלי סיסמה, או מוסיפים פקודה ב-~/.bashrc שרצה בכל פתיחת טרמינל.',
      },
      {
        id: 'gp-net-08',
        topic: 'SOC Workflow & Reporting',
        type: 'mcq',
        question: 'שלב 8 (שאלת ריאיון מסכמת): קפצה התראת Suricata/IDS על ניסיון תקיפה לשרת ווב. איך מכריעים TP מול FP?',
        options: [
          'בדיקת קוד 200 OK ב-http.log והצלבה מול תהליכים בשרת',
          'סגירה אוטומטית כ-FP אם ההתראה הגיעה מפורט 443 המוצפן',
          'פתיחת אירוע קריטי והשבתת השרת על סמך שם החתימה בלבד',
          'בדיקת כתובת ה-IP של השרת ב-Whois ואישור שהיא שייכת לארגון',
        ],
        option_notes: {
          'סגירה אוטומטית כ-FP אם ההתראה הגיעה מפורט 443 המוצפן':
            'תעבורת HTTPS על פורט 443 עלולה להכיל ניצול חולשות אמיתי; פורט מוצפן אינו סיבה לסגור התראה אוטומטית.',
          'פתיחת אירוע קריטי והשבתת השרת על סמך שם החתימה בלבד':
            'חתימת IDS מתעדת רק ניסיון ברשת. ללא בדיקה שהשרת אכן הגיב 200 OK והריץ תהליך, סביר שזו סריקה שנכשלה.',
          'בדיקת כתובת ה-IP של השרת ב-Whois ואישור שהיא שייכת לארגון':
            'כתובת ה-IP של שרת היעד היא שלנו; מה שחשוב הוא האם הבקשה החשודה אכן חדרה והצליחה לרוץ על השרת.',
        },
        answer:
          'בדיקת קוד 200 OK ב-http.log והצלבה מול תהליכים בשרת',
        explanation:
          'בוטים וסורקים מפעילים התראות IDS כל יום, אבל רוב הבקשות נכשלות מול השרת. כדי להכריע בריאיון: בודקים אם השרת השיב קוד הצלחה (200 OK) או דחייה (404/403), ומצליבים מול תהליכי השרת (ps auxf / Sysmon 1) כדי לוודא אם הקוד באמת רץ.',
      },
    ],
  },
  {
    id: 'path-windows-sysmon',
    title: 'לוגים של Windows ו-Sysmon — מאירועי התחברות עד זיהוי הזרקות',
    subtitle:
      'מסלול שלם על הלוגים שכל אנליסט SOC חייב לשלוט בהם: Security Log (4624/4625/4688/4672), Logon Types, ואיך Sysmon חושף תהליכים, קבצים ו-LSASS.',
    roadmap: 'Security Log → 4624 vs 4625 → Logon Types → 4688 & Sysmon 1 → Sysmon 10/11/22 → ניתוח',
    estimatedMinutes: 5,
    cards: [
      {
        id: 'gp-win-01',
        topic: 'Windows Event IDs & Sysmon',
        type: 'flashcard',
        question: 'שלב 1: מה ההבדל בין Windows Security Log לבין Sysmon?',
        answer: 'Security Log מתעד אימות ופעולות ליבה; Sysmon מוסיף טלמטריה עמוקה על תהליכים ורשת',
        explanation:
          'בברירת מחדל Windows מתעד ב-Security Log התחברויות (4624/4625), ניהול משתמשים והרשאות. Sysmon (System Monitor) הוא שירות חינמי של Microsoft שמוסיף לוג מפורט בהרבה: קשר אב-בן לתהליכים (ID 1), חיבורי רשת לפי תהליך (ID 3), גישה ל-LSASS (ID 10), יצירת קבצים (ID 11) ושאילתות DNS (ID 22).',
      },
      {
        id: 'gp-win-02',
        topic: 'Windows Event IDs & Sysmon',
        type: 'flashcard',
        question: 'שלב 2: מה בודקים כשרואים Event ID 4624 (התחברות מוצלחת) ו-Event ID 4625 (כישלון)?',
        answer: 'TargetUserName, IpAddress, LogonType (ב-4624) וקודי Status/SubStatus (ב-4625)',
        explanation:
          'אירוע 4624 מספר מי התחבר, מאיזו כתובת IP ודרך איזה ערוץ (LogonType: למשל 2 פיזי, 3 רשת, 10 RDP). אירוע 4625 מוסיף קוד סיבה: 0xC0000064 אומר שהמשתמש לא קיים, בעוד 0xC000006A אומר שהמשתמש קיים אך הסיסמה שגויה.',
      },
      {
        id: 'gp-win-03',
        topic: 'Windows Event IDs & Sysmon',
        type: 'mcq',
        question: 'שלב 3 (בדיקת הבנה): נרשם Event 4624 לחשבון svc_sql מ-IP משרדי עם LogonType=10. למה זו נורה אדומה?',
        options: [
          'חשבונות שירות אמורים לרוץ ברקע (Type 5), ולא לפתוח RDP',
          'LogonType 10 אומר שהחשבון התחבר מקומית במקלדת השרת',
          'Event 4624 מתעד כישלון אימות של חשבון שירות ב-AD',
          'LogonType 10 מעיד על סיום עבודה מסודר של השרת (Logoff)',
        ],
        option_notes: {
          'LogonType 10 אומר שהחשבון התחבר מקומית במקלדת השרת':
            'התחברות פיזית במקלדת היא Logon Type 2 (Interactive), ואילו Type 10 הוא חיבור Remote Desktop (RDP) מרוחק.',
          'Event 4624 מתעד כישלון אימות של חשבון שירות ב-AD':
            'כישלון אימות נרשם ב-Event ID 4625; אירוע 4624 מתעד התחברות שהצליחה בפועל.',
          'LogonType 10 מעיד על סיום עבודה מסודר של השרת (Logoff)':
            'התנתקות מתועדת באירוע נפרד — Event ID 4634 — ולא כ-4624 LogonType 10.',
        },
        answer: 'חשבונות שירות אמורים לרוץ ברקע (Type 5), ולא לפתוח RDP',
        explanation:
          'חשבון שירות (Service Account) נועד להפעיל שירותים ברקע (LogonType 5). כשרואים אותו מתחבר אינטראקטיבית ב-RDP (LogonType 10), סביר שתוקף השיג את סיסמתו ומשתמש בו כדי להיכנס לשרת בצורה ידנית.',
      },
      {
        id: 'gp-win-04',
        topic: 'Windows Event IDs & Sysmon',
        type: 'flashcard',
        question: 'שלב 4: מה ההבדל בין Event 4688 לבין Sysmon ID 1 ומה היתרון של Sysmon?',
        answer: 'שניהם מתעדים יצירת תהליכים, אך Sysmon ID 1 מוסיף Hashes ו-ParentCommandLine מלא',
        explanation:
          'Event 4688 (ב-Security Log) דורש הפעלת מדיניות מיוחדת כדי לתעד CommandLine ולרוב אינו שומר Hash של קובץ ההרצה. Sysmon ID 1 שומר כברירת מחדל גם את ה-MD5/SHA256 של הקובץ, את התהליך ההורה (ParentImage) ואת שורת הפקודה המלאה שלו.',
      },
      {
        id: 'gp-win-05',
        topic: 'Windows Event IDs & Sysmon',
        type: 'mcq',
        question: 'שלב 5 (שאלת ריאיון): איזה צמד Sysmon Event IDs מבדיל בין יצירת קובץ בדיסק לבין הזרקת קוד ל-LSASS?',
        options: [
          'ID 11 ליצירת קובץ ו-ID 10 לגישת זיכרון לתהליך אחר',
          'ID 1 ליצירת קובץ ו-ID 3 לגישת זיכרון לתהליך אחר',
          'ID 22 ליצירת קובץ ו-ID 13 לגישת זיכרון לתהליך אחר',
          'ID 7 ליצירת קובץ ו-ID 17 לגישת זיכרון לתהליך אחר',
        ],
        option_notes: {
          'ID 1 ליצירת קובץ ו-ID 3 לגישת זיכרון לתהליך אחר':
            'Sysmon ID 1 הוא יצירת תהליך (לא קובץ) ו-ID 3 הוא חיבור רשת יוצא/נכנס (לא גישה לזיכרון).',
          'ID 22 ליצירת קובץ ו-ID 13 לגישת זיכרון לתהליך אחר':
            'Sysmon ID 22 הוא שאילתת DNS ו-ID 13 הוא שינוי ערך ב-Registry.',
          'ID 7 ליצירת קובץ ו-ID 17 לגישת זיכרון לתהליך אחר':
            'Sysmon ID 7 הוא טעינת DLL לתהליך ו-ID 17 הוא יצירת Named Pipe.',
        },
        answer: 'ID 11 ליצירת קובץ ו-ID 10 לגישת זיכרון לתהליך אחר',
        explanation:
          'Sysmon Event ID 11 (FileCreate) מתעד כתיבת קובץ חדש בדיסק (למשל Drop של Payload ל-Temp), בעוד Event ID 10 (ProcessAccess) מתעד פתיחת גישה לזיכרון של תהליך אחר כמו lsass.exe.',
      },
      {
        id: 'gp-win-06',
        topic: 'Windows Event IDs & Sysmon',
        type: 'mcq',
        question: 'שלב 6 (סיכום חקירה): נרשם Event 1102 ואחריו Event 7045. מה מספר הרצף הזה לאנליסט?',
        options: [
          'טשטוש עקבות במחיקת הלוג (1102) והתקנת שירות התמדה (7045)',
          'פתיחת חשבון משתמש חדש (1102) ועדכון משימה מתוזמנת (7045)',
          'שינוי זמן קובץ ב-NTFS (1102) וטעינת דרייבר חתום (7045)',
          'התנתקות יזומה מהתחנה (1102) והתחברות דרך RDP (7045)',
        ],
        option_notes: {
          'פתיחת חשבון משתמש חדש (1102) ועדכון משימה מתוזמנת (7045)':
            'פתיחת משתמש חדש היא 4720 ועדכון משימה מתוזמנת הוא 4702 — לא 1102 ו-7045.',
          'שינוי זמן קובץ ב-NTFS (1102) וטעינת דרייבר חתום (7045)':
            'Timestomping הוא Sysmon ID 2 וטעינת דרייבר היא Sysmon ID 6.',
          'התנתקות יזומה מהתחנה (1102) והתחברות דרך RDP (7045)':
            'התנתקות היא Event 4634 והתחברות RDP היא Event 4624 עם LogonType 10.',
        },
        answer: 'טשטוש עקבות במחיקת הלוג (1102) והתקנת שירות התמדה (7045)',
        explanation:
          'Event 1102 מראה שהתוקף מחק את לוג ה-Security כדי להסתיר את פעולותיו, ו-Event 7045 (בלוג System הנפרד) חושף שהוא גם התקין Windows Service חדש כ-Persistence.',
      },
    ],
  },
  {
    id: 'path-splunk-kql-hunt',
    title: 'ציד איומים ב-Splunk SPL ו-KQL — מפקודות בסיס עד שאילתות SOC',
    subtitle:
      'איך כותבים ומבינים שאילתות ציד אמיתיות ב-SIEM: מה ההבדל בין SPL ל-KQL, אילו פקודות חוסכות זמן (dc, eval, tstats, ago), ואיך מזהים תקיפות בלוגים.',
    roadmap: 'SPL Basics → stats & dc → tstats → Elastic KQL (AND/OR) → Web Shell & Outbound Hunting',
    estimatedMinutes: 5,
    cards: [
      {
        id: 'gp-spl-01',
        topic: 'Splunk SPL & KQL',
        type: 'flashcard',
        question: 'שלב 1: איך בנויה שאילתת Splunk SPL (Pipelines)?',
        answer: 'סינון מקור ראשוני משמאל, ואז שרשור פקודות עיבוד וסיכום אחרי סימן ה-|',
        explanation:
          'ב-SPL מתחילים בהגדרת אינדקס, זמן ומילות חיפוש (למשל index=windows EventCode=4625), ואז מעבירים את התוצאות דרך צינורות (|) לפקודות כמו stats (קיבוץ וספירה), table (בחירת עמודות), dedup (הסרת כפילויות) ו-sort (מיון).',
      },
      {
        id: 'gp-spl-02',
        topic: 'Splunk SPL & KQL',
        type: 'flashcard',
        question: 'שלב 2: מה ההבדל בין count לבין dc (Distinct Count) ב-Splunk?',
        answer: 'count סופר את כלל האירועים, בעוד dc סופר רק ערכים ייחודיים (ללא כפילויות)',
        explanation:
          'ההבדל קריטי בזיהוי תקיפות: אם IP אחד נכשל 100 פעמים על אותו משתמש, count=100 אבל dc(user)=1 (Brute Force). אם אותו IP נכשל פעם אחת על 100 משתמשים שונים, count=100 וגם dc(user)=100 (Password Spraying).',
      },
      {
        id: 'gp-spl-03',
        topic: 'Splunk SPL & KQL',
        type: 'mcq',
        question: 'שלב 3 (שאלת תרגול): איזו פקודת SPL מסננת תוצאות רק *לאחר* שחושב סכום או ממוצע ב-stats?',
        code_snippet: 'index=windows EventCode=4625 | stats count by src_ip | ___ count > 20',
        options: [
          'where count > 20 — סינון דינמי לאחר שלב האגרגציה',
          'dedup count > 20 — הסרת כפילויות מתוך עמודת הספירה',
          'mvexpand count > 20 — פיצול שורות מרובות בלוג הגולמי',
          'table count > 20 — בחירת שדות לתצוגה בטבלה הסופית',
        ],
        option_notes: {
          'dedup count > 20 — הסרת כפילויות מתוך עמודת הספירה':
            'פקודת dedup מסירה אירועים כפולים לפי שם שדה בלבד ואינה תומכת בתנאי השוואה מספרי.',
          'mvexpand count > 20 — פיצול שורות מרובות בלוג הגולמי':
            'mvexpand מפרקת שדה בעל ערכים מרובים לשורות נפרדות, ולא מסננת לפי תנאי.',
          'table count > 20 — בחירת שדות לתצוגה בטבלה הסופית':
            'table רק בוחרת אילו עמודות יוצגו בטבלה ואינה מסננת ערכים.',
        },
        answer: 'where count > 20 — סינון דינמי לאחר שלב האגרגציה',
        explanation:
          'פקודת where פועלת על התוצאות שכבר חושבו ב-stats (כמו count או dc), ולכן מאפשרת להשאיר רק כתובות IP שחצו סף חשוד (למשל מעל 20 כשלונות).',
      },
      {
        id: 'gp-spl-04',
        topic: 'Splunk SPL & KQL',
        type: 'flashcard',
        question: 'שלב 4: מה ההבדל בין KQL של Elastic/Kibana לבין KQL של Microsoft Sentinel?',
        answer: 'ב-Elastic זה סינון שדות (AND/OR באותיות גדולות); ב-Sentinel זה שפת שאילתות מלאה עם |',
        explanation:
          'חשוב לא להתבלבל בריאיון! ב-Kibana (Elastic) KQL הוא שורת חיפוש עם אופרטורים באותיות גדולות (event.code: "4625" AND NOT ...). ב-Microsoft Sentinel/Defender KQL (Kusto Query Language) עובד בצינורות עם | where TimeGenerated > ago(24h) | summarize count() by Account.',
      },
      {
        id: 'gp-spl-05',
        topic: 'Splunk SPL & KQL',
        type: 'mcq',
        question: 'שלב 5 (ציד מעשי): למה מחריגים 10.*, 192.168.* ו-127.0.0.1 בשאילתת Sysmon EventCode=3?',
        options: [
          'להשאיר רק תקשורת יוצאת לאינטרנט (C2 או Exfiltration)',
          'להסתיר תעבורת UDP של שרת ה-DNS הארגוני בלבד',
          'למצוא תהליכים שפתחו חיבורי Loopback מקומיים במחשב',
          'להמיר את השאילתה לריצה מהירה יותר מעל קובצי tsidx',
        ],
        option_notes: {
          'להסתיר תעבורת UDP של שרת ה-DNS הארגוני בלבד':
            'סינון טווחי ה-IP הפרטיים (RFC1918) מסתיר את כל התעבורה הפנימית בארגון, לא רק DNS.',
          'למצוא תהליכים שפתחו חיבורי Loopback מקומיים במחשב':
            'התנאי != "127.0.0.1" מחריג חיבורי Loopback — כלומר מסנן אותם החוצה ולא מחפש אותם.',
          'להמיר את השאילתה לריצה מהירה יותר מעל קובצי tsidx':
            'ריצה על קובצי tsidx מתבצעת רק עם פקודת tstats על Data Model מואץ, בלי קשר להחרגת IP.',
        },
        answer: 'להשאיר רק תקשורת יוצאת לאינטרנט (C2 או Exfiltration)',
        explanation:
          'כתובות 10.0.0.0/8, 192.168.0.0/16 ו-127.0.0.1 הן כתובות פנימיות/מקומיות. החרגתן משאירה רק תהליכים בתחנות שמתקשרים עם כתובות IP חיצוניות באינטרנט — מיקוד מצוין לציד שרתי C2.',
      },
      {
        id: 'gp-spl-06',
        topic: 'Splunk SPL & KQL',
        type: 'mcq',
        question: 'שלב 6 (שאלת ריאיון): קיבלת שאילתת KQL ב-Elastic שלא מחזירה תוצאות למרות שכתבת and באותיות קטנות. למה?',
        code_snippet: 'event.code: "4624" and winlog.event_data.LogonType: "10"',
        options: [
          'ב-Elastic KQL אופרטורים לוגיים חייבים להיכתב באותיות גדולות (AND)',
          'ב-Elastic KQL אי אפשר לחפש מספרים עם מירכאות סביב הערך',
          'שדה event.code תומך רק ב-Sysmon ולא בלוגי Security של Windows',
          'חסרה פקודת summarize בסוף השאילתה כדי להציג את האירועים',
        ],
        option_notes: {
          'ב-Elastic KQL אי אפשר לחפש מספרים עם מירכאות סביב הערך':
            'מירכאות סביב ערך מחפשות התאמה מדויקת ותקינות לגמרי ב-Elastic KQL.',
          'שדה event.code תומך רק ב-Sysmon ולא בלוגי Security של Windows':
            'מערכת Winlogbeat / Elastic Agent מאחדת גם את לוגי Windows Security תחת השדה event.code.',
          'חסרה פקודת summarize בסוף השאילתה כדי להציג את האירועים':
            'summarize שייכת לשפת Kusto (Sentinel) ולא לשורת הסינון של Elastic KQL.',
        },
        answer: 'ב-Elastic KQL אופרטורים לוגיים חייבים להיכתב באותיות גדולות (AND)',
        explanation:
          'ב-Elastic/Kibana KQL המילים and, or, not באותיות קטנות מתפרשות כמילות חיפוש רגילות בטקסט, ולכן החיפוש נכשל. חובה לכתוב AND, OR, NOT באותיות רישיות.',
      },
    ],
  },
  {
    id: 'path-dfir-velociraptor',
    title: 'DFIR, ארטיפקטים ב-Windows ו-Velociraptor — הוכחת הרצה גם כשהקובץ נמחק',
    subtitle:
      'איך חוקרים תחנה אחרי שהתוקף מחק את כלי התקיפה: MFT, Prefetch, Amcache, SRUM, LNK, PowerShell History ו-Velociraptor.',
    roadmap: '$MFT → Prefetch → Shimcache & Amcache → SRUM & LNK → PSReadLine → Velociraptor & USN',
    estimatedMinutes: 5,
    cards: [
      {
        id: 'gp-dfir-01',
        topic: 'DFIR & Velociraptor',
        type: 'flashcard',
        question: 'שלב 1: מה ההבדל בין חיפוש קבצים חי בדיסק (עם -Force) לבין ניתוח ארטיפקטים?',
        answer: 'חיפוש חי מוצא רק קבצים שקיימים כרגע; ארטיפקטים מוכיחים מה היה, נפתח והורץ בעבר',
        explanation:
          'ב-PowerShell חובה להוסיף -Force כדי ש-Get-ChildItem לא ידלג על תיקיות מוסתרות כמו AppData. אבל אם התוקף מחק את הנוזקה לאחר ההרצה, רק ארטיפקטים היסטוריים של Windows (Prefetch, Amcache, USN Journal, LNK) יכולים לשחזר את מה שקרה.',
      },
      {
        id: 'gp-dfir-02',
        topic: 'DFIR & Velociraptor',
        type: 'flashcard',
        question: 'שלב 2: מה מוכיח Windows Prefetch לעומת Amcache.hve?',
        answer: 'Prefetch מוכיח הרצה בפועל (כמה פעמים ומתי); Amcache שומר נתיב ו-SHA1 Hash',
        explanation:
          'כשמחפשים "הוכחת הרצה" (Evidence of Execution): קובץ .pf ב-C:\\Windows\\Prefetch נוצר רק אם התוכנה רצה בפועל ושומר מונה הרצות ועד 8 חותמות זמן. קובץ Amcache.hve ברג׳יסטרי שומר גם את ה-SHA1 Hash של הקובץ לבדיקה ב-VirusTotal — גם אם הקובץ נמחק.',
      },
      {
        id: 'gp-dfir-03',
        topic: 'DFIR & Velociraptor',
        type: 'mcq',
        question: 'שלב 3 (שאלת חקירה): עובד חשוד שפתח מסמך סודי מכונן USB, וניתק אותו. איזה ארטיפקט יחשוף את שם המסמך?',
        options: [
          'קבצי LNK בתיקיית Recent (ששומרים TargetPath ונפח מקור)',
          'קובץ הקונפיגורציה של שרת ה-DNS המקומי בתחנה',
          'מפתחות Run ברג׳יסטרי תחת HKLM\\CurrentVersion\\Run',
          'לוג הטעינה של דרייברי הקרנל ב-Sysmon Event ID 6',
        ],
        option_notes: {
          'קובץ הקונפיגורציה של שרת ה-DNS המקומי בתחנה':
            'הגדרות ה-DNS אינן מתעדות פתיחת מסמכים או קבצים מקומיים של המשתמש.',
          'מפתחות Run ברג׳יסטרי תחת HKLM\\CurrentVersion\\Run':
            'מפתחות Run מתעדים תוכנות שמוגדרות לרוץ בעליית המחשב (Persistence), לא מסמכים שנפתחו.',
          'לוג הטעינה של דרייברי הקרנל ב-Sysmon Event ID 6':
            'Sysmon ID 6 עוקב רק אחרי טעינת דרייברים (.sys), ולא אחרי פתיחת קובצי Word/PDF.',
        },
        answer: 'קבצי LNK בתיקיית Recent (ששומרים TargetPath ונפח מקור)',
        explanation:
          'בכל פעם שמשתמש פותח קובץ, Windows יוצר אוטומטית קיצור דרך (.lnk) תחת AppData\\Roaming\\Microsoft\\Windows\\Recent. קובץ ה-.lnk שומר את הנתיב המלא (TargetPath) ואפילו את פרטי הכונן החיצוני גם אחרי הניתוק.',
      },
      {
        id: 'gp-dfir-04',
        topic: 'DFIR & Velociraptor',
        type: 'flashcard',
        question: 'שלב 4: מה זה SRUM (SRUDB.dat) ומתי הוא מציל חקירת דלף מידע?',
        answer: 'מסד נתונים של Windows ששומר 30 יום של צריכת רשת (Bytes Sent/Received) לפי אפליקציה',
        explanation:
          'גם אם אין לוגי רשת מלאים או PCAP, הקובץ C:\\Windows\\System32\\SRU\\SRUDB.dat מראה בדיוק איזו תוכנה שלחה כמה מגה-בייט החוצה ותחת איזה משתמש — אינדיקציה חזקה להוצאת מידע (Data Exfiltration).',
      },
      {
        id: 'gp-dfir-05',
        topic: 'DFIR & Velociraptor',
        type: 'mcq',
        question: 'שלב 5 (עבודה עם Velociraptor): קיבלת קובץ Windows.Forensics.Usn.json ענק. מה הצעד הראשון הנכון?',
        options: [
          'להדפיס 3 שורות ראשונות (-TotalCount 3) להכרת שמות השדות',
          'למחוק את התיקייה results ולחפש ידנית בתיקיית System32',
          'להריץ Regex עיוור על קובץ ה-ZIP המקורי בלי לחלץ אותו',
          'לפתוח את קובץ ה-JSON בדפדפן כדי שיפענח אוטומטית Base64',
        ],
        option_notes: {
          'למחוק את התיקייה results ולחפש ידנית בתיקיית System32':
            'תיקיית results מכילה את כל הראיות שנאספו מ-Velociraptor — מחיקתה תאבד את תוצאות החקירה.',
          'להריץ Regex עיוור על קובץ ה-ZIP המקורי בלי לחלץ אותו':
            'קובץ ZIP הוא דחוס בפורמט בינארי, ולכן חיפוש טקסטואלי ישירות עליו לא ימצא את שדות ה-JSON.',
          'לפתוח את קובץ ה-JSON בדפדפן כדי שיפענח אוטומטית Base64':
            'דפדפן עלול לקרוס מקובץ JSON של מאות מגה-בייט ואינו מפענח תוכן Base64 אוטומטית.',
        },
        answer: 'להדפיס 3 שורות ראשונות (-TotalCount 3) להכרת שמות השדות',
        explanation:
          'לפני שכותבים Select-String או סינונים מורכבים על קובץ איסוף של Velociraptor, הצצה ל-3 השורות הראשונות חושפת את שמות השדות המדויקים (כמו Filename, OSPath או Reason) ומונעת טעויות.',
      },
      {
        id: 'gp-dfir-06',
        topic: 'DFIR & Velociraptor',
        type: 'mcq',
        question: 'שלב 6 (שאלת ריאיון): איזה שילוב ארטיפקטים מספק גם הוכחת הרצה, גם SHA1 וגם כמות תעבורה יוצאת?',
        options: [
          'Prefetch (הרצה) + Amcache (SHA1) + SRUM (תעבורת רשת)',
          'Registry Run (הרצה) + hosts (SHA1) + UserAssist (תעבורת רשת)',
          'ConsoleHost_history (הרצה) + LNK (SHA1) + MFT (תעבורת רשת)',
          'Event 4624 (הרצה) + Event 4634 (SHA1) + Event 1102 (תעבורת רשת)',
        ],
        option_notes: {
          'Registry Run (הרצה) + hosts (SHA1) + UserAssist (תעבורת רשת)':
            'מפתח Run מצביע רק על התמדה, hosts אינו שומר Hashes, ו-UserAssist מודד פתיחות GUI ולא תעבורת רשת.',
          'ConsoleHost_history (הרצה) + LNK (SHA1) + MFT (תעבורת רשת)':
            'LNK שומר נתיבי קבצים (לא SHA1) ו-$MFT מתעד מטא-דאטה של קבצים בדיסק (לא Bytes שנשלחו ברשת).',
          'Event 4624 (הרצה) + Event 4634 (SHA1) + Event 1102 (תעבורת רשת)':
            'אירועים אלו עוסקים בהתחברות, התנתקות ומחיקת לוגים — אף אחד מהם אינו שומר SHA1 או נפח תעבורה.',
        },
        answer: 'Prefetch (הרצה) + Amcache (SHA1) + SRUM (תעבורת רשת)',
        explanation:
          'שילוב הקסם ב-Windows DFIR: קובץ Prefetch מוכיח שהבינארי רץ, Amcache מספק את ה-SHA1 לבדיקה ב-VirusTotal, ו-SRUM (SRUDB.dat) חושף כמה נתונים האפליקציה שלחה החוצה.',
      },
    ],
  },
  {
    id: 'path-interview-master',
    title: 'הכנה ממוקדת לריאיון SOC Tier 1 — מושגי ליבה, תעדוף ותרחישי אמת',
    subtitle:
      'מסלול מקיף לשאלות שמפילים עליהן מועמדים בריאיונות SOC: כלי הגנה (SIEM/EDR/SOAR), הצפנה ו-TLS, כותרות פישינג (SPF/DKIM/DMARC), IR ותעדוף תחת לחץ.',
    roadmap: 'SIEM/EDR/SOAR → IDS vs IPS → Hashing/Encryption → TLS → SPF/DKIM/DMARC → PICERL → תרחישים',
    estimatedMinutes: 5,
    cards: [
      {
        id: 'gp-int-01',
        topic: 'SOC Interview Prep',
        type: 'flashcard',
        question: 'שלב 1: איך מסבירים בריאיון במשפט אחד את ההבדל בין SIEM, EDR ו-SOAR?',
        answer: 'SIEM מרכז ומצליב לוגים מכל הרשת, EDR מנטר וחוסם בתחנת הקצה, ו-SOAR ממכן תגובה',
        explanation:
          'מראיינים אוהבים בהירות: ה-SIEM הוא "המוח" שאוסף לוגים ומוצא התראות חוצות-מערכות; ה-EDR הוא הסוכן שיושב על תחנת הקצה ורואה תהליכים וזיכרון ויודע לבודד אותה; ה-SOAR מריץ Playbooks אוטומטיים (כמו העשרת IP ופתיחת כרטיס).',
      },
      {
        id: 'gp-int-02',
        topic: 'SOC Interview Prep',
        type: 'flashcard',
        question: 'שלב 2: מה ההבדל בין Encoding, Encryption ו-Hashing?',
        answer: 'Encoding להמרת פורמט (בלי סוד), Encryption להצפנה הפיכה עם מפתח, ו-Hashing חד-כיווני',
        explanation:
          'דוגמה מנצחת לריאיון: Base64 הוא Encoding — כל אחד יכול לפענח אותו בלי מפתח. AES הוא Encryption — צריך מפתח סודי כדי להחזיר את המידע. SHA256 הוא Hashing — יוצר טביעת אצבע חד-כיוונית לקובץ או סיסמה שאי אפשר "לפענח" חזרה.',
      },
      {
        id: 'gp-int-03',
        topic: 'SOC Interview Prep',
        type: 'mcq',
        question: 'שלב 3 (שאלת סינון קלאסית): מה התפקיד המשותף של הצפנה א-סימטרית וסימטרית בחיבור HTTPS?',
        options: [
          'א-סימטרית מחליפה בבטחה מפתח סודי, וסימטרית מצפינה את התעבורה מהר',
          'סימטרית מאמתת את זהות השרת בדפדפן, וא-סימטרית מעבירה את התמונות',
          'א-סימטרית יוצרת Hash חד-כיווני של הסיסמה, וסימטרית מקודדת Base64',
          'הדפדפן בוחר רק אחת מהן לפי פורט היעד (80 לסימטרית ו-443 לא-סימטרית)',
        ],
        option_notes: {
          'סימטרית מאמתת את זהות השרת בדפדפן, וא-סימטרית מעבירה את התמונות':
            'זה הפוך לגמרי: תעודת ה-TLS והמפתח הציבורי/פרטי (א-סימטרי) מאמתים זהות, והמידע הכבד עובר בהצפנה סימטרית מהירה.',
          'א-סימטרית יוצרת Hash חד-כיווני של הסיסמה, וסימטרית מקודדת Base64':
            'Hashing ו-Base64 אינם הצפנה סימטרית או א-סימטרית ואינם מחליפים מפתחות TLS.',
          'הדפדפן בוחר רק אחת מהן לפי פורט היעד (80 לסימטרית ו-443 לא-סימטרית)':
            'פורט 80 הוא HTTP לא מוצפן כלל; HTTPS (פורט 443) משלב את שתיהן בכל חיבור.',
        },
        answer: 'א-סימטרית מחליפה בבטחה מפתח סודי, וסימטרית מצפינה את התעבורה מהר',
        explanation:
          'הצפנה א-סימטרית (ציבורי/פרטי) איטית לחישוב ולכן משמשת רק בתחילת השיחה (TLS Handshake) כדי לאמת זהות ולהסכים על מפתח סשן משותף. מרגע שיש מפתח משותף, כל המידע זורם מהר בהצפנה סימטרית (כמו AES).',
      },
      {
        id: 'gp-int-04',
        topic: 'SOC Interview Prep',
        type: 'flashcard',
        question: 'שלב 4: מה בודקים ב-Email Headers כשחקר פישינג (SPF, DKIM, DMARC)?',
        answer: 'SPF (שרת שולח מורשה), DKIM (חתימה שלמה), DMARC (מדיניות), והשוואת From מול Return-Path',
        explanation:
          'SPF מוודא שכתובת ה-IP של השרת השולח מורשית לשלוח בשם הדומיין; DKIM מוודא שהמייל נחתם ולא שונה בדרך; DMARC קובע מה לעשות אם שניהם נכשלו (Reject/Quarantine). בנוסף משווים אם כתובת התשובה (Reply-To / Return-Path) זהה לדומיין המוצג.',
      },
      {
        id: 'gp-int-05',
        topic: 'SOC Interview Prep',
        type: 'mcq',
        question: 'שלב 5 (תרחיש ריאיון): למה False Negative מסוכן יותר מ-False Positive בצוות SOC?',
        options: [
          'כי ב-False Negative מתקפה אמיתית עוברת בלי שאף התראה קופצת',
          'כי ב-False Negative צוות ה-SOC מבזבז שעות על התראות שווא',
          'כי False Negative גורם ל-SIEM לחסום משתמשים לגיטימיים ב-IPS',
          'כי False Negative נרשם תמיד רק כאשר השרת כבוי ולא זמין',
        ],
        option_notes: {
          'כי ב-False Negative צוות ה-SOC מבזבז שעות על התראות שווא':
            'בזבוז זמן על התראות שווא הוא התופעה של False Positive (Alert Fatigue), לא False Negative.',
          'כי False Negative גורם ל-SIEM לחסום משתמשים לגיטימיים ב-IPS':
            'חסימת שווא של פעילות תקינה היא תוצאה של False Positive במערכת מניעה (IPS), לא של החמצת התראה.',
          'כי False Negative נרשם תמיד רק כאשר השרת כבוי ולא זמין':
            'False Negative מתרחש כאשר תקיפה פעילה מתבצעת אך חוקי הזיהוי פספסו אותה.',
        },
        answer: 'כי ב-False Negative מתקפה אמיתית עוברת בלי שאף התראה קופצת',
        explanation:
          'False Positive יוצר עבודה מיותרת, אבל False Negative הוא "שטח מת": התוקף נמצא ברשת והצוות כלל לא יודע שצריך לחקור.',
      },
      {
        id: 'gp-int-06',
        topic: 'SOC Interview Prep',
        type: 'mcq',
        question: 'שלב 6 (שאלת סיום): יש עומס התראות בתחילת משמרת. במה מטפלים קודם — סריקת פורטים שנחסמה על DC או PowerShell מוצפן מתחנת מנכ"ל?',
        options: [
          'ב-PowerShell המוצפן בתחנה — זו הרצת קוד בפועל על נכס רגיש',
          'בסריקת הפורטים על ה-DC — כי כל אירוע על DC תמיד קודם לכול',
          'בשניהם לפי סדר הזמן בלבד, ללא התייחסות להצלחת הפעולה',
          'סוגרים את ה-PowerShell כי המנכ"ל כנראה מריץ כלי עסקי לגיטימי',
        ],
        option_notes: {
          'בסריקת הפורטים על ה-DC — כי כל אירוע על DC תמיד קודם לכול':
            'סריקת פורטים שנחסמה היא ניסיון כושל ברמת הרשת; הרצת קוד מוצפן בפועל בתחנה של בעל הרשאות גבוהות דחופה יותר.',
          'בשניהם לפי סדר הזמן בלבד, ללא התייחסות להצלחת הפעולה':
            'תעדוף לפי זמן בלבד ללא בדיקת חומרה, נכס והצלחת פעולה מוביל לבזבוז זמן יקר בזמן אירוע.',
          'סוגרים את ה-PowerShell כי המנכ"ל כנראה מריץ כלי עסקי לגיטימי':
            'מנכ"לים כמעט לעולם אינם מריצים PowerShell מוצפן (-enc); סגירה בלי בדיקה עלולה ליצור False Negative חמור.',
        },
        answer: 'ב-PowerShell המוצפן בתחנה — זו הרצת קוד בפועל על נכס רגיש',
        explanation:
          'בתעדוף SOC מסתכלים על שני דברים יחד: השפעה פוטנציאלית + האם הפעולה הצליחה. סריקה שנחסמה ב-Firewall היא רעש רקע שוטף, בעוד PowerShell מוצפן (-enc) בתחנת VIP הוא אינדיקציה להרצת קוד אקטיבית שיש לחקור ולבודד מיד.',
      },
    ],
  },
  {
    id: 'path-memory-volatility',
    title: 'חקירת זיכרון עם Volatility 3 — מ-Dump ועד אימות ממצאים',
    subtitle:
      'מסלול מעשי ב-DFIR: מה רואים ב-RAM, איך משווים בין pslist ל-psscan, למה בודקים cmdline ו-vadinfo, ואיך מבדילים בין מחרוזת בדף משותף להרצה אמיתית.',
    roadmap: 'RAM Dump → pslist/psscan/pstree → cmdline/handles → vadinfo & memmap → Shared Memory → Strings → תרחיש חקירה',
    estimatedMinutes: 5,
    cards: [
      {
        id: 'gp-mem-01',
        topic: 'Memory Forensics & Volatility 3',
        type: 'flashcard',
        question: 'שלב 1: מה מוצאים בזיכרון הנדיף (RAM) שלעיתים נעלם מהדיסק?',
        answer: 'תהליכים פעילים, שורות פקודה, חיבורי רשת וקוד שרץ ישירות בזיכרון (fileless)',
        explanation:
          'כשנוזקה מופעלת ללא קובץ בדיסק או מוחקת את עצמה, ה-RAM עדיין שומר עדויות חיות על הרצתה. לכן אוספים Memory Dump לפני כיבוי או אתחול התחנה.',
      },
      {
        id: 'gp-mem-02',
        topic: 'Memory Forensics & Volatility 3',
        type: 'mcq',
        question: 'שלב 2: תהליך חשוד מופיע ב-windows.psscan אך אינו מופיע ב-windows.pslist. מה זה עשוי ללמד?',
        options: [
          'התהליך הסתיים לאחרונה או הוסתר מהרשימה המקושרת',
          'התהליך נמצא תמיד בשרת חיצוני ולא במחשב שנבדק כעת',
          'מדובר בוודאות בתקלה של כרטיס הרשת או של שרת ה-DNS',
          'קובץ הזיכרון פגום ולא ניתן להריץ עליו שום תוסף נוסף',
        ],
        option_notes: {
          'התהליך נמצא תמיד בשרת חיצוני ולא במחשב שנבדק כעת':
            'Volatility מנתח את קובץ הזיכרון המקומי שנאסף מהתחנה הספציפית בלבד.',
          'מדובר בוודאות בתקלה של כרטיס הרשת או של שרת ה-DNS':
            'הפרש בין pslist ל-psscan קשור למבני תהליכים בזיכרון (EPROCESS) ולא לכרטיס הרשת.',
          'קובץ הזיכרון פגום ולא ניתן להריץ עליו שום תוסף נוסף':
            'עצם ההרצה המוצלחת של שני התוספים מראה שה-dump תקין וקריא.',
        },
        answer: 'התהליך הסתיים לאחרונה או הוסתר מהרשימה המקושרת',
        explanation:
          'pslist הולך רק לאורך רשימת התהליכים הפעילה, בעוד psscan סורק את כל ה-RAM. לכן psscan חושף גם תהליכים שכבר נסגרו לפני הצילום או שנותקו במכוון (unlinked).',
      },
      {
        id: 'gp-mem-03',
        topic: 'Memory Forensics & Volatility 3',
        type: 'flashcard',
        question: 'שלב 3: איך משלימים את התמונה אחרי pstree?',
        answer: 'מריצים windows.cmdline לפרמטרים, windows.handles למשאבים פתוחים ו-windows.vadinfo להרשאות זיכרון',
        explanation:
          'שילוב התוספים האלה עונה על שלוש שאלות יסוד: איך התהליך הופעל (cmdline), באילו קבצים/pipes/תהליכים הוא נוגע (handles), והאם קיימים אזורים עם הרשאות הרצה חריגות (vadinfo).',
      },
      {
        id: 'gp-mem-04',
        topic: 'Memory Forensics & Volatility 3',
        type: 'flashcard',
        question: 'שלב 4: למה משתמשים ב-windows.memmap?',
        answer: 'כדי למפות כתובת וירטואלית של תהליך ל-Physical Offset בקובץ ה-dump',
        explanation:
          'מיפוי זה מוכיח איזה תהליך (PID) מחזיק בפועל מחרוזת או קוד שנמצאו בסריקה גולמית של קובץ הזיכרון.',
      },
      {
        id: 'gp-mem-05',
        topic: 'Memory Forensics & Volatility 3',
        type: 'mcq',
        question: 'שלב 5: מצאת מחרוזת של כלי תקיפה בדף זיכרון משותף (Shared Memory Page). מה הקביעה הנכונה?',
        options: [
          'אין די בכך להוכיח שהתהליך הספציפי הריץ את הכלי',
          'התהליך המחזיק בדף בוודאות ביצע גניבת סיסמאות ב-AD',
          'יש לדלג מיד על חקירת התהליך כי דפים משותפים תמיד בטוחים',
          'זה מוכיח שקובץ הזיכרון נאסף ממערכת הפעלה Linux ולא Windows',
        ],
        option_notes: {
          'התהליך המחזיק בדף בוודאות ביצע גניבת סיסמאות ב-AD':
            'דף זיכרון משותף עשוי להיטען על ידי תהליכים רבים או לכלול חתימות הגנה של EDR.',
          'יש לדלג מיד על חקירת התהליך כי דפים משותפים תמיד בטוחים':
            'לא מדלגים — אלא מאמתים עם Private Memory, cmdline ו-Event Logs לפני שמסיקים מסקנה.',
          'זה מוכיח שקובץ הזיכרון נאסף ממערכת הפעלה Linux ולא Windows':
            'מנגנון דפי זיכרון משותפים קיים גם ב-Windows וגם ב-Linux.',
        },
        answer: 'אין די בכך להוכיח שהתהליך הספציפי הריץ את הכלי',
        explanation:
          'דפים משותפים מתחלקים בין מספר תהליכים. כדי לאמת הרצה בפועל יש להצליב מול Private Memory, VAD, שורות פקודה ולוגי אבטחה/Sysmon.',
      },
      {
        id: 'gp-mem-06',
        topic: 'Memory Forensics & Volatility 3',
        type: 'flashcard',
        question: 'שלב 6: למה מחלצים מחרוזות גם ב-ASCII וגם ב-Unicode (UTF-16LE)?',
        answer: 'כי Windows שומרת נתיבים, URL ופקודות PowerShell רבים בקידוד UTF-16LE (שני בתים לתו)',
        explanation:
          'בדיקת ASCII בלבד תפספס ראיות קריטיות בקובץ זיכרון או בינארי של Windows.',
      },
      {
        id: 'gp-mem-07',
        topic: 'Memory Forensics & Volatility 3',
        type: 'mcq',
        question: 'שלב 7 (סיכום): לאחר שזיהית PID חשוד עם אזור RWX פרטי ב-vadinfo, מה הצעד הבא המומלץ?',
        options: [
          'לחלץ את מרחב הזיכרון (dump), לחשב Hash ולהצליב לוגים',
          'לכבות את התחנה מרחוק ולמחוק את קובץ הזיכרון כדי לחסוך מקום',
          'לסגור את ההתראה כי אזור RWX מופיע גם בחלק מהדפדפנים',
          'להחליף ידנית את כתובת ה-IP של ה-DC ולמחוק את לוג Security',
        ],
        option_notes: {
          'לכבות את התחנה מרחוק ולמחוק את קובץ הזיכרון כדי לחסוך מקום':
            'מחיקת ראיות משמידה את יכולת האימות והחקירה המלאה.',
          'לסגור את ההתראה כי אזור RWX מופיע גם בחלק מהדפדפנים':
            'נכון שדפדפנים משתמשים ב-JIT, אך חייבים לאמת אם מדובר בתהליך חריג ובהקשר מלא.',
          'להחליף ידנית את כתובת ה-IP של ה-DC ולמחוק את לוג Security':
            'פעולה הרסנית שאינה קשורה לחקירת תהליך חשוד בתחנה.',
        },
        answer: 'לחלץ את מרחב הזיכרון (dump), לחשב Hash ולהצליב לוגים',
        explanation:
          'חילוץ ממוקד מאפשר ניתוח סטטי בטוח (strings, YARA, בדיקת PE) והצלבה חוצת-תחנות לפי Hash ו-IoCs.',
      },
    ],
  },
  {
    id: 'path-timeline-methodology',
    title: 'ציר זמן, UTC ומתודולוגיית חקירה — מעובדה למסקנה',
    subtitle:
      'איך בונים ציר זמן אמין ממספר שרתים, מתמודדים עם Clock Skew ופערים בלוגים, ומנסחים דוח SOC מדויק שמפריד בין תצפית, הסקה ורמת ביטחון.',
    roadmap: 'UTC & Clock Skew → Stable IDs → NTFS SI/FN → Correlation vs Causation → חקירה לאחור → IoC Defanging & Report',
    estimatedMinutes: 5,
    cards: [
      {
        id: 'gp-tl-01',
        topic: 'Timeline & Time Sync',
        type: 'flashcard',
        question: 'שלב 1: מהו כלל הברזל הראשון בבניית ציר זמן ממספר מערכות?',
        answer: 'לנרמל את כל חותמות הזמן ל-UTC ולבדוק אם קיים Clock Skew או פער Parsing',
        explanation:
          'אי-התאמה בין שעון מקומי, שעון קיץ (DST), Splunk _time ו-Sysmon UtcTime עלולה להפוך את סדר האירועים וליצור מסקנות שגויות.',
      },
      {
        id: 'gp-tl-02',
        topic: 'Timeline & Time Sync',
        type: 'flashcard',
        question: 'שלב 2: מה קושר אירועים באמינות גבוהה יותר מהשעה עצמה?',
        answer: 'מזהים יציבים: ProcessGuid, LogonId, SID ו-File Hash',
        explanation:
          'בשנייה אחת עשויים לקרות עשרות אירועים בלתי קשורים. מזהים יציבים מאמתים שזה אותו תהליך, סשן או קובץ.',
      },
      {
        id: 'gp-tl-03',
        topic: 'Timeline & Time Sync',
        type: 'mcq',
        question: 'שלב 3: מתי תוצאת חיפוש של "0 תוצאות" ב-SIEM אינה מוכיחה שהאירוע לא התרחש?',
        options: [
          'כשחסרה טלמטריה, אינדקס שגוי או טווח זמן צר מדי',
          'כאשר החיפוש רץ על מחשב שמחובר לרשת האלחוטית של המשרד',
          'רק כאשר שם המשתמש מתחיל באות גדולה באנגלית בשאילתה',
          'אפס תוצאות ב-SIEM מוכיח תמיד במאה אחוז שהמערכת נקייה לגמרי',
        ],
        option_notes: {
          'כאשר החיפוש רץ על מחשב שמחובר לרשת האלחוטית של המשרד':
            'חיבור Wi-Fi של האנליסט אינו משנה את תוצאות החיפוש במסד ה-SIEM.',
          'רק כאשר שם המשתמש מתחיל באות גדולה באנגלית בשאילתה':
            'ברוב המערכות חיפוש שדות עשוי להיות case-insensitive, אך הבעיה המרכזית היא פערי לוגים וטווחי זמן.',
          'אפס תוצאות ב-SIEM מוכיח תמיד במאה אחוז שהמערכת נקייה לגמרי':
            'זוהי הטעות הקלאסית של בלבול בין Absence of Evidence ל-Evidence of Absence.',
        },
        answer: 'כשחסרה טלמטריה, אינדקס שגוי או טווח זמן צר מדי',
        explanation:
          'היעדר ראיה אינו ראיה להיעדר. לפני שסוגרים ציד כ״נקי״, בודקים שיש לוגים חיים מאותה תחנה וסוג אירוע, וששם השדה נכון.',
      },
      {
        id: 'gp-tl-04',
        topic: 'Timeline & Time Sync',
        type: 'flashcard',
        question: 'שלב 4: מה ההבדל בין NTFS $STANDARD_INFORMATION ל-$FILE_NAME בציר זמן?',
        answer: 'את $SI קל יותר לערוך/לזייף דרך Win32, בעוד $FN מתעדכן על ידי הליבה ומהווה בקרה נוספת',
        explanation:
          'פער לא מוסבר שבו $SI מוקדם בהרבה מ-$FN מחייב בדיקה לאפשרות של Timestomping (תוך התחשבות גם בהעתקות לגיטימיות).',
      },
      {
        id: 'gp-tl-05',
        topic: 'SOC Workflow & Reporting',
        type: 'flashcard',
        question: 'שלב 5: איך חוקרים לאחור מהתראה מאוחרת כמו DCSync?',
        answer: 'חשבון מקור ← תחנת מקור ← תהליך וסשן ← כניסה ראשונית (Root Cause)',
        explanation:
          'ההתראה המאוחרת היא לרוב שיא התקיפה. חזרה לאחור בציר הזמן מגלה איך התוקף נכנס ומה צריך להכיל ולתקן.',
      },
      {
        id: 'gp-tl-06',
        topic: 'SOC Workflow & Reporting',
        type: 'mcq',
        question: 'שלב 6: נמצא קובץ ZIP ב-ProgramData אך אין ראיית רשת יוצאת תואמת. מה הניסוח המדויק בדוח?',
        options: [
          'נמצאה אריזת מידע (Collection); הוצאתו לא אומתה',
          'הוכח מעבר לכל ספק שכל מידע החברה נגנב לענן חיצוני',
          'קובץ ה-ZIP אינו ראיה חשובה ויש למחוק אותו מציר הזמן',
          'יש להסיק שנוצרה תקלת DNS שמנעה את שליחת הקובץ לחו״ל',
        ],
        option_notes: {
          'הוכח מעבר לכל ספק שכל מידע החברה נגנב לענן חיצוני':
            'אסור לקבוע Exfiltration מאומת בלי ראיית העברה החוצה מהרשת.',
          'קובץ ה-ZIP אינו ראיה חשובה ויש למחוק אותו מציר הזמן':
            'אריזת קבצים בתיקייה חריגה היא ממצא Collection חשוב שמחייב תיעוד והמשך בדיקה.',
          'יש להסיק שנוצרה תקלת DNS שמנעה את שליחת הקובץ לחו״ל':
            'זו השערה ללא בסיס ראייתי; יש לדווח רק על מה שנצפה ועל מה שחסר לבדיקה.',
        },
        answer: 'נמצאה אריזת מידע (Collection); הוצאתו לא אומתה',
        explanation:
          'הפרדה בין עובדות מאומתות להשערות היא ההבדל בין אנליסט חובבן לאנליסט SOC/DFIR מקצועי.',
      },
      {
        id: 'gp-tl-07',
        topic: 'SOC Workflow & Reporting',
        type: 'flashcard',
        question: 'שלב 7: מה חייב לכלול סיום דוח SOC איכותי?',
        answer: 'תקציר מנהלים ברור, IoCs מנוטרלים (Defanged), מגבלות חקירה והמלצות הקשחה אופרטיביות',
        explanation:
          'נטרול קישורים (hxxps:// / [.]) מונע לחיצות שגויות, פירוט מגבלות מראה שקיפות מקצועית, והמלצות ספציפיות (ASR, MFA, gMSA, חוקי זיהוי) מונעות חזרה של האירוע.',
      },
    ],
  },
];

