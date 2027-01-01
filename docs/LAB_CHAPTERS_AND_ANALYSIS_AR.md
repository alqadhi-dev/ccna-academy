
# مراجعة المختبرات العملية والمواد الإضافية — Jeremy's IT Lab

**الهدف:** توثيق ما يحدث داخل كل Lab/Extra، لا الاكتفاء بعنوانه أو رابطه.  
**المصدر المرجعي للترتيب:** صفحة الدورة الرسمية لجيريمي: https://courses.jeremysitlab.com/p/ccna  
**مصدر الفصول والنص المتزامن المساعد:** CCNA Study Companion (مصدر مستقل غير رسمي): https://ccna-study-guide.vercel.app/course/jitl  
**حالة هذه النسخة:** دفعة تدقيق موسعة. العناصر التي لم تُستخرج فصولها تبقى فجوات صريحة، ولا تُملأ بالتخمين.

## 1. معيار بطاقة المختبر

لكل مختبر، يجب أن يحتوي سجل CCNA Academy على: اليوم والعنوان والنوع والرابط ومعرّف الفيديو؛ مدة YouTube والمدة الرسمية في حقلين منفصلين؛ الفصول الزمنية؛ الهدف العملي والطوبولوجيا؛ الحالة قبل التنفيذ؛ الأوامر الجوهرية؛ تفسير سبب كل خطوة؛ التحقق المتوقع؛ الأخطاء التي يوضحها الفيديو؛ قيود Packet Tracer؛ وأسئلة استرجاع وMastery criteria.

## 2. المختبرات ذات الفصول الزمنية المثبتة والتحليل العملي

### Day 1 — Packet Tracer Introduction
الفيديو: https://www.youtube.com/watch?v=a1Im6GYaSno
- 00:00 معنى labbing والحصول على Packet Tracer
- 04:43 ملفات المختبر وإعدادات Packet Tracer
- 07:47 إنشاء شبكة Day 1
- **التحليل:** مختبر تأسيسي لتعلم بيئة المحاكاة، وليس تهيئة أجهزة معقدة. يجب أن يستطيع المتعلم إنشاء طوبولوجيا بسيطة، حفظ ملف Packet Tracer، ثم إعادة فتحه.

### Day 2 — Connecting Devices
الفيديو: https://www.youtube.com/watch?v=K6Qt23sY68Y
- 00:00 إعداد المختبر والافتراضات
- 00:50 توصيل أجهزة المستخدم والخوادم بالمبدلات
- 02:05 توصيل Switch إلى Switch
- 02:50 توصيل Switch إلى Router
- 03:21 توصيل Router إلى Router
- **التحليل:** ربط نوع الجهاز والواجهة بوسيط الاتصال ونوع الكابل الملائم. معيار الإتقان أن يبرر المتعلم اختياره للتوصيلة، لا أن يكتفي بسحب الكابل الصحيح.

### Day 3 — OSI Model Lab
الفيديو: https://www.youtube.com/watch?v=7nmYoL0t2tU
- 00:00 قراءة مخطط الشبكة
- 02:54 Simulation Mode: STP وOSPF
- 05:14 تتبع DHCP traffic حتى طبقة التطبيق
- **التحليل:** يستخدم Simulation Mode لرؤية أنواع الرسائل والبروتوكولات وربطها بطبقات النموذج. يجب أن يصف المتعلم ما يراه في تفاصيل PDU ويربطه بالبروتوكول والطبقة.

### Day 6 — Analyzing Ethernet Switching
الفيديو: https://www.youtube.com/watch?v=Ig0dSaOQDI8
- 00:00 توقع الرسائل التي يولدها Ping
- 02:56 التحقق باستخدام Simulation Mode
- 05:51 قراءة جداول MAC ومسحها
- **التحليل:** يبدأ التمرين بتوقع السلوك قبل المشاهدة، مع جداول ARP وMAC فارغة. يتتبع الطالب ARP Request/Reply، ثم Ethernet forwarding وتعلم عناوين MAC. معيار الإتقان: تفسير الفرق بين ARP table وMAC address table والتنبؤ بمن يستقبل الرسالة.

### Day 8 — Configuring IP Addresses
الفيديو: https://www.youtube.com/watch?v=e1jbvyMeS5I
- 00:00 اسم الجهاز والتحقق من الواجهات
- 03:00 إعداد واجهات R1
- 06:15 حفظ الإعدادات، عنونة أجهزة PC واختبار Ping
- **التحليل:** ينفذ المتعلم عنونة واجهات الراوتر والمضيفين، ويتحقق من حالة الواجهة والاتصال. ينبغي ربط عنوان IP والـ subnet mask بالواجهة الصحيحة.

### Day 9 — Configuring Interfaces
الفيديو: https://www.youtube.com/watch?v=rzDb5DoBKRk
- 00:00 إعداد R1
- 05:34 عنونة أجهزة PC
- 06:59 إعداد SW1
- 09:57 إعداد SW2
- **التحليل:** يهيئ Router ومبدلين ضمن LAN واحدة. تشمل المهام hostname، عناوين IP، speed/duplex، وصف الواجهات، إغلاق المنافذ غير المستخدمة، وحفظ الإعدادات. معيار الإتقان أن تكون الإعدادات منظمة وقابلة للصيانة، وليس نجاح Ping فقط.

### Day 11 Lab 2 — Troubleshooting Static Routes
الفيديو: https://www.youtube.com/watch?v=3z8YGEVFTiA
- 00:00 تأكيد المشكلة
- 02:26 R1: next hop غير صحيح
- 04:32 R2: exit interface غير صحيح
- 06:49 R3: عنوان واجهة غير صحيح ثم إعادة الاختبار
- **التحليل:** توجد أخطاء إعداد موزعة على الراوترات. يبدأ التشخيص بإثبات العطل، التحقق من المضيف، فحص المسارات hop-by-hop، تصحيح السبب وإعادة الاختبار. لا يُعدّل المتعلم الإعدادات عشوائياً.

### Day 12 — Life of a Packet Lab
الفيديو: https://www.youtube.com/watch?v=bfsEqDeHbpI
- 00:00 المقاطع الأولى والتحقق من عناوين MAC
- 06:22 Simulation Mode عبر R1 وR2 وR3
- 10:27 آخر قفزة إلى PC4
- 12:26 اختبار ping داخل الشبكة نفسها وواجب المراجعة
- **التحليل:** لا يركز المختبر على إعدادات جديدة؛ بل يتتبع عناوين MAC المصدر والوجهة أثناء عبور الحزمة. ينبغي أن يميز الطالب بين IP الذي يحدد الاتصال المنطقي عبر الشبكات، وMAC الذي يخدم الوصلة المحلية التالية. يعاد بناء إطار Layer 2 عند كل Router hop.

### Day 15 — Subnetting (VLSM) Lab
الفيديو: https://www.youtube.com/watch?v=Rn_E1Qv8--I
- 00:00 مقدمة
- 01:35 LAN 2
- 05:11 LAN 1
- 06:57 LAN 3
- 08:38 LAN 4
- 10:02 وصلة Point-to-Point
- 11:33 إعداد Static Routes
- **التحليل:** يوزع المتعلم شبكات فرعية مختلفة الأحجام باستخدام VLSM، ثم يخصص شبكة لوصلة point-to-point وينفذ Static Routes. معيار الإتقان: تبرير الـ prefix، منع تداخل النطاقات، والتحقق من الاتصال بين المواقع.

### Day 16 — VLANs (Part 1) Lab
الفيديو: https://www.youtube.com/watch?v=-tq7f3xtyLQ
- 00:00 نظرة على المختبر وعنونة أجهزة PC
- 04:03 واجهة الراوتر لكل VLAN
- 06:26 إعداد منافذ Access على Switch
- 08:44 اختبار الاتصال
- **التحليل:** ثلاث VLANs تمثل أقساماً مختلفة. يهيئ الطالب عناوين المضيفين والبوابة ثم يعيّن منافذ Access إلى VLANs. يوضح التطبيق أن المبدل لا يمرر الإطارات مباشرة بين VLANs؛ يلزم Layer 3 routing.

