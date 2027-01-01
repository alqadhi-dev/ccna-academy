
# دراسة تطبيقية معمقة — مختبرات Network Services وNAT: Day 36–45

**الدورة:** Jeremy's IT Lab — CCNA 200-301 v1.1  
**مصدر الترتيب والمدد الرسمية:** https://courses.jeremysitlab.com/p/ccna  
**مصدر الفصول والتحليل المساعد:** CCNA Study Companion (مصدر مستقل غير رسمي).  
**الحالة:** analysis-drafted؛ يجب اعتماد التوقيتات النهائية من وصف YouTube أو من مراجعة الفيديو، وتسجيل أي فرق بين مدة الدورة ومدّة نسخة YouTube.

---

## Day 36 — CDP & LLDP Lab

**الفيديو:** https://www.youtube.com/watch?v=4s8qqL7R9W8  
**مدة صفحة الدورة:** 15:12  
**الفصول:** 00:00 مقدمة؛ 02:19 اكتشاف الطوبولوجيا عبر CDP؛ 11:49 استبدال CDP بـ LLDP؛ 15:49 معاينة NetSim.

### التسلسل العملي
1. يبدأ الطالب من Switch لا يعرف اتصالاته المجاورة بصورة كاملة.
2. يستخدم CDP لاكتشاف الجيران المباشرين وقراءة منفذ الجهاز المحلي والبعيد.
3. يراجع معلومات الجار ثم ينتقل إلى LLDP.
4. يقارن المعلومات التي يعلنها كل بروتوكول ويلاحظ أن اكتشاف الجيران لا يعني اكتشاف كل أجهزة الشبكة عبر الراوترات.

### التحليل
- CDP خاص بأجهزة Cisco، وLLDP معيار مفتوح متعدد الشركات.
- كلاهما Layer 2 neighbor discovery، وليس بروتوكول توجيه.
- المعلومات المعلنة قد تتضمن Device ID وPort ID وPlatform وCapabilities وعنوان الإدارة.
- اكتشاف الجيران مفيد للتوثيق والتشخيص، لكنه قد يكشف معلومات بنية الشبكة؛ لذلك يجب التفكير في سياسة تشغيله على منافذ المستخدمين والبيئات الحساسة.

### معيار التحقق
يستطيع المتعلم تحديد الجهاز المتصل مباشرة بمنفذ معين، ويميز Local Interface عن Neighbor Port، ويقارن CDP/LLDP دون اعتبارهما خريطة كاملة للشبكة.

---

## Day 37 — NTP Lab

**الفيديو:** https://www.youtube.com/watch?v=Miys7Ft9wWI  
**مدة صفحة الدورة:** 10:07  
**الفصول:** 00:00 ضبط الساعة وTimezone؛ 03:47 جعل R1 عميلاً وBackup Master؛ 05:58 NTP clients على R2/R3 مع Authentication؛ 10:45 معاينة NetSim.

### التسلسل العملي
**المرحلة A — تأسيس التوقيت**
- يضبط الوقت والمنطقة الزمنية على الأجهزة وفق سيناريو المختبر.
- يوضح الفرق بين عرض الوقت محلياً وبين مزامنة ساعة الجهاز من مصدر NTP.
- يهيئ R1 ليعمل NTP Client وBackup Master وفق ما يطلبه المثال.

**المرحلة B — مزامنة R2 وR3**
- يجعل R2 وR3 عملاء NTP.
- يستخدم Authentication في مثال المزامنة.
- يتحقق من حالة peer/server وstratum وsynchronization.

### التحليل
- توحيد الوقت مهم حتى يمكن ترتيب Syslog messages ومقارنة الأحداث بين عدة أجهزة.
- Time Zone تحدد طريقة العرض المحلية ولا تنشئ مصدراً موثوقاً للوقت.
- NTP hierarchy تعني أن الأجهزة تتزامن مع مصادر أعلى/أقرب إلى المرجع.
- Authentication تساعد على التحقق من مصدر الوقت وفق إعداد NTP، لكنها ليست بديلاً عن حماية قنوات الإدارة الأخرى.

