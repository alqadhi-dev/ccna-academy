
# دراسة تطبيقية معمقة — مختبرات QoS والأمن والتصميم والسحابة واللاسلكي: Day 46–58

**الدورة:** Jeremy's IT Lab — CCNA 200-301 v1.1  
**مرجع ترتيب الدورة:** https://courses.jeremysitlab.com/p/ccna  
**مصدر الفصول:** CCNA Study Companion (فهرس مستقل غير رسمي) إلى أن تثبت علامات YouTube الأصلية.  
**الحالة:** analysis-drafted؛ بعض المختبرات عروض توضيحية وليست Packet Tracer. يجب إبقاء نوع الأداة ومصدر التوقيت واضحين في قاعدة المحتوى.

---

## 1. Day 46 — Voice VLANs Lab

**الفيديو:** https://www.youtube.com/watch?v=kGX76QNIjsE  
**مدة صفحة الدورة:** 6:25

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | Voice VLANs وIP Phone topology |
| 02:52 | Voice VLAN configuration وCoS |
| 06:20 | مراجعة |

### التحليل العملي
يبدأ المختبر بطوبولوجيا فيها IP Phone وPC خلف الهاتف، ثم يوضح أن المنفذ الفيزيائي في Switch يمكن أن يتعامل مع حركة بيانات PC وحركة صوت الهاتف مع فصل منطقي عبر Voice VLAN وData VLAN.

### ما يجب أن يفهمه المتعلم
- Data VLAN تحمل حركة جهاز PC.
- Voice VLAN تحمل حركة الهاتف.
- IP Phone قد يمرر حركة PC عبر منفذ PC الخاص به، مع إبقاء حركة الصوت في VLAN منفصلة.
- QoS markings مثل CoS تساعد في تمييز حركة الصوت، لكنها ليست ضماناً تلقائياً لجودة الخدمة دون سياسة الشبكة.
- PoE يمكن أن يمد الهاتف بالطاقة من Switch وفق معيار/قدرة المنفذ المدعومة.

### أخطاء شائعة
1. الخلط بين Voice VLAN وQoS policy كاملة.
2. الاعتقاد أن الهاتف والـ PC يجب أن يكونا في VLAN واحدة.
3. عدم مطابقة Voice VLAN على المنفذ مع VLAN المتوفرة في الشبكة.
4. نسيان أن QoS لا يخلق bandwidth إضافياً.

### معيار الإتقان
يرسم المتعلم حركة الصوت والبيانات عبر المنفذ نفسه ويشرح كيف يفصل Switch بين Voice VLAN وData VLAN.

---

## 2. Day 47 — QoS Lab

**الفيديو:** https://www.youtube.com/watch?v=63tD4t8189k  
**مدة صفحة الدورة:** 13:52

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | Scenario وPer-Hop Behavior وDefault Markings |
| 05:22 | Class Maps |
| 07:40 | Policy Maps وService Policy |
| 11:06 | التحقق من Markings |

### المسار العملي
1. يقرأ المتعلم السيناريو ويحدد أنواع الحركة.
2. يربط فئات الحركة بمفهوم Classification.
3. يراجع Class Maps التي تجمع الحركة وفق معايير.
4. يراجع Policy Maps التي تحدد الإجراء/المعاملة لكل فئة.
5. يطبق السياسة في الموضع المطلوب.
6. يتحقق من markings والنتيجة.

### تحليل المفاهيم
- Classification تحدد نوع الحركة.
- Marking يضيف قيمة تعبر عن فئة/أولوية متوقعة.
- Policy يحدد طريقة التعامل مع تلك الفئة.
- Per-Hop Behavior يعني أن كل جهاز على المسار قد يطبق سياسة محلية على الحركة.
- DSCP وCoS/PCP حقول مختلفة وتوجد في طبقات مختلفة.
- QoS لا يزيد السعة الفيزيائية للرابط؛ بل يساعد في إدارة الازدحام وترتيب الخدمة.

### نطاق CCNA
يؤكد Jeremy أن التكوين المتقدم لـ QoS ليس مطلباً للحفظ العملي في CCNA؛ المطلوب فهم المصطلحات والوظائف العامة. لذلك لا نجعل إتقان كل CLI في هذا المختبر شرط نجاح للمتعلم، بل نركز على قراءة Class/Policy/Marking.

### أخطاء شائعة
1. الخلط بين Classification وMarking.
2. الخلط بين CoS/PCP وDSCP.
3. الاعتقاد أن سياسة QoS تعالج كل ازدحام مهما كانت سعة الشبكة.
4. اعتبار Class Map هي نفسها Policy Map.

