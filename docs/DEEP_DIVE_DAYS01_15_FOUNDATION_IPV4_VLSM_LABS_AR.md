
# دراسة تطبيقية معمقة — مختبرات تأسيس الشبكات وIPv4 وVLSM: Day 1–15

**الدورة:** Jeremy's IT Lab — CCNA 200-301 v1.1  
**المصدر الأعلى للترتيب والمدد:** https://courses.jeremysitlab.com/p/ccna  
**مصدر فصول/نصوص مساعد:** CCNA Study Companion (غير رسمي).  
**الحالة:** analysis-drafted. هذا الملف يميز بين فصول منشورة فعلياً، وتقسيمات Companion، ومحتوى يحتاج مراجعة الفيديو قبل إنشاء Chapters نهائية.

---

## 1. Day 1 — Introduction to Packet Tracer Lab

**الفيديو:** https://www.youtube.com/watch?v=a1Im6GYaSno  
**مدة الدورة الرسمية:** 12:25

### الفصول المتاحة
| التوقيت | النشاط |
|---|---|
| 00:00 | مقدمة Packet Tracer والحصول على البرنامج |
| 04:43 | ملفات المختبر وتهيئة البرنامج |
| 07:47 | بناء شبكة Day 1 |

### التحليل
- الهدف هو تعرّف بيئة Packet Tracer قبل بناء طوبولوجيا معقدة.
- يتعلم الطالب إضافة الأجهزة، اختيار الوصلات، وتوصيل المنافذ.
- يربط المختبر بين أسماء الأجهزة وأنواعها التي عرفها في محاضرة Network Devices وبين تمثيلها في محاكاة.
- يجب التمييز بين المحاكاة وبين الأجهزة الفعلية؛ Packet Tracer يحاكي كثيراً من سلوك Cisco IOS لكنه لا يدعم كل ميزة أو كل نتيجة كما في العتاد الحقيقي.

### أخطاء شائعة
1. اختيار نوع كابل/منفذ لا يتوافق مع الأجهزة في سيناريو المحاكاة.
2. توصيل المنفذ الخطأ على الجهاز.
3. الاعتقاد أن ظهور الخط الأخضر وحده يعني أن إعداد IP أو التوجيه مكتمل.
4. عدم حفظ ملف Packet Tracer باسم واضح قبل إغلاقه.

### معيار الإتقان
ينشئ الطالب شبكة صغيرة من أجهزة وسويتشات/راوترات، يحفظ ملف المشروع، ويستطيع التمييز بين Physical/Logical views وأدوات Simulation.

---

## 2. Day 2 — Connecting Devices Lab

**الفيديو:** https://www.youtube.com/watch?v=K6Qt23sY68Y  
**مدة الدورة الرسمية:** 4:59

### الفصول المتاحة
| التوقيت | النشاط |
|---|---|
| 00:00 | إعداد المختبر والافتراضات |
| 00:50 | توصيل Hosts وSwitches |
| 02:51 | توصيل Routers باستخدام Copper/Fiber |

### التحليل
- ينقل المختبر فهم Interfaces and Cables إلى توصيل فعلي داخل Packet Tracer.
- يميز بين توصيل PC إلى Switch وبين توصيل Router إلى Router، ويجعل المتعلم يختار الواجهة والوسط المناسب.
- يربط الواجهة الفيزيائية بالـ link state؛ لا يعني نجاح التوصيل أن عناوين IP أو routing اكتملت.

### ما يجب أن يثبته الطالب
- يختار نوع جهاز/واجهة صحيحاً.
- يحدد الطرفين على الكابل.
- يميز Copper عن Fiber بحسب نوع الواجهة.
- يقرأ حالة الرابط ويعرف أن إعداد IP سيأتي في دروس لاحقة.

### أخطاء شائعة
1. توصيل كابل إلى منفذ غير مناسب.
2. الخلط بين اختيار نوع الكابل وبين اختيار سرعة الواجهة.
3. اعتبار الاتصال الفيزيائي دليلاً على نجاح الاتصال المنطقي.

---

## 3. Day 3 — OSI Model Lab

**الفيديو:** https://www.youtube.com/watch?v=7nmYoL0t2tU  
**مدة الدورة الرسمية:** 7:33