### أخطاء شائعة
1. الاعتقاد أن ضبط الساعة يدوياً يعادل NTP synchronization.
2. الخلط بين Stratum ودرجة الدقة المطلقة.
3. نسيان أن جميع الأجهزة يجب أن تستخدم مصدراً وتوقيتاً متسقين.
4. اعتبار NTP authentication تشفيراً عاماً لكل حركة الشبكة.

### معيار الإتقان
يفسر الطالب لماذا تحتاج الشبكة إلى NTP، ويقرأ حالة المزامنة ويشرح الفرق بين time zone وNTP source.

---

## Day 38 — DNS Lab

**الفيديو:** https://www.youtube.com/watch?v=7D_FapNrRUM  
**مدة الدورة الرسمية:** 7:17.  
**مدة فهرس Companion/YouTube:** 17:31؛ تحفظ المدتان منفصلتين حتى مراجعة صفحة الدورة والفيديو في بيئة العرض.

### فصول وصف Jeremy الأصلي
| التوقيت | الفصل |
|---|---|
| 00:00 | Introduction |
| 01:55 | Step 1 |
| 02:57 | Step 2 |
| 03:56 | Step 3 |
| 05:31 | Step 4 |
| 08:00 | Boson NetSim |

### التحليل العملي
- يضبط المختبر Default Route وإعداد DNS على PC.
- يضبط R1 ليستخدم Name Server وHost Table وفق سيناريو الدرس.
- يستخدم Simulation Mode لرؤية DNS وARP وICMP ضمن عملية الوصول إلى خدمة بالاسم.
- يوضح أن DNS يحتاج إلى شبكة تعمل؛ فنجاح ترجمة الاسم لا ينفصل عن الوصول إلى خادم DNS والـ routing.

### تمييز المصطلحات
- إعداد DNS Server على جهاز العميل يحدد إلى أين يرسل استعلامات الاسم.
- ip name-server في IOS يحدد خوادم DNS التي يستخدمها الراوتر نفسه كعميل.
- ip host ينشئ mapping محلياً في جدول الأسماء.
- DNS ليس Default Gateway، ولا يقوم بدور IP routing.

### ملاحظة Packet Tracer
يذكر مصدر Companion أن بعض أوامر DNS في Packet Tracer محدودة. لذلك لا تعمم سلوك محاكي Packet Tracer على IOS كامل أو خادم DNS إنتاجي.

---

## Day 39 — DHCP Lab

**الفيديو:** https://www.youtube.com/watch?v=cgMsoIQB9Wk  
**مدة صفحة الدورة:** 7:20  
**الفصول:** 00:00 DHCP Server Pools على R2؛ 05:27 جعل R1 Client وRelay Agent؛ 08:00 معاينة NetSim.

### التسلسل العملي
**A. إعداد DHCP Server**
- ينشئ R2 DHCP Pool.
- يحدد الشبكة والقناع والبوابة الافتراضية وخيارات العميل المطلوبة.
- يستثني العناوين المحجوزة حتى لا يوزعها DHCP على العملاء.

**B. DHCP Client**
- يهيئ واجهة R1 المطلوبة للحصول على IPv4 address عبر DHCP.
- يتحقق من العنوان الذي حصلت عليه الواجهة ومن حالة الرابط.

**C. DHCP Relay**
- يضبط واجهة Layer 3 التي تستقبل DHCP Broadcast من العملاء كي ترحل الطلب إلى الخادم في شبكة أخرى.
- يختبر العميل ثم يتحقق من العنوان المستلم.

