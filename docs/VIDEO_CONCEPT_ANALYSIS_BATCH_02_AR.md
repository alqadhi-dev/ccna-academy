
# تحليل المفاهيم والأمثلة — الدفعة الثانية (Day 16–35)

**النطاق:** 20 محاضرة أساسية في موضوعات Switching وRouting وTransport وIPv6 وACL.  
**حالة الدفعة:** analysis-drafted.  
**مبدأ التوثيق:** التوقيت والعنوان مأخوذان من فهرس Companion المتزامن حيثما هو متاح، وهو مصدر مستقل غير رسمي؛ ترتيب المنهج يعتمد على صفحة Jeremy الرسمية. أمثلة الأكاديمية التوضيحية موسومة بوضوح ولا تُنسب إلى Jeremy.

---

## Day 16 — VLANs (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=cjFzOnm6u1g  
**الفصول:** 00:00 مقدمة؛ 01:25 LANs وBroadcast Domains؛ 04:40 لماذا لا تكفي Subnets وحدها؛ 10:03 ما الذي تفعله VLANs؛ 13:04 الإعداد الأساسي؛ 19:10 Quiz.

### المسار التعليمي
يبدأ جيريمي من معنى LAN ونطاقات البث، ثم يوضح مشكلة الاعتماد على التقسيم المنطقي في Layer 3 فقط، ويقدم VLAN باعتبارها وسيلة لتقسيم Layer 2 Broadcast Domain منطقياً. بعد المفهوم ينتقل إلى إعداد VLANs ومنافذ Access.

### تحليل المفاهيم
- VLAN تنشئ نطاق بث منطقي منفصلاً داخل البنية الفيزيائية نفسها.
- المنفذ Access ينتمي عادة إلى VLAN واحدة للبيانات؛ الإطار الداخل من الجهاز الطرفي يرتبط بتلك VLAN.
- VLAN ليست Subnet: VLAN مفهوم Layer 2، وSubnet مفهوم Layer 3. غالباً ما تصمم شبكة IPv4 مستقلة لكل VLAN، لكنهما ليسا المصطلح نفسه.
- السويتش لا يمرر إطارات Layer 2 بين VLANs مباشرة؛ يتطلب الاتصال بينهما جهاز Layer 3 مثل Router أو Multilayer Switch.
- عند تعيين منفذ إلى VLAN غير موجودة قد ينشئ IOS VLAN تلقائياً في بعض سياقات المنصة؛ يجب التحقق عبر show vlan brief بدلاً من الافتراض.

### المثال التعليمي
في سيناريو الأقسام:
- VLAN 10: Engineering.
- VLAN 20: HR.
- VLAN 30: Sales.
تتصل الأجهزة بمبدل واحد، لكن يبقى كل قسم في Broadcast Domain منفصل. في مختبر Day 16 تُستخدم عناوين من 10.0.0.0/26 وتكون البوابة .62 في المثال؛ يجب نقل تفاصيل عنوان كل PC من فيديو المختبر نفسه وليس استنتاجها من اسم VLAN فقط.

### أخطاء الفهم
- الاعتقاد أن إنشاء VLAN ينشئ تلقائياً اتصالاً بين VLANs.
- الخلط بين VLAN ID وIPv4 subnet number.
- الاعتقاد أن VLAN تحتاج Switch فيزيائياً منفصلاً لكل قسم.

### نتيجة التعلم
يشرح المتعلم الفرق بين LAN وVLAN وSubnet وBroadcast Domain، ويضبط VLAN وAccess Port ثم يتحقق من عضوية المنافذ.

---

## Day 17 — VLANs (Part 2)

**الفيديو:** https://www.youtube.com/watch?v=Jl9OOzNaBDU  
**الفصول:** 00:00 Multi-switch VLANs؛ 04:48 Trunk ports وVLAN tagging؛ 06:31 ISL و802.1Q وVLAN ranges؛ 13:45 Native VLAN؛ 16:06 Trunk configuration؛ 25:41 Router-on-a-Stick؛ 31:59 Quiz.

### المسار التعليمي
بعد إنشاء VLANs على مبدل، يطرح الفيديو مشكلة امتداد VLAN عبر عدة مبدلات. يقدم trunk port، ثم يشرح كيف تميز الإطارات المنتمية إلى VLANs مختلفة على الوصلة المشتركة، ثم يشرح Native VLAN وتهيئة trunk، وينتهي بـ Router-on-a-Stick.

### تحليل المفاهيم
- Access Port مخصص عادةً لـ VLAN واحدة، بينما Trunk يحمل حركة عدة VLANs على وصلة واحدة.
- IEEE 802.1Q يضيف VLAN tag إلى Ethernet frame حتى يعرف المبدل المستقبل VLAN التي ينتمي إليها الإطار.
- ISL هو أسلوب Cisco قديم لتغليف VLAN، بينما 802.1Q هو المعيار الشائع.
- Native VLAN في 802.1Q تمر إطاراتها عادة دون tag على وصلة trunk؛ يجب أن تتطابق إعدادات Native VLAN على الطرفين لتجنب سلوك غير متوقع.
- Allowed VLAN list تحدد VLANs المسموح بمرورها على trunk؛ وجود VLAN على السويتش لا يعني بالضرورة أنها مسموحة على كل trunk.
- Router-on-a-Stick يستخدم واجهة Router فعلية واحدة وSubinterfaces متعددة؛ كل subinterface ترتبط بـ VLAN عبر encapsulation dot1Q وعنوان بوابة مناسب.

### مثال الأكاديمية
مبدلان بينهما trunk:
- PC في VLAN 10 على SW1 يرسل إلى جهاز VLAN 10 على SW2؛ يحمل trunk الـ frame مع VLAN tag 10.
- حركة VLAN 20 تمر على trunk نفسه ولكن تحمل tag 20.
- عند Native VLAN قد يكون الإطار غير موسوم، ويستدل الطرف الآخر على VLAN وفق إعداد Native VLAN.
هذا مثال توضيحي؛ لا ننسب أرقام VLAN إلى الفيديو إلا حيث تطابقها مراجعة الفيديو.

### أخطاء الفهم
- وضع trunk على منفذ PC عادي دون سبب.
- افتراض أن كل VLAN تمر عبر كل trunk افتراضياً.
- عدم تطابق Native VLAN بين الطرفين.
- الاعتقاد أن trunk بحد ذاته يوجّه بين VLANs؛ هو ينقل إطارات Layer 2 متعددة VLANs فقط.

### نتيجة التعلم
يشرح المتعلم 802.1Q tag وNative VLAN، ويهيئ trunk وAllowed VLANs وROAS ويفسر اتجاه حركة الإطارات.

---

## Day 18 — VLANs (Part 3)

**الفيديو:** https://www.youtube.com/watch?v=OkPB028l2eE  
**الفصول:** 00:00 مقدمة؛ 02:35 Native VLAN على Router؛ 04:35 Wireshark؛ 09:44 Multilayer Switches؛ 13:05 Inter-VLAN routing عبر SVI؛ 16:23 Routed Port وDefault Route؛ 19:43 شروط SVI up/up؛ 25:12 Quiz.