### حالة الفصول
يظهر المختبر في صفحة الدورة الرسمية، لكن الفصل الزمني لكل نشاط لم يُثبت بعد في الوصف الأصلي المتاح هنا. لا تُنشأ timestamps تخمينية.

### التحليل التعليمي
- يربط المختبر بين OSI/TCP-IP في المحاضرة وبين حركة البيانات بين الأجهزة.
- يجب أن يطلب من الطالب تحديد أي معلومات تنتمي إلى Ethernet/Network/Transport/Application عند فحص حركة الاتصال.
- يفرق بين Layer 2 switching وLayer 3 routing وLayer 4 ports وApplication data.
- أي نشاط يضيفه Companion أو CCNA Academy لا يوصف على أنه Chapter رسمي من فيديو Jeremy ما لم يثبت توقيته.

### معيار الإتقان
يشرح الطالب كيف يمكن تتبع اتصال واحد عبر طبقات مختلفة، ويحدد أمثلة للعنوان الفيزيائي والمنطقي والمنفذ وبيانات التطبيق.

---

## 4. Day 4 — Basic Device Security Lab

**الفيديو:** https://www.youtube.com/watch?v=SDocmq1c05s  
**مدة الدورة الرسمية:** 9:48

### الفصول كما تظهر في وصف Jeremy
| التوقيت | الفصل |
|---|---|
| 00:00 | Introduction |
| 00:22 | Lab Start |
| 01:08 | Step 1 |
| 03:48 | Step 2 |
| 04:25 | Step 3 |
| 05:13 | Step 4 |
| 06:06 | Step 5 |
| 06:28 | Step 6 |
| 07:49 | Step 7 |
| 08:14 | Step 8 |
| 08:50 | Step 9 |
| 09:12 | Step 10 |

### ما هو مؤكد؟
وصف Jeremy يذكر أن المختبر يطبق Basic Device Security باستخدام Cisco IOS CLI، ويتناول enable password وenable secret. عناوين الخطوات 1–10 لا تظهر مسماة في الوصف؛ لا يجوز تخمين أن كل خطوة تتعلق بأمر معين دون مراجعة المقطع.

### تحليل المفاهيم
- يربط المختبر بين Privileged EXEC من Day4 lecture وبين حماية الوصول إلى وضع الإدارة.
- enable password وenable secret ليسا متساويين في طريقة تخزينهما/حمايتهما.
- يجب شرح أهمية حماية console/VTY وضرورة حفظ الإعدادات.
- لا تخلط حماية privileged EXEC وحدها مع تأمين كل واجهات الإدارة والخدمات.

### معيار الإتقان
يستطيع الطالب تفسير الفرق بين كلمة مرور الدخول إلى privileged EXEC وبين إعدادات الحساب/الخطوط الأخرى، ويقرأ الإعدادات بعد التنفيذ.

---

## 5. Day 6 — Analyzing Ethernet Switching Lab

**الفيديو:** https://www.youtube.com/watch?v=Ig0dSaOQDI8  
**مدة الدورة الرسمية:** 10:06

### الفصول
التقسيم التفصيلي يحتاج مطابقة وصف YouTube الحالي؛ لا يُعرض توقيت غير متحقق على أنه Chapter رسمي.

### التحليل
هذا المختبر يوصل بين Ethernet switching وARP وPing:
- يتوقع الطالب ما الذي يحدث عند إرسال ping بين أجهزة داخل LAN.
- يستخدم Simulation Mode لرؤية ARP Request/Reply وICMP.
- يفحص MAC address table على Switch.
- يربط تعلم Source MAC بقرار Forwarding/Flooding.

### النموذج التعليمي
1. تأكد من إعداد IP على أجهزة PC بحسب الطوبولوجيا.
2. امسح/تحقق من ARP cache إن كان سيناريو المختبر يتطلب مشاهدة ARP من البداية.
3. أرسل Ping.
4. انتقل إلى Simulation Mode وافحص تسلسل ARP ثم ICMP.
5. افحص جدول MAC على Switch بعد مرور الإطارات.
6. قارن ما يظهر في ARP table على PC بما يظهر في MAC address table على Switch.

