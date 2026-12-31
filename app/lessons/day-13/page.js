import { SubnetCalculator, Day13Quiz } from "../../components/Day13Tools";

const chapters = [
  ["01:53","IPv4 Address Classes","IPv4 classes"],
  ["06:12","IPv4 Address Assignment","Address assignment"],
  ["09:19","CIDR","Classless Inter-Domain Routing"],
  ["12:01","Usable Addresses","حساب عدد العناوين القابلة للاستخدام"],
  ["17:46","CIDR /31","Point-to-Point links"],
  ["20:12","CIDR /32","Host routes"],
  ["22:27","Subnetting Scenario","تطبيق اختيار حجم الشبكة"],
  ["26:19","Quiz","مراجعة الفيديو"]
];
function seconds(time){const [m,s]=time.split(":").map(Number);return m*60+s;}
export default function Day13Page(){
  return <main className="lessonShell">
    <header className="lessonTop"><a href="/" className="backLink">← العودة إلى لوحة التحكم</a><span className="pill">CCNA 200-301 · v1.1</span></header>
    <div className="lessonHeading"><div><div className="eyebrow">MODULE 03 · IPV4 ADDRESSING</div><h1>Day 13 — Subnetting Part 1</h1><p>مدخل إلى تقسيم الشبكات، CIDR، وحساب العناوين القابلة للاستخدام.</p></div><div className="lessonDuration">27:27 <small>مدة الفيديو</small></div></div>
    <section className="videoPanel"><div className="videoFrame"><iframe src="https://www.youtube-nocookie.com/embed/bQ8sdpGQu8c?rel=0" title="Jeremy's IT Lab — Subnetting Part 1 — Day 13" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="videoMeta"><span>المصدر الأصلي: Jeremy's IT Lab</span><a href="https://www.youtube.com/watch?v=bQ8sdpGQu8c" target="_blank" rel="noreferrer">فتح الفيديو على YouTube ↗</a></div></section>
    <div className="lessonColumns"><div className="lessonMain">
      <section className="lessonCard"><div className="sectionHead"><h2>تقسيم الفيديو Chapters</h2><small>اضغط للانتقال إلى التوقيت</small></div><div className="chapterList">{chapters.map(([time,title,sub])=><a href={"https://www.youtube.com/watch?v=bQ8sdpGQu8c&t="+seconds(time)} target="_blank" rel="noreferrer" className="chapterRow" key={time}><span className="chapterTime">{time}</span><span><b>{title}</b><small>{sub}</small></span><span className="chapterArrow">↗</span></a>)}</div></section>
      <section className="lessonCard"><div className="eyebrow">ACADEMY NOTES · SUMMARY</div><h2>ملخص الدرس</h2><p>يتكون عنوان IPv4 من <b>32 bit</b> موزعة على أربعة Octets، ويُستخدم Prefix لتحديد الجزء الخاص بالشبكة والجزء الخاص بالأجهزة. يتيح CIDR اختيار طول البادئة حسب الحاجة بدل الاعتماد على التقسيم التقليدي الثابت للفئات.</p><div className="conceptGrid"><article><b>Network Bits</b><p>البتات التي تحدد الشبكة. عددها يساوي قيمة Prefix.</p></article><article><b>Host Bits</b><p>البتات المتبقية للأجهزة داخل الشبكة: 32 − Prefix.</p></article><article><b>Total Addresses</b><p>عدد العناوين الكلي = 2 مرفوعة لعدد Host Bits.</p></article><article><b>Usable Hosts</b><p>غالبًا Total − 2 بسبب Network وBroadcast، مع استثناءات /31 و/32.</p></article></div></section>
      <section className="lessonCard"><div className="eyebrow">KEY DISTINCTIONS</div><h2>نقاط يجب ألا تختلط عليك</h2><ul className="keyList"><li><b>Network Address:</b> أول عنوان في الشبكة، ويحدد الشبكة نفسها.</li><li><b>Broadcast Address:</b> آخر عنوان في الشبكة، ويُستخدم للإرسال إلى جميع الأجهزة في subnet IPv4 التقليدية.</li><li><b>/31:</b> يُستخدم عادةً لوصلات Point-to-Point؛ يسمح باستخدام العنوانين وفق RFC 3021.</li><li><b>/32:</b> بادئة من 32 بت تشير إلى عنوان IPv4 واحد، وتظهر كثيرًا في Host Routes.</li><li><b>CIDR:</b> يعتمد على طول البادئة، وليس على الفئة التقليدية وحدها.</li></ul></section>
      <SubnetCalculator/>
      <Day13Quiz/>
    </div><aside className="lessonAside"><section className="lessonCard"><div className="eyebrow">LEARNING OBJECTIVES</div><h3>ماذا ستتقن؟</h3><ul className="checkList"><li>تمييز بنية IPv4 ذات 32 bit.</li><li>فهم Prefix وCIDR.</li><li>حساب Total وUsable Addresses.</li><li>شرح الاستثناءين /31 و/32.</li></ul></section><section className="lessonCard"><div className="eyebrow">VOCABULARY</div><h3>مصطلحات أساسية</h3><dl className="vocab"><dt>Subnet</dt><dd>شبكة فرعية</dd><dt>Prefix Length</dt><dd>طول البادئة</dd><dt>Subnet Mask</dt><dd>قناع الشبكة</dd><dt>Network Address</dt><dd>عنوان الشبكة</dd><dt>Broadcast Address</dt><dd>عنوان البث</dd><dt>Host Bits</dt><dd>بتات الأجهزة</dd></dl></section><section className="lessonCard progressCard"><div className="eyebrow">MASTERY GATE</div><h3>شرط إتقان الدرس</h3><p>شاهد الدرس، راجع الملخص، جرّب الحاسبة، ثم أجب عن الاختبار. إكمال الفيديو وحده لا يعني إتقان الدرس.</p><span className="pill">التقدم غير محفوظ بعد</span></section></aside></div>
    <footer className="lessonFooter">CCNA Academy · محتوى تدريبي مساعد مستقل عن فيديو Jeremy's IT Lab الأصلي.</footer>
  </main>;
}