### Day 18 — VLANs (Part 3) Lab
الفيديو: https://www.youtube.com/watch?v=MQcCr3QW1vE
- 00:00 مقدمة واستبدال Router-on-a-Stick على R1
- 04:38 Routed Port وDefault Route على SW2
- 07:38 SVIs والتحقق
- 10:55 معاينة مختبر troubleshooting
- **التحليل:** ينتقل من Router-on-a-Stick إلى Multilayer Switching، ويشرح الفرق بين Routed Port وSVI. معيار الإتقان: التحقق من SVI وجدول التوجيه والاتصال بين VLANs.

### Day 19 — DTP/VTP Lab
الفيديو: https://www.youtube.com/watch?v=ngTns2vF_44
- 00:00 إعداد Trunks ثابتة مع تعطيل DTP
- 05:05 VTP Server وTransparent وClient ومنافذ Access
- 11:49 معاينة VTP Client في NetSim
- 17:10 كلمة مرور VTP
- **التحليل:** يبدأ بإعداد trunk وتعطيل تفاوض DTP، ثم ينتقل إلى VTP modes ومزامنة VLAN database. لا تخلط الأكاديمية بين دور DTP في تفاوض trunk ودور VTP في توزيع معلومات VLAN.

### Day 20 — Analyzing STP Lab
الفيديو: https://www.youtube.com/watch?v=Ev9gy7B5hx0
- 00:00 مقدمة المختبر
- 02:22 حساب طوبولوجيا STP
- 06:36 التحقق باستخدام show spanning-tree
- 11:11 معاينة مختبر STP في NetSim
- **التحليل:** يتنبأ الطالب بالـ Root Bridge وأدوار المنافذ اعتماداً على Bridge ID وRoot Cost، ثم يقارن توقعه بمخرجات CLI. تُخفى Link Lights حتى لا يعرف حالة المنافذ من الرسم قبل أن يحسبها.

### Day 21 — Configuring STP (PVST+) Lab
الفيديو: https://www.youtube.com/watch?v=5rpaeJNig2o
- 00:00 مقدمة وفحص طوبولوجيا STP الافتراضية
- 03:52 توزيع Root Bridge لتحقيق Load Balancing
- 05:55 Port Cost وPort Priority
- 09:09 PortFast وBPDU Guard ومعاينة NetSim
- **التحليل:** يحدد الطالب الجذر وأدوار المنافذ قبل التغيير، ثم يضبط Roots مختلفة لـ VLANs لتحسين مسارات المرور. يجب عدم دمج هذا المختبر مع مقاطع STP Toolkit المستقلة.

### Day 22 — Rapid STP Lab
الفيديو: https://www.youtube.com/watch?v=YG7r4XHy2JU
- 00:00 تحديد Root Bridge والمنفذ الاحتياطي على الجذر
- 03:47 توقع والتحقق من RSTP Port Roles
- 06:14 ضبط RSTP Link Types
- 10:31 معاينة NetSim
- **التحليل:** يركز على تفسير أدوار المنافذ وأنواع الوصلات في RSTP، وليس حفظ الأسماء فقط.

### Day 23 — Configuring EtherChannel Lab
الفيديو: https://www.youtube.com/watch?v=8gKF2fMMjA8
- 00:00 Layer 2 EtherChannels باستخدام LACP وPAgP
- 07:55 Layer 3 Static EtherChannel وStatic Routes
- 12:05 EtherChannel Load Balancing
- 14:46 معاينة NetSim
- **التحليل:** يبدأ من مشكلة الروابط المتوازية التي يمنع STP بعضها من forwarding، ثم يجمعها في Port-Channel منطقي. يهيئ Layer 2 Port-Channels بين Access وDistribution، ثم Layer 3 EtherChannel بين مبدلات التوزيع. مثال مهم: LACP active على الطرفين، وضبط Port-Channel كـ trunk، ثم التحقق من الواجهة المنطقية.

### Day 25 — Configuring EIGRP Lab
الفيديو: https://www.youtube.com/watch?v=ffnJ5oBIObY
- 00:00 إعداد المختبر وLoopback Interfaces
- 05:19 إعداد EIGRP والتحقق
- 13:19 Metric وSuccessors وUnequal-Cost Load Balancing
- 22:09 مصطلحات EIGRP في سؤال مراجعة
- **التحليل:** يربط إعداد EIGRP بقراءة الجداول والـ metric والـ successor routes. يجب تفسير أثر metric والتمييز بين المسارات المتساوية وغير المتساوية الكلفة.

### Day 26 — Configuring OSPF (Part 1) Lab
الفيديو: https://www.youtube.com/watch?v=LeLRWjfylcs
- 00:00 Loopbacks وOSPF على R4 وR3 وR2
- 07:12 إعداد R1 وDefault Route
- 10:06 أوامر التحقق من OSPF
- 12:52 معاينة تصميم Single-Area OSPF
- **التحليل:** يربط Loopback Interfaces بإعلان الشبكات في OSPF، ثم يتحقق من الجيران والمسارات وانتشار Default Route.

### Day 27 — Configuring OSPF (Part 2) Lab
- **الفيديو الأصلي:** https://www.youtube.com/watch?v=UEyQW-EcnY8
- **الفصول كما تظهر في وصف الفيديو الأصلي:**
  - 00:00 Introduction
  - 01:24 Step 3
  - 06:25 Step 4
  - 08:21 Step 5
  - 09:11 Step 6
  - 12:10 Step 7
  - 14:38 Boson NetSim
- **التقسيم الدلالي في Companion (مصدر ثانوي):** 00:00 تفعيل OSPF مباشرة على الواجهات؛ 06:24 Reference Bandwidth وDefault Route؛ 12:09 فحص رسالة OSPF Hello؛ 14:31 معاينة OSPF troubleshooting في NetSim.
- **التحليل:** يربط إعداد OSPF على الواجهة بحساب الكلفة ومتطلبات تكوين adjacency. فحص Hello يوضح المعلومات التي يحتاجها الجاران.

### Day 28 — Configuring OSPF (Part 3) Lab
الفيديو: https://www.youtube.com/watch?v=Goekjm3bK5o
- 00:00 إعداد Serial Link وOSPF
- 06:13 تشخيص اختلاف Network Type وTimers
- 10:41 Default Route مفقود وOSPF LSDB
- 13:26 معاينة مسارات OSPF في NetSim
- **التحليل:** يبدأ بإعداد Serial بين R1 وR2 والانتباه إلى جهة DCE والـ clock rate عند الحاجة، ثم يشخص اختلافات OSPF وغياب Default Route. معيار الإتقان أن يربط سبب المشكلة بالمخرجات، لا يفترض أن كل مشكلة سببها Network Statement.

### Day 30 — Wireshark Demo (TCP/UDP)
الفيديو: https://www.youtube.com/watch?v=pJKFahkqMU8
- 00:00 Wireshark والتقاط حي للحركة
- 03:55 تحليل اتصال TCP (HTTPS)
- 08:08 تحليل UDP (DNS) وواجب المراجعة
- **التحليل:** يميز الطالب بين محاكاة Packet Tracer والتقاط حركة فعلية. يقرأ إطاراً كاملاً ويفحص Ethernet/IP/TCP أو UDP، ويربط HTTPS بسلوك TCP وDNS بمثال UDP.

### Day 31 — Configuring IPv6 (Part 1) Lab
الفيديو: https://www.youtube.com/watch?v=BdsIahtrWIA
- 00:00 إعداد Dual Stack
- 02:10 إعداد IPv6 على R1 وأجهزة PC
- 04:47 الاختبار وتفعيل IPv6 Routing
- 07:22 معاينة IPv6 في NetSim
- **التحليل:** يطبق IPv4 وIPv6 في الشبكة ذاتها. يجب توضيح أن امتلاك الجهاز عنوان IPv6 لا يكفي ما لم يكن الراوتر مهيأ لتوجيه IPv6.

