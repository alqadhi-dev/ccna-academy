
# تحليل تطبيقي معمق — Day 19 Lab: DTP & VTP

**الفيديو الأصلي:** https://www.youtube.com/watch?v=ngTns2vF_44  
**مدة YouTube في Companion:** 19 دقيقة تقريباً  
**مدة الدورة الرسمية:** 10:41  
**مصدر الفصول والنص المتزامن:** CCNA Study Companion، مصدر مستقل غير رسمي.  
**الحالة:** analysis-drafted.

## 1. خريطة الفصول

| التوقيت | المحور |
|---|---|
| 00:00 | Static trunks مع تعطيل DTP |
| 05:05 | VTP Server وTransparent وClient ومنافذ Access |
| 11:49 | معاينة NetSim لمختبر VTP Client |
| 17:10 | VTP Password |

## 2. بنية المثال

المختبر الأساسي يستخدم ثلاثة Switches وأربع VLANs:
- VLAN 10
- VLAN 20
- VLAN 30
- VLAN 40

يريد Jeremy جعل الوصلات بين المبدلات Trunks ثابتة، ثم تعطيل DTP على هذه الوصلات، وبعدها يستخدم VTP لمشاركة معلومات VLAN بين المبدلات. الترتيب مهم: DTP يعالج حالة الوصلة Trunk، أما VTP فيعالج نشر قاعدة بيانات VLAN؛ لا يقوم أحدهما بوظيفة الآخر.

## 3. المرحلة الأولى — قراءة الحالة قبل التعديل

يبدأ على G0/1 في SW1 ويستخدم:
- do show interface g0/1 switchport

فيخرج أن Administrative Mode هو Dynamic Auto، بينما Operational Mode هو Static Access في الوضع الحالي. كما أن trunk negotiation مفعّل، أي إن DTP frames تُرسل عبر المنفذ.

**لماذا هذه الخطوة مهمة؟** لأن الطالب لا ينبغي أن يفترض أن كون المنفذ متصلاً بمبدل آخر يجعله Trunk. يجب التمييز بين:
- Administrative Mode: ما أُعدّ على المنفذ.
- Operational Mode: الحالة التي يعمل بها فعلياً.
- Negotiation: هل يجري تبادل DTP للتفاوض على trunk؟

## 4. المرحلة الثانية — تثبيت Trunk وتعطيل DTP

يحدد Jeremy المنافذ التي تربط المبدلات:
- SW1: G0/1
- SW2: G0/1 وG0/2
- SW3: G0/1

ثم يضبطها Trunk بصورة صريحة ويوقف تفاوض DTP عليها. في Packet Tracer Simulation Mode يعرض إطارات STP وCDP وDTP قبل تعطيل التفاوض؛ وبذلك يستطيع المتعلم رؤية أن DTP بروتوكول فعلي يرسل frames، وليس مجرد اختيار في واجهة CLI.

**المغزى التشغيلي:** إذا كانت الوصلة يجب أن تكون Trunk وفق التصميم، فإن الإعداد الثابت يزيل الاعتماد على تفاوض ديناميكي غير مطلوب. تعطيل DTP يقلل الرسائل التفاوضية غير الضرورية، لكنه لا يعوض ضرورة تطابق إعدادات الطرفين.

## 5. المرحلة الثالثة — VTP Server وClient وTransparent

ينتقل الفيديو إلى VTP:
- Server ينشئ أو يعدّل معلومات VLAN في السيناريو.
- Client يستقبل تحديثات VLAN ولا ينشئ VLANs محلياً في تصميم المختبر.
- Transparent يختلف في كيفية تعامله مع قاعدة VLAN وتمرير إعلانات VTP بحسب الإصدار.

يستخدم Jeremy تمريناً مستقلاً في NetSim لهدف عملي: إعداد Switch بوصفه VTP Server، ثم التأكد من وصول تحديثات VLAN إلى Switch Client، ومنع العميل من إنشاء VLAN محلية غير مطلوبة.

