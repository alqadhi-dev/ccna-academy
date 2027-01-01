# الخريطة المرجعية لتسلسل دورة Jeremy's IT Lab — CCNA 200-301 v1.1

> **حالة الوثيقة:** تدقيق تسلسل المنهج والمواد المنشورة، وليس تفريغاً نصياً أو مراجعة تفصيلية مكتملة لكل دقيقة من كل فيديو.  
> **تاريخ التحقق:** 1 يناير 2027  
> **المصدر المرجعي الأول:** صفحة الدورة الرسمية لـ Jeremy's IT Lab: https://courses.jeremysitlab.com/p/ccna  
> **قائمة YouTube المرتبطة من صفحة جيريمي الرسمية:** https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ

---

## 1. نتيجة التدقيق

- صفحة الدورة الرسمية ترتب المنهج في **63 يوماً تعليمياً**، يتبعها **CCNA Mega Lab**.
- بنية اليوم الواحد ليست موحدة: قد تحتوي على محاضرة واحدة، أو أكثر من محاضرة، أو مختبر، أو مادة إضافية، أو اختبار Bonus Quiz.
- صفحة الدورة الرسمية تعرض مواد مضافة بعلامة **CCNA v1.1**، ومنها محاضرات PortFast وBPDU Guard/BPDU Filter وRoot Guard وLoop Guard وAI & Machine Learning وREST API Authentication.
- قائمة YouTube المرتبطة من الصفحة الرسمية هي قائمة الفيديوهات العامة المصاحبة للمسار. لا ينبغي افتراض أن كل مواد الدورة المدفوعة (مثل Bonus Quizzes أو ملفات Anki) فيديو عام مستقل في القائمة.
- الترتيب أدناه يحافظ على ترتيب جيريمي كما هو. **لا يعاد ترتيبه حسب طبقات OSI**؛ لأن جيريمي يقدم المفاهيم ثم يعود إلى طبقات ووظائف مختلفة داخل سياقات التبديل والتوجيه والخدمات والأمن.

## 2. التسلسل الكامل — يوم بعد يوم

المدد أدناه هي المدد كما تعرضها صفحة الدورة الرسمية. وقد تختلف ثوانٍ قليلة عن نسخ YouTube أو الإصدارات القديمة المعاد نشرها؛ عند وجود اختلاف تعتمد الأكاديمية رابط الفيديو الفعلي الذي ستعرضه للمتعلم، مع تسجيل أي اختلاف في سجل التغييرات.

### المرحلة الأولى: تأسيس الشبكات وأدوات العمل (Days 1–4)

| اليوم | عنوان جيريمي | المحاضرة/المحاضرات | مواد التطبيق والمواد الإضافية |
|---|---|---:|---|
| 1 | Network Devices | 29:54 | Anki Flashcards (11:10)، Lab: Intro to Packet Tracer (12:25)، Bonus Quiz |
| 2 | Interfaces and Cables | 34:38 | Lab: Connecting Devices (4:59)، Bonus Quiz |
| 3 | The TCP/IP Model | 42:21 | Lab: OSI Model (7:33)، Bonus Quiz: OSI Model & TCP/IP Suite |
| 4 | Intro to the CLI | 29:39 | Lab: Basic Device Security (9:48)، Bonus Quiz |

**المعنى التعليمي للتسلسل:** يبدأ المتعلم بفهم مكونات الشبكة وأدوار الأجهزة، ثم كيف ترتبط مادياً، ثم النموذج الذي يفسر الاتصال، وبعد ذلك يبدأ التعامل مع واجهة سطر الأوامر CLI وتأمين الوصول الأساسي للأجهزة.

### المرحلة الثانية: Ethernet وIPv4 وبداية التوجيه (Days 5–12)

