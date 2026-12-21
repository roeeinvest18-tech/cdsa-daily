import type { Card } from '../../types';

const TOPIC = 'Active Directory Attacks';

export const AD_ATTACKS_CARDS: Card[] = [
  // === Core Easy AD Definition Flashcards (6) ===
  {
    id: 'fc-ad-easy-ad-dc',
    topic: TOPIC,
    subtopic: 'Kerberos (Kerberoasting & AS-REP)',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Active Directory (AD) & Domain Controller (DC)',
    answer: 'מסד נתוני הזהויות בארגון Windows והשרת שאוכף התחברות והרשאות',
    explanation:
      'Active Directory מנהל את כל המשתמשים, המחשבים, הקבוצות והמדיניות (GPO) בארגון. ה-Domain Controller (DC) הוא השרת המרכזי שבודק סיסמאות ומאשר למי מותר לגשת לאילו שרתים וקבצים.',
  },
  {
    id: 'fc-ad-easy-kdc',
    topic: TOPIC,
    subtopic: 'Kerberos (Kerberoasting & AS-REP)',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'KDC (Key Distribution Center)',
    answer: 'שירות חלוקת הכרטיסים ב-DC המורכב מ-AS (אימות ראשוני) ו-TGS (כרטיסי שירות)',
    explanation:
      'ה-KDC רץ על ה-Domain Controller ואחראי על פרוטוקול Kerberos (פורט 88). ה-AS בודק את הסיסמה פעם אחת ומנפיק TGT, וה-TGS מנפיק בהמשך כרטיסים לשירותים ספציפיים.',
  },
  {
    id: 'fc-ad-easy-tgt',
    topic: TOPIC,
    subtopic: 'Kerberos (Kerberoasting & AS-REP)',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'TGT (Ticket Granting Ticket)',
    answer: 'כרטיס הכניסה הראשוני שמאפשר לבקש גישה לשרתים בלי להזין סיסמה שוב',
    explanation:
      'מתועד ב-Event ID 4768. זהו קובץ מוצפן במפתח חשבון krbtgt (שדומה לצמיד כניסה זמני), שמוכיח שהמשתמש כבר הזדהה מול ה-DC.',
  },
  {
    id: 'fc-ad-easy-tgs-spn',
    topic: TOPIC,
    subtopic: 'Kerberos (Kerberoasting & AS-REP)',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'TGS (Service Ticket) & SPN',
    answer: 'כרטיס גישה ספציפי לשירות יעד (כגון SQL), המזוהה לפי שם רשום בשם SPN',
    explanation:
      'SPN (Service Principal Name) מקשר בין שירות לחשבון שמריץ אותו. כשמבקשים גישה אליו (Event ID 4769), מקבלים Service Ticket שמוצפן במפתח של חשבון השירות.',
  },
  {
    id: 'fc-ad-easy-rubeus',
    topic: TOPIC,
    subtopic: 'Kerberos (Kerberoasting & AS-REP)',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Rubeus (כלי ב-Active Directory)',
    answer: 'כלי C# מוכר לאינטראקציה עם כרטיסי Kerberos ולבדיקת חולשות AD',
    explanation:
      'משמש בודקי חדירה ותוקפים לבקשת כרטיסי TGT/TGS, חידושם וזיהוי חולשות כמו Kerberoasting ו-AS-REP Roasting. ב-SOC מחפשים עקבות שלו ב-Sysmon ID 1 ובגל חריג של אירועי 4769.',
  },
  {
    id: 'fc-ad-easy-lsass',
    topic: TOPIC,
    subtopic: 'NTLM, PtH & Spraying',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'lsass.exe',
    answer: 'תהליך הליבה של Windows שמאמת משתמשים ושומר Hashes וכרטיסים בזיכרון',
    explanation:
      'תהליך Local Security Authority Subsystem Service שומר ב-RAM הרשאות לצורך Single Sign-On, ולכן מהווה מטרה מרכזית לגניבת סיסמאות (מזוהה ב-Sysmon ID 10).',
  },

  // === 7 Core AD Attack Flashcards ===
  {
    id: 'fc-ad-kerberoasting',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Kerberoasting',
    answer: 'שליפת כרטיסי TGS עם הצפנת RC4 לפיצוח סיסמאות שירות אופליין',
    explanation:
      'מזוהה ב-Event ID 4769 עם Ticket_Encryption_Type=0x17 (RC4) עבור חשבון שירות (SPN) שאינו חשבון מכונה (לא מסתיים ב-$). שים לב: 4769 עם RC4 לבדו אינו מוכיח Kerberoasting — צריך לבדוק חריגה (burst) מול שירותים לגיטימיים ישנים.',
  },
  {
    id: 'fc-ad-asrep',
    topic: TOPIC,
    type: 'flashcard',
    question: 'AS-REP Roasting',
    answer: 'בקשת TGT לחשבון ללא Kerberos Pre-Authentication לפיצוח אופליין',
    explanation:
      'מזוהה ב-Event ID 4768 כאשר השדה Pre-Auth Type הוא 0 (מבוטל) וההצפנה היא 0x17 (RC4). התוקף מקבל חלק מוצפן בסיסמת המשתמש ללא צורך בסיסמה ראשונית.',
  },
  {
    id: 'fc-ad-pth',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Pass-the-Hash (PtH)',
    answer: 'התחברות ברשת באמצעות NTLM Hash במקום סיסמה בטקסט גלוי',
    explanation:
      'מזוהה ב-Event ID 4624 (LogonType 3 או 9), Event ID 4776 ו-Sysmon ID 10 (גישה ל-LSASS). מאופיין ב-Authentication Package = NTLM ו-Logon Process = NtLmSsp.',
  },
  {
    id: 'fc-ad-dcsync',
    topic: TOPIC,
    type: 'flashcard',
    question: 'DCSync Attack',
    answer: 'התחזות ל-Domain Controller ושליפת כל ה-Hashes מה-NTDS.dit',
    explanation:
      'מזוהה ב-Event ID 4662 על ה-DC: גישה לאובייקט Domain-DNS עם Access Mask 0x100 וזכויות Replication (GUIDs 1131f6aa / 1131f6ad / 89e95b76). שים לב: Event 4662 לבדו אינו מוכיח DCSync או גניבת Hashes — חובה לאמת שהמקור אינו DC ולהצליב עם 4624/רשת.',
  },
  {
    id: 'fc-ad-spray',
    topic: TOPIC,
    type: 'flashcard',
    question: 'Password Spraying',
    answer: 'ניסיון סיסמה נפוצה אחת מול משתמשים רבים במקביל',
    explanation:
      'מזוהה ב-Event ID 4625 או 4771: ריבוי כשלונות התחברות מכתובת IP אחת בחלון זמן קצר, המכוונים למגוון רחב של שמות משתמשים כדי להימנע מנעילת חשבון.',
  },
  {
    id: 'fc-ad-adcs',
    topic: TOPIC,
    type: 'flashcard',
    question: 'ADCS Abuse (ESC1 / ESC8)',
    answer: 'ניצול שרת תעודות (CA) להנפקת תעודה המתחזה למנהל דומיין',
    explanation:
      'מזוהה באירועי Directory Service 4886 (קבלת בקשה) ו-4887 (אישור והנפקה). יש לבדוק בקשות הכוללות שדה SAN (Subject Alternative Name) חשוד או תבנית פגיעה.',
  },
  {
    id: 'fc-ad-gpo-enum',
    topic: TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'GPO Abuse & AD Enumeration (BloodHound)',
    answer: 'סריקת הדומיין ושינוי אובייקטים או מדיניות קבוצתית להשתלטות',
    explanation:
      'מזוהה דרך Event ID 5136 (שינוי אובייקט AD) וכן 5140 / 5145 (נפח חריג של גישה לקבצי SYSVOL ותעבורת LDAP מרוכזת מתחנת קצה אחת).',
  },

  // === Applied MCQ & Fill-in-the-Blank ===
  {
    id: 'ad-4769-kerberoast',
    topic: TOPIC,
    type: 'mcq',
    question:
      'איזה שילוב ב-Event ID 4769 (Kerberos Service Ticket) מעיד על Kerberoasting?',
    code_snippet:
      'EventCode=4769 ServiceName!="krbtgt" TicketEncryptionType="0x17"',
    options: [
      'הצפנת RC4 (0x17) עבור חשבונות שירות ללא סימן $',
      'הצפנת AES256 (0x12) עבור חשבונות מחשב עם סימן $',
      'התחברות מקומית מוצלחת ב-Logon Type 2 מתחנת עבודה',
      'בקשת אימות ראשונית שנחסמה עם קוד שגיאה 4771',
    ],
    option_notes: {
      'הצפנת AES256 (0x12) עבור חשבונות מחשב עם סימן $':
        'חשבונות מחשב ($) מחליפים סיסמה אקראית ארוכה אוטומטית ו-AES256 קשה לפיצוח — זו פעילות AD תקינה לחלוטין.',
      'התחברות מקומית מוצלחת ב-Logon Type 2 מתחנת עבודה':
        'התחברות מקומית נרשמת ב-Event ID 4624 ואינה קשורה לבקשת כרטיסי שירות Kerberos.',
      'בקשת אימות ראשונית שנחסמה עם קוד שגיאה 4771':
        'Event 4771 הוא כישלון אימות מקדים (Pre-Auth) — סימן ל-Brute Force או סיסמה שגויה, לא Kerberoasting.',
    },
    answer:
      'הצפנת RC4 (0x17) עבור חשבונות שירות ללא סימן $',
    explanation:
      'תוקף שמבצע Kerberoasting מבקש TGS עם הצפנת RC4 (0x17) עבור חשבונות משתמש עם SPN כדי לפצח את ה-Hash אופליין מהר יותר.',
  },
  {
    id: 'ad-4768-asrep',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את ה-Event ID של בקשת Kerberos TGT (הרלוונטי לזיהוי AS-REP Roasting כאשר Pre-Authentication מושבת):',
    code_snippet:
      'EventCode=___ PreAuthType="0" TicketEncryptionType="0x17"',
    chips: ['4768', '4769', '4624', '4672'],
    answer: '4768',
    explanation:
      'אירוע 4768 מתעד בקשת TGT (AS-REQ). הערך PreAuthType="0" מעיד שהמשתמש אינו דורש Kerberos Pre-Authentication — חולשת AS-REP Roasting קלאסית.',
  },
  {
    id: 'ad-dcsync-4662',
    topic: TOPIC,
    type: 'mcq',
    question:
      'איזו תבנית ב-Event ID 4662 על Domain Controller מצביעה על מתקפת DCSync (שליפת Hashes מה-NTDS)?',
    code_snippet:
      'EventCode=4662 Properties="*1131f6aa-9c07-11d1-f79f-00c04fc2dcd2*"',
    options: [
      'בקשת Replication Directory Changes מחשבון שאינו DC',
      'יצירת חשבון משתמש חדש בתוך OU של חשבונות אורחים',
      'צירוף שרת חדש לקבוצת Domain Computers דרך ה-DC',
      'נעילה אוטומטית של חשבון לאחר 5 ניסיונות אימות שגויים',
    ],
    option_notes: {
      'יצירת חשבון משתמש חדש בתוך OU של חשבונות אורחים':
        'יצירת חשבון משתמש נרשמת ב-Event 4720, ולא דרך GUIDs של סנכרון Domain-DNS ב-4662.',
      'צירוף שרת חדש לקבוצת Domain Computers דרך ה-DC':
        'שינוי חברות בקבוצה נרשם ב-4728/4732 — אין כאן בקשת Replication של NTDS.',
      'נעילה אוטומטית של חשבון לאחר 5 ניסיונות אימות שגויים':
        'נעילת חשבון מתועדת ב-Event 4740 (או קוד 0xC0000234 ב-4625), ללא קשר ל-DCSync.',
    },
    answer:
      'בקשת Replication Directory Changes מחשבון שאינו DC',
    explanation:
      'ה-GUIDs 1131f6aa ו-1131f6ad מייצגים הרשאות Replicating Directory Changes. רק שרתי DC לגיטימיים אמורים לבצע בקשה זו.',
  },
  {
    id: 'ad-adcs-4886',
    topic: TOPIC,
    type: 'mcq',
    question:
      'באילו מזהי אירוע ואיזה שדה מרכזי נזהה ניצול ADCS (למשל ESC1) להנפקת תעודת התחזות למנהל דומיין?',
    code_snippet:
      'EventCode IN (4886, 4887) Attributes="*SAN:upn=administrator@corp.local*"',
    options: [
      'אירועים 4886 ו-4887 עם שדה SAN המפנה לחשבון פריבילגי',
      'אירועים 4634 ו-4672 עם Logon Type 2 בחשבון מקומי',
      'אירוע 1102 המתעד ניקוי ואיפוס של יומן האבטחה',
      'אירוע 4724 המתעד איפוס סיסמה יזום על ידי האדמין',
    ],
    answer:
      'אירועים 4886 ו-4887 עם שדה SAN המפנה לחשבון פריבילגי',
    explanation:
      'בתבנית ESC1 פגיעה ב-ADCS, התוקף מוסיף SAN של Administrator לבקשת התעודה (4886) ולאחר ההנפקה (4887) משתמש בתעודה לאימות Kerberos כמנהל.',
  },
  {
    id: 'ad-pth-ntlm',
    topic: TOPIC,
    type: 'fill_blank',
    question:
      'השלם את תהליך האימות (Logon Process) באירוע 4624 המעיד על התחברות NTLM ברשת (LogonType 3), כחלק מחקירת Pass-the-Hash:',
    code_snippet:
      'EventCode=4624 LogonType=3 AuthenticationPackageName="NTLM" LogonProcessName="___"',
    chips: ['NtLmSsp', 'Kerberos', 'User32', 'Advapi'],
    answer: 'NtLmSsp',
    explanation:
      'התחברות רשת (LogonType 3) המשתמשת בחבילת NTLM ובתהליך NtLmSsp בין תחנות בדומיין היא אינדיקציה מרכזית ל-Pass-the-Hash או NTLM Relay.',
  },
];
