# سجل تدقيق فيديوهات Jeremy's IT Lab — الفصول الزمنية وحالة التحقق

**المشروع:** CCNA Academy  
**المنهج:** CCNA 200-301 v1.1  
**تاريخ الرصد:** 1 يناير 2027  
**المصدر المرجعي للترتيب:** صفحة جيريمي الرسمية + قائمة YouTube المرتبطة منها.

## تنبيه منهجي مهم

هذا السجل يفصل بين ثلاث طبقات من الإثبات:
1. **ترتيب المسار:** مثبت من صفحة الدورة الرسمية وقائمة YouTube المرتبطة بها.
2. **بيانات الفيديو:** عنوان/معرّف/مدة الفيديو المنشور.
3. **الفصول الزمنية (Chapters):** تؤخذ من وصف الفيديو نفسه أو سجل فهرسة يعرضها. لا نضع توقيتاً تخمينياً.

الـ63 يوماً ليست 63 فيديو فقط. صفحة قائمة YouTube المرتبطة تعرض 126 مقطعاً؛ تشمل محاضرات ومختبرات ووحدات إضافية ومواد v1.1. كما أن بعض مدد الفيديوهات العامة تختلف عن المدد التي تظهر في صفحة الدورة الرسمية. لذلك يجب حفظ **مدة فيديو YouTube** و**مدة مادة الدورة الرسمية** كحقلين منفصلين عند بناء قاعدة بيانات المحتوى.

## A. الفيديوهات التي ثُبتت لها فصول زمنية