### المسار التعليمي
يعود إلى ROAS وNative VLAN، ثم يستعمل Wireshark لرؤية ما يحدث، وينتقل إلى Multilayer Switch بوصفه جهازاً يجمع وظائف Layer 2 وLayer 3. ثم يقارن SVI مع Routed Port ويشرح متى تعمل SVI.

### تحليل المفاهيم
- Multilayer Switch يمكنه تنفيذ switching على Layer 2 وrouting على Layer 3.
- SVI هي واجهة منطقية مرتبطة بـ VLAN، ويمكن أن تعمل كبوابة افتراضية لأجهزة تلك VLAN.
- لكي تكون SVI في حالة up/up، يجب توافر شروط تشغيلية تشمل وجود VLAN نشطة ووجود منفذ Layer 2 نشط مناسب في تلك VLAN، بحسب المنصة والإعدادات.
- Routed Port هو منفذ فيزيائي يعمل كواجهة Layer 3 مستقلة، وليس عضواً في VLAN switchport.
- Default Route على Multilayer Switch يمكن أن توجه المرور غير المعروف إلى Router أو جهاز upstream.

### مثال عملي
VLAN 10 وVLAN 20 على Multilayer Switch:
- ينشئ المتعلم SVI لكل VLAN بعنوان gateway.
- يفعّل IP routing عند الحاجة.
- يتحقق من SVI وConnected Routes.
- يختبر Ping بين جهازين في VLANs مختلفة.
يجب أن يميز المثال بين عنوان SVI وعناوين منافذ switchport.

### أخطاء الفهم
- الاعتقاد أن إنشاء SVI يكفي وحده لجعلها up/up.
- اعتبار Routed Port هو نفسه Access Port.
- نسيان تفعيل routing على Multilayer Switch عند الحاجة.
- الخلط بين Default Gateway للـ PC وDefault Route على المبدل.

### نتيجة التعلم
يقارن المتعلم ROAS وSVI وRouted Port، ويحدد متى يستخدم كل نموذج ويشخص سبب SVI down/down أو up/down.

---

## Day 19 — DTP & VTP

**الفيديو:** https://www.youtube.com/watch?v=JtQV_0Sjszg  
**الفصول:** 00:00 مقدمة؛ 02:06 DTP dynamic desirable/auto؛ 10:10 DTP defaults وتعطيله؛ 13:52 VTP؛ 17:52 synchronization وrevision number؛ 21:59 Transparent mode/version؛ 27:37 Quiz.

### المسار التعليمي
يعالج الفيديو بروتوكولين يحمل اسما متشابهاً لكن وظيفتهما مختلفة. يبدأ بالتفاوض على trunk عبر DTP، ثم ينتقل إلى إدارة وتوزيع VLAN database عبر VTP.

### تحليل المفاهيم
- DTP يفاوض على حالة trunk بين مبدلات Cisco وفق أوضاع مثل dynamic desirable وdynamic auto.
- static trunk configuration تجعل قرار trunk صريحاً بدلاً من تركه للتفاوض؛ يمكن تعطيل DTP عند الحاجة باستخدام الأمر المناسب.
- VTP يوزع معلومات VLAN بين مبدلات ضمن VTP domain وبحسب version/mode/password.
- VTP Server يستطيع إنشاء/تعديل VLAN database ونشرها؛ Client يستقبل المعلومات؛ Transparent يختلف في طريقة تعامله مع قاعدة VLAN وتمرير الإعلانات.
- Revision Number مهم: مبدل يحمل revision أعلى قد يؤثر في قاعدة VLAN عند انضمامه إلى domain؛ لذلك يلزم فحص تاريخ المبدل وإعداداته قبل إدخاله إلى شبكة قائمة.

### مثال توضيحي
عند ربط Switch جديد بالشبكة:
1. لا تفترض أن VTP آمن لمجرد أن الوصلة up.
2. افحص domain وmode وversion وrevision.
3. تأكد من إعداد trunk.
4. تحقق من VLAN database على المبدلات.
هذا مثال تشغيلي للأكاديمية، وليس ادعاءً أنه الترتيب نفسه في الفيديو.

### أخطاء الفهم
- الخلط بين DTP وVTP بسبب تشابه الاسم.
- الاعتقاد أن VTP ينشئ trunk تلقائياً.
- تجاهل revision number عند إدخال Switch إلى شبكة قائمة.
- ترك trunk negotiation دون فهم الوضع الفعلي للطرفين.

### نتيجة التعلم
يشرح المتعلم اختلاف DTP وVTP، ويحدد متى يستخدم trunk ثابتاً ومتى يتعامل مع VTP بحذر.

---

## Day 20 — Spanning Tree Protocol (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=j-bK-EFt9cY  
**الفصول:** 00:00 مقدمة؛ 01:53 Network Redundancy؛ 04:48 Broadcast Storms وMAC Flapping؛ 08:05 STP وBPDUs؛ 11:55 Root Bridge Election؛ 21:00 Root Port؛ 29:05 Designated/Non-designated؛ 32:19 Quiz.

### المسار التعليمي
يبدأ من الحاجة إلى redundancy في Layer 2، ثم يوضح كيف تؤدي الروابط الزائدة إلى loops وbroadcast storms وMAC flapping. بعدها يقدم STP كآلية لمنع الحلقات منطقياً، ويشرح انتخاب Root Bridge وأدوار المنافذ.

### تحليل المفاهيم
- التكرار الفيزيائي مفيد للاستمرارية لكنه قد يصنع حلقة Layer 2 إذا تركت كل الروابط تمرر الإطارات.
- Ethernet لا يملك TTL في إطار Layer 2 التقليدي؛ لذلك قد تستمر إطارات broadcast بالدوران في loop.
- STP يستخدم BPDUs لتبادل معلومات الطوبولوجيا وحساب شجرة خالية من الحلقات.
- Bridge ID يتضمن أولوية المبدل ومعرّف النظام الموسع وعنوان MAC؛ الأقل وفق قواعد المقارنة يصبح Root Bridge.
- كل Switch غير الجذر يحدد Root Port باتجاه أقل تكلفة للوصول إلى الجذر.
- على كل segment يتم اختيار Designated Port؛ المنافذ الأخرى قد تكون غير forwarding وفق نسخة STP وحالتها.

### مثال تحليلي
ثلاثة مبدلات في مثلث:
- احسب Bridge ID لكل Switch.
- حدد Root Bridge.
- احسب Root Path Cost لكل Switch غير الجذر.
- اختر Root Port لكل واحد.
- اختر Designated Port لكل segment.
المهم أن يحسب المتعلم النتيجة من المعطيات، لا من رسم يلوّن المنافذ نيابة عنه.

### أخطاء الفهم
- اختيار Root Bridge بناءً على اسم الجهاز أو موقعه في الرسم.
- الخلط بين Root Port وDesignated Port.
- الاعتقاد أن STP يزيل الكابل فعلياً؛ هو يضع بعض المنافذ في حالة تمنع forwarding.
- افتراض أن كل المنافذ في المبدل الجذر تكون Root Ports.

### نتيجة التعلم
يتنبأ المتعلم بـ Root Bridge وRoot Ports وDesignated Ports ويشرح كيف تمنع STP loop مع إبقاء redundancy.

---

