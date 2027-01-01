# تدقيق Mega Lab والمواد الإضافية — Jeremy's IT Lab

**المنهج:** CCNA 200-301 v1.1  
**مرجع التسلسل:** صفحة Jeremy الرسمية: https://courses.jeremysitlab.com/p/ccna  
**مرجع توقيت Mega Lab:** وصف فيديو YouTube الرسمي: https://www.youtube.com/watch?v=2p7-MluKAgE  
**مرجع Companion:** https://ccna-study-guide.vercel.app/course/jitl — مصدر مساعد مستقل غير رسمي.

## 1. Mega Lab — Complete Network Configuration

- فيديو Jeremy الأصلي: https://www.youtube.com/watch?v=2p7-MluKAgE
- صفحة الدورة الرسمية تعرض المدة 156:36.
- وصف YouTube يورد أجزاء عملية متتابعة مع خطواتها، ويظهر آخر فصل عملي عند 2:34:08 ثم ختام الفيديو عند 2:36:21.
- فهرس Companion يعرض 10 chapters و9 hands-on labs. لا يعني ذلك وجود 9 فيديوهات منفصلة؛ نعتمد تقسيم Parts التسعة أدناه لأنه ظاهر في وصف الفيديو الأصلي.

### Part 1 — Initial Setup
| التوقيت | الموضوع |
|---|---|
| 00:00:00 | مقدمة المختبر |
| 00:03:28 | بداية Part 1 |
| 00:03:55 | Step 1: Hostnames |
| 00:08:42 | Steps 2–4: enable secret، user account، console |

**التحليل:** يبدأ ببناء هوية واضحة للأجهزة وتأمين الوصول الأساسي إليها قبل تكوين الشبكة. لا تنتقل بقية الخطوات إلى مرحلة التنفيذ قبل توحيد أسماء الأجهزة وتأمين الدخول إلى CLI.

### Part 2 — VLANs and Layer 2 EtherChannel
| التوقيت | الموضوع |
|---|---|
| 00:17:59 | بداية Part 2 |
| 00:19:25 | Step 1: Layer 2 EtherChannel باستخدام PAgP |
| 00:22:14 | Step 2: Layer 2 EtherChannel باستخدام LACP |
| 00:23:22 | Step 3: Trunk configuration |
| 00:28:20 | Step 4: VTP |
| 00:31:21 | Steps 5–6: VLAN configuration |
| 00:33:49 | Step 7: Access port configuration |
| 00:37:49 | Step 8: WLC connection configuration (trunk) |
| 00:38:52 | Step 9: تعطيل المنافذ غير المستخدمة |

**التحليل:** يجهز Layer 2 قبل العناوين والتوجيه. يبدأ بتجميع الروابط ويقارن PAgP وLACP، ثم يربط trunk وVTP وVLAN membership وAccess Ports. معيار التحقق: Port-Channel قائم، إعدادات الأعضاء متوافقة، trunk صحيح، VLAN database سليمة، والمنافذ غير المستخدمة مغلقة دون تعطيل وصلات لازمة.

### Part 3 — IP Addressing, Layer 3 EtherChannel and HSRP
| التوقيت | الموضوع |
|---|---|
| 00:42:39 | بداية Part 3 |
| 00:43:06 | Step 1: عناوين IP على R1 |
| 00:46:27 | Step 2: تفعيل IPv4 routing على Core/Distribution Switches |
| 00:47:02 | Step 3: Layer 3 EtherChannel (PAgP) |
| 00:49:21 | Steps 4–5: عناوين CSW1 وCSW2 |
| 00:51:29 | Steps 6–9: عناوين Distribution Switches |
| 00:53:18 | Step 10: إعدادات IP على SRV1 |
| 00:54:07 | Step 11: عناوين إدارة Access Switches |
| 00:57:14 | Steps 12–15: HSRP في Office A |
| 01:04:16 | Steps 16–19: HSRP في Office B |

**التحليل:** ينقل التصميم من Layer 2 إلى Layer 3. يوزع عناوين الواجهات، يكوّن Layer 3 Port-Channel، ثم يطبق HSRP لتوفير Default Gateway افتراضية. ينبغي تمييز Management IP للمبدل عن واجهة Layer 3 التي تشارك في التوجيه. معيار التحقق: عناوين صحيحة، واجهات up/up، Connected Routes، Port-Channel قائم، وأدوار HSRP وVirtual IP صحيحة في كل Office.

### Part 4 — Rapid Spanning Tree Protocol
| التوقيت | الموضوع |
|---|---|
| 01:05:55 | بداية Part 4 |
| 01:06:11 | Step 1: تفعيل Rapid PVST+ |
| 01:08:00 | Steps 1a/1b: Primary/Secondary Root Bridge |
| 01:11:23 | Step 2: PortFast وBPDU Guard |

