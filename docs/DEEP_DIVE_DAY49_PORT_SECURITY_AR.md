
# تحليل معمق — Day 49 Port Security (Lecture + Lab)

**الحالة:** analysis-drafted، مع مطابقة النص المتزامن للمحاضرة والمختبر من Companion، وهو فهرس مستقل غير رسمي.  
**المحاضرة:** https://www.youtube.com/watch?v=sHN3jOJIido  
**المختبر:** https://www.youtube.com/watch?v=zZwhrxKeGj8  
**صفحة الدورة الرسمية:** https://courses.jeremysitlab.com/p/ccna

## 1. ترتيب بناء الفكرة في المحاضرة

يبدأ Jeremy بسيناريو تبديل جهاز مصرح به بآخر ذي MAC مختلف، ثم يشرح تعريف Port Security وسبب استخدامه، وبعدها ينتقل إلى التكوين والتحقق، ثم إلى سلوك المخالفة، وأخيراً Aging وSticky Learning. القيمة التعليمية في هذا الترتيب أنه يربط الأمر بالنتيجة التي يراها مسؤول الشبكة، بدلاً من عرض مجموعة أوامر منفصلة.

### خريطة الفصول
| التوقيت | المحور |
|---|---|
| 00:00 | ما Port Security ولماذا نستخدمه |
| 07:52 | تفعيل Port Security واستعادة منفذ err-disabled |
| 15:11 | Violation Modes: shutdown / restrict / protect |
| 19:30 | Secure MAC Aging وأوامر Show |
| 22:35 | Sticky Secure MAC Addresses |
| 25:29 | ملخص واختبار |

## 2. المفهوم الأساسي

Port Security خاصية في Cisco Switch تحدد عناوين MAC المصدر المسموح لها بالدخول عبر واجهة معينة، وتحدد الحد الأعلى لعدد العناوين. هي قيد على منفذ Layer 2، وليست نظام مصادقة كامل لهوية المستخدم أو الجهاز.

### المثال الذهني
PC1 موصول بمنفذ Switch وعنوان MAC الخاص به مسموح. عند استبداله بـ PC2 ذي MAC مختلف، يلاحظ Switch أن إطاراً وصل من مصدر غير مصرح به. ينفذ الإجراء المختار للمخالفة. في الوضع الافتراضي Shutdown قد يصبح المنفذ err-disabled، ولذلك لا تكفي إعادة توصيل PC1؛ يلزم معالجة سبب المخالفة وإعادة تفعيل المنفذ.

## 3. عدد العناوين المسموح بها

القيمة الافتراضية تسمح بعنوان Secure MAC واحد. لكن المنفذ قد يخدم أكثر من جهاز، مثل IP Phone متصل به PC؛ عندها قد يرى Switch عنوان الهاتف وعنوان الحاسوب معاً. لذلك يحدد الحد بناءً على الطوبولوجيا الفعلية، لا بوضع قيمة واحدة لجميع المنافذ.

### شرط أساسي قبل التفعيل
يوضح Jeremy أن تفعيل Port Security قد يُرفض إذا كان المنفذ على وضع Dynamic Auto. يجب تعيين وضع Switchport صراحة إلى Access أو Trunk وفق وظيفة الوصلة، ثم تفعيل الميزة.

أوامر التحقق والإعداد التي يناقشها الدرس:
- show interfaces g0/1 switchport
- switchport mode access أو switchport mode trunk
- switchport port-security
- show port-security interface g0/1
- show interfaces status

## 4. Violation Modes

| الوضع | السلوك العام | ما يجب فهمه |
|---|---|---|
| Shutdown | يوقف الواجهة ويدخلها err-disabled | الوضع الافتراضي في شرح Jeremy |
| Restrict | يسقط الإطارات المخالفة ويبقي الواجهة عاملة، مع زيادة عداد المخالفات | مناسب عندما لا نريد إسقاط المنفذ كله |
| Protect | يسقط الإطارات غير المصرح بها دون نفس مستوى التنبيه/التسجيل | أقل وضوحاً للمراقبة |