## Day 21 — Spanning Tree Protocol (Part 2)

**الفيديو:** https://www.youtube.com/watch?v=nWpldCc8msY  
**الفصول:** 00:00 مقدمة؛ 02:08 Port States؛ 07:46 Timers؛ 13:09 BPDUs؛ 17:58 PortFast/BPDU Guard وToolkit؛ 25:19 إعداد STP وLoad Balancing؛ 33:47 Quiz.

### المسار التعليمي
ينقل التركيز من انتخاب الجذر وأدوار المنافذ إلى دورة حالة المنفذ والمؤقتات ورسائل BPDU، ثم يربط ذلك بالتهيئة العملية وأدوات تحسين/حماية STP.

### تحليل المفاهيم
- حالات STP التقليدية تشمل Blocking وListening وLearning وForwarding (بالإضافة إلى Disabled في النموذج التقليدي).
- Listening وLearning مرحلتان قبل forwarding في STP التقليدي، والمؤقتات Hello وForward Delay وMax Age تنظم الاستقرار.
- BPDU تحمل معلومات STP اللازمة لاختيار الجذر والأدوار.
- PortFast يسمح لمنفذ طرفي بالانتقال سريعاً إلى Forwarding؛ لا يوقف STP.
- BPDU Guard يحمي منفذ طرفي يتوقع ألا يرى BPDUs؛ إذا تلقاها، يمكن أن يدخل المنفذ في err-disabled وفق الإعداد.
- Root Guard وLoop Guard يعالجان سيناريوهين مختلفين، ولذلك تُدرس مقاطع Toolkit المستقلة لاحقاً في الوحدة ذاتها.

### مثال تعليمي
منفذ Access متصل بحاسوب:
- تفعّل PortFast على المنفذ الطرفي لتقليل تأخير بدء الاتصال.
- تضيف BPDU Guard لحماية المنفذ من توصيل Switch غير متوقع.
- تتحقق من port state وerr-disabled status.
هذه ممارسة تفسيرية؛ تفاصيل أوامر جيريمي تسجل في بطاقة المختبر لا تُستنتج من المفهوم فقط.

### أخطاء الفهم
- استخدام PortFast على أي وصلة بلا تمييز.
- الخلط بين PortFast وBPDU Guard.
- حفظ أسماء مؤقتات STP دون معرفة دور كل منها.
- التعامل مع Root Guard وLoop Guard باعتبارهما الوظيفة نفسها.

### نتيجة التعلم
يفسر المتعلم حالات STP والمؤقتات، ويختار أداة الحماية المناسبة وفق السيناريو.

---

## Day 22 — Rapid Spanning Tree Protocol

**الفيديو:** https://www.youtube.com/watch?v=EpazNsLlPps  
**الفصول:** 00:00 مقدمة؛ 02:18 STP Versions؛ 07:19 RSTP مقابل STP؛ 12:02 RSTP Roles وUplinkFast/BackboneFast؛ 21:01 Rapid PVST+ CLI؛ 23:26 BPDUs/Topology Changes؛ 26:50 Link Types؛ 34:13 Quiz.

### المسار التعليمي
يبدأ بمقارنة الإصدارات، ثم يوضح كيف يحسن RSTP سرعة التقارب، ويعيد تقديم أدوار المنافذ، ثم يشرح التكوين والتحقق وLink Types.

### تحليل المفاهيم
- RSTP (802.1w) يسرع استعادة الشبكة بعد التغيير عبر آليات أدوار وحالات وانتقال أسرع من STP التقليدي.
- أدوار RSTP تشمل Root وDesignated وAlternate وBackup؛ لا تخلط الدور بالـ state.
- أدوار Alternate/Backup توفر مسارات احتياطية معروفة مسبقاً.
- Edge Port هو منفذ طرفي؛ فكرته تتقاطع مع PortFast.
- Link Type يؤثر في آلية الانتقال السريع؛ الوصلات full-duplex point-to-point تسهل الانتقال مقارنة بالوصلات المشتركة.
- Rapid PVST+ يطبق spanning tree سريعاً لكل VLAN في بيئة Cisco.

### مثال توضيحي
عند تعطل الوصلة النشطة بين Switchين، يمكن لـ Alternate Port أن ينتقل بسرعة إلى forwarding بدلاً من إعادة بدء دورة STP التقليدية كاملة. يجب أن يشرح الطالب أي منفذ كان احتياطياً ولماذا.

### أخطاء الفهم
- الخلط بين Port Role وPort State.
- الاعتقاد أن RSTP يلغي انتخاب Root Bridge.
- افتراض أن Link Type لا يؤثر على التقارب.
- التعامل مع UplinkFast/BackboneFast كأنهما أوامر RSTP مستقلة لازمة في كل شبكة حديثة.

### نتيجة التعلم
يفسر المتعلم أدوار RSTP وطريقة استعادة الوصلة، ويقارن سلوك STP وRSTP من حيث convergence.

---

## Day 23 — EtherChannel

**الفيديو:** https://www.youtube.com/watch?v=xuo69Joy_Nc  
**الفصول:** 00:00 مقدمة؛ 01:45 مشكلة STP مع Parallel Links؛ 05:25 EtherChannel؛ 09:00 Load Balancing؛ 15:30 PAgP/LACP/Static؛ 23:10 Port-Channel ومتطلبات الأعضاء؛ 27:35 Layer 3 EtherChannel؛ 32:01 Quiz.

### المسار التعليمي
يبدأ بالمشكلة: STP يمنع بعض الوصلات الفيزيائية المتوازية من forwarding. يقدم EtherChannel لتجميع عدة وصلات في واجهة منطقية واحدة، ثم يشرح توزيع الحمل والبروتوكولات والإعداد.

### تحليل المفاهيم
- Port-Channel يمثل مجموعة من الواجهات الفيزيائية كوصلة منطقية واحدة.
- Layer 2 EtherChannel يمكن أن يكون Access أو Trunk بحسب الإعداد، بينما Layer 3 EtherChannel يعمل كواجهة routed.
- LACP هو معيار IEEE 802.3ad/802.1AX للتفاوض على التجميع، PAgP بروتوكول Cisco، وStatic Mode لا يستخدم تفاوضاً.
- متطلبات الأعضاء يجب أن تتوافق في خصائص مهمة مثل السرعة/duplex ونوع Layer 2 أو Layer 3 وVLAN/trunk settings.
- Load Balancing يستخدم hashing على حقول معينة؛ لا يعني تقسيم كل Packet بالتساوي بين الأعضاء ولا يضمن أن جلسة واحدة تستخدم كامل bandwidth المتاح.

### تحليل مثال المختبر
الطوبولوجيا فيها Access وDistribution Switches:
- يراجع جيريمي وضع STP أولاً.
- ينشئ Layer 2 EtherChannels بين Access وDistribution.
- ينشئ Layer 3 EtherChannel بين Distribution Switches.
- يراجع Load Balancing ويتحقق من Port-Channel.
هذا المثال يربط تقليل الحلقات باستخدام STP مع زيادة الاستفادة من الروابط عبر EtherChannel.

