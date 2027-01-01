
# دراسة تطبيقية معمقة — مختبرات TCP/UDP وIPv6 وACL: Day 30–35

**الدورة:** Jeremy's IT Lab — CCNA 200-301 v1.1  
**مصدر ترتيب المنهج والمدد الرسمية:** https://courses.jeremysitlab.com/p/ccna  
**مصدر الفصول والنص المتزامن:** CCNA Study Companion (فهرس مستقل غير رسمي).  
**الحالة:** analysis-drafted؛ يجب مطابقة الأوامر والعناوين النهائية مع ملفات المختبر والفيديو الكامل قبل إخراج PDF المعتمد.

---

## 1. Day 30 — Wireshark Demo (TCP & UDP)

**الفيديو:** https://www.youtube.com/watch?v=pJKFahkqMU8  
**مدة صفحة الدورة:** 8:46

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | Wireshark والتقاط الحركة مباشرة |
| 03:55 | تحليل اتصال TCP (HTTPS) |
| 08:08 | تحليل UDP (DNS) والواجب |

### لماذا هذا المختبر بعد TCP/UDP؟
المحاضرة Day30 قدمت وظائف طبقة النقل والمنافذ وخصائص TCP وUDP. المختبر ينقلها إلى packet capture كي يرى الطالب البروتوكول والحقول في حزم حقيقية بدلاً من حفظها فقط.

### التسلسل العملي
1. يبدأ الالتقاط على واجهة الشبكة المناسبة.
2. يولد حركة شبكة مرتبطة بالسيناريو.
3. يختار Packet من قائمة Wireshark.
4. يفتح Packet Details ليرى Ethernet ثم IP ثم TCP أو UDP.
5. يركز على TCP handshake أو DNS request/response بحسب الفصل.
6. يربط Port Numbers بالتطبيق الذي يولد الحركة.

### تحليل المثال الأول — TCP/HTTPS
- يتتبع الطالب بداية الاتصال باستخدام SYN ثم SYN-ACK ثم ACK.
- يلاحظ Source Port وDestination Port.
- يربط TCP reliability وsequencing بالاتصال، ويفصل ذلك عن تشفير HTTPS الذي توفره TLS وليس TCP وحده.
- لا يفترض أن كل تفاصيل TLS ظاهرة في Packet Capture؛ يعتمد ذلك على موضع الالتقاط ونسخة البروتوكول والبيانات المتاحة.

### تحليل المثال الثاني — UDP/DNS
- يلاحظ أن DNS Query في المثال يستخدم UDP.
- يقرأ Source/Destination Ports وDNS message fields.
- يميز DNS transaction عن TCP connection؛ UDP لا ينشئ handshake TCP.
- بعض عمليات DNS قد تستخدم TCP أيضاً في حالات معينة؛ المثال لا يعني أن DNS محصور في UDP.

### أخطاء الفهم
1. اعتبار TCP هو الذي يوفر التشفير.
2. اعتبار UDP غير قادر على نقل تطبيقات موثوقة مطلقاً.
3. الخلط بين DNS Query وبين TCP handshake.
4. عدم قراءة طبقات Packet Details بالترتيب.
5. الاعتقاد أن كل Packet capture تعرض محتوى التطبيق بصيغة مقروءة.

### معيار الإتقان
يستطيع المتعلم تحديد بروتوكول النقل، والمنافذ، وحقول TCP/UDP، ويشرح الفرق بين اتصال TCP واستعلام DNS عبر UDP.

---

## 2. Day 31 — Configuring IPv6 (Part 1) Lab

**الفيديو:** https://www.youtube.com/watch?v=BdsIahtrWIA  
**مدة صفحة الدورة:** 6:47

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | إعداد Dual Stack |
| 02:10 | إعداد IPv6 على R1 وأجهزة PC |
| 04:47 | اختبار الاتصال وتفعيل IPv6 Routing |
| 07:22 | معاينة IPv6 NetSim |

### هدف المختبر
تطبيق IPv4 وIPv6 في الشبكة نفسها (Dual Stack)، وفهم أن تهيئة عنوان IPv6 على الواجهة لا تفعّل توجيه IPv6 تلقائياً على الراوتر.

### مراحل المثال
**A. تهيئة IPv6 على R1**
- يضبط IPv6 address على الواجهات المطلوبة.
- يراعي Prefix Length.
- يتحقق من حالة الواجهة والعنوان.

