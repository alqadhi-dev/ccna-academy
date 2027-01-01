
# دراسة تطبيقية معمقة — مختبرات STP وRSTP: Day 20–22

**الدورة:** Jeremy's IT Lab — CCNA 200-301 v1.1  
**مصدر ترتيب الدروس:** صفحة Jeremy الرسمية https://courses.jeremysitlab.com/p/ccna  
**مصدر الفصول:** CCNA Study Companion (فهرس متزامن مستقل غير رسمي)، مع روابط فيديو Jeremy الأصلية.  
**الحالة:** analysis-drafted؛ يجب مطابقة تفاصيل Bridge IDs وPort Costs وأرقام المنافذ مع مشهد الفيديو قبل نشر نسخة PDF نهائية.

---

## 1. Day 20 — Analyzing STP Lab

**الفيديو:** https://www.youtube.com/watch?v=Ev9gy7B5hx0  
**مدة صفحة الدورة:** 10:31

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | مقدمة المختبر |
| 02:22 | حساب طوبولوجيا STP |
| 06:36 | التحقق باستخدام show spanning-tree |
| 11:11 | معاينة STP Lab في NetSim |

### لماذا يبدأ هذا المختبر بالحساب قبل CLI؟
الهدف أن يتعلم الطالب التنبؤ بأدوار المنافذ من معطيات الطوبولوجيا قبل أن ينظر إلى المخرجات. لذلك يخفي Jeremy Link Lights في Packet Tracer حتى لا يتعرف الطالب إلى المنافذ من ألوان الرسم، بل يحتاج إلى حساب Root Bridge وRoot Port وDesignated Port.

### التسلسل التحليلي

**المرحلة A — اختيار Root Bridge**
1. اقرأ Bridge ID لكل Switch.
2. قارن الأولوية أولاً.
3. إذا تساوت الأولوية، قارن MAC Address.
4. أقل Bridge ID يصبح Root Bridge.

**المرحلة B — تحديد Root Port**
لكل Switch غير الجذر:
1. احسب أو قارن Root Path Cost عبر المسارات المتاحة إلى Root Bridge.
2. اختر أقل Root Path Cost.
3. إذا حدث تعادل، تطبق قواعد STP الإضافية لكسر التعادل (مثل Bridge ID للجار ثم Port ID بحسب الحالة).
4. Root Port واحد فقط لكل Switch غير الجذر في هذا السياق.

**المرحلة C — تحديد Designated Port**
على كل Network Segment:
1. حدد أي Switch يعلن أفضل مسار إلى Root Bridge.
2. المنفذ الذي يعلن أفضل BPDU يصبح Designated Port لذلك Segment.
3. المنفذ الآخر لا يكون Designated على ذلك Segment، وقد يصبح Alternate/Blocking وفق نسخة STP.

### ما الذي يجب أن يكتبه الطالب قبل فتح CLI؟
جدول توقع مسبق:

| Switch | Bridge ID | Root Cost | Root Port المتوقع |
|---|---|---:|---|
| SW1 | من الرسم/البيانات | 0 إذا كان Root | لا يوجد |
| SW2 | من الرسم/البيانات | يحسب | يحدد بعد المقارنة |
| SW3 | من الرسم/البيانات | يحسب | يحدد بعد المقارنة |

هذا الجدول قالب تعليمي؛ لا يثبت أي Bridge ID أو منفذ بعينه ما لم تؤخذ بياناته من لقطة الفيديو/ملف المختبر نفسه.

### التحقق بعد الحساب
- استخدم show spanning-tree لقراءة Root ID وBridge ID وRoot Cost وأدوار المنافذ وحالاتها.
- قارن النتائج بتوقعك المكتوب.
- عند اختلاف النتيجة، لا تخمّن؛ راجع Bridge ID وPort Cost وقواعد tie-break.

### أخطاء الفهم
1. اختيار Root Bridge من موقعه في الرسم.
2. اختيار Root Port بناءً على أقصر كابل بدلاً من Root Path Cost.
3. الخلط بين Root Port وDesignated Port.
4. افتراض أن لكل Switch Root Port حتى الـ Root Bridge نفسه.
5. افتراض أن STP يزيل الوصلة فعلياً؛ هو يمنع forwarding على منفذ منطقي.
6. الاعتماد على Link Lights بدلاً من حساب البروتوكول.

### معيار الإتقان
يستطيع الطالب حساب Root Bridge وأدوار المنافذ قبل النظر إلى CLI، ثم يثبت الحساب من مخرجات show spanning-tree ويشرح أي اختلاف.

---

## 2. Day 21 — Configuring STP (PVST+) Lab

**الفيديو:** https://www.youtube.com/watch?v=5rpaeJNig2o  
**مدة صفحة الدورة:** 11:00

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | مقدمة وفحص طوبولوجيا STP الافتراضية |
| 03:52 | توزيع Root Bridge لتحقيق Load Balancing |
| 05:55 | Port Cost وPort Priority |
| 09:09 | PortFast وBPDU Guard ومعاينة NetSim |