### ما ينبغي على المتعلم التحقق منه
- اسم VTP Domain وتوافقه بين المبدلات.
- VTP Mode على كل Switch.
- وصول VLANs إلى Client.
- قدرة Server على نشر التغيير.
- عدم إنشاء VLAN محلية من جهاز مضبوط Client.
- Password/Version عندما تكون مطلوبة في السيناريو.

لا تحفظ الأكاديمية اسم وضع VTP وحده؛ بل تطلب من الطالب تفسير من يملك حق التعديل، ومن يستقبل التغييرات.

## 6. الفرق بين DTP وVTP

| المقارنة | DTP | VTP |
|---|---|---|
| الوظيفة | التفاوض على Trunk | توزيع معلومات VLAN |
| ما الذي يتغير؟ | حالة وصلة Switchport | VLAN database |
| سؤال التشخيص | هل الوصلة Operational Trunk؟ | هل قاعدة VLAN متزامنة؟ |
| دليل التحقق | show interfaces switchport / show interfaces trunk | show vtp status / show vlan brief |
| خطر الخلط | الاعتقاد أن VTP هو الذي ينشئ Trunk | الاعتقاد أن DTP ينشئ VLANs |

## 7. أخطاء التشخيص

1. رؤية منفذ بين Switches وافتراض أنه Trunk دون فحص Operational Mode.
2. تعطيل DTP قبل تثبيت إعداد Trunk الصحيح على الطرفين.
3. الخلط بين Trunk negotiation وبين VLAN propagation.
4. إدخال Switch إلى VTP domain دون فحص Mode/Domain/Version/Password/Revision Number.
5. اعتبار Client جهازاً يستطيع إنشاء VLAN محلياً مثل Server.
6. تفسير غياب VLAN من Switch Client باعتباره مشكلة Trunk فقط؛ قد تكون VTP settings هي السبب.
7. عدم التحقق من trunk بعد الإعداد، والاكتفاء بالنظر إلى running-config.

## 8. أسئلة الإتقان

**س1: لماذا كان SW1 في Operational Static Access رغم أن المنفذ متصل بمبدل آخر؟**  
لأن وضع المنفذ الإداري Dynamic Auto، والطرف المقابل لم يتفاوض معه ليصبح Trunk.

**س2: ماذا يكشف Simulation Mode قبل تعطيل DTP؟**  
أنه توجد DTP frames على الوصلة، إلى جانب بروتوكولات Layer 2 أخرى مثل STP وCDP.

**س3: هل VTP هو الذي يجعل الوصلة Trunk؟**  
لا. DTP أو الإعداد اليدوي يحدد Trunk state؛ VTP يوزع معلومات VLAN.

**س4: ما الذي ينبغي فحصه قبل إدخال Switch جديد إلى VTP domain؟**  
على الأقل VTP mode/domain/version/password وحالة Revision Number قبل السماح له بالتفاعل مع قاعدة VLAN القائمة.

## 9. ملاحظات للمرجع العربي

- لا تشرح DTP وVTP في فقرة واحدة دون فصل وظيفتهما.
- اشرح Administrative Mode وOperational Mode باستخدام مخرجات الأمر التي يبدأ بها Jeremy.
- اربط Simulation Mode بالمشهد الذي تظهر فيه DTP frames.
- افصل تمرين NetSim الإضافي عن Packet Tracer lab الأساسي، ولا توحّد مخرجات المنصتين.
- أي تحذير عن VTP revision number يجب ربطه بإجراءات آمنة عند إدخال Switch جديد، لا تحويله إلى خطوات قد تفسد قاعدة VLAN قائمة.

## 10. مصادر التحقق

- Jeremy Day 19 Lab: https://www.youtube.com/watch?v=ngTns2vF_44
- Companion synchronized transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/35
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
