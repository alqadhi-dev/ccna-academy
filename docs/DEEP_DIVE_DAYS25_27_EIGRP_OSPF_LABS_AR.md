
# دراسة تطبيقية معمقة — مختبرات EIGRP وOSPF: Day 25–27

**الدورة:** Jeremy's IT Lab — CCNA 200-301 v1.1  
**مصدر ترتيب المنهج ومدد الدورة:** https://courses.jeremysitlab.com/p/ccna  
**مصدر النص المتزامن والفصول المساندة:** CCNA Study Companion، وهو مصدر مستقل غير رسمي.  
**الحالة:** analysis-drafted؛ فصول المختبرات مأخوذة من الفهرس المتزامن ما لم يذكر أنها من وصف YouTube الأصلي. يجب مطابقة القيم التفصيلية للطوبولوجيا والأوامر مع الفيديو قبل اعتماد PDF النهائي.

---

## 1. Day 25 — Configuring EIGRP Lab

**الفيديو:** https://www.youtube.com/watch?v=ffnJ5oBIObY  
**مدة صفحة الدورة:** 23:46

### الفصول
| التوقيت | المحور |
|---|---|
| 00:00 | إعداد Loopback Interfaces |
| 05:19 | إعداد EIGRP والتحقق |
| 13:19 | Metric وSuccessors وUnequal-Cost Load Balancing |
| 22:09 | مصطلحات EIGRP ومراجعة |

### مستوى هذا الدرس في CCNA
يشرح Jeremy أن RIP وEIGRP ليسا محور التكوين الأساسي الذي يركز عليه امتحان CCNA مثل OSPF؛ لذلك ينبغي أن تقدم الأكاديمية هذا المختبر كفهم مقارن للتوجيه الديناميكي، لا كمهارة رئيسية مساوية لسلسلة OSPF.

### التسلسل العملي
**المرحلة A — Loopback Interfaces**
- يبدأ المختبر بإعداد Loopback interfaces لتمثيل شبكات مستقرة يمكن إعلانها عبر EIGRP.
- يوضح هذا كيف يمكن لبروتوكول التوجيه أن يتعلم شبكات لا تعتمد على منفذ فيزيائي متصل بجهاز مستخدم.

**المرحلة B — تفعيل EIGRP**
- يضبط EIGRP على الراوترات المعنية.
- يعلن الشبكات المناسبة، ويتحقق من ظهور الجيران والمسارات.
- يجب على الطالب فصل ثلاثة أشياء: تفعيل البروتوكول، تكوين Neighbor Relationship، وظهور المسار في Routing Table.

**المرحلة C — Metric وSuccessor**
- يشرح المختبر مفهوم Metric الذي يستخدمه EIGRP للمفاضلة بين المسارات.
- Successor هو أفضل مسار معروف إلى الوجهة.
- Feasible Successor هو مسار احتياطي يستوفي شرط feasibility ويمكن استخدامه عند الحاجة.
- Unequal-Cost Load Balancing يرتبط بقيمة variance وبمعايير EIGRP؛ لا يعني توزيع كل حركة على كل مسار دون شروط.

### المفاهيم التي ينبغي أن يشرحها المرجع
- EIGRP يستخدم خوارزمية DUAL لضمان اختيار مسارات خالية من الحلقات وفق شروط البروتوكول.
- Metric التقليدي يعتمد على عناصر مثل bandwidth وdelay، وليس hop count وحده.
- Neighbor table وTopology table وRouting table تؤدي أدواراً مختلفة.
- Successor لا يساوي Feasible Successor.
- Unequal-cost load balancing ليس هو ECMP ذي الكلفة المتساوية.

### أخطاء الفهم
1. الخلط بين EIGRP Neighbor Table وRouting Table.
2. اعتبار أي مسار بديل Feasible Successor.
3. الاعتقاد أن Metric هو عدد القفزات.
4. مساواة Unequal-Cost Load Balancing بالتوزيع المتساوي.
5. إعطاء EIGRP نفس أولوية OSPF في مسار CCNA رغم توضيح Jeremy لاختلاف مستوى الأهمية.

### معيار الإتقان
يفسر الطالب معنى Neighbor وSuccessor وFeasible Successor وMetric، ويقرأ أثر EIGRP على Routing Table دون الحاجة إلى حفظ تصميم EIGRP إنتاجي متقدم.

---

## 2. Day 26 — Configuring OSPF (Part 1) Lab

**الفيديو:** https://www.youtube.com/watch?v=LeLRWjfylcs  
**مدة صفحة الدورة:** 12:16