### أخطاء الفهم
- اعتبار EtherChannel مجرد كابل أسرع.
- اختلاف إعدادات الأعضاء بين الطرفين.
- الخلط بين LACP وPAgP.
- افتراض أن كل تدفق واحد سيجمع bandwidth جميع الروابط في الوقت نفسه.

### نتيجة التعلم
يشرح المتعلم لماذا نحتاج EtherChannel، ويختار LACP/PAgP/Static وفق المطلوب، ويميز Layer 2 عن Layer 3 Port-Channel.

---

## Day 24 — Dynamic Routing

**الفيديو:** https://www.youtube.com/watch?v=xSTgb8JLkvs  
**الفصول:** 00:00 مقدمة؛ 03:12 Network Topology؛ 03:43 Network/Host Routes؛ 05:05 Dynamic Routing؛ 06:32 Static vs Dynamic؛ 09:39 Protocol Types؛ 10:57 IGP/EGP وAlgorithm Types؛ 13:53 Distance Vector؛ 16:30 Link State؛ 17:42 Metric؛ 20:53 ECMP؛ 21:41 IGP Metric Chart؛ 25:57 Administrative Distance؛ 31:08 تغيير AD؛ 32:09 Floating Static Routes؛ 35:17 Quiz.

### المسار التعليمي
يستخدم مفاهيم static routing السابقة ليشرح لماذا تحتاج الشبكات الأكبر إلى تبادل معلومات المسارات تلقائياً. يقارن Static وDynamic، ثم يقسم البروتوكولات إلى عائلات ويفسر metric وAdministrative Distance وFloating Static Routes.

### تحليل المفاهيم
- Dynamic Routing Protocols تسمح للراوترات بتبادل معلومات الوصول للشبكات وتحديث جداول التوجيه عند تغير الطوبولوجيا.
- IGP يعمل داخل Autonomous System، وEGP يربط أنظمة مستقلة؛ BGP مثال EGP مشهور.
- Distance Vector يتعلم المسارات من الجيران ومقاييسهم؛ Link State يبني صورة طوبولوجيا من معلومات الحالة ثم يحسب أفضل المسارات.
- Metric خاص بالبروتوكول ويستخدم للمقارنة بين مسارات تعلمها البروتوكول نفسه.
- Administrative Distance تقارن موثوقية مصادر المسارات المختلفة على الراوتر، وهي ليست Metric.
- ECMP يسمح باستخدام مسارات متساوية الكلفة.
- Floating Static Route تكون ذات AD أعلى من المسار الأساسي لتعمل كمسار احتياطي عند اختفاء الأساسي.

### مثال توضيحي من الأكاديمية
يملك راوتر مساراً ديناميكياً إلى شبكة عبر OSPF، ومعه Static Route احتياطي لنفس الـ prefix بقيمة AD أعلى. طالما المسار الديناميكي صالح يستخدمه الراوتر؛ إذا اختفى، يمكن أن تدخل static route إلى RIB. هذا مثال أكاديمي توضيحي.

### أخطاء الفهم
- مساواة Metric بـ AD.
- الاعتقاد أن أقل AD يعني دائماً أسرع مسار؛ AD تختار مصدر المسار عند التعارض.
- استخدام Floating Static Route بقيمة AD أقل من المسار الأساسي ثم توقع أن تبقى احتياطية.
- الخلط بين Network Route وHost Route.

### نتيجة التعلم
يفسر المتعلم الفرق بين بروتوكولات التوجيه الديناميكي ويحسب دور Metric وAD ويشرح متى تعمل Floating Static Route.

---

## Day 25 — RIP & EIGRP

**الفيديو:** https://www.youtube.com/watch?v=N8PiZDld6Zc  
**الفصول:** 00:00 لماذا ندرس RIP/EIGRP؛ 02:23 RIP وRIPv1/RIPv2؛ 07:17 Configuring RIP؛ 15:43 show ip protocols؛ 18:06 EIGRP؛ 20:13 إعداد EIGRP/Wildcard؛ 30:01 Verification/Router ID/Routes؛ 34:47 Quiz.

### المسار التعليمي
يصرح جيريمي أن RIP وEIGRP ليسا موضوعين صريحين في قائمة CCNA بنفس مستوى OSPF، لكنه يغطيهما كخلفية عامة لاحتمال ظهور موضوعات مرتبطة بهما. لا ينبغي منح هذا اليوم الوزن نفسه لسلسلة OSPF.

### تحليل المفاهيم
- RIP بروتوكول Distance Vector تقليدي، ويستخدم hop count كمقياس؛ RIPv1 classful ولا يرسل قناع الشبكة بالطريقة نفسها التي يستخدمها RIPv2 classless.
- RIPv2 يدعم إرسال subnet mask ويستخدم multicast في التحديثات.
- EIGRP بروتوكول متقدم يعتمد على DUAL لتحديد المسارات، ويستخدم معلومات مثل bandwidth وdelay في metric التقليدي.
- Wildcard Mask تحدد أي أجزاء من عنوان الشبكة يجب أن تطابق في أوامر network/ACL بحسب السياق.
- Passive Interface يمنع إرسال تحديثات التوجيه على واجهة معينة مع بقاء الشبكة المرتبطة بها قابلة للإعلان في كثير من السيناريوهات.
- show ip protocols يعرض معلومات عن بروتوكولات التوجيه وإعداداتها.

### مثال تعليمي
في راوتر لديه شبكتان متصلتان:
- يحدد المتعلم الواجهات/الشبكات التي يريد إعلانها.
- يضبط RIP أو EIGRP حسب المثال.
- يفحص show ip protocols ثم routing table.
- يفسر مصدر المسار وmetric والـ next hop.
لا تُنسب أرقام AS أو عنوان شبكة إلى الفيديو إلا بعد توثيقها في مقطع CLI.

### أخطاء الفهم
- اعتبار RIP وEIGRP ضمن قائمة الأهداف التفصيلية المطلوبة بقدر OSPF.
- الخلط بين hop count وEIGRP composite metric.
- استخدام wildcard mask كما لو كانت subnet mask عادية دون فهم أصفارها وآحادها.
- نسيان أن إعلان الشبكة لا يساوي تكوين كل الجيران تلقائياً.

### نتيجة التعلم
يفهم المتعلم الفكرة العامة لـ RIP وEIGRP ويقرأ نتائج التحقق، مع إبقاء مستوى الدراسة التمهيدي مناسباً لما يوضحه جيريمي.

---

## Day 26 — OSPF (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=pvuaoJ9YzoI  
**الفصول:** 00:00 OSPF في الامتحان؛ 02:01 Link State وLSA/LSDB؛ 09:13 Areas وRouter Roles؛ 15:47 Area Rules؛ 18:37 Basic Configuration؛ 24:15 Verification/Router ID/ASBR؛ 29:02 Quiz.

### المسار التعليمي
يؤكد الفيديو أن OSPF هو بروتوكول التوجيه الديناميكي الوحيد الذي يدرسه جيريمي بالتفصيل لمتطلبات CCNA. يبدأ بمقارنة Link State مع Distance Vector، ثم يشرح Areas وأدوار الراوترات وإعداد Single-Area OSPFv2.

