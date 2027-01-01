
# دراسة تطبيقية معمقة — مختبرات VLANs: Day 16 وDay 17 وDay 18

**الدورة:** Jeremy's IT Lab — CCNA 200-301 v1.1  
**المصدر المرجعي لترتيب المنهج:** https://courses.jeremysitlab.com/p/ccna  
**المصدر المساعد للفصول والنص المتزامن:** CCNA Study Companion (غير رسمي).  
**الحالة:** analysis-drafted. فصول Day16 وDay18 مطابقة لفهرس Companion المتزامن؛ فصول Day17 Lab مبنية على وصف الفيديو الرسمي وبعض مواضع النص المتزامن، مع ضرورة مقارنة نسخة YouTube عند اعتماد النسخة التعليمية النهائية.

---

## 1. Day 16 Lab — VLANs (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=-tq7f3xtyLQ  
**مدة صفحة الدورة:** 10:35  
**مدة Companion/YouTube:** نحو 11 دقيقة.

### الفصول الزمنية
| التوقيت | الموضوع |
|---|---|
| 00:00 | نظرة عامة وعنونة أجهزة PC |
| 04:03 | واجهة الراوتر لكل VLAN |
| 06:26 | إعداد منافذ Access على Switch |
| 08:44 | اختبار الاتصال |

### كيف يبني Jeremy المثال؟
يذكر جيريمي أن المختبر يعيد استخدام سيناريو ثلاثة أقسام: Engineering وHR وSales. كل قسم ينتمي إلى VLAN مختلفة، ويبدأ التنفيذ بعناوين IP وSubnet Masks والبوابات الافتراضية لأجهزة الحاسوب، ثم يهيئ الواجهات على الراوتر، ثم يربط منافذ السويتش بـ VLANs الصحيحة.

**المعطيات التي يذكرها النص المتزامن:**
- VLAN 10 — Engineering.
- VLAN 20 — HR.
- VLAN 30 — Sales.
- شبكة التمرين 10.0.0.0/26.
- البوابة الافتراضية المستخدمة في مثال PC1 هي 10.0.0.62، وهي آخر عنوان قابل للاستخدام في subnet المثال.
- عنوان PC1 هو 10.0.0.1 مع القناع 255.255.255.192.

### التحليل العملي حسب المراحل

**المرحلة A — إعداد أجهزة PC**
1. افتح إعدادات PC1.
2. اضبط Default Gateway أولاً إلى 10.0.0.62.
3. اضبط عنوان PC1 إلى 10.0.0.1 والقناع /26.
4. كرر العملية على الأجهزة الأخرى مستخدماً عنواناً مناسباً في subnet الخاصة بها، وبوابة القسم المقابلة.

**ما الذي يتعلمه الطالب؟**
لا يكفي أن يكون عنوان IP صالحاً؛ يجب أن يكون Default Gateway داخل subnet نفسها وأن يتوافق مع واجهة Layer 3 التي ستوجّه حركة تلك VLAN.

**المرحلة B — إعداد واجهات Router**
- يربط كل VLAN بواجهة Router/منفذ مناسب في سيناريو المختبر.
- يجب أن يميّز الطالب بين عنوان واجهة الراوتر الذي يمثل بوابة الشبكة، وعنوان PC.
- لا نفترض أن كل شبكات VLAN تشترك في عنوان gateway واحد؛ لكل subnet بوابتها المناسبة.

**المرحلة C — إعداد Access Ports**
- ينشئ VLANs المطلوبة إذا لم تكن موجودة.
- يضبط منفذ كل PC ليكون Access Port.
- يعيّن كل منفذ إلى VLAN القسم الصحيح.
- يتحقق من جدول VLANs وعضوية المنافذ.

### المفهوم الأهم
Access Port ينتمي إلى VLAN واحدة في هذا السيناريو. السويتش لا يمرر الإطارات مباشرة بين VLAN 10 وVLAN 20 وVLAN 30؛ الاتصال بينها يحتاج جهاز Layer 3 (Router أو Multilayer Switch).

