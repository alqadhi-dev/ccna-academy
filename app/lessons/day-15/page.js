import { VLSMPlanner } from "../../components/AdvancedSubnetTools";

const lecture="z-JqCedc9EI";
const lab="Rn_E1Qv8--I";
const chapters=[
 ["05:48","Subnetting Class A Networks","التقسيم على شبكات كبيرة"],
 ["06:18","Practice Question 1","تطبيق على اختيار البادئة"],
 ["08:20","Practice Question 2","تمرين إضافي"],
 ["10:21","FLSM vs VLSM","الفرق بين القناع الثابت والمتغير"],
 ["12:17","VLSM Steps","خطوات توزيع الشبكات من الأكبر للأصغر"],
 ["12:56","Tokyo LAN A","تخصيص أكبر شبكة"],
 ["15:18","Toronto LAN B","تخصيص الشبكة التالية"],
 ["16:59","Toronto LAN A","تخصيص شبكة أصغر"],
 ["18:20","Tokyo LAN B","تخصيص الشبكة التالية"],
 ["19:59","Point-to-Point Connection","وصلة بين الموجهات"],
 ["21:41","Additional Practice","تدريبات إضافية"]
];
function sec(t){const [m,s]=t.split(":").map(Number);return m*60+s;}
export default function Day15Page(){
 return <main className="lessonShell">
  <header className="lessonTop"><a href="/" className="backLink">← العودة إلى لوحة التحكم</a><span className="pill">CCNA 200-301 · v1.1</span></header>
  <div className="lessonHeading"><div><div className="eyebrow">MODULE 03 · IPV4 ADDRESSING</div><h1>Day 15 — Subnetting Part 3 · VLSM</h1><p>قسّم شبكة واحدة إلى شبكات فرعية بأحجام مختلفة، وخصص العناوين بكفاءة حسب احتياج كل LAN.</p></div><div className="lessonDuration">22:56 <small>مدة المحاضرة</small></div></div>
  <section className="videoPanel"><div className="videoFrame"><iframe src={"https://www.youtube-nocookie.com/embed/"+lecture+"?rel=0"} title="Jeremy's IT Lab — Subnetting Part 3 VLSM — Day 15" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="videoMeta"><span>المصدر الأصلي: Jeremy's IT Lab</span><a href={"https://www.youtube.com/watch?v="+lecture} target="_blank" rel="noreferrer">فتح الفيديو على YouTube ↗</a></div></section>
  <div className="lessonColumns"><div className="lessonMain">
   <section className="lessonCard"><div className="sectionHead"><h2>فصول المحاضرة Chapters</h2><small>اضغط للانتقال إلى التوقيت</small></div><div className="chapterList">{chapters.map(([t,n,d])=><a className="chapterRow" key={t} href={"https://www.youtube.com/watch?v="+lecture+"&t="+sec(t)} target="_blank" rel="noreferrer"><span className="chapterTime">{t}</span><span><b>{n}</b><small>{d}</small></span><span className="chapterArrow">↗</span></a>)}</div></section>
   <section className="lessonCard"><div className="eyebrow">ACADEMY NOTES · VLSM</div><h2>ما الفرق بين FLSM وVLSM؟</h2><div className="conceptGrid"><article><b>FLSM · Fixed-Length</b><p>جميع الشبكات الفرعية تستخدم Prefix واحداً، حتى لو اختلف عدد الأجهزة المطلوب. أبسط في التخطيط لكنه قد يهدر عناوين.</p></article><article><b>VLSM · Variable-Length</b><p>يمكن تخصيص Prefix مختلف لكل شبكة حسب حاجتها، ما يساعد على استغلال مساحة العناوين بكفاءة.</p></article></div><h3>المنهجية الصحيحة</h3><ol className="keyList"><li>اكتب عدد الأجهزة المطلوب في كل LAN، ولا تنسَ احتساب واجهات البوابة.</li><li>رتّب الشبكات تنازلياً حسب عدد الأجهزة المطلوبة.</li><li>لكل شبكة، اختر أصغر Block Size يوفّر عدد العناوين المطلوب مع مراعاة Network وBroadcast.</li><li>خصص أول شبكة عند بداية المساحة، ثم ابدأ الشبكة التالية عند أول حد صالح بعد نهاية السابقة.</li><li>تحقق من عدم تداخل الشبكات ومن بقاء كل عنوان داخل الشبكة الأساسية.</li></ol></section>
   <VLSMPlanner/>
   <section className="lessonCard"><div className="eyebrow">ORIGINAL PRACTICAL LAB</div><h2>Day 15 — VLSM Packet Tracer Lab</h2><p>بعد إتقان توزيع العناوين، شاهد المختبر الأصلي الذي يطبق VLSM على شبكة Class C، ثم نفّذ التوصيلات وعناوين الواجهات والمسارات وفق خطوات المختبر.</p><div className="videoPanel labVideo"><div className="videoFrame"><iframe src={"https://www.youtube-nocookie.com/embed/"+lab+"?rel=0"} title="Jeremy's IT Lab — Day 15 VLSM Lab" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="videoMeta"><span>المصدر الأصلي: Jeremy's IT Lab · Lab</span><a href={"https://www.youtube.com/watch?v="+lab} target="_blank" rel="noreferrer">فتح المختبر على YouTube ↗</a></div></div><p className="toolNote">هذا رابط فيديو المختبر الأصلي فقط؛ لم نرفق ملف Packet Tracer غير متحقق منه أو ننسب ملفاً غير متاح إلى صاحب الدورة.</p></section>
  </div><aside className="lessonAside">
   <section className="lessonCard"><div className="eyebrow">LEARNING OBJECTIVES</div><h3>مخرجات التعلم</h3><ul className="checkList"><li>شرح الفرق بين FLSM وVLSM.</li><li>اختيار Subnet Mask وفق عدد الأجهزة.</li><li>تخصيص الشبكات من الأكبر إلى الأصغر.</li><li>منع تداخل نطاقات العناوين.</li><li>فهم متطلبات وصلة Point-to-Point.</li></ul></section>
   <section className="lessonCard"><div className="eyebrow">VOCABULARY</div><h3>مصطلحات أساسية</h3><dl className="vocab"><dt>VLSM</dt><dd>قناع متغير الطول</dd><dt>FLSM</dt><dd>قناع ثابت الطول</dd><dt>Allocation</dt><dd>تخصيص العناوين</dd><dt>Address Space</dt><dd>مساحة العناوين</dd><dt>Point-to-Point</dt><dd>اتصال نقطة إلى نقطة</dd><dt>Overlap</dt><dd>تداخل الشبكات</dd></dl></section>
   <section className="lessonCard progressCard"><div className="eyebrow">MASTERY GATE</div><h3>شرط إتقان الوحدة</h3><p>أنشئ خطة VLSM بلا تداخل، وتأكد من سعة كل شبكة، ثم نفّذ المختبر العملي. مشاهدة الفيديو وحدها لا تكفي.</p><span className="pill">التقدم غير محفوظ بعد</span></section>
  </aside></div><footer className="lessonFooter">المحتوى المساند من إعداد CCNA Academy، والفيديوهات الأصلية ملك لصاحبها.</footer>
 </main>;
}
