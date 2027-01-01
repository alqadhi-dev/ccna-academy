
# تحليل المفاهيم والأمثلة — الدفعة الثالثة (Day 36–63 + المواد الإضافية)

**النطاق:** خدمات الشبكة، NAT وQoS، الأمن، بنية LAN/WAN والسحابة، اللاسلكي، والأتمتة.  
**حالة الدفعة:** analysis-drafted.  
**مصدر التوقيت:** فهرس CCNA Study Companion المتزامن أو وصف الفيديو الأصلي حيثما يذكر الفصول. Companion مصدر مستقل غير رسمي؛ ترتيب الدورة يعتمد على صفحة Jeremy الرسمية.  
**تنبيه:** أمثلة الأكاديمية التوضيحية ليست أمثلة منسوبة إلى Jeremy. أي تفصيل رقمي/CLI دقيق لم يُثبت بعد من الفيديو الكامل يبقى موسوماً للمطابقة.

---

## Day 36 — CDP & LLDP

**الفيديو:** https://www.youtube.com/watch?v=_hnMZBzXRRk  
**الفصول:** 00:00 Layer 2 Discovery Protocols؛ 03:49 CDP Operation/Timers؛ 06:37 Show Commands/Neighbor Table؛ 14:38 CDP Configuration؛ 16:02 LLDP Operation/Configuration؛ 20:16 LLDP Show Commands؛ 26:42 Wireshark؛ 29:07 Quiz.

### المسار التعليمي
يقدم جيريمي اكتشاف الجيران كطريقة لفهم ما يتصل مباشرة بالمبدل أو الراوتر دون الحاجة إلى مخطط مكتمل. يبدأ بـ CDP ثم يقارن LLDP ويعرض كيفية التحقق وتحليل رسائل الاكتشاف.

### تحليل المفاهيم
- CDP بروتوكول Layer 2 خاص بشركة Cisco، ويعلن معلومات الجهاز والواجهة المجاورة.
- LLDP معيار مفتوح من IEEE ويؤدي وظيفة اكتشاف مشابهة بين معدات من شركات مختلفة.
- هذه البروتوكولات تكشف الجيران المتصلين مباشرة فقط؛ لا تعطي خريطة كاملة لكل الشبكة عبر عدة Routers.
- معلومات الجار قد تتضمن Device ID، المنفذ المحلي والبعيد، نوع الجهاز، المنصة، وعنوان الإدارة.
- Timers وHoldtime تحدد مدى استمرار معلومات الجار قبل إزالتها من الجدول.
- قد يكون كشف هذه المعلومات مفيداً للإدارة والتشخيص، كما قد يكشف معلومات ينبغي حصر الوصول إليها في بيئات الإنتاج.

### المثال الذي يبني عليه المرجع
عندما لا يعرف مهندس الشبكة أي جهاز متصل بمنفذ معين:
1. يعرض Neighbor table.
2. يحدد Local Interface وRemote Port.
3. يقارن CDP وLLDP.
4. يفتح Wireshark ليرى أن رسائل الاكتشاف تبقى ضمن Layer 2.
5. يقرر ما إذا كان يحتاج إلى تفعيل/تعطيل البروتوكول وفق سياسة المؤسسة.

### أخطاء الفهم
- الاعتقاد أن CDP يكتشف كل الأجهزة عبر الشبكة.
- اعتبار CDP وLLDP بروتوكول توجيه.
- الخلط بين عنوان الإدارة للجهاز المجاور وعنوان الواجهة المتصلة.
- تجاهل أثر كشف معلومات الأجهزة في الأمن التشغيلي.

### نتيجة التعلم
يستخدم المتعلم CDP وLLDP للتحقق من الجيران المباشرين، ويقرأ الحقول الأساسية ويقارن بين البروتوكول الخاص والمعيار المفتوح.

---

## Day 37 — NTP

**الفيديو:** https://www.youtube.com/watch?v=qGJaJx7OfUo  
**الفصول:** 00:00 أهمية الوقت الدقيق؛ 05:30 ضبط الساعة والتاريخ يدوياً؛ 08:37 المنطقة الزمنية والتوقيت الصيفي؛ 13:04 NTP/Stratum؛ 18:52 تكوين العملاء والتحقق؛ 28:25 NTP Master وSymmetric Active؛ 31:35 Authentication؛ 34:02 Quiz.

### المسار التعليمي
يبدأ بسبب الحاجة إلى وقت مضبوط على أجهزة الشبكة، ثم يعرض الضبط اليدوي، ويشرح NTP وStratum، وبعده تكوين NTP clients والتحقق، قبل أن ينتقل إلى أوضاع الخادم والمصادقة.

### تحليل المفاهيم
- التوقيت الموحّد ضروري لمقارنة Syslog events وربطها بالإنذارات والتحقيقات وتشخيص الأعطال.
- NTP يزامن ساعة الأجهزة مع مصدر وقت مرجعي أو مع خادم NTP آخر.
- Stratum يصف البعد المنطقي عن مصدر الوقت المرجعي؛ رقم أصغر عادةً أقرب إلى المرجع وليس معناه أن الساعة أدق دائماً في كل الظروف.
- Software Clock في الجهاز تختلف عن Hardware Calendar/Clock.
- Time Zone وDaylight Saving Time يؤثران في طريقة عرض الوقت المحلي، بينما يفضل أن تكون البنية المرجعية متناسقة.
- NTP Authentication يساعد على التحقق من مصدر التوقيت وفق الإعداد المدعوم.
- NTP master وsymmetric active يمثلان أوضاعاً مختلفة لتبادل التوقيت، ولا ينبغي الخلط بينها وبين client mode.

### مثال توضيحي
عدة أجهزة Router وSwitch ترسل Syslog إلى خادم مركزي. إن اختلف الوقت على كل جهاز، يصبح ترتيب أحداث OSPF أو انقطاع الواجهات مضللاً. يضبط المتعلم الوقت المرجعي، ثم يتحقق من حالة المزامنة وStratum.

### أخطاء الفهم
- اعتبار Stratum 1 هو دائماً جهازاً مباشراً متصلاً بالأقمار الصناعية؛ قد يكون مرجعاً ذرياً أو راديوياً أو GNSS بحسب البنية.
- الخلط بين ضبط timezone وبين مزامنة NTP.
- الاعتقاد أن NTP Authentication يشفر كل حركة إدارة الشبكة.
- استخدام الوقت المحلي غير المتزامن كمرجع موثوق.

### نتيجة التعلم
يفسر المتعلم سبب NTP، ويشرح Stratum والفرق بين الساعة والـ timezone، ويعرف كيف يتحقق من حالة المزامنة.

---

## Day 38 — DNS

**الفيديو:** رابط المحاضرة يثبت من قائمة الدورة، لكن لم تُطابق فصوله الزمنية في هذه الدفعة؛ لا نضع توقيتاً تخمينياً.  
**المختبر:** https://www.youtube.com/watch?v=7D_FapNrRUM

### مسار الفكرة والمفاهيم
يشرح DNS كيف يتحول اسم قابل للقراءة إلى عنوان IP يمكن للتطبيق استخدامه. يجب أن يبني المرجع على التسلسل: DNS hierarchy، أنواع السجلات الأساسية، الاستعلام، التخزين المؤقت، ودور DNS client/server.

### المفاهيم التي يجب تحليلها
- DNS نظام أسماء هرمي موزع، وليس ملفاً واحداً يحوي كل أسماء الإنترنت.
- A record يربط الاسم بعنوان IPv4، وAAAA يربطه بعنوان IPv6، وCNAME ينشئ alias إلى اسم آخر.
- DNS cache يخزن النتائج مؤقتاً وفق TTL لتقليل الاستعلامات.
- hosts file أو IOS host table يوفر mapping محلياً لا يحتاج إلى DNS query في الحالة المناسبة.
- إعداد DNS Server على جهاز عميل يختلف عن إعداد IOS نفسه ليعمل كـ DNS client عبر name-server.
- لا تخلط بين DNS وبين Default Gateway؛ الأول يترجم الاسم، والثاني يحدد الخروج إلى شبكة أخرى.

### تحليل المختبر
المختبر يبدأ بالـ Default Route وإعداد DNS على PC، ثم يضبط R1 name server وhost table، ثم يفتح Simulation Mode ليرى DNS وARP وICMP معاً. هذا يوضح أن استعلام DNS نفسه يحتاج اتصالاً شبكياً صحيحاً. يذكر المختبر أن بعض أوامر DNS في Packet Tracer محدودة؛ لا تعمم محاكاة البرنامج على IOS كامل.

### مثال الأكاديمية
يطلب PC الوصول إلى server.example:
1. يفحص cache.
2. إذا لم يجد الإجابة يرسل DNS query إلى الخادم المهيأ.
3. يستقبل عنوان IP.
4. يقرر هل العنوان محلي أم يحتاج Default Gateway.
5. يبدأ الاتصال بالخدمة المطلوبة.
هذا مثال مبسط لتوضيح الربط بين DNS وRouting، لا يُنسب إلى فيديو بعينه.

### أخطاء الفهم
- الاعتقاد أن DNS ينقل صفحات الويب.
- الخلط بين اسم النطاق وعنوان IP.
- الاعتقاد أن نجاح Ping إلى IP يثبت أن DNS يعمل.
- الخلط بين A وAAAA وCNAME.

### نتيجة التعلم
يشرح المتعلم وظيفة DNS ويقرأ السجلات الأساسية ويفصل تشخيص DNS عن تشخيص IP connectivity.

---

## Day 39 — DHCP

**الفيديو:** https://www.youtube.com/watch?v=hzkleGAC2_Y  
**الفصول:** 00:00 Purpose؛ 03:50 Leases/Release/UDP Ports؛ 09:50 DORA؛ 18:38 DHCP Relay؛ 21:36 IOS Server/Relay/Client Configuration؛ 28:20 Quiz.

### المسار التعليمي
يبدأ من سؤال: كيف يحصل جهاز جديد على IP settings دون إدخالها يدوياً؟ ثم يشرح lease وUDP ports ودورة DORA، ويتوسع في Relay Agent والإعداد على IOS.