### الفكرة التي يضيفها المختبر
بعد أن تعلم الطالب حساب STP في Day20، ينتقل Day21 إلى تغيير النتيجة عن قصد. الهدف ليس جعل كل المنافذ Forwarding؛ بل اختيار توزيع Root Bridge بحيث تسلك VLANs المختلفة مسارات مناسبة مع إبقاء الحلقات ممنوعة.

### المرحلة A — فحص الحالة الافتراضية
- اقرأ Root Bridge لكل VLAN.
- افحص Root Port وDesignated Port.
- سجّل المنافذ التي لا تمرر الحركة.
- لا تغير الإعدادات قبل تسجيل baseline؛ وإلا لن تعرف أثر التغيير.

### المرحلة B — Root Primary/Secondary لكل VLAN
في PVST+ قد تختلف شجرة STP من VLAN إلى أخرى. يمكن تصميم توزيع الأحمال بجعل SW1 هو Primary Root لـ VLAN معينة وSW2 هو Primary Root لـ VLAN أخرى، مع تعيين الجذر الثانوي المقابل.

**المغزى:** لا يعني Load Balancing أن بروتوكول STP يمرر كل الروابط داخل VLAN واحدة. بل يوزع الجذر عبر VLANs مختلفة حتى تستخدم كل VLAN مسارات Layer 2 ملائمة.

### المرحلة C — Port Cost وPort Priority
- Port Cost يؤثر في حساب Root Path Cost.
- Port Priority تدخل ضمن Port ID وتستخدم لكسر التعادل عند الحاجة.
- تعديل هذه القيم يغير اختيار المنفذ إذا كان هناك أكثر من مسار متقارب.
- يجب أن يشرح المرجع الفرق بين Bridge Priority التي تؤثر في انتخاب Root Bridge وبين Port Priority التي تؤثر في قرارات المنفذ.

### المرحلة D — PortFast وBPDU Guard
- PortFast يقلل تأخر انتقال منفذ طرفي إلى Forwarding.
- PortFast لا يعطل STP ولا يُعامل كميزة عامة لكل الروابط.
- BPDU Guard يحمي المنافذ الطرفية التي لا يُتوقع أن تستقبل BPDUs؛ استقبال BPDU قد يؤدي إلى err-disabled حسب الإعداد.
- يجب عدم الخلط بين BPDU Guard وBPDU Filter؛ فهما لا يؤديان الوظيفة نفسها.

### ما يجب أن يثبته الطالب
- لكل VLAN Root Bridge مقصود.
- Root Port وDesignated Port متوافقان مع التصميم.
- Port Cost/Port Priority لا تُغيّر إلا بناء على حاجة واضحة.
- PortFast/BPDU Guard يُطبقان على منافذ مناسبة لوظيفتها الطرفية.

### أخطاء الفهم
1. اختيار Root Bridge واحد لكل الشبكة ونسيان PVST+ يسمح بشجرة لكل VLAN.
2. الخلط بين Bridge Priority وPort Priority.
3. اعتبار Root Primary/Secondary ضماناً لتوزيع المرور تلقائياً دون فحص مسارات كل VLAN.
4. تشغيل PortFast على رابط بين Switches دون فهم المخاطر.
5. اعتبار BPDU Guard بديلاً عن PortFast أو STP.
6. عدم إعادة فحص show spanning-tree بعد التعديل.

---

## 3. Day 22 — Rapid STP Lab

**الفيديو:** https://www.youtube.com/watch?v=YG7r4XHy2JU  
**مدة صفحة الدورة:** 9:49

### الفصول
| التوقيت | النشاط |
|---|---|
| 00:00 | تحديد Root Bridge والمنفذ الاحتياطي على الجذر |
| 03:47 | توقع والتحقق من RSTP Port Roles |
| 06:14 | ضبط RSTP Link Types |
| 10:31 | معاينة NetSim |

### لماذا يأتي RSTP بعد STP؟
Day20 يركز على بنية الشجرة ودور المنافذ، وDay21 يضبط PVST+؛ أما Day22 فيأخذ نفس المشكلة ويشرح آلية تقارب أسرع عبر RSTP. لا ينبغي تدريسه كأنه بروتوكول منفصل تماماً عن STP؛ فهو يحافظ على منطق منع الحلقات مع تحسين انتقال الأدوار والحالات.

### تحليل المفاهيم التي يختبرها المختبر

**A. Root Bridge والـ Alternate/Backup**
- يحدد المتعلم Root Bridge أولاً.
- يراجع المنافذ الاحتياطية التي يمكن أن توفر مساراً بديلاً.
- يفرق بين Root Port الذي يربط Switch غير الجذر بأفضل مسار إلى Root وبين Alternate Port الذي يوفر مساراً بديلاً.