### Day 1 — Network Devices
الفيديو: [H8W9oMNSuwo](https://www.youtube.com/watch?v=H8W9oMNSuwo)
- 00:00 مقدمة الدورة
- 02:13 معنى الشبكة وأنواع العقد
- 05:15 Client وServer
- 10:55 Switches وLANs
- 14:04 Routers
- 16:14 Firewalls
- 20:10 مراجعة واختبار

Day 1 Lab — Packet Tracer Introduction: [a1Im6GYaSno](https://www.youtube.com/watch?v=a1Im6GYaSno)
- 00:00 مفهوم lab والحصول على Packet Tracer
- 04:43 ملفات المختبر وإعدادات البرنامج
- 07:47 بناء شبكة Day 1

Day 1 Extra — Anki Flashcards: موجود في قائمة المسار؛ يلزم تسجيله كعنصر Extra وليس محاضرة أساسية.

### Day 2 — Interfaces and Cables
الفيديو: [ieTH5lVhNaY](https://www.youtube.com/watch?v=ieTH5lVhNaY)
- 00:00 منافذ RJ-45 وEthernet
- 03:07 Standards وbits/bytes
- 06:47 معايير Copper IEEE 802.3
- 09:11 UTP pinouts: straight-through وcrossover
- 18:08 Auto MDI-X وGigabit pinouts
- 20:24 Fiber ومعاييره
- 26:28 مقارنة UTP وFiber
- 28:02 مراجعة واختبار

Day 2 Lab — Connecting Devices: [K6Qt23sY68Y](https://www.youtube.com/watch?v=K6Qt23sY68Y)
- 00:00 إعداد المختبر والافتراضات
- 00:50 توصيل Hosts وSwitches
- 02:51 توصيل Routers باستخدام copper/fiber

### Day 3 — TCP/IP Model and OSI
الفيديو: [yM-XNq9ADlI](https://www.youtube.com/watch?v=yM-XNq9ADlI)
- 00:00 تاريخ TCP/IP والبروتوكولات والمعايير
- 05:02 IEEE وIETF
- 07:02 النماذج الطبقية وتشبيه البريد
- 15:36 الطبقات الخمس في اتصال Client/Server
- 19:57 أدوار الطبقات من الأسفل إلى الأعلى
- 27:34 Encapsulation وDecapsulation وPDUs
- 33:13 التفاعل بين الطبقات المتجاورة والمتناظرة
- 36:00 OSI والمراجعة

Day 3 Lab — OSI Model: مرئي في قائمة المسار؛ لم يثبت بعد توقيته التفصيلي في هذا السجل.

### Day 4 — Intro to the CLI
الفيديو: [IYbtai7Nu2g](https://www.youtube.com/watch?v=IYbtai7Nu2g)
- 00:00 Cisco IOS وCLI
- 01:42 Console
- 05:21 EXEC modes والاختصارات
- 09:35 Global Configuration وenable password
- 14:33 running-config مقابل startup-config
- 17:14 تشفير كلمات المرور وenable secret وأمر no
- 22:06 مراجعة الأوامر
- 24:13 اختبار

Day 4 Lab — Basic Device Security: موجود في قائمة المسار؛ الفصل الزمني لم يثبت بعد.

### Day 5 — Ethernet LAN Switching (Part 1)
الفيديو: [u2n762WG0Vo](https://www.youtube.com/watch?v=u2n762WG0Vo)
- 00:00 مراجعة Layer 1/Layer 2 وLAN
- 04:40 حقول Ethernet Frame
- 13:53 MAC Addresses
- 15:19 Hexadecimal
- 19:37 MAC learning/flooding على Switch واحد
- 26:16 تعلم MAC بين Switchين
- 31:31 اختبار

### Day 6 — Ethernet LAN Switching (Part 2)
الفيديو: [5q1pqdmdPjo](https://www.youtube.com/watch?v=5q1pqdmdPjo)
- 00:00 حجم Ethernet header والحد الأدنى للإطار
- 02:35 لماذا نحتاج ARP
- 06:16 ARP request/reply
- 12:01 ARP tables وGNS3
- 15:23 Ping وWireshark
- 20:43 Switch MAC table
- 24:05 Padding وEtherType في Wireshark
- 27:01 اختبار

Day 6 Lab — Analyzing Ethernet Switching: [Ig0dSaOQDI8](https://www.youtube.com/watch?v=Ig0dSaOQDI8)
- يتناول توقع رسائل ping، وSimulation Mode، وفحص MAC tables.

### Day 7 — IPv4 Addressing (Part 1)
الفيديو: [3ROdsfEUuhs](https://www.youtube.com/watch?v=3ROdsfEUuhs)
- 00:00 مقدمة
- 01:02 مراجعة OSI Network Layer
- 02:14 مقدمة Routing
- 06:20 IPv4 Header
- 07:06 IPv4 Addresses
- 08:26 مراجعة Decimal وHexadecimal
- 10:20 Binary system
- 13:06 تحويل Binary إلى Decimal
- 15:16 تحويل Decimal إلى Binary
- 20:05 Network portion وHost portion
- 23:59 IPv4 Address Classes
- 26:00 Loopback Addresses
- 27:10 استكمال Address Classes
- 30:09 Netmasks
- 31:38 Network Address
- 32:44 Broadcast Address
- 33:58 مراجعة، ثم Quiz

### Day 8 — IPv4 Addressing (Part 2)
الفيديو: [FiAatRd84XI](https://www.youtube.com/watch?v=FiAatRd84XI)
- 00:00 مقدمة
- 00:39 موضوعات الدرس
- 01:19 مراجعة IPv4 Address Classes
- 03:03 Maximum hosts per network
- 05:39 First/Last Usable Address
- 09:34 show ip interface brief
- 13:20 IPv4 address configuration
- 20:36 show interfaces
- 22:26 show interfaces description
- 22:54 إعداد interface descriptions
- 23:56 مراجعة، ثم quizzes

Day 8 Lab — Configuring IP Addresses: موجود في المسار الرسمي؛ توقيت فصوله غير مثبت بعد.

### Day 9 — Switch Interfaces
الفيديو: [cCqluocfQe0](https://www.youtube.com/watch?v=cCqluocfQe0)
- 00:00 عتاد Switch
- 03:09 الحالة الافتراضية للواجهات
- 06:24 show interfaces status والسرعة/duplex
- 11:03 interface range وتعطيل المنافذ غير المستخدمة
- 13:19 Half Duplex وHubs وCSMA/CD
- 18:08 Auto-negotiation
- 21:59 Counters وErrors
- 24:44 اختبار

Day 9 Lab — Configuring Switch Interfaces: [rzDb5DoBKRk](https://www.youtube.com/watch?v=rzDb5DoBKRk)
- 00:00 إعداد R1
- 05:34 عناوين PCs
- 06:59 إعداد SW1
- 09:57 إعداد SW2

### Day 10 — The IPv4 Header
الفيديو: [aQB22y4liXA](https://www.youtube.com/watch?v=aQB22y4liXA)
- 00:00 Encapsulation وPDU review
- 03:12 Version وIHL
- 06:40 DSCP/ECN/Total Length
- 10:03 Fragmentation fields
- 12:15 TTL وProtocol وChecksum والعناوين والخيارات
- 17:14 تحليل Wireshark
- 24:48 اختبار

### Day 11 — Routing Fundamentals & Static Routing
Routing Fundamentals: [aHwAm8GYbn8](https://www.youtube.com/watch?v=aHwAm8GYbn8)
- 00:00 Routing
- 03:47 مثال شبكة وعناوين R1
- 07:54 Connected وLocal Routes
- 14:49 Most Specific Route
- 18:19 تدريبات اختيار المسار
- 20:53 ملخص
- 25:42 اختبار

Static Routing: موضح كدرس مستقل في نفس اليوم على صفحة الدورة الرسمية وقائمة الفيديو؛ تفاصيل فصوله لم تسجل بعد.

Labs: Configuring Static Routes وTroubleshooting Static Routes — مقطعان منفصلان؛ يجب عدم دمجهما.

### Day 12 — Life of a Packet
المحاضرة: [4YrYV2io3as](https://www.youtube.com/watch?v=4YrYV2io3as)
- 00:00 Topology وMAC Addresses
- 03:54 PC1 يستخدم ARP للعثور على Default Gateway
- 07:50 Router-to-Router forwarding
- 11:48 التسليم النهائي والعودة
- 15:07 اختبار

Lab: [bfsEqDeHbpI](https://www.youtube.com/watch?v=bfsEqDeHbpI)
- 00:00 المقاطع الأولى وفحص MAC
- 06:22 Simulation عبر R1/R2/R3
- 10:27 آخر قفزة إلى PC4
- 12:26 ping ضمن الشبكة نفسها وواجب

### Day 13 — Subnetting (Part 1)
الفيديو: [bQ8sdpGQu8c](https://www.youtube.com/watch?v=bQ8sdpGQu8c)
- 00:00 مقدمة
- 01:19 خطة الموضوعات
- 01:53 IPv4 Address Classes
- 06:12 IPv4 Address Assignment
- 09:19 CIDR
- 12:01 عدد العناوين القابلة للاستخدام في كل subnet
- 17:46 CIDR /31
- 20:12 CIDR /32
- 21:10 CIDR Notation
- 22:27 Subnetting Scenario
- 26:19 Quiz

### Day 14 — Subnetting (Part 2)
الفيديو: [IGhd-0di0Qo](https://www.youtube.com/watch?v=IGhd-0di0Qo)
- 00:00 مقدمة
- 00:42 خطة الموضوعات
- 01:14 إجابة اختبار Day 13
- 05:20 Subnetting Trick
- 06:47 Subnetting Practice / Borrowing Bits
- 10:48 Identify the subnet (Network Address)
- 12:49 عدد hosts لكل subnet (Class C)
- 14:17 Subnetting Class B
- 18:09 اختيار Prefix Length
- 19:48 Identify the subnet
- 20:59 عدد hosts لكل subnet (Class B)
- 22:00 Quiz

### Day 15 — Subnetting (Part 3 - VLSM)
المحاضرة: [z-JqCedc9EI](https://www.youtube.com/watch?v=z-JqCedc9EI)
- 00:00 مقدمة
- 00:33 خطة الموضوعات
- 01:03 إجابات اختبار Day 14
- 05:48 Subnetting Class A
- 06:18 Practice Question 1
- 08:20 Practice Question 2
- 10:21 FLSM vs VLSM
- 12:17 VLSM Steps
- 12:56 Tokyo LAN A
- 15:18 Toronto LAN B
- 16:59 Toronto LAN A
- 18:20 Tokyo LAN B
- 19:59 Point-to-Point Connection
- 21:41 Additional Practice

Day 15 Lab — VLSM: [Rn_E1Qv8--I](https://www.youtube.com/watch?v=Rn_E1Qv8--I)
- 00:00 مقدمة
- 01:35 LAN2
- 05:11 LAN1
- 06:57 LAN3
- 08:38 LAN4
- 10:02 Point-to-Point connection
- 11:33 Static Routes

### Day 16 — VLANs (Part 1)
المحاضرة: [cjFzOnm6u1g](https://www.youtube.com/watch?v=cjFzOnm6u1g)
- 00:41 بداية Part 1
- 01:27 معنى LAN
- 02:02 LANs وBroadcast Domains
- 04:38 معنى VLAN
- 06:22 Segmentation at Layer 3 / Subnets
- 10:07 Segmentation at Layer 2 / VLANs
- 13:05 VLAN configuration
- 19:17 Quiz

Lab: [-tq7f3xtyLQ](https://www.youtube.com/watch?v=-tq7f3xtyLQ)
- 01:04، 04:07، 06:31، 08:43: إعداد منافذ access وتعيين VLANs.

### Day 17 — VLANs (Part 2)
الفصول التي تم التحقق منها:
- 01:55 مراجعة topology
- 04:26 Trunk ports
- 06:34 VLAN tagging: ISL و802.1Q
- 08:15 802.1Q tag
- 09:12 TPID
- 10:14 PCP
- 10:38 DEI
- 11:02 VID
- 12:22 VLAN ranges
- 13:08 مرور traffic عبر trunk
- 13:44 Native VLAN
- 16:53 trunk configuration
- 20:46 Allowed VLANs
- 24:45 إعداد Native VLAN
- 27:00 Router-on-a-Stick
- 28:30 ROAS configuration
- 32:46 مراجعة

### Day 18 — VLANs (Part 3)
المحاضرة: [OkPB028l2eE](https://www.youtube.com/watch?v=OkPB028l2eE)
- 02:35 Native VLAN على Router
- 04:35 Wireshark physical interface
- 09:44 Layer 3 / Multilayer Switches
- 13:05 Inter-VLAN routing عبر SVI
- 16:23 Routed Port وDefault Route
- 19:43 SVI configuration وشروط up/up
- 25:12 Quiz

Lab: [MQcCr3QW1vE](https://www.youtube.com/watch?v=MQcCr3QW1vE)

### Day 19 — DTP & VTP
المحاضرة: [JtQV_0Sjszg](https://www.youtube.com/watch?v=JtQV_0Sjszg)
- 02:06 DTP modes: dynamic desirable/auto
- 10:10 DTP defaults وتعطيل DTP وencapsulation
- 13:52 VTP server/client
- 17:52 synchronization وخطر revision number
- 21:59 Transparent mode/version
- 27:37 Quiz

Lab: [ngTns2vF_44](https://www.youtube.com/watch?v=ngTns2vF_44): static trunks، DTP disabled، VTP modes، access ports، VTP password.

### Day 20 — STP (Part 1)
المحاضرة: [j-bK-EFt9cY](https://www.youtube.com/watch?v=j-bK-EFt9cY)
- 01:53 Network Redundancy
- 04:48 Broadcast Storms وMAC Flapping
- 08:05 STP blocking/forwarding وBPDUs
- 11:55 Root Bridge Election وBridge ID
- 21:00 Root Port Selection
- 29:05 Designated/Non-designated Ports
- 32:19 Quiz

### Day 21 — STP (Part 2) + STP Toolkit
المحاضرة: [nWpldCc8msY](https://www.youtube.com/watch?v=nWpldCc8msY)
- 02:04 STP Port States
- 03:25 Blocking
- 04:24 Listening
- 05:56 Learning
- 06:49 Forwarding
- 07:45 Timers
- 08:25 Hello
- 09:17 Forward Delay
- 09:43 Max Age
- 13:02 BPDU Wireshark
- 17:18 PortFast
- 21:46 BPDU Guard
- 23:59 Root Guard / Loop Guard
- 25:31 STP mode configuration
- 26:22 Root Bridge configuration
- 28:26 Load Balancing

وحدات STP Toolkit المنفصلة ضمن Playlist:
- PortFast: [zqzppl4LOwk](https://www.youtube.com/watch?v=zqzppl4LOwk)
- BPDU Guard & BPDU Filter: مقطع مستقل
- Root Guard: مقطع مستقل
- Loop Guard: مقطع مستقل

Lab: Configuring STP (PVST+)، عنصر مستقل بعد هذه المواد.

### Day 22 — Rapid STP
المحاضرة: [EpazNsLlPps](https://www.youtube.com/watch?v=EpazNsLlPps)
- 02:18 STP Versions
- 07:19 RSTP مقابل STP: similarities/cost/port states
- 12:02 RSTP roles وUplinkFast/BackboneFast
- 21:01 Rapid PVST+ CLI
- 23:26 RSTP BPDUs وTopology Changes
- 26:50 Link Types
- 34:13 Quiz

### Day 23 — EtherChannel
المحاضرة: [xuo69Joy_Nc](https://www.youtube.com/watch?v=xuo69Joy_Nc)
- 01:45 STP وحجب الوصلات المتوازية
- 05:25 EtherChannel operation
- 09:00 Load Balancing
- 15:30 PAgP/LACP/Static
- 23:10 Port-channel config ومتطلبات الأعضاء والتحقق
- 27:35 Layer 3 EtherChannel
- 32:01 Quiz

### Day 24 — Dynamic Routing
المحاضرة: [xSTgb8JLkvs](https://www.youtube.com/watch?v=xSTgb8JLkvs)
- 03:12 Network Topology
- 03:43 Network Route/Host Route
- 05:05 Dynamic Routing
- 06:32 Dynamic vs Static
- 09:39 Dynamic Routing Protocol Types
- 10:57 IGP/EGP وAlgorithm Types
- 13:53 Distance Vector
- 16:30 Link State
- 17:42 Metric
- 20:53 ECMP with Static Routes
- 21:41 IGP Metric Chart
- 25:57 Administrative Distance
- 31:08 Configure AD of a Static Route
- 32:09 Floating Static Routes
- 35:17+ Quiz

### Day 25 — RIP & EIGRP
المحاضرة: [N8PiZDld6Zc](https://www.youtube.com/watch?v=N8PiZDld6Zc)
- 02:23 RIP basics وRIPv1/RIPv2
- 07:17 RIP configuration
- 15:43 show ip protocols
- 18:06 EIGRP overview
- 20:13 EIGRP وWildcard
- 30:01 Verification وRouter ID وRoutes
- 34:47 Quiz

### Day 26 — OSPF Part 1
المحاضرة: [pvuaoJ9YzoI](https://www.youtube.com/watch?v=pvuaoJ9YzoI)
- 02:01 Link State / LSAs / LSDB
- 09:13 OSPF Areas وRouter Roles
- 15:47 Area Rules
- 18:37 Configuration
- 24:15 Verify / Router ID / ASBR
- 29:02 Quiz

### Day 27 — OSPF Part 2
المحاضرة: [VtzfTA21ht0](https://www.youtube.com/watch?v=VtzfTA21ht0)
- 01:39 OSPF Cost / Reference Bandwidth
- 07:38 Manual Cost / Interface Bandwidth
- 11:07 Hello Messages / Neighbor States
- 15:42 Exstart to Full / Message Types
- 22:34 Neighbor verification/config
- 26:25 Quiz

### Day 28 — OSPF Part 3
المحاضرة: [3ew26ujkiDI](https://www.youtube.com/watch?v=3ew26ujkiDI)
- 00:00 Introduction / Loopbacks
- 03:33 Network Types / DR-BDR Election
- 09:13 DR/BDR behavior / DROthers
- 15:13 Point-to-Point / Serial
- 23:12 Neighbor Requirements
- 32:58 LSA Types
- 36:17 Quiz

### Day 29 — First Hop Redundancy Protocols
المحاضرة: [43WnpwQMolo](https://www.youtube.com/watch?v=43WnpwQMolo)
- 00:00 مشكلة Default Gateway
- 04:20 FHRP Operation
- 13:58 HSRP
- 18:52 VRRP
- 21:51 GLBP/Comparison
- 24:14 HSRP Configuration
- 30:12 Quiz

### Day 30 — TCP & UDP
المحاضرة: [LIEACBqlntY](https://www.youtube.com/watch?v=LIEACBqlntY)
- 00:00 Layer 4
- 04:16 Ports / Multiplexing
- 08:55 TCP characteristics/header
- 11:56 TCP handshake/termination
- 14:20 Sequencing/retransmission/flow
- 18:35 UDP
- 22:02 Ports
- 25:27 Quiz

### Day 31 — IPv6 Part 1
المحاضرة: [ZNuXyOXae5U](https://www.youtube.com/watch?v=ZNuXyOXae5U)
- 00:00 مقدمة
- 01:37 موضوعات الدرس
- 02:28 IPv5
- 03:17 Hexadecimal review
- 06:39 Binary-to-Hex practice
- 09:20 Hex-to-Binary practice
- 11:20 Why IPv6?
- 14:27 IPv6 introduction
- 17:23 IPv6 Address Abbreviation
- 20:15 Expanding IPv6 Addresses
- 21:44 Identifying IPv6 Prefix
- 27:41 Configuring IPv6 Addresses
- 31:15 Review
- 32:28+ Quiz

Day 31 Lab — Configuring IPv6 Part 1: [من صفحة الفهرسة](https://it-sharks.com/en/lesson/cisco-ccna-course12-lesson64)
- 00:00 مقدمة
- 01:43 Step 2
- 03:08 Step 3
- 03:30 Step 4
- 04:52 Step 5
- 06:17 Step 1

### Day 32 — IPv6 Part 2
المحاضرة: [BrTMMOXFhDU](https://www.youtube.com/watch?v=BrTMMOXFhDU)
- 00:00 Modified EUI-64
- 09:03 Global Unicast
- 11:24 Unique Local
- 13:42 Link Local
- 17:29 Multicast
- 24:17 Anycast/Unspecified/Loopback
- 27:40 Quiz

### Day 33 — IPv6 Part 3
المحاضرة: [rwkHfsWQwy8](https://www.youtube.com/watch?v=rwkHfsWQwy8)
- 00:00 RFC5952 representation
- 05:38 IPv6 Header
- 09:25 Solicited-node Multicast / NDP
- 17:18 Router Discovery / SLAAC / DAD
- 22:32 Routing Table
- 25:43 Static Route Types
- 30:07 Network/Host/Default/Floating Static Routes
- 33:23 Quiz

### Day 34 — Standard ACLs
المحاضرة: [z023_eRUtSo](https://www.youtube.com/watch?v=z023_eRUtSo)
- 00:00 ACL purpose
- 03:34 ACL building/interface/direction
- 12:06 Top-down processing وImplicit Deny
- 16:18 ACL types
- 17:42 Numbered ACL syntax/verification
- 26:01 Example/placement
- 30:56 Named ACLs
- 37:38 Quiz

### Day 35 — Extended ACLs
المحاضرة: [dUttKY_CNXE](https://www.youtube.com/watch?v=dUttKY_CNXE)
- 00:00 Numbered ACL in named ACL mode
- 03:39 Editing/deleting/inserting/resequencing
- 09:30 Extended ACL numbers/protocol matching
- 17:36 TCP/UDP ports
- 23:27 Example/placement/verification
- 29:37 Quiz

### Day 36 — CDP & LLDP
المحاضرة: [_hnMZBzXRRk](https://www.youtube.com/watch?v=_hnMZBzXRRk)
- 00:00 Layer 2 Discovery Protocols
- 03:49 CDP Operation/Timers
- 06:37 Show Commands/Neighbors
- 14:38 CDP Configuration
- 16:02 LLDP Operation/Configuration
- 20:16 LLDP show
- 26:42 Wireshark
- 29:07 Quiz

### Day 37 — NTP
المحاضرة: متاح في قائمة المسار الرسمي؛ معرّف الفيديو والفصول الزمنية بحاجة إلى تثبيت مباشر من نسخة القائمة الحالية.
الفصول التي سجلتها قاعدة فهرسة ثانوية:
- 00:00 مقدمة
- 00:59 خطة الدرس
- 01:44 أهمية الوقت
- 03:35 show logging
- 05:29 Manual Time Configuration
- 06:53 Hardware Clock
- 08:41 Time Zone
- 10:23 Daylight Saving Time
- 13:03 NTP introduction
- 16:13 Reference Clocks
- 16:57 NTP Hierarchy
- 18:53 NTP Configuration
- 28:18 NTP Server Mode
- 30:42 Symmetric Active Mode
- 31:34 NTP Authentication
- 33:56 Command Review
- 34:59+ Quizzes

### Day 38 — DNS
العنوان والموقع ضمن قائمة الـ Playlist الرسمية. **لم يتم تثبيت فصول الفيديو الزمنية بعد**؛ لا يُنشأ توقيت بديل بالتخمين.

### Day 39 — DHCP
المحاضرة:
- 00:00 مقدمة
- 01:13 خطة الدرس
- 01:56 هدف DHCP
- 03:49 الوظائف الأساسية
- 07:26 ipconfig /release
- 09:50 ipconfig /renew
- 10:15 DHCP Discover
- 12:45 DHCP Offer
- 14:57 DHCP Request
- 16:38 DHCP ACK
- 17:58 DORA
- 18:37 DHCP Relay
- 21:35 DHCP Server Configuration
- 25:45 DHCP Relay Configuration
- 26:56 DHCP Client Configuration
- 27:54 Command Summary
- 29:18+ Quizzes

### Day 40 — SNMP
المحاضرة:
- 00:00 مقدمة
- 00:46 خطة الدرس
- 01:36 SNMP Introduction
- 04:07 SNMP Operations
- 06:26 Components
- 09:05 OIDs
- 09:58 Versions
- 11:29 Messages
- 12:07 Read
- 13:15 Write
- 14:12 Notification
- 16:06 Response
- 16:50 SNMPv2c Configuration
- 19:15 Wireshark Trap Capture
- 20:21 Summary
- 21:59+ Quizzes

### Day 41 — Syslog
المحاضرة: [RaQPSKQ4J5A](https://www.youtube.com/watch?v=RaQPSKQ4J5A)
- 00:00 مقدمة
- 01:07 خطة الدرس
- 02:05 Syslog Intro
- 03:20 Message Format
- 05:14 Severity Levels
- 07:55 Message Examples
- 10:19 Logging Locations
- 12:30 Configuration
- 15:07 terminal monitor
- 15:57 logging synchronous
- 17:12 timestamps / sequence-numbers
- 18:13 Command Summary
- 18:29 Syslog vs SNMP
- 19:50 مراجعة
- 20:42+ Quizzes

### Day 42 — SSH
المحاضرة: [AvgYqI2qSD4](https://www.youtube.com/watch?v=AvgYqI2qSD4)
- 00:00 Overview / Console Port Security
- 05:17 Layer 2 Switch Management IP
- 07:19 Telnet
- 13:06 SSH Fundamentals / RSA Keys
- 17:33 SSH Configuration Steps
- 21:49 Quiz

### Day 43 — FTP & TFTP
المحاضرة: [50hcfsoBf4Q](https://www.youtube.com/watch?v=50hcfsoBf4Q)
- 00:00 مقدمة
- 00:49 خطة الدرس
- 01:32 FTP/TFTP Introduction
- 03:29 TFTP
- 05:15 TFTP Reliability
- 07:05 TFTP Connections
- 08:07 TFTP TID
- 09:44 FTP
- 11:28 FTP Control Connections
- 12:38 FTP Data Connections: Active
- 13:20 FTP Data Connections: Passive
- 14:27 FTP vs TFTP
- 15:35 IOS File Systems
- 17:33 Upgrading Cisco IOS
- 19:05 Copying Files with TFTP
- 21:41 Copying Files with FTP
- 22:44 Command Review
- 24:26+ Quizzes

Day 43 Lab: [W9PLvA2wZ28](https://www.youtube.com/watch?v=W9PLvA2wZ28)

### Day 44 — NAT (Part 1)
المحاضرة: [2TZCfTgopeg](https://www.youtube.com/watch?v=2TZCfTgopeg)
- 00:00 مقدمة
- 00:46 خطة الدرس
- 01:34 Private IPv4 Addresses
- 07:41 NAT Introduction
- 10:30 Static NAT
- 15:03 Static NAT Configuration
- 18:08 Cisco NAT Terminology
- 20:18 clear ip nat translation*
- 21:10 show ip nat statistics
- 21:44 Command Review
- 23:27+ Quizzes

### Day 45 — NAT (Part 2)
المحاضرة: فصول موثقة في فهرس الفيديو:
- 00:00 مقدمة
- 00:42 خطة الدرس
- 01:24 مراجعة Static NAT
- 03:22 Dynamic NAT
- 07:19 NAT Pool Exhaustion
- 08:52 Dynamic NAT Configuration
- 12:34 PAT (NAT Overload)
- 15:30 PAT Configuration (Pool)
- 18:00 PAT Configuration (Interface)
- 20:23 Command Review
- 21:35+ Quizzes

Day 45 Lab — Dynamic NAT: [vNs1xxiwGJs](https://www.youtube.com/watch?v=vNs1xxiwGJs)
- 00:00 Dynamic NAT on R1
- 02:25 اختبار ونفاد NAT Pool
- 04:24 التحول إلى PAT على عنوان الواجهة
- 06:55 مختبر إضافي وختام

### Day 46 — QoS (Part 1)
المحاضرة: [H6FKJMiiL6E](https://www.youtube.com/watch?v=H6FKJMiiL6E)
- 00:00 مقدمة QoS وPoE وVoice VLANs
- 02:10 IP Phones وVoice VLANs
- 07:58 Power over Ethernet
- 14:26 لماذا QoS: Delay وJitter وLoss
- 19:27 Queuing وTail Drop وTCP Global Synchronization وRED/WRED
- 23:57 مراجعة

### Day 47 — QoS (Part 2)
المحاضرة: [4vurfhVjcMM](https://www.youtube.com/watch?v=4vurfhVjcMM)
- 00:00 Classification وPCP/CoS
- 07:58 ToS Byte وIP Precedence/DSCP
- 13:22 DF وEF وAssured Forwarding
- 20:26 Class Selector وRFC 4594 وTrust Boundaries
- 25:28 Multiple Queues وCBWFQ/LLQ
- 31:01 Shaping وPolicing
- 33:35 مراجعة

Day 47 Lab — QoS: [63tD4t8189k](https://www.youtube.com/watch?v=63tD4t8189k)
- 00:00 Scenario وPer-hop Behavior وDefault Markings
- 05:22 Class Maps
- 07:40 Policy Maps وService Policy
- 11:06 التحقق من markings

### Day 48 — Security Fundamentals
المحاضرة: [VvFuieyTTSw](https://www.youtube.com/watch?v=VvFuieyTTSw)
- 00:00 مقدمة
- 01:06 خطة الدرس
- 01:43 CIA Triad
- 03:26 Security Concepts
- 05:39 Common Attacks
- 06:06 Denial-of-Service
- 08:56 Spoofing
- 11:08 Reflection/Amplification
- 12:45 Man-in-the-Middle
- 15:03 Reconnaissance
- 15:58 Malware
- 17:39 Social Engineering
- 21:12 Password Attacks
- 23:25 Multi-factor Authentication
- 24:34 Digital Certificates
- 25:30 AAA
- 27:19 Security Program Elements
- 31:12+ Quizzes

### Days 49–63
تم تثبيت وجود هذه العناصر في ترتيب المسار الرسمي، كما جُمعت فصول زمنية للفيديوهات التالية من الوصف/الفهارس:
- Day 49 Port Security: 00:00 التعريف، 07:52 التفعيل واستعادة err-disabled، 15:11 Violation Modes، 19:30 MAC Aging/Show، 22:35 Sticky MAC.
- Day 50 DHCP Snooping: 00:00 Trusted/Untrusted، 04:25 Starvation/Poisoning، 09:15 DHCP Messages/Filtering، 12:41 Configuration/Binding Table، 14:54 Rate Limiting، 17:22 Option 82، 20:27 Quiz.
- Day 51 Dynamic ARP Inspection: 00:00 ARP review/Gratuitous ARP، 05:35 trust states/ARP poisoning، 09:02 Validation، 11:34 Configuration/Rate Limiting، 19:04 ARP ACL/show.
- Day 52 LAN Architectures: 00:00 Network Design/Topology Terms، 04:33 Two-tier Campus، 10:26 Three-tier/Core، 14:16 Spine-leaf، 18:33 SOHO.
- Day 53 WAN Architectures: 00:00 Introduction، 07:16 Leased Lines، 08:51 MPLS VPN، 14:44 Internet Connectivity/Redundancy، 18:32 Site-to-site IPsec/GRE over IPsec/DMVPN، 25:05 Remote Access VPN.
- Day 54 Virtualization & Cloud: 00:00 Servers/VM/Hypervisor، 06:06 Virtualization/Virtual Switches، 09:42 On-prem/Colocation/Cloud Definition، 12:59 Cloud Characteristics، 18:00 SaaS/PaaS/IaaS، 23:01 Deployment Models، 27:18 Benefits/Connectivity.
- Day 55 Wireless Fundamentals: 00:00 WLANs/IEEE 802.11، 03:16 CSMA/CA/Regulation/Signal، 09:59 RF/Wi-Fi Bands، 13:53 Channels، 16:55 Standards، 18:44 Service Sets، 24:42 Distribution System/AP Modes.
- Day 56 Wireless Architectures: 00:00 802.11 Frame، 05:36 Association، 09:06 Autonomous AP، 13:27 Lightweight AP/Split-MAC/CAPWAP، 20:50 AP Modes، 24:52 Cloud AP، 27:22 WLC Deployment Models.
- Day 57 Wireless Security: 00:00 Authentication/Encryption/Integrity، 07:11 Open Auth/WEP، 10:53 802.1X/EAP، 13:48 EAP Methods، 18:01 TKIP/CCMP/GCMP، 22:33 WPA/WPA2/WPA3.
- Day 58 Wireless Configuration: 00:00 Topology/Traffic، 07:32 Switch Configuration، 10:57 WLC Setup، 16:41 WLC GUI/Ports/Interfaces، 24:14 Dynamic Interfaces/WPA2-PSK WLANs، 33:10 Clients/AP Modes/Management/CPU ACLs.
- Day 59 Intro to Network Automation: 00:00 Automation and CCNA exam، 02:07 Traditional vs Automation، 06:07 Data/Control/Management Planes، 13:08 ASIC/TCAM، 15:23 SDN Controller/SBI/NBI، 21:57 Traditional vs SDN.
- Day 60 JSON, XML & YAML: 00:00 Serialization، 04:10 JSON Primitive Types، 08:01 Objects/Arrays، 15:09 XML/YAML.
- Day 61 REST APIs: 00:00 APIs in SDN، 02:59 CRUD/HTTP Verbs/Requests، 08:19 HTTP Status Codes، 13:00 REST API Characteristics، 17:38 DNA Center/Postman.
- Day 62 Software-Defined Networking: 00:00 SDN Review/Architecture، 04:04 SD-Access، 05:54 Underlay/Overlay/Fabric، 10:31 LISP/TrustSec/VXLAN، 12:36 DNA Center roles/IBN/GUI، 18:59 DNA Center vs Traditional Management.
- Day 63 Ansible, Puppet & Chef: 00:00 Config Drift، 04:13 Provisioning/Templates/Variables، 06:04 Configuration Management، 07:55 Ansible، 10:51 Puppet، 13:02 Chef Comparison، 15:28 Quiz.

**تنبيه:** يجب إضافة فصول المقاطع الإضافية التابعة لهذه الأيام (مختبرات Day49–58، AI & Machine Learning، REST API Authentication، Terraform، وMega Lab) كصفوف مستقلة في قاعدة بيانات الفيديوهات؛ لا تُعتبر فصول المحاضرة الرئيسية بديلاً عنها.

## B. سجل الفجوات قبل إعلان اكتمال التدقيق

1. **Day 38 DNS:** لا توجد فصول زمنية موثقة في هذا الإصدار من السجل.
2. **تفاصيل بعض المختبرات:** وجود المختبرات وعناوينها مثبت، لكن لا توجد بعد فصول زمنية موثقة لكل مختبر.
3. **المواد الإضافية v1.1:** يجب تسجيل معرّف الفيديو والمدة والفصول لكل من PortFast وBPDU Guard/BPDU Filter وRoot Guard وLoop Guard وAI & Machine Learning وREST API Authentication وTerraform.
4. **Mega Lab:** يجب استيراد فصوله الزمنية كمسار عمل مستقل؛ طول الفيديو وحده لا يكفي.
5. **التحقق من الفروقات:** بعض الفصول مأخوذة من وصف YouTube مباشرة، وأخرى من قواعد فهرسة تعليمية ثانوية. يُحتفظ بحقل المصدر ومستوى الثقة لكل سجل.
6. **مراجعة المحتوى:** وجود Chapter title لا يعني أن الشرح العربي أو أهداف التعلم أو الأمثلة قد دُققت بعد. يجب ربط كل فصل بمفاهيمه الفعلية وأمثلة جيريمي قبل كتابة المراجع العربية.

## C. المصدر وترتيب الثقة

1. صفحة الدورة الرسمية: https://courses.jeremysitlab.com/p/ccna
2. قائمة YouTube المرتبطة من الصفحة الرسمية: https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ
3. فهرس قائمة التشغيل (يعرض 126 مقطعاً؛ مصدر مساعد لا يتقدم على الصفحة الرسمية): https://playlist.tools/playlist/PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ
4. مصادر فهرسة الفصول المساندة: ccna-study-guide، it-sharks، teracourses. تستخدم لاستخراج توقيتات الفصول فقط عند غيابها من وصف YouTube، مع وسمها بأنها مصادر ثانوية.

**قاعدة الأكاديمية:** لا يوضع درس في حالة "مراجع بالكامل" لمجرد وجود رابط وعنوان وفصول زمنية. حالة "مراجع بالكامل" تتطلب مراجعة محتوى الفصول، وتوثيق المفاهيم والأمثلة والأوامر والأخطاء الشائعة، وربطها بمصدرها الزمني.
