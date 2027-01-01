import { Day14Drill } from "../../components/AdvancedSubnetTools";

const video="IGhd-0di0Qo";
const chapters=[
 ["05:20","Subnetting Trick","طريقة سريعة لفهم حدود الشبكات"],
 ["06:47","Subnetting Practice","Borrowing Bits والتدريب"],
 ["10:48","Identify the Subnet","تحديد الشبكة التي ينتمي إليها العنوان"],
 ["12:49","Class C Host Counts","عدد الأجهزة في شبكات Class C"],
 ["14:17","Class B Subnetting","تطبيق التقسيم على Class B"],
 ["18:09","Choose the Prefix","اختيار Prefix المناسب"],
 ["19:48","Identify the Subnet","تمرين إضافي على تحديد الشبكة"],
 ["20:59","Hosts per Subnet","حساب عدد الأجهزة لكل شبكة"],
 ["22:00","Quiz","اختبار نهاية الدرس"]
];
function sec(t){const [m,s]=t.split(":").map(Number);return m*60+s;}
export default function Day14Page(){
 return <main className="lessonShell">
  <header className="lessonTop"><a href="/" className="backLink">← العودة إلى لوحة التحكم</a><span className="pill">CCNA 200-301 · v1.1</span></header>
  <div className="lessonHeading"><div><div className="eyebrow">MODULE 03 · IPV4 ADDRESSING</div><h1>Day 14 — Subnetting Part 2</h1><p>تعلّم طريقة التقسيم السريع، حجم الكتلة، اختيار Prefix، وتحديد الشبكة وعدد الأجهزة.</p></div><div className="lessonDuration">23:56 <small>مدة الفيديو</small></div></div>
  <section className="videoPanel"><div className="videoFrame"><iframe src={"https://www.youtube-nocookie.com/embed/"+video+"?rel=0"} title="Jeremy's IT Lab — Subnetting Part 2 — Day 14" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="videoMeta"><span>المصدر الأصلي: Jeremy's IT Lab</span><a href={"https://www.youtube.com/watch?v="+video} target="_blank" rel="noreferrer">فتح الفيديو على YouTube ↗</a></div></section>
  <div className="lessonColumns"><div className="lessonMain">
   <section className="lessonCard"><div className="sectionHead"><h2>فصول الفيديو Chapters</h2><small>انتقل إلى الجزء المطلوب</small></div><div className="chapterList">{chapters.map(([t,n,d])=><a className="chapterRow" key={t} href={"https://www.youtube.com/watch?v="+video+"&t="+sec(t)} target="_blank" rel="noreferrer"><span className="chapterTime">{t}</span><span><b>{n}</b><small>{d}</small></span><span className="chapterArrow">↗</span></a>)}</div></section>
   <section className="lessonCard"><div className="eyebrow">ACADEMY NOTES · CORE METHOD</div><h2>طريقة Subnetting خطوة بخطوة</h2><ol className="keyList"><li><b>حدد Prefix:</b> افصل بتات الشبكة عن بتات الأجهزة وفق البادئة.</li><li><b>احسب Block Size:</b> في الـ Octet الذي يحدث فيه التقسيم، حجم الكتلة = 256 − قيمة الـ Subnet Mask في ذلك الـ Octet.</li><li><b>حدد المجال:</b> ابدأ مضاعفات حجم الكتلة: 0، ثم Block Size، ثم ضعفه… حتى تصل إلى المجال الذي يحتوي عنوان IP.</li><li><b>Network Address:</b> بداية المجال الذي يقع فيه العنوان.</li><li><b>Broadcast Address:</b> العنوان السابق لبداية المجال التالي.</li><li><b>Usable Range:</b> من Network + 1 إلى Broadcast − 1 في الشبكات التقليدية.</li></ol><div className="conceptGrid"><article><b>مثال: /26</b><p>القناع 255.255.255.192، حجم الكتلة 256 − 192 = 64.</p></article><article><b>مثال: /27</b><p>القناع 255.255.255.224، حجم الكتلة 256 − 224 = 32.</p></article><article><b>مثال: /28</b><p>القناع 255.255.255.240، حجم الكتلة 256 − 240 = 16.</p></article><article><b>مثال: /29</b><p>القناع 255.255.255.248، حجم الكتلة 256 − 248 = 8.</p></article></div></section>
   <Day14Drill/>
  </div><aside className="lessonAside">
   <section className="lessonCard"><div className="eyebrow">LEARNING OBJECTIVES</div><h3>مخرجات التعلم</h3><ul className="checkList"><li>استخدام Block Size لتحديد Subnet.</li><li>اختيار Prefix بناءً على عدد الأجهزة.</li><li>حساب Network وBroadcast.</li><li>التمييز بين Total Addresses وUsable Hosts.</li></ul></section>
   <section className="lessonCard"><div className="eyebrow">VOCABULARY</div><h3>مصطلحات أساسية</h3><dl className="vocab"><dt>Block Size</dt><dd>حجم الكتلة</dd><dt>Borrowed Bits</dt><dd>البتات المستعارة</dd><dt>Host Bits</dt><dd>بتات الأجهزة</dd><dt>Subnet Range</dt><dd>نطاق الشبكة الفرعية</dd><dt>Prefix</dt><dd>طول البادئة</dd><dt>FLSM</dt><dd>قناع ثابت الطول</dd></dl></section>
   <section className="lessonCard progressCard"><div className="eyebrow">MASTERY GATE</div><h3>شرط إتقان الدرس</h3><p>لا تنتقل إلى VLSM قبل أن تستطيع تحديد Network وBroadcast وUsable Range دون الاعتماد على الحاسبة.</p><span className="pill">التقدم غير محفوظ بعد</span></section>
  </aside></div><footer className="lessonFooter">المحتوى المساند من إعداد CCNA Academy، والفيديو الأصلي ملك لصاحبه.</footer>
 </main>;
}