### Day 32 — Configuring IPv6 (Part 2) Lab
الفيديو: https://www.youtube.com/watch?v=Zfhpd7dl6QI
- 00:00 عناوين EUI-64 على R1 وR2
- 04:22 عنونة الأجهزة وipv6 enable
- 06:44 IPv6 Static Routes مع Link-Local Next Hops
- 09:27 معاينة RIPng في NetSim
- **التحليل:** يحسب Interface ID وفق EUI-64 من MAC Address، ثم يهيئ عناوين الأجهزة ومسارات IPv6 الثابتة. يجب الانتباه إلى واجهة الخروج عند استخدام Link-Local Next Hop.

### Day 33 — Configuring IPv6 (Part 3) Lab
الفيديو: https://www.youtube.com/watch?v=WSBEVFANMmc
- 00:00 تفعيل IPv6 Routing وSLAAC على أجهزة PC
- 03:34 Main وFloating IPv6 Static Routes
- 08:49 اختبار المسار والتحويل إلى المسار الاحتياطي
- 10:45 معاينة RIPng مع Loopbacks
- **التحليل:** يوضح أن ipv6 unicast-routing شرط لإرسال Router Advertisements اللازمة لـ SLAAC ولتوجيه IPv6. يختبر مساراً رئيسياً وآخر احتياطياً.

### Day 34 — Standard ACLs Lab
الفيديو: https://www.youtube.com/watch?v=sJ8PXmiAkvs
- 00:00 مقدمة وتهيئة OSPF للاتصال الكامل
- 03:54 Standard Named ACLs على R2
- 09:39 Standard Numbered ACLs على R1
- 12:45 معاينة مختبر Standard ACL في NetSim
- **التحليل:** يبدأ بإنشاء اتصال كامل حتى لا تختلط مشكلة التوجيه بنتيجة ACL. يختبر named وnumbered، ويركز على مطابقة عنوان المصدر.

### Day 35 — Extended ACLs Lab
الفيديو: https://www.youtube.com/watch?v=1cuMzWBrEYs
- 00:00 متطلبات المختبر وعرض DNS
- 03:36 ACL 100 لحجب DNS من 172.16.1.0/24
- 05:40 ACL 101 لحجب وصول PC1 إلى خادم الويب
- 09:04 معاينة Extended ACL في NetSim
- **التحليل:** يوضح مطابقة الحركة بحسب البروتوكول وعناوين المصدر والوجهة والمنافذ. يربط DNS وHTTP بسلوك تطبيقات عملي.

### Day 36 — CDP & LLDP Lab
الفيديو: https://www.youtube.com/watch?v=4s8qqL7R9W8
- 00:00 نظرة على المختبر
- 02:19 اكتشاف طوبولوجيا الشبكة باستخدام CDP
- 11:49 استبدال CDP بـ LLDP
- 15:49 معاينة LLDP في NetSim
- **التحليل:** يكتشف الطالب الجيران ومعلومات الأجهزة والواجهات بدلاً من الاعتماد على رسم طوبولوجيا جاهز، ثم يقارن CDP مع LLDP.

### Day 37 — NTP Lab
الفيديو: https://www.youtube.com/watch?v=Miys7Ft9wWI
- 00:00 ضبط الساعة والمنطقة الزمنية
- 03:47 جعل R1 عميلاً لـ NTP وBackup Master
- 05:58 عملاء NTP موثّقون على R2 وR3
- 10:45 معاينة مختبر NTP في NetSim
- **التحليل:** يربط ضبط الوقت المحلي بمصدر مركزي، ويشرح المزامنة والتسلسل الهرمي وNTP authentication.

### Day 39 — DHCP Lab
الفيديو: https://www.youtube.com/watch?v=cgMsoIQB9Wk
- 00:00 DHCP Server Pools على R2
- 05:27 جعل R1 عميل DHCP وRelay Agent
- 08:00 معاينة troubleshooting في NetSim
- 16:37 ختام
- **التحليل:** ينتقل من إنشاء Pool إلى تعيين عنوان ديناميكي لواجهة R1 ثم ترحيل DHCP عبر Router. يجب أن يفسر الطالب DORA والفرق بين Server وClient وRelay Agent.

### Day 40 — SNMP Lab
الفيديو: https://www.youtube.com/watch?v=v8WxIytUdS4
- 00:00 Community Strings على R1
- 02:13 MIB Browser: Get وSet
- 05:48 معاينة SNMP في NetSim
- 12:27 ختام
- **التحليل:** دعم SNMP في Packet Tracer محدود؛ لذلك يركز التطبيق على أوامر قليلة وملاحظة MIB Browser من جهاز NMS. لا يوصف هذا بأنه إعداد SNMP إنتاجي كامل.

### Day 41 — Syslog Lab
الفيديو: https://www.youtube.com/watch?v=-R_CYM6Wm-Y
- 00:00 Console Logging وTimestamps
- 03:20 VTY وBuffer وSyslog Server Logging
- 07:33 معاينة NetSim
- 12:54 ختام
- **التحليل:** يختبر وجهات سجلات متعددة، ويربط الطابع الزمني بترتيب الأحداث وتشخيص الأعطال.

### Day 42 — SSH Lab
الفيديو: https://www.youtube.com/watch?v=QnHq7iCOtTc
- 00:00 الإعداد الأولي للمبدل وتأمين Console
- 04:46 إعداد SSH واختباره
- 08:02 معاينة إعداد SSH على Router في NetSim
- 14:41 ختام
- **التحليل:** يربط حماية الوصول المحلي بالإدارة عن بعد عبر قناة مشفرة، ويشرح متطلبات SSH والتحقق منه ولماذا لا يعد Telnet بديلاً آمناً.

### Day 43 — FTP & TFTP Lab
الفيديو: https://www.youtube.com/watch?v=W9PLvA2wZ28
- 00:00 ترقية IOS على R1 باستخدام TFTP
- 04:47 ترقية IOS على R2 باستخدام FTP
- 07:33 معاينة نسخ إعدادات احتياطية عبر TFTP
- 14:23 ختام
- **التحليل:** نقل ملفات IOS والإعدادات الاحتياطية والتحقق منها. يميز بين FTP وTFTP وأهمية الاحتفاظ بنسخة إعدادات.

### Day 45 — Dynamic NAT Lab
الفيديو: https://www.youtube.com/watch?v=vNs1xxiwGJs
- 00:00 إعداد Dynamic NAT على R1
- 02:25 اختبار نفاد العناوين من Pool
- 04:24 التحول إلى PAT باستخدام عنوان الواجهة
- 06:55 معاينة مختبر إضافي وختام
- **التحليل:** يبرز الفرق بين الترجمة من Pool ديناميكي ومشاركة عنوان واحد عبر PAT. نفاد Pool يوضح قيد عدد الترجمات، وليس مجرد خطأ إعداد.

### Day 46 — Voice VLANs Lab
الفيديو: https://www.youtube.com/watch?v=kGX76QNIjsE
- 00:00 طوبولوجيا المختبر وهواتف تعمل عبر PoE
- 01:18 Voice VLAN وTrunk وRouter-on-a-Stick
- 03:50 ملاحظة الحركة الموسومة وغير الموسومة
- 06:45 معاينة NetSim وختام
- **التحليل:** يربط منفذ Access بهاتف IP وحاسوب ويفرق بين VLAN الصوت وVLAN البيانات. يوضح PoE و802.1Q tagging.

### Day 47 — QoS Lab
الفيديو: https://www.youtube.com/watch?v=63tD4t8189k
- 00:00 السيناريو وPer-Hop Behavior وDefault Markings
- 05:22 Class Maps لتحديد الحركة
- 07:40 Policy Maps وService Policy
- 11:06 التحقق من Markings
- **التحليل:** يصنف أنواع حركة مختلفة ويضع markings وسياسات خدمة. قيم الأولوية والـ bandwidth في المثال تعليمية، وليست توصية تصميم عامة؛ تصميم QoS يتغير بحسب متطلبات الشبكة.