### معيار الإتقان
يشرح الطالب التسلسل Classification → Marking → Policy/Queuing → Per-Hop Behavior، ويقرأ الحقول الأساسية دون حفظ تكوين متقدم خارج المستوى.

---

## 3. Day 48 — Kali Linux Demo

**الفيديو:** https://www.youtube.com/watch?v=EBs47-0ZD-A  
**مدة صفحة الدورة:** 9:16

### طبيعة المختبر
هذا مقطع Demo لأداة/بيئة أمنية، وليس مختبر Packet Tracer لتكوين أجهزة الشبكة. يجب تصنيفه في الأكاديمية على أنه **Security Demonstration** وليس Packet Tracer Lab.

### الإطار التعليمي الآمن
يُعرض المقطع من منظور:
- التعرف على بيئة Kali Linux واستخدامها في التدريب الأمني المصرح.
- فهم أن أدوات الأمن يمكن أن تستخدم للتقييم الدفاعي عندما يكون هناك تفويض واضح.
- ربط الدرس بمفاهيم Security Fundamentals مثل Confidentiality وIntegrity وAvailability.
- فهم أهمية تحديث الأنظمة وتقليل الخدمات المكشوفة وتسجيل الأحداث.

لا تحول الأكاديمية هذا العرض إلى تعليمات تشغيل هجمات على شبكات حقيقية أو الوصول غير المصرح به. يجب أن تبقى الأمثلة دفاعية ومحددة في بيئة مختبرية مصرح بها.

### أسئلة مراجعة
1. لماذا تختلف Security Demonstration عن مختبر تكوين Switch/Router؟
2. لماذا يشترط التفويض قبل فحص أي نظام؟
3. ما دور التحديثات والسجلات وتقليل سطح الهجوم في الدفاع؟
4. كيف ترتبط أدوات الأمن بمبادئ CIA Triad؟

### معيار الإتقان
يصف المتعلم الغرض الدفاعي من أدوات الأمن ومتى يكون استخدامها مشروعاً ومصرحاً، دون الحاجة إلى تنفيذ نشاط هجومي.

---

## 4. Day 52 — STP & FHRP Synchronization Lab

**الفيديو:** https://www.youtube.com/watch?v=BgIEhyoETgU  
**مدة صفحة الدورة:** 8:08

### الفصول
الفهرس المساعد يقسم المقطع إلى:
- 00:00 مقدمة وتحديد الطوبولوجيا.
- 02:00 مزامنة STP وFHRP في تصميم متعدد الطبقات.
- 05:00 التحقق من الاستقرار ومسارات المرور.
- 07:00 مراجعة.

هذه عناوين موضوعية تقريبية من Companion؛ لا تعرض بوصفها Chapters رسمية من YouTube ما لم تظهر في وصف الفيديو الأصلي.

### لماذا يجمع المختبر STP وFHRP؟
في بنية Campus قد توجد طبقة Distribution مزدوجة. STP يتحكم في Layer 2 loop-free topology، بينما FHRP يوفر Default Gateway افتراضية للمضيفين. إن لم يتوافق موضع Root Bridge مع الراوتر/المبدل الذي يعمل Active في FHRP، فقد تسلك الحركة مسارات غير مثالية أو تعبر الوصلات بطريقة غير متوقعة.

### التحليل المفاهيمي
- STP يختار Root Bridge ويمنع حلقات Layer 2.
- HSRP يحدد Active/Standby Gateway.
- التوافق بين STP Root وHSRP Active قد يجعل المسار الفعلي أقصر وأكثر اتساقاً.
- PVST+ يسمح بتوزيع Root Bridge بين VLANs.
- HSRP priorities/preemption قد تؤثر في الجهاز الذي يصبح Active؛ يجب فهم دور كل إعداد وعدم افتراض أن أعلى قيمة تُطبق تلقائياً في كل حالة دون preemption.

### أخطاء شائعة
1. تحليل STP وHSRP كل واحد منعزلاً.
2. افتراض أن Active Gateway هو نفسه Root Bridge.
3. إغفال VLAN-specific STP.
4. عدم التحقق من المسار الفعلي للحركة بعد ضبط التكرار.
5. الخلط بين دور HSRP ودور STP.

### معيار الإتقان
يرسم المتعلم مسار حركة PC إلى Default Gateway عبر الطبقات، ويشرح كيف يؤثر توافق Root Bridge وHSRP Active في مسار Layer 2/3.

---

## 5. Day 53 — GRE Tunnels Lab