**B. RSTP Port Roles**
- Root: أفضل مسار من Switch غير الجذر نحو Root.
- Designated: أفضل منفذ على Segment لإرسال BPDUs والحركة باتجاه الجذر.
- Alternate: مسار بديل إلى Root.
- Backup: منفذ احتياطي على Segment مشترك في ظروف محددة؛ لا تخلطه مع Alternate.

**C. Link Types**
- Link Type يتأثر بطبيعة الوصلة، وFull-Duplex point-to-point يسمح بآليات انتقال أسرع.
- الوصلة Shared أو Half-Duplex لا تتصرف مثل Point-to-Point.
- لا ينبغي افتراض Link Type من شكل الرسم فقط؛ افحص الإعداد والخصائص التي يعتمد عليها البروتوكول.

### طريقة تنفيذ تدريب الأكاديمية
1. ارسم الطوبولوجيا وسجل Root Bridge.
2. توقع Port Roles لكل Switch.
3. افحص مخرجات show spanning-tree.
4. حدد Link Type لكل وصلة في السياق الذي يقدمه المختبر.
5. غيّر الإعداد المطلوب فقط.
6. أعد التحقق من الدور والحالة والتقارب.

### أخطاء الفهم
1. الخلط بين Port Role وPort State.
2. الاعتقاد أن RSTP لا يحتاج Root Bridge.
3. مساواة Alternate Port بـ Backup Port.
4. تجاهل Link Type عند محاولة فهم سرعة الانتقال.
5. افتراض أن كل منفذ غير Root يكون Alternate؛ قد يكون Designated أو Backup بحسب Segment.

### معيار الإتقان
يتنبأ المتعلم بأدوار RSTP ويشرح لماذا تكون وصلة معينة Alternate أو Designated، ويفسر كيف يؤثر نوع الرابط على التقارب.

---

## 4. مقارنة الأيام الثلاثة

| اليوم | ما يتعلمه المتعلم؟ | نوع المهمة |
|---|---|---|
| Day20 | حساب STP دون الاعتماد على ألوان المنافذ | تحليل طوبولوجيا |
| Day21 | تغيير Root Bridge وPort Cost وPort Priority وحماية منافذ Edge | تهيئة وتحسين |
| Day22 | أدوار RSTP وLink Types والتقارب | مقارنة وتشخيص |

## 5. أوامر تحقق تعليمية

هذه أمثلة أوامر تحقق مناسبة لتمارين الأكاديمية؛ لا ندعي أن كل أمر ورد حرفياً في كل فيديو:
- show spanning-tree
- show spanning-tree vlan 10
- show spanning-tree summary
- show interfaces status
- show running-config
- show spanning-tree interface

## 6. أسئلة Mastery

**س1: لماذا يخفي Jeremy Link Lights في Day20؟**  
حتى يحسب الطالب أدوار STP من Bridge ID وRoot Cost بدلاً من استنتاجها من لون المنفذ.

**س2: ما الفرق بين Root Port وDesignated Port؟**  
Root Port هو أفضل منفذ على Switch غير الجذر باتجاه Root Bridge، أما Designated Port فهو أفضل منفذ على Segment محدد لإرسال الحركة/BPDUs.

**س3: كيف يساعد PVST+ في توزيع الأحمال؟**  
يمكن تعيين Root Bridge مختلف لكل VLAN، فتختلف الشجرة ومسارات المرور بين VLANs.

**س4: هل PortFast يعطل STP؟**  
لا؛ هو يسرّع انتقال منفذ طرفي إلى Forwarding، بينما يظل STP موجوداً.

**س5: ما الفرق بين Alternate وBackup في RSTP؟**  
Alternate يوفر مساراً بديلاً إلى Root عبر Switch/Segment آخر، بينما Backup يظهر في حالة منافذ متعددة إلى Segment مشترك وفق قواعد البروتوكول.

**س6: لماذا يهم Link Type؟**  
لأنه يؤثر في آليات الانتقال السريع في RSTP؛ وصلة point-to-point full-duplex تختلف عن وصلة shared.

## 7. مصادر
- Jeremy Day20 Analyzing STP Lab: https://www.youtube.com/watch?v=Ev9gy7B5hx0
- Companion Day20 Lab (secondary): https://ccna-study-guide.vercel.app/course/jitl/37
- Jeremy Day21 Configuring STP Lab: https://www.youtube.com/watch?v=5rpaeJNig2o
- Companion Day21 Lab (secondary): https://ccna-study-guide.vercel.app/course/jitl/43
- Jeremy Day22 Rapid STP Lab: https://www.youtube.com/watch?v=YG7r4XHy2JU
- Companion Day22 Lab (secondary): https://ccna-study-guide.vercel.app/course/jitl/45
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