### Day 48 — Kali Linux Demo
الفيديو: https://www.youtube.com/watch?v=EBs47-0ZD-A
- 00:00 عرض مفهومي لاستنزاف DHCP
- 01:57 حالة DHCP قبل وبعد الحدث
- 04:17 نفاد Pool وظهور APIPA على الجهاز المتأثر
- 07:44 استعادة الخدمة والختام
- **التحليل الآمن:** عرض توضيحي لمخاطر DHCP exhaustion وليس مختبراً تقليدياً في Packet Tracer. في الأكاديمية نركز على المفهوم والأثر الدفاعي ووسائل الحماية مثل DHCP Snooping ومراقبة DHCP Pool، لا تحويله إلى خطوات تنفيذ هجوم.

### Day 49 — Port Security Lab
الفيديو: https://www.youtube.com/watch?v=zZwhrxKeGj8
- 00:00 Port Security على منافذ أجهزة PC في SW1
- 02:47 SW2: وضع Restrict، حد 4 عناوين، وتعلم Sticky
- 06:02 إحداث مخالفات Restrict وShutdown وملاحظة النتيجة
- 08:34 معاينة NetSim وختام
- **التحليل:** على SW1 تُطبق الحماية على منافذ الحواسيب مع MAC واحد وShutdown violation mode وaging. وعلى SW2 يكون الحد الأعلى أكبر لأن uplink قد يرى عناوين أجهزة متعددة إضافة إلى عنوان الجهاز المقابل. نقطة مهمة: Port Security لا يُفعّل على dynamic auto؛ يجب تحديد Access أو Trunk صراحة. يجب تفسير مخرجات show port-security interface والفرق بين Restrict وShutdown.

### Day 50 — DHCP Snooping Lab
الفيديو: https://www.youtube.com/watch?v=YMom_e545H4
- 00:00 إعداد R1 كخادم DHCP
- 01:41 تفعيل DHCP Snooping على SW1 وSW2
- 03:02 تشخيص مشكلة Option 82
- 05:11 معاينة NetSim وختام
- **التحليل:** يبدأ بإعداد DHCP Pool والعناوين المستثناة، ثم تفعيل الميزة عالمياً وعلى VLAN المقصودة وتحديد المنافذ الموثوقة. يشرح أن Option 82 التي أضافها Switch سابقاً قد تُرفض عند Switch آخر إذا وصلت عبر منفذ untrusted. معيار الإتقان تفسير حدود الثقة وسبب فشل التجديد.

### Day 51 — Dynamic ARP Inspection Lab
الفيديو: https://www.youtube.com/watch?v=oLF2mbmYMAk
- 00:00 إعداد DHCP Server ومراجعة DHCP Snooping
- 03:25 إعداد DAI على SW2
- 05:33 إعداد DAI على SW1 والتحقق باستخدام DHCP Clients
- 08:02 معاينة NetSim
- **التحليل:** يبني التطبيق DHCP Snooping أولاً ثم DAI اعتماداً على معلومات الربط بين IP وMAC. يجب تفسير لماذا يحتاج DAI إلى مصدر موثوق لهذه المطابقة.

### Day 52 — STP & FHRP Synchronization Lab
الفيديو: https://www.youtube.com/watch?v=BgIEhyoETgU
- 00:00 لماذا يجب محاذاة HSRP وSTP
- 01:59 ضبط STP Root وHSRP على DSW1 وDSW2
- 06:55 التحقق من التصميم المتزامن
- 08:31 معاينة NetSim
- **التحليل:** يجعل HSRP Active هو STP Root Bridge، والـ Standby هو Secondary Root. الغاية أن تسلك حركة المضيفين المسار الأقصر إلى Default Gateway. يوزع المثال الأدوار بين VLANs.

### Day 53 — GRE Tunnels Lab
الفهرس المساعد يوثق الفصول التالية، لكن معرّف YouTube لم يعتمد بعد:
- 00:00 إنشاء Tunnel Interfaces
- 03:42 التوجيه إلى Tunnel Destination وGRE Encapsulation
- 07:17 تشغيل OSPF فوق GRE Tunnel
- 10:13 معاينة NetSim
- **التحليل:** ينشئ وصلة منطقية عبر شبكة وسيطة، ثم يستخدم OSPF فوقها. يجب التمييز بين GRE Encapsulation وبين تشفير السرية؛ GRE وحده لا يساوي IPsec.

### Day 54 — Oracle VirtualBox Lab
الفيديو: https://www.youtube.com/watch?v=swqADfQk2jM
- 00:00 لماذا نشغّل VM على Type 2 Hypervisor
- 01:48 تثبيت VirtualBox
- 02:53 إنشاء Ubuntu VM وتثبيت Guest OS
- 07:32 ختام
- **التحليل:** يوضح Host OS وGuest OS ودور Type 2 Hypervisor. هذا مختبر افتراضية، وليس مختبر CLI لموجه/مبدل.

### Day 58 — Wireless LANs Lab
الفيديو: https://www.youtube.com/watch?v=Il8ev78fcqw
- 00:00 نظرة عامة وإعداد Switch
- 04:03 الوصول إلى WLC GUI واستكشافها
- 06:47 Dynamic Interfaces وWLANs
- 14:14 توصيل عميل لاسلكي وختام
- **التحليل:** يهيئ WLC وواجهاته المنطقية ثم ينشئ WLAN ويربط عميلًا بها. يجب التفريق بين SSID/WLAN وDynamic Interface التي تربط الخدمة بـ VLAN/شبكة.

## 3. المختبرات التي ثبت وجودها رسمياً لكن تحتاج إغلاق فصولها الزمنية

- Day 4 — Basic Device Security.
- Day 11 Lab 1 — Configuring Static Routes.
- Day 17 — VLANs (Part 2).
- Day 24 — Floating Static Routes.
- Day 29 — Configuring HSRP.
- Day 38 — DNS.
- Day 44 — Static NAT.
- المختبر الختامي Mega Lab وتقسيمه إلى وحدات فرعية.

هذه العناصر موجودة في بنية الدورة وفهرس المقاطع؛ لا يصح تسجيل timestamps أو تفاصيل تنفيذية لها بالتخمين.

## 4. المواد الإضافية التي يجب مراجعتها كمقاطع مستقلة

- Day 1 Extra — Anki Flashcards.
- Day 21 STP Toolkit: PortFast، BPDU Guard & BPDU Filter، Root Guard، Loop Guard.
- Day 54 Part 2 — Containers.
- Day 54 Part 3 — VRF.
- Day 59 Part 2 — AI & Machine Learning.
- Day 61 Part 2 — REST API Authentication.
- Day 63 Part 2 — Terraform.

لا تُدمج هذه المقاطع مع المحاضرة الرئيسية تحت عنوان واحد؛ يجب أن يكون لكل مقطع سجل مستقل وفصول زمنية ومراجعة مفاهيمه.

## 5. قواعد تدقيق أساسية

1. بعض الفهارس الثانوية تعرض مددًا أقدم أو مختلفة عن الصفحة الرسمية؛ يجب تخزين كل مدة مع مصدرها.
2. لا تُنقل عناوين فصل من مصدر ثانوي إلى الإنتاج دون مطابقتها مع نسخة الفيديو نفسها.
3. لا يُصنّف المقطع على أنه Packet Tracer إذا كان في الحقيقة عرضاً توضيحياً أو مختبراً ببرنامج مختلف.
4. ميّز بين المختبر الأصلي لجيريمي وأي تمرين جديد تؤلفه الأكاديمية.
5. مصدر الفصول المتزامنة مستقل عن جيريمي، ويستخدم للمساعدة في المراجعة لا لإثبات المحتوى المدفوع غير المنشور.