### تحليل المفاهيم
- DHCP يوزع إعدادات IPv4 تلقائياً مثل IP address وsubnet mask وdefault gateway وDNS server.
- DORA: Discover ثم Offer ثم Request ثم Acknowledgment.
- Discover قد يكون Broadcast لأن العميل لا يعرف عنوان الخادم في بداية العملية.
- Lease يحدد مدة صلاحية العنوان؛ التجديد يحافظ على استمرار استخدامه وفق آلية DHCP.
- DHCP Relay يسمح بتمرير الطلبات من subnet إلى خادم DHCP موجود في شبكة أخرى؛ Router لا يمرر Broadcast العادي كما لو كان Unicast.
- DHCP Server Pool يحدد نطاق العناوين والخيارات، مع استثناء العناوين المحجوزة للأجهزة ذات الإعداد الثابت.

### تحليل المختبر
مختبر Day39 ينشئ DHCP Pool على R2، ثم يجعل R1 DHCP Client وRelay Agent في سياق مناسب، ويتضمن معاينة NetSim للتشخيص. يجب شرح الفرق بين واجهة R1 التي تحصل على العنوان ديناميكياً وواجهة أخرى تستخدم ip helper-address لتمرير طلبات عملاء LAN.

### أخطاء الفهم
- الخلط بين DHCP Server وRelay Agent وClient.
- توقع أن broadcast DHCP يعبر الراوتر من دون relay.
- نسيان excluded-addresses ما قد يؤدي إلى تعارض.
- الخلط بين lease duration ووقت DNS cache.
- اعتبار DHCP هو الذي يقرر مسار IP packets بعد الحصول على العنوان.

### نتيجة التعلم
يتتبع المتعلم DORA ويحدد متى يحتاج إلى Relay Agent ويشرح إعداد Pool وخيارات العميل.

---

## Day 40 — SNMP

**الفيديو:** https://www.youtube.com/watch?v=HXu0Ifj0oWU  
**الفصول:** 00:00 SNMP Overview/Roles؛ 04:09 Operations؛ 06:26 Manager/Agent/MIB/OIDs؛ 10:01 Versions؛ 11:30 Message Classes/Ports؛ 16:46 SNMPv2c Configuration؛ 20:20 Quiz.

### المسار التعليمي
يشرح SNMP كآلية لمراقبة وإدارة الأجهزة، ثم يقسم الأدوار والبيانات والعمليات والإصدارات قبل مثال بسيط على إعداد SNMPv2c.

### تحليل المفاهيم
- SNMP Manager أو NMS يطلب بيانات أو يستقبل إشعارات؛ Agent يعمل على الجهاز المُدار.
- MIB تصف عناصر المعلومات التي يمكن الوصول إليها، وOID يحدد عنصر بيانات معيناً داخل شجرة MIB.
- Get يقرأ قيمة، Set يطلب تغيير قيمة مدعومة، وTrap/Inform يرسلان إشعاراً إلى مدير الشبكة.
- SNMPv1 وv2c يستخدمان Community Strings، وهي لا تقدم الحماية القوية التي يتطلبها SNMPv3 مع authentication/privacy.
- Manager/Agent/Managed Device هي أدوار؛ MIB/OID هي بنية تعريف البيانات، وليست أجهزة مستقلة.

### مستوى العمق المناسب
جيريمي يوضح أن متطلبات CCNA تركز على وظيفة SNMP، وليس إتقان بناء NMS أو كل تفاصيل إعداد SNMP. لذلك الأكاديمية تشرح دورة القراءة والإشعارات والأدوار، ولا تحول مثال الإعداد إلى مشروع إدارة شبكة كامل.

### مثال توضيحي
NMS يقرأ interface counters من Switch باستخدام OID، ثم يعرضها في لوحة مراقبة. إذا تغيرت حالة واجهة، يمكن للجهاز إرسال notification حسب الإعداد. هذا مثال مفاهيمي وليس ادعاءً بأنه المثال الرقمي في الفيديو.

### أخطاء الفهم
- اعتبار SNMP بروتوكول توجيه.
- الخلط بين OID وIP address.
- اعتبار Community String كلمة مرور قوية.
- الخلط بين Polling بواسطة Get وبين Trap التي ترسلها الأجهزة إلى مدير.

### نتيجة التعلم
يميز المتعلم Manager/Agent/MIB/OID وGet/Set/Trap، ويفهم الفروق الأمنية العامة بين إصدارات SNMP.

---

## Day 41 — Syslog

**الفيديو:** https://www.youtube.com/watch?v=RaQPSKQ4J5A  
**الفصول:** 00:00 Overview؛ 03:23 Message Format؛ 05:21 Severity Levels؛ 07:55 قراءة الرسائل؛ 10:19 Logging Destinations؛ 12:30 Config Commands؛ 18:29 Syslog vs SNMP؛ 19:51 Quiz.

### المسار التعليمي
يشرح وظيفة السجلات، شكل الرسالة، Facilities وSeverity Levels، ثم يوضح الوجهات التي تستقبل السجلات وكيفية إعدادها، وينهي بالمقارنة مع SNMP.

### تحليل المفاهيم
- Syslog يجمع رسائل الأحداث التشغيلية مثل interface up/down وOSPF neighbor changes.
- Severity Level يعطي درجة أهمية الرسالة؛ عادةً 0 Emergencies إلى 7 Debugging، والرقم الأقل يعني خطورة أعلى.
- Facility يحدد مصدر الرسالة أو مجالها المنطقي.
- Logging destinations قد تشمل console وVTY terminal وbuffer محلياً وخادم Syslog خارجي.
- timestamps ضرورية لترتيب الأحداث؛ لذلك يرتبط هذا الدرس مباشرة بـ NTP في Day37.
- Syslog يسجل الأحداث، بينما SNMP يتيح قراءة بيانات/حالة وإرسال إشعارات؛ يمكن استخدامهما معاً لكنهما ليسا البروتوكول نفسه.

### المثال التعليمي
تتغير حالة واجهة Router:
- ينشأ Syslog message.
- يحدد facility/severity.
- يظهر فوراً على console أو في buffer أو يرسل إلى server.
- يستطيع المهندس مقارنة الحدث مع سجل NTP موحد وأحداث أخرى.

### أخطاء الفهم
- اعتبار Severity 7 أعلى من 0؛ العكس.
- الخلط بين Syslog وSNMP.
- تجاهل timestamps.
- افتراض أن console logging هو نفسه إرسال السجلات إلى خادم خارجي.

### نتيجة التعلم
يفك المتعلم بنية رسالة Syslog ويفسر facility/severity ويختار الوجهة المناسبة للسجل.

---

## Day 42 — SSH

**الفيديو:** https://www.youtube.com/watch?v=AvgYqI2qSD4  
**الفصول:** 00:00 Console Security؛ 05:17 Switch Management IP؛ 07:19 Telnet؛ 13:06 SSH/RSA Keys؛ 17:33 SSH Configuration؛ 21:49 Quiz.

### المسار التعليمي
ينطلق من تأمين الوصول المحلي عبر Console، ثم إعداد عنوان إدارة للمبدل، ثم يراجع Telnet ليشرح لماذا يحتاج المهندس إلى SSH لإدارة الجهاز عن بعد.

### تحليل المفاهيم
- SSH يوفر قناة إدارة بعيدة مشفرة عبر الشبكة، بينما Telnet يرسل بيانات الجلسة دون حماية تشفيرية مناسبة.
- Switch Layer 2 يحتاج SVI أو عنوان إدارة مناسب ليكون قابلاً للإدارة عبر IP، لكن هذا لا يحوله إلى Router.
- إعداد SSH في IOS يشمل متطلبات مثل hostname/domain name وإنشاء RSA keys وإعداد مستخدم محلي وخطوط VTY مع transport input ssh بحسب المنصة.
- إدارة الجهاز تتطلب وصول IP صحيحاً وDefault Gateway للمبدل Layer 2 عندما يكون مدير الشبكة في subnet أخرى.
- SSH يحمي قناة الإدارة، لكنه لا يغني عن كلمات مرور قوية وتقييد مصادر الإدارة وسياسات AAA.

### مثال تعليمي
Admin PC في شبكة إدارة يصل إلى Switch:
1. يتأكد من عنوان الإدارة وVLAN.
2. يتحقق من وصول IP.
3. يفتح SSH إلى عنوان المبدل.
4. يصادق بحساب الإدارة.
5. يستخدم show commands للتحقق.
يجب مطابقة أوامر الفيديو الفعلية قبل إدراجها في دليل عملي.

### أخطاء الفهم
- الاعتقاد أن SSH يعمل من دون IP reachability.
- الخلط بين SVI الإدارة وSVI المخصصة لتوجيه VLANs.
- ترك Telnet مفعلاً دون حاجة.
- اعتبار RSA key وحده هو كل آلية المصادقة.

### نتيجة التعلم
يفسر المتعلم لماذا SSH أفضل من Telnet للإدارة، ويعرف المتطلبات الأساسية للوصول الآمن إلى IOS.

---

## Day 43 — FTP & TFTP

**الفيديو:** https://www.youtube.com/watch?v=50hcfsoBf4Q  
**الفصول:** 00:00 Purpose؛ 03:20 TFTP؛ 09:45 FTP Active/Passive؛ 14:39 Comparison؛ 15:36 IOS File Systems؛ 17:33 IOS Upgrade؛ 23:15 Quiz.

### المسار التعليمي
يبدأ باستخدام FTP/TFTP في نقل الملفات، ثم يشرح آلية TFTP وFTP، ويقارن Active/Passive، ثم يربط ذلك بنظام ملفات IOS وترقية صورة النظام.

### تحليل المفاهيم
- TFTP بسيط ويعمل فوق UDP ولا يوفر المصادقة/الميزات الواسعة التي يقدمها FTP.
- FTP يستخدم TCP، وله قناة تحكم وقناة بيانات، ويتأثر سلوك فتح قناة البيانات بوضع Active أو Passive.
- IOS يحتفظ بملفات في أنظمة ملفات مختلفة؛ يجب معرفة مصدر ملف IOS والوجهة المتاحة قبل النسخ.
- ترقية IOS تتطلب التأكد من توافق image مع الجهاز ومساحة التخزين وسلامة الملف وخطوات الإقلاع.
- Backup configurations إلى خادم ملفات مهم للتعافي؛ لا يقتصر دور هذه البروتوكولات على تنزيل صورة نظام.