**B. تهيئة أجهزة PC**
- يضيف عناوين IPv6 المطلوبة وفق الشبكة.
- يراجع Default Gateway/Link-Local Router information بحسب طريقة إعداد المختبر.
- يختبر الاتصال المحلي ثم الاتصال عبر Router.

**C. تفعيل IPv6 Routing**
- يوضح المختبر أن الراوتر يحتاج إلى تفعيل IPv6 routing حتى يمرر الحزم بين واجهاته.
- بعد التفعيل يعيد الاختبار ويتأكد من انتقال الحزم بين الشبكات.

### أخطاء الفهم
1. الاعتقاد أن وجود IPv6 address على R1 يعني أنه يوجه IPv6 تلقائياً.
2. إدخال Prefix Length خاطئ.
3. استخدام عنوان من Prefix غير متصل بواجهة الشبكة.
4. الخلط بين IPv6 address وDefault Router.
5. الاعتماد على Ping محلي واحد لإثبات صحة Dual Stack كاملاً.

### معيار الإتقان
يثبت الطالب صحة العناوين والـ Prefixes، ويفسر دور IPv6 routing، ويختبر الاتصال بين شبكتين IPv6.

---

## 3. Day 32 — Configuring IPv6 (Part 2) Lab

**الفيديو:** https://www.youtube.com/watch?v=Zfhpd7dl6QI  
**مدة صفحة الدورة:** 8:42

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | عناوين EUI-64 على R1 وR2 |
| 04:22 | عنونة الأجهزة وipv6 enable |
| 06:44 | IPv6 Static Routes مع Link-Local Next Hops |
| 09:27 | معاينة RIPng في NetSim |

### المفاهيم التي يطبقها المختبر
- توليد Interface ID وفق Modified EUI-64 من MAC Address.
- استخدام Link-Local Address على واجهات IPv6.
- إعداد IPv6 Static Routes.
- استخدام Link-Local Next Hop مع تحديد واجهة الخروج عند الحاجة.

### تحليل EUI-64
1. يقرأ الطالب MAC Address.
2. يقسمه إلى الجزأين المناسبين.
3. يدخل FFFE في المنتصف.
4. يقلب Universal/Local bit وفق طريقة Modified EUI-64.
5. يدمج Interface ID مع IPv6 Prefix.

لا تختلق الأكاديمية MAC address مثالياً من عندها على أنه الرقم الذي استخدمه Jeremy؛ تستخدم MAC الذي يظهر في الفيديو أو ملف المختبر، ويمكنها إضافة مثال مستقل مع وسمه كتدريب إضافي.

### تحليل Link-Local Next Hop
عناوين Link-Local ليست قابلة للتوجيه عبر الشبكات مثل Global Unicast، ولذلك عند استخدامها في Static Route يجب أن يعرف الراوتر الواجهة التي يوجد عليها الجار. يجب شرح لماذا لا تكفي كتابة Link-Local Next Hop مجردة في بعض أنظمة/صيغ الإعداد.

### أخطاء الفهم
1. نسيان تعديل U/L bit في EUI-64.
2. الخلط بين Prefix وInterface ID.
3. استخدام Link-Local كأنه عنوان عالمي.
4. نسيان تحديد Exit Interface عند استخدام Link-Local Next Hop.
5. افتراض أن EUI-64 هي الطريقة الوحيدة لتكوين IPv6 Interface ID.

### معيار الإتقان
ينشئ الطالب EUI-64 من MAC صحيح، ويميز Link-Local عن Global Unicast، ويهيئ Static Route مع Next Hop مناسب.

---

## 4. Day 33 — Configuring IPv6 (Part 3) Lab

**الفيديو:** https://www.youtube.com/watch?v=WSBEVFANMmc  
**مدة صفحة الدورة:** 10:08

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | تفعيل IPv6 Routing وSLAAC على أجهزة PC |
| 03:34 | Main وFloating IPv6 Static Routes |
| 08:49 | اختبار المسار والتحول إلى المسار الاحتياطي |
| 10:45 | معاينة RIPng مع Loopbacks |

### تحليل المثال — SLAAC
- يفعّل Router IPv6 routing.
- يعلن Prefix ومعلومات الشبكة باستخدام Router Advertisement وفق الإعداد.
- ينشئ PC عنوانه ذاتياً من المعلومات التي يستقبلها.
- يجري DAD للتحقق من عدم وجود عنوان مكرر.
- يختبر الوصول إلى الشبكات الأخرى.

**الفكرة المهمة:** SLAAC لا يعني أن المضيف يختار Prefix من فراغ؛ يعتمد على معلومات Router Advertisement، كما أن اكتشاف Default Router مرتبط بآليات IPv6 Neighbor Discovery.