| اليوم | عنوان جيريمي | المحاضرة/المحاضرات | مواد التطبيق والمواد الإضافية |
|---|---|---:|---|
| 5 | Ethernet LAN Switching (Part 1) | 37:16 | Bonus Quiz |
| 6 | Ethernet LAN Switching (Part 2) | 32:53 | Lab: Ethernet LAN Switching (10:06)، Bonus Quiz |
| 7 | IPv4 Addressing (Part 1) | 39:18 | Bonus Quiz |
| 8 | IPv4 Addressing (Part 2) | 29:49 | Lab: Configuring IPv4 Addresses (9:43)، Bonus Quiz |
| 9 | Switch Interfaces | 31:31 | Lab: Configuring Switch Interfaces (11:31)، Bonus Quiz |
| 10 | The IPv4 Header | 29:08 | Bonus Quiz |
| 11 | Routing Fundamentals & Static Routing | Routing Fundamentals (29:23) ثم Static Routing (36:07) | Lab: Configuring Static Routes (12:08)، Lab: Troubleshooting Static Routes (9:02)، Bonus Quiz |
| 12 | Life of a Packet | 18:53 | Lab: Life of a Packet (15:02)، Bonus Quiz |

**المعنى التعليمي للتسلسل:** لا تنتقل الدورة من Ethernet إلى كل موضوعات IPv4 دفعة واحدة؛ بل تتدرج في التبديل، ثم العنونة، ثم واجهات المحول ورأس IPv4، وبعدها أساسيات التوجيه والمسارات الثابتة، ثم تجمع ذلك في قصة انتقال الحزمة عبر الشبكة.

### المرحلة الثالثة: إتقان Subnetting قبل التوسع في LAN (Days 13–15)

| اليوم | عنوان جيريمي | المحاضرة/المحاضرات | مواد التطبيق والمواد الإضافية |
|---|---|---:|---|
| 13 | Subnetting (Part 1) | 27:27 | Bonus Quiz |
| 14 | Subnetting (Part 2) | 23:56 | Bonus Quiz |
| 15 | Subnetting (Part 3) | 22:56 | Lab: VLSM (14:55)، Bonus Quiz |

هذه الأيام متتابعة ومترابطة: لا ينبغي دمجها في درس واحد أو تقديم VLSM قبل بناء أساس حساب الشبكات والمضيفين والـ prefixes. وتُعامل تمارين Day 13 وDay 14 وDay 15 كمهارات متدرجة وليست تكراراً لمحتوى واحد.

### المرحلة الرابعة: VLAN ووسائل منع حلقات Layer 2 وتجميع الوصلات (Days 16–23)

| اليوم | عنوان جيريمي | المحاضرة/المحاضرات | مواد التطبيق والمواد الإضافية |
|---|---|---:|---|
| 16 | VLANs (Part 1) | 22:42 | Lab: VLANs (Part 1) (10:35)، Bonus Quiz |
| 17 | VLANs (Part 2) | 38:42 | Lab: VLANs (Part 2) (11:30)، Bonus Quiz |
| 18 | VLANs (Part 3) | 29:35 | Lab: Multilayer Switching (9:29)، Bonus Quiz |
| 19 | DTP & VTP | 35:40 | Lab: DTP/VTP (10:41)، Bonus Quiz |
| 20 | Spanning Tree Protocol (Part 1) | 36:15 | Lab: Analyzing STP (10:31)، Bonus Quiz |
| 21 | Spanning Tree Protocol (Part 2) | 40:02 | PortFast (17:33)، BPDU Guard & BPDU Filter (22:09)، Root Guard (17:15)، Loop Guard (16:22)، Lab: Configuring STP (11:00)، Bonus Quiz |
| 22 | Rapid STP | 40:18 | Lab: Rapid STP (9:49)، Bonus Quiz |
| 23 | EtherChannel | 39:19 | Lab: EtherChannel (14:04)، Bonus Quiz |

**ملاحظة v1.1:** مواد أدوات STP الأربع في Day 21 وحدات مستقلة في صفحة الدورة الرسمية، ويجب أن تظهر في مواضعها ضمن مسار الدرس، لا أن تختفي داخل ملخص قصير لـ STP.

### المرحلة الخامسة: التوجيه الديناميكي والاعتمادية (Days 24–29)