### التحليل
- DHCP Discover/Request يبدآن كرسائل العميل، بينما Offer/ACK تأتي من الخادم.
- DHCP Relay يحول الطلب إلى رسالة قابلة للوصول إلى خادم خارج subnet المحلية.
- ip helper-address يُضبط على الواجهة التي تستقبل Broadcast من العملاء؛ لا يوضع عشوائياً على واجهة الخادم.
- يجب فصل DHCP Server عن DHCP Client وعن Relay Agent؛ هي أدوار مختلفة حتى لو قام Router بأكثر من دور في تصميم معين.

### أخطاء شائعة
1. نسيان excluded-addresses.
2. اختيار واجهة Relay غير المتصلة بشبكة العملاء.
3. الاعتقاد أن الراوتر يمرر DHCP Broadcast تلقائياً.
4. الخلط بين حصول R1 على عنوان DHCP وبين عمله DHCP Relay للعملاء.
5. عدم التحقق من default-router وDNS option داخل Pool.

### معيار الإتقان
يرسم المتعلم مسار DORA مع وجود Relay، ويحدد أين يضبط ip helper-address، ويشرح دور كل جهاز.

---

## Day 40 — SNMP Lab

**الفيديو:** https://www.youtube.com/watch?v=v8WxIytUdS4  
**مدة صفحة الدورة:** 5:11  
**الفصول:** 00:00 Community Strings على R1؛ 02:13 MIB Browser وGet/Set؛ 05:48 معاينة NetSim؛ 12:27 ختام.

### التسلسل العملي
- يضبط Community Strings على R1 ضمن السيناريو التعليمي.
- يستخدم MIB Browser من جهاز NMS لقراءة بيانات عبر SNMP Get.
- يعرض Set في حدود ما يدعمه المختبر.
- يوضح أن مدير الشبكة يستطيع قراءة بعض القيم/إرسال طلبات إدارة وفق صلاحياته.

### التحليل
- Manager هو نظام إدارة الشبكة.
- Agent يعمل على الجهاز المُدار ويرد على الطلبات أو يرسل إشعارات.
- MIB تصف عناصر البيانات، وOID يحدد العنصر الذي يقرأه المدير أو يحاول تغييره.
- SNMPv2c يستخدم Community String؛ لا تقدمه الأكاديمية كحماية قوية، ولا تخلط بينه وبين مصادقة SNMPv3.
- Packet Tracer يدعم جزءاً محدوداً من SNMP مقارنة ببيئة أجهزة فعلية أو NMS كامل.

### معيار الإتقان
يميز الطالب Manager/Agent/MIB/OID وGet/Set، ويفهم لماذا لا تكفي Community String في بيئة تتطلب حماية أعلى.

---

## Day 41 — Syslog Lab

**الفيديو:** https://www.youtube.com/watch?v=-R_CYM6Wm-Y  
**مدة صفحة الدورة:** 7:01  
**الفصول:** 00:00 Console Logging وTimestamps؛ 03:20 VTY/Buffer/Syslog Server؛ 07:33 NetSim؛ 12:54 ختام.

### التسلسل العملي
- يبدأ بإعداد Console Logging ورؤية رسائل الأحداث.
- يضبط timestamps حتى يمكن ترتيب الأحداث.
- ينتقل إلى logging buffer وVTY sessions.
- يضبط إرسال Syslog إلى خادم خارجي.
- يراجع أثر log messages عند تغير حالة الواجهة أو حدوث حدث تشغيلي.

### تحليل المفاهيم
- Syslog يجمع رسائل الأحداث من الأجهزة.
- Severity Level يحدد درجة أهمية الحدث (0 أعلى خطورة، 7 Debugging).
- Console وBuffer وVTY وSyslog Server وجهات مختلفة للسجلات.
- timestamps تحتاج وقتاً موحداً، ولذلك يرتبط المختبر مباشرة بـ Day37 NTP.
- Syslog يسجل الأحداث، أما SNMP فيركز على إدارة/قراءة بيانات الجهاز وإرسال notifications؛ يمكن استخدامهما معاً وليس أحدهما بديلاً عن الآخر.

