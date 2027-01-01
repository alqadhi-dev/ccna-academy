"use client";
import { useEffect, useMemo, useState } from "react";

const seed=[
 {id:"s1",front:"ما وظيفة Subnet Mask؟",back:"تحديد أي بتات من عنوان IPv4 تنتمي إلى Network ID وأيها تنتمي إلى Host ID.",tag:"IPv4"},
 {id:"s2",front:"ماذا يعني Prefix /24؟",back:"أول 24 bit تمثل جزء الشبكة، ويتبقى 8 bits للأجهزة.",tag:"CIDR"},
 {id:"s3",front:"ما عدد العناوين الكلي في /26؟",back:"64 عنواناً؛ لأن عدد Host Bits يساوي 6، و2⁶ = 64.",tag:"Subnetting"},
 {id:"s4",front:"كم عدد Usable Hosts التقليدي في /26؟",back:"62 جهازاً؛ نطرح عنوان Network وعنوان Broadcast من 64.",tag:"Subnetting"},
 {id:"s5",front:"ما المقصود بـ Network Address؟",back:"العنوان الذي يعرّف الشبكة الفرعية، وتكون بتات الأجهزة فيه صفراً.",tag:"IPv4"},
 {id:"s6",front:"ما المقصود بـ Broadcast Address؟",back:"آخر عنوان في شبكة IPv4 التقليدية، وتكون بتات الأجهزة فيه واحداً.",tag:"IPv4"},
 {id:"s7",front:"ما استثناء /31؟",back:"يمكن استخدام العنوانين في وصلة Point-to-Point وفق RFC 3021، دون حجز Network/Broadcast بالطريقة التقليدية.",tag:"CIDR"},
 {id:"s8",front:"إلى ماذا يشير Prefix /32؟",back:"عنوان IPv4 واحد فقط، ويُستخدم كثيراً في Host Routes.",tag:"CIDR"},
 {id:"s9",front:"كيف تحسب Block Size؟",back:"في الـ Octet الذي يحدث فيه التقسيم: 256 ناقص قيمة الـ Subnet Mask في ذلك الـ Octet.",tag:"Subnetting"},
 {id:"s10",front:"ما معنى Borrowing Bits؟",back:"نقل بتات من جزء Host إلى جزء Network لزيادة عدد الشبكات الفرعية.",tag:"Subnetting"},
 {id:"s11",front:"ما الفرق بين FLSM وVLSM؟",back:"FLSM يستخدم Prefix واحداً لكل الشبكات؛ VLSM يسمح بأحجام شبكات مختلفة حسب الاحتياج.",tag:"VLSM"},
 {id:"s12",front:"ما أول خطوة عند تصميم VLSM؟",back:"ترتيب الشبكات تنازلياً حسب عدد الأجهزة المطلوبة، ثم تخصيص الأكبر أولاً.",tag:"VLSM"},
 {id:"s13",front:"لماذا نطرح 2 من عدد العناوين عادةً؟",back:"لحجز Network Address وBroadcast Address في شبكات IPv4 التقليدية ذات /30 أو أصغر.",tag:"Subnetting"},
 {id:"s14",front:"كم Host Bits توجد في /20؟",back:"12 بتاً؛ 32 − 20 = 12.",tag:"CIDR"},
 {id:"s15",front:"ما المقصود بـ Address Overlap؟",back:"تداخل نطاقين من عناوين الشبكات، وهو خطأ يجب منعه أثناء تخطيط VLSM.",tag:"VLSM"}
];
const DAY=86400000;
export default function SpacedReview(){
 const [cards,setCards]=useState(seed.map(c=>({...c,reps:0,interval:0,ease:2.5,dueAt:0})));
 const [hydrated,setHydrated]=useState(false);
 const [flipped,setFlipped]=useState(false);
 const [done,setDone]=useState(0);
 useEffect(()=>{
  try{const saved=JSON.parse(localStorage.getItem("ccna-academy-srs-v1")||"{}");setCards(seed.map(c=>({...c,...(saved[c.id]||{})})));}catch{}
  setHydrated(true);
 },[]);
 useEffect(()=>{
  if(hydrated){const data={};cards.forEach(c=>data[c.id]={reps:c.reps,interval:c.interval,ease:c.ease,dueAt:c.dueAt});localStorage.setItem("ccna-academy-srs-v1",JSON.stringify(data));}
 },[cards,hydrated]);
 const now=Date.now();
 const due=useMemo(()=>cards.filter(c=>!c.dueAt||c.dueAt<=now),[cards,now]);
 const current=due[0];
 function rate(level){
  if(!current)return;
  setCards(old=>old.map(c=>{
   if(c.id!==current.id)return c;
   let reps=c.reps,interval=c.interval,ease=c.ease;
   if(level==="again"){reps=0;interval=0.02;}
   if(level==="hard"){reps+=1;interval=Math.max(1,c.interval?c.interval*1.2:1);}
   if(level==="good"){reps+=1;interval=c.reps===0?1:c.reps===1?3:Math.max(1,c.interval*c.ease);}
   if(level==="easy"){reps+=1;interval=c.reps===0?3:c.reps===1?6:Math.max(2,c.interval*c.ease*1.3);ease=Math.min(3.0,ease+0.15);}
   return {...c,reps,interval,ease,dueAt:Date.now()+interval*DAY};
  }));
  setFlipped(false);setDone(x=>x+1);
 }
 const nextDue=cards.filter(c=>c.dueAt>now).sort((a,b)=>a.dueAt-b.dueAt)[0];
 return <main className="lessonShell reviewShell">
  <header className="lessonTop"><a href="/" className="backLink">← العودة إلى لوحة التحكم</a><span className="pill">SPACED REPETITION · LOCAL</span></header>
  <div className="lessonHeading"><div><div className="eyebrow">KNOWLEDGE RETENTION</div><h1>مراجعة المعرفة — Flashcards</h1><p>راجع المصطلحات والمفاهيم على فترات متباعدة لتثبيت المعرفة.</p></div><div className="lessonDuration">{due.length} <small>بطاقات مستحقة الآن</small></div></div>
  <div className="reviewStats"><div><b>{cards.length}</b><span>إجمالي البطاقات</span></div><div><b>{done}</b><span>تمت مراجعتها في هذه الجلسة</span></div><div><b>{cards.filter(c=>c.reps>0).length}</b><span>لها سجل مراجعة</span></div></div>
  {current?<section className="reviewCard"><div className="reviewCardTop"><span className="tag">{current.tag}</span><span className="muted">{current.reps} مراجعات سابقة</span></div><div className="flashFace"><span className="eyebrow">{flipped?"ANSWER":"QUESTION"}</span><h2>{flipped?current.back:current.front}</h2>{!flipped&&<p>حاول استرجاع الإجابة قبل إظهارها.</p>}</div>{!flipped?<button className="primaryButton" onClick={()=>setFlipped(true)}>إظهار الإجابة</button>:<><p className="reviewPrompt">قيّم مدى سهولة تذكرك للإجابة:</p><div className="ratingButtons"><button onClick={()=>rate("again")}>مرة أخرى</button><button onClick={()=>rate("hard")}>صعبة</button><button onClick={()=>rate("good")}>جيدة</button><button onClick={()=>rate("easy")}>سهلة</button></div></>}</section>:<section className="reviewCard reviewEmpty"><span className="toolIcon">✓</span><h2>أكملت البطاقات المستحقة الآن</h2><p>لا توجد بطاقات أخرى مستحقة في هذه الجلسة.</p>{nextDue&&<small>موعد المراجعة التالية: {new Date(nextDue.dueAt).toLocaleString("ar")}</small>}<a className="cta" href="/">العودة إلى لوحة التحكم</a></section>}
  <section className="lessonCard reviewInfo"><h3>كيف تعمل المراجعة؟</h3><p>عند تقييم البطاقة، يُحدد النظام موعد ظهورها مجدداً. «مرة أخرى» تعيدها سريعاً، و«صعبة» و«جيدة» و«سهلة» تزيد الفاصل الزمني تدريجياً. يُحفظ سجل البطاقات على هذا الجهاز فقط في هذه النسخة، ولا تتم مزامنته بين الأجهزة أو الحسابات بعد.</p></section>
 </main>;
}