### تحليل المفاهيم
- كل Router مشارك في OSPF يبني Link-State Database تحتوي معلومات الطوبولوجيا ضمن الـ area.
- LSAs تحمل معلومات الحالة/الاتصال؛ LSDB هي قاعدة المعلومات التي تستخدمها الخوارزمية لبناء topology map.
- OSPF يستخدم SPF/Dijkstra لحساب أقصر المسارات بناءً على Cost.
- Router ID معرف 32-bit يميز راوتر OSPF؛ اختياره يؤثر في سلوك البروتوكول ويجب أن يكون مستقراً وفريداً ضمن النطاق.
- Area 0 هي Backbone Area في التصميم متعدد المناطق؛ لكن مستوى CCNA هنا يركز على Single-Area OSPFv2.
- ASBR يربط OSPF بمصادر مسارات خارجية عند إعادة التوزيع وفق السياق الذي يشرحه الفيديو.

### مثال تعليمي
طوبولوجيا من ثلاثة Routers ضمن Area 0:
- تحديد Router IDs.
- تفعيل OSPF process.
- إعلان الشبكات المطابقة.
- التحقق من neighbor relationships وOSPF routes.
- مقارنة connected routes مع OSPF-learned routes.
الأرقام والأوامر الدقيقة يجب نقلها من فيديو المختبر Day26.

### أخطاء الفهم
- الخلط بين OSPF process ID المحلي وRouter ID.
- اعتبار كل Router-ID هو عنوان واجهة فعلي.
- الخلط بين LSA وLSDB.
- الاعتقاد أن OSPF يبني جدول التوجيه مباشرة من Hello messages وحدها.

### نتيجة التعلم
يشرح المتعلم كيف يبني OSPF خريطة طوبولوجيا، ويهيئ Single-Area OSPFv2 ويتحقق من الجيران والمسارات.

---

## Day 27 — OSPF (Part 2)

**الفيديو:** https://www.youtube.com/watch?v=VtzfTA21ht0  
**الفصول:** 00:00 مقدمة؛ 01:39 OSPF Cost/Reference Bandwidth؛ 07:38 Manual Cost/Interface Bandwidth؛ 11:07 Hello/Neighbor States؛ 15:42 Exstart إلى Full ورسائل OSPF؛ 22:34 Verification/Configuration؛ 26:25 Quiz.

### المسار التعليمي
بعد فهم بنية OSPF الأساسية، ينتقل هذا الجزء إلى سبب اختيار مسار دون آخر، ثم يشرح كيف يصبح راوتران جارين وكيف يتبادلان معلومات LSDB.

### تحليل المفاهيم
- Cost هو Metric داخل OSPF، ويعتمد عادة على bandwidth وفق reference bandwidth.
- إذا بقي reference bandwidth افتراضياً، قد لا يعكس الفرق بين واجهات Ethernet عالية السرعة كما يتوقع الطالب؛ لذلك يشرح الفيديو تغيير المرجع أو ضبط cost يدوياً.
- Hello packets تستخدم لاكتشاف الجيران والمحافظة على العلاقة.
- Neighbor States تتطور خلال عملية adjacency؛ Exstart وExchange وLoading تسبق Full عندما يكتمل التبادل.
- رسائل OSPF تشمل Hello وDatabase Description وLink-State Request وLink-State Update وLink-State Acknowledgment.

### تحليل المثال
يبدأ من واجهات ذات سرعات مختلفة:
- يحسب Cost.
- يغير Reference Bandwidth أو interface cost.
- يراقب Hello والـ neighbor state.
- يستخدم أوامر show للتحقق من الجيران ومعلومات OSPF.
المرجع العربي يجب أن يربط أي تغير في التكلفة بالمسار الذي يظهر بعده في routing table.

### أخطاء الفهم
- اعتبار cost قيمة ثابتة لا تتأثر بالمرجع.
- الاعتقاد أن Hello وحدها تنقل كل LSDB.
- اعتبار Full مجرد اسم حالة دون فهم ما تم تبادله.
- الخلط بين OSPF neighbor وadjacency؛ العلاقة الكاملة تختلف باختلاف نوع الشبكة والأدوار.

### نتيجة التعلم
يفسر المتعلم OSPF Cost وHello وNeighbor States، ويشخص مشكلات تكوين الجيرة من الحالة الظاهرة.

---

## Day 28 — OSPF (Part 3)

**الفيديو:** https://www.youtube.com/watch?v=3ew26ujkiDI  
**الفصول:** 00:00 Loopbacks؛ 03:33 Network Types وDR/BDR؛ 09:13 DROthers؛ 15:13 Point-to-Point/Serial؛ 23:12 Neighbor Requirements؛ 32:58 LSA Types؛ 36:17 Quiz.

### المسار التعليمي
ينهي جيريمي سلسلة OSPF في CCNA بموضوعات Network Types وDR/BDR ومتطلبات الجيرة وبعض LSA Types. يبني الدرس على Hello وAdjacency من Day27.

### تحليل المفاهيم
- OSPF Network Type يحدد سلوك التبادل والانتخاب على الوصلة.
- في Broadcast multiaccess networks قد ينتخب OSPF DR وBDR لتقليل عدد العلاقات الكاملة.
- DROthers لا ينشئون Full adjacency مع كل DROther كما يحدث مع DR/BDR؛ يختلف سلوك الجيرة حسب التصميم.
- Point-to-Point لا يحتاج عادة DR/BDR.
- Serial DCE/DTE في بعض المختبرات يتطلب فهم جهة DCE وإعداد clock rate عندما تكون المنصة تحاكي وصلة serial.
- Neighbor Requirements تشمل تطابق إعدادات أساسية مثل Area ID وبعض timers وشروط المصادقة/الشبكة حسب الإعداد.
- LSAs بأنواعها تحمل معلومات طوبولوجية/مسارات مختلفة؛ يجب تدريس الأنواع ضمن حدود المستوى الذي يقدمه الفيديو.

### تحليل المثال
يستخدم الفيديو Loopbacks لشرح Router ID أو إعلان مسارات، ثم ينتقل إلى Broadcast وPoint-to-Point وDR/BDR، وبعدها يراجع شروط الجيرة وLSA Types. لا ينبغي اختزال الفيديو في انتخاب DR فقط.

### أخطاء الفهم
- الاعتقاد أن DR هو دائماً الراوتر ذو أعلى عنوان IP دون مراعاة أولوية OSPF ثم Router ID.
- توقع انتخاب DR/BDR على وصلة Point-to-Point.
- إغفال Area ID أو timers عند تشخيص عدم تكوين adjacency.
- الخلط بين LSA وOSPF route في جدول التوجيه.

### نتيجة التعلم
يشخص المتعلم سبب نجاح أو فشل OSPF adjacency، ويحدد متى ينتخب DR/BDR، ويميز Broadcast عن Point-to-Point network type.

---

## Day 29 — First Hop Redundancy Protocols

**الفيديو:** https://www.youtube.com/watch?v=43WnpwQMolo  
**الفصول:** 00:00 مشكلة Default Gateway؛ 04:20 FHRP operation؛ 13:58 HSRP؛ 18:52 VRRP؛ 21:51 GLBP والمقارنة؛ 24:14 HSRP configuration؛ 30:12 Quiz.

