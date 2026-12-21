import type { Card } from '../../types';

const NET_TOPIC = 'Network & Responder';
const LINUX_TOPIC = 'Linux Forensics';
const SOC_TOPIC = 'SOC Workflow & Reporting';

export const NETWORK_LINUX_SOC_CARDS: Card[] = [
  // =========================================================================
  // 1. Network & Responder (10 Flashcards + 5 Applied)
  // =========================================================================
  {
    id: 'fc-zeek-conn',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Zeek: conn.log',
    answer: 'סיכום כל חיבורי ה-IP/TCP/UDP (זמנים, נפחים, פורטים ומצב חיבור)',
    explanation:
      'קובץ הליבה של Zeek למעקב אחר תקשורת רשת. הערך conn_state="S0" מעיד שנשלח SYN ללא מענה (סריקה או C2 לא זמין), SF מציין סגירה תקינה ו-REJ מציין דחייה אקטיבית.',
  },
  {
    id: 'fc-zeek-dns',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Zeek: dns.log',
    answer: 'תיעוד מלא של שאילתות ותשובות DNS כולל כתובות IP שהוחזרו',
    explanation:
      'מאפשר לאתר פניות לדומיינים זדוניים, שאילתות ארוכות וחריגות המעידות על DNS Tunneling, וחיבור בין דומיין חשוד לכתובת IP בזמן התקיפה.',
  },
  {
    id: 'fc-zeek-http',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Zeek: http.log',
    answer: 'לוג בקשות HTTP: שיטות (GET/POST), User-Agents, URIs וקודי תשובה',
    explanation:
      'חיוני לבדיקת ניסיונות ניצול אפליקציית ווב (Web Shell / SQLi) וזיהוי הורדת Payloads. שים לב: קוד HTTP 200 לבדו אינו מוכיח שהניצול הצליח — צריך לבדוק את תוכן/גודל התגובה, לוגי השרת וטלמטריית הקצה.',
  },
  {
    id: 'fc-zeek-ssl',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Zeek: ssl.log',
    answer: 'תיעוד תעודות SSL/TLS, גרסאות הצפנה וערכי SNI בתעבורת HTTPS',
    explanation:
      'גם כשהתוכן מוצפן, ssl.log חושף לאיזה שם שרת (SNI) התבצע החיבור, פרטי התעודה (Self-Signed חשוד) וטביעות אצבע של שרתים זדוניים.',
  },
  {
    id: 'fc-zeek-files',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Zeek: files.log',
    answer: 'זיהוי קבצים שעברו ברשת, סוג הקובץ (MIME) וה-Hashes שלהם',
    explanation:
      'מתעד כל קובץ שהורד או הועלה ברשת (HTTP/SMB) ושומר MD5/SHA1/SHA256 לזיהוי מהיר של Payload זדוני.',
  },
  {
    id: 'fc-zeek-smb',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Zeek: smb_files.log',
    answer: 'תיעוד גישה ופעולות על קבצים מעל פרוטוקול SMB ברשת',
    explanation:
      'מראה אילו קבצים נפתחו, נקראו או נכתבו לשיתופי רשת (כמו ADMIN$ או C$), מה שעוזר לאתר תנועה רוחבית או הוצאת מידע.',
  },
  {
    id: 'fc-zeek-kerberos',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Zeek: kerberos.log',
    answer: 'לוג בקשות אימות Kerberos, שמות משתמשים ו-SPNs ברשת',
    explanation:
      'מסייע בזיהוי Kerberoasting, AS-REP Roasting ושימוש בכרטיסים מזויפים ישירות מתוך תעבורת הרשת.',
  },
  {
    id: 'fc-ws-sni',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Wireshark: tls.handshake.extensions_server_name',
    answer: 'חילוץ שדות SNI (שם הדומיין) מתוך תעבורת HTTPS מוצפנת',
    explanation:
      'פילטר תצוגה המציג את שמות השרתים שאליהם בוצעו חיבורי TLS מוצפנים, עוד לפני שהתוכן מוצפן במנהרת ה-TLS.',
  },
  {
    id: 'fc-ws-synscan',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Wireshark: tcp.flags.syn == 1 && tcp.flags.ack == 0',
    answer: 'זיהוי סריקות פורטים (Port Scanning / SYN Scan)',
    explanation:
      'מאתר חבילות פתיחת חיבור (SYN בלבד ללא ACK). מספר רב של חבילות כאלה מאותו מקור לפורטים שונים מעיד על סריקת רשת (כגון Nmap).',
  },
  {
    id: 'llmnr-ports',
    topic: NET_TOPIC,
    type: 'flashcard',
    question: 'Responder (LLMNR & NBT-NS Poisoning)',
    answer: 'האזנה בפורטים UDP 5355 (LLMNR) ו-UDP 137 (NBT-NS) לגניבת NetNTLM Hash',
    explanation:
      'כאשר שאילתת DNS נכשלת, Windows משדרת קריאה ברשת המקומית ו-Responder מתחזה לשרת היעד כדי ללכוד את ה-Hash. מניעה: השבתת LLMNR ו-NBT-NS ב-GPO וניטור Sysmon ID 22.',
  },
  {
    id: 'tshark-http-filter',
    topic: NET_TOPIC,
    type: 'fill_blank',
    question:
      'השלם את הדגל ב-tshark להפעלת Display Filter שמוצא רק בקשות HTTP POST חשודות ב-PCAP:',
    code_snippet:
      'tshark -r capture.pcap ___ "http.request.method == POST" -T fields -e ip.src -e http.host',
    chips: ['-Y', '-f', '-r', '-w'],
    answer: '-Y',
    explanation:
      'ב-tshark הדגל -Y מפעיל Display Filter (בסגנון Wireshark), בעוד הדגל -f מיועד ל-Capture Filter (תחביר BPF).',
  },
  {
    id: 'net-beacon-jitter',
    topic: NET_TOPIC,
    type: 'mcq',
    question:
      'כאשר מנתחים תעבורת C2 (Command & Control) ברשת, מה מעיד על Beaconing עם Jitter?',
    code_snippet:
      'Connections to 185.220.101.x:443 every ~60s (+/- 15%) with small constant byte sizes',
    options: [
      'קשרים מחזוריים עם סטייה אקראית קלה וגודל מנות קבוע',
      'הורדת קובץ ISO גדול משרת העדכונים הרשמי של Microsoft',
      'שידור Multicast מקומי של פרוטוקול mDNS בפורט 5353 ברשת',
      'שאילתות NTP תקופתיות לסנכרון שעון מול שרת הזמן הארגוני',
    ],
    answer:
      'קשרים מחזוריים עם סטייה אקראית קלה וגודל מנות קבוע',
    explanation:
      'כלים כמו Cobalt Strike או Sliver מוסיפים Jitter כדי לשבור מרווחים מדויקים של שניות, אך בדיקת תדירות החיבורים וגודל התעבורה חושפת אותם.',
  },
  {
    id: 'tshark-conv-tcp',
    topic: NET_TOPIC,
    type: 'fill_blank',
    question:
      'השלם את הפקודה ב-tshark להצגת טבלת סיכום של כל שיחות ה-TCP בקובץ PCAP:',
    code_snippet:
      'tshark -r capture.pcap -q -z ___,tcp',
    chips: ['conv', 'http', 'dns', 'stat'],
    answer: 'conv',
    explanation:
      'האפשרות -q -z conv,tcp מפיקה סיכום מהיר של זוגות ה-IP והפורטים שהחליפו את נפח התעבורה הגדול ביותר בשיחות TCP.',
  },
  {
    id: 'wireshark-export-objects',
    topic: NET_TOPIC,
    type: 'mcq',
    question:
      'בניתוח קובץ PCAP ב-Wireshark, איזו פעולת תפריט מאפשרת לחלץ קבצים שהועברו בתעבורת HTTP או SMB כדי לבדוק את ה-Hash שלהם?',
    code_snippet:
      'Wireshark Menu -> File -> ... -> HTTP / SMB',
    options: [
      'File -> Export Objects -> HTTP / SMB',
      'Statistics -> Protocol Hierarchy Summary',
      'Analyze -> Expert Information Window',
      'Statistics -> Endpoints & Conversations',
    ],
    answer: 'File -> Export Objects -> HTTP / SMB',
    explanation:
      'האפשרות Export Objects שולפת קבצי הרצה, סקריפטים ומסמכים שעברו ברשת ומאפשרת לחשב עליהם SHA256 ולנתח אותם.',
  },
  {
    id: 'suricata-ids-triage',
    topic: NET_TOPIC,
    type: 'mcq',
    question:
      'התקבלה התראה ב-Suricata (eve.json). לפי כלל הכרעת ה-IDS, האם מספיק להסתמך על החתימה כדי לקבוע True Positive?',
    code_snippet:
      "jq 'select(.event_type==\"alert\") | {ts:.timestamp, src:.src_ip, dst:.dest_ip, sig:.alert.signature}' eve.json",
    options: [
      'לא — מאמתים קוד תשובה תקין (200 OK) ומצליבים מול Sysmon 1 או 4688',
      'כן — כל התראה בדרגת חומרה גבוהה ב-Suricata היא True Positive ודאי',
      'לא — יש להמתין להתראת חסימה של ה-Firewall לפני שפותחים חקירה',
      'כן — כל עוד כתובת המקור שייכת לטווח IP חיצוני ולא לרשת הפנימית',
    ],
    answer:
      'לא — מאמתים קוד תשובה תקין (200 OK) ומצליבים מול Sysmon 1 או 4688',
    explanation:
      'חתימת IDS מתעדת ניסיון תקיפה ברשת אך לא מוכיחה פשרה בפועל. תמיד מאמתים קוד תשובה תקין (200) והרצת תהליך בתחנת הקצה.',
  },

  // =========================================================================
  // 2. Linux Forensics (8 Flashcards + 6 Applied)
  // =========================================================================
  {
    id: 'fc-linux-authlog',
    topic: LINUX_TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: '/var/log/auth.log & /var/log/secure',
    answer: 'לוגי אימות: ניסיונות התחברות SSH, שימוש ב-sudo/su ויצירת משתמשים',
    explanation:
      'קובץ auth.log (בדביאן/אובונטו) או secure (ב-RHEL/CentOS) הוא המקור הראשי לאיתור Brute Force על SSH, התחברויות מוצלחות והסלמת הרשאות עם sudo.',
  },
  {
    id: 'fc-linux-syslog',
    topic: LINUX_TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: '/var/log/syslog & /var/log/messages',
    answer: 'לוגי מערכת כלליים לאיתור שירותים שקרסו או הופעלו',
    explanation:
      'מתעדים פעילות שוטפת של שירותי המערכת והקרנל; שימושי לאיתור שירותים חשודים שהופעלו או שינויי מערכת בזמן הפריצה.',
  },
  {
    id: 'fc-linux-weblog',
    topic: LINUX_TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: '/var/log/apache2/access.log & nginx/access.log',
    answer: 'לוגי שרת ווב לאיתור סריקות, ניצול חולשות וקריאות ל-Web Shell',
    explanation:
      'מכילים כתובת IP, מתודה, URI וקוד תשובה. חיפוש אחר .php, cmd=, union, ../ או wget/curl חושף ניצול אפליקציית ווב.',
  },
  {
    id: 'fc-linux-passwd-sudoers',
    topic: LINUX_TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: '/etc/passwd, /etc/shadow & /etc/sudoers',
    answer: 'קבצי ניהול משתמשים, סיסמאות והרשאות sudo בלינוקס',
    explanation:
      'בדיקת קבצים אלו מאתרת חשבונות חדשים שנוצרו על ידי התוקף (UID 0 ב-/etc/passwd), שינוי סיסמאות ב-shadow או הרשאות NOPASSWD שהוספו ל-sudoers.',
  },
  {
    id: 'fc-linux-cron',
    topic: LINUX_TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: '/etc/crontab & /var/spool/cron/crontabs/',
    answer: 'משימות מתוזמנות (Cron Jobs) ברמת מערכת ומשתמש — Persistence',
    explanation:
      'אחת השיטות הנפוצות ביותר להתמדה בלינוקס; תוקפים מוסיפים סקריפט או Reverse Shell שירוץ אוטומטית כל דקה או בכל אתחול.',
  },
  {
    id: 'fc-linux-systemd',
    topic: LINUX_TOPIC,
    type: 'flashcard',
    question: '/etc/systemd/system/',
    answer: 'תיקיית שירותי systemd — Persistence ברמת שירות מערכת',
    explanation:
      'תוקפים יוצרים קובץ .service חדש בתיקייה זו כדי להבטיח שהנוזקה תופעל אוטומטית בהרשאות root בכל הפעלה של השרת.',
  },
  {
    id: 'fc-linux-sshkeys',
    topic: LINUX_TOPIC,
    type: 'flashcard',
    question: '~/.ssh/authorized_keys',
    answer: 'קובץ מפתחות SSH מורשים לגישה ישירה מרחוק ללא סיסמה',
    explanation:
      'הוספת מפתח ציבורי של התוקף לקובץ authorized_keys של משתמש או של root מאפשרת גישת SSH שקטה גם אם הסיסמה שונתה.',
  },
  {
    id: 'fc-linux-bashrc',
    topic: LINUX_TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: '~/.bashrc & ~/.profile',
    answer: 'סקריפטים המופעלים אוטומטית בעת התחברות המשתמש ל-Shell',
    explanation:
      'הוספת פקודה או alias זדוני לקבצים אלו גורמת להרצת הקוד בכל פעם שהמשתמש פותח טרמינל או מתחבר ב-SSH.',
  },
  {
    id: 'linux-auth-log',
    topic: LINUX_TOPIC,
    type: 'mcq',
    question:
      'באיזה קובץ לוג מרכזי במערכות Debian/Ubuntu נשמרים ניסיונות התחברות SSH ושימוש ב-sudo?',
    code_snippet:
      'Failed password for invalid user admin from 10.10.14.5 port 51234 ssh2',
    options: [
      '/var/log/auth.log',
      '/var/log/kern.log',
      '/var/log/syslog.1',
      '/var/log/dpkg.log',
    ],
    answer: '/var/log/auth.log',
    explanation:
      'בדביאן ואובונטו לוגי אימות ו-sudo נכתבים ל-/var/log/auth.log (במערכות RHEL/CentOS הקובץ המקביל הוא /var/log/secure).',
  },
  {
    id: 'linux-find-suid',
    topic: LINUX_TOPIC,
    type: 'fill_blank',
    question:
      'השלם את הדגל בפקודת find לאיתור קבצים עם הרשאת SUID (4000) שיכולים לשמש ל-Privilege Escalation:',
    code_snippet: 'find / ___ -4000 -type f 2>/dev/null',
    chips: ['-perm', '-user', '-mode', '-exec'],
    answer: '-perm',
    explanation:
      'הדגל -perm -4000 מאתר כל קובץ שהוגדר לו ביט SUID, מה שמאפשר להריץ אותו בהרשאות הבעלים (לעיתים קרובות root).',
  },
  {
    id: 'linux-deleted-proc',
    topic: LINUX_TOPIC,
    type: 'mcq',
    question:
      'תוקף הריץ קובץ הרצה זדוני בלינוקס ומחק אותו מהדיסק בזמן שהתהליך עדיין רץ. היכן עדיין ניתן לשלוף את הקובץ החי?',
    code_snippet: 'ls -la /proc/1337/exe -> /tmp/payload (deleted)',
    options: [
      'העתקה ישירה מתוך /proc/<PID>/exe',
      'שחזור מתוך /var/cache/apt/archives',
      'חילוץ מתוך /var/spool/cron/crontabs',
      'שליפה מתוך קובץ /etc/ld.so.cache',
    ],
    answer: 'העתקה ישירה מתוך /proc/<PID>/exe',
    explanation:
      'בלינוקס הקובץ נשמר בזיכרון/Inode כל עוד התהליך פעיל, ולכן העתקת /proc/<PID>/exe מצילה את הקובץ המלא גם לאחר מחיקתו מהדיסק.',
  },
  {
    id: 'linux-find-mtime',
    topic: LINUX_TOPIC,
    type: 'fill_blank',
    question:
      'השלם את הדגל בפקודת find לאיתור קבצים ששונו ב-7 הימים האחרונים במערכת Linux:',
    code_snippet: 'find / ___ -7 -type f 2>/dev/null',
    chips: ['-mtime', '-size', '-name', '-perm'],
    answer: '-mtime',
    explanation:
      'הדגל -mtime -7 מאתר את כל הקבצים שתוכנם שונה ב-7 הימים האחרונים — שימושי מאוד לאיתור Web Shells או סקריפטים שנשתלו לאחרונה.',
  },
  {
    id: 'linux-ss-ps',
    topic: LINUX_TOPIC,
    type: 'mcq',
    question:
      'אילו שתי פקודות Linux מציגות בהתאמה פורטים מאזינים/חיבורי רשת פעילים ועץ תהליכים מלא?',
    code_snippet: 'ss -tulpn && ps auxf',
    options: [
      'ss -tulpn לחיבורי רשת ו-ps auxf לעץ תהליכים',
      'chmod +x להרשאות קובץ ו-chown לשינוי בעלים',
      'cat /etc/fstab לעגינות ו-df -h לניצול דיסק',
      'uname -a לגרסת קרנל ו-uptime לזמן פעילות',
    ],
    answer:
      'ss -tulpn לחיבורי רשת ו-ps auxf לעץ תהליכים',
    explanation:
      'ss -tulpn מציג שקעי TCP/UDP מאזינים עם מספר ה-PID והתהליך, ו-ps auxf מציג היררכיית אב-בן של כל התהליכים הרצים במכונה.',
  },
  {
    id: 'linux-ssh-failed-awk',
    topic: LINUX_TOPIC,
    type: 'mcq',
    question:
      'מה עושה פקודת הלינוקס המשולבת הבאה על קובץ /var/log/auth.log?',
    code_snippet:
      'grep "Failed password" /var/log/auth.log | awk \'{print $(NF-3)}\' | sort | uniq -c | sort -nr | head',
    options: [
      'סופרת ומדרגת את כתובות ה-IP עם הכי הרבה כשלונות SSH',
      'מציגה את רשימת המשתמשים שהתחברו עם מפתח SSH תקין',
      'בודקת אילו פקודות sudo נכשלו בשעה האחרונה בכל שרת',
      'מסננת רק חיבורי SSH שנסגרו מיד עקב פקיעת זמן חיבור',
    ],
    answer:
      'סופרת ומדרגת את כתובות ה-IP עם הכי הרבה כשלונות SSH',
    explanation:
      'הפקודה מסננת שורות Failed password, שולפת את כתובת ה-IP באמצעות awk וסופרת כמה פעמים כל כתובת הופיעה בסדר יורד.',
  },

  // =========================================================================
  // 3. SOC Workflow & Reporting (4 Flashcards + 3 Applied)
  // =========================================================================
  {
    id: 'fc-soc-observation',
    topic: SOC_TOPIC,
    type: 'flashcard',
    question: 'Evidence Triage: Observation (תצפית)',
    answer: 'עובדות יבשות בלבד הלוקחות ישירות מהלוגים עם מזהים וזמנים',
    explanation:
      'לדוגמה: "Event ID 4624 נרשם עבור svc_backup מ-IP 10.10.10.5 ב-LogonType=3". בתצפית לא מנחשים מניע אלא מדווחים רק מה שמופיע בלוג.',
  },
  {
    id: 'fc-soc-inference',
    topic: SOC_TOPIC,
    type: 'flashcard',
    question: 'Evidence Triage: Inference (השערה)',
    answer: 'פרשנות לוגית המתבססת על הממצאים אך דורשת אימות נוסף',
    explanation:
      'לדוגמה: "סביר להניח שנעשה שימוש ב-Pass-the-Hash עקב LogonType 3 חריג". זו השערת עבודה שצריכה חיזוק מראיות נוספות לפני הכרעה.',
  },
  {
    id: 'fc-soc-conclusion',
    topic: SOC_TOPIC,
    type: 'flashcard',
    question: 'Evidence Triage: Conclusion (מסקנה)',
    answer: 'המסקנה הסופית והמאומתת הנתמכת בהצלבת מספר ראיות שונות',
    explanation:
      'לדוגמה: "החשבון svc_backup שימש לתנועה רוחבית עם PsExec, כפי שמוכח מהצלבת Event 4624 ו-Sysmon ID 17 (Named Pipe psexecsvc)".',
  },
  {
    id: 'fc-soc-tp-fp',
    topic: SOC_TOPIC,
    difficulty: 'medium',
    type: 'flashcard',
    question: 'True Positive (TP) מול False Positive (FP)',
    answer: 'הכרעה בשלב Validate בין אירוע אבטחה אמיתי להתראת שווא',
    explanation:
      'מול Baseline ארגוני ומשתמשים לגיטימיים: ב-True Positive הפעילות זדונית או בלתי מורשית ומחייבת חקירה; ב-False Positive הפעילות תקינה ומאושרת (למשל סריקה יזומה של צוות IT).',
  },
  {
    id: 'soc-workflow-timeline',
    topic: SOC_TOPIC,
    type: 'mcq',
    question:
      'בבניית ציר הזמן (Timeline & Pivot) לפי מתודולוגיית החקירה של CDSA, באיזה אזור זמן וטווח חובה לעבוד?',
    code_snippet:
      'Alert -> Validate -> Identify -> Timeline & Pivot -> Correlate & Scope -> MITRE -> Document Live',
    options: [
      'UTC בלבד, בטווח 15–60 דקות לפני ואחרי האירוע',
      'זמן מקומי של התחנה, בטווח 5 דקות לפני האירוע בלבד',
      'UTC בלבד, רק מרגע קבלת ההתראה ב-SIEM והלאה',
      'זמן מקומי של ה-DC, בטווח 24 שעות לאחר האירוע',
    ],
    answer:
      'UTC בלבד, בטווח 15–60 דקות לפני ואחרי האירוע',
    explanation:
      'עבודה אחידה בזמן UTC מונעת פערים בין תחנות ולוגים מאזורים שונים, והסתכלות של 15–60 דקות לפני ואחרי חושפת את הגישה הראשונית ואת הצעדים הבאים.',
  },
  {
    id: 'soc-evidence-triage-psexec',
    topic: SOC_TOPIC,
    type: 'mcq',
    question:
      'היגד בדוח קובע: "התוקף השתמש ב-PsExec לתנועה רוחבית מכיוון שנצפו במקביל Event 4624 (LogonType=3) ו-Sysmon ID 17 (psexecsvc)". לאיזו קטגוריה שייך ההיגד?',
    options: [
      'Conclusion (מסקנה מהצלבת ראיות)',
      'Observation (עובדה יבשה מתוך הלוג)',
      'Inference (השערה לפני אימות ראיות)',
      'Remediation (צעד בלימה ותיקון)',
    ],
    answer: 'Conclusion (מסקנה מהצלבת ראיות)',
    explanation:
      'בגלל שהמסקנה נתמכת בהצלבה של שני מקורות ראיה בלתי תלויים (לוג אימות Windows + Sysmon Named Pipe), זו Conclusion מבוססת היטב.',
  },
  {
    id: 'soc-report-qa-checklist',
    topic: SOC_TOPIC,
    type: 'mcq',
    question:
      'איזה מהסעיפים הבאים הוא חלק חובה ברשימת הבדיקה (Pre-Submission QA Checklist) לפני הגשת דוח CDSA?',
    options: [
      'זמן UTC, ללא Placeholders, PDF עד 20MB וצעדי תיקון ישימים',
      'זמן מקומי של התחנות, קובץ DOCX מכווץ וצעדי הקשחה כלליים',
      'הצגת תמצית מנהלים קצרה בלבד ללא שמות מארחים או כתובות IP',
      'נעילת קובץ ה-PDF בסיסמה ושליחת המפתח בהודעה נפרדת לבודק',
    ],
    answer:
      'זמן UTC, ללא Placeholders, PDF עד 20MB וצעדי תיקון ישימים',
    explanation:
      'בדוח CDSA מקצועי יש לוודא אחידות UTC, ראיות מצולמות ברורות לכל Flag, תקציר מנהלים בהיר, וצעדי תיקון קונקרטיים (כגון בידוד מארח, איפוס סיסמת משתמש וחסימת IP יעד).',
  },
];