## 6. مصادر التحقق
- صفحة الدورة الرسمية: https://courses.jeremysitlab.com/p/ccna
- فهرس المقاطع والفصول المتزامنة: https://ccna-study-guide.vercel.app/course/jitl
- Day 1 Lab: https://www.youtube.com/watch?v=a1Im6GYaSno
- Day 2 Lab: https://www.youtube.com/watch?v=K6Qt23sY68Y
- Day 3 Lab: https://www.youtube.com/watch?v=7nmYoL0t2tU
- Day 6 Lab: https://www.youtube.com/watch?v=Ig0dSaOQDI8
- Day 8 Lab: https://www.youtube.com/watch?v=e1jbvyMeS5I
- Day 9 Lab: https://www.youtube.com/watch?v=rzDb5DoBKRk
- Day 11 Lab 2: https://www.youtube.com/watch?v=3z8YGEVFTiA
- Day 12 Lab: https://www.youtube.com/watch?v=bfsEqDeHbpI
- Day 15 Lab: https://www.youtube.com/watch?v=Rn_E1Qv8--I
- Day 16 Lab: https://www.youtube.com/watch?v=-tq7f3xtyLQ
- Day 18 Lab: https://www.youtube.com/watch?v=MQcCr3QW1vE
- Day 19 Lab: https://www.youtube.com/watch?v=ngTns2vF_44
- Day 20 Lab: https://www.youtube.com/watch?v=Ev9gy7B5hx0
- Day 21 Lab: https://www.youtube.com/watch?v=5rpaeJNig2o
- Day 22 Lab: https://www.youtube.com/watch?v=YG7r4XHy2JU
- Day 23 Lab: https://www.youtube.com/watch?v=8gKF2fMMjA8
- Day 25 Lab: https://www.youtube.com/watch?v=ffnJ5oBIObY
- Day 26 Lab: https://www.youtube.com/watch?v=LeLRWjfylcs
- Day 28 Lab: https://www.youtube.com/watch?v=Goekjm3bK5o
- Day 30 Lab: https://www.youtube.com/watch?v=pJKFahkqMU8
- Day 31 Lab: https://www.youtube.com/watch?v=BdsIahtrWIA
- Day 32 Lab: https://www.youtube.com/watch?v=Zfhpd7dl6QI
- Day 33 Lab: https://www.youtube.com/watch?v=WSBEVFANMmc
- Day 34 Lab: https://www.youtube.com/watch?v=sJ8PXmiAkvs
- Day 35 Lab: https://www.youtube.com/watch?v=1cuMzWBrEYs
- Day 36 Lab: https://www.youtube.com/watch?v=4s8qqL7R9W8
- Day 37 Lab: https://www.youtube.com/watch?v=Miys7Ft9wWI
- Day 39 Lab: https://www.youtube.com/watch?v=cgMsoIQB9Wk
- Day 40 Lab: https://www.youtube.com/watch?v=v8WxIytUdS4
- Day 41 Lab: https://www.youtube.com/watch?v=-R_CYM6Wm-Y
- Day 42 Lab: https://www.youtube.com/watch?v=QnHq7iCOtTc
- Day 43 Lab: https://www.youtube.com/watch?v=W9PLvA2wZ28
- Day 45 Lab: https://www.youtube.com/watch?v=vNs1xxiwGJs
- Day 46 Lab: https://www.youtube.com/watch?v=kGX76QNIjsE
- Day 47 Lab: https://www.youtube.com/watch?v=63tD4t8189k
- Day 48 Lab: https://www.youtube.com/watch?v=EBs47-0ZD-A
- Day 49 Lab: https://www.youtube.com/watch?v=zZwhrxKeGj8
- Day 50 Lab: https://www.youtube.com/watch?v=YMom_e545H4
- Day 51 Lab: https://www.youtube.com/watch?v=oLF2mbmYMAk
- Day 52 Lab: https://www.youtube.com/watch?v=BgIEhyoETgU
- Day 54 Lab: https://www.youtube.com/watch?v=swqADfQk2jM
- Day 58 Lab: https://www.youtube.com/watch?v=Il8ev78fcqw


---

## 7. استكمال المختبرات والمواد الإضافية ذات الفصول الزمنية المثبتة

هذه الإضافة تسد بعض الفجوات المذكورة في النسخة السابقة، وتصحح إدراجات كانت بلا معرّف فيديو. جميع الفصول أدناه مستخرجة من فهرس Companion المتزامن، ويجب الاحتفاظ بوسم المصدر الثانوي عند تخزينها إلى أن تطابق نسخة YouTube الرسمية وصفها.

### Day 38 — DNS Lab
- YouTube: https://www.youtube.com/watch?v=7D_FapNrRUM
- المدة في فهرس TeraCourses/Companion: 17:31؛ وصف الدورة الرسمية يعرض 7:17، ولذلك نحفظ المدتين كمصدرين منفصلين إلى حين مقارنة واجهة الدورة.
- **الفصول كما تظهر في وصف فيديو Jeremy:**
  - 00:00 Introduction
  - 01:55 Step 1
  - 02:57 Step 2
  - 03:56 Step 3
  - 05:31 Step 4
  - 08:00 Boson NetSim
- **التقسيم الدلالي في Companion (مصدر ثانوي):** إعداد Default Route وDNS على PC؛ إعداد R1 name server وhost table؛ Simulation Mode لملاحظة DNS وARP وICMP؛ معاينة NetSim. لا نعتمد توقيت 16:13 كفصل أصلي منشور من Jeremy.
- التحليل:
  - يبدأ المختبر بإثبات وجود اتصال IP ومسار افتراضي، ثم يضبط DNS على جهاز العميل ويهيئ إعدادات الاسم على الراوتر.
  - يتتبع Simulation Mode تفاعل DNS مع ARP وICMP؛ وهذا مهم حتى لا يظن الطالب أن نجاح DNS منفصل عن عمل الشبكة الأساسية.
  - توجد ملاحظة تنفيذية مهمة في هذا السياق: دعم Packet Tracer للأمر ip dns server محدود في بيئة المختبر، ولذلك لا ينبغي تعميم سلوك محاكاة الراوتر على IOS كامل أو خادم DNS إنتاجي.
  - معيار الإتقان: التمييز بين DNS server setting لدى العميل، وip name-server بوصفه إعداد DNS client على IOS، وip host بوصفه إدخالاً محلياً في جدول الأسماء.

### Day 44 — Static NAT Lab
- YouTube: https://www.youtube.com/watch?v=vir6n_NVZFw
- المدة الظاهرة في فهرس المقطع: 14:12.
- الفصول:
  - 00:00 Topology and baseline ping
  - 01:25 Configure Static NAT on R1
  - 02:45 Verify and clear translations
  - 05:52 NetSim bonus practice
- التحليل:
  - يبدأ المختبر باختبار اتصال أساسي قبل NAT، ثم يضع تعييناً ثابتاً واحداً إلى واحد بين Inside Local وInside Global.
  - يستخدم المثال نطاقات عنونة خاصة بالمختبر، ويعلّم الطالب تحديد واجهة inside وواجهة outside قبل إضافة الترجمة. لا نفترض أن كل نطاق ظاهر في ملف Packet Tracer قابل للتوجيه على الإنترنت العام.
  - يشرح التحقق من جدول NAT، مع ملاحظة أن التعيين الثابت قد يظل ظاهراً في جدول الترجمة حتى بعد مسح الترجمات الديناميكية.
  - معيار الإتقان: تفسير inside local مقابل inside global، وفهم أن Static NAT تعيين دائم واحد إلى واحد ولا يحقق توفيراً في عدد العناوين العامة.

### Day 53 — GRE Tunnels Lab (تصحيح معرّف الفيديو)
- YouTube: https://www.youtube.com/watch?v=_MMuU5viinM
- المدة الظاهرة في الفهرس: 22:04.
- الفصول:
  - 00:00 Creating the GRE tunnel interfaces
  - 03:42 Routing to the tunnel destination and GRE encapsulation
  - 07:17 Running OSPF over the GRE tunnel
  - 10:13 Boson NetSim lab