### أخطاء شائعة
- الخلط بين ARP table وSwitch MAC table.
- الاعتقاد أن Switch يتعلم Destination MAC بدلاً من Source MAC.
- افتراض أن أول Ping لا يتأثر بـ ARP resolution.
- قراءة حركة Simulation دون ربط كل PDU بطبقته.

---

## 6. Day 8 — Configuring IPv4 Addresses Lab

**الفيديو:** https://www.youtube.com/watch?v=e1jbvyMeS5I  
**مدة الدورة الرسمية:** 9:43

### حالة الفصول
المختبر مثبت في الصفحة الرسمية. تقسيم فصوله الدقيق يجب مطابقته مع وصف الفيديو الأصلي قبل إدخاله كـ Chapters نهائية.

### ما يطبقه المختبر
- إعداد IPv4 addresses على Router interfaces.
- إعداد IPv4 على أجهزة PC.
- التحقق من العناوين والواجهات.
- استخدام Ping لاختبار الاتصال.

### تحليل المثال
يستخدم المختبر شبكات مختلفة بأقنعة مختلفة، ومنها 15.0.0.0/8 و182.98.0.0/16 و201.191.20.0/24 وفق فهرس Companion. يجب تثبيت كل عنوان نهائي من الفيديو نفسه قبل وضع جدول نهائي في PDF.

### الترتيب الذي يجب أن يتبعه المتعلم
1. اقرأ الشبكة والـ prefix لكل LAN.
2. حدد عنوان الواجهة على Router داخل كل subnet.
3. حدد عنوان PC ضمن subnet نفسها.
4. اضبط Default Gateway على عنوان واجهة Router.
5. تحقق من واجهة Router وحالتها.
6. اختبر Ping محلياً ثم عبر Router.

### أخطاء شائعة
- استخدام عنوان خارج نطاق الشبكة.
- قناع خاطئ.
- Default Gateway خارج subnet.
- نسيان no shutdown.
- اختبار Ping عبر الشبكة قبل التأكد من الاتصال المحلي.

---

## 7. Day 9 — Configuring Switch Interfaces Lab

**الفيديو:** https://www.youtube.com/watch?v=rzDb5DoBKRk  
**مدة الدورة الرسمية:** 11:31

### الفصول
| التوقيت | الموضوع |
|---|---|
| 00:00 | إعداد R1 والتحقق من الاتصال |
| 05:34 | إعداد عناوين PCs |
| 06:59 | إعداد SW1 |
| 09:57 | إعداد SW2 |

### التحليل
- يبدأ المختبر بالراوتر والأجهزة الطرفية ثم يهيئ المبدلات.
- يطبق مفاهيم Switch Interfaces وVLAN/port state وواجهة الإدارة حسب ما يطلبه السيناريو.
- يجب فصل عنوان إدارة Switch عن وظيفة routing؛ وجود SVI لإدارة المبدل لا يعني أن المبدل أصبح Router.

### ما يجب التحقق منه
- عناوين أجهزة PC وبواباتها.
- حالة منافذ Switch.
- VLAN membership.
- عنوان إدارة Switch وإمكانية الوصول إليه.
- Ping بين الأجهزة بعد اكتمال الطبقات المطلوبة.

### أخطاء شائعة
1. افتراض أن منفذ Switch يحتاج IPv4 address لكل منفذ Access.
2. الخلط بين IP الإدارة وواجهات Layer 3 الموجهة.
3. نسيان أن Switch Layer 2 يحتاج Default Gateway للإدارة من subnet أخرى.
4. عدم التحقق من حالة المنفذ بعد تهيئته.

---

## 8. Day 11 — Configuring Static Routes Lab

**الفيديو:** https://www.youtube.com/watch?v=XHxOtIav2k8  
**مدة الدورة الرسمية:** 12:08

### الفصول من وصف Jeremy
- 00:00 Introduction
- 01:05 Step 1
- 06:40 Step 2

وصف Jeremy لا يسمي محتوى الخطوتين؛ نحتفظ بالأسماء العامة كما هي حتى تتم مشاهدة الفيديو وتسجيل تفاصيل كل خطوة.