لا يكفي حفظ الأسماء؛ يجب توقع حالة الواجهة والعدادات والسجلات لكل وضع، مع الانتباه إلى اختلاف تفاصيل المخرجات بين IOS وPacket Tracer.

## 5. استعادة err-disabled

يعرض الدرس معالجة سبب المخالفة ثم إعادة تشغيل المنفذ إدارياً، كما يشرح خيار تمكين errdisable recovery لسبب psecure-violation مع فترة استعادة. لا ينبغي جعل الاستعادة الآلية بديلاً عن معالجة سبب المخالفة؛ وإلا قد يعود المنفذ للعمل ثم يتوقف مرة أخرى.

## 6. Secure MAC Aging

- Secure MAC هو عنوان مضبوط يدوياً أو متعلم على منفذ Port Security.
- القيمة الافتراضية للـ aging time هي صفر، أي لا ينتهي العنوان تلقائياً.
- Absolute: يبدأ المؤقت عند التعلم ويزيل العنوان بعد انتهاء الوقت حتى لو استمر وصول إطارات منه.
- Inactivity: يعاد ضبط المؤقت عند وصول إطار من المصدر؛ استمرار النشاط يمنع انتهاء العنوان.
- العناوين المضبوطة يدوياً لا تتقادم افتراضياً بالطريقة نفسها؛ يوجد خيار منفصل للسماح بتقادمها.
- Sticky MAC لا تُزال بواسطة Secure MAC Aging في شرح Jeremy.

الأوامر المرتبطة:
- switchport port-security aging time 30
- switchport port-security aging type inactivity
- switchport port-security aging static
- show port-security interface g0/1
- show port-security

## 7. Sticky Secure MAC

عند تفعيل Sticky Learning، تُضاف العناوين المتعلمة ديناميكياً إلى running-config كإدخالات Sticky. لذلك قد تظهر في MAC address table على أنها STATIC رغم أن التعلم الأولي كان ديناميكياً.

نقطة مهمة في شرح Jeremy: Sticky entries تُضاف إلى running-config وليس startup-config. يجب حفظ running-config إلى startup-config حتى تبقى بعد إعادة التشغيل. تفعيل Sticky يحول العناوين الديناميكية الموجودة إلى Sticky entries.

الأوامر المرتبطة:
- switchport port-security mac-address sticky
- show running-config
- show mac address-table secure
- show port-security

## 8. المختبر — الفصول الزمنية

مدة YouTube الظاهرة في Companion تقارب 17:03، بينما صفحة الدورة الرسمية تعرض 8:20. يحتفظ المشروع بالقيمتين في حقلين منفصلين؛ ولا يستبدل إحداهما بالأخرى.

| التوقيت | النشاط |
|---|---|
| 00:00 | Port Security على منافذ PCs في SW1 |
| 02:47 | SW2: Restrict، حد 4 عناوين، وSticky Learning |
| 06:02 | إحداث مخالفات Restrict وShutdown |
| 08:34 | معاينة Boson NetSim والختام |

### المرحلة A — SW1: منافذ الحواسيب
يطبق Jeremy Port Security على Fa0/1 إلى Fa0/3 باستخدام interface range. الإعداد في المثال: Shutdown، عنوان MAC واحد لكل منفذ، Sticky معطل، وAging لمدة 60 دقيقة. عند محاولة التفعيل يظهر خطأ لأن المنافذ Dynamic Auto؛ بعد ضبطها Access ينجح التفعيل. ثم يتحقق من F0/1.

### المرحلة B — SW2: الوصلة إلى SW1
يطبق على G0/1 المتصل بـ SW1: Restrict، حد أربعة عناوين، وSticky Learning. يشرح سبب الرقم أربعة: ثلاث PCs إضافة إلى MAC الخاص بـ SW1 الذي تتعلمه SW2 من رسائل CDP. يستخدم Access لأن السيناريو فيه VLAN واحدة، مع الإشارة إلى أن trunk خيار محتمل في تصميم آخر.