- التحليل:
  - ينشئ R1 وR2 واجهتي Tunnel منطقيتين، لكن الحزم تظل تعبر فعلياً شبكة مزود الخدمة؛ النفق لا يلغي المسار الفيزيائي.
  - قبل أن يمر OSPF داخل النفق، يجب أن يكون الوصول إلى Tunnel Destination متاحاً عبر الشبكة الأساسية Underlay.
  - GRE يضيف تغليفاً للحزم لتمرير أنواع حركة عبر النفق، لكنه لا يوفر التشفير بذاته؛ لا يجوز وصفه بأنه VPN مشفر دون IPsec أو آلية حماية أخرى.
  - معيار الإتقان: الفصل بين Underlay reachability وOverlay tunnel، وتفسير سبب الحاجة إلى route إلى الطرف البعيد قبل تشغيل بروتوكول التوجيه فوق النفق.

## 8. مواد STP Toolkit الإضافية — كل مقطع مستقل

### Day 21 Part 1 — PortFast
- YouTube: https://www.youtube.com/watch?v=zqzppl4LOwk
- المدة الفعلية للفيديو في الفهرس: 17:34.
- الفصول:
  - 00:00 Introducing the STP toolkit
  - 01:12 The problem PortFast solves
  - 04:02 Configuring PortFast on access ports
  - 09:11 PortFast on trunk ports
  - 11:06 PortFast edge vs network and summary
- التحليل:
  - PortFast يسرّع انتقال منفذ طرفي إلى Forwarding بتجاوز Listening وLearning، لكنه لا يعطّل STP.
  - الاستخدام المعتاد يكون لمنافذ الأجهزة الطرفية؛ توصيل Switch آخر بمنفذ Edge قد يغيّر المخاطر.
  - يجب أن يوضح المرجع الفرق بين PortFast على access port وبين الإعداد على trunk port، ودور تصنيف edge/network.
  - معيار الإتقان: شرح لماذا لا يعني PortFast إيقاف STP، ومتى يتوجب حماية المنفذ من BPDU.

### Day 21 Part 2 — BPDU Guard & BPDU Filter
- YouTube: https://www.youtube.com/watch?v=jfC_AeJnuhY
- المدة الظاهرة في الفهرس: 24 دقيقة.
- الفصول:
  - 00:00 Introduction and PortFast recap
  - 02:14 The rogue switch problem
  - 05:56 BPDU Guard operation and configuration
  - 09:00 Err-disabled ports and errdisable recovery
  - 13:56 BPDU Filter
  - 17:26 Recommendations and combining Guard with Filter
  - 18:52 Summary and outro
- التحليل:
  - BPDU Guard يحمي منفذ PortFast من استقبال BPDU غير متوقع عبر وضع المنفذ في حالة err-disabled بحسب الإعداد.
  - BPDU Filter يغيّر إرسال/استقبال BPDUs، ولذلك يتطلب فهماً حذراً؛ إساءة استخدامه قد تضعف حماية STP بدلاً من تقويتها.
  - يشرح المثال الفرق بين اكتشاف BPDU وإيقاف المنفذ وبين منع تبادل BPDU، كما يربط err-disable recovery بإدارة عودة المنفذ.
  - معيار الإتقان: عدم الخلط بين Guard وFilter، ومعرفة أن خيار Filter ليس بديلاً تلقائياً أكثر أماناً من Guard.

### Day 21 Part 3 — Root Guard
- YouTube: https://www.youtube.com/watch?v=2XE_PgkvSic
- المدة الظاهرة في الفهرس: نحو 20 دقيقة.
- الفصول:
  - 00:00 Introduction to Root Guard
  - 01:18 Why root bridge placement matters
  - 05:10 Superior BPDUs from a customer network
  - 07:47 How Root Guard works and recovers
  - 12:00 Root Guard in the CLI and placement
  - 14:37 Summary and outro
- التحليل:
  - يحمي موضع Root Bridge المقصود من أن تستولي عليه مبدلات في نطاق لا يفترض أن يحدد جذر الشبكة.
  - المثال يتناول حدود الثقة بين شبكة مزود خدمة وشبكة عميل، حيث لا يرغب الطرف الأول أن يفرض الطرف الثاني Root Bridge.
  - معيار الإتقان: التمييز بين Root Guard الذي يمنع منفذاً من قبول Superior BPDU وبين BPDU Guard الذي يتعامل مع استقبال BPDU على منفذ طرفي.

### Day 21 Part 4 — Loop Guard
- YouTube: https://www.youtube.com/watch?v=uJ5_Klha0ig
- المدة الظاهرة في الفهرس: نحو 19 دقيقة.
- الفصول:
  - 00:00 Introduction to Loop Guard
  - 01:02 Unidirectional links
  - 04:25 How a unidirectional link causes a loop
  - 07:11 Loop Guard operation and configuration
  - 11:15 Loop Guard vs Root Guard
  - 13:50 Summary and outro
- التحليل:
  - يبدأ السيناريو باحتمال وجود وصلة أحادية الاتجاه؛ يستمر أحد الطرفين في استقبال الحركة بينما لا تصل BPDUs بالاتجاه العكسي.
  - Loop Guard يمنع منفذاً كان يتوقع BPDUs من الانتقال بشكل خاطئ إلى Forwarding عند توقف استقبالها.
  - المقارنة مع Root Guard أساسية: Root Guard يتعامل مع Superior BPDUs، أما Loop Guard فيتعامل مع توقف استقبال BPDUs على منفذ يتوقعها.
  - معيار الإتقان: وصف الحالة التي يعالجها كل من Root Guard وLoop Guard دون تبادل أدوارهما.

## 9. مواد إضافية في Cloud وAutomation

### Day 54 Part 2 — Containers
- YouTube: https://www.youtube.com/watch?v=K731pAS22Aw
- المدة الظاهرة في الفهرس: 13:33.
- الفصول:
  - 00:00 Virtual machines review
  - 04:39 Containers, orchestrators and microservices
  - 06:51 VMs vs containers
  - 09:38 Review quiz
- التحليل:
  - يبدأ بمراجعة VM وHypervisor ثم يوضح أن Container يضم التطبيق واعتمادياته، ويعمل فوق Container Engine ونظام تشغيل مضيف مشترك بدلاً من تشغيل Guest OS كامل لكل container.
  - يشرح دور Orchestrator في نشر وإدارة وتوسيع أعداد كبيرة من Containers، ثم يربط ذلك ببنية Microservices.
  - معيار الإتقان: مقارنة VM وContainer من حيث طبقة نظام التشغيل والعزل والموارد، وشرح متى تصبح orchestration ضرورية.

### Day 54 Part 3 — VRF
- YouTube: https://www.youtube.com/watch?v=Ge4644KUvh4
- المدة: 18:03.
- الفصول:
  - 00:00 What VRF does
  - 03:51 VRF-lite and service provider use
  - 05:21 Configuring VRF-lite
  - 09:16 VRF routing tables and pings
  - 13:22 Review quiz
- التحليل:
  - VRF يقسم Router واحداً إلى سياقات توجيه متعددة، لكل منها Routing Table مستقلة؛ التشبيه المناسب هو VLANs للمبدلات.
  - المثال يوضح عزل عملاء مختلفين لدى مزود خدمة حتى عندما يستخدمون نطاقات IP متداخلة.
  - Jeremy يوضح أن تكوين VRF ليس موضوعاً مباشراً مطلوباً في CCNA، وأن Packet Tracer لا يدعم هذا التدريب؛ يجب وضعه كإثراء مفاهيمي لا بوابة إتقان أساسية للامتحان.
  - معيار الإتقان: شرح سبب عدم تداخل جداول التوجيه، وسبب عدم قدرة حزمة من VRF على الخروج من واجهة تابعة لـ VRF أخرى دون VRF leaking.