### تحليل المختبر
المختبر يستخدم SRV1 لتوفير ملفات IOS، وينقل صورة إلى R1 عبر TFTP وإلى R2 عبر FTP، ثم يراجع نسخ الإعدادات احتياطياً. هناك فرق بين مجرد نجاح copy وبين التأكد من ملف الإقلاع والنسخة المستخدمة بعد reboot.

### أخطاء الفهم
- اعتبار TFTP مشفراً أو آمناً مثل بروتوكولات نقل حديثة.
- الخلط بين قناة التحكم وقناة البيانات في FTP.
- إعادة تشغيل الجهاز قبل التأكد من صورة IOS وصحة boot variable.
- عدم الاحتفاظ بنسخة إعدادات قبل تغييرات كبيرة.

### نتيجة التعلم
يفسر المتعلم الفرق بين FTP وTFTP ويشرح استخدامهما التشغيلي في نسخ الملفات ونسخ الإعدادات وترقية IOS.

---

## Day 44 — NAT (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=2TZCfTgopeg  
**الفصول:** 00:00 مقدمة؛ 00:46 الخطة؛ 01:34 Private IPv4؛ 07:41 NAT Intro؛ 10:30 Static NAT؛ 15:03 إعداد Static NAT؛ 18:08 Cisco NAT Terminology؛ 20:18 Clear Translation؛ 21:10 Show NAT Statistics؛ 23:27 Quiz.

### المسار التعليمي
يبدأ من نطاقات IPv4 الخاصة، ثم يقدم سبب استخدام NAT، ويشرح Static NAT بمثال واحد إلى واحد، ثم يستخدم مصطلحات Cisco للتحقق من الترجمة.

### تحليل المفاهيم
- RFC1918 يحدد نطاقات IPv4 الخاصة المستخدمة داخل الشبكات، وهي غير قابلة للتوجيه على الإنترنت العام كما هي.
- NAT يغير معلومات عناوين IP في الحزم عند حدود الشبكة بحسب نوع الترجمة.
- Static NAT يربط Inside Local بعنوان Inside Global ثابت واحد إلى واحد.
- Inside Local هو عنوان الجهاز كما يظهر داخل الشبكة الخاصة، وInside Global هو العنوان الذي يمثله خارجياً.
- Outside Local/Outside Global يصفان تمثيل الطرف الخارجي من منظور الترجمة؛ لا تساوي inside/outside دائماً private/public في كل سيناريو.
- NAT table وstatistics تساعد في رؤية الترجمات النشطة وعددها.

### مثال توضيحي
خادم داخلي بعنوان خاص يحتاج أن يمثَّل بعنوان خارجي ثابت. يربط الراوتر الخاص بالعنوان الخارجي ضمن Static NAT، ثم يفحص الترجمة ويختبر الوصول. لا تستخدم الأكاديمية عنواناً عاماً حقيقياً لطرف غير مملوك؛ استخدم عناوين اختبار موثقة.

### أخطاء الفهم
- اعتبار NAT هو نفسه Firewall.
- الخلط بين Inside Local وInside Global.
- الاعتقاد أن كل NAT يوفر تشفيراً.
- اعتبار Static NAT حلاً لتوفير عناوين؛ هو عادةً mapping ثابت واحد إلى واحد.

### نتيجة التعلم
يشرح المتعلم لماذا نحتاج NAT ويفسر مصطلحات Inside/Outside وLocal/Global ويقرأ NAT translation table.

---

## Day 45 — NAT (Part 2)

**الفيديو:** رابط المحاضرة مثبت في تسلسل الدورة، لكن يجب مطابقة معرفه وفصوله الزمنية النهائية مع نسخة YouTube الحالية قبل النشر.  
**الفصول المتاحة في سجل التدقيق السابق:** Dynamic NAT؛ NAT Pool Exhaustion؛ إعداد Dynamic NAT؛ PAT/NAT Overload باستخدام Pool ثم Interface؛ Command Review؛ Quiz.

### تحليل المفاهيم
- Dynamic NAT يختار عنواناً عاماً من Pool لترجمة عنوان داخلي، عادةً بصورة مؤقتة حسب الحاجة.
- إذا نفدت عناوين Pool، قد لا تتمكن أجهزة إضافية من الحصول على ترجمة في ذلك الوقت.
- PAT يسمح لعدة عناوين داخلية بمشاركة عنوان خارجي واحد غالباً مع استخدام أرقام المنافذ للتمييز بين الجلسات.
- PAT باستخدام عنوان واجهة الراوتر يلغي الحاجة إلى Pool من عناوين خارجية متعددة في كثير من الحالات.
- ACL المستخدمة لتحديد عناوين inside المحلية في مثال NAT ليست بذاتها قائمة منع/سماح لحركة المرور؛ دورها في هذا السياق اختيار العناوين المراد ترجمتها.

### مثال تدريبي
ثلاثة أجهزة داخلية تتصل بالإنترنت:
- Dynamic NAT قد يحتاج عنواناً عاماً لكل ترجمة متزامنة.
- PAT يمكنه مشاركة عنوان واحد مع تمييز الجلسات بواسطة port numbers.
- فحص NAT table يوضح الاختلاف في عدد العناوين والمنافذ.

### أخطاء الفهم
- اعتبار Dynamic NAT وPAT مترادفين.
- افتراض أن PAT يحل كل مشكلات IPv4 أو يلغي الحاجة إلى عناوين داخلية منظمة.
- الخلط بين ACL التي تختار inside sources وبين ACL أمنية تطبق على interface.
- تجاهل قيود عدد الترجمات والموارد.

### نتيجة التعلم
يقارن المتعلم Static NAT وDynamic NAT وPAT ويفسر أثر Pool exhaustion ويقرأ الترجمات الناتجة.

---

## Day 46 — QoS (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=H6FKJMiiL6E  
**الفصول:** 00:00 QoS/PoE/Voice VLANs؛ 02:10 IP Phones/Voice VLAN؛ 07:58 PoE؛ 14:26 Converged Networks/Delay/Jitter/Loss؛ 19:27 Queueing/Tail Drop/Global Synchronization/RED-WRED؛ 23:57 Quiz.

### المسار التعليمي
يمزج هذا الجزء موضوعات مرتبطة بالهواتف الشبكية مع تمهيد QoS: Voice VLAN وPoE أولاً، ثم لماذا تحتاج الشبكات المتقاربة إلى تمييز الحركة، ثم مظاهر الازدحام وإدارة الطوابير.

### تحليل المفاهيم
- Voice VLAN تفصل حركة الهاتف الصوتية منطقياً عن حركة بيانات PC المتصل بالهاتف/المنفذ.
- PoE يتيح توفير الطاقة لجهاز مثل IP Phone عبر Ethernet cable وفق معايير الطاقة المدعومة.
- QoS لا يزيد bandwidth الفيزيائي؛ بل يحسن طريقة التعامل مع الحركة عند وجود ازدحام.
- Delay هو زمن المرور، Jitter هو تغير التأخير، وLoss هو فقد الحزم.
- Queueing ينظم أي حركة تحصل على الإرسال عند ازدحام الواجهة.
- Tail Drop يسقط الحزم عند امتلاء الطابور؛ RED/WRED يحاول إدارة الازدحام بصورة مبكرة وفق شروطه.

### مثال تعليمي
على وصلة WAN مزدحمة:
- صوت IP حساس للتأخير والتذبذب والفقد.
- التنزيلات الكبيرة أكثر احتمالاً لتحمل بعض التأخير.
- تمييز حركة الصوت وإعطاؤها سياسة أولوية مناسبة قد يحسن تجربة الاتصال، لكنه لا يلغي الحاجة إلى سعة كافية وتصميم مناسب.

### أخطاء الفهم
- الاعتقاد أن QoS يزيد السرعة القصوى للرابط.
- الخلط بين Delay وJitter.
- اعتبار Voice VLAN نفسها QoS كامل.
- افتراض أن كل traffic صوتي يحصل تلقائياً على أولوية دون سياسة.

### نتيجة التعلم
يشرح المتعلم سبب QoS ويفرق Delay/Jitter/Loss ويعرف دور Voice VLAN وPoE في بيئة IP Phone.

---

## Day 47 — QoS (Part 2)

**الفيديو:** https://www.youtube.com/watch?v=4vurfhVjcMM  
**الفصول:** 00:00 Classification/PCP؛ 07:58 ToS/DSCP؛ 13:22 DF/EF/AF؛ 20:26 Class Selector/Trust Boundaries؛ 25:28 CBWFQ/LLQ؛ 31:01 Shaping/Policing؛ 33:35 Quiz.

### المسار التعليمي
يعمق QoS من خلال عمليات تحديد نوع الحركة ووضع markings، ثم شرح الطوابير وسياسات التعامل مع الازدحام، وينتهي بالتمييز بين Shaping وPolicing.

### تحليل المفاهيم
- Classification تحدد فئة الحركة باستخدام خصائص مثل البروتوكول والعناوين والمنافذ.
- Marking يضع قيمة في الحزمة/الإطار، مثل CoS/PCP في Layer 2 أو DSCP في IP Layer 3.
- DSCP يتيح تصنيفاً في IP header؛ EF يستخدم عادة لحركة تتطلب latency منخفضة، وAF فئات متعددة مع drop precedence، وCS يعكس Class Selector.
- Trust Boundary يحدد هل يثق الجهاز بالعلامات القادمة من الطرف أم يعيد تصنيفها.
- CBWFQ يخصص طوابير/حصة bandwidth لفئات، وLLQ يضيف أولوية منخفضة التأخير لفئة محددة.
- Shaping يؤخر/يخزن الحركة لتنعيم معدل الإرسال، بينما Policing يراقب المعدل وقد يعلّم أو يسقط الحركة التي تتجاوز السياسة.

### تنبيه نطاق الامتحان
جيريمي يذكر أن تصميم QoS وتكوينه ليسا مطلباً للحفظ العملي في CCNA؛ الهدف فهم مصطلحات classification/marking/queuing/congestion/policing/shaping. يجب ألا نحمّل الطالب حفظ إعدادات متقدمة من المختبر على أنها شرط امتحاني.