### المرحلة C — إثبات التعلم
يرسل Ping من PCs الثلاثة إلى R1 عند 10.0.0.254 كي تتعلم المبدلات عناوين MAC. بعد ذلك تظهر أربع عناوين على SW2: PCs الثلاثة وSW1. تظهر العناوين Sticky في running-config وفي MAC table كـ STATIC رغم أن التعلم الأولي كان ديناميكياً.

### المرحلة D — اختبار Restrict على SW2
يضيف Jeremy عنواناً إلى SVI في SW1، ثم يرسل Ping من SW1. مصدر الإطار يكون MAC الخاص بالـ SVI، وليس MAC واجهة G0/1 الذي سبق تعلمه. لذلك تسقط SW2 الحركة المخالفة، ويبقى المنفذ Secure-Up ويزداد عداد المخالفات. يوضح هذا عملياً أن Restrict لا يوقف المنفذ كله.

### المرحلة E — اختبار Shutdown على SW1
يستخدم Jeremy تغييرا في MAC داخل Packet Tracer لإحداث مخالفة على منفذ PC. الغرض هو ملاحظة أثر Shutdown على حالة المنفذ، لا اعتبار MAC filtering وسيلة مصادقة مستقلة. MAC filtering وحده لا يثبت هوية جهاز موثوقة، ويجب اعتباره ضابط Layer 2 ضمن مجموعة ضوابط.

## 9. لماذا يهم مثال SW2؟

هذا هو المثال الأهم في المختبر: الحد أربعة لا يتعلق بعدد أجهزة المستخدمين فقط؛ لأن SW2 يتعلم أيضاً MAC الخاص بالمبدل المجاور من CDP. كما أن عنوان SVI على SW1 يولد MAC مصدر مختلفاً عن MAC الواجهة الفيزيائية الذي تعلمته SW2. بذلك يوضح المختبر الفرق بين MAC الخاص بمنفذ الجهاز وMAC الخاص بواجهة VLAN المنطقية.

## 10. قائمة تحقق الإتقان

| السؤال | ما يجب أن يثبته الطالب |
|---|---|
| لماذا رُفض الأمر أولاً على SW1؟ | لأن المنفذ كان Dynamic Auto ولم يضبط Access/Trunk صراحة |
| لماذا وضع SW2 الحد 4؟ | ثلاث PCs وMAC الخاص بـ SW1 الذي تعلمته من CDP |
| كيف نثبت Sticky Learning؟ | ظهور العناوين في running-config وMAC table كـ STATIC |
| ما الفرق بين Restrict وShutdown؟ | Restrict يسقط الحركة المخالفة ويبقي المنفذ Secure-Up؛ Shutdown يوقف المنفذ |
| هل Sticky محفوظ تلقائياً بعد إعادة التشغيل؟ | لا؛ يجب حفظ running-config إلى startup-config |
| هل Port Security مصادقة هوية قوية؟ | لا؛ هو قيد Layer 2 على MAC addresses وليس بديلاً عن مصادقة مؤسسية |

## 11. أخطاء يجب منعها

1. تفعيل Port Security قبل التحقق من Switchport Mode.
2. وضع maximum=1 على Uplink يمرر عدة عناوين.
3. الخلط بين Restrict وProtect وShutdown.
4. الخلط بين Secure MAC الديناميكي وSticky وStatic configured MAC.
5. نسيان أن aging time=0 يعني عدم التقادم.
6. الاعتقاد أن Sticky وحدها تحفظ الإعداد بعد reboot.
7. اعتبار Port Security بديلاً عن 802.1X أو مصادقة هوية المستخدم.
8. افتراض أن Packet Tracer يدعم كل الأوامر/المخرجات كما يدعمها IOS أو NetSim.

## 12. مصادر المراجعة

- Jeremy Lecture: https://www.youtube.com/watch?v=sHN3jOJIido
- Jeremy Lab: https://www.youtube.com/watch?v=zZwhrxKeGj8
- Companion Lecture and synchronized transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/98
- Companion Lab and synchronized transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/99
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
