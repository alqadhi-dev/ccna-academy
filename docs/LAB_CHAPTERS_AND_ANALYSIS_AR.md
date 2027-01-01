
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
- 00:00 تفعيل OSPF مباشرة على الواجهات
- 06:24 Reference Bandwidth وDefault Route
- 12:09 فحص رسالة OSPF Hello
- 14:31 معاينة OSPF troubleshooting في NetSim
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
الفيديو: https://www.youtube.com/watch?v=YMOM_e545H4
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
- Day 50 Lab: https://www.youtube.com/watch?v=YMOM_e545H4
- Day 51 Lab: https://www.youtube.com/watch?v=oLF2mbmYMAk
- Day 52 Lab: https://www.youtube.com/watch?v=BgIEhyoETgU
- Day 54 Lab: https://www.youtube.com/watch?v=swqADfQk2jM
- Day 58 Lab: https://www.youtube.com/watch?v=Il8ev78fcqw
