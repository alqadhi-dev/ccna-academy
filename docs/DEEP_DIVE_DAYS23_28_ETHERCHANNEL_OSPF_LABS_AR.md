
# تحليل تطبيقي معمق — Day 23 EtherChannel Lab وDay 28 OSPF Part 3 Lab

**الحالة:** analysis-drafted؛ التوقيتات وتسلسل الأمثلة مطابقان لفهرس Companion المتزامن، وهو مصدر ثانوي مستقل. روابط الفيديو الأصلية مطابقة لمقاطع Jeremy في الفهرس.  
**الهدف:** توثيق القرارات التي يتخذها Jeremy في المختبرات ومغزى مخرجات CLI، لا إعادة إنتاج نص الحوار.

---

## 1. Day 23 — Configuring EtherChannel Lab

**الفيديو:** https://www.youtube.com/watch?v=8gKF2fMMjA8  
**مدة YouTube في Companion:** 25:03  
**مدة صفحة الدورة الرسمية:** 14:04

### خريطة الفصول

| التوقيت | الموضوع |
|---|---|
| 00:00 | Layer 2 EtherChannels باستخدام LACP وPAgP |
| 07:55 | Layer 3 Static EtherChannel وStatic Routes |
| 12:05 | EtherChannel Load Balancing |
| 14:46 | Boson NetSim Lab Preview |

### لماذا يبدأ Jeremy بـ STP؟

في بداية المختبر يرى أن الروابط الفيزيائية المتوازية موجودة بالفعل بين المبدلات، لكن STP يجعل أحدها فقط يمرر الحركة بينما يبقي الآخر احتياطياً. لذلك لا يبدأ بأمر channel-group؛ بل يفحص حالة STP أولاً ليعرف ما المشكلة التي سيعالجها EtherChannel.

**الفكرة الأساسية:** EtherChannel يجمع عدة وصلات فيزيائية تحت واجهة منطقية واحدة (Port-Channel). عند نجاح التجميع، يتعامل STP مع القناة المنطقية بدلاً من النظر إلى كل وصلة على أنها مسار مستقل قد يسبب Loop.

### المثال الأول — Layer 2 EtherChannel باستخدام LACP

- على Access Switch يراجع Jeremy جدول STP، ويلاحظ أن G0/1 هو Root Port وأن G0/2 منفذ Alternate لا يمرر الحركة.
- يضع المنفذين في Channel Group 1 باستخدام LACP Active.
- يضبط Port-Channel كـ Trunk.
- قبل ضبط الطرف الآخر، يعرض EtherChannel Summary حالة القناة Down، وتظهر الأعضاء منفصلة (Standalone). هذا متوقع لأن الطرف المقابل لم يكتمل إعداده بعد.
- بعد ضبط Distribution Switch بالمجموعة والوضع المتوافق، ترتفع القناة وتظهر حالة SU للقناة وP للأعضاء.
- يعود إلى STP ليتحقق من أن Port-Channel أصبح Root Port بدلاً من عرض المنفذين الفيزيائيين منفصلين.

**التحليل التعليمي:** لا يكفي أن يظهر الأمر في running-config. النجاح يقاس بتوافق الطرفين، وحالة Port-Channel، وكون الأعضاء Bundled، وظهور القناة في Trunk وSTP.

### المثال الثاني — PAgP

ينشئ جيريمي EtherChannel ثانياً بين زوج مختلف من المبدلات باستخدام PAgP Desirable على الطرفين. يوضح بذلك اختلاف تسمية أوضاع التفاوض بين البروتوكولين:

| LACP | PAgP |
|---|---|
| active / passive | desirable / auto |

ليس المطلوب حفظ أسماء الأوضاع فقط؛ بل معرفة أن وضعين سلبيين لا يبدآن التفاوض من تلقاء نفسيهما، وأن إعداد الطرفين يجب أن يسمح بتكوين القناة.

### المثال الثالث — Layer 3 Static EtherChannel

ينتقل بعد Layer 2 إلى Port-Channel موجه بين Distribution Switches:
1. يحول منافذ الأعضاء إلى Routed Ports باستخدام no switchport.
2. ينشئ channel-group بوضع on لأن المطلوب Static EtherChannel.
3. يضع عنوان IPv4 على واجهة Port-Channel المنطقية.
4. يختبر الاتصال بين عنواني القناة.