### تحقق وإتقان
على الطالب أن يثبت:
- كل PC يمتلك عنواناً ضمن subnet الصحيحة.
- Default Gateway صحيح.
- منفذ Access عضو في VLAN المناسبة.
- الأجهزة داخل VLAN نفسها تتواصل وفق إعداد المختبر.
- الوصول بين VLANs يعتمد على التوجيه عبر Layer 3، وليس على مجرد وجود VLAN.

### أخطاء شائعة
1. تعيين منفذ PC إلى VLAN غير التي ينتمي إليها الجهاز.
2. وضع Default Gateway في subnet مختلفة عن عنوان PC.
3. الاعتقاد أن إنشاء VLAN يفعّل Inter-VLAN Routing تلقائياً.
4. إعداد Router interface دون التأكد من حالتها.
5. اختبار الاتصال بين VLANs قبل وجود مسار Layer 3.

---

## 2. Day 17 Lab — VLANs (Part 2)

**الفيديو:** https://www.youtube.com/watch?v=iRkFE_lpYgc  
**مدة صفحة الدورة:** 11:30  
**فصول وصف Jeremy المنشورة:**
| التوقيت | الفصل |
|---|---|
| 00:00 | Introduction |
| 01:56 | Step 1 |
| 03:29 | Step 2 |
| 07:31 | Step 3 |
| 10:28 | Step 4 |
| 12:48 | Boson NetSim |

**ملخص موضوع الفيديو المؤكد:** إعداد Access Ports وTrunk Ports على Cisco Switch، ثم تكوين Inter-VLAN Routing باستخدام Router-on-a-Stick (ROAS). لا أضع عناوين Step 1–4 غير المنشورة في وصف Jeremy على أنها عناوين رسمية؛ يمكن إضافة أسماء أكثر وصفاً داخل الأكاديمية بعد مطابقة الفيديو كاملاً.

### المسألة التي يحلها المختبر
Day16 قسّم المستخدمين إلى VLANs على مبدل. Day17 يوسع هذا التصميم إلى أكثر من Switch؛ لذلك يحتاج إلى وصلة trunk تحمل عدة VLANs بين المبدلات، ثم Router-on-a-Stick لتمكين الاتصال بين VLANs.

### التحليل المفاهيمي
- Access Port يحمل حركة VLAN واحدة للأجهزة الطرفية.
- Trunk Port ينقل حركة عدة VLANs على الوصلة نفسها.
- 802.1Q tag يوضح VLAN التي ينتمي إليها الإطار.
- Native VLAN في إطار 802.1Q قد تمر دون tag، ولذلك يجب أن يكون إعدادها متوافقاً بين طرفي trunk.
- Allowed VLAN list تتحكم في VLANs التي يسمح بمرورها عبر trunk.
- ROAS ينشئ Subinterfaces على واجهة Router فعلية واحدة؛ كل Subinterface تمثل بوابة VLAN مختلفة وتستخدم dot1Q encapsulation للـ VLAN ID المعني.

### خطة التفكير التي يجب أن يشرحها المرجع
1. حدّد وصلات Switch-to-Switch.
2. ثبّت إعداد trunk على الطرفين بدلاً من الاعتماد على الافتراض.
3. تحقق من أن VLANs المطلوبة موجودة ومسموح بمرورها.
4. حدّد VLAN لكل Access Port.
5. أنشئ Subinterface لكل VLAN على Router.
6. اربط كل Subinterface بـ VLAN ID الصحيح وعنوان Gateway المناسب.
7. اختبر الاتصال داخل كل VLAN ثم بين VLANs.

### نقاط تشخيص
- إذا كان trunk يعمل لكن VLAN غير موجودة أو غير مسموح بها، فقد لا تعبر حركة تلك VLAN.
- إذا كان Native VLAN غير متطابق، قد تظهر سلوكيات غير متوقعة أو تحذيرات.
- إذا كانت Subinterface مرتبطة بـ VLAN ID خاطئ، فقد تستقبل حركة VLAN غير المقصودة أو لا تستقبل الحركة المطلوبة.
- نجاح الاتصال داخل VLAN لا يثبت أن ROAS يعمل؛ يجب اختبار الاتصال بين VLANs.