### الفصول
| التوقيت | المحور |
|---|---|
| 00:00 | Loopbacks وتفعيل OSPF على R4 وR3 وR2 |
| 07:12 | إعداد R1 وDefault Route |
| 10:06 | أوامر التحقق من OSPF |
| 12:52 | معاينة NetSim لمختبر Single-Area OSPF |

### هدف المختبر
تحويل محاضرة OSPF Part 1 من مفاهيم Link-State وAreas وRouter ID إلى تكوين OSPFv2 في طوبولوجيا واحدة، مع تضمين Loopbacks وDefault Route والتحقق من الجيران والمسارات.

### المرحلة A — Loopbacks
- يستخدم المختبر Loopback interfaces كشبكات منطقية/اختبارية مستقرة.
- ينبغي على المتعلم معرفة عنوان Loopback وسبب إعلانها في OSPF.
- عنوان Loopback يمكن أن يدخل في اختيار Router ID وفق قواعد اختياره إذا لم يحدد يدوياً؛ يجب ألا يفترض الطالب أن كل Loopback تصبح Router ID تلقائياً إذا كان الجهاز قد اختار Router ID سابقاً.

### المرحلة B — OSPF على R4/R3/R2
- يفعّل OSPF process.
- يحدد Router ID عند الحاجة أو يتحقق من القيمة التي اختارها IOS.
- يعلن الشبكات/الواجهات المطلوبة ضمن Area 0 بحسب سيناريو المختبر.
- يتحقق من Neighbor Relationships.
- يفحص Routing Table ليرى المسارات التي تعلمها عبر OSPF.

### المرحلة C — R1 وDefault Route
- يهيئ R1 في الطوبولوجيا.
- يضيف Default Route وفق المتطلبات.
- يوضح المختبر العلاقة بين وجود مسار افتراضي في الراوتر وبين إمكانية إعلان/توفير مسار افتراضي لبقية OSPF routers بحسب إعداد البروتوكول.
- يجب التفريق بين static default route وبين OSPF external default route.

### أوامر تحقق تعليمية
- show ip ospf neighbor
- show ip ospf interface brief
- show ip protocols
- show ip route
- show ip ospf database

هذه قائمة تحقق أكاديمية؛ يجب عدم القول إن كل أمر منها ورد حرفياً في فيديو المختبر قبل مطابقته.

### أخطاء الفهم
1. الخلط بين OSPF Process ID وRouter ID.
2. الاعتقاد أن إنشاء Loopback يعني أن OSPF سيعلنها تلقائياً دون تفعيل/إعلان صحيح.
3. الخلط بين وجود Static Default Route على R1 وانتشارها إلى بقية OSPF domain.
4. اعتبار Neighbor State Full دليلاً على أن كل الشبكات المطلوبة موجودة.
5. تجاهل وجود مسار عودة عند اختبار الاتصال.

### معيار الإتقان
يهيئ الطالب OSPFv2 في Area 0، ويتحقق من الجيرة والمسارات ويفسر ما إذا كان Default Route محلياً أم معلناً ضمن OSPF.

---

## 3. Day 27 — Configuring OSPF (Part 2) Lab

**الفيديو:** https://www.youtube.com/watch?v=UEyQW-EcnY8  
**مدة صفحة الدورة:** 13:54

### الفصول من وصف YouTube الرسمي
| التوقيت | الفصل |
|---|---|
| 00:00 | Introduction |
| 01:24 | Step 3 |
| 06:25 | Step 4 |
| 08:21 | Step 5 |
| 09:11 | Step 6 |
| 12:10 | Step 7 |
| 14:38 | Boson NetSim |

وصف Jeremy يستخدم أرقام خطوات عامة ولا يسمي موضوع كل خطوة؛ لذلك لا ننسب إلى هذه العلامات عناوين تفصيلية ليست في الوصف. الفهرس الثانوي يقسم المضمون دلالياً إلى تفعيل OSPF على الواجهات، Reference Bandwidth وDefault Route، ثم التقاط OSPF Hello، ومعاينة NetSim.

### المفاهيم التي يركز عليها المختبر
**A. OSPF على الواجهات**
- يربط المختبر تفعيل OSPF بالواجهات الفعلية، وليس فقط بأوامر network statement.
- يجب على الطالب معرفة Area ID والواجهة التي أصبحت مشاركة في OSPF.
- نجاح تفعيل OSPF على واجهة لا يضمن تكوين adjacency؛ يجب تحقق شروط الجيرة.