### أخطاء شائعة
1. قراءة Severity Level بترتيب معكوس.
2. نسيان timestamps.
3. الاعتقاد أن console logging يعني أن الرسائل تصل إلى Syslog Server.
4. الخلط بين Syslog وSNMP.
5. تفسير فرق الوقت على أنه اختلاف في ترتيب الأحداث دون فحص NTP.

### معيار الإتقان
يفسر الطالب وجهة كل سجل ودرجة أهميته، ويربط timestamps بوقت NTP الموحد.

---

## Day 42 — SSH Lab

**الفيديو:** https://www.youtube.com/watch?v=QnHq7iCOtTc  
**مدة صفحة الدورة:** 7:25  
**الفصول:** 00:00 إعداد أولي وتأمين Console؛ 04:46 إعداد SSH واختباره؛ 08:02 معاينة إعداد SSH على Router في NetSim؛ 14:41 ختام.

### التسلسل العملي
1. يهيئ Switch ويؤمن Console.
2. يضبط عنوان إدارة مناسباً للمبدل.
3. يهيئ متطلبات SSH مثل hostname/domain name وRSA keys وحساب المستخدم المحلي بحسب IOS.
4. يضبط خطوط VTY للسماح بـ SSH.
5. يختبر اتصال الإدارة من PC.

### التحليل
- Telnet لا يحمي بيانات الجلسة بتشفير كافٍ؛ SSH يوفر قناة إدارة مشفرة.
- وجود عنوان إدارة على Switch Layer 2 لا يحوله إلى Router.
- يجب وجود IP connectivity بين جهاز الإدارة وSwitch.
- Default Gateway على Switch Layer 2 مهم إذا كان مدير الشبكة في subnet أخرى.
- SSH يحمي قناة الإدارة لكنه لا يلغي أهمية AAA وتقييد مصادر الوصول وكلمات المرور القوية.

### أخطاء شائعة
1. توقع SSH دون IP reachability.
2. نسيان RSA key generation أو متطلبات Domain Name على المنصة.
3. ترك Telnet متاحاً عند عدم الحاجة.
4. الخلط بين SVI الإدارة وInter-VLAN Routing.
5. عدم تقييد خطوط VTY وفق متطلبات الشبكة.

### معيار الإتقان
يشرح الطالب متطلبات SSH، ويختبر وصول الإدارة، ويفسر الفرق بين SSH وTelnet.

---

## Day 43 — FTP & TFTP Lab

**الفيديو:** https://www.youtube.com/watch?v=W9PLvA2wZ28  
**مدة صفحة الدورة:** 7:13  
**الفصول:** 00:00 ترقية IOS على R1 عبر TFTP؛ 04:47 ترقية R2 عبر FTP؛ 07:33 نسخ إعدادات احتياطية عبر TFTP؛ 14:23 ختام.

### التسلسل العملي
- يستخدم Server في المختبر لاستضافة ملفات IOS.
- ينسخ صورة IOS إلى R1 باستخدام TFTP.
- ينسخ صورة إلى R2 باستخدام FTP.
- يراجع نسخ الإعدادات احتياطياً إلى TFTP server.
- يربط ذلك بنظام ملفات IOS وإجراءات النسخ.

### التحليل
- TFTP بسيط ويعمل فوق UDP، ولا يوفر ميزات FTP ذاتها.
- FTP يستخدم TCP ويفصل قناة التحكم عن قناة البيانات؛ Active/Passive يختلفان في طريقة إنشاء قناة البيانات.
- نسخ IOS ليس مجرد نقل ملف؛ يجب التحقق من مساحة التخزين وسلامة الملف وتوافق الصورة ومتغيرات الإقلاع قبل إعادة التشغيل.
- Backup configuration جزء أساسي من الاستعادة عند الخطأ.

### أخطاء شائعة
1. الخلط بين FTP control connection وdata connection.
2. افتراض أن TFTP مشفر أو موثّق مثل بروتوكولات آمنة حديثة.
3. إعادة تشغيل الجهاز دون التحقق من IOS image/boot variable.
4. عدم حفظ نسخة من إعدادات الجهاز قبل تغييرات كبيرة.
5. الخلط بين flash filesystem وrunning-config/startup-config.