### أوامر تحقق تعليمية
هذه أوامر قائمة تحقق في الأكاديمية؛ لا ندعي أن كل أمر منها يظهر حرفياً في الفيديو:
- show vlan brief
- show interfaces trunk
- show interfaces switchport
- show ip interface brief
- show running-config interface
- ping بين مضيفين في VLANs مختلفة

### أخطاء شائعة
1. ضبط Trunk على طرف واحد فقط.
2. نسيان السماح بـ VLAN على trunk.
3. Native VLAN mismatch.
4. تعيين Access Port إلى VLAN خاطئة.
5. خطأ في encapsulation dot1Q أو VLAN ID على Router Subinterface.
6. نسيان عنوان Gateway على إحدى Subinterfaces.
7. اعتبار trunk وسيلة توجيه بين VLANs؛ trunk ينقل Layer 2 فقط.

---

## 3. Day 18 Lab — VLANs (Part 3)

**الفيديو:** https://www.youtube.com/watch?v=MQcCr3QW1vE  
**مدة صفحة الدورة:** 9:29  
**مدة Companion/YouTube:** نحو 25 دقيقة. احتفظ بالقيمتين في حقلين منفصلين.  

### الفصول الزمنية
| التوقيت | الموضوع |
|---|---|
| 00:00 | مقدمة واستبدال ROAS على R1 |
| 04:38 | Routed Port وDefault Route على SW2 |
| 07:38 | SVIs والتحقق |
| 10:55 | معاينة NetSim troubleshooting |

### ما الذي يتغير عن Day17؟
في Day17 كان Router-on-a-Stick يتولى التوجيه بين VLANs عبر Subinterfaces. في Day18 يستبدل المختبر ذلك بتوجيه Layer 3 على Multilayer Switch، ما يجعل المبدل نفسه يقوم بوظائف Layer 2 وLayer 3.

### المرحلة A — استبدال Router-on-a-Stick
- يزيل اعتماد التصميم على ROAS في R1.
- ينقل وظيفة Inter-VLAN Routing إلى Multilayer Switch.
- يجب التمييز بين منافذ Layer 2 switchports وبين الواجهات التي تعمل Routed Ports.

### المرحلة B — Routed Port وDefault Route على SW2
- يحول الوصلة المطلوبة إلى Routed Port بدلاً من بقائها switchport.
- يضبط عنوان IP على منفذ Layer 3.
- يضيف Default Route باتجاه الجهاز upstream المناسب.
- يتحقق من أن المبدل يملك مساراً للخروج إلى الشبكات غير المتصلة مباشرة.

**المفهوم:** الأمر no switchport يحول المنفذ من Layer 2 switchport إلى واجهة Layer 3 على المنصة التي تدعم ذلك. بعد ذلك يصبح من الممكن إسناد عنوان IP مباشرة إلى المنفذ.

### المرحلة C — SVIs
SVI (Switched Virtual Interface) واجهة Layer 3 منطقية مرتبطة بـ VLAN. يمكن استخدامها بوصفها Default Gateway لأجهزة VLAN على Multilayer Switch.

**ماذا يوضح المختبر؟**
- إعداد SVI لكل VLAN.
- ربط عنوان Gateway المناسب بالـ SVI.
- التحقق من حالة SVI.
- اختبار الوصول بين VLANs.

### شروط SVI up/up
لا يكفي إنشاء واجهة VLAN وإسناد IP إليها. يجب أن تتحقق المتطلبات التشغيلية، وأهمها في سيناريوهات Catalyst:
- VLAN موجودة ونشطة.
- وجود منفذ Layer 2 نشط ضمن VLAN وفق متطلبات المنصة.
- أن تكون الواجهة الافتراضية غير مطفأة إدارياً.
- التحقق من أي شروط إضافية تتعلق بـ autostate أو المنصة.