**B. Reference Bandwidth وCost**
- OSPF Cost يعتمد على Bandwidth والـ Reference Bandwidth.
- تغيير Reference Bandwidth يؤثر في حساب Cost على الواجهات وفق إعدادات متناسقة.
- Manual interface cost يتيح فرض تكلفة محددة على واجهة.
- لا ينبغي تعديل Reference Bandwidth على جهاز واحد فقط في شبكة OSPF دون تخطيط؛ اختلاف المقاييس بين الراوترات قد يجعل الحسابات غير متسقة.

**C. Default Route**
- يجب التفريق بين route موجودة محلياً وبين إعلانها داخل OSPF.
- فحص Routing Table لا يكفي وحده؛ افحص OSPF database/LSA عند الحاجة لفهم انتشارها.

**D. OSPF Hello Packet**
- يستخدم المختبر التقاط رسالة Hello لملاحظة الحقول التي تساعد على اكتشاف الجيران.
- يجب ربط Hello Timers وDead Timers وArea ID وNetwork Type بمتطلبات تكوين الجيرة.
- لا تحمل Hello وحدها كل LSDB؛ تبادل معلومات الحالة يتم عبر أنواع رسائل OSPF المختلفة.

### طريقة التشخيص
1. افحص واجهة IP وحالتها.
2. افحص هل OSPF مفعّل على الواجهة وفي Area الصحيحة.
3. افحص Neighbor State.
4. إذا لم تتكون الجيرة، قارن Hello/Dead timers وNetwork Type والخصائص ذات الصلة.
5. عند تكوين الجيرة، افحص المسارات ثم LSDB.
6. لا تخلط بين مشكلة Adjacency ومشكلة إعلان Default Route.

### أخطاء الفهم
1. اعتبار Hello Packet هي كل بروتوكول OSPF.
2. الخلط بين Cost وAdministrative Distance.
3. تغيير Reference Bandwidth دون توحيده على الأجهزة.
4. اعتبار تكوين Neighbor دليلاً على وجود كل المسارات.
5. الخلط بين Default Route المحلية وOSPF external default advertisement.

### معيار الإتقان
يقرأ الطالب إعدادات OSPF على الواجهة، ويفسر Cost، ويفحص Neighbor State، ويشرح الفرق بين جيرة OSPF وانتشار المسارات.

---

## 4. خريطة العلاقة بين Day 25–27

| اليوم | التركيز | عمق CCNA Academy |
|---|---|---|
| Day25 | EIGRP ومقارنته بالتوجيه الديناميكي | إثراء/خلفية، وليس هدف التكوين الأساسي نفسه |
| Day26 | أساس تكوين OSPFv2 وArea 0 وRouter ID والجيرة | أساسي |
| Day27 | OSPF Cost وTimers وHello والتحقق | أساسي |

## 5. أسئلة Mastery

**س1: هل EIGRP Successor هو نفسه Feasible Successor؟**  
لا. Successor أفضل مسار نشط، وFeasible Successor مسار احتياطي يستوفي شرطاً يمنع الحلقة وفق DUAL.

**س2: هل وجود OSPF Neighbor في حالة Full يعني أن Default Route موجودة؟**  
لا. الجيرة تعني أن العلاقة بين الراوترين اكتملت، لكن إعلان الشبكات والمسارات الافتراضية يحتاج التحقق المنفصل.

**س3: ما الفرق بين Cost وAdministrative Distance؟**  
Cost يختار المسار داخل OSPF، أما Administrative Distance فتقارن موثوقية مصادر المسارات المختلفة على الجهاز.

**س4: لماذا يجب توحيد Reference Bandwidth؟**  
حتى تكون قيم Cost قابلة للمقارنة ومتسقة بين الراوترات المشاركة في المجال.

**س5: لماذا التقاط Hello Packet مفيد؟**  
لرؤية المعلومات التي تساعد OSPF على اكتشاف الجيران والتحقق من توافق إعداداتهم.

## 6. مصادر الفيديو والفصول
- Jeremy Day25 EIGRP Lab: https://www.youtube.com/watch?v=ffnJ5oBIObY
- Companion Day25 Lab transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/51
- Jeremy Day26 OSPF Part1 Lab: https://www.youtube.com/watch?v=LeLRWjfylcs
- Companion Day26 Lab transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/53
- Jeremy Day27 OSPF Part2 Lab: https://www.youtube.com/watch?v=UEyQW-EcnY8
- Companion Day27 Lab transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/55
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