المثال يوضح أن Layer 3 EtherChannel لا يكون Trunk؛ إنه واجهة Layer 3 لها IP address.

### نقطة تشخيص مهمة — لماذا لا يظهر Routing Table؟

بعد نجاح Ping بين واجهتي Port-Channel، يفحص Jeremy جدول التوجيه على Multilayer Switch ويكتشف أنه غير موجود. السبب ليس عنوان IP أو EtherChannel؛ بل أن IP Routing لم يُفعّل على المبدل متعدد الطبقات. يوضح هذا الفرق بين:
- وجود IP على واجهة.
- نجاح اتصال مباشر بين شبكتين متصلتين.
- تفعيل وظيفة التوجيه كي يبني الجهاز Routing Table ويستخدم Static Routes.

**الدرس:** لا تقفز إلى تشخيص static route قبل التأكد أن Layer 3 routing يعمل على الجهاز.

### المثال الرابع — Load Balancing

في نهاية المختبر يغير طريقة توزيع الإطارات بين أعضاء EtherChannel. الوضع الافتراضي في المثال يستخدم Source MAC، ثم يغيّره إلى Source/Destination IP. يتحقق من الإعداد بواسطة show etherchannel load-balance.

المغزى: القناة لا تقسم كل Packet من الجلسة الواحدة بصورة عشوائية على كل الروابط؛ الاختيار يعتمد على Hashing لحقول معينة. لذلك قد لا ترى كل تدفق منفرد يستخدم مجموع سعات كل الأعضاء.

### ما يجب أن يفحصه المتعلم

| الفحص | النتيجة المتوقعة |
|---|---|
| show spanning-tree | القناة المنطقية تظهر ضمن طوبولوجيا STP |
| show etherchannel summary | SU للقناة Layer 2، RU للقناة Layer 3، وP للأعضاء المجمعة |
| show interfaces trunk | يظهر Port-Channel عندما يكون Layer 2 Trunk |
| show ip interface brief | واجهة Port-Channel Layer 3 بحالة صحيحة |
| show ip route | يظهر Connected/Static Routes بعد تفعيل IP Routing |
| show etherchannel load-balance | يظهر نمط hashing المعتمد |

### أخطاء ينبغي اختبارها
1. طرف واحد فقط كوّن Channel Group.
2. عدم توافق LACP/PAgP/Static بين الطرفين.
3. إعدادات مختلفة لأعضاء القناة مثل Trunk/Access أو VLAN parameters.
4. نسيان no switchport عند تكوين Layer 3 EtherChannel.
5. افتراض أن Port-Channel up يعني أن Routing مفعّل.
6. الاعتقاد أن Load Balancing يضاعف سرعة جلسة TCP واحدة تلقائياً.

---

## 2. Day 28 — Configuring OSPF (Part 3) Lab

**الفيديو:** https://www.youtube.com/watch?v=Goekjm3bK5o  
**مدة YouTube في Companion:** نحو 21 دقيقة  
**مدة صفحة الدورة الرسمية:** 12:37

### خريطة الفصول

| التوقيت | الموضوع |
|---|---|
| 00:00 | Configuring the Serial Link and OSPF |
| 06:13 | Troubleshooting Network Type and Timer Mismatches |
| 10:41 | Missing Default Route and the LSDB |
| 13:26 | Boson NetSim: OSPF Routes |

### لماذا يوصي Jeremy بمحاولة المختبر قبل مشاهدة الحل؟

المختبر يجمع التكوين واستكشاف الأخطاء. الشبكة معدة جزئياً، لكن توجد عدة إعدادات ناقصة أو غير متوافقة. لذلك يوصي Jeremy بأن يحاول الطالب اكتشاف الخلل بنفسه قبل متابعة الحل، لأن مشاهدة التصحيح مباشرة تحرمه من تدريب التفكير التشخيصي.

### المرحلة الأولى — Serial Link وOSPF

- يبدأ بفحص واجهات R1.
- يهيئ Serial Interface بعنوان من شبكة /30.
- يتحقق من جهة DCE قبل ضبط Clock Rate؛ لا يفترض أن الراوتر الذي يبدأ منه هو DCE.
- يفعّل OSPF على الواجهة، ثم يراجع الجار والمسارات.
- على الطرف الآخر تكون بعض واجهات OSPF مهيأة مسبقاً، لكن Serial Interface تحتاج الإضافة.