**الفيديو:** https://www.youtube.com/watch?v=_MMuU5viinM  
**مدة صفحة الدورة:** 9:48  
**مدة Companion/YouTube:** نحو 22 دقيقة؛ تحفظ المدتان منفصلتين.

### الفصول
| التوقيت | المحور |
|---|---|
| 00:00 | إنشاء Tunnel Interfaces |
| 03:42 | الوصول إلى Tunnel Destination وGRE Encapsulation |
| 07:17 | تشغيل OSPF عبر GRE Tunnel |
| 10:13 | Boson NetSim |

### التسلسل العملي
1. ينشئ Tunnel Interface منطقية على كل طرف.
2. يحدد Tunnel Source وTunnel Destination.
3. يتحقق من أن الشبكة الأساسية Underlay تستطيع الوصول إلى Tunnel Destination.
4. يتأكد من قيام GRE Tunnel.
5. يشغل OSPF عبر الواجهة المنطقية.
6. يتحقق من الجيران والمسارات التي تمر عبر النفق.

### التحليل
- GRE يوفر Encapsulation لنقل حزم/بروتوكولات عبر شبكة وسيطة.
- GRE لا يوفر تشفيراً بحد ذاته؛ لا تصفه الأكاديمية بأنه VPN مشفر دون IPsec أو طبقة حماية أخرى.
- Underlay هي شبكة النقل التي تحقق الوصول بين عناوين Tunnel endpoints.
- Overlay Tunnel هي الواجهة/الشبكة المنطقية التي تحمل الحركة.
- OSPF over GRE يتيح تكوين adjacency فوق الواجهة المنطقية بعد توفر الوصول الأساسي.

### أخطاء شائعة
1. تكوين Tunnel دون وجود route إلى Tunnel Destination.
2. عكس Tunnel Source/Destination.
3. اعتبار GRE تشفيراً.
4. تشغيل OSPF على Tunnel قبل التأكد من قيام النفق.
5. الخلط بين عنوان الواجهة المنطقية والعنوان الخارجي للـ tunnel endpoint.

### معيار الإتقان
يفسر الطالب الفرق بين Underlay وOverlay، ويشرح لماذا يجب أن يصل كل طرف إلى Tunnel Destination قبل اعتماد OSPF فوق GRE.

---

## 6. Day 54 — Oracle VirtualBox Lab

**الفيديو:** https://www.youtube.com/watch?v=swqADfQk2jM  
**مدة صفحة الدورة:** 7:35

### طبيعة المختبر
هذا عرض عملي لبيئة Virtualization باستخدام Oracle VirtualBox؛ لا يصنف على أنه Packet Tracer أو مختبر Router CLI.

### المفاهيم التي يجب أن تظهر في المرجع
- الفرق بين Host OS وGuest OS.
- دور Hypervisor/VirtualBox في إنشاء وتشغيل VM.
- تخصيص موارد افتراضية مثل CPU وRAM وStorage وNetwork Adapter.
- أنماط اتصال الشبكة الافتراضية الأساسية التي يعرضها فيديو Jeremy.
- الفرق بين NAT/Bridged/Host-only/Internal Network على مستوى الغرض، وفق الخيارات التي يستعرضها المقطع.

### التحليل التعليمي
المختبر يوضح أن الـ VM ليست جهازاً مادياً جديداً؛ بل بيئة تشغيل تستخدم موارد الجهاز المضيف. خيار Network Adapter يؤثر في كيفية اتصال VM بالمضيف وبالشبكة الخارجية. لا ينبغي تغيير إعدادات الشبكة الافتراضية دون فهم أثرها على وصول VM.

### أخطاء شائعة
1. الخلط بين NAT في VirtualBox وبين NAT على Router في CCNA.
2. الاعتقاد أن Bridged تعني أن VM لها اتصال معزول تماماً.
3. نسيان أن إعدادات الشبكة الافتراضية تحدد من يستطيع الوصول إلى VM.
4. تخصيص موارد افتراضية أكبر من قدرة الجهاز المضيف.

### معيار الإتقان
يشرح المتعلم وظيفة Hypervisor/VM، ويقارن أنماط الشبكة الافتراضية التي يعرضها الفيديو، ويميزها عن NAT في أجهزة التوجيه.

---

## 7. Day 58 — Wireless LANs Lab

**الفيديو:** https://www.youtube.com/watch?v=Il8ev78fcqw  
**مدة صفحة الدورة:** 16:16