### تحليل المفهوم
المختبر يطبق Static Routes على راوترات متعددة. على المتعلم أن يخطط المسارات على الورق قبل تنفيذها:
- ما الشبكات المتصلة مباشرة؟
- ما الشبكة البعيدة؟
- ما Next Hop أو Exit Interface؟
- هل يوجد مسار رجوع؟

### معيار الإتقان
لا يكتفي الطالب بإدخال ip route؛ بل يفسر كل جزء من العبارة ويتأكد من routing table ومن الوصول ثنائي الاتجاه.

---

## 9. Day 11 — Troubleshooting Static Routes Lab

**الفيديو:** https://www.youtube.com/watch?v=3z8YGEVFTiA  
**مدة الدورة الرسمية:** 9:02

### الفصول
| التوقيت | العطل |
|---|---|
| 00:00 | إثبات المشكلة |
| 02:26 | R1: Next Hop خاطئ |
| 04:32 | R2: Exit Interface خاطئة |
| 06:49 | R3: عنوان واجهة IP خاطئ |

### خلاصة المثال
- PC1 يفشل في الوصول إلى PC2 لكن Ping إلى Default Gateway المحلي ينجح.
- R1 يملك Static Route بNext Hop غير صحيح؛ يصححه بعد قراءة Routing Table وRunning Config.
- R2 يملك Exit Interface خاطئة؛ إضافة المسار الصحيح دون حذف القديم قد تُبقي مسارين متنافسين.
- R3 يحمل عنوان واجهة خاطئاً رغم أن الرابط Up/Up؛ يصحح العنوان ثم يعيد الاختبار.

### الدرس التشخيصي
التحقق من الواجهة والعنوان، ثم قراءة جدول التوجيه، ثم ربط المسار بعبارة الإعداد، ثم حذف العبارة الخاطئة إذا كانت لا تزال موجودة. لا تبدأ بتغيير كل شيء دفعة واحدة.

---

## 10. Day 12 — Life of a Packet Lab

**الفيديو:** https://www.youtube.com/watch?v=bfsEqDeHbpI  
**مدة الدورة الرسمية:** 15:02

### الفصول
| التوقيت | الموضوع |
|---|---|
| 00:00 | بداية المختبر وفحص MAC |
| 06:22 | Simulation Mode عبر R1/R2/R3 |
| 10:27 | القفزة الأخيرة إلى PC4 |
| 12:26 | Ping داخل الشبكة وواجب |

### التحليل
- يراجع الطالب MAC Address Tables.
- يتتبع ARP على الشبكة المحلية.
- يراقب تغليف Ethernet عند كل وصلة.
- يرى أن Router يفك إطار Layer 2 ويعيد تغليف IP packet داخل إطار جديد للوصلة التالية.
- يفهم أن IP addresses تبقى في الاتصال النهائي ما لم تتدخل NAT، بينما MAC addresses تتغير بين الوصلات.

### معيار الإتقان
يرسم الطالب Source/Destination MAC لكل وصلة، وSource/Destination IP خلال المسار، ويشرح TTL وRouting Decision على كل Router.

---

## 11. Day 15 — VLSM Lab

**الفيديو:** https://www.youtube.com/watch?v=Rn_E1Qv8--I  
**مدة الدورة الرسمية:** 14:55

### الفصول
| التوقيت | الشبكة/المرحلة |
|---|---|
| 00:00 | Introduction |
| 01:35 | LAN2 |
| 05:11 | LAN1 |
| 06:57 | LAN3 |
| 08:38 | LAN4 |
| 10:02 | Point-to-Point Connection |
| 11:33 | Static Routes |

### التحليل
- يبدأ من متطلبات الشبكات الفرعية المختلفة.
- يخصص VLSM subnet لكل LAN وفق عدد الأجهزة المطلوبة.
- يتدرج في تسمية LANs في الطوبولوجيا، ثم يحجز شبكة للوصلة Point-to-Point.
- ينتهي بإعداد Static Routes حتى تتمكن الشبكات المتباعدة من التواصل.

### منهج التخصيص
1. اجمع عدد hosts المطلوبة في كل LAN.
2. رتب الاحتياجات من الأكبر إلى الأصغر.
3. احسب أصغر prefix يلبي كل طلب.
4. خصص Network Address بمحاذاة block boundary.
5. تحقق من عدم التداخل.
6. خصص نقطة-إلى-نقطة وفق convention المختبر.
7. اكتب خطة التوجيه ثم اختبرها.