**التحليل:** يضبط منع حلقات Layer 2 بعد إنشاء VLANs والروابط. يحدد Root Bridge أساسي واحتياطي، ثم يحمي منافذ الأجهزة الطرفية. معيار التحقق: Root Bridge لكل VLAN، أدوار المنافذ المتوقعة، وPortFast/BPDU Guard على المنافذ المناسبة فقط.

### Part 5 — Static and Dynamic Routing
| التوقيت | الموضوع |
|---|---|
| 01:14:45 | بداية Part 5 |
| 01:15:10 | Step 1: OSPF |
| 01:24:44 | Step 2: Static routing (default routes) |
| 01:27:42 | Step 2b: default-information originate (OSPF) |

**التحليل:** يربط OSPF أجزاء الشبكة، ثم يضيف Default Route وينشرها داخل OSPF. ينبغي التمييز بين وجود Default Route محلياً وبين إعلانها لبقية المجال. معيار التحقق: OSPF neighbors، المسارات المكتسبة، default route، وانتشارها.

### Part 6 — Network Services
| التوقيت | الموضوع |
|---|---|
| 01:29:07 | بداية Part 6: DHCP, DNS, NTP, SNMP, Syslog, FTP, SSH, NAT |
| 01:29:19 | Step 1: DHCP pools |
| 01:34:19 | Step 2: DHCP relay agent (ip helper-address) |
| 01:36:58 | Step 3: DNS records على SRV1 |
| 01:39:53 | Step 4: Domain name وDNS server configuration |
| 01:41:46 | Step 5: NTP على R1 |
| 01:42:46 | Step 6: NTP على Switches وNTP authentication |
| 01:45:25 | Steps 7–8: SNMP وSyslog |
| 01:48:46 | Step 9: FTP وIOS upgrade |
| 01:52:51 | Step 10: SSH |
| 01:58:52 | Step 11: Static NAT |
| 02:01:19 | Step 12: Dynamic PAT (pool-based) |
| 02:06:02 | Step 13: تعطيل CDP وتفعيل LLDP |

**التحليل:** يجمع خدمات التشغيل والإدارة في سيناريو واحد: عنونة ديناميكية، ترجمة الأسماء، توحيد الوقت، مراقبة الأجهزة، السجلات، نقل الملفات والإدارة الآمنة، ثم NAT واكتشاف الجيران. معيار التحقق: DHCP lease، DNS resolution، NTP synchronization، Syslog/SNMP، نقل ملفات ونسخ IOS، SSH، NAT translations وLLDP neighbors.

### Part 7 — ACLs and Layer 2 Security Features
| التوقيت | الموضوع |
|---|---|
| 02:08:27 | بداية Part 7 |
| 02:08:44 | Step 1: Extended ACLs |
| 02:12:50 | Step 2: Port Security |
| 02:16:09 | Step 3: DHCP Snooping |
| 02:19:27 | Step 4: Dynamic ARP Inspection |

**التحليل:** يضيف ضوابط وصول في Layer 3 وحماية في Layer 2. يجب عدم الخلط بين Extended ACL التي تفحص IP traffic، وPort Security التي تقيد MAC addresses على المنفذ، وDHCP Snooping/DAI اللتين تعتمدان على حدود الثقة والـ bindings. معيار التحقق: ACL counters، secure MAC entries، DHCP Snooping bindings، وثقة المنافذ ونتائج DAI.

### Part 8 — IPv6
| التوقيت | الموضوع |
|---|---|
| 02:21:55 | بداية Part 8 |
| 02:22:17 | Step 1: IPv6 addresses |
| 02:26:55 | Step 2: IPv6 static routing (default routes) |

**التحليل:** ينقل التصميم إلى IPv6 بعد اكتمال IPv4. يجب التأكد من صحة Prefix، وحالة الواجهات، وتفعيل IPv6 routing، ووجود المسارات الافتراضية اللازمة.

### Part 9 — Wireless
| التوقيت | الموضوع |
|---|---|
| 02:28:29 | بداية Part 9 |
| 02:29:24 | Step 1: الوصول إلى WLC1 |
| 02:30:15 | Step 2: Dynamic interface configuration |
| 02:32:10 | Step 3: WLAN configuration |
| 02:34:08 | Step 4: LWAP confirmation & client association |
| 02:36:21 | ختام الفيديو |

**التحليل:** يربط إدارة WLC بإنشاء Dynamic Interface وWLAN ثم التحقق من انضمام Lightweight AP والعميل. ينبغي التفريق بين SSID/WLAN وبين Dynamic Interface التي تربط حركة العميل بشبكة/VLAN.

### قيمة Mega Lab تعليمياً
Mega Lab اختبار تكامل لجميع المراحل السابقة، لا درس مستقل لحفظ أوامر جديدة. صفحة الأكاديمية يجب تقسيمه إلى تسعة checkpoints، وكل checkpoint يربط مباشرة بالدروس التي تسبقه، ويطلب من الطالب التحقق من المخرجات قبل الانتقال إلى الجزء التالي.