### أخطاء الفهم
- الخلط بين DSCP وPCP/CoS.
- اعتبار marking هو نفسه classification.
- الخلط بين shaping وpolicing.
- استخدام قيم AF/EF دون فهم أنها markings ذات معنى داخل سياسة QoS وليست ضماناً عالمياً لجودة الخدمة.

### نتيجة التعلم
يفسر المتعلم سلسلة QoS من تحديد الحركة إلى تمييزها وجدولتها، ويفرق بين shaping وpolicing.

---

## Day 48 — Security Fundamentals

**الفيديو:** https://www.youtube.com/watch?v=VvFuieyTTSw  
**الفصول:** 00:00 مقدمة؛ 01:43 CIA Triad؛ 03:26 مفاهيم الأمن؛ 05:39 Common Attacks؛ 06:06 DoS؛ 08:56 Spoofing؛ 11:08 Reflection/Amplification؛ 12:45 MITM؛ 15:03 Reconnaissance؛ 15:58 Malware؛ 17:39 Social Engineering؛ 21:12 Password Attacks؛ 23:25 MFA؛ 24:34 Digital Certificates؛ 25:30 AAA؛ 27:19 Security Program؛ 31:12 Quiz.

### المسار التعليمي
يبدأ بمبادئ السرية والسلامة والتوافر، ثم يبني قاموساً للمفاهيم والتهديدات، وبعده ينتقل إلى وسائل الحماية مثل MFA والشهادات وAAA وبرنامج الأمن.

### تحليل المفاهيم
- Confidentiality: منع الاطلاع غير المصرح به على المعلومات.
- Integrity: منع التغيير غير المصرح به أو كشفه.
- Availability: إبقاء الخدمات متاحة عند الحاجة.
- Vulnerability هي نقطة ضعف، Threat مصدر أو ظرف قد يستغلها، وExploit طريقة الاستفادة من الضعف.
- DoS/DDoS يتعلقان بالتوافر؛ Spoofing انتحال هوية/عنوان/بيانات؛ MITM يقع بين طرفي الاتصال؛ Reconnaissance جمع معلومات تمهيدي.
- Malware فئة برمجيات ضارة، وSocial Engineering يستغل السلوك البشري بدلاً من ثغرة تقنية فقط.
- MFA يجمع أكثر من عامل مصادقة، والشهادات الرقمية تربط هوية بمفتاح عام، وAAA تعني Authentication/Authorization/Accounting.

### منهج الأكاديمية الآمن
تشرح الأكاديمية هذه الفئات من منظور التعرف على المؤشرات والأثر ووسائل الوقاية والتخفيف، ولا تحول شرح DoS أو Spoofing أو MITM إلى خطوات تنفيذ أو محاكاة إساءة استخدام.

### مثال توضيحي
في مؤسسة:
- MFA يقلل أثر سرقة كلمة مرور واحدة.
- Certificates تساعد في التحقق من الهوية عند إنشاء اتصال مشفر.
- AAA ينظم من يستطيع الدخول وما الذي يستطيع فعله ويسجل نشاطه.
- النسخ الاحتياطي والتكرار ومراقبة السعة تدعم Availability.

### أخطاء الفهم
- اعتبار التشفير بديلاً عن Authentication.
- الخلط بين Authentication وAuthorization.
- الاعتقاد أن Availability تعني عدم وقوع أي انقطاع مطلقاً.
- اعتبار كل اختبار أمني أو جمع معلومات هجوماً؛ السياق والتفويض مهمان.

### نتيجة التعلم
يميز المتعلم عناصر CIA ومصطلحات التهديد، ويفسر وظائف MFA والشهادات وAAA من منظور دفاعي.

---

## Day 49 — Port Security

**الفيديو:** https://www.youtube.com/watch?v=sHN3jOJIido  
**الفصول:** 00:00 الهدف من Port Security؛ 07:52 التفعيل واستعادة err-disabled؛ 15:11 Violation Modes؛ 19:30 MAC Aging/Show؛ 22:35 Sticky MAC؛ 25:29 Quiz.

### المسار التعليمي
يشرح كيف يتحكم Switch في Source MAC addresses المسموح لها على منفذ معين، ثم يعرض طرق الاستجابة للمخالفة والتعلم والتقادم.

### تحليل المفاهيم
- Port Security تُطبق على interface وتحدد عدد/هوية Source MAC المسموحة.
- Secure MAC قد تكون configured أو dynamically learned أو sticky.
- Violation modes: shutdown ينقل المنفذ إلى حالة err-disabled، restrict يسقط الحركة المخالفة ويزيد العدادات/يسجل الحدث، protect يسقط المخالفات دون نفس مستوى التنبيه.
- Aging يحدد متى يمكن إزالة secure MAC وفق الإعداد.
- Sticky learning يحول العناوين المتعلمة إلى إعدادات sticky في running config.
- يتطلب Port Security أن يكون المنفذ في وضع access أو trunk صريح بحسب البيئة، ولا يُفعّل في dynamic auto.

### مثال الفيديو والمختبر
المختبر يهيئ منافذ PCs على SW1 بحد MAC واحد ووضع Shutdown، ثم uplink على SW2 بوضع Restrict وحد أعلى أربعة عناوين مع Sticky learning، ويولد violations ليرى الفرق. مثال uplink مهم لأنه قد يرى MACs متعددة عبر المبدل الآخر.

### أخطاء الفهم
- تحديد Maximum MAC = 1 على uplink قد يقطع حركة أجهزة متعددة.
- الخلط بين protect وrestrict وshutdown.
- نسيان أن sticky secure MAC قد تظهر ضمن إعدادات running-config.
- عدم فهم سبب رفض الأمر عندما يكون switchport dynamic auto.

### نتيجة التعلم
يضبط المتعلم Port Security ويقرأ حالة المنفذ ويشرح الأثر المختلف لكل violation mode.

---

## Day 50 — DHCP Snooping

**الفيديو:** https://www.youtube.com/watch?v=qYYeg2kz1yE  
**الفصول:** 00:00 Trusted/Untrusted Ports؛ 04:25 DHCP Starvation/Poisoning؛ 09:15 DHCP Messages/Filtering؛ 12:41 Configuration/Binding Table؛ 14:54 Rate Limiting؛ 17:22 Option 82؛ 20:27 Quiz.

### المسار التعليمي
يبني على DHCP من Day39 وPort Security من Day49، ويشرح كيف يميز Switch منافذ خادم DHCP الموثوقة من منافذ العملاء غير الموثوقة.

### تحليل المفاهيم
- DHCP Snooping يراقب DHCP messages ويفلتر رسائل الخادم الواردة من منافذ غير موثوقة.
- كل المنافذ untrusted افتراضياً في الشرح، ثم يحدد المسؤول منافذ جهة الخادم أو relay كـ trusted بحسب الطوبولوجيا.
- Binding Table تربط عناوين IP وMAC وVLAN والمنفذ ووقت lease بحسب السجلات المتاحة.
- Rate Limiting يحد من عدد DHCP messages على منافذ معينة.
- Option 82 قد تضيف معلومات agent/circuit للرسالة، ويجب فهم التعامل معها بين Switches.
- حماية DHCP تتطلب فهم اتجاه الرسالة ونقطة وجود الخادم؛ تسمية المنفذ trusted بلا تخطيط قد تفتح ثغرة.

### مثال المختبر
R1 يعمل DHCP Server؛ تفعّل DHCP Snooping على SW1 وSW2 ثم تظهر مشكلة Option 82 عند مرور طلبات/رسائل DHCP عبر أكثر من Switch. قيمة المثال في فهم سلسلة الثقة، لا في حفظ خيار واحد فقط.

### أخطاء الفهم
- جعل كل المنافذ trusted.
- تفعيل الميزة عالمياً دون تمكينها على VLAN المطلوبة.
- الخلط بين DHCP Snooping وPort Security.
- افتراض أن Option 82 خطأ دائماً؛ هو metadata يمكن أن تكون مفيدة لكنها تتطلب اتساقاً في معالجة الشبكة.

### نتيجة التعلم
يفسر المتعلم trusted/untrusted وBinding Table ويشخص سبب إسقاط رسالة DHCP في سيناريو متعدد المبدلات.

---

## Day 51 — Dynamic ARP Inspection

**الفيديو:** https://www.youtube.com/watch?v=HwbTKaIvL6s  
**الفصول:** 00:00 ARP Review/Gratuitous ARP؛ 05:35 Trust States/ARP Poisoning؛ 09:02 ARP Validation؛ 11:34 DAI Configuration/Rate Limiting؛ 15:42 Optional Validation؛ 19:04 ARP ACLs/Show؛ 23:21 Quiz.

### المسار التعليمي
يعود إلى ARP من Day6 ثم يربطه بمخاطر إرسال mapping مضلل بين IP وMAC. يشرح DAI كميزة Switch تفحص ARP messages وتستفيد غالباً من DHCP Snooping Binding Database.

### تحليل المفاهيم
- DAI يفحص ARP requests/replies على منافذ Layer 2، ويقارن معلومات IP/MAC بمصدر موثوق مثل DHCP Snooping binding table.
- ARP Poisoning يعتمد على أن الأجهزة قد تقبل معلومات ARP غير صحيحة إذا لم توجد حماية/تحقق مناسب.
- Trust State يحدد على أي منفذ تقبل ARP messages دون نفس فحوص التحقق.
- Rate limiting يقلل أثر كثافة ARP messages.
- Optional validation checks تتحقق من اتساق حقول Ethernet وARP وفق إعداد المنصة.
- ARP ACL يمكن استخدامها لحالات لا يغطيها DHCP Snooping binding database مثل بعض العناوين الثابتة.

### مثال المختبر
يبدأ بتكوين DHCP Server وDHCP Snooping على المبدلات، ثم يفعّل DAI على SW2 وSW1 ويتحقق من عمل عملاء DHCP. هذا يوضح اعتماد DAI على قاعدة معلومات موثوقة؛ Packet Tracer لا يدعم كل خيارات DAI التي يعرضها جيريمي.