### تنبيه
إذا استخدم المختبر /30 للوصلة point-to-point، لا تعمم أن /30 هو الخيار الوحيد في كل الشبكات؛ /31 قد يكون صالحاً وفق RFC 3021 ودعم البيئة. المرجع يشرح convention المستخدم في المختبر ثم يذكر الاستثناء الحديث.

### أخطاء شائعة
1. بدء التخصيص بأصغر شبكة وترك فجوات غير مناسبة.
2. نسيان block boundary.
3. تداخل الشبكات.
4. الخلط بين Network Address وFirst Host.
5. إدخال Static Route قبل إكمال خطة العناوين.

---

## 12. Day 1 Extra — Anki Flashcards

**الفيديو:** https://www.youtube.com/watch?v=6Atw8oMtVTA

### الفصول
- 00:00 Introduction
- 01:20 Download Anki
- 02:30 Creating a Deck
- 03:33 Downloading Course Flashcards
- 05:40 Importing Cards
- 06:02 Daily New Cards & Reviews
- 06:58 Sub-Decks
- 07:47 Reviewing Cards
- 11:01 Summary
- 13:04 Supporters

### التحليل
هذا مقطع يشرح طريقة استخدام البطاقات المتباعدة المصاحبة للدورة، وليس محاضرة شبكات. في CCNA Academy يمكن جعل المراجعة المدمجة داخل المنصة بديلة لاستخدام Anki إلزامياً، لكن يظل الفيديو مرجعاً لطريقة عمل البطاقات والتكرار المتباعد.

---

## 13. الفجوات التي ما زالت مفتوحة في هذه المجموعة

- Day3 OSI Model Lab: فصول YouTube الدقيقة لم تثبت بعد.
- Day6 Ethernet Switching Lab: نحتاج مطابقة التوقيتات المنشورة في وصف YouTube؛ التحليل الدلالي الحالي لا يكفي لتسمية كل Chapter.
- Day8 IPv4 Addresses Lab: نحتاج استخراج العناوين النهائية لكل واجهة من الفيديو/ملف المختبر.
- Day11 Configuring Static Routes: وصف Jeremy يعرض Step 1/2 فقط؛ يحتاج تسجيل أوامر CLI من الفيديو.
- Day1 Packet Tracer Lab: يجب فحص كل أداة/نشاط لتوثيق أسماءها بدقة.
- Day2 Connecting Devices: يحتاج اعتماد فصول YouTube المنشورة ومراجعة أنواع الكابلات التي يستخدمها فعلياً.
- Day4 Basic Device Security: وصف YouTube يعدد خطوات عامة، لكن لا يسميها؛ يجب تسجيل ما يحدث في كل خطوة من الفيديو.

## 14. المصادر
- Jeremy Day1 Lab: https://www.youtube.com/watch?v=a1Im6GYaSno
- Jeremy Day2 Lab: https://www.youtube.com/watch?v=K6Qt23sY68Y
- Jeremy Day3 Lab: https://www.youtube.com/watch?v=7nmYoL0t2tU
- Jeremy Day4 Lab: https://www.youtube.com/watch?v=SDocmq1c05s
- Jeremy Day6 Lab: https://www.youtube.com/watch?v=Ig0dSaOQDI8
- Jeremy Day8 Lab: https://www.youtube.com/watch?v=e1jbvyMeS5I
- Jeremy Day9 Lab: https://www.youtube.com/watch?v=rzDb5DoBKRk
- Jeremy Day11 Lab1: https://www.youtube.com/watch?v=XHxOtIav2k8
- Jeremy Day11 Lab2: https://www.youtube.com/watch?v=3z8YGEVFTiA
- Jeremy Day12 Lab: https://www.youtube.com/watch?v=bfsEqDeHbpI
- Jeremy Day15 VLSM Lab: https://www.youtube.com/watch?v=Rn_E1Qv8--I
- Jeremy Day1 Anki Extra: https://www.youtube.com/watch?v=6Atw8oMtVTA
- Companion index (secondary): https://ccna-study-guide.vercel.app/course/jitl
- Official Jeremy course page: https://courses.jeremysitlab.com/p/ccna