| اليوم | عنوان جيريمي | المحاضرة/المحاضرات | مواد التطبيق والمواد الإضافية |
|---|---|---:|---|
| 24 | Dynamic Routing | 42:23 | Lab: Floating Static Routes (11:55)، Bonus Quiz |
| 25 | RIP & EIGRP | 40:57 | Lab: Configuring EIGRP (23:46)، Bonus Quiz |
| 26 | OSPF (Part 1) | 37:23 | Lab: Configuring OSPF (Part 1) (12:16)، Bonus Quiz |
| 27 | OSPF (Part 2) | 34:35 | Lab: Configuring OSPF (Part 2) (13:54)، Bonus Quiz |
| 28 | OSPF (Part 3) | 46:08 | Lab: Configuring OSPF (Part 3) (12:37)، Bonus Quiz |
| 29 | First Hop Redundancy Protocols | 38:27 | Lab: Configuring HSRP (9:16)، Bonus Quiz |

تسلسل هذه المرحلة يبني من مفهوم التوجيه الديناميكي إلى بروتوكولات التوجيه، ثم يعطي OSPF ثلاثة أجزاء متتابعة، وينتهي باعتمادية البوابة الافتراضية عبر First Hop Redundancy.

### المرحلة السادسة: النقل وIPv6 والتحكم في الوصول (Days 30–35)

| اليوم | عنوان جيريمي | المحاضرة/المحاضرات | مواد التطبيق والمواد الإضافية |
|---|---|---:|---|
| 30 | TCP & UDP | 31:49 | Lab: Wireshark Demo (8:46)، Bonus Quiz |
| 31 | IPv6 (Part 1) | 36:52 | Lab: Configuring IPv6 (Part 1) (6:47)، Bonus Quiz |
| 32 | IPv6 (Part 2) | 36:44 | Lab: Configuring IPv6 (Part 2) (8:42)، Bonus Quiz |
| 33 | IPv6 (Part 3) | 41:29 | Lab: Configuring IPv6 (Part 3) (10:08)، Bonus Quiz |
| 34 | Standard Access Control Lists (ACLs) | 44:43 | Lab: Standard ACLs (12:19)، Bonus Quiz |
| 35 | Extended Access Control Lists (ACLs) | 38:50 | Lab: Extended ACLs (8:28)، Bonus Quiz |

### المرحلة السابعة: اكتشاف الأجهزة وخدمات الشبكة والإدارة (Days 36–43)

| اليوم | عنوان جيريمي | المحاضرة/المحاضرات | مواد التطبيق والمواد الإضافية |
|---|---|---:|---|
| 36 | CDP & LLDP | 37:19 | Lab: CDP & LLDP (15:12)، Bonus Quiz |
| 37 | NTP (Network Time Protocol) | 40:57 | Lab: NTP (10:07)، Bonus Quiz |
| 38 | DNS | 28:06 | Lab: DNS (7:17)، Bonus Quiz |
| 39 | DHCP | 35:02 | Lab: DHCP (7:20)، Bonus Quiz |
| 40 | SNMP | 27:22 | Lab: SNMP (5:11)، Bonus Quiz |
| 41 | Syslog | 25:59 | Lab: Syslog (7:01)، Bonus Quiz |
| 42 | SSH | 29:10 | Lab: SSH (7:25)، Bonus Quiz |
| 43 | FTP & TFTP | 29:02 | Lab: FTP & TFTP (7:13)، Bonus Quiz |

### المرحلة الثامنة: NAT وQoS وأمن الشبكات وهندستها (Days 44–54)

| اليوم | عنوان جيريمي | المحاضرة/المحاضرات | مواد التطبيق والمواد الإضافية |
|---|---|---:|---|
| 44 | NAT (Part 1) | 30:14 | Lab: Static NAT (5:24)، Bonus Quiz |
| 45 | NAT (Part 2) | 27:46 | Lab: Dynamic NAT (6:34)، Bonus Quiz |
| 46 | QoS (Part 1) | 30:35 | Lab: Voice VLANs (6:25)، Bonus Quiz |
| 47 | QoS (Part 2) | 39:40 | Lab: QoS (13:52)، Bonus Quiz |
| 48 | Security Fundamentals | 36:54 | Lab: Kali Linux Demo (9:16)، Bonus Quiz |
| 49 | Port Security | 32:37 | Lab: Port Security (8:20)، Bonus Quiz |
| 50 | DHCP Snooping | 26:35 | Lab: DHCP Snooping (4:58)، Bonus Quiz |
| 51 | Dynamic ARP Inspection | 30:53 | Lab: Dynamic ARP Inspection (7:36)، Bonus Quiz |
| 52 | LAN Architectures | 25:58 | Lab: STP & FHRP Synchronization (8:08)، Bonus Quiz |
| 53 | WAN Architectures | 35:37 | Lab: GRE Tunnels (9:48)، Bonus Quiz |
| 54 | Virtualization & Cloud | Virtualization & Cloud (36:41)، Containers (11:53)، VRF (16:24) | Lab: Oracle VirtualBox (7:35)، Bonus Quiz |