### تحليل Static/Floating Routes
- يجهز مساراً رئيسياً ومساراً احتياطياً.
- يقرأ Administrative Distance أو أفضلية المسارات وفق المثال.
- يختبر بقاء المسار الرئيسي ثم يحاكي فشله.
- يلاحظ دخول المسار الاحتياطي إلى جدول التوجيه.

لا ينبغي الاكتفاء بعبارة “المسار الاحتياطي يعمل”: يجب أن يشرح المتعلم لماذا لم يكن المسار الاحتياطي مستخدماً قبل فشل الأساسي، وما الذي تغير في Routing Table بعد الفشل.

### أخطاء الفهم
1. الخلط بين SLAAC وDHCPv6.
2. نسيان DAD.
3. افتراض أن إعلان Prefix وحده يفسر كل إعدادات المضيف.
4. الخلط بين Static Route أساسي وFloating Route.
5. اختبار الاتصال في اتجاه واحد فقط.

### معيار الإتقان
يشرح الطالب خطوات SLAAC، ويقرأ المسارات الثابتة والرئيسية والاحتياطية، ويثبت التحول بعد فشل المسار الأساسي.

---

## 5. Day 34 — Standard ACLs Lab

**الفيديو:** https://www.youtube.com/watch?v=sJ8PXmiAkvs  
**مدة صفحة الدورة:** 12:19

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | مقدمة وتهيئة OSPF للاتصال الكامل |
| 03:54 | Standard Named ACLs على R2 |
| 09:39 | Standard Numbered ACLs على R1 |
| 12:45 | معاينة NetSim |

### لماذا يبدأ المختبر بـ OSPF؟
قبل تطبيق ACL، يهيئ Jeremy الاتصال الكامل بين الشبكات عبر OSPF. هذا يعزل المشكلة: إذا كان الاتصال يعمل قبل ACL ثم توقف وفق السياسة بعد ACL، يمكن ربط النتيجة بالقائمة بدلاً من الخلط بينها وبين خلل توجيه سابق.

### تحليل المثال
- يجهز OSPF حتى تكون الشبكات متصلة.
- يطبق Standard Named ACL على R2.
- يطبق Standard Numbered ACL على R1.
- يختبر السلوك ويقرأ أثر القائمة.

### المفاهيم الأساسية
- Standard ACL تركز في هذا المستوى على Source IPv4 Address.
- ACEs تعالج من أعلى إلى أسفل، وأول تطابق يحدد القرار.
- توجد Implicit Deny في نهاية ACL.
- مكان تطبيق ACL واتجاهها مهمان؛ Standard ACL لا تميز الوجهة بنفس دقة Extended ACL، لذلك قد يؤثر placement على وجهات أخرى.
- Named/Numbered ACL هما شكلان لإدارة القائمة، وليس نوعين مختلفين من filtering logic الأساسي.

### أخطاء الفهم
1. نسيان Implicit Deny.
2. إضافة Permit/Deny بترتيب غير صحيح.
3. وضع Standard ACL في مكان يقطع مصادر عن وجهات غير مقصودة.
4. الخلط بين Source Address وDestination Address.
5. تشخيص فشل الاتصال على أنه ACL دون التحقق من OSPF أولاً.

### معيار الإتقان
يكتب الطالب Named وNumbered Standard ACL، ويشرح First Match وImplicit Deny وplacement/inbound/outbound، ويثبت الاتصال قبل وبعد تطبيق السياسة.

---

## 6. Day 35 — Extended ACLs Lab

**الفيديو:** https://www.youtube.com/watch?v=1cuMzWBrEYs  
**مدة صفحة الدورة:** 8:28

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | متطلبات المختبر والتحقق من DNS |
| 03:36 | ACL 100 لحجب DNS من 172.16.1.0/24 |
| 05:40 | ACL 101 لحجب وصول PC1 إلى Web Server |
| 09:04 | معاينة Extended ACL في NetSim |

### لماذا هذا مثال جيد على Extended ACL؟
لأن السياسة لا تعتمد على عنوان المصدر وحده؛ بل تحدد خدمة ووجهة. في المثال يحجب Jeremy DNS عن شبكة مصدر محددة، ثم يمنع PC1 من الوصول إلى خادم ويب. هذا يوضح الفرق العملي بين Standard ACL وExtended ACL.