### Day 61 Part 2 — REST API Authentication
- YouTube: https://www.youtube.com/watch?v=bmqr_xpt6sc
- المدة: 29:15.
- الفصول:
  - 00:00 Why REST APIs need authentication
  - 03:58 Four authentication methods overview
  - 05:34 Basic authentication
  - 09:59 Bearer authentication
  - 13:10 API key authentication
  - 16:03 OAuth 2.0
  - 21:00 Summary and review quiz
- التحليل:
  - يبدأ بسبب حماية موارد API، ثم يقارن Basic وBearer وAPI Key وOAuth 2.0.
  - يجب التمييز بين Authentication (من أنت؟) وAuthorization (ما الذي يسمح لك فعله؟)، وعدم اعتبار وجود API Key وحده دليلاً كافياً على أن الاتصال مشفر أو أن الصلاحيات مضبوطة.
  - معيار الإتقان: التعرف على طريقة المصادقة من وصف الطلب، وشرح أن الأسرار والرموز لا ينبغي وضعها في الشيفرات العامة أو مشاركتها.

### Day 63 Part 1 — Ansible, Puppet & Chef
- YouTube: https://www.youtube.com/watch?v=Kog9gHTjALI
- المدة الظاهرة في الفهرس: 22:07.
- الفصول:
  - 00:00 Configuration drift
  - 04:13 Configuration provisioning, templates and variables
  - 06:04 What configuration management tools do
  - 07:55 Ansible
  - 10:51 Puppet
  - 13:02 Chef and comparison
  - 15:28 Review quiz
- التحليل:
  - يبدأ بمشكلة Configuration Drift ثم يشرح كيف تجعل أدوات Configuration Management الإعدادات متسقة عبر أعداد كبيرة من الأجهزة.
  - يوضح أن Ansible agentless ويستخدم SSH ونموذج push وPlaybooks بصيغة YAML، بينما Puppet وChef يرتبطان عادةً بنموذج pull وبمكونات agent/client-server وفق المقارنة المعروضة في الدرس.
  - معيار الإتقان: تمييز خصائص الأدوات الثلاث (agent/agentless، push/pull، اللغات والملفات) وعدم اعتبارها أدوات متطابقة.

### Day 63 Part 2 — Terraform
- يظهر كوحدة منفصلة في فهرس الدورة المساعد، لكن لم تثبت فصوله الزمنية في هذه المراجعة بعد.
- المفاهيم المؤكدة من موضوع الوحدة: Infrastructure as Code، Terraform Core، HCL configuration، Providers، State File، workflow: write → plan → apply.
- التحليل المطلوب: تمييز Infrastructure Provisioning عن Configuration Management؛ Terraform يعلن الموارد المطلوبة ثم ينشئها/يعدلها عبر Providers، بينما أدوات مثل Ansible تركز أكثر على تهيئة الأنظمة والأجهزة القائمة.
- لا نضع فصولاً زمنية في التطبيق قبل استخراجها من النسخة الفعلية.

### Day 59 Part 2 — AI & Machine Learning
- الوحدة موجودة في تسلسل الدورة، وموضوعاتها تشمل AI/ML في الشبكات، Supervised Learning وUnsupervised Learning وReinforcement Learning وDeep Learning.
- لم تُثبت فصول الفيديو الزمنية في هذه المراجعة؛ نحتاج مطابقة مباشرة للنسخة العامة قبل إضافة الفصول.
- معيار التحليل: التفريق بين أنواع التعلم الثلاثة مع مثال شبكي ملائم لكل واحد، وعدم الإيحاء بأن AI يستبدل مهندس الشبكات أو أن كل تطبيقات AI تتعلم بالطريقة نفسها.

### Day 1 Extra — Anki Flashcards
- YouTube: https://www.youtube.com/watch?v=6Atw8oMtVTA
- الفصول المنشورة في وصف الفيديو:
  - 00:00 Introduction
  - 01:20 Download Anki
  - 02:30 Creating a Deck
  - 03:33 Downloading Flashcards for the Course
  - 05:40 Import Flashcards into Anki
  - 06:02 Increase Daily New Cards & Reviews
  - 06:58 Make Sub-Decks
  - 07:47 Review Cards
  - 11:01 Summary
  - 13:04 Thank you to supporters
- التحليل:
  - هذا ليس درس شبكات، بل تعليم لطريقة استخدام أداة التكرار المتباعد المصاحبة للدورة.
  - في الأكاديمية نعرض وظيفة البطاقات وآلية مراجعتها، لكن لا نجعل إعدادات Anki عبئاً إلزامياً إذا كان المتعلم يستخدم مراجعة مدمجة داخل الأكاديمية.
  - معيار الإتقان: أن يعرف الطالب كيف يراجع بطاقاته دورياً ويعيد البطاقة التي لم يتقنها.

## 10. Mega Lab — Complete Network Configuration
- YouTube: https://www.youtube.com/watch?v=2p7-MluKAgE
- المدة: 159 دقيقة تقريباً (2h 39m).
- الفصول:
  - 00:00 Lab overview and initial device setup
  - 17:54 VLANs, trunks, EtherChannel and VTP
  - 42:35 IP addressing and Layer 3 EtherChannel
  - 57:15 HSRP on the distribution switches
  - 65:52 Rapid PVST+, PortFast and BPDU Guard
  - 74:41 OSPF and static default routes
  - 89:02 DHCP, DNS, NTP, SNMP, Syslog, FTP and SSH
  - 118:51 NAT, PAT failover and LLDP
  - 128:23 Extended ACL, Port Security, DHCP Snooping and DAI
  - 141:51 IPv6 and wireless LAN configuration
- التحليل:
  - ليس هذا فيديو مراجعة نظرياً، بل تكامل لإعداد شبكة مؤسسية مصغرة تشمل عدة تقنيات تم تعلمها على امتداد المنهج.
  - يجب إعداد خريطة اعتماد prerequisites تربط كل مرحلة من Mega Lab بالدروس السابقة، ثم فصل التكوين إلى checkpoints: Layer 2، Layer 3، redundancy، routing، network services، NAT/security، IPv6/wireless.
  - هناك تسعة أنشطة Lab فرعية بحسب فهرس Companion؛ يجب استخراج أسماءها ومواضعها وتوثيقها كبطاقات فرعية منفصلة قبل اعتماد Mega Lab مكتملاً.
  - معيار الإتقان: يستطيع المتعلم إعادة بناء منطق الشبكة وتشخيص الخلل من المخرجات، لا مجرد نسخ الإعدادات.

## 11. تحديث الفجوات

تمت إضافة توثيق لفصول Day 38 DNS Lab وDay 44 Static NAT Lab وDay 53 GRE Lab، كما أضيفت وحدات STP Toolkit وContainers وVRF وREST API Authentication وAnsible/Puppet/Chef وAnki وMega Lab.

ما زال يحتاج إغلاقاً:
- Day 4 Basic Device Security Lab.
- Day 11 Lab 1 — Configuring Static Routes.
- Day 17 VLANs Part 2 Lab.
- Day 24 Floating Static Routes Lab.
- Day 29 Configuring HSRP Lab.
- Day 21 Part 2/Day 59 Part 2/Day 63 Part 2: مراجعة فصول الفيديوهات نفسها (بعضها موثق كموضوع لا كتوقيت).
- Mega Lab: أسماء وتسلسل الأنشطة التسعة الفرعية.
- مراجعة كل فيديو من الـ126 تحليلياً فصلًا بفصل؛ وجود الفصل والتوقيت ليس بديلاً عن تحليل المثال الفعلي.


---

## 12. استكمال فصول المختبرات الناقصة — المطابقة مع فيديوهات Jeremy المنشورة