### المرحلة التاسعة: الشبكات اللاسلكية والأتمتة والواجهات البرمجية (Days 55–63)

| اليوم | عنوان جيريمي | المحاضرة/المحاضرات | مواد التطبيق والمواد الإضافية |
|---|---|---:|---|
| 55 | Wireless Fundamentals | 34:05 | Bonus Quiz |
| 56 | Wireless Architectures | 36:27 | Bonus Quiz |
| 57 | Wireless Security | 31:54 | Bonus Quiz |
| 58 | Wireless Configuration | 44:40 | Lab: Wireless LANs (16:16)، Bonus Quiz |
| 59 | Intro to Network Automation | Intro to Network Automation (31:40)، AI & Machine Learning (39:24) | Bonus Quiz لـ Intro to Network Automation |
| 60 | JSON, XML, & YAML | 27:17 | Bonus Quiz |
| 61 | REST APIs | REST APIs (30:07)، REST API Authentication (26:49) | Bonus Quiz لـ REST APIs |
| 62 | Software-Defined Networking | 26:45 | Bonus Quiz |
| 63 | Ansible, Puppet, Chef | Ansible, Puppet, Chef (19:49)، Terraform (20:12) | Bonus Quiz لـ Ansible, Puppet, Chef |

### الختام العملي

| الوحدة | العنوان | المدة |
|---|---|---:|
| Mega Lab | Complete Network Configuration — CCNA Mega Lab | 156:36 |

---

## 3. خريطة الاعتماد التعليمي بين المراحل

هذه خريطة تفسيرية مساعدة للأكاديمية، وليست إعادة ترتيب للمنهج. اليوم التالي يظل كما وضعه جيريمي:

1. **فهم الشبكة قبل تهيئتها:** Days 1–4 تمنح المتعلم مفردات الأجهزة والواجهات والنماذج وCLI.
2. **فهم LAN وIPv4 قبل بناء الشبكات المتعددة:** Days 5–10 تبني التبديل والعنونة ورأس IPv4 وتهيئة واجهات المحول.
3. **فهم قرار التوجيه ومسار الحزمة:** Days 11–12 تربط جدول التوجيه بالمسار الفعلي للحزمة.
4. **تقسيم IPv4 قبل توسيع تصميم LAN:** Days 13–15 تؤسس subnetting وVLSM.
5. **توسيع Layer 2 بصورة آمنة:** Days 16–23 تربط VLAN وtrunking وSTP وRSTP وEtherChannel.
6. **توسيع Layer 3 والاعتمادية:** Days 24–29 تنتقل إلى routing protocols وOSPF وHSRP.
7. **النقل والعنونة والسياسات:** Days 30–35 تغطي TCP/UDP وIPv6 وACL.
8. **تشغيل الشبكة ومراقبتها وإدارتها:** Days 36–47 تتناول اكتشاف الأجهزة، التوقيت، خدمات DNS/DHCP، المراقبة والسجلات والإدارة ونقل الملفات وNAT وQoS.
9. **الحماية والتصميم والبيئات الحديثة:** Days 48–58 تغطي الأمن، LAN/WAN، virtualization/cloud، ثم wireless.
10. **الأتمتة والبرمجة الشبكية:** Days 59–63 تنتقل من مفاهيم automation إلى تنسيقات البيانات وواجهات REST وSDN وأدوات إدارة البنية التحتية.