### معيار الإتقان
يشرح الطالب الفرق بين FTP/TFTP، وينقل ملفاً ونسخة إعدادات في بيئة المختبر، ويعرف ما يجب فحصه قبل ترقية IOS.

---

## Day 44 — Static NAT Lab

**الفيديو:** https://www.youtube.com/watch?v=vir6n_NVZFw  
**مدة صفحة الدورة:** 5:24  
**الفصول:** 00:00 Topology/Baseline Ping؛ 01:25 Static NAT على R1؛ 02:45 Verification/Clear Translations؛ 05:52 NetSim.

### التسلسل العملي
- يبدأ باختبار Ping أساسي قبل NAT.
- يحدد Inside وOutside interfaces.
- يضع static mapping بين Inside Local وInside Global.
- يتحقق من جدول الترجمة والإحصاءات.
- يوضح أثر مسح الترجمات على النتيجة.

### التحليل
- Static NAT mapping ثابت واحد إلى واحد.
- Inside Local هو عنوان الجهاز كما يظهر داخل الشبكة الداخلية.
- Inside Global هو العنوان الذي يمثل الجهاز داخلياً تجاه الخارج.
- Static NAT لا يحقق توفيراً عاماً للعناوين لأنه يخصص mapping ثابتاً.
- NAT ليست Firewall ولا توفر تشفيراً.

### أخطاء شائعة
1. الخلط بين Inside Local وInside Global.
2. عدم تعيين inside/outside على الواجهات الصحيحة.
3. افتراض أن NAT يضمن السماح بالمرور.
4. اختبار الاتصال بعد NAT دون تثبيت baseline قبله.

---

## Day 45 — Dynamic NAT Lab

**الفيديو:** https://www.youtube.com/watch?v=vNs1xxiwGJs  
**مدة صفحة الدورة:** 6:34  
**الفصول:** 00:00 Dynamic NAT على R1؛ 02:25 Pool Exhaustion؛ 04:24 PAT باستخدام عنوان الواجهة؛ 06:55 معاينة إضافية.

### التسلسل العملي
- يهيئ Dynamic NAT pool على R1.
- يختبر اتصالات داخلية وخارجية.
- يلاحظ ماذا يحدث عندما ينفد عدد عناوين Pool المتاحة.
- ينتقل إلى PAT باستخدام عنوان الواجهة كحل يسمح لعدة أجهزة بمشاركة عنوان Global واحد مع تمييز الجلسات بالمنافذ.

### التحليل
- Dynamic NAT يخصص عنواناً عاماً من Pool لكل ترجمة وفق توفر العناوين.
- عند نفاد Pool قد لا تحصل اتصالات جديدة على ترجمة حتى تتحرر واحدة.
- PAT يميز الاتصالات باستخدام TCP/UDP ports، لذلك يمكن لعدة عناوين داخلية مشاركة عنوان خارجي واحد.
- ACL التي تحدد مصادر inside المحلية في NAT ليست بالضرورة ACL أمنية لتصفية حركة المرور.

### أخطاء شائعة
1. الخلط بين Dynamic NAT وPAT.
2. الاعتقاد أن Pool exhaustion يعني فشل التوجيه دائماً.
3. اعتبار ACL المستخدمة لاختيار inside local traffic قائمة حجب أمنية.
4. افتراض أن PAT يلغي الحاجة إلى تنظيم العناوين الداخلية.

---

## 2. روابط الاعتماد بين المختبرات

