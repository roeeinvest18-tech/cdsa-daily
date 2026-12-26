import type { Card } from '../../types';

export const PRE_TRIP_EXISTING_EXPANSIONS_CARDS: Card[] = [
  // =========================================================
  // 1. NETWORK & RESPONDER (13 cards)
  // =========================================================
  {
    id: 'pt-net-tcp-udp',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'TCP מול UDP',
    answer: 'TCP אמין עם Handshake ומסירת חבילות מסודרת; UDP מהיר ללא חיבור וללא אישור קבלה',
    explanation:
      'דוגמאות: HTTP/SSH/SMB/RDP משתמשים ב-TCP. שאילתות DNS רגילות, NTP והזרמת מדיה משתמשים לרוב ב-UDP.',
  },
  {
    id: 'pt-net-syn-vs-connect',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'SYN Scan מול TCP Connect Scan',
    answer: 'SYN Scan שולח SYN ושובר ב-RST אחרי SYN-ACK; Connect משלים את כל ה-3-Way Handshake',
    explanation:
      'למה חשוב ל-SOC: שני הסוגים מופיעים כסריקות בלוגי Firewall/IDS; לוגי אפליקציה מתעדים לרוב רק חיבורי Connect מלאים.',
  },
  {
    id: 'pt-net-router-switch',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Router מול Switch',
    answer: 'Switch מחבר מכשירים באותה רשת (Layer 2 / MAC); Router מנתב בין רשתות שונות (Layer 3 / IP)',
    explanation:
      'איך משתמשים בחקירה: ב-Switch מזהים את השקע/פורט הפיזי (MAC); ב-Router/Firewall מנתחים חציית תתי-רשתות.',
  },
  {
    id: 'pt-net-default-gateway',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Default Gateway',
    answer: 'כתובת הנתב שאליה תחנה שולחת כל תעבורה שמיועדת לכתובת מחוץ לתת-הרשת המקומית',
    explanation:
      'למה חשוב ל-SOC: שינוי חריג של ה-Gateway (או ARP Poisoning מולו) עלול להסיט את כל תעבורת התחנה דרך תוקף.',
  },
  {
    id: 'pt-net-dhcp',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'DHCP',
    answer: 'פרוטוקול שמקצה אוטומטית כתובת IP, Subnet Mask, Gateway ו-DNS למכשיר ברשת',
    explanation:
      'למה קריטי ל-SOC: כתובות IP משתנות בזמן — לוגי DHCP Leases הם המפתח כדי לדעת איזו תחנה החזיקה את ה-IP ברגע האירוע.',
  },
  {
    id: 'pt-net-subnet',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Subnet Mask',
    answer: 'מסכה שקובעת איזה חלק בכתובת IP הוא מזהה הרשת ואיזה חלק הוא מזהה המכשיר (Host)',
    explanation:
      'דוגמה: `/24` (`255.255.255.0`) מאפשרת 254 כתובות Host לשימוש (`192.168.1.1` עד `.254`). עוזר להבין מה "פנימי" ומה חוצה סגמנט.',
  },
  {
    id: 'pt-net-vlan',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'VLAN',
    answer: 'הפרדה לוגית של רשת מקומית לסגמנטים מבודדים (למשל משתמשים, שרתים, מצלמות, אורחים)',
    explanation:
      'למה חשוב ל-SOC: סגמנטציה נכונה ב-VLANs מצמצמת משמעותית תנועה רוחבית ומקשה על תוקף להגיע מהמשרד לשרתים.',
  },
  {
    id: 'pt-net-apipa',
    topic: 'Network & Responder',
    subtopic: 'יסודות רשת ו-IP',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'APIPA (169.254.x.x)',
    answer: 'כתובת אוטומטית שמערכת Windows מקצה לעצמה כששרת DHCP אינו זמין',
    explanation:
      'דוגמה לזיהוי: אם תחנה מקבלת `169.254.x.x` במקום IP ארגוני, לרוב מדובר בתקלת רשת/VLAN או ניתוק מ-DHCP (לא תקיפה בפני עצמה).',
  },
  {
    id: 'pt-net-dga',
    topic: 'Network & Responder',
    subtopic: 'Responder, C2 & Suricata',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'DGA (Domain Generation Algorithm)',
    answer: 'אלגוריתם שמייצר בנוזקה מאות שמות דומיין אקראיים ביום כדי לאתר שרת C2 גיבוי',
    explanation:
      'איך מזהים: זינוק של שאילתות DNS לדומיינים ארוכים וחסרי משמעות (אנטרופיה גבוהה) שמחזירות NXDOMAIN.',
  },
  {
    id: 'pt-net-dns-spoofing',
    topic: 'Network & Responder',
    subtopic: 'Responder, C2 & Suricata',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'DNS Spoofing',
    answer: 'זיוף תשובת DNS כדי לנתב משתמש לכתובת IP בשליטת תוקף במקום השרת האמיתי',
    explanation:
      'איך מזהים: דומיין ארגוני שמתורגם לפתע ל-IP לא צפוי בלוגי `dns.log` או Sysmon 22.',
  },
  {
    id: 'pt-net-arp-poisoning',
    topic: 'Network & Responder',
    subtopic: 'Responder, C2 & Suricata',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'ARP Cache Poisoning',
    answer: 'שליחת תשובות ARP מזויפות כדי להצמיד IP של שרת או Gateway לכתובת ה-MAC של תוקף',
    explanation:
      'איך מזהים: התראות ב-Switch/IDS על אותה כתובת MAC המזדהה ככמה IPs או IP של Gateway שמשנה MAC בפתאומיות.',
  },
  {
    id: 'pt-net-logs-compare',
    topic: 'Network & Responder',
    subtopic: 'Wireshark & TShark',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Firewall Logs מול Network/Flow Logs מול Proxy Logs',
    answer: 'Firewall = Allow/Deny ברמת IP/פורט; Flow = נפח וזמנים; Proxy = URL מלא, User-Agent וקודי HTTP',
    explanation:
      'מתי משתמשים במה: Proxy הוא הטוב ביותר לחקירת גלישת HTTP/HTTPS, Firewall לבדיקת חסימות ו-Flow לאיתור נפחי העברה ו-Beaconing.',
  },
  {
    id: 'pt-net-pcap-scenario',
    topic: 'Network & Responder',
    subtopic: 'Wireshark & TShark',
    difficulty: 'hard',
    type: 'mcq',
    question: 'ב-PCAP נראו 300 פניות DNS בדקה לתתי-דומיינים אקראיים של 50 תווים תחת `a1b2.example-test.com` מסוג TXT. במה חושדים?',
    options: [
      'עדכון שעון תקין מול שרת NTP',
      'DNS Tunneling או C2 מעל DNS',
      'התחברות RDP רגילה בפורט 3389',
      'תעבורת ARP Cache בתוך ה-VLAN',
    ],
    answer: 'DNS Tunneling או C2 מעל DNS',
    option_notes: {
      'עדכון שעון תקין מול שרת NTP': 'NTP משתמש ב-UDP 123 ואינו מייצר שאילתות DNS ארוכות מסוג TXT.',
      'התחברות RDP רגילה בפורט 3389': 'RDP אינו עובר בשאילתות TXT ארוכות ומוצפנות מעל DNS.',
      'תעבורת ARP Cache בתוך ה-VLAN': 'ARP פועל בשכבה 2 ברשת המקומית ללא דומיינים או רשומות TXT.',
    },
    explanation:
      'רצף שאילתות TXT/A ארוכות ומקודדות לאותו דומיין בסיס הוא דגל אדום מובהק ל-DNS Tunneling. הצעד הבא: להצליב ב-Sysmon 22 איזה תהליך יזם את השאילתות ולבדוק אנטרופיה ו-Proxy.',
  },

  // =========================================================
  // 2. DETECTION ENGINEERING (9 cards)
  // =========================================================
  {
    id: 'pt-det-sigma',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Sigma Rules',
    answer: 'פורמט פתוח (YAML) לכתיבת כללי זיהוי לוגים אחידים שניתן להמיר לכל SIEM (Splunk/Elastic/Sentinel)',
    explanation:
      'חלקים עיקריים: `logsource`, `detection` (שדות ו-`condition`), `level` ו-`falsepositives`. חוסך תלות בכלי SIEM בודד.',
  },
  {
    id: 'pt-det-yara',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'YARA Rules',
    answer: 'חוקי זיהוי מבוססי מחרוזות ובתים (Hex) לזיהוי וסיווג קבצים זדוניים או תהליכים בזיכרון',
    explanation:
      'מבנה בסיסי: `meta`, `strings` (`$a = "..."`) ו-`condition` (למשל `uint16(0) == 0x5A4D and any of them`).',
  },
  {
    id: 'pt-det-suricata',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Suricata Rules',
    answer: 'חוקי IDS/IPS רב-תהליכים לניתוח תעבורת רשת והפקת התראות מובנות (לרוב `eve.json`)',
    explanation:
      'תומך גם בניתוח פרוטוקולי שכבה 7 (HTTP/DNS/TLS) וברישום תעבורה עשיר להצלבה מול לוגי תחנות.',
  },
  {
    id: 'pt-det-snort',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Snort Rules',
    answer: 'מנוע IDS/IPS קלאסי לזיהוי חתימות ברשת לפי כותרת (IP/פורט/כיוון) ו-options (`msg`, `content`, `sid`)',
    explanation:
      'דוגמה למבנה: `alert tcp any any -> $HOME_NET 445 (msg:"..."; content:"..."; sid:1000001; rev:1;)`.',
  },
  {
    id: 'pt-det-sig-vs-behav',
    topic: 'Detection Engineering',
    subtopic: 'Baselines, אנומליות והפחתת FP',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Signature-based מול Behavior-based Detection',
    answer: 'Signature מחפש חתימה ידועה (Hash/מחרוזת); Behavior מזהה דפוס פעולה חריג גם אם הקובץ חדש',
    explanation:
      'שינוי קטן בקובץ עוקף חתימת Hash, אבל אינו משנה התנהגות כמו `winword.exe` שפותח `powershell.exe` מקודד.',
  },
  {
    id: 'pt-det-threshold',
    topic: 'Detection Engineering',
    subtopic: 'Baselines, אנומליות והפחתת FP',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Detection Threshold',
    answer: 'הרף המספרי (כמות אירועים בחלון זמן) שמעליו כלל זיהוי מפעיל התראה',
    explanation:
      'איזון קריטי: רף נמוך מדי יוצר עומס התראות שווא (FP); רף גבוה מדי מפספס תקיפות שקטות (FN).',
  },
  {
    id: 'pt-det-validation',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Detection Validation',
    answer: 'בדיקה מבוקרת שכלל זיהוי באמת מקפיץ התראה כשמתרחשת פעילות בדיקה (ותקינות הלוגים)',
    explanation:
      'למה חשוב: כלל שנכתב נכון בתיאוריה עלול לא לעבוד לעולם אם שם שדה השתנה או ש-Audit Policy לא הופעלה.',
  },
  {
    id: 'pt-det-fill-sigma',
    topic: 'Detection Engineering',
    subtopic: 'אסטרטגיות זיהוי ו-Threat Hunting',
    difficulty: 'medium',
    type: 'fill_blank',
    question: 'השלם את החלק בכלל Sigma שמגדיר מהו התנאי הלוגי להפעלת ההתראה מתוך ה-selections:',
    code_snippet: 'detection:\n  selection:\n    EventID: 4688\n  __________: selection',
    chips: ['condition', 'logsource', 'falsepositives', 'references'],
    answer: 'condition',
    explanation:
      'בכלל Sigma, השדה `condition` מחבר בין קבוצות החיפוש (למשל `selection and not filter`) וקובע מתי תיפלט התראה.',
  },
  {
    id: 'pt-det-mcq-gap',
    topic: 'Detection Engineering',
    subtopic: 'Baselines, אנומליות והפחתת FP',
    difficulty: 'hard',
    type: 'mcq',
    question: 'נכתב כלל לזיהוי Kerberoasting על בסיס Event 4769, אך בהרצת בדיקה לא התקבלה אף התראה. מהי הסיבה הראשונה שכדאי לבדוק?',
    options: [
      'שהמערכת לא שמרה Event 4769 (Audit/איסוף)',
      'שצריך להחליף את שרת ה-DNS בשרת HTTP',
      'שצבע הדשבורד ב-SIEM אינו מוגדר אדום',
      'שלא בוצע שימוש ב-NAT עבור כל תחנה',
    ],
    answer: 'שהמערכת לא שמרה Event 4769 (Audit/איסוף)',
    option_notes: {
      'שצריך להחליף את שרת ה-DNS בשרת HTTP': 'אירוע 4769 מגיע מה-DC (Kerberos) ואין לו קשר להחלפת שרת DNS.',
      'שצבע הדשבורד ב-SIEM אינו מוגדר אדום': 'עיצוב דשבורד אינו משפיע על הפעלת חוקי זיהוי.',
      'שלא בוצע שימוש ב-NAT עבור כל תחנה': 'Kerberoasting מתבצע פנימית מול ה-DC ולא דורש NAT.',
    },
    explanation:
      'ב-Detection Engineering בודקים תמיד את ה-Logging Prerequisite לפני שמאשימים את הלוגיקה: האם `Audit Kerberos Service Ticket Operations` מופעל על כל ה-DCs והאם הלוגים מגיעים ל-SIEM.',
  },

  // =========================================================
  // 3. SPLUNK SPL & ELASTIC (7 cards)
  // =========================================================
  {
    id: 'pt-spl-lookup',
    topic: 'Splunk SPL & KQL',
    subtopic: 'פקודות SPL בסיסיות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'SPL: lookup',
    answer: 'פקודה שמעשירה תוצאות חיפוש מתוך טבלת עזר (CSV) — למשל הוספת תפקיד עובד לשם משתמש',
    explanation:
      'דוגמה: `| lookup privileged_users.csv user OUTPUT role is_admin`. חיוני להפחתת FP וזיהוי חשבונות רגישים.',
  },
  {
    id: 'pt-spl-inputlookup',
    topic: 'Splunk SPL & KQL',
    subtopic: 'פקודות SPL בסיסיות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'SPL: inputlookup',
    answer: 'קורא טבלת lookup (CSV/KVStore) ישירות כמקור הנתונים הראשי של החיפוש',
    explanation:
      'דוגמה: `| inputlookup bad_ips.csv` — משמש לבדיקת רשימות IOCs, נכסים או הוספת תנאי subsearch.',
  },
  {
    id: 'pt-spl-coalesce',
    topic: 'Splunk SPL & KQL',
    subtopic: 'פקודות SPL בסיסיות',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'SPL: coalesce()',
    answer: 'פונקציית eval שמחזירה את הערך הראשון שאינו ריק (null) מרשימת שדות',
    explanation:
      'שימושי בקורלציה בין sourcetypes שונים: `| eval user=coalesce(TargetUserName, Account_Name, User)`.',
  },
  {
    id: 'pt-spl-spath',
    topic: 'Splunk SPL & KQL',
    subtopic: 'פקודות SPL בסיסיות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'SPL: spath',
    answer: 'חילוץ שדות מלוגים מובנים בפורמט JSON או XML (כגון Suricata eve.json)',
    explanation:
      'דוגמה: `| spath input=_raw path=http.url output=url`. חוסך כתיבת Regex מורכב עבור לוגי ענן/JSON.',
  },
  {
    id: 'pt-spl-timechart',
    topic: 'Splunk SPL & KQL',
    subtopic: 'פקודות SPL בסיסיות',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'SPL: timechart',
    answer: 'מציג ספירה או חישוב על ציר זמן (buckets) לזיהוי קפיצות, תבניות ושיאי פעילות',
    explanation:
      'דוגמה: `| timechart span=5m count by EventCode`. כלי מעולה לזיהוי Brute Force, Beaconing ודפוסי נפח.',
  },
  {
    id: 'pt-kql-kibana-vs-kusto',
    topic: 'Splunk SPL & KQL',
    subtopic: 'Elastic & Sentinel KQL',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Kibana KQL מול Microsoft Kusto KQL',
    answer: 'שתי שפות שונות עם אותו קיצור: Kibana KQL מסננת שדות ב-Elastic; Kusto KQL היא שפת pipelines ב-Sentinel/MDE',
    explanation:
      'אל תערבב תחביר: ב-Elastic/Kibana כותבים `event.code: 4625 and user.name: "admin"`. ב-Microsoft Sentinel/Defender כותבים `SecurityEvent | where EventID == 4625 | summarize count() by Computer`.',
  },
  {
    id: 'pt-spl-fill-coalesce',
    topic: 'Splunk SPL & KQL',
    subtopic: 'שאילתות ציד ב-Splunk',
    difficulty: 'medium',
    type: 'fill_blank',
    question: 'השלם את הפונקציה ב-Splunk שמאחדת שם משתמש משני שמות שדות שונים בקורלציה בין לוגים:',
    code_snippet: '| eval unified_user = __________(TargetUserName, User)',
    chips: ['coalesce', 'mvindex', 'strftime', 'round'],
    answer: 'coalesce',
    explanation:
      'כאשר משלבים Security Logs (`TargetUserName`) עם Sysmon (`User`), `coalesce()` שולפת את הערך הראשון שקיים ולא ריק.',
  },

  // =========================================================
  // 4. SOC INTERVIEW PREP (4 cards)
  // =========================================================
  {
    id: 'pt-int-virus-vs-malware',
    topic: 'SOC Interview Prep',
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Virus מול Malware (שאלת ריאיון)',
    answer: 'Malware הוא שם המשפחה לכל תוכנה זדונית; Virus הוא סוג ספציפי שנדבק לקבצים',
    explanation:
      'כולנו מכירים "וירוס", אבל בריאיון SOC מדברים מדויק: Ransomware, Trojan, Worm, Spyware ו-Virus הם כולם תתי-סוגים של Malware.',
  },
  {
    id: 'pt-int-av-edr-xdr',
    topic: 'SOC Interview Prep',
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'AV מול EDR מול XDR',
    answer: 'AV בודק חתימות קבצים; EDR מנטר התנהגות בקצה; XDR מאחד טלמטריה מקצה, רשת, מייל וענן',
    explanation:
      'בריאיון: הדגש ש-AV מתמקד במניעה בסיסית, EDR נותן נראות ותגובה (בידוד, Process Tree), ו-XDR מצמצם "אזורים מתים" בין מקורות.',
  },
  {
    id: 'pt-int-proxy-fw-waf',
    topic: 'SOC Interview Prep',
    subtopic: 'מושגי יסוד וכלים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Proxy מול Firewall מול WAF',
    answer: 'Firewall מסנן IP/פורטים; Proxy מתווך גלישת משתמשים החוצה (URL); WAF מגן על אפליקציות ווב נכנסות',
    explanation:
      'דרך לזכור: Firewall = שומר שער רשת; Proxy = נציג יציאה לאינטרנט; WAF = שומר ראש ייעודי לשרת הווב.',
  },
  {
    id: 'pt-int-mfa-impossible',
    topic: 'SOC Interview Prep',
    subtopic: 'תרחישי ריאיון מעשיים',
    difficulty: 'hard',
    type: 'mcq',
    question: 'עובד אישר התראת MFA אחרי 15 דחיות רצופות בלילה, ומיד נרשמה התחברות ממדינה מרוחקת. אילו שני תרחישים זוהו?',
    options: [
      'MFA Fatigue (Push Bombing) ו-Impossible Travel',
      'Pass-the-Hash וזיוף תעודת SSL פנימית',
      'ARP Poisoning וסריקת פורטים SYN',
      'DOM-based XSS ו-Directory Traversal',
    ],
    answer: 'MFA Fatigue (Push Bombing) ו-Impossible Travel',
    option_notes: {
      'Pass-the-Hash וזיוף תעודת SSL פנימית': 'מדובר בהתחברות זהות עם MFA ולא בשליחת NTLM Hash או תעודת SSL.',
      'ARP Poisoning וסריקת פורטים SYN': 'אלו מתקפות רשת מקומית וסריקה, לא תקיפת MFA/מיקום גיאוגרפי.',
      'DOM-based XSS ו-Directory Traversal': 'אלו חולשות אפליקציית ווב ולא אירוע אימות משתמש.',
    },
    explanation:
      'MFA Fatigue הוא שליחת מבול אישורי Push עד שהמשתמש נכנע. Impossible Travel הוא כניסה משני מקומות רחוקים בזמן בלתי אפשרי (תמיד מאמתים מול VPN/סלולר לפני הכרזת פריצה).',
  },

  // =========================================================
  // 5. ACTIVE DIRECTORY ATTACKS (4 cards)
  // =========================================================
  {
    id: 'pt-ad-hierarchy',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות Active Directory',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Forest, Tree, Domain, OU ו-Schema ב-AD',
    answer: 'Forest = גבול אבטחה עליון; Tree = קבוצת דומיינים חולקי שם; OU = מיכל לניהול/GPO; Schema = הגדרת סוגי אובייקטים',
    explanation:
      'למה חשוב ל-SOC: ל-Forest יש Trust פנימי ו-Schema משותף. פשרת Domain Admin ב-Child Domain עלולה במקרים מסוימים להשפיע על ה-Forest כולו.',
  },
  {
    id: 'pt-ad-acl-dacl-sacl',
    topic: 'Active Directory Attacks',
    subtopic: 'יסודות Active Directory',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'ACL, ACE, DACL ו-SACL',
    answer: 'DACL קובע מי רשאי לגשת; SACL קובע מה יתועד בלוג (Auditing); שניהם רשימות של כללי ACE',
    explanation:
      'למה קריטי ל-SOC: בלי SACL מתאים על אובייקט, אירועים כמו Event 4662 או 4663 פשוט לא יירשמו בלוג האבטחה.',
  },
  {
    id: 'pt-ad-dcshadow',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'DCShadow',
    answer: 'טכניקה שבה תוקף עם הרשאות גבוהות רושם מכונה כ-DC זמני כדי להזריק שינויים לשכפול AD',
    explanation:
      'איך מזהים: יצירת אובייקטי שרת/nTDSDSA ב-Configuration Partition (Event 5137), הוספת SPN של `GC/` או `E3514235-...` ואירועי 4662 חריגים.',
  },
  {
    id: 'pt-ad-rbcd',
    topic: 'Active Directory Attacks',
    subtopic: 'התקפות, תנועה רוחבית והקשחה',
    difficulty: 'hard',
    type: 'flashcard',
    question: 'RBCD (Resource-Based Constrained Delegation)',
    answer: 'מנגנון האצלה ב-AD שבו אובייקט היעד קובע מי רשאי להתחזות אליו (דרך `msDS-AllowedToActOnBehalfOfOtherIdentity`)',
    explanation:
      'איך מזהים: ניטור Event ID 5136 על שינוי התכונה `msDS-AllowedToActOnBehalfOfOtherIdentity` באובייקט מחשב או שרת.',
  },

  // =========================================================
  // 6. WINDOWS EVENT IDS & SYSMON (3 cards)
  // =========================================================
  {
    id: 'pt-win-5136',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Windows Event IDs',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 5136',
    answer: 'שינוי תכונה (Attribute) באובייקט Active Directory (כגון GPO, SPN או הרשאות האצלה)',
    explanation:
      'דרישת תיעוד: נרשם רק ב-DCs ודורש הפעלת `Audit Directory Service Changes` ו-SACL על האובייקט.',
  },
  {
    id: 'pt-win-4719',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'Windows Event IDs',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'Event ID 4719',
    answer: 'שינוי מדיניות הביקורת של Windows (System Audit Policy Was Changed)',
    explanation:
      'למה קריטי ל-SOC: תוקפים משביתים מדיניות Audit כדי לעבוד בחשכה (Defense Evasion) — התראה בעדיפות גבוהה!',
  },
  {
    id: 'pt-win-4778-4779-1149',
    topic: 'Windows Event IDs & Sysmon',
    subtopic: 'אימות, קורלציה ולוגים משלימים',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Event IDs 4778 / 4779 ו-RDP 1149',
    answer: '4778 = התחברות מחדש לסשן RDP; 4779 = ניתוק סשן; 1149 = אימות ראשוני ב-TerminalServices-RemoteConnectionManager',
    explanation:
      'זהירות בחקירה: Event 1149 נרשם בלוג ייעודי לפני סיום הלוגון המלא, ולכן להוכחת כניסה מוצלחת מצליבים מול 4624 Type 10 ו-4778.',
  },

  // =========================================================
  // 7. WINDOWS INTERNALS (2 cards)
  // =========================================================
  {
    id: 'pt-wi-pe-hives',
    topic: 'Windows Internals',
    subtopic: 'תהליכים ו-Process Tree',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'PE File Structure ו-Registry Hives',
    answer: 'PE = פורמט EXE/DLL (`MZ` header, Sections, Imports); Hives = קבצי המסד של ה-Registry (SAM, SYSTEM, SOFTWARE, NTUSER.DAT)',
    explanation:
      'למה חשוב ל-SOC: בדיקת Import Table וכותרות PE מסייעת ל-Static Analysis; ניתוח Registry Hives חושף משתמשים, שירותים ו-Persistence.',
  },
  {
    id: 'pt-wi-privileges',
    topic: 'Windows Internals',
    subtopic: 'הרשאות, Tokens ו-UAC',
    difficulty: 'hard',
    type: 'mcq',
    question: 'איזו הרשאה ב-Access Token מאפשרת לתהליך לפתוח תהליכים אחרים (כמו `lsass.exe`) לצורך קריאת זיכרון?',
    options: [
      'SeChangeNotifyPrivilege',
      'SeDebugPrivilege',
      'SeTimeZonePrivilege',
      'SeShutdownPrivilege',
    ],
    answer: 'SeDebugPrivilege',
    option_notes: {
      'SeChangeNotifyPrivilege': 'הרשאה שגרתית לעקיפת בדיקת מעבר תיקיות (Bypass traverse checking) — נפוצה אצל כל משתמש.',
      'SeTimeZonePrivilege': 'מאפשרת רק שינוי אזור זמן במחשב ואינה מעניקה גישה לזיכרון תהליכים.',
      'SeShutdownPrivilege': 'מאפשרת כיבוי/אתחול המחשב בלבד ולא פתיחת Handles ל-lsass.exe.',
    },
    explanation:
      '`SeDebugPrivilege` (יחד עם `SeImpersonatePrivilege` להתחזות Token ו-`SeBackupPrivilege` לקריאת קבצים מוגנים) נבדקת באירוע 4672 בעת התחברות.',
  },

  // =========================================================
  // 8. MEMORY FORENSICS & VOLATILITY 3 (2 cards)
  // =========================================================
  {
    id: 'pt-mem-page-hiber',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'pagefile.sys מול hiberfil.sys',
    answer: 'pagefile.sys שומר דפי זיכרון שנדחקו לדיסק בזמן ריצה; hiberfil.sys שומר תמונת RAM מלאה במצב שינה (Hibernation)',
    explanation:
      'למה חשוב ל-DFIR: שניהם עשויים להכיל שאריות סיסמאות, מחרוזות ופקודות גם אחרי שהתהליך נסגר (בדיקת Swap/Hibernation).',
  },
  {
    id: 'pt-mem-vol-plugins',
    topic: 'Memory Forensics & Volatility 3',
    subtopic: 'Volatility 3 — תהליכים וזיכרון',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Volatility 3: netscan / malfind / dlllist',
    answer: 'netscan = חיבורי רשת ופורטים; malfind = אזורי זיכרון RWX חשודים להזרקה; dlllist = מודולים שנטענו לתהליך',
    explanation:
      'זהירות אנליסט: תוצאת `malfind` (RWX) היא אינדיקציה חשודה — לא הוכחה אוטומטית (גם דפדפנים ומנועי JIT/NET משתמשים ב-RWX).',
  },

  // =========================================================
  // 9. DFIR & VELOCIRAPTOR (1 card)
  // =========================================================
  {
    id: 'pt-dfir-artifacts-pack',
    topic: 'DFIR & Velociraptor',
    subtopic: 'ארטיפקטים פורנזיים',
    difficulty: 'medium',
    type: 'flashcard',
    question: '$LogFile, ShellBags, BAM ו-FTK Imager',
    answer: '$LogFile = יומן עסקאות NTFS; ShellBags = תיקיות שנפתחו ב-GUI; BAM = רישום הרצה אחרון; FTK Imager = איסוף תמונת דיסק/זיכרון',
    explanation:
      'דגש דיוק: ShellBags מוכיח עיון בתיקייה (לא פתיחת קובץ ספציפי); BAM מסייע להרצות אחרונות אך נשמר לפרק זמן מוגבל.',
  },

  // =========================================================
  // 10. TIMELINE & TIME SYNC (1 card)
  // =========================================================
  {
    id: 'pt-tl-ntp',
    topic: 'Timeline & Time Sync',
    subtopic: 'שעונים, UTC ו-Clock Skew',
    difficulty: 'easy',
    type: 'flashcard',
    question: 'NTP (Network Time Protocol)',
    answer: 'פרוטוקול סנכרון שעונים ברשת (UDP 123) ששומר על עקביות זמנים בין שרתים ותחנות',
    explanation:
      'למה קריטי ל-DFIR: תקלה בסנכרון NTP גורמת ל-Clock Skew שמבלבלת את סדר האירועים בציר זמן חוצה-מחשבים.',
  },

  // =========================================================
  // 11. LINUX FORENSICS (1 card)
  // =========================================================
  {
    id: 'pt-lin-sec-tools',
    topic: 'Linux Forensics',
    subtopic: 'פקודות חקירה ו-Live Triage',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'iptables, auditd, chmod ו-chown',
    answer: 'iptables = חומת אש Linux; auditd = מערכת ביקורת תהליכים וקבצים; chmod = הרשאות; chown = שינוי בעלים',
    explanation:
      'איך מזהים: בחקירת Linux בודקים כללי `iptables -L -n` (חסימות/הפניות), לוגי `auditd` ב-`/var/log/audit/audit.log` ושינויי `chmod +x` בתיקיות זמניות כמו `/tmp`.',
  },

  // =========================================================
  // 12. MITRE ATT&CK (1 card)
  // =========================================================
  {
    id: 'pt-mitre-killchain',
    topic: 'MITRE ATT&CK',
    subtopic: 'מבנה MITRE ומתודולוגיית מיפוי',
    difficulty: 'medium',
    type: 'flashcard',
    question: 'Cyber Kill Chain (7 שלבים) מול MITRE ATT&CK',
    answer: 'Kill Chain ליניארי (Recon → Actions on Objectives); MITRE הוא מטריצה מפורטת של טקטיקות וטכניקות לאחר החדירה',
    explanation:
      '7 השלבים של Lockheed Martin: Reconnaissance, Weaponization, Delivery, Exploitation, Installation, C2, Actions on Objectives.',
  },

  // =========================================================
  // 13. SOC WORKFLOW & REPORTING (1 card)
  // =========================================================
  {
    id: 'pt-soc-first15',
    topic: 'SOC Workflow & Reporting',
    subtopic: 'מתודולוגיה ודוח CDSA',
    difficulty: 'hard',
    type: 'flashcard',
    question: '15 הדקות הראשונות בחקירת התראה קריטית (Triage & Containment)',
    answer: 'אמת התראה → הגדר היקף (Scope: חשבונות/תחנות/IPs) → החלט על בלימה קצרת טווח → הסלם עם ראיות מתועדות',
    explanation:
      'הבדל מפתח: Short-Term Containment (בידוד תחנה, חסימת IP זמנית, כיבוי חשבון) עוצר נזק מיד; Long-Term Containment מתקן שורש ומכין להחלמה (Eradication & Recovery).',
  },
];