## 4. قواعد بناء CCNA Academy على هذا التسلسل

1. لا تغيّر رقم اليوم أو ترتيب فيديو جيريمي.
2. لا تدمج أجزاء سلسلة واحدة في درس مبهم: مثال ذلك Subnetting Days 13–15 وVLAN Days 16–18 وOSPF Days 26–28 وIPv6 Days 31–33.
3. عندما توجد محاضرة ومختبر في اليوم نفسه، احتفظ بترتيب الدورة: المحاضرة أولاً ثم المختبر.
4. أظهر المواد الإضافية ذاتها كوحدات واضحة، خصوصاً STP Toolkit في Day 21 ومواد v1.1 الإضافية في Days 59 و61 و63.
5. لا تعرض Bonus Quiz على أنه فيديو YouTube إذا كان في الدورة الرسمية اختباراً تفاعلياً مستقلاً.
6. لا تنشئ مختبر Packet Tracer خاصاً من عندنا وتصفه بأنه ملف جيريمي الأصلي. يجب التمييز بين مختبر جيريمي، وشرحنا المساند، وأي تدريب أصلي تنتجه الأكاديمية.
7. كل مرجع عربي في الأكاديمية يجب أن يكون شرحاً أصلياً للمفاهيم بترتيب الفيديو؛ لا ينسخ شرائح جيريمي أو نصه حرفياً.
8. لا تفتح روابط مصادر خارجية كثيرة للمتعلم أثناء الدرس؛ تُستخدم المصادر للتحقق وإعداد المحتوى، بينما يظل فيديو جيريمي والمختبر هما مسار التعلم الأساسي.

## 5. ما الذي لم يُحسم بعد في هذا التدقيق؟

لأجل الدقة، يجب التمييز بين **تثبيت تسلسل الدورة** وبين **تحليل المحتوى الدقيق داخل كل فيديو**:

- هذه الوثيقة تثبت الأيام الـ63، ترتيب وحدات كل يوم، عناوين المواد ومددها كما تظهر في صفحة الدورة الرسمية.
- لم تُسجّل بعد فصول YouTube الزمنية (Chapter timestamps) لكل محاضرة ومختبر على حدة.
- لم يُجرَ بعد تدقيق تعليمي تفصيلي لكل دقيقة/شرح/مثال داخل جميع الفيديوهات الـ126 في القائمة العامة.
- يجب فحص رابط الفيديو الفعلي قبل إدخاله إلى التطبيق؛ فقد توجد اختلافات بين مدة صفحة الدورة، والنسخة المنشورة على YouTube، وإصدارات قديمة.
- عند إعداد دليل درس، يجب إسناد كل قسم إلى فصل زمني أو موضع محدد من فيديو جيريمي. لا يُستنتج توقيت من عنوان الموضوع وحده.

**معيار الإغلاق النهائي للمراجعة التفصيلية:** كل فيديو في القائمة له سجل يتضمن: عنوانه الأصلي، اليوم، نوعه (Lecture/Lab/Extra)، معرّف YouTube والرابط، المدة الفعلية، الفصول الزمنية، المفاهيم التي يغطيها بالترتيب، المصطلحات، الأمثلة، المفاهيم التي يعتمد عليها، وما يجب شرحه في المرجع العربي. لا يُعلَن اكتمال المراجعة التفصيلية حتى لا تبقى فيديوهات بلا سجل.

## 6. المصادر

- Jeremy's IT Lab — الصفحة الرسمية للدورة ومحتواها: https://courses.jeremysitlab.com/p/ccna
- قائمة YouTube الرسمية المرتبطة من الصفحة الرسمية: https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ
- صفحة فهرسة مساعدة للتحقق من تسلسل الفيديوهات العامة: https://playlist.tools/playlist/PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ

> **ترتيب المرجعية:** الصفحة الرسمية هي المرجع المعتمد لترتيب الأيام والمواد ومدد الدورة. قائمة YouTube هي مرجع التحقق من الفيديوهات العامة ومعرّفاتها وفصولها الزمنية. صفحات الفهرسة غير الرسمية تستخدم للمقارنة فقط ولا تتغلب على المصدر الرسمي.