- Day36 يكتشف الأجهزة المتصلة مباشرة، ما يساعد على بناء طوبولوجيا.
- Day37 يوحد الوقت، ما يجعل سجلات Day41 قابلة للترتيب والتحليل.
- Day38 DNS يعتمد على IP connectivity وDefault Route.
- Day39 DHCP يوزع العناوين، ويحتاج Relay عند عبور الشبكات.
- Day40 SNMP يقرأ حالة الأجهزة، وDay41 Syslog يسجل الأحداث.
- Day42 SSH يحمي قناة إدارة الأجهزة.
- Day43 FTP/TFTP يدعم نقل ملفات IOS والنسخ الاحتياطية.
- Day44/45 NAT يغير تمثيل عناوين الشبكة عند حدود Inside/Outside.

## 3. أسئلة Mastery

**س1: لماذا نحتاج NTP قبل تحليل Syslog على عدة أجهزة؟**  
حتى تكون timestamps متقاربة ومتسقة فيمكن ترتيب الأحداث زمنياً.

**س2: ما الفرق بين ip name-server وip host؟**  
الأول يحدد DNS server يستخدمه الراوتر، والثاني يضيف mapping محلياً لاسم وعنوان.

**س3: لماذا نحتاج DHCP Relay؟**  
لأن DHCP Discover يبدأ عادة Broadcast محلياً، والراوتر لا يمرر هذا Broadcast افتراضياً إلى subnet أخرى.

**س4: ما الفرق بين SNMP Get وSyslog؟**  
Get طلب من Manager لقراءة قيمة، أما Syslog فيرسل/يسجل أحداثاً ورسائل تشغيلية.

**س5: لماذا لا يكفي نقل IOS image قبل التحقق من boot settings؟**  
لأن الجهاز قد لا يقلع من الصورة الجديدة إذا لم تضبط/تتحقق متغيرات الإقلاع وصحة الملف.

**س6: لماذا يختلف PAT عن Dynamic NAT؟**  
Dynamic NAT يخصص عنواناً من Pool للترجمة؛ PAT يسمح بعدة اتصالات داخلية بمشاركة عنوان Global مع التمييز بالمنافذ.

## 4. المصادر
- Jeremy Day36 Lab CDP/LLDP: https://www.youtube.com/watch?v=4s8qqL7R9W8
- Companion Day36 Lab: https://ccna-study-guide.vercel.app/course/jitl/73
- Jeremy Day37 Lab NTP: https://www.youtube.com/watch?v=Miys7Ft9wWI
- Companion Day37 Lab: https://ccna-study-guide.vercel.app/course/jitl/75
- Jeremy Day38 Lab DNS: https://www.youtube.com/watch?v=7D_FapNrRUM
- Companion Day38 Lab: https://ccna-study-guide.vercel.app/course/jitl/77
- Jeremy Day39 Lab DHCP: https://www.youtube.com/watch?v=cgMsoIQB9Wk
- Companion Day39 Lab: https://ccna-study-guide.vercel.app/course/jitl/79
- Jeremy Day40 Lab SNMP: https://www.youtube.com/watch?v=v8WxIytUdS4
- Companion Day40 Lab: https://ccna-study-guide.vercel.app/course/jitl/81
- Jeremy Day41 Lab Syslog: https://www.youtube.com/watch?v=-R_CYM6Wm-Y
- Companion Day41 Lab: https://ccna-study-guide.vercel.app/course/jitl/83
- Jeremy Day42 Lab SSH: https://www.youtube.com/watch?v=QnHq7iCOtTc
- Companion Day42 Lab: https://ccna-study-guide.vercel.app/course/jitl/85
- Jeremy Day43 Lab FTP/TFTP: https://www.youtube.com/watch?v=W9PLvA2wZ28
- Companion Day43 Lab: https://ccna-study-guide.vercel.app/course/jitl/87
- Jeremy Day44 Lab Static NAT: https://www.youtube.com/watch?v=vir6n_NVZFw
- Companion Day44 Lab: https://ccna-study-guide.vercel.app/course/jitl/89
- Jeremy Day45 Lab Dynamic NAT: https://www.youtube.com/watch?v=vNs1xxiwGJs
- Companion Day45 Lab: https://ccna-study-guide.vercel.app/course/jitl/91
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