### Day 4 — Basic Device Security
- **الفيديو الأصلي:** https://www.youtube.com/watch?v=SDocmq1c05s
- **المدة المنشورة:** نحو 10 دقائق.
- **الفصول كما تظهر في وصف فيديو Jeremy:**
  - 00:00 Introduction
  - 00:22 Lab start
  - 01:08 Step 1
  - 03:48 Step 2
  - 04:25 Step 3
  - 05:13 Step 4
  - 06:06 Step 5
  - 06:28 Step 6
  - 07:49 Step 7
  - 08:14 Step 8
  - 08:50 Step 9
  - 09:12 Step 10
- **تحليل المثال:** وصف Jeremy يؤكد أن المختبر يطبق Basic Device Security باستخدام Cisco IOS CLI، مع enable password وenable secret. ينبغي أن يشرح المرجع الفرق بين كلمة مرور privileged EXEC، وأفضلية enable secret، ثم توثيق كل خطوة بحسب مخرجات الفيديو الفعلية.
- **ما يحتاج مطابقة أدق:** أوصاف الخطوات 1–10 لا تذكر عنوان كل خطوة. لا نخترع لها أسماء مثل hostname أو line password دون مراجعة المقطع.

### Day 11 Lab 1 — Configuring Static Routes
- **الفيديو الأصلي:** https://www.youtube.com/watch?v=XHxOtIav2k8
- **الفصول كما تظهر في وصف فيديو Jeremy:**
  - 00:00 Introduction
  - 01:05 Step 1
  - 06:40 Step 2
- **تحليل المثال:** يذكر Jeremy صراحة أن المختبر يهيئ Static Routing على Cisco Routers. هذا مختبر تنفيذ بعد محاضرة Day 11 Part 2؛ ويجب تحليل جدول التوجيه الأولي، وتحديد next hop أو exit interface، ثم فحص الاتصال بين الشبكات.
- **ما يحتاج مطابقة أدق:** وصف YouTube لا يسمي تفاصيل Step 1 وStep 2؛ لذلك تبقى هذه الفصول بعناوينها العامة إلى أن تُراجع شاشة CLI والطوبولوجيا.

### Day 17 Lab — VLANs (Part 2)
- **الفيديو الأصلي:** https://www.youtube.com/watch?v=iRkFE_lpYgc
- **المدة:** 23:23 بحسب فهرس TeraCourses.
- **الفصول كما تظهر في وصف فيديو Jeremy:**
  - 00:00 Introduction
  - 01:56 Step 1
  - 03:29 Step 2
  - 07:31 Step 3
  - 10:28 Step 4
  - 12:48 Boson NetSim
- **المحتوى المؤكد من وصف Jeremy:** تكوين Access Ports وTrunk Ports على Cisco Switch، ثم تكوين Inter-VLAN Routing باستخدام Router-on-a-Stick (ROAS).
- **تحليل المثال:** هذا هو المختبر الذي يحول محاضرة Day17 إلى تصميم عملي متعدد المبدلات/الشبكات. يجب أن يبين المرجع إعداد منافذ Access، وإعداد trunk، والسماح بمرور VLANs، ثم subinterfaces على Router مع 802.1Q tagging وعناوين بوابات الشبكات.
- **أخطاء يجب فحصها داخل الفيديو:** عدم تطابق Native VLAN، عدم السماح بـ VLAN على trunk، عدم وجود VLAN على Switch، أو خطأ في encapsulation dot1Q أو عنوان Subinterface.
- **التحقق:** show vlan brief، show interfaces trunk، show interfaces switchport، show ip interface brief، ثم اختبار الاتصال بين VLANs. لا نفترض أن جميع هذه الأوامر تظهر حرفياً في الفيديو؛ هي قائمة تحقق تعليمية للأكاديمية.

### Day 24 Lab — Floating Static Routes
- **الفيديو الأصلي:** https://www.youtube.com/watch?v=KuKC0G3LZc8
- **المدة:** 23:20–23:23 في فهارس خارجية؛ يجب مطابقة مدة YouTube عند إدخاله في منصة الأكاديمية.
- **الفصول كما تظهر في وصف/فهرس الفيديو الثانوي:**
  - 00:00 Introduction
  - 02:21 Step 1
  - 07:03 Step 2
  - 09:33 Step 3
  - 12:45 Boson NetSim
- **تحليل المثال:** لدى Enterprise A شبكتان LAN؛ R1 وR2 متصلان مباشرة عبر Fiber، ولكل منهما اتصالان إلى مزودي خدمة. الهدف جعل Floating Static Routes مسارات احتياطية تسمح بالوصول من R1 إلى R2 عبر ISP A إذا فشل المسار المباشر.
- **المفاهيم التي يثبتها المثال:** فحص RIB أولاً، تحديد المسار الأساسي، اختيار Administrative Distance أعلى للمسار الاحتياطي، ثم اختبار فشل الرابط وملاحظة انتقال المسار إلى البديل.
- **تنبيه مهم:** وصف المختبر يتحدث عن static routes احتياطية لمسارات تعلمتها بروتوكولات ديناميكية، ويحتوي السيناريو أيضاً على default route. ينبغي عدم اختزال المثال إلى “اكتب AD أعلى” فقط؛ المطلوب تفسير أي route يتنافس مع أي route وكيف يتغير RIB عند الفشل.
- **مصدر التوقيت:** فهرس it-sharks/TeraCourses (ثانوي)، وليس وصف YouTube الأصلي المعروض هنا. يبقى مستوى الثقة أقل من الفصول المستخرجة مباشرة من وصف YouTube. تم التحقق من رابط الفيديو ووصف سيناريو المختبر عبر نسخة Filmot المتزامنة؛ وعند إتاحة الوصف الأصلي تُستبدل هذه العلامات بالفصول الأصلية.

### Day 29 Lab — Configuring HSRP
- **الفيديو الأصلي:** https://www.youtube.com/watch?v=uho5Z2nFhb8
- **المدة:** 22:01–22:05 بحسب فهرس TeraCourses.
- **الفصول كما تظهر في وصف فيديو Jeremy:**
  - 00:00 Introduction
  - 01:05 Step 1
  - 02:47 Step 2
  - 06:06 Step 3
  - 07:41 Step 4
  - 08:56 Step 5
  - 10:01 Boson NetSim
- **تحليل المثال:** يبدأ بمضيفين يتحققان من الوصول إلى خادم خارجي 8.8.8.8 ويقرآن Default Gateway عبر ipconfig، ثم يفحص traceroute المسار الأول. بعد ذلك يطبق المختبر HSRP ويختبر سلوك Active/Standby والبوابة الافتراضية الافتراضية المشتركة.
- **الهدف التعليمي:** إثبات أن المضيف يعتمد على Virtual IP كـ Default Gateway، ثم إظهار أن الراوتر الاحتياطي يمكنه تولي الخدمة عند تعطل الراوتر النشط.
- **ملاحظة CCNA:** محاضرة جيريمي تذكر أن هدف الامتحان يطلب وصف الغرض من FHRP، وليس بالضرورة حفظ إعدادات HSRP؛ لذلك يظل المختبر تدريب فهم وتطبيق، مع عدم تحويل تفاصيل أوامره إلى قائمة حفظ غير لازمة.

## 13. تحديث حالة الفجوات

أغلقت فصول/روابط المختبرات التالية:
- Day 4 Basic Device Security — فصول موثقة من وصف YouTube.
- Day 11 Lab 1 Configuring Static Routes — فصول موثقة من وصف YouTube.
- Day 17 VLANs Part 2 — فصول موثقة من وصف YouTube.
- Day 24 Floating Static Routes — توقيت من مصدر ثانوي، يحتاج مطابقة YouTube النهائية.
- Day 29 Configuring HSRP — فصول موثقة من وصف YouTube.

المتبقي الأساسي من قائمة المختبرات السابقة: تفصيل Mega Lab إلى الأنشطة التسعة المضمنة، والتأكد من أن جميع المختبرات الإضافية والأجزاء المتعددة ضمن Playlist لها سجل مستقل لا يختفي ضمن يوم واحد.