قد تظهر SVI بحالة down/down أو up/down إذا لم تكتمل الشروط. لذلك يجب أن يشرح المرجع كيف يقرأ الحالة بدلاً من افتراض أن وجود IP يعني أن البوابة تعمل.

### تحقق وإتقان
- show vlan brief: VLANs ومنافذها.
- show ip interface brief: SVI وRouted Port.
- show ip route: Connected Routes وDefault Route.
- show interfaces status: الحالة المادية للمنافذ.
- ping داخل VLAN وبين VLANs.
- قارن المسار قبل وبعد نقل التوجيه من Router إلى Multilayer Switch.

### أخطاء شائعة
1. إنشاء SVI دون وجود VLAN نشطة.
2. نسيان no shutdown على SVI في بيئة تتطلب ذلك.
3. افتراض أن SVI تعمل بمجرد إسناد عنوان IP.
4. الخلط بين Routed Port وAccess Port.
5. عدم تفعيل IP routing على Multilayer Switch عند الحاجة.
6. توجيه Default Route إلى Next Hop غير قابل للوصول.
7. نسيان اختبار الاتصال في الاتجاهين.

---

## 4. خريطة الاعتماد بين الأيام الثلاثة

| اليوم | المهارة الأساسية | لماذا يحتاجها اليوم التالي؟ |
|---|---|---|
| Day16 | إنشاء VLANs وتعيين Access Ports | يحدد تقسيم المستخدمين ونطاقات البث |
| Day17 | Trunks و802.1Q وROAS | يمد VLANs عبر أكثر من Switch ويتيح Routing بينها |
| Day18 | Multilayer Switch وSVIs وRouted Ports | ينقل وظيفة Inter-VLAN Routing إلى Layer 3 Switch |

## 5. أسئلة Mastery

**س1: لماذا لا يمرر Switch إطاراً مباشرة بين VLAN 10 وVLAN 20؟**  
لأن VLANs نطاقات Layer 2 منفصلة؛ يلزم Layer 3 routing للتواصل بينها.

**س2: ما الفرق بين Access Port وTrunk Port؟**  
Access Port يرتبط عادة بـ VLAN واحدة للأجهزة الطرفية، أما Trunk فيحمل عدة VLANs باستخدام VLAN tagging.

**س3: هل trunk يؤدي وظيفة Router-on-a-Stick؟**  
لا. trunk ينقل إطارات VLANs؛ ROAS هو الذي يوجه بينها عبر Subinterfaces على Router.

**س4: ما الفرق بين ROAS وSVI؟**  
ROAS يستخدم Subinterfaces على Router، بينما SVI واجهة Layer 3 منطقية على Multilayer Switch.

**س5: لماذا قد تكون SVI Down رغم وجود عنوان IP؟**  
لأن حالة SVI تعتمد أيضاً على وجود VLAN نشطة ومنافذ Layer 2 نشطة مستوفية للشروط التشغيلية، إضافة إلى حالتها الإدارية وإعدادات المنصة.

**س6: متى أستخدم Routed Port بدلاً من Trunk؟**  
عندما تكون الوصلة مطلوبة كوصلة Layer 3 مستقلة بين أجهزة توجيه/مبدلات، لا كوصلة Layer 2 تحمل VLANs متعددة.

## 6. مصادر التحقق
- Jeremy Day 16 Lab: https://www.youtube.com/watch?v=-tq7f3xtyLQ
- Companion Day 16 Lab transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/29
- Jeremy Day 17 Lab: https://www.youtube.com/watch?v=iRkFE_lpYgc
- Companion Day 17 Lab module: https://ccna-study-guide.vercel.app/course/jitl/31
- Jeremy Day 18 Lab: https://www.youtube.com/watch?v=MQcCr3QW1vE
- Companion Day 18 Lab transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/33
- Jeremy Day 18 Lecture: https://www.youtube.com/watch?v=OkPB028l2eE
- Companion Day 18 Lecture transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/32
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