### المسار التعليمي
يبدأ بمشكلة اعتماد الأجهزة على بوابة افتراضية واحدة. يقدم FHRP لتوفير بوابة افتراضية مشتركة يمكن أن تخدمها عدة أجهزة، ثم يقارن HSRP وVRRP وGLBP ويعرض إعداد HSRP تمهيدياً.

### تحليل المفاهيم
- Default Gateway هو نقطة خروج المضيف من شبكته المحلية.
- إذا تعطل الراوتر الذي يمثل البوابة الوحيدة، قد يفقد المضيفون الاتصال خارج subnet حتى لو بقيت بقية الشبكة سليمة.
- FHRP يتيح مجموعة أجهزة Layer 3 تتشارك Virtual IP/Virtual MAC أو آلية مشابهة بحسب البروتوكول.
- HSRP يميز Active وStandby؛ المضيفون يستخدمون عنوان البوابة الافتراضية وليس عنوان كل راوتر فعلي.
- VRRP معيار مفتوح، وGLBP يضيف إمكانات توزيع عبء البوابة بحسب الوظيفة التي يشرحها الفيديو.
- في CCNA يجب التركيز على purpose of FHRP؛ لا ترفع الأكاديمية تفاصيل configuration إلى متطلب حفظ أساسي إن لم يفرضها إطار الامتحان.

### مثال توضيحي
شبكة مستخدمين فيها R1 وR2:
- كلاهما متصل بالـ VLAN نفسها.
- المضيفون يستخدمون Virtual Default Gateway.
- إذا لم يعد R1 Active متاحاً، يستطيع R2 تولي دور Active وفق آلية البروتوكول.
هذا المثال توضيحي؛ لا تنسب أرقام الأولوية أو عناوين Virtual IP إلى الفيديو دون التحقق.

### أخطاء الفهم
- إعطاء المضيف عنوان R1 الفعلي بدلاً من Virtual IP عند تصميم FHRP.
- الخلط بين Redundant Router Interfaces وبين FHRP.
- اعتبار HSRP load balancing افتراضياً على VLAN واحدة؛ التوزيع قد يصمم عبر VLANs وأدوار مختلفة.

### نتيجة التعلم
يشرح المتعلم لماذا نحتاج FHRP ويقارن HSRP/VRRP/GLBP على مستوى الغاية وآلية البوابة الافتراضية.

---

## Day 30 — TCP & UDP

**الفيديو:** https://www.youtube.com/watch?v=LIEACBqlntY  
**الفصول:** 00:00 Layer 4؛ 04:16 Ports/Multiplexing؛ 08:55 TCP Header؛ 11:56 Handshake/Termination؛ 14:20 Sequence/Retransmission/Flow؛ 18:35 UDP؛ 22:02 Ports؛ 25:27 Quiz.

### المسار التعليمي
ينتقل من IP الذي يوجه بين الأجهزة إلى Transport Layer التي تميز التطبيقات والجلسات على الجهاز. يشرح المنافذ، ثم TCP وموثوقيته، ثم يقارن ذلك بـ UDP.

### تحليل المفاهيم
- IP يحدد مضيف المصدر والوجهة؛ Ports تساعد في تحديد التطبيق/الخدمة على الطرفين.
- TCP Connection-oriented ويوفر ترتيباً وموثوقية عبر acknowledgments وretransmissions وflow control.
- Three-way handshake يؤسس الاتصال باستخدام SYN وSYN-ACK وACK.
- TCP Sequence Numbers تساعد في ترتيب البيانات واكتشاف المفقود وإعادة الإرسال.
- UDP connectionless وأخف من TCP، ولا يضمن بنفسه إعادة الإرسال أو الترتيب أو التسليم.
- Multiplexing يسمح بتشغيل تطبيقات متعددة على المضيف باستخدام أرقام منافذ مختلفة.

### تحليل مثال
عند فتح متصفح وخدمة DNS:
- قد يستخدم المتصفح TCP لاتصال HTTPS في المثال التمهيدي للدرس.
- DNS تقليدياً يستخدم UDP غالباً، مع حالات أخرى تستخدم TCP حسب الحاجة.
- يربط الطالب عنوان IP والمنفذ بالبروتوكول والنشاط، وليس فقط باسم التطبيق.

### أخطاء الفهم
- اعتبار UDP غير موثوق بمعنى أنه لا يمكن بناء تطبيق موثوق فوقه؛ التطبيقات قد تبني آلياتها الخاصة.
- الخلط بين Port وIP Address.
- حفظ Well-Known Ports دون فهم كيفية استخدامها لتحديد الخدمة.
- الاعتقاد أن TCP يجعل التطبيق آمناً؛ التشفير وظيفة منفصلة مثل TLS.

### نتيجة التعلم
يختار المتعلم TCP أو UDP وفق خصائص التطبيق ويقرأ source/destination ports ويفسر handshake.

---

## Day 31 — IPv6 (Part 1)

**الفيديو:** https://www.youtube.com/watch?v=ZNuXyOXae5U  
**الفصول:** 00:00 لماذا لا يوجد IPv5؛ 03:18 مراجعة Hexadecimal؛ 11:20 نفاد عناوين IPv4؛ 14:41 IPv6 Format؛ 17:29 اختصار وتوسيع العناوين؛ 21:44 تحديد Prefix؛ 27:40 Basic Configuration؛ 31:16 Quiz.

### المسار التعليمي
يبدأ بسبب الانتقال إلى IPv6، ثم يراجع النظام الست عشري، وبعده بنية عنوان IPv6 وطريقة اختصاره وتوسيعه وتحديد Prefix، وينتهي بتكوين أساسي.

### تحليل المفاهيم
- IPv6 عنوان من 128 bit، يعرض عادة في ثماني مجموعات من أربعة أرقام Hex مفصولة بنقطتين.
- النظام Hex مناسب لأنه يمثل كل أربع bits برمز واحد.
- يمكن حذف الأصفار البادئة داخل كل hextet.
- يمكن استخدام :: مرة واحدة فقط في العنوان لاختصار مجموعة متتالية من hextets الصفرية؛ استخدامه أكثر من مرة يجعل التوسيع ملتبساً.
- Prefix length يحدد جزء الشبكة؛ لا توجد classes مثل IPv4 classful.
- Basic configuration يربط صحة الصياغة بعنوان الواجهة وPrefix.

### مثال تعليمي
العنوان:
2001:0DB8:0000:0000:0000:0000:0000:0001
يمكن اختصاره إلى:
2001:DB8::1
وعند التوسيع نعيد عدد hextets إلى ثمانية، ونعيد الأصفار المحذوفة دون تغيير عدد المجموعات.

### أخطاء الفهم
- حذف أصفار من منتصف hextet لا من بدايته.
- استخدام :: مرتين في عنوان واحد.
- عدّ hextets بطريقة خاطئة عند التوسيع.
- الاعتقاد أن Prefix دائماً /64 في كل سياق؛ هو شائع لشبكات LAN ولكن يجب فهم ما يطلبه السيناريو.

### نتيجة التعلم
يختصر المتعلم IPv6 ويعيد توسيعه بصورة صحيحة، ويحدد Prefix ويهيئ عنوان الواجهة.

---

## Day 32 — IPv6 (Part 2)