### أخطاء الفهم
- تفعيل DAI دون توفر Binding Database أو ARP ACL مناسبة للأجهزة الثابتة.
- الوثوق بكل المنافذ.
- الخلط بين DHCP Snooping وDAI: الأول يفحص DHCP، والثاني ARP.
- تجاهل Rate Limit على منافذ كثيفة الحركة.

### نتيجة التعلم
يشرح المتعلم كيف تستفيد DAI من معلومات موثوقة للتحقق من ARP، ويحدد ما يلزم للأجهزة ذات العناوين الثابتة.

---

## Day 52 — LAN Architectures

**الفيديو:** https://www.youtube.com/watch?v=PvyEcLhmNBk  
**الفصول:** 00:00 Network Design/Topology؛ 04:33 Two-Tier Collapsed Core؛ 10:26 Three-Tier Campus/Core؛ 14:16 Spine-Leaf؛ 18:33 SOHO؛ 21:24 Quiz.

### المسار التعليمي
ينتقل من تهيئة الأجهزة الفردية إلى تصميم بنية الشبكة على مستوى المؤسسة. يبدأ بالمصطلحات والتوبولوجيا، ثم يقارن Two-Tier وThree-Tier وSpine-Leaf، ويختم بتصميم SOHO.

### تحليل المفاهيم
- Access Layer يربط الأجهزة النهائية والمستخدمين.
- Distribution Layer يجمع الوصول ويطبق خدمات مثل السياسات والتوجيه والتجميع.
- Core Layer يوفر ربطاً سريعاً وموثوقاً بين أجزاء الشبكة في تصميم Three-Tier.
- Two-Tier/Collapsed Core يدمج وظائف Distribution وCore لتقليل التعقيد في المؤسسات الأصغر.
- Spine-Leaf يستخدم طبقتين من المبدلات في مراكز البيانات؛ Leaf يتصل بالخوادم وSpine يربط Leaf nodes، ما يوفر مسارات متوقعة بين الطبقات.
- SOHO تصميم صغير يدمج غالباً وظائف متعددة في جهاز واحد.

### مثال تعليمي
شركة لها مبنى واحد وعدد محدود من المستخدمين قد تستفيد من Collapsed Core، بينما Campus أكبر ومتعدد المباني قد يحتاج فصل الأدوار إلى Access/Distribution/Core. تصميم Spine-Leaf يناسب أنماط حركة East-West في Data Centers.

### أخطاء الفهم
- حفظ أسماء الطبقات دون معرفة وظيفتها.
- افتراض أن Three-Tier أفضل في كل حجم شبكة.
- الخلط بين Spine-Leaf وThree-Tier Campus.
- اعتبار topology قراراً جمالياً بدلاً من قرار متطلبات وتوسع وتكرار.

### نتيجة التعلم
يقارن المتعلم بين تصميمات LAN ويختار بنية مناسبة لحجم الشبكة وطبيعة حركة المرور.

---

## Day 53 — WAN Architectures

**الفيديو:** https://www.youtube.com/watch?v=BW3fQgdf4-w  
**الفصول:** 00:00 WAN Introduction؛ 07:16 Leased Lines؛ 08:51 MPLS VPNs؛ 14:44 Internet Connectivity/Redundancy؛ 18:32 Site-to-site IPsec/GRE over IPsec/DMVPN؛ 25:05 Remote Access VPN؛ 29:54 Quiz.

### المسار التعليمي
يعرف WAN ثم يقارن خيارات الربط بين المواقع، من leased lines إلى MPLS وInternet access وVPNs، ثم يميز بين اتصال الموقع بالموقع واتصال المستخدم البعيد.

### تحليل المفاهيم
- WAN تربط مواقع جغرافية متباعدة؛ لا تعني الإنترنت فقط.
- Leased Line وصلة مخصصة بين مواقع/عميل ومزود خدمة وفق عقد خدمة معين.
- MPLS VPN يتيح لمزود الخدمة إنشاء خدمات ربط منطقية لعملائه باستخدام بنية MPLS.
- Dual ISP أو أكثر قد يحسن الاعتمادية لكنه يتطلب تصميم failover/routing مناسب.
- Site-to-site VPN يربط شبكتين، أما Remote-access VPN فيربط مستخدماً بعيداً بالشبكة.
- IPsec يوفر آليات أمان وتشفير؛ GRE يوفر تغليفاً لنقل أنواع حركة، ويمكن جمع GRE over IPsec.
- DMVPN نموذج يستخدم تقنيات لربط مواقع متعددة ديناميكياً؛ في CCNA يركز المرجع على الفكرة العامة لا تفاصيل تصميم متقدمة.

### أخطاء الفهم
- اعتبار كل WAN هي Internet VPN.
- الخلط بين GRE والتشفير.
- اعتبار leased line وMPLS وVPN بدائل متطابقة.
- الاعتقاد أن وجود اتصالين من مزودين مختلفين يضمن failover دون routing/monitoring.

### نتيجة التعلم
يميز المتعلم أنواع WAN والـ VPN ويشرح الفرق بين site-to-site وremote-access وسبب استخدام redundancy.

---

## Day 54 Part 1 — Virtualization & Cloud

**الفيديو:** https://www.youtube.com/watch?v=_S3greGajJA  
**الفصول:** 00:00 Servers/VMs/Hypervisors؛ 06:06 Why Virtualize/vSwitch؛ 09:42 On-prem/Colocation/NIST Cloud؛ 12:59 Cloud Characteristics؛ 18:00 SaaS/PaaS/IaaS؛ 23:01 Deployment Models؛ 27:18 Benefits/Connectivity؛ 31:25 Quiz.

### المسار التعليمي
يربط بين Virtualization وCloud، يبدأ بالخوادم والآلات الافتراضية والـ Hypervisor، ثم ينتقل إلى نماذج استضافة الخدمات وخصائص Cloud Service Models/Deployment Models.

### تحليل المفاهيم
- VM تشغل نظام تشغيل ضيفاً فوق طبقة Virtualization، مع موارد افتراضية مثل CPU/Memory/Storage/NIC.
- Hypervisor Type 1 يعمل مباشرة على العتاد غالباً؛ Type 2 يعمل فوق Host OS.
- Virtual Switch يربط VMs بالشبكة الافتراضية أو الفيزيائية.
- On-premises يعني إدارة البنية داخل موقع المؤسسة؛ Colocation يستضيف عتاد المؤسسة في مركز بيانات طرف آخر؛ Cloud يقدم موارد عبر نموذج خدمة مرن.
- Cloud characteristics بحسب NIST تشمل on-demand self-service وbroad network access وresource pooling وrapid elasticity وmeasured service.
- SaaS يقدم تطبيقاً جاهزاً، PaaS يقدم منصة لتطوير/تشغيل التطبيقات، IaaS يقدم موارد بنية تحتية افتراضية.
- Public/Private/Hybrid/Community Cloud تصف نماذج النشر.

### مثال توضيحي
شركة تستخدم VM لخادم داخلي، ثم تستضيف موقعها على IaaS، وتستخدم البريد من SaaS. لا يقتضي ذلك أن كل خدماتها يجب أن تنتقل إلى Public Cloud.

### أخطاء الفهم
- الخلط بين Cloud وVirtualization؛ Virtualization تقنية ممكنة في Cloud لكنها ليست وحدها Cloud.
- الخلط بين SaaS/PaaS/IaaS.
- اعتبار Colocation هو نفسه Public Cloud.
- الاعتقاد أن Cloud يلغي مسؤولية الأمن والتشغيل لدى العميل.

### نتيجة التعلم
يشرح المتعلم Hypervisor وVM وvSwitch ويقارن Cloud service/deployment models.

---

## Day 54 Part 2 — Containers

**الفيديو:** https://www.youtube.com/watch?v=K731pAS22Aw  
**الفصول:** 00:00 مراجعة VMs؛ 04:39 Containers/Orchestrators/Microservices؛ 06:51 VMs vs Containers؛ 09:38 Quiz.

### تحليل المفاهيم
- Container يعبئ التطبيق واعتمادياته ويشارك عادة Kernel نظام التشغيل المضيف، بخلاف VM التي تتضمن Guest OS مستقلاً.
- Containers أخف غالباً وأسرع بدءاً، لكن العزل ونموذج الموارد يختلفان عن VM.
- Container Engine ينشئ ويشغل الحاويات.
- Microservices تقسّم التطبيق إلى خدمات أصغر مستقلة نسبياً.
- Orchestrator يدير أعداداً كبيرة من الحاويات: نشرها وتوسيعها ومراقبتها وإعادة تشغيلها.
- جيريمي يوضح أن المطلوب للـ CCNA هو الأساسيات فقط؛ لا حاجة إلى تدريب Kubernetes عميق في هذا الجزء.

### مثال تعليمي
تطبيق ويب بسيط يحتوي واجهة وAPI وقاعدة بيانات قد تُشغل مكوناته في حاويات منفصلة. Orchestrator يساعد في إدارة النسخ والموارد، لكنه لا يحول التطبيق تلقائياً إلى تصميم موثوق دون تخطيط.

### أخطاء الفهم
- اعتبار Container مجرد VM أصغر.
- نسيان أن Containers تشارك Kernel عادة.
- الخلط بين Container وMicroservice؛ الأول وحدة تشغيل/تغليف، والثاني نمط تصميم معماري.
- التوسع خارج مستوى الأساسيات المطلوب.

### نتيجة التعلم
يقارن المتعلم VM وContainer ويشرح دور Engine وOrchestrator وMicroservices.

---

## Day 54 Part 3 — VRF

**الفيديو:** https://www.youtube.com/watch?v=Ge4644KUvh4  
**الفصول:** 00:00 وظيفة VRF؛ 03:51 VRF-Lite واستخدام مزود الخدمة؛ 05:21 إعداد VRF-Lite؛ 09:16 Routing Tables/Ping؛ 13:22 Quiz.

