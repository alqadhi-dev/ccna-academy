
# دراسة تحليلية معمقة — Day 50 DHCP Snooping + Day 51 Dynamic ARP Inspection

**الدورة:** Jeremy's IT Lab — CCNA 200-301 v1.1  
**المحاضرات:** Day 50 DHCP Snooping، Day 51 Dynamic ARP Inspection  
**المختبرات:** Day 50 DHCP Snooping Lab، Day 51 Dynamic ARP Inspection Lab  
**الحالة:** analysis-drafted، مع فصول ونصوص متزامنة من Companion المستقل غير الرسمي، وروابط فيديو Jeremy كما تظهر في فهرس المقاطع.  
**المحاضرة Day 50:** https://www.youtube.com/watch?v=qYYeg2kz1yE  
**المختبر Day 50:** https://www.youtube.com/watch?v=YMom_e545H4  
**المحاضرة Day 51:** https://www.youtube.com/watch?v=HwbTKaIvL6s  
**المختبر Day 51:** https://www.youtube.com/watch?v=oLF2mbmYMAk

---

## الجزء الأول — Day 50: DHCP Snooping

### 1. ترتيب شرح Jeremy

| التوقيت | الفصل |
|---|---|
| 00:00 | Trusted / Untrusted Ports |
| 04:25 | DHCP Starvation وDHCP Poisoning |
| 09:15 | DHCP Messages وFiltering |
| 12:41 | Configuration وBinding Table |
| 14:54 | Rate Limiting |
| 17:22 | Option 82 |
| 20:27 | Quiz |

يبدأ الدرس بتحديد الثقة على منافذ السويتش، ثم يوضح لماذا لا ينبغي قبول DHCP Offers من أي منفذ. بعد ذلك يربط الميزة بقاعدة Binding Table وحدود معدل الرسائل، وينتهي بحالة Option 82 التي تسبب مشكلة عندما تنتقل الرسالة بين سويتشات.

### 2. الفكرة التي يجب أن يفهمها المتعلم

DHCP Snooping وظيفة Layer 2 على Switch تراقب رسائل DHCP وتحدد أي المنافذ يُسمح أن تأتي منها رسائل الخادم. جميع المنافذ غير موثوقة افتراضياً؛ لذلك يحدد مسؤول الشبكة منفذ الجهة التي يوجد فيها DHCP Server أو Relay بوصفه Trusted وفق الطوبولوجيا.

لا يعني Trusted أن المنفذ آمن لكل أنواع الحركة؛ الثقة هنا مرتبطة بمرور رسائل DHCP Server من المنفذ. لذلك يجب عدم نقل إعداد الثقة إلى منافذ أجهزة المستخدمين دون سبب تصميمي واضح.

### 3. التسلسل المفاهيمي

1. **DHCP Discover/Request:** رسائل العميل لطلب العنوان.
2. **DHCP Offer/ACK:** رسائل الخادم التي تعرض/تؤكد الإعداد.
3. **Trust boundary:** السويتش يفرق بين جهة الخادم وجهة المستخدم.
4. **DHCP Snooping Binding Table:** يسجل معلومات مثل VLAN وMAC وIP والمنفذ ومدة الإيجار.
5. **Rate limiting:** يحد من عدد رسائل DHCP المقبولة على منافذ معينة.
6. **Option 82:** معلومات Relay Agent التي يمكن أن تضيفها أجهزة الشبكة إلى الرسائل؛ يجب أن تتعامل السويتشات معها باتساق.

### 4. المختبر — الفصول

| التوقيت | النشاط |
|---|---|
| 00:00 | إعداد R1 بوصفه DHCP Server |
| 01:41 | تفعيل DHCP Snooping على SW1 وSW2 |
| 03:02 | تشخيص مشكلة Option 82 |
| 05:11 | Boson NetSim والختام |

### 5. تحليل مثال المختبر

**المرحلة A — DHCP Server على R1**
- يستثني الفيديو العناوين 192.168.1.1 إلى 192.168.1.9 من Pool.
- ينشئ DHCP Pool للشبكة 192.168.1.0/24.
- يحدد 192.168.1.1 بوصفه Default Router للعملاء.