**الفيديو:** https://www.youtube.com/watch?v=BrTMMOXFhDU  
**الفصول:** 00:00 Modified EUI-64؛ 09:03 Global Unicast؛ 11:24 Unique Local؛ 13:42 Link Local؛ 17:29 Multicast؛ 24:17 Anycast/Unspecified/Loopback؛ 27:40 Quiz.

### المسار التعليمي
بعد فهم صياغة IPv6، يشرح أنواع العناوين وكيف يشتق Interface ID باستخدام Modified EUI-64، ثم يميز نطاقات العناوين.

### تحليل المفاهيم
- Modified EUI-64 يبني Interface ID انطلاقاً من MAC Address مع إدخال FFFE وعكس Universal/Local bit وفق الطريقة التقليدية المشروحة.
- Global Unicast عنوان قابل للتوجيه عالمياً ضمن نطاقات التخصيص.
- Unique Local يستخدم داخل نطاقات خاصة ولا يوجّه عادةً على الإنترنت العام.
- Link-Local مهم للاتصال على الرابط نفسه، ويستخدم ضمن عمليات IPv6 الأساسية مثل Neighbor Discovery.
- Multicast يرسل إلى مجموعة مستقبِلة بدلاً من عنوان broadcast واحد؛ IPv6 لا يستخدم Broadcast بالطريقة الموجودة في IPv4.
- Anycast يستخدم العنوان نفسه على أكثر من عقدة ويصل المرور عادة إلى أقرب/أفضل عقدة حسب التوجيه.
- Unspecified وLoopback لهما استخدامان خاصان مختلفان.

### مثال عملي
من MAC address:
- افصل البايتات وفق ترتيب EUI-64.
- أدخل FFFE في المنتصف.
- عدّل U/L bit.
- استخدم Interface ID الناتج مع Prefix مناسب.
المثال الرقمي الدقيق يجب نقله من شرح جيريمي أو مختبر Day32 بعد التحقق، وعدم اختلاق MAC محدد على أنه من الفيديو.

### أخطاء الفهم
- الخلط بين Link-Local وUnique Local.
- الاعتقاد أن IPv6 يستخدم Broadcast.
- نسيان scope الخاص بـ Link-Local عند التوجيه/استخدام next hop.
- افتراض أن EUI-64 هو الطريقة الوحيدة لإنتاج Interface ID.

### نتيجة التعلم
يميز المتعلم أنواع IPv6 ويشرح متى يستخدم كل عنوان، ويطبق EUI-64 ويفهم نطاق Link-Local.

---

## Day 33 — IPv6 (Part 3)

**الفيديو:** https://www.youtube.com/watch?v=rwkHfsWQwy8  
**الفصول:** 00:00 RFC 5952؛ 05:38 IPv6 Header؛ 09:25 Solicited-node Multicast/NDP؛ 17:18 Router Discovery/SLAAC/DAD؛ 22:32 Routing Table؛ 25:43 Static Route Types؛ 30:07 Network/Host/Default/Floating Static Routes؛ 33:23 Quiz.

### المسار التعليمي
يبدأ بقواعد العرض النصي للعناوين، ثم ينتقل إلى Header وNeighbor Discovery، وبعدها يشرح اكتشاف الراوتر وتكوين العنوان تلقائياً باستخدام SLAAC وDuplicate Address Detection، ثم يربط ذلك بالتوجيه الثابت.

### تحليل المفاهيم
- RFC 5952 يوصي بطريقة موحدة لكتابة IPv6 وتفضيل تمثيل مختصر متسق.
- IPv6 Header له بنية مختلفة عن IPv4؛ لا يوجد Header Checksum في IPv6 الأساسي، وتُستخدم Extension Headers لوظائف إضافية.
- NDP يحل محل وظائف متعددة كان يؤديها ARP في IPv4، ويستخدم ICMPv6.
- Solicited-node Multicast يستخدم ضمن Neighbor Discovery للوصول إلى العقدة المعنية دون Broadcast.
- Router Solicitation/Advertisement يشاركان في اكتشاف الراوترات ومعلومات Prefix، وSLAAC يتيح للمضيف إنشاء عنوانه وفق المعلومات المستلمة.
- DAD يتحقق من عدم وجود عنوان مكرر قبل استخدامه.
- IPv6 Static Routes تشمل Network/Host/Default/Floating بحسب الوجهة والأولوية.

### مثال توضيحي
مضيف جديد ينضم إلى LAN:
1. يملك Link-Local أو ينشئه.
2. يرسل Router Solicitation أو يستقبل Router Advertisement.
3. يتعرف على Prefix ومعلومات التكوين.
4. ينشئ عنواناً وفق SLAAC.
5. يجري DAD.
6. يستخدم Default Router للوصول إلى الشبكات الأخرى.
هذا مثال تلخيصي لآلية البروتوكول، وليس بالضرورة ترتيب العرض الحرفي في الفيديو.

### أخطاء الفهم
- اعتبار SLAAC هو نفسه DHCPv6.
- الاعتقاد أن NDP مجرد ARP باسم جديد؛ له وظائف إضافية.
- نسيان DAD.
- الخلط بين Link-Local Next Hop وعنوان Global Unicast.

### نتيجة التعلم
يشرح المتعلم كيف يكتشف المضيف الراوتر ويكوّن IPv6 address، ويقرأ المسارات الثابتة ويفرق بين أنواعها.

---

## Day 34 — Standard ACLs

**الفيديو:** https://www.youtube.com/watch?v=z023_eRUtSo  
**الفصول:** 00:00 الغرض من ACL؛ 03:34 بناء ACL واختيار الواجهة والاتجاه؛ 12:06 Top-down وImplicit Deny؛ 16:18 أنواع ACL؛ 17:42 Numbered Standard ACL؛ 26:01 مثال/Placement/Verification؛ 30:56 Named ACL؛ 37:38 Quiz.

### المسار التعليمي
يبدأ بسؤال من يستطيع الوصول إلى أي مورد، ثم يشرح منطق المعالجة وقاعدة implicit deny، وبعدها يطبق Standard ACLs مرقمة ومسماة.

### تحليل المفاهيم
- ACL مجموعة Access Control Entries تعالج بالترتيب.
- الراوتر يقارن الحزمة بأول ACE مطابقة؛ لا ينتقل إلى القواعد التالية بعد التطابق.
- إذا لم تطابق أي ACE، تنطبق implicit deny في نهاية القائمة.
- Standard ACL في هذا الدرس تركز على Source IPv4 Address؛ لذلك placement مهم حتى لا تمنع مصدراً من الوصول إلى وجهات أخرى غير المقصودة.
- Numbered وNamed طرق تسمية/إدارة ACL؛ named غالباً أسهل في القراءة والتعديل.
- اختيار inbound/outbound direction يحدد أين تفحص ACL الحزمة بالنسبة لواجهة الراوتر.

### مثال تحليلي
لمنع شبكة مصدر من الوصول إلى مورد معين مع السماح ببقية المصادر:
- حدد مصدر الحركة.
- حدد الوجهة التي ينبغي حمايتها.
- اختر placement مناسباً لقائمة Standard ACL قرب الوجهة عادةً لأن القاعدة لا تطابق الوجهة.
- أضف permit مناسباً بعد deny المطلوب إن كان سلوك القائمة يحتاج ذلك.
- تحقق من ACE counters والاتصال المتوقع.
هذه منهجية عامة؛ لا تنسب عناوين أو قواعد محددة إلى جيريمي إلا من مثال الفيديو.