### تحليل المفاهيم
- VRF يقسم جهاز Layer 3 واحداً إلى عدة سياقات توجيه مستقلة، لكل منها جدول توجيه منفصل.
- التشبيه الذي يقدمه جيريمي: VLANs تفصل Broadcast Domains داخل Switch؛ VRFs تفصل Routing Tables داخل Router.
- VRF-Lite يشير إلى تطبيق VRF دون كامل بنية MPLS L3VPN لدى مزود الخدمة.
- يمكن أن تستخدم VRFs مختلفة عناوين IP متداخلة دون أن تتداخل جداول التوجيه تلقائياً.
- Packet Tracer لا يدعم كل جوانب هذا التكوين، كما يوضح Jeremy أن VRF ليست مطلباً مباشراً في CCNA؛ لذلك تظهر كمادة إثراء.

### أخطاء الفهم
- اعتبار VRF هي VLAN نفسها.
- توقع أن تتبادل VRFs المسارات تلقائياً.
- الخلط بين VRF-Lite وبين MPLS VPN كامل.
- جعل هذا الدرس شرطاً أساسياً لإتمام CCNA.

### نتيجة التعلم
يشرح المتعلم لماذا توجد عدة Routing Tables على Router واحد ومتى يفيد العزل المنطقي.

---

## Day 55 — Wireless Fundamentals

**الفيديو:** https://www.youtube.com/watch?v=zuYiktLqNYQ  
**الفصول:** 00:00 Wireless LANs/802.11؛ 03:16 CSMA/CA/Regulation/Signal؛ 09:59 RF/Wi-Fi Bands؛ 13:53 Channels؛ 16:55 802.11 Standards؛ 18:44 Service Sets؛ 24:42 Distribution System/AP Modes؛ 29:29 Quiz.

### المسار التعليمي
يعطي هذا الدرس الأساس العام للشبكات اللاسلكية، ويشرح لماذا تختلف عن Ethernet السلكي، ثم يتناول RF والنطاقات والقنوات والمعايير وService Sets وأنماط AP.

### تحليل المفاهيم
- Wi-Fi مبني على IEEE 802.11، بينما Ethernet السلكي يرتبط بمعايير IEEE 802.3.
- الوسط اللاسلكي مشترك ومفتوح ضمن نطاق تغطية الراديو؛ لذا يستخدم CSMA/CA لتقليل التصادمات بدلاً من CSMA/CD الخاص ببيئات Ethernet نصف المزدوجة القديمة.
- RF يتأثر بالتردد والطاقة والمسافة والعوائق والتداخل.
- 2.4 GHz يوفر نطاق تغطية وانتشاراً جيداً نسبياً لكنه يملك قنوات أقل غير متداخلة؛ 5 GHz و6 GHz يقدمان قنوات/سعات مختلفة حسب البلد والأجهزة والتنظيم.
- اختيار القنوات غير المتداخلة يقلل التداخل المشترك القناة/القنوات المجاورة بحسب التخطيط.
- SSID اسم الشبكة اللاسلكية؛ BSS/ESS تصف نطاقات/مجموعات خدمة في البنية اللاسلكية.
- AP Modes تحدد دور نقطة الوصول في خدمة العملاء أو وظائف أخرى.

### أخطاء الفهم
- اعتبار SSID هو نفسه عنوان MAC أو BSSID.
- الاعتقاد أن كل قنوات Wi-Fi غير متداخلة.
- الخلط بين CSMA/CA وCSMA/CD.
- تجاهل الأنظمة التنظيمية المحلية عند استخدام القنوات/القدرات.

### نتيجة التعلم
يشرح المتعلم أساسيات RF و802.11 وSSID والقنوات غير المتداخلة، ويقارن الوسط اللاسلكي بالسلكي.

---

## Day 56 — Wireless Architectures

**الفيديو:** https://www.youtube.com/watch?v=uX1h0F6wpBY  
**الفصول:** 00:00 802.11 Frame؛ 05:36 Association/Message Types؛ 09:06 Autonomous APs؛ 13:27 Lightweight AP/Split-MAC/CAPWAP؛ 20:50 AP Modes؛ 24:52 Cloud APs؛ 27:22 WLC Deployment Models؛ 31:39 Quiz.

### المسار التعليمي
يبدأ من اختلاف إطار 802.11 ورسائل الانضمام عن Ethernet، ثم يقارن Autonomous وLightweight وCloud-Based APs، ويشرح وظيفة WLC وأساليب نشره.

### تحليل المفاهيم
- 802.11 Association عملية تمكن العميل من الانضمام إلى BSS بعد اكتشاف الشبكة والمصادقة وفق الإعداد.
- Autonomous AP يدير كثيراً من الوظائف محلياً على نقطة الوصول.
- Lightweight AP يعتمد على WLC لتنسيق وظائف الإدارة والتحكم وفق Split-MAC architecture.
- CAPWAP يوفر قناة اتصال/تحكم بين AP وWLC في هذه البنية.
- AP modes تحدد مهام AP مثل خدمة العملاء أو مراقبة/استطلاع وفق الدور.
- Cloud-managed AP يدير من منصة سحابية؛ يختلف عن WLC محلي لكنه يحتفظ بعناصر تحكم مركزية.

### مثال توضيحي
مؤسسة لها عشرات APs:
- Autonomous تعني إدارة الإعداد على كل AP بشكل مستقل.
- Lightweight يجعل WLC نقطة إدارة مركزية.
- Cloud-based يسمح بإدارة الأسطول عبر منصة سحابية.
المقارنة تحلل الإدارة والتوسع والتشغيل وليس فقط أسماء الأنواع.

### أخطاء الفهم
- الخلط بين SSID وWLAN interface وAP radio.
- اعتبار CAPWAP بروتوكول وصول عميل لاسلكي.
- الاعتقاد أن كل AP يحتاج WLC محلياً.
- اعتبار Association هي نفسها Authentication؛ عمليتان مرتبطتان وليستا الشيء نفسه.

### نتيجة التعلم
يميز المتعلم Autonomous/Lightweight/Cloud APs ويشرح دور WLC وCAPWAP وAssociation.

---

## Day 57 — Wireless Security

**الفيديو:** https://www.youtube.com/watch?v=wHXKo9So5y8  
**الفصول:** 00:00 Authentication/Encryption/Integrity؛ 07:11 Open Auth/WEP؛ 10:53 802.1X/EAP؛ 13:48 EAP Methods؛ 18:01 TKIP/CCMP/GCMP؛ 22:33 WPA/WPA2/WPA3؛ 27:29 Quiz.

### المسار التعليمي
يقسم الأمن اللاسلكي إلى Authentication وEncryption وIntegrity، ثم يستعرض تطور الخيارات القديمة والحديثة وطرق المصادقة المؤسسية.

### تحليل المفاهيم
- Open Authentication لا تعني أن حركة البيانات مشفرة.
- WEP قديم وغير آمن ويعرض كتاريخ/مفهوم، لا كخيار موصى به.
- 802.1X إطار تحكم بالوصول يعتمد على مصادقة EAP، وغالباً يستخدم RADIUS كخادم مصادقة في الشبكات المؤسسية.
- EAP Methods مثل PEAP وEAP-TLS تختلف في طريقة إثبات الهوية واستخدام الشهادات.
- TKIP مرتبط بجيل WPA الأقدم؛ CCMP/AES ارتبط بـ WPA2، وWPA3 يقدم تحديثات أمنية مثل SAE في النمط الشخصي.
- Integrity/Message Integrity Code تساعد على كشف التلاعب بالرسائل، وهي وظيفة مختلفة عن السرية.

### أخطاء الفهم
- اعتبار Open Authentication مرادفاً لـ WPA2-PSK.
- الخلط بين Authentication وEncryption وIntegrity.
- تقديم WEP كحل آمن.
- الاعتقاد أن WPA3 يلغي الحاجة إلى كلمات مرور جيدة أو إعدادات إدارة آمنة.

### نتيجة التعلم
يقارن المتعلم بين WPA/WPA2/WPA3 ويشرح الفرق بين المصادقة والتشفير والسلامة، ويميز مفاهيم Enterprise وPersonal على المستوى الأساسي.

---

## Day 58 — Wireless Configuration

**الفيديو:** https://www.youtube.com/watch?v=r9o6GFI87go  
**الفصول:** 00:00 Topology/Traffic؛ 07:32 Switch Configuration؛ 10:57 WLC Setup Wizard؛ 16:41 WLC GUI/Ports/Interfaces؛ 24:14 Dynamic Interfaces/WPA2-PSK WLANs؛ 33:10 Clients/AP Modes/Management/CPU ACLs؛ 39:32 Quiz.

### المسار التعليمي
بعد ثلاثة أيام من الأساسيات والعمارة والأمن، ينفذ هذا الفيديو WLAN فعلياً عبر WLC GUI. يوضح Jeremy أن بعض موضوعات الامتحان تتوقع التكوين من واجهة رسومية GUI لا CLI فقط.

### تحليل المفاهيم
- يبدأ التصميم بتحديد مسار الحركة بين AP وWLC وSwitch وRouter.
- إعداد Switch يجهز VLANs/Trunks والاتصال المادي المطلوب.
- WLC Setup Wizard يهيئ معلومات الإدارة الأولية.
- WLC ports/interfaces تربط controller بالشبكات/VLANs.
- Dynamic Interface ترتبط بـ VLAN/Subnet معينة؛ ليست هي SSID.
- WLAN تحدد الخدمة اللاسلكية وSSID وإعداد الأمن، مثل WPA2-PSK في مثال CCNA.
- العميل يتصل بالـ SSID ويصادق ثم يحصل على إعدادات IP من الشبكة المناسبة.

### مثال الفيديو
يستخدم Jeremy مختبراً مادياً جزئياً لأن المحاكاة الافتراضية وحدها لا تمثل جميع جوانب الراديو/AP. هذا مهم حتى لا تدعي الأكاديمية أن Packet Tracer يكرر كل سلوك Wi-Fi الفيزيائي.

### أخطاء الفهم
- الخلط بين WLC management interface وDynamic Interface.
- إنشاء SSID دون ربطه بواجهة/VLAN مناسبة.
- عدم مطابقة إعداد WPA2-PSK بين WLC والعميل.
- افتراض أن Packet Tracer يحاكي RF والتداخل والتغطية مثل بيئة مادية.

### نتيجة التعلم
يهيئ المتعلم WLAN باستخدام GUI ويفهم العلاقة بين WLC/AP/SSID/Dynamic Interface/VLAN والعميل.

---

## Day 59 Part 1 — Intro to Network Automation

**الفيديو:** https://www.youtube.com/watch?v=4tsBgMCPVuc  
**الفصول:** 00:00 Automation in CCNA؛ 02:07 Traditional vs Automation؛ 06:07 Data/Control/Management Planes؛ 13:08 ASIC/TCAM؛ 15:23 SDN Controller/SBI/NBI؛ 21:57 Traditional vs SDN؛ 25:25 Quiz.

### المسار التعليمي
يضع جيريمي الأتمتة ضمن Blueprint ويحدد نطاقها: المطلوب فهم المفاهيم والتمييز بينها، لا كتابة برامج أتمتة متقدمة. ثم يشرح planes وعتاد forwarding وSDN architecture.

### تحليل المفاهيم
- Traditional Networking يوزع control plane على الأجهزة، بينما يتيح SDN درجة من المركزية عبر Controller.
- Data Plane يعالج/يمرر الحزم، Control Plane يتخذ قرارات مثل بناء routing table، Management Plane يدير الجهاز والسياسات.
- ASICs تنفذ عمليات forwarding بكفاءة عتادية، وTCAM تساعد في lookup سريع لقواعد/حقول متعددة بحسب دورها.
- SDN Controller يقدم واجهات Northbound للأنظمة/التطبيقات وSouthbound للتواصل مع الأجهزة.
- Automation تقلل التهيئة المتكررة والأخطاء البشرية، لكنها تحتاج بيانات صحيحة ومراجعة وتفويضاً وتراجعاً عند الخطأ.

### أخطاء الفهم
- اعتبار SDN أن كل وظائف الشبكة تعمل على خادم واحد.
- الخلط بين Data Plane وControl Plane.
- الاعتقاد أن الأتمتة تعني إلغاء مهندس الشبكات.
- افتراض أن ASIC/TCAM أدوات برمجية فقط.

### نتيجة التعلم
يشرح المتعلم فوائد الأتمتة ويفرق بين planes ويحدد موضع Controller وواجهات APIs في بنية SDN.

---

## Day 59 Part 2 — AI & Machine Learning

**الفيديو:** عنصر مستقل في مسار Day59؛ فصوله الزمنية تحتاج مطابقة نهائية للفيديو قبل اعتمادها.  
**المفاهيم الأساسية المثبتة في فهرس Companion:** تطبيق AI/ML في Networking؛ Supervised وUnsupervised وReinforcement Learning؛ Deep Learning.

### تحليل المفاهيم
- Supervised Learning يتعلم من بيانات موسومة لإنتاج تصنيف/تنبؤ.
- Unsupervised Learning يبحث عن أنماط أو مجموعات دون labels جاهزة.
- Reinforcement Learning يتعلم سياسة عبر التفاعل مع بيئة ومكافآت/عقوبات.
- Deep Learning يستخدم شبكات عصبية متعددة الطبقات لمعالجة أنماط معقدة؛ هو مجموعة ضمن ML وليس مرادفاً لكل AI.
- تطبيقات شبكية ممكنة تشمل anomaly detection والتنبؤ بالأعطال وتحسين إدارة الموارد، مع ضرورة فهم جودة البيانات وتفسير النتائج.

### أخطاء الفهم
- استخدام AI وML وDeep Learning كمترادفات.
- افتراض أن النموذج يتنبأ دائماً بدقة أو يملك تفسيراً واضحاً.
- اعتبار قرار النموذج بديلاً عن التحقق من المهندس.
- إغفال الخصوصية وجودة البيانات والتحيز.

### نتيجة التعلم
يميز المتعلم أنواع التعلم الأساسية ويعطي مثالاً شبكياً مفهومياً لكل نوع دون الحاجة إلى تدريب نموذج برمجي.

---

## Day 60 — JSON, XML & YAML

**الفيديو:** https://www.youtube.com/watch?v=nohde2-QNJ4  
**الفصول:** 00:00 Data Serialization؛ 04:10 JSON Primitive Types؛ 08:01 Objects/Arrays؛ 15:09 XML/YAML؛ 19:06 Quiz.

### المسار التعليمي
يبدأ بسبب الحاجة إلى تمثيل البيانات بصورة معيارية بين الأنظمة، ثم يركز بشكل أكبر على JSON لأن هدف CCNA يركز على تفسير بيانات JSON، ويقارن سريعاً XML وYAML.

### تحليل المفاهيم
- Serialization يحول بنية بيانات إلى تمثيل يمكن نقله أو تخزينه ثم إعادة بنائه.
- JSON يستخدم Objects وArrays وValues مثل string/number/boolean/null.
- Object يتكون من key/value pairs؛ Array قائمة مرتبة من القيم.
- JSON لا يسمح بالتعليقات في الصيغة القياسية، ويستخدم علامات اقتباس مزدوجة للمفاتيح النصية.
- XML يستخدم tags متداخلة لتمثيل البيانات؛ YAML يعتمد على indentation وبنية مقروءة.
- الهدف في CCNA هو تفسير JSON أساسي، وليس تصميم تطبيق أو كتابة parser.

### مثال توضيحي
جهاز يرسل JSON يحتوي hostname وinterfaces وقيم status. يقرأ المتعلم:
- object رئيسي.
- string لاسم الجهاز.
- array للواجهات.
- object لكل interface.
- boolean أو string لحالة المنفذ بحسب schema.
لا ينسب هذا المثال إلى فيديو جيريمي ما لم يظهر فيه.

### أخطاء الفهم
- الخلط بين object وarray.
- التعامل مع JSON كأنه لغة برمجة.
- استخدام syntax غير صالح مثل trailing comma.
- الاعتقاد أن XML/YAML يطلبان نفس مستوى التعمق المطلوب لـ JSON في CCNA.

### نتيجة التعلم
يفسر المتعلم بنية JSON ويحدد key/value وobject/array والقيم الأساسية ويقارن تمثيل XML/YAML.

---

## Day 61 — REST APIs

**الفيديو:** https://www.youtube.com/watch?v=Luei0p-2h10  
**الفصول:** 00:00 APIs in SDN؛ 02:59 CRUD/HTTP Verbs/Requests؛ 08:19 HTTP Response Codes؛ 13:00 REST Characteristics؛ 17:38 DNA Center/Postman؛ 24:34 Quiz.

### المسار التعليمي
يبني على SDN وJSON، ويشرح كيف تتواصل البرامج عبر API، ثم يقدم CRUD وHTTP methods/status codes وخصائص REST، ويعرض مثالاً عملياً باستخدام Postman وDNA Center.

### تحليل المفاهيم
- API عقد بين برنامجين يحدد كيف يطلب أحدهما بيانات أو وظيفة من الآخر.
- REST style يستخدم موارد وHTTP methods لعمليات CRUD.
- GET للقراءة، POST لإنشاء/إرسال، PUT للتحديث الكامل أو الاستبدال، PATCH للتعديل الجزئي، DELETE للحذف بحسب API design.
- HTTP Response Codes تعطي نتيجة الطلب: 2xx نجاح، 4xx مشكلة في الطلب/التصريح، 5xx مشكلة في الخادم.
- REST APIs عادةً stateless على مستوى كل request، وتعتمد على موارد وعناوين URI.
- Postman يساعد في صياغة الطلب ورؤية headers/body/response؛ لا يجعل API آمنة تلقائياً.

### المثال
يجرب جيريمي طلب REST إلى DNA Center عبر Postman. المطلوب من المتعلم فهم HTTP method والـ endpoint وrequest/response، وليس تعلم منصة Cisco DNA Center كاملة.

### أخطاء الفهم
- الخلط بين API وREST.
- الخلط بين GET وPOST أو status code 401 و404 و500.
- افتراض أن كل API REST API.
- استخدام tokens دون حماية أو نشرها في ملفات عامة.

### نتيجة التعلم
يفسر المتعلم خصائص REST وCRUD وHTTP response codes ويقرأ طلباً واستجابة API بمستوى CCNA.

---

## Day 61 Part 2 — REST API Authentication

**الفيديو:** https://www.youtube.com/watch?v=bmqr_xpt6sc  
**الفصول:** 00:00 الحاجة إلى Authentication؛ 03:58 الطرق الأربع؛ 05:34 Basic؛ 09:59 Bearer؛ 13:10 API Key؛ 16:03 OAuth 2.0؛ 21:00 Quiz.

### تحليل المفاهيم
- Authentication تتحقق من هوية الطرف/العميل؛ Authorization تحدد ما الذي يسمح له فعله.
- Basic Authentication يرسل بيانات الاعتماد ضمن Authorization header بترميز Base64؛ Base64 ليس تشفيراً، لذلك يجب حماية الاتصال بـ HTTPS.
- Bearer Token يعني أن امتلاك الرمز يمنح صلاحيات محددة وفق النظام؛ لذلك حمايته مهمة.
- API Key يحدد التطبيق/العميل أو يطبق آلية وصول بحسب المزود؛ لا يضمن وحده صلاحيات دقيقة أو سرية.
- OAuth 2.0 إطار تفويض يتيح الوصول المحدود باستخدام tokens ونطاقات صلاحيات.
- Authentication ليست بديلاً عن TLS، وتخزين السر أو token في كود عام خطر.

### أخطاء الفهم
- اعتبار Base64 تشفيراً.
- الخلط بين المصادقة والتفويض.
- كشف API keys في GitHub.
- افتراض أن OAuth 2.0 هو كلمة مرور موحدة أو بروتوكول تشفير.

### نتيجة التعلم
يقارن المتعلم طرق المصادقة الأربع ويحدد لماذا يجب حماية tokens واستخدام HTTPS.

---

## Day 62 — Software-Defined Networking

**الفيديو:** https://www.youtube.com/watch?v=7HhWCeXDTpA  
**الفصول:** 00:00 SDN Review؛ 04:04 Cisco SD-Access؛ 05:54 Underlay/Overlay/Fabric؛ 10:31 LISP/TrustSec/VXLAN؛ 12:36 DNA Center/IBN/GUI؛ 18:59 Traditional vs DNA Center Management؛ 21:13 Quiz.

### المسار التعليمي
يراجع SDN Controller وNorthbound/Southbound APIs من Day59، ثم يطبق التصور على Cisco SD-Access ويقدم Underlay/Overlay/Fabric وDNA Center وIntent-Based Networking.