الأهمية: لا ينبغي أن يوزع DHCP عناوين محجوزة لواجهات الراوتر أو الخوادم أو الإدارة.

**المرحلة B — DHCP Snooping على SW1**
- تفعيل DHCP Snooping عالمياً.
- تفعيلها على VLAN 1 المستخدمة في السيناريو.
- جعل G0/2، المتجهة نحو R1، Trusted.
- بقية المنافذ تبقى Untrusted في التصميم.

الأمرين منفصلان: تفعيل الخاصية عالمياً لا يكفي وحده؛ يجب تفعيلها أيضاً على VLAN المستهدفة.

**المرحلة C — تكرار الإعداد على SW2**
يطبق الإعداد على SW2 مع تحديد منفذ الارتباط إلى SW1 وفق مسار DHCP Server. يجب أن يطابق الطالب الرسم الفعلي قبل تعيين trust؛ لا يجوز حفظ اسم منفذ ثابت من مثال ثم نقله إلى أي طوبولوجيا.

**المرحلة D — فشل التجديد بسبب Option 82**
- يطلب PC1 تجديد عنوانه.
- يضيف Switch معلومات Option 82.
- يرى Switch upstream هذه الرسالة على منفذ غير موثوق، فيسقطها ويظهر سبب الإسقاط في Syslog.
- يوضح Jeremy أن تعطيل إضافة Option 82 في هذا السيناريو يعالج المشكلة لأن السويتش لا يعمل DHCP Relay Agent.
- بعد إعادة طلب العنوان يحصل PC1 على Lease بنجاح.

**لماذا هذا المثال مهم؟** لأنه يمنع الطالب من استنتاج أن أي فشل DHCP يعني أن Pool خاطئ. قد يكون الخادم يعمل والـ VLAN صحيحة، لكن رسالة DHCP تسقط بسبب حد الثقة أو طريقة التعامل مع Option 82.

### 6. أوامر/إعدادات ينبغي ربطها بوظيفتها

| الأمر/الإعداد | دوره |
|---|---|
| ip dhcp snooping | تفعيل DHCP Snooping عالمياً |
| ip dhcp snooping vlan 1 | تفعيلها على VLAN المقصودة |
| ip dhcp snooping trust | تحديد منفذ موثوق لرسائل DHCP Server |
| no ip dhcp snooping information option | تعطيل إضافة Option 82 في السيناريو الذي يشرحه Jeremy |
| show ip dhcp snooping | التحقق من إعدادات الميزة |
| show ip dhcp snooping binding | قراءة قاعدة الربط |

لا يكفي حفظ الأوامر؛ يجب شرح لماذا يكون منفذ الخادم Trusted ولماذا تظل منافذ المستخدمين Untrusted.

### 7. أخطاء الفهم

1. تفعيل DHCP Snooping عالمياً ونسيان VLAN.
2. جعل منافذ المستخدمين Trusted.
3. الاعتقاد أن Binding Table تظهر كل جهاز بعناوين ثابتة؛ هي مرتبطة بمعلومات DHCP Snooping.
4. الخلط بين DHCP Snooping وDHCP Server.
5. تعطيل Option 82 في كل شبكة بلا فهم؛ قرار الفيديو خاص بالسيناريو الذي لا يعمل فيه السويتش DHCP Relay Agent.
6. افتراض أن كل فشل DHCP سببه Pool أو عنوان البوابة.

---

## الجزء الثاني — Day 51: Dynamic ARP Inspection (DAI)

### 8. ترتيب شرح Jeremy

| التوقيت | الفصل |
|---|---|
| 00:00 | ARP Review وGratuitous ARP |
| 05:35 | DAI Trust States وARP Poisoning |
| 09:02 | كيف تتحقق DAI من رسائل ARP |
| 11:34 | التكوين وRate Limiting |
| 15:42 | Optional Validation Checks |
| 19:04 | ARP ACLs وأوامر Show |
| 23:21 | Summary وQuiz |

يربط هذا الدرس ARP الذي درسه الطالب في Day 6 مع DHCP Snooping في Day 50. لا تبدأ الأكاديمية بكتابة أوامر DAI قبل أن تشرح لماذا يحتاج Switch إلى مصدر موثوق يراجع منه علاقة IP وMAC.

### 9. ما المشكلة التي تعالجها DAI؟

ARP يربط IPv4 address بعنوان MAC على الشبكة المحلية. إذا قبلت الأجهزة معلومات ARP غير صحيحة فقد تتغير علاقة IP/MAC في جداولها. Dynamic ARP Inspection تفحص ARP messages على Switch وتتحقق من بيانات Sender IP وSender MAC باستخدام مصدر ثقة مثل DHCP Snooping Binding Table أو ARP ACL.

**العلاقة بين Day 50 وDay 51:**
- DHCP Snooping ينشئ Binding Table من معلومات DHCP.
- DAI تستخدم هذه المعلومات للتحقق من ARP.
- الأجهزة ذات IP ثابت قد لا تملك Binding Entry؛ يمكن تعريف ARP ACL لها بدلاً من إسقاط رسائلها الصحيحة.

### 10. مفاهيم المحاضرة

**A. Trust States**
- منافذ DAI تكون Untrusted افتراضياً.
- يحدد المسؤول منافذ Trusted وفق الطوبولوجيا.
- إعداد الثقة يجب أن يتبع مسار ARP الفعلي، لا افتراضاً عاماً بأن كل Uplink موثوق.

**B. Validation**
يمكن أن تتحقق DAI من:
- Destination MAC في Ethernet Header مقابل Target MAC داخل ARP.
- Source MAC في Ethernet Header مقابل Sender MAC داخل ARP.
- اتساق عنوان IP في رسائل ARP وفق أنواع التحقق التي يتيحها IOS.

**C. Rate Limiting**
- DAI تفرض حدوداً على معدل ARP المستقبَل على الواجهة.
- يشرح Jeremy أن بعض الواجهات Untrusted لها حد افتراضي، بينما Trusted تختلف.
- Burst Interval يسمح بقياس العدد خلال فترة أطول من ثانية واحدة.
- عند تجاوز الحد قد تصبح الواجهة err-disabled؛ لذلك يجب فهم حد المعدل وآلية الاستعادة.

**D. ARP ACL**
- تستخدم للأجهزة ذات العناوين الثابتة التي لا تظهر في DHCP Snooping Binding Table.
- مجرد إنشاء ARP ACL لا يكفي؛ يجب ربطها بـ DAI على VLAN المناسبة.

### 11. المختبر — الفصول

| التوقيت | النشاط |
|---|---|
| 00:00 | إعداد DHCP Server ومراجعة DHCP Snooping |
| 03:25 | تكوين DAI على SW2 |
| 05:33 | تكوين DAI على SW1 والتحقق باستخدام DHCP clients |
| 08:02 | معاينة Boson NetSim |

### 12. تحليل المثال العملي

**المرحلة A — تجهيز المصدر الموثوق**
- يهيئ R1 خادماً لـ DHCP.
- يفعّل DHCP Snooping على SW1 وSW2.
- يحدد منافذ الثقة التي تتجه إلى جهة الخادم/السويتش المجاور بحسب الطوبولوجيا.

**المرحلة B — DAI على SW2**
- تفعيل DAI على VLAN 1.
- تفعيل فحوص التحقق الإضافية التي يطلبها المختبر.
- جعل G0/1 Trusted لأنه متصل بـ SW1 في هذه الطوبولوجيا.
- يفحص running-config ثم show ip arp inspection interfaces.

**المرحلة C — DAI على SW1**
- تفعيل DAI على VLAN 1.
- تعيين G0/0 Trusted وفق اتصال المختبر.
- قراءة حالة المنافذ ومقارنة Trusted/Untrusted.
- التحقق من أن عملاء DHCP يستطيعون إرسال ARP دون إسقاط الرسائل الصحيحة.

**المرحلة D — اختلاف Packet Tracer**
يلاحظ Jeremy اختلافاً في عرض Rate Limiting على منفذ Trusted في Packet Tracer مقارنة بما يتوقعه من وثائق Cisco ومن أجهزته الفعلية. لذلك يجب أن تعرض الأكاديمية هذه الملاحظة صراحةً: لا نعمم سلوك المحاكي على كل IOS أو العتاد.

### 13. أوامر DAI الأساسية ومعناها

| الأمر/الإعداد | الوظيفة |
|---|---|
| ip arp inspection vlan 1 | تفعيل DAI على VLAN 1 |
| ip arp inspection trust | جعل الواجهة Trusted |
| ip arp inspection validate dst-mac ip src-mac | تفعيل مجموعة فحوص الاتساق التي يعرضها الدرس |
| ip arp inspection limit rate 25 burst interval 2 | تحديد حد رسائل ARP على فترة زمنية |
| show ip arp inspection interfaces | عرض حالة الثقة والحدود لكل واجهة |
| show ip arp inspection | ملخص الإعدادات والإحصاءات |
| arp access-list ... | تعريف ربط ثابت مسموح بين IP وMAC |
| ip arp inspection filter ... vlan 1 | ربط ARP ACL بميزة DAI على VLAN محددة |

ينبغي أن يشرح المرجع أن فحوص التحقق الإضافية قد تختلف في الدعم بين Packet Tracer وIOS/NetSim؛ لا تعرض الأكاديمية أمراً غير مدعوم في المحاكي على أنه خطأ من المتعلم.

### 14. أخطاء الفهم التي يجب منعها

1. تفعيل DAI على VLAN واحدة والاعتقاد أنها تشمل كل VLANs.
2. عدم وجود DHCP Snooping Binding Table للأجهزة التي تعتمد DHCP.
3. نسيان ARP ACL للأجهزة ذات IP الثابت عندما تكون مطلوبة.
4. جعل كل منافذ السويتش Trusted.
5. الاعتقاد أن DAI بديل عن DHCP Snooping؛ هي تستخدم بياناته في التحقق.
6. الخلط بين ARP ACL وIP ACL.
7. تجاهل Rate Limiting وerr-disable recovery.
8. اعتبار اختلاف Packet Tracer عن IOS دليلاً على خطأ الإعداد.

## 15. ربط الدرسين داخل الأكاديمية

ينبغي أن يظهر التسلسل في مسار الطالب هكذا:
1. Day 6: ARP — ما عنوان MAC الذي يحتاجه المضيف ولماذا؟
2. Day 39: DHCP — كيف يحصل المضيف على IPv4 settings؟
3. Day 50: DHCP Snooping — من المسموح له بإرسال رسائل DHCP Server؟
4. Day 51: DAI — كيف نتحقق من أن ARP mapping متسق مع IP/MAC binding؟
5. Day 52 Mega Lab/التطبيقات الأمنية: كيف تعمل هذه الضوابط مع VLAN وPort Security وACLs في شبكة واحدة؟

## 16. معيار الإتقان بعد اليومين

يجب أن يكون المتعلم قادراً على:
- تمييز DHCP Server وClient وRelay Agent.
- تحديد Trusted/Untrusted على رسم طوبولوجيا.
- قراءة DHCP Snooping Binding Table.
- تفسير سبب إسقاط DHCP message عند وجود مشكلة Option 82.
- شرح كيف تستخدم DAI Binding Table أو ARP ACL.
- تحديد VLAN التي فُعّلت عليها DAI.
- قراءة Trusted state وRate Limit من أوامر Show.
- التمييز بين مشكلة حقيقية في IOS وحدود Packet Tracer.

## 17. مصادر التحقق

- Jeremy Day 50 Lecture: https://www.youtube.com/watch?v=qYYeg2kz1yE
- Jeremy Day 50 Lab: https://www.youtube.com/watch?v=YMom_e545H4
- Jeremy Day 51 Lecture: https://www.youtube.com/watch?v=HwbTKaIvL6s
- Jeremy Day 51 Lab: https://www.youtube.com/watch?v=oLF2mbmYMAk
- Companion Day 50 Lab/transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/101
- Companion Day 51 Lecture/transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/102
- Companion Day 51 Lab/transcript (secondary): https://ccna-study-guide.vercel.app/course/jitl/103
- Jeremy official course page: https://courses.jeremysitlab.com/p/ccna