**المفهوم:** clock rate يضبط على جهة DCE في بيئة Serial المختبرية؛ لا تضفه على DTE لمجرد أن الوصلة لا تعمل.

### المرحلة الثانية — اكتشاف سبب عدم تكوين الجيرة

يتدرج المختبر في تشخيص OSPF adjacency، ولا يكتفي بإعادة تشغيل البروتوكول. يقارن خصائص الواجهات والإعدادات بين الجارين، مع التركيز على:
- OSPF Network Type.
- Hello/Dead Timers.
- إعدادات الواجهة والمنطقة.
- حالة الرابط وعنوان IP.

**طريقة التفكير:** عندما لا تتكون الجيرة، قارن القيم التي يجب أن تتوافق على الطرفين، ثم غيّر القيمة الخاطئة وحدها وأعد التحقق. لا تعدل كل الإعدادات دفعة واحدة.

### المرحلة الثالثة — Default Route وLSDB

يكتشف الطالب أن عدم وجود Default Route ليس بالضرورة مشكلة Neighbor Adjacency. يراجع جدول التوجيه وLSDB، ويتتبع ما إذا كانت الشبكة الافتراضية قد أُعلنت داخل OSPF. يربط Jeremy هذا المثال بأنواع LSA التي يجب أن يعرفها الطالب في مستوى CCNA، ومنها Type 1 وType 2 وType 5 ضمن السياق الذي يشرحه الدرس.

**تمييز أساسي:**
- أن تكون OSPF adjacency في حالة Full لا يضمن أن كل مسار مطلوب موجود.
- ظهور LSA في LSDB لا يعني تلقائياً أن كل جهاز يملك المسار النهائي المتوقع؛ يجب فحص نوع LSA ومدى انتشارها ثم Routing Table.
- Default Route محلي على Router شيء، وإعلانها إلى OSPF routers شيء آخر.

### المرحلة الرابعة — Boson NetSim

المعاينة الختامية تعرض مختبر OSPF Routes في NetSim بوصفه تدريباً على أوامر اختبار التكوين وقراءة النتائج. يجب أن تميز الأكاديمية بين فيديو Jeremy الأصلي وبين المعاينة الإضافية داخل NetSim؛ فهما ليسا مختبرين منفصلين في Packet Tracer.

### أوامر تحقق يجب ربطها بالمشكلة

- show ip interface brief: حالة وعناوين الواجهات.
- show controllers serial: تحديد طرف DCE.
- show ip ospf neighbor: حالة الجيران.
- show ip ospf interface: Network Type والمؤقتات وإعداد OSPF.
- show ip route: المسارات التي دخلت جدول التوجيه.
- show ip ospf database: مراجعة LSDB وأنواع الإعلانات.

### أخطاء ينبغي اختبارها

1. ضبط clock rate على الطرف الخطأ.
2. افتراض أن الجيرة ستعمل رغم اختلاف Network Type.
3. إغفال Hello/Dead Timers.
4. الخلط بين تكوين Neighbor Relationship وبين تعلم Route.
5. الاعتقاد أن Default Route تنتشر إلى OSPF من دون إعداد إعلانها.
6. تعديل عدة قيم بالتزامن دون تحديد السبب.

---

## 3. الربط بين المختبرين

Day 23 يعلم الطالب أن حالة الواجهة والمنفذ المنطقي وجدول التوجيه أشياء مختلفة يجب فحصها على مراحل. Day 28 يوسع نفس المنهج إلى OSPF: حالة الواجهة، الجيرة، LSDB، ثم Routing Table. لذلك يجب أن تتكرر في الأكاديمية طريقة تشخيص موحدة:

1. تحقق من Layer 1/2.
2. تحقق من إعداد الواجهة.
3. تحقق من العلاقة/البروتوكول.
4. تحقق من قاعدة المعلومات أو الجدول الناتج.
5. اختبر مسار البيانات فعلياً.
6. غيّر السبب المحدد فقط ثم أعد التحقق.

## 4. مصادر التوقيت والتحليل

- Day 23 Lab Companion transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/47
- Day 28 Lab Companion transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/57
- Jeremy Day 23 Lab: https://www.youtube.com/watch?v=8gKF2fMMjA8
- Jeremy Day 28 Lab: https://www.youtube.com/watch?v=Goekjm3bK5o
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