### تحليل المفاهيم
- Underlay هي شبكة النقل الأساسية التي توفر IP reachability بين عقد البنية.
- Overlay شبكة منطقية تُبنى فوق Underlay لتوفير عزل/سياسات/اتصال منطقي مستقل عن التفاصيل الفيزيائية.
- Fabric مجموعة مكونات تعمل معاً وفق معمارية SD-Access.
- VXLAN يقدم encapsulation لإنشاء شبكات Overlay Layer 2 عبر Layer 3 infrastructure.
- LISP يقدم آليات تحديد/توجيه الهوية والموقع في التصميم الذي يشرح الفيديو.
- TrustSec يضيف تصنيفاً/سياسات وصول مرتبطة بهوية أو Security Group Tags.
- DNA Center منصة إدارة/تحكم تساعد على تطبيق السياسات والأتمتة والرؤية، وIBN يعبر عن تحويل نية المؤسسة إلى سياسات قابلة للتنفيذ والتحقق.

### أخطاء الفهم
- الخلط بين Underlay وOverlay.
- الاعتقاد أن Overlay لا يحتاج إلى Underlay.
- اعتبار DNA Center هو نفسه Router أو Switch.
- محاولة حفظ LISP/VXLAN/TrustSec دون فهم الأدوار العامة.

### نتيجة التعلم
يشرح المتعلم الطبقات العامة لـ SD-Access ويفرق Underlay/Overlay/Fabric ويحدد دور DNA Center.

---

## Day 63 Part 1 — Ansible, Puppet & Chef

**الفيديو:** https://www.youtube.com/watch?v=Kog9gHTjALI  
**الفصول:** 00:00 Configuration Drift؛ 04:13 Provisioning/Templates/Variables؛ 06:04 Configuration Management؛ 07:55 Ansible؛ 10:51 Puppet؛ 13:02 Chef؛ 15:28 Quiz.

### المسار التعليمي
يبدأ بمشكلة اختلاف إعدادات الأجهزة مع الوقت، ثم يقدم Configuration Management ويقارن أدوات Ansible وPuppet وChef.

### تحليل المفاهيم
- Configuration Drift يحدث عندما تختلف إعدادات الأجهزة عن الحالة المعتمدة بسبب تغييرات يدوية أو تحديثات غير متزامنة.
- Configuration Management يهدف إلى الحفاظ على حالة مرغوبة معروفة ومتكررة.
- Ansible غالباً agentless ويستخدم SSH وPlaybooks بصيغة YAML في حالات شائعة.
- Puppet وChef يستخدمان نماذج/مكونات مختلفة لإدارة الحالة، وقد يعتمدان على Agents وعمليات pull حسب التصميم.
- Templates وVariables تساعد على إعادة استخدام ملفات الإعداد دون تكرار القيم يدوياً.
- لا ينبغي تصوير الأدوات الثلاث كأنها متطابقة أو أن كل بيئة تستخدم النمط نفسه.

### أخطاء الفهم
- الخلط بين Configuration Management وInfrastructure Provisioning.
- الاعتقاد أن agentless يعني عدم وجود أي متطلبات اتصال أو صلاحيات.
- افتراض أن Playbook مجرد Script تسلسلي دون نموذج إدارة الحالة.
- الإفراط في تعليم لغة أداة بعينها خارج مستوى CCNA.

### نتيجة التعلم
يقارن المتعلم قدرات Configuration Management ويشرح مشكلة Configuration Drift والاختلاف العام بين الأدوات.

---

## Day 63 Part 2 — Terraform

**الفيديو:** وحدة مستقلة في المسار؛ الفصول الزمنية النهائية تحتاج مطابقة مباشرة للفيديو قبل إغلاق سجل التوقيت.  
**المفاهيم التي يجب أن يغطيها المرجع:** Infrastructure as Code؛ Terraform Core؛ HCL؛ Providers؛ State File؛ Workflow؛ Provisioning مقابل Configuration Management؛ Mutable/Immutable Infrastructure.

### تحليل المفاهيم
- Infrastructure as Code تمثّل البنية التحتية بتعريفات قابلة للمراجعة والإصدار.
- Terraform يقرأ Configuration ويستخدم Providers للتواصل مع منصات/خدمات لإنشاء وإدارة الموارد.
- HCL لغة وصفية تستخدم لكتابة تكوين Terraform.
- State File يربط التكوين بالموارد الفعلية التي يديرها Terraform؛ يجب حمايته وفهم دوره في التغييرات.
- Workflow المعتاد: Write ثم Plan ثم Apply، ويجب مراجعة الخطة قبل تطبيق تغييرات فعلية.
- Provisioning ينشئ موارد البنية التحتية؛ Configuration Management يهيئ الأنظمة/الخدمات الموجودة.
- Mutable Infrastructure تعدّل المورد الموجود؛ Immutable Infrastructure تستبدل النسخة بمورد/صورة جديدة وفق نهج النشر.

### أخطاء الفهم
- اعتبار Terraform أداة إدارة إعدادات IOS مثل Ansible.
- تجاهل أهمية State File.
- تطبيق خطة دون مراجعتها.
- الخلط بين HCL وJSON.

### نتيجة التعلم
يشرح المتعلم وظيفة Terraform ومكونات workflow ويفرق Provisioning عن Configuration Management.

---

## العلاقة بين الدفعة الثالثة وما سبق

- Day36–43 تحول الشبكة من مجرد إعداد وربط إلى التشغيل والمراقبة والخدمات.
- Day44–47 يضيف NAT وإدارة جودة الخدمة إلى الشبكة التي جرى توجيهها وربطها.
- Day48–51 يطبق مبادئ الأمن على Layer 2 وDHCP وARP.
- Day52–54 ينقل زاوية التفكير من الجهاز الواحد إلى تصميم المؤسسة وWAN والسحابة والافتراضية.
- Day55–58 يوسع الشبكة إلى WLAN وWLC والأمن اللاسلكي والتكوين عبر GUI.
- Day59–63 يقدم أتمتة الشبكات والبيانات والواجهات البرمجية وSDN وأدوات إدارة البنية.

## حالات التحليل في هذه الدفعة

| الوحدة | الحالة |
|---|---|
| Day 36–43 | analysis-drafted |
| Day 44–47 | analysis-drafted |
| Day 48–51 | analysis-drafted |
| Day 52–54 Part 1/2/3 | analysis-drafted |
| Day 55–58 | analysis-drafted |
| Day 59–63 + Extras | analysis-drafted |

لا يعلن أي فيديو content-analyzed قبل فحص الفيديو الكامل وأمثلته وأوامره/مخرجاته. لا يعلن academy-ready قبل إعداد المرجع العربي والأسئلة والإجابات والروابط الزمنية.

## مصادر الفصول والتحليل

- Day 59 Part 2 AI & Machine Learning — https://www.youtube.com/watch?v=Fn_kAv35W5A
- Day 63 Part 2 Terraform — https://www.youtube.com/watch?v=VAwUaffejWU

- Day 36 CDP/LLDP: https://ccna-study-guide.vercel.app/course/jitl/72
- Day 37 NTP: https://ccna-study-guide.vercel.app/course/jitl/74
- Day 38 DNS: https://ccna-study-guide.vercel.app/course/jitl/76
- Day 39 DHCP: https://ccna-study-guide.vercel.app/course/jitl/78
- Day 40 SNMP: https://ccna-study-guide.vercel.app/course/jitl/80
- Day 41 Syslog: https://ccna-study-guide.vercel.app/course/jitl/82
- Day 42 SSH: https://ccna-study-guide.vercel.app/course/jitl/84
- Day 43 FTP/TFTP: https://ccna-study-guide.vercel.app/course/jitl/86
- Day 44 NAT: https://ccna-study-guide.vercel.app/course/jitl/88
- Day 45 NAT Part 2: https://ccna-study-guide.vercel.app/course/jitl/90
- Day 46 QoS Part 1: https://ccna-study-guide.vercel.app/course/jitl/92
- Day 47 QoS Part 2: https://ccna-study-guide.vercel.app/course/jitl/94
- Day 48 Security Fundamentals: https://ccna-study-guide.vercel.app/course/jitl/96
- Day 49 Port Security: https://ccna-study-guide.vercel.app/course/jitl/98
- Day 50 DHCP Snooping: https://ccna-study-guide.vercel.app/course/jitl/100
- Day 51 DAI: https://ccna-study-guide.vercel.app/course/jitl/102
- Day 52 LAN Architectures: https://ccna-study-guide.vercel.app/course/jitl/104
- Day 53 WAN Architectures: https://ccna-study-guide.vercel.app/course/jitl/106
- Day 54 Part 1 Virtualization/Cloud: https://ccna-study-guide.vercel.app/course/jitl/108
- Day 54 Part 2 Containers: https://ccna-study-guide.vercel.app/course/jitl/109
- Day 54 Part 3 VRF: https://ccna-study-guide.vercel.app/course/jitl/110
- Day 55 Wireless Fundamentals: https://ccna-study-guide.vercel.app/course/jitl/112
- Day 56 Wireless Architectures: https://ccna-study-guide.vercel.app/course/jitl/113
- Day 57 Wireless Security: https://ccna-study-guide.vercel.app/course/jitl/114
- Day 58 Wireless Configuration: https://ccna-study-guide.vercel.app/course/jitl/115
- Day 59 Part 1 Automation: https://ccna-study-guide.vercel.app/course/jitl/117
- Day 61 REST APIs: https://ccna-study-guide.vercel.app/course/jitl/120
- Day 61 Part 2 REST API Authentication: https://ccna-study-guide.vercel.app/course/jitl/121
- Day 62 SDN: https://ccna-study-guide.vercel.app/course/jitl/122
- Day 63 Part 1 Ansible/Puppet/Chef: https://ccna-study-guide.vercel.app/course/jitl/123

**المراجع الأعلى ترتيباً:** صفحة الدورة الرسمية https://courses.jeremysitlab.com/p/ccna، وقائمة YouTube المرتبطة بها https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ.  
**المصدر المساعد للفصول المتزامنة:** CCNA Study Companion https://ccna-study-guide.vercel.app/course/jitl (مستقل وغير رسمي).