### تحليل المثال الأول — DNS
- يتحقق من أن DNS يعمل في الحالة الأساسية.
- يحدد شبكة المصدر 172.16.1.0/24.
- ينشئ قاعدة Extended ACL تطابق حركة DNS.
- يطبق القائمة في اتجاه ومكان مناسبين وفق الطوبولوجيا.
- يعيد اختبار name resolution لتأكيد أثر السياسة.

### تحليل المثال الثاني — Web Server
- يحدد PC1 وخادم الويب المقصود.
- يكتب قاعدة تطابق Source وDestination والبروتوكول/المنفذ المناسب.
- يطبق السياسة.
- يختبر وصول PC1 إلى الخدمة ثم يقارن النتيجة بأجهزة/مصادر أخرى مسموح لها.

### مفاهيم يجب ربطها
- Extended ACL يمكنها مطابقة Protocol وSource/Destination IP وTCP/UDP ports وفق نوع ACE.
- ترتيب ACEs مهم بسبب First Match وImplicit Deny.
- Standard ACL تركز على Source Address؛ Extended ACL تقدم حقول مطابقة أكثر دقة.
- ACL ليست Stateful Firewall؛ لا تحتفظ بحالة جلسة TCP بالطريقة نفسها.

### أخطاء الفهم
1. عكس Source وDestination.
2. اختيار بروتوكول/منفذ خاطئ.
3. وضع ACL باتجاه غير مناسب.
4. إضافة Permit عام قبل Deny مخصص.
5. اختبار Ping فقط بينما سياسة ACL تخص DNS أو HTTP؛ يجب اختبار الخدمة المقصودة.
6. اعتبار ACL التي تستخدم NAT/Management ACL هي نفسها ACL التي تحكم حركة المرور على Interface دون فهم السياق.

### معيار الإتقان
يصمم الطالب Extended ACL لتصفية خدمة محددة، ويختبر DNS وWeb separately، ويقرأ الأثر وفق القاعدة التي تطابقت مع الحزمة.

---

## 7. العلاقة بين المختبرات الستة

| اليوم | ما يضيفه |
|---|---|
| Day30 | يرى TCP/UDP وPorts في Wireshark |
| Day31 | يهيئ IPv6 Dual Stack |
| Day32 | يطبق EUI-64 وLink-Local Static Next Hops |
| Day33 | يطبق SLAAC وFloating IPv6 Routes |
| Day34 | يطبق Standard ACL ويعزل أثرها عن خلل Routing |
| Day35 | يطبق Extended ACL على خدمات DNS وWeb |

## 8. قائمة تحقق موحدة

قبل إعلان أي مختبر مكتمل:
- ثبت أن الشبكة تعمل قبل التغيير المطلوب.
- سجل عناوين الأجهزة والواجهات والـ prefixes كما تظهر في الفيديو.
- سجل الأمر ووضع CLI الذي ينفذ فيه.
- اشرح لماذا اختير هذا الأمر.
- احفظ المخرج الذي يثبت نجاح الخطوة.
- اختبر النتيجة المحددة (DNS/HTTP/Ping/IPv6 route) وليس اختباراً عاماً فقط.
- وضح ما إذا كان النشاط Packet Tracer أو Wireshark أو NetSim.
- افصل الأمثلة التي تضيفها الأكاديمية عن أمثلة Jeremy.

## 9. المصادر
- Jeremy Day30 Wireshark Lab: https://www.youtube.com/watch?v=pJKFahkqMU8
- Companion Day30 Lab (secondary): https://ccna-study-guide.vercel.app/course/jitl/61
- Jeremy Day31 IPv6 Part1 Lab: https://www.youtube.com/watch?v=BdsIahtrWIA
- Companion Day31 Lab (secondary): https://ccna-study-guide.vercel.app/course/jitl/63
- Jeremy Day32 IPv6 Part2 Lab: https://www.youtube.com/watch?v=Zfhpd7dl6QI
- Companion Day32 Lab (secondary): https://ccna-study-guide.vercel.app/course/jitl/65
- Jeremy Day33 IPv6 Part3 Lab: https://www.youtube.com/watch?v=WSBEVFANMmc
- Companion Day33 Lab (secondary): https://ccna-study-guide.vercel.app/course/jitl/67
- Jeremy Day34 Standard ACL Lab: https://www.youtube.com/watch?v=sJ8PXmiAkvs
- Companion Day34 Lab (secondary): https://ccna-study-guide.vercel.app/course/jitl/69
- Jeremy Day35 Extended ACL Lab: https://www.youtube.com/watch?v=1cuMzWBrEYs
- Companion Day35 Lab (secondary): https://ccna-study-guide.vercel.app/course/jitl/71
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