---

## 2. مواد CCNA v1.1 الإضافية — الفصول الزمنية والتحليل

### Day 59 Part 2 — AI & Machine Learning
- فيديو Jeremy: https://www.youtube.com/watch?v=Fn_kAv35W5A
- مدة YouTube: 41:49. المدة المدرجة في صفحة الدورة: 39:24.
- الفصول كما في وصف YouTube:
  - 00:00 Introduction
  - 00:30 Acing the CCNA Exam
  - 01:05 Things we'll cover
  - 01:52 What is AI?
  - 04:08 What is ML?
  - 06:22 Types of ML
  - 08:14 Supervised Learning
  - 10:27 Unsupervised Learning
  - 13:15 Reinforcement Learning
  - 16:16 Deep Learning
  - 19:10 Types of ML (summary)
  - 19:54 Predictive & Generative AI
  - 20:48 Predictive AI
  - 22:49 Generative AI
  - 25:44 Predictive & Generative AI in Networks
  - 28:46 AI in Cisco Catalyst Center
  - 33:54 Summary
  - 36:30 Quiz 1
  - 37:05 Quiz 2
  - 37:41 Quiz 3
  - 38:46 Outro
  - 39:10 Thank you to supporters

**تحليل تسلسل المفهوم:** يبدأ بتعريف AI ثم ML، بعدها أنواع ML، ثم Deep Learning، ثم Predictive مقابل Generative AI، وأخيراً تطبيق هذه الفروق في الشبكات وCatalyst Center. لا ينبغي البدء بشرح الأنواع قبل تعريف العلاقة بين AI وML وDeep Learning.

### Day 63 Part 2 — Terraform
- فيديو Jeremy: https://www.youtube.com/watch?v=VAwUaffejWU
- مدة YouTube: 22:29. المدة المدرجة في صفحة الدورة: 20:12.
- الفصول كما في وصف YouTube:
  - 00:00 Introduction
  - 01:35 Things we'll cover
  - 02:17 Infrastructure as Code
  - 03:51 Provisioning vs Management
  - 05:35 Mutable vs Immutable Infrastructure
  - 07:21 Procedural vs Declarative
  - 10:07 Terraform
  - 14:24 Summary
  - 17:33 Quiz 1
  - 18:16 Quiz 2
  - 18:54 Quiz 3
  - 19:30 Outro
  - 19:59 Thank you to supporters

**تحليل تسلسل المفهوم:** يبدأ بـ Infrastructure as Code، ثم يفرق Provisioning عن Configuration Management، ويشرح Mutable/Immutable، ثم Procedural/Declarative، وبعدها يقدم Terraform. لذلك يجب أن يشرح المرجع الأساس قبل الأداة.

---

## 3. التمييز بين فيديوهات Jeremy الأصلية وتمارين Companion

صفحة Jeremy الرسمية تعرض تسلسل المواد التالية:
- Day 60: Lecture JSON, XML, & YAML وBonus Quiz فقط.
- Day 61: Lecture REST APIs وBonus Quiz، ثم Lecture مستقلة REST API Authentication.
- لا تظهر في صفحة الدورة الرسمية فيديوهات Lab مستقلة لـ Day 60 أو Day 61.

فهرس CCNA Study Companion يعرض في وحدتي Day 60 وDay 61 عداداً فيه "1 lab". هذا نشاط/مختبر داخل الفهرس المساعد أو تابع لصفحته، وليس دليلاً على وجود فيديو Lab أصلي مستقل لجيريمي.

كذلك فإن رقم 118 Hands-on Labs الظاهر في Companion هو إحصاء خاص بالمصدر المساعد، وليس رقماً منشوراً في صفحة جيريمي الرسمية.

**قاعدة تسمية الأكاديمية:** 
- Jeremy Lecture / Jeremy Lab / Jeremy Extra: مقطع أصلي يمكن ربطه مباشرة بيوتيوب جيريمي.
- CCNA Academy Practice: تدريب أصلي تنتجه الأكاديمية.
- Companion Practice: نشاط تابع لفهرس CCNA Study Companion.
لا يُعرض نشاط الأكاديمية أو Companion بوصفه فيديو من Jeremy.

---

## 4. مصادر الاعتماد

- صفحة الدورة الرسمية وجدول المواد ومددها: https://courses.jeremysitlab.com/p/ccna
- Mega Lab على قناة Jeremy الرسمية: https://www.youtube.com/watch?v=2p7-MluKAgE
- AI & Machine Learning على قناة Jeremy الرسمية: https://www.youtube.com/watch?v=Fn_kAv35W5A
- Terraform على قناة Jeremy الرسمية: https://www.youtube.com/watch?v=VAwUaffejWU
- Companion index (مصدر مستقل مساعد): https://ccna-study-guide.vercel.app/course/jitl