### طبيعة المختبر
إعداد WLAN وWLC/AP وعملاء لاسلكيين؛ قد يستخدم مزيجاً من بيئة محاكاة ومكونات لاسلكية. يجب تسجيل كل منصة كما يستخدمها Jeremy وعدم وصف كل الخطوات بأنها تمثل RF الفيزيائي بالكامل.

### ما يجب أن يغطيه المرجع
- ضبط WLAN/SSID وإعداد الأمن.
- ربط WLAN بواجهة/شبكة VLAN مناسبة على WLC.
- تهيئة AP أو Lightweight AP بحسب الطوبولوجيا.
- تحقق انضمام AP إلى WLC.
- اختبار اتصال عميل لاسلكي بالشبكة والحصول على إعداد IP.
- التمييز بين WLAN/SSID وWLC interface وVLAN.

### التحليل المفاهيمي
- SSID هو اسم الشبكة اللاسلكية الذي يراه العميل.
- WLAN profile على WLC يحدد سياسات الخدمة والأمن.
- Dynamic Interface تربط WLAN بحركة VLAN/Subnet معينة؛ ليست هي SSID.
- AP Join يعني أن نقطة الوصول اتصلت بوحدة التحكم، بينما Client Association يعني أن العميل انضم إلى الشبكة اللاسلكية؛ هما مرحلتان مختلفتان.
- نجاح المصادقة لا يضمن أن DHCP أو routing يعملان؛ يجب التحقق من IP connectivity بعد الانضمام.

### أخطاء شائعة
1. الخلط بين SSID وWLAN Interface.
2. إعداد Security Profile لا يتطابق مع العميل.
3. عدم ربط WLAN بالـ Dynamic Interface الصحيحة.
4. افتراض أن AP joined تعني أن العملاء يستطيعون الوصول إلى الشبكة.
5. افتراض أن المحاكاة تغطي التداخل اللاسلكي والتغطية والراديو مثل بيئة فيزيائية.

### معيار الإتقان
يشرح الطالب تسلسل AP Join ثم Client Association ثم IP configuration ثم connectivity، ويميز عناصر WLC/WLAN/VLAN.

---

## 8. أسئلة إتقان جامعة

**س1: هل QoS يزيد سرعة الرابط الفيزيائية؟**  
لا؛ هو يحدد طريقة تصنيف ومعالجة الحركة عند الازدحام.

**س2: لماذا يجب أن يتوافق STP Root مع FHRP Active في بعض التصميمات؟**  
لتجنب مسارات Layer 2 غير المثلى بين المستخدم والبوابة الافتراضية.

**س3: هل GRE مشفر؟**  
لا. GRE يوفر encapsulation، ويحتاج إلى IPsec أو آلية أخرى إذا كان التشفير مطلوباً.

**س4: ما الفرق بين AP Join وClient Association؟**  
الأول انضمام AP إلى WLC، والثاني انضمام جهاز العميل إلى WLAN.

**س5: هل NAT في VirtualBox هو نفسه NAT في Cisco IOS؟**  
هما مفهومان يؤديان ترجمة/وساطة عناوين في سياقين مختلفين، وتختلف طريقة الإعداد ومسار الحركة.

## 9. مصادر
- Jeremy Day46 Voice VLANs Lab: https://www.youtube.com/watch?v=kGX76QNIjsE
- Companion Day46 Lab: https://ccna-study-guide.vercel.app/course/jitl/145
- Jeremy Day47 QoS Lab: https://www.youtube.com/watch?v=63tD4t8189k
- Companion Day47 Lab: https://ccna-study-guide.vercel.app/course/jitl/148
- Jeremy Day48 Kali Linux Demo: https://www.youtube.com/watch?v=EBs47-0ZD-A
- Companion Day48 Demo: https://ccna-study-guide.vercel.app/course/jitl/151
- Jeremy Day52 STP & FHRP Synchronization Lab: https://www.youtube.com/watch?v=BgIEhyoETgU
- Companion Day52 Lab: https://ccna-study-guide.vercel.app/course/jitl/163
- Jeremy Day53 GRE Tunnels Lab: https://www.youtube.com/watch?v=_MMuU5viinM
- Companion Day53 Lab: https://ccna-study-guide.vercel.app/course/jitl/166
- Jeremy Day54 Oracle VirtualBox Lab: https://www.youtube.com/watch?v=swqADfQk2jM
- Companion Day54 Lab: https://ccna-study-guide.vercel.app/course/jitl/171
- Jeremy Day58 Wireless LANs Lab: https://www.youtube.com/watch?v=Il8ev78fcqw
- Companion Day58 Lab: https://ccna-study-guide.vercel.app/course/jitl/180
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