### أخطاء الفهم
- نسيان implicit deny.
- ترتيب permit قبل deny فيمنع الوصول إلى قاعدة المنع.
- وضع Standard ACL قرب المصدر دون تقدير أثرها على كل الوجهات.
- الخلط بين ACL direction وtraffic direction من منظور المستخدم.

### نتيجة التعلم
يكتب المتعلم Standard ACL بالترتيب الصحيح ويختار interface/direction/placement ويفسر أثر كل ACE.

---

## Day 35 — Extended ACLs

**الفيديو:** https://www.youtube.com/watch?v=dUttKY_CNXE  
**الفصول:** 00:00 Numbered ACL داخل Named Config Mode؛ 03:39 Editing/Deleting/Inserting/Resequencing؛ 09:30 Extended ACL Ranges/Protocol Matching؛ 17:36 TCP/UDP Ports؛ 23:27 Example/Placement/Verification؛ 29:37 Quiz.

### المسار التعليمي
يبني على منطق Standard ACL، ثم يوسع ما يمكن مطابقة الحزمة عليه، ويشرح التعديل المتقدم لقواعد ACL ثم أرقامها وProtocol matching وTCP/UDP ports.

### تحليل المفاهيم
- Extended ACL يمكنها مطابقة Source وDestination، والبروتوكول، ومنافذ TCP/UDP، بحسب صيغة ACE.
- دقة المطابقة الأعلى تسمح بتحديد خدمة أو تطبيق، لا مجرد مصدر IP.
- ترتيب ACEs يظل مهماً لأن المعالجة من أعلى إلى أسفل مع first match.
- تحرير ACL وإدراج قاعدة أو resequence يتطلب فهم ترتيب القواعد حتى لا تغير سياسة المرور دون قصد.
- Standard ACL تركز على source address؛ Extended ACL تزيد حقول المطابقة، لكنها لا تتحول بذلك تلقائياً إلى Stateful Firewall.
- placement غالباً يكون أقرب إلى المصدر في كثير من سيناريوهات Extended ACL لتجنب انتقال حركة غير مرغوبة عبر الشبكة، لكن القرار يتبع متطلبات السياسة والطوبولوجيا.

### تحليل المثال
يستخدم الفيديو سيناريو يربط سياسة الوصول بمصدر ووجهة وبروتوكول/منفذ:
1. تحديد نوع الحركة المسموح بها أو المحظورة.
2. كتابة ACE مع protocol ومصدر ووجهة.
3. اختيار واجهة واتجاه.
4. اختبار الحركة المتوقعة.
5. مراجعة ACL counters ومخرجات التحقق.
يجب مطابقة عنوان المثال والـ ports مع الفيديو الفعلي عند إعداد المرجع النهائي.

### أخطاء الفهم
- قلب source وdestination.
- نسيان أن ACL تقارن البروتوكول والمنفذ من منظور packet header.
- إضافة permit عام قبل deny متخصص.
- الاعتقاد أن ACL تستطيع تذكر حالة الاتصال مثل Stateful Firewall.
- الخلط بين wildcard mask وsubnet mask.

### نتيجة التعلم
يصمم المتعلم Extended ACL لتصفية خدمة محددة، ويرتب ACEs ويختار placement ويختبر الأثر بصورة قابلة للتفسير.

---

## العلاقة بين الدفعة الثانية وما قبلها وما بعدها

- Day 16–23 يوسعون Ethernet LAN Switching الذي بدأ في Days 5–6؛ VLANs وtrunks وSTP وEtherChannel هي بناء على فهم MAC learning وBroadcast Domains.
- Day 24 يعيد ربط Static Routing من Day11 مع بروتوكولات التوجيه الديناميكي؛ Days 26–28 تعمق OSPF.
- Day 29 يضيف موثوقية Default Gateway، وهي مهمة عند تصميم شبكات VLAN متعددة.
- Day 30 يضيف Transport Layer بعد أن تعلّم الطالب IP forwarding.
- Days 31–33 تنقل العنونة والتوجيه إلى IPv6، وتعيد استخدام مفاهيم prefix وstatic routing.
- Days 34–35 تستخدم Routing/Interfaces/Protocol knowledge لتطبيق سياسة مرور قابلة للقياس.

## حالات هذه الدفعة

| الفيديو | الحالة |
|---|---|
| Day 16–18 VLANs | analysis-drafted |
| Day 19 DTP/VTP | analysis-drafted |
| Day 20–22 STP/RSTP | analysis-drafted |
| Day 23 EtherChannel | analysis-drafted |
| Day 24 Dynamic Routing | analysis-drafted |
| Day 25 RIP/EIGRP | analysis-drafted |
| Day 26–28 OSPF | analysis-drafted |
| Day 29 FHRP | analysis-drafted |
| Day 30 TCP/UDP | analysis-drafted |
| Day 31–33 IPv6 | analysis-drafted |
| Day 34–35 ACL | analysis-drafted |

لا تُرفع الحالة إلى content-analyzed قبل مراجعة الفيديو الكامل والتحقق من أمثلته وأوامره ومخرجاته. أمثلة الأكاديمية الموضحة هنا لا تُنسب إلى Jeremy.

## المصادر التفصيلية للفصول والمحتوى

- Day 16 — https://ccna-study-guide.vercel.app/course/jitl/28
- Day 17 — https://ccna-study-guide.vercel.app/course/jitl/30
- Day 18 — https://ccna-study-guide.vercel.app/course/jitl/32
- Day 19 — https://ccna-study-guide.vercel.app/course/jitl/34
- Day 20 — https://ccna-study-guide.vercel.app/course/jitl/36
- Day 21 — https://ccna-study-guide.vercel.app/course/jitl/38
- Day 22 — https://ccna-study-guide.vercel.app/course/jitl/40
- Day 23 — https://ccna-study-guide.vercel.app/course/jitl/46
- Day 24 — https://ccna-study-guide.vercel.app/course/jitl/48
- Day 25 — https://ccna-study-guide.vercel.app/course/jitl/50
- Day 26 — https://ccna-study-guide.vercel.app/course/jitl/52
- Day 27 — https://ccna-study-guide.vercel.app/course/jitl/54
- Day 28 — https://ccna-study-guide.vercel.app/course/jitl/56
- Day 29 — https://ccna-study-guide.vercel.app/course/jitl/58
- Day 30 — https://ccna-study-guide.vercel.app/course/jitl/60
- Day 31 — https://ccna-study-guide.vercel.app/course/jitl/62
- Day 32 — https://ccna-study-guide.vercel.app/course/jitl/64
- Day 33 — https://ccna-study-guide.vercel.app/course/jitl/66
- Day 34 — https://ccna-study-guide.vercel.app/course/jitl/68
- Day 35 — https://ccna-study-guide.vercel.app/course/jitl/70

**المرجع الرسمي لترتيب الدورة:** https://courses.jeremysitlab.com/p/ccna  
**قائمة YouTube المرتبطة رسمياً:** https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ
