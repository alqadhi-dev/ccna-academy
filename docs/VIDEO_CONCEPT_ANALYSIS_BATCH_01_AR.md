
# تحليل المفاهيم والأمثلة — الدفعة الأولى (Day 1–15)

**النطاق:** 16 محاضرة أساسية من Day 1 إلى Day 15. Day 11 يحتوي على محاضرتين منفصلتين.  
**الهدف:** بناء فهم للمفاهيم وتسلسل الأمثلة، وليس تلخيصاً عاماً أو نسخاً للنص المتزامن.  
**مصادر التحقق:** روابط YouTube الأصلية، فصول الفيديو، وسجلات المراجعة المتزامنة من CCNA Study Companion (مساعد مستقل غير رسمي).  
**حالة هذه الدفعة:** analysis-drafted؛ مسودة تحليل مفصلة تستلزم مراجعة نهائية مع الفيديو قبل تصنيفها content-analyzed أو academy-ready.

## كيف نقرأ هذه البطاقات؟

كل بطاقة تفصل بين:
- **ما يقدمه الفيديو:** المفاهيم وترتيب العرض والمثال الذي يظهر في محتوى الفيديو أو فصوله.
- **تحليل الأكاديمية:** لماذا بُني الشرح بهذا الترتيب وما العلاقة بين الأفكار.
- **مثال توضيحي من الأكاديمية:** مثال أصلي للتدريب، لا ننسبه إلى Jeremy.
- **ما يجب التحقق منه قبل النشر:** تفاصيل لا نثبتها إلا بعد مراجعة الفيديو نفسه.

---

## Day 1 — Network Devices

**الفيديو:** https://www.youtube.com/watch?v=H8W9oMNSuwo  
**الفصول:** 00:00 مقدمة؛ 02:13 معنى الشبكة وأنواع العقد؛ 05:15 Client/Server؛ 10:55 Switches/LANs؛ 14:04 Routers؛ 16:14 Firewalls؛ 20:10 المراجعة.

### مسار الفكرة
1. يبدأ الفيديو بتعريف الشبكة ومكوناتها؛ الهدف أن يفهم المتعلم أن الشبكة مجموعة عقد (Nodes) تتبادل البيانات عبر وصلات.
2. ينتقل إلى Client/Server لشرح أدوار الأطراف في الاتصال: العميل يبدأ طلب خدمة، والخادم يقدم الخدمة.
3. يعرض Switches وLANs لشرح الاتصال المحلي بين الأجهزة.
4. ينتقل إلى Router لشرح ربط شبكات IP مختلفة، ثم Firewall لفهم التحكم في المرور وفق سياسات أمنية.

### المعنى العميق
- **Switch ليس Router:** السويتش يمرر Ethernet frames داخل نطاق Layer 2/VLAN باستخدام MAC table، أما الراوتر فيختار مسار IP packet بين الشبكات اعتماداً على routing table.
- **Client/Server أدوار وليست أنواع أجهزة ثابتة:** قد يكون الحاسوب الشخصي Client في تطبيق، ويستضيف خدمة Server في تطبيق آخر.
- **Firewall وظيفة تحكم وليس مجرد صندوق:** قد يكون جهازاً مستقلاً أو وظيفة مدمجة في Router/Server/Cloud؛ المهم هو سياسة السماح والمنع.

### المثال الذي ينبغي أن يبنيه المرجع
شبكة مكتب فيها أجهزة موظفين وخادم ملفات:
- الأجهزة تتصل بـ Access Switch.
- بوابة الشبكة الافتراضية تكون واجهة Router أو Layer 3 device.
- Firewall يطبق قواعد المرور بين شبكة الموظفين وشبكة الخوادم أو الإنترنت.

### أخطاء الفهم الشائعة
- القول إن السويتش يربط الإنترنت مباشرة؛ قد يتصل بموجه، لكنه لا يقوم تلقائياً بوظيفة التوجيه.
- استخدام LAN وInternet كمترادفين؛ LAN نطاق محلي، والإنترنت شبكة عالمية مترابطة.
- افتراض أن Client وServer يعنيان دائماً جهازين مختلفين.

### نتيجة التعلم
يستطيع المتعلم رسم شبكة صغيرة، وتسميـة دور كل جهاز، وشرح أي جهاز يمرر الإطار داخل LAN وأي جهاز يوجّه الحزمة بين شبكتين.

---

## Day 2 — Interfaces and Cables

**الفيديو:** https://www.youtube.com/watch?v=ieTH5lVhNaY  
**الفصول:** 00:00 RJ-45/Ethernet؛ 03:07 المعايير وbits/bytes؛ 06:47 Copper Ethernet/IEEE 802.3؛ 09:11 UTP pinouts؛ 18:08 Auto MDI-X وGigabit pinouts؛ 20:24 Fiber؛ 26:28 UTP vs Fiber؛ 28:02 Quiz.

### مسار الفكرة
- يربط بين واجهة الشبكة والوسيط الفيزيائي المستخدم.
- يشرح دور Standards في جعل معدات من شركات مختلفة قابلة للتوصيل.
- ينتقل إلى UTP وترتيب الأسلاك، ثم Auto MDI-X، ثم الألياف الضوئية ومقارنة خصائصها.

### تحليل المفاهيم
- **RJ-45 وEthernet ليسا الشيء نفسه:** RJ-45 اسم متداول للموصل/المنفذ ذي الثمانية مواضع، أما Ethernet فهو عائلة معايير اتصال تشمل طبقات وخصائص متعددة.
- **Straight-through وCrossover:** ترتيبات أسلاك مختلفة تاريخياً بحسب نوع طرفي الاتصال؛ Auto MDI-X يجعل كثيراً من الأجهزة الحديثة قادرة على اكتشاف الترتيب المناسب تلقائياً.
- **UTP وFiber:** النحاس ينقل إشارة كهربائية، والألياف تنقل نبضات ضوئية. الاختيار يتأثر بالمسافة والبيئة والتداخل ومتطلبات السرعة والتكلفة.
- **Single-mode vs Multi-mode:** نوعان من الألياف تختلف خصائص انتشار الضوء ومسافات الاستخدام الشائعة؛ لا ينبغي اختزال الاختيار في "الأسرع دائماً".

### المثال التعليمي
عند ربط PC بمبدل، ابدأ بتحديد نوع الواجهات، نوع المنفذ، المسافة، والوسط المتاح. بعد ذلك حدّد إن كان Copper أو Fiber مناسباً. لا تختَر الكابل من حفظ اسم الجهاز فقط.

### أخطاء شائعة
- الخلط بين سرعة الرابط ومعدل نقل البيانات الفعلي للتطبيق.
- الاعتقاد أن كل كابل Fiber متطابق.
- اعتبار crossover شرطاً ثابتاً لكل وصلة بين جهازين متماثلين في الأجهزة الحديثة رغم دعم Auto MDI-X.

### نتيجة التعلم
يختار المتعلم وسيط الاتصال المناسب ويشرح لماذا تؤثر المعايير والموصلات وترتيب الأسلاك على عمل الرابط.

---

## Day 3 — How the TCP/IP Model Actually Works

**الفيديو:** https://www.youtube.com/watch?v=yM-XNq9ADlI  
**الفصول:** 00:00 Protocols/Standards/TCP-IP history؛ 05:02 IEEE/IETF؛ 07:02 Layered Models؛ 15:36 خمس طبقات في Client/Server؛ 19:57 شرح الطبقات؛ 27:34 Encapsulation/Decapsulation/PDUs؛ 33:13 التفاعل بين الطبقات؛ 36:00 OSI/Review.

### مسار الفكرة
- يبدأ ببروتوكولات ومعايير الاتصال والجهات التي تطورها.
- يشرح لماذا نستخدم نماذج طبقية لتقسيم عملية الاتصال المعقدة.
- يربط الطبقات بمثال Client/Server.
- يشرح وحدات البيانات والتغليف وإزالة التغليف.
- يقارن النموذج العملي TCP/IP بنموذج OSI المرجعي.

### تحليل المفاهيم
- **Layering هو تقسيم للمسؤوليات:** كل طبقة تقدم خدمة للطبقة الأعلى وتستخدم خدمة من الطبقة الأدنى.
- **Encapsulation:** كل طبقة تضيف معلومات تحكم مناسبة؛ التطبيق ينتج بيانات، النقل يضيف معلومات المنافذ والتحكم، IP يضيف عناوين المصدر/الوجهة، Ethernet يضيف عناوين MAC ومعلومات الإطار.
- **PDU:** اسم وحدة البيانات يتغير حسب الطبقة والسياق؛ عادةً Segment (TCP) أو Datagram (UDP)، Packet في IP، Frame في Ethernet، Bits على الوسط.
- **Peer communication:** بروتوكولات المستوى نفسه على الطرفين تتبع قواعد مشتركة، رغم أن البيانات فعلياً تمر عبر طبقات الجهاز الوسيط.
- **المعيار والجهة:** IEEE له دور بارز في معايير LAN مثل Ethernet وWi-Fi، وIETF تنشر RFCs لبروتوكولات الإنترنت.

### المثال المرافق
طلب صفحة ويب من Client إلى Server:
- HTTP request كبيانات تطبيق.
- TCP يضيف source/destination ports ويعالج النقل الموثوق.
- IP يضيف عناوين IP.
- Ethernet يضيف MAC للوصلة المحلية.
- عند الاستقبال تُزال معلومات التغليف تدريجياً وتُسلّم البيانات إلى التطبيق.

هذا المثال توضيحي مبني على الإطار الذي يشرحه الفيديو، وليس اقتباساً حرفياً من الشرح.

### أخطاء شائعة
- القول إن كل طبقة تضيف عنواناً؛ لكل طبقة حقولها ووظيفتها الخاصة.
- افتراض أن MAC Address يرافق الحزمة بنفس القيمة من المرسل إلى المستقبل عبر كل الراوترات.
- حفظ أسماء الطبقات دون فهم وظيفة كل طبقة.

### نتيجة التعلم
يرسم المتعلم عملية التغليف في الإرسال وإزالة التغليف عند الاستقبال، ويسمي PDU في كل طبقة ويفسر دور العناوين المختلفة.

---

## Day 4 — Intro to the CLI

**الفيديو:** https://www.youtube.com/watch?v=IYbtai7Nu2g  
**الفصول:** 00:00 IOS/CLI؛ 01:42 Console؛ 05:21 User/Privileged EXEC وshortcuts؛ 09:35 Global Configuration؛ 14:33 running-config/startup-config؛ 17:14 Password encryption وenable secret وno؛ 22:06 Command Review؛ 24:13 Quiz.

### مسار الفكرة
يبدأ من طريقة الوصول إلى جهاز Cisco عبر Console، ثم يعرض أوضاع CLI، ثم ينتقل إلى إعدادات الجهاز وحفظها، وأخيراً إلى حماية الوصول.

### تحليل المفاهيم
- **User EXEC:** وصول محدود للأوامر الأساسية.
- **Privileged EXEC:** يسمح بأوامر تحقق وإدارة أوسع، ويظهر غالباً بعلامة #.
- **Global Configuration:** وضع تغيير إعدادات الجهاز، والدخول إليه من privileged EXEC.
- **running-config:** الإعداد الجاري في الذاكرة النشطة.
- **startup-config:** الإعداد المحفوظ الذي يُستخدم عند الإقلاع.
- **enable secret:** كلمة مرور privileged EXEC مخزنة بصيغة آمنة/مجزأة بحسب المنصة؛ وهي الخيار المفضل على enable password.
- **no:** في كثير من الأوامر يعكس الإعداد أو يزيله، لكنه ليس قاعدة سحرية لكل صياغة؛ يجب قراءة سياق الأمر.

### مثال تسلسل عمل صحيح
1. الاتصال بالـ Console.
2. الانتقال إلى privileged EXEC.
3. الدخول إلى global configuration.
4. تغيير hostname.
5. إجراء التحقق.
6. حفظ الإعدادات النشطة في startup-config.

### ما يجب أن يتعلمه الطالب
ألا يخلط بين تغيير الإعداد وحفظه؛ قد ينجح الأمر ويظل التغيير غير محفوظ بعد إعادة التشغيل.

### أخطاء شائعة
- محاولة تنفيذ أمر global config في EXEC mode.
- الخلط بين copy running-config startup-config وبين أمر يغيّر running-config.
- الاعتماد على enable password وحده مع وجود enable secret.

### نتيجة التعلم
يقرأ المتعلم prompt ويميّز الوضع الحالي، ويختار الأمر الصحيح ويحفظ التغييرات ويتحقق منها.

---

## Day 5 — Ethernet LAN Switching (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=u2n762WG0Vo  
**الفصول:** 00:00 Layer1/Layer2 وLAN؛ 04:40 Ethernet Frame؛ 13:53 MAC؛ 15:19 Hex؛ 19:37 MAC learning/flooding على Switch واحد؛ 26:16 التعلّم عبر Switchين؛ 31:31 Quiz.

### مسار الفكرة
يبدأ بتذكير بوظيفة LAN وطبقتي Physical/Data Link، ثم يركز على Ethernet frame وMAC address، وبعدها يشرح كيف يتعلم السويتش عناوين الأجهزة من الإطارات الواردة.

### تحليل المفاهيم
- السويتش يتعلم Source MAC من الإطار الوارد ويربطه بالمنفذ الذي دخل منه.
- عند وصول إطار إلى Destination MAC معروف يمرره إلى المنفذ المناسب.
- عند عدم معرفة الوجهة، يحدث Unknown Unicast Flooding ضمن VLAN/نطاق Layer 2، عدا منفذ الدخول.
- Broadcast frame يُرسل إلى منافذ VLAN المناسبة وفق سلوك Layer 2.
- السويتش لا يتعلم عنوان الوجهة من الإطار الوارد؛ عملية التعلم الأساسية من Source MAC.

### مثال تدريبي
PC-A يرسل أول إطار إلى PC-B:
- السويتش يسجل MAC الخاص بـ PC-A على المنفذ الداخل.
- إذا لم يعرف MAC الخاص بـ PC-B، يفلود الإطار.
- يرد PC-B؛ يتعلم السويتش MAC الخاص به على منفذ دخوله.
- بعد ذلك يمكن تمرير الإطارات المعروفة بشكل أكثر تحديداً.

### أخطاء شائعة
- القول إن السويتش يفلود كل إطار دائماً.
- الاعتقاد أن السويتش يتعلم Destination MAC من الإطار المرسل.
- نسيان أن جداول MAC مرتبطة بـ VLAN والسياق Layer 2.

### نتيجة التعلم
يتوقع المتعلم كيف ستتغير MAC address table بعد كل إطار، ويحدد متى يحدث flooding ومتى يحدث forwarding محدد.

---

## Day 6 — Ethernet LAN Switching (Part 2)

**الفيديو:** https://www.youtube.com/watch?v=5q1pqdmdPjo  
**الفصول:** 00:00 حجم Ethernet header والحد الأدنى؛ 02:35 سبب الحاجة إلى ARP؛ 06:16 ARP Request/Reply؛ 12:01 ARP tables/GNS3؛ 15:23 Ping/Wireshark؛ 20:43 MAC table؛ 24:05 Padding/EtherType؛ 27:01 Quiz.

### مسار الفكرة
بعد أن شرح Day 5 كيف يتعلم السويتش MAC، يجيب Day 6 عن السؤال التالي: كيف يعرف المضيف MAC الوجهة عندما يملك عنوان IP فقط؟ هنا يقدم ARP، ثم يربط ذلك بـ Ping وWireshark ويعود لجدول السويتش.

### تحليل المفاهيم
- **ARP يحل عنوان IPv4 إلى MAC على الوصلة المحلية.**
- إذا كانت الوجهة ضمن الشبكة المحلية، يبحث المضيف عن MAC الخاص بالوجهة.
- إذا كانت الوجهة خارج الشبكة، يبحث عن MAC الخاص بالـ Default Gateway؛ لا يرسل ARP عبر الراوترات للبحث عن MAC مضيف بعيد.
- ARP Request عادة Broadcast، وARP Reply غالباً Unicast.
- **ARP Table** في المضيف تربط IPv4 مع MAC؛ أما **Switch MAC table** فتربط MAC مع منفذ/VLAN. وظيفتان مختلفتان.
- Ping يستخدم ICMP Echo Request/Reply، لكن أول Ping قد يتأخر بسبب ARP resolution.
- EtherType يحدد البروتوكول المحمول داخل Ethernet frame، وPadding يساعد في بلوغ الحد الأدنى لحجم الإطار.

### مثال التفكير
عند تنفيذ ping من PC-A إلى PC-B داخل نفس subnet:
1. يتحقق PC-A هل الوجهة محلية.
2. إذا لم يملك MAC الخاص بـ PC-B في ARP cache، يبث ARP Request.
3. يرد PC-B بعنوان MAC.
4. يرسل PC-A ICMP Echo داخل Ethernet frame موجه إلى MAC الخاص بـ PC-B.

إذا كانت الوجهة في شبكة أخرى، تتغير خطوة ARP إلى MAC البوابة الافتراضية.

### أخطاء شائعة
- اعتبار ARP table هي نفسها MAC table.
- افتراض أن ARP يستخدم عنوان IP البعيد للعثور على MAC البعيد.
- الخلط بين نجاح ping وبين وظيفة ARP؛ ARP يسبق نقل ICMP عندما لا توجد مطابقة مخزنة.

### نتيجة التعلم
يشرح المتعلم تسلسل ARP ثم ICMP، ويقرأ packet capture ويميز الحقول والعناوين في كل طبقة.

---

## Day 7 — IPv4 Addressing (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=3ROdsfEUuhs  
**الفصول:** 00:00 Layer 3/الراوترات؛ 06:19 عناوين IPv4؛ 08:20 Decimal/Hex/Binary؛ 12:56 التحويل؛ 20:06 Network/Host portions؛ 23:59 Classes/Loopback؛ 30:14 Netmasks/Network/Broadcast؛ 35:19 Quiz.

### مسار الفكرة
ينقل المتعلم من اتصال الأجهزة داخل LAN إلى الاتصال بين LANs. يقدم IPv4 كعنوان منطقي من 32 bit، ثم يبني القدرة على قراءة البتات والتحويل بينها قبل شرح network/host portions.

### تحليل المفاهيم
- كل IPv4 address يتكون من 32 bit موزعة على أربعة octets.
- Dotted Decimal طريقة مقروءة لعرض ثمانية بتات في كل octet.
- التحويل Binary/Decimal أساس فهم Subnet Mask وPrefix؛ لا يجب التعامل معه كمهارة حسابية منفصلة.
- Prefix length يحدد عدد بتات Network Portion؛ الباقي Host Portion.
- عنوان Network يحدد الشبكة، وعنوان Broadcast يحدد الإرسال إلى جميع hosts في subnet التقليدية.
- Classes تمثل نظاماً تاريخياً classful؛ يُستخدم لفهم بداية الدروس، بينما CIDR/prefix lengths هي الأساس في الشبكات الحديثة.
- Loopback عنوان خاص لاختبار TCP/IP محلياً على الجهاز.

### مثال توضيحي من الأكاديمية
للعنوان 192.168.10.25/24:
- /24 يعني أول 24 bit للشبكة.
- آخر 8 bits للمضيف.
- Network address: 192.168.10.0
- Broadcast: 192.168.10.255
- نطاق المضيفين التقليدي: 192.168.10.1 إلى 192.168.10.254.

هذا مثال من الأكاديمية لتوضيح الفكرة، وليس تأكيداً أنه المثال الرقمي المستخدم في الفيديو.

### أخطاء شائعة
- الاعتقاد أن أول جزء من العنوان دائماً Network والجزء الأخير دائماً Host دون قراءة Prefix.
- اعتبار Classes بديلة عن Subnet Mask في CIDR.
- نسيان أن Network/Broadcast لهما قواعد خاصة عند بعض Prefixes مثل /31 و/32 التي تأتي لاحقاً.

### نتيجة التعلم
يحول المتعلم عناوين IPv4 من Binary إلى Decimal، ويحدد Network/Host portions ويحسب Network وBroadcast address عند معرفة prefix.

---

## Day 8 — IPv4 Addressing (Part 2)

**الفيديو:** https://www.youtube.com/watch?v=FiAatRd84XI  
**الفصول:** 00:00 مقدمة؛ 00:39 خطة؛ 01:19 Classes review؛ 03:03 Maximum hosts؛ 05:39 First/Last usable؛ 09:34 show ip interface brief؛ 13:20 IPv4 configuration؛ 20:36 show interfaces؛ 22:26 descriptions؛ 22:54 إعداد الوصف؛ 23:56 Quiz.

### مسار الفكرة
يحوّل تعريف العنوان وPrefix إلى حسابات قابلة للتطبيق: عدد hosts، أول وآخر عنوان قابل للاستخدام، ثم تهيئة واجهات الراوتر وقراءة حالتها من CLI.

### تحليل المفاهيم
- إذا كان عدد بتات المضيف H، فالعدد التقليدي للعناوين القابلة للاستخدام في subnet هو 2^H - 2 بعد استثناء network وbroadcast؛ وهناك حالات خاصة مثل /31 و/32 يعالجها المقرر لاحقاً.
- أول عنوان قابل للاستخدام غالباً هو Network + 1، وآخر عنوان قابل للاستخدام Broadcast - 1 في subnet التقليدية.
- show ip interface brief يعطي ملخصاً سريعاً للواجهات والعناوين والحالة.
- إعداد عنوان IP يتطلب اختيار الواجهة الصحيحة، ثم تعيين العنوان والـ mask أو prefix، ثم التأكد من عدم وجود shutdown.
- show interfaces يعرض تفاصيل Layer 1/2 والحالة والأخطاء والإحصاءات.
- Interface Description يضيف توثيقاً تشغيلياً يساعد في فهم وظيفة الوصلة.

### مثال حقيقي من مختبر Day 8
المختبر يستخدم شبكات 15.0.0.0/8 و182.98.0.0/16 و201.191.20.0/24 في طوبولوجيا توضيحية؛ يضبط R1 ويعنون أجهزة PCs ثم يختبر Ping. استخدم هذا المثال الأصلي في المرجع لشرح اختلاف الأقنعة بين الشبكات، مع التأكد من مطابقة العناوين النهائية من ملف المختبر قبل نشر جدول كامل.

### أخطاء شائعة
- إدخال IP صحيح على interface خاطئة.
- نسيان no shutdown.
- الخلط بين واجهة up/up وواجهة ذات عنوان صحيح؛ يجب التحقق من الإعداد والاتصال.
- استخدام صيغة حساب hosts التقليدية دون الانتباه إلى حالات /31 و/32.

### نتيجة التعلم
يحسِب المتعلم host range، يهيئ واجهة Router، ويحكم على الحالة من أوامر Show لا من التخمين.

---

## Day 9 — Switch Interfaces

**الفيديو:** https://www.youtube.com/watch?v=cCqluocfQe0  
**الفصول:** 00:00 عتاد Switch؛ 03:09 الحالة الافتراضية؛ 06:24 show interfaces status والسرعة/duplex؛ 11:03 interface range وتعطيل المنافذ؛ 13:19 Half Duplex/Hubs/CSMA/CD؛ 18:08 Auto-negotiation؛ 21:59 counters/errors؛ 24:44 Quiz.

### مسار الفكرة
بعد أن تعلم الطالب عنونة Router interfaces، يقارنها بواجهات Switch، ثم يركز على خصائص Layer 1/2: speed وduplex، وإدارة منافذ عدة، وتشخيص حالة الرابط.

### تحليل المفاهيم
- **Speed** معدل بيانات الواجهة بالبت في الثانية، وليس بالضرورة throughput التطبيق.
- **Duplex** يحدد طريقة الإرسال والاستقبال؛ Half Duplex يسمح باتجاه واحد في اللحظة، وFull Duplex يدعم الإرسال والاستقبال معاً.
- CSMA/CD مرتبط ببيئات Ethernet نصف مزدوجة القديمة؛ لا ينبغي تطبيقه على Full Duplex switched Ethernet.
- Auto-negotiation يسمح للطرفين بالتفاوض على خصائص الرابط، لكن عدم التوافق قد يؤدي إلى أخطاء أو أداء سيئ.
- show interfaces status يعطي ملخصاً مناسباً للإدارة السريعة.
- interface range يساعد في تطبيق إعدادات متكررة على مجموعة منافذ.
- تعطيل المنافذ غير المستخدمة يقلل سطح التعرض التشغيلي ويمنع توصيل أجهزة غير مصرح بها.

### مثال توضيحي من الأكاديمية
إذا كان طرف Switch يفاوض على Full Duplex بينما الطرف الآخر مضبوط يدوياً على Half Duplex، فقد تظهر collisions أو late collisions/performance issues؛ يقرأ الطالب counters بدلاً من تغيير القيم عشوائياً.

### أخطاء شائعة
- ضبط speed/duplex يدوياً دون التحقق من الطرف الآخر.
- الخلط بين Port Status وVLAN assignment.
- تعطيل منفذ مستخدم أو uplink عند تطبيق interface range غير محدد بعناية.

### نتيجة التعلم
يقرأ المتعلم حالة المنافذ، يفسر speed/duplex وcounters، ويطبق إعدادات متكررة على منافذ محددة بدقة.

---

## Day 10 — The IPv4 Header

**الفيديو:** https://www.youtube.com/watch?v=aQB22y4liXA  
**الفصول:** 00:00 Encapsulation/PDU؛ 03:12 Version/IHL؛ 06:40 DSCP/ECN/Total Length؛ 10:03 Fragmentation؛ 12:15 TTL/Protocol/Checksum/Addresses/Options؛ 17:14 Wireshark؛ 24:48 Quiz.

### مسار الفكرة
يرجع إلى Encapsulation في Day 3، ثم يفحص IPv4 header حقلاً بعد حقل، وينتهي بتحليل packet capture كي يرى المتعلم الحقول في بيانات فعلية.

### تحليل المفاهيم
- Version يحدد IPv4.
- IHL يحدد طول IPv4 header بوحدات 32-bit words.
- DSCP/ECN يتعلقان بمعالجة جودة الخدمة والإشعار بالازدحام.
- Total Length يعبر عن طول IP packet كاملاً.
- Identification/Flags/Fragment Offset تتعلق بتجزئة IPv4 وإعادة تجميعه.
- TTL ينقص عند مرور الحزمة عبر الراوترات، ويمنع استمرارها بلا نهاية في وجود loops.
- Protocol يحدد بروتوكول الطبقة الأعلى المحمول (مثل TCP أو UDP أو ICMP).
- Header Checksum يتحقق من سلامة رأس IPv4، لا حمولة البيانات بأكملها.
- Source/Destination IP يحددان طرفي الاتصال المنطقي.

### تحليل مثال Wireshark
لا يكتفي الطالب بحفظ أسماء الحقول؛ يفتح Packet Details ويتبع:
1. Ethernet frame.
2. IPv4 packet بداخله.
3. قيم المصدر والوجهة وTTL وProtocol.
4. بروتوكول الطبقة العليا الذي يحدده حقل Protocol.

### أخطاء شائعة
- الخلط بين IPv4 Total Length وطول Ethernet Frame.
- الاعتقاد أن Header Checksum يحسب كل بيانات IP payload.
- اعتبار TTL مؤقتاً بالثواني، بينما هو hop limit عملياً يُخفض عبر الراوترات.
- الخلط بين DSCP ومعلومات VLAN PCP.

### نتيجة التعلم
يفسر المتعلم أهم حقول IPv4 Header من خلال capture حقيقية ويشرح أثرها على forwarding.

---

## Day 11 Part 1 — Routing Fundamentals

**الفيديو:** https://www.youtube.com/watch?v=aHwAm8GYbn8  
**الفصول:** 00:00 معنى Routing؛ 03:47 طوبولوجيا وعناوين R1؛ 07:54 Connected/Local routes؛ 14:49 Most Specific Matching Route؛ 18:19 تدريبات اختيار المسار؛ 20:53 الملخص؛ 25:42 Quiz.

### مسار الفكرة
يقارن بين Switching الذي تعلمه الطالب في Days 5–6 وبين Routing الذي يختار به Router أين يرسل IP packet. ثم يقرأ routing table ويشرح connected/local routes وLongest Prefix Match.

### تحليل المفاهيم
- Connected Route تظهر عندما تكون واجهة Layer 3 مهيأة بعنوان IP وحالتها التشغيلية مناسبة.
- Local Route تمثل عنوان IP الخاص بواجهة الراوتر نفسها، وغالباً تظهر كـ /32 في IPv4.
- عند وجود عدة مسارات تطابق عنوان الوجهة، يستخدم الراوتر الأكثر تحديداً (Longest Prefix Match)، أي أطول prefix مطابق.
- لا يساوي "أفضل مسار" بالضرورة أقل عدد hops؛ أول قرار في forwarding هو اختيار أكثر prefix تحديداً، ثم تتدخل آليات اختيار المسارات عند تعدد المسارات ذات الـ prefix نفسه.

### مثال توضيحي من الأكاديمية
جدول توجيه يحتوي:
- 10.0.0.0/8
- 10.1.0.0/16
- 10.1.2.0/24
لوجهة 10.1.2.99، يختار الراوتر /24 لأنه الأكثر تحديداً. هذا مثال تدريبي من الأكاديمية وليس عنواناً نؤكد أنه ظهر في فيديو جيريمي.

### أخطاء شائعة
- اختيار أقصر Prefix بدلاً من أطوله.
- الخلط بين Local Route وConnected Route.
- افتراض أن وجود route يعني بالضرورة نجاح الاتصال؛ يجب فحص next hop والواجهة والحالة والعودة.

### نتيجة التعلم
يقرأ المتعلم جدول توجيه ويختار المسار المناسب لوجهة معينة مع تفسير Longest Prefix Match.

---

## Day 11 Part 2 — Static Routing

**الفيديو:** https://www.youtube.com/watch?v=YCv4-_sMvYE  
**الفصول:** 00:00 Connected/Local routes على R2–R4؛ 06:21 Default Gateways وPC1 first packet؛ 12:04 تخطيط Static Routes؛ 17:14 إعدادها؛ 20:56 إعادة التغليف hop by hop؛ 23:00 Exit interface options؛ 25:59 Default Routes؛ 30:27 Quiz.

### مسار الفكرة
ينطلق من connected/local routes ثم يتتبع أول packet من PC1، وبعدها يخطط المسارات على عدة راوترات قبل تنفيذ static route. يشرح أن كل Router يحتاج معرفة كيفية الوصول إلى الشبكات المطلوبة.

### تحليل المفاهيم
- Default Gateway على جهاز المستخدم هو عنوان واجهة Layer 3 على الشبكة المحلية التي يستعملها للوصول إلى شبكات بعيدة.
- Static Route يحدد شبكة وجهة ووسيلة الوصول إليها (next-hop IP أو exit interface أو مزيج بحسب المنصة).
- يجب أن يملك كل راوتر على طول المسار ما يكفي من routes لإيصال الحزمة، كما يجب أن يوجد مسار للعودة.
- أثناء كل hop يعيد الراوتر بناء Layer 2 frame بما يناسب الوصلة التالية؛ لا يُعاد بناء IP packet من الصفر في مسار عادي (مع تغير حقول مثل TTL وheader checksum).
- Default Route خيار عام للوجهات التي لا تطابق مساراً أكثر تحديداً، وليس بديلاً عن فهم المسارات المباشرة والمتصلة.

### تحليل المثال
في طوبولوجيا متعددة الراوترات:
1. PC1 يقرر أن الوجهة خارج subnet المحلية.
2. يرسل الإطار إلى MAC البوابة الافتراضية.
3. يستلم الراوتر IP packet ويبحث عن route.
4. يرسل إلى next hop أو exit interface وفق المسار.
5. يتكرر القرار عند الراوتر التالي.
6. يجب التأكد من وجود مسار رجوع حتى تكتمل جلسة الاتصال.

### أخطاء شائعة
- كتابة static route على الراوتر الخطأ أو تجاهل شبكة العودة.
- الخلط بين Default Gateway على PC وDefault Route على Router.
- اختيار next-hop لا يمكن الوصول إليه.
- افتراض أن Exit Interface وNext-hop IP دائماً متبادلان دون مراعاة نوع الوصلة والتقنية.

### نتيجة التعلم
يخطط المتعلم جدول التوجيه قبل كتابة الأوامر، ويبرر next-hop/exit interface، ويتحقق من الاتصال في الاتجاهين.

---

## Day 12 — The Life of a Packet

**الفيديو:** https://www.youtube.com/watch?v=4YrYV2io3as  
**الفصول:** 00:00 Topology/MAC addresses؛ 03:54 PC1 ARPs for Default Gateway؛ 07:50 Router-to-Router forwarding؛ 11:48 Final delivery/return؛ 15:07 Quiz.

### لماذا هذا الفيديو مهم؟
جيريمي يصرح في بداية الفيديو أن أغلب مفاهيمه سبق تناولها، لكنه يجمعها كي يتأكد الطالب من فهم العملية الكاملة. ولذلك يجب ألا يتحول هذا اليوم إلى إعادة تعريف المصطلحات؛ قيمته في ربطها ضمن قصة واحدة.

### تحليل المثال
- يبدأ PC1 بتحديد أن الوجهة في شبكة بعيدة.
- يحتاج إلى MAC الـ Default Gateway المحلي، فيستخدم ARP إن لم تكن المطابقة مخزنة.
- يوجه Ethernet frame إلى البوابة، بينما IP packet يحمل وجهة الجهاز النهائي.
- كل Router يفحص IP destination ويختار next hop؛ يبني إطاراً جديداً للوصلة التالية.
- عند شبكة الوجهة، يستخدم الراوتر ARP للوصول إلى MAC الجهاز النهائي إذا احتاج.
- رحلة العودة تتطلب أيضاً routing صحيحاً.

### جدول التصور الذهني
| ما الذي نتابعه؟ | عبر الراوترات |
|---|---|
| Destination IP | يبقى عنوان الجهاز النهائي في المسار العادي دون NAT |
| Source IP | يبقى عنوان المصدر في المسار العادي دون NAT |
| Ethernet Source/Destination MAC | يتغيران بحسب الوصلة المحلية في كل hop |
| TTL | ينقص عند مرور الراوتر |
| Routing decision | يتكرر عند كل Router |

### أخطاء شائعة
- PC1 يبحث عن MAC الخاص بالمضيف النهائي خارج LAN.
- اعتبار عنوان MAC وسيلة عنونة عالمية عبر الإنترنت.
- الاعتقاد أن Router يمرر Ethernet frame نفسه كما استلمه.
- نسيان أن الاتصال يحتاج مسار عودة.

### نتيجة التعلم
يرسم المتعلم رحلة packet، ويستطيع كتابة MAC source/destination على كل وصلة مع IP source/destination على مستوى الاتصال النهائي.

---

## Day 13 — Subnetting (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=bQ8sdpGQu8c  
**الفصول:** 00:00 مقدمة؛ 01:19 الموضوعات؛ 01:53 Classes؛ 06:12 Address Assignment؛ 09:19 CIDR؛ 12:01 Usable Addresses؛ 17:46 /31؛ 20:12 /32؛ 21:10 CIDR notation؛ 22:27 Subnetting Scenario؛ 26:19 Quiz.

### مسار الفكرة
يبدأ بإطار Classful addressing ثم يوضح لماذا نحتاج إلى Classless Inter-Domain Routing. بعد ذلك يحسب عدد العناوين ويشرح الاستثناءات الخاصة بـ /31 و/32 قبل سيناريو subnetting.

### تحليل المفاهيم
- CIDR يعبّر عن Network Prefix بطول متغير بدلاً من الاعتماد على Classes الثابتة.
- عدد بتات Host = 32 - Prefix length.
- الصيغة التقليدية للعناوين القابلة للاستخدام في كل subnet هي 2^H - 2 للـ subnets المعتادة، مع استثناء /31 في point-to-point و/32 الذي يمثل عنوان host route.
- /31 يستفيد من العنوانين في وصلة point-to-point وفق المعيار الذي يشرح استخدامه.
- /32 يعبر عن عنوان واحد فقط، ويستخدم كثيراً في host routes/loopbacks.

### مثال توضيحي من الأكاديمية
Prefix /26 يعني 6 بتات للمضيف:
- إجمالي العناوين = 64.
- العدد التقليدي القابل للاستخدام = 62.
هذا مثال لتوضيح القانون، وليس بالضرورة رقماً ظهر في فيديو جيريمي.

### أخطاء شائعة
- استخدام /31 كأنه subnet مستخدمين اعتيادية ثم طرح عنواني network/broadcast.
- اعتبار /32 شبكة متعددة الأجهزة.
- الخلط بين CIDR prefix وبين Class A/B/C.

### نتيجة التعلم
يستنتج المتعلم عدد Host bits، ويحسب عدد العناوين، ويفسر الحالات الخاصة /31 و/32.

---

## Day 14 — Subnetting (Part 2)

**الفيديو:** https://www.youtube.com/watch?v=IGhd-0di0Qo  
**الفصول:** 00:00 Quiz review؛ 04:52 Subnet Increment shortcut؛ 06:40 Borrowing bits؛ 10:48 تحديد subnet التي ينتمي إليها host؛ 12:48 Class C subnet-size table؛ 14:18 Class B subnetting؛ 21:36 Quiz.

### مسار الفكرة
ينتقل من قانون عدد المضيفين إلى طريقة عملية وسريعة لتحديد حدود الشبكات الفرعية. يراجع quiz سابقاً ثم يستخدم Subnet Increment وBorrowing Bits والتطبيق على Class C وClass B.

### تحليل المفاهيم
- Borrowing bits يعني تحويل بعض بتات Host إلى Network لإنشاء subnets أكثر.
- Subnet increment/block size يتحدد من octet القناع الذي يحتوي على حد غير صفري وغير 255؛ طريقة 256 - mask octet تساعد في رؤية حدود الشبكات.
- لتحديد subnet المضيف، نبحث عن أقرب block boundary أقل من أو يساوي قيمة ذلك octet، مع مراعاة بقية octets وprefix.
- اختيار prefix يتأثر بعدد الشبكات المطلوب وعدد hosts لكل شبكة؛ لا يكفي تحسين أحدهما وإهمال الآخر.

### مثال توضيحي من الأكاديمية
/27 في شبكة 192.168.1.0/24:
- Block size = 32 في الـ octet الأخير.
- بدايات الشبكات: .0، .32، .64، .96، .128، .160، .192، .224.
- العنوان 192.168.1.70 ينتمي إلى الشبكة التي تبدأ بـ .64.
هذا مثال تدريبي مستقل لتوضيح طريقة block size.

### أخطاء شائعة
- تطبيق increment على octet خاطئ.
- الخلط بين Network Address وFirst Usable Host.
- حفظ جدول Class C دون فهم كيف يتغير octet بتغير Prefix.
- تحديد subnet من عنوان IP دون مقارنة قيمة host octet بحدود الـ blocks.

### نتيجة التعلم
يحدد المتعلم Network Address لأي IPv4 host معطى prefix، ويختار prefix لتلبية احتياجات hosts/subnets.

---

## Day 15 — Subnetting (Part 3 - VLSM)

**الفيديو:** https://www.youtube.com/watch?v=z-JqCedc9EI  
**الفصول المعتمدة من المصدر المتزامن:** 00:00 إجابة Class B quiz؛ 05:47 Class A؛ 10:22 FLSM vs VLSM؛ 12:55 توزيع Tokyo A وToronto B وToronto A؛ 17:46 Tokyo B وpoint-to-point؛ 21:40 Homework. قد تختلف الثواني عن بعض قوائم الفهرسة القديمة؛ راجع الفيديو الفعلي عند النشر.

### مسار الفكرة
يختم سلسلة subnetting بالانتقال من تقسيم متساوي الحجم إلى تقسيم متفاوت الحجم، ثم يبني خطة عناوين لعدة LANs وروابط point-to-point.

### تحليل المفاهيم
- FLSM يعطي كل subnet القناع نفسه حتى لو اختلفت احتياجاتها.
- VLSM يخصص أحجام subnets مختلفة بحسب عدد hosts المطلوب في كل شبكة، ما يسمح باستخدام مساحة العناوين بكفاءة أعلى.
- تخطيط VLSM يبدأ عادةً بأكبر احتياج أولاً، ثم يحجز أصغر prefix يلبي متطلبات كل LAN مع المحافظة على حدود صحيحة وعدم تداخل الشبكات.
- بعد تخصيص شبكات LAN، تُخصص شبكة للوصلة point-to-point. في المثال التقليدي يمكن استخدام /30؛ لكن /31 قد يكون مناسباً لوصلة point-to-point عندما تدعم البيئة ذلك.
- الفيديو يستخدم سيناريوهات بأسماء Tokyo LAN A وToronto LAN B وToronto LAN A وTokyo LAN B ثم وصلة Point-to-Point.

### مثال توضيحي من الأكاديمية
احتياجات 50 و20 و10 مضيفين:
- 50 hosts تحتاج 6 host bits على الأقل (62 عنواناً تقليدياً قابلاً للاستخدام) ⇒ /26.
- 20 hosts تحتاج 5 host bits على الأقل (30 usable) ⇒ /27.
- 10 hosts تحتاج 4 host bits على الأقل (14 usable) ⇒ /28.
ثم ترتب الشبكات من الأكبر إلى الأصغر داخل مساحة العناوين المتاحة، مع محاذاة كل Network Address إلى block boundary صحيح.

هذا مثال أكاديمي أصلي، لا ننسب هذه الأعداد إلى فيديو جيريمي.

### أخطاء شائعة
- ترتيب الاحتياجات من الأصغر إلى الأكبر دون سبب، ما قد يترك فجوات يصعب استثمارها.
- نسيان محاذاة الشبكة لحد block size المناسب.
- تداخل نطاقين عند توزيع العناوين.
- استخدام /30 تلقائياً لكل وصلة في كل تصميم دون فهم /31 أو دعم المنصة.

### نتيجة التعلم
يحوّل المتعلم متطلبات عدد المضيفين إلى Prefix لكل LAN، ويضع خطة VLSM غير متداخلة، ثم يختبرها في Packet Tracer.

---

## حالة هذه الدفعة وخطوات اعتمادها

| الفيديو | حالة التحليل |
|---|---|
| Day 1–10 | analysis-drafted |
| Day 11 Part 1 | analysis-drafted |
| Day 11 Part 2 | analysis-drafted |
| Day 12 | analysis-drafted |
| Day 13–15 | analysis-drafted |

لا تُعلن هذه الدفعة content-analyzed قبل مطابقة جميع أمثلتها وأوامرها مع الفيديو الكامل، وتوثيق كل أمر CLI ظهر فيه ومخرجاته ذات الصلة. ولا تُعلن academy-ready قبل إضافة الشرح التفصيلي الكامل، والتمارين، والإجابات المفسرة، والروابط الزمنية داخل صفحات الأكاديمية.

## مصادر الفيديو والفصول

- Day 1 — https://ccna-study-guide.vercel.app/course/jitl/0
- Day 2 — https://ccna-study-guide.vercel.app/course/jitl/3
- Day 3 — https://ccna-study-guide.vercel.app/course/jitl/5
- Day 4 — https://ccna-study-guide.vercel.app/course/jitl/7
- Day 5 — https://ccna-study-guide.vercel.app/course/jitl/9
- Day 6 — https://ccna-study-guide.vercel.app/course/jitl/10
- Day 7 — https://ccna-study-guide.vercel.app/course/jitl/12
- Day 8 — https://ccna-study-guide.vercel.app/course/jitl/13
- Day 9 — https://ccna-study-guide.vercel.app/course/jitl/15
- Day 10 — https://ccna-study-guide.vercel.app/course/jitl/17
- Day 11 Part 1 — https://ccna-study-guide.vercel.app/course/jitl/18
- Day 11 Part 2 — https://ccna-study-guide.vercel.app/course/jitl/19
- Day 12 — https://ccna-study-guide.vercel.app/course/jitl/22
- Day 13 — https://ccna-study-guide.vercel.app/course/jitl/24
- Day 14 — https://ccna-study-guide.vercel.app/course/jitl/25
- Day 15 — https://ccna-study-guide.vercel.app/course/jitl/26

**المصدر المرجعي لترتيب الدورة:** https://courses.jeremysitlab.com/p/ccna  
**قائمة YouTube الرسمية المرتبطة بالدورة:** https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ
