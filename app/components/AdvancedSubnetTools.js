"use client";
import { useMemo, useState } from "react";

const ALL=(1n<<32n)-1n;
function ipToInt(value){
  const p=value.trim().split(".");
  if(p.length!==4||p.some(x=>!/^\d{1,3}$/.test(x)||Number(x)>255)) return null;
  return p.reduce((n,x)=>(n<<8n)|BigInt(Number(x)),0n);
}
function intToIp(n){return [24n,16n,8n,0n].map(s=>Number((n>>s)&255n)).join(".");}
function maskFor(p){return p===0?0n:ALL^((1n<<BigInt(32-p))-1n);}
const initial=[{id:1,name:"Tokyo LAN A",hosts:110},{id:2,name:"Toronto LAN B",hosts:45},{id:3,name:"Toronto LAN A",hosts:29},{id:4,name:"Tokyo LAN B",hosts:8},{id:5,name:"Point-to-Point",hosts:2}];

export function VLSMPlanner(){
 const [base,setBase]=useState("192.168.1.0");
 const [basePrefix,setBasePrefix]=useState("24");
 const [needs,setNeeds]=useState(initial);
 const result=useMemo(()=>{
  const start=ipToInt(base), p=Number(basePrefix);
  if(start===null||!Number.isInteger(p)||p<0||p>30) return {error:"أدخل شبكة أساس صحيحة وبادئة من /0 إلى /30."};
  const baseMask=maskFor(p), network=start&baseMask, end=network|(ALL^baseMask);
  if(start!==network) return {error:"عنوان الشبكة الأساسي يجب أن يكون Network Address وليس عنوان جهاز."};
  const valid=needs.every(x=>Number.isInteger(Number(x.hosts))&&Number(x.hosts)>=2&&Number(x.hosts)<=16777214);
  if(!valid) return {error:"عدد الأجهزة لكل شبكة يجب أن يكون رقماً صحيحاً لا يقل عن 2."};
  let cursor=network;
  const rows=[...needs].sort((a,b)=>Number(b.hosts)-Number(a.hosts)).map(item=>{
   const hosts=Number(item.hosts);
   let bits=0; while((2**bits)-2<hosts) bits++;
   const size=2**bits, block=1n<<BigInt(bits);
   const aligned=((cursor+block-1n)/block)*block;
   const last=aligned+block-1n;
   const row={...item,hosts,prefix:32-bits,size,network:aligned,broadcast:last,first:aligned+1n,last:last-1n,overflow:last>end};
   cursor=last+1n;
   return row;
  });
  const overflow=rows.some(x=>x.overflow);
  return {rows,overflow,remaining:cursor<=end?Number(end-cursor+1n):0,baseNetwork:intToIp(network),baseEnd:intToIp(end),basePrefix:p};
 },[base,basePrefix,needs]);
 return <section className="toolCard">
  <div className="toolTitle"><div><span className="eyebrow">HANDS-ON VLSM</span><h3>مخطط توزيع الشبكات VLSM</h3><p>أدخل احتياج كل LAN، وستُرتّب الشبكات من الأكبر إلى الأصغر وتُوزّع تلقائياً.</p></div><span className="toolIcon">⌘</span></div>
  <div className="calcInputs"><label>Base Network<input value={base} onChange={e=>setBase(e.target.value)} /></label><label>Prefix<select value={basePrefix} onChange={e=>setBasePrefix(e.target.value)}>{Array.from({length:31},(_,i)=><option key={i} value={i}>/{i}</option>)}</select></label></div>
  <div className="vlsmNeeds">{needs.map((item,index)=><div className="vlsmNeed" key={item.id}><label>{item.name}<input type="number" min="2" value={item.hosts} onChange={e=>setNeeds(old=>old.map(x=>x.id===item.id?{...x,hosts:e.target.value}:x))}/></label></div>)}</div>
  {"error" in result?<p className="errorText">{result.error}</p>:<>
   <div className={"vlsmStatus "+(result.overflow?"vlsmBad":"vlsmGood")}>{result.overflow?"السعة غير كافية: تجاوز التوزيع حدود الشبكة الأساسية.":"تم التوزيع داخل الشبكة الأساسية بنجاح."}</div>
   <div className="vlsmTableWrap"><table className="vlsmTable"><thead><tr><th>الشبكة</th><th>Hosts</th><th>Prefix</th><th>Network</th><th>Usable Range</th><th>Broadcast</th></tr></thead><tbody>{result.rows.map(row=><tr key={row.id} className={row.overflow?"overflowRow":""}><td>{row.name}</td><td>{row.hosts}</td><td>/{row.prefix}</td><td>{intToIp(row.network)}</td><td>{intToIp(row.first)} – {intToIp(row.last)}</td><td>{intToIp(row.broadcast)}</td></tr>)}</tbody></table></div>
   <p className="toolNote">الشبكات مرتبة تنازلياً حسب عدد الأجهزة. يحجز المخطط عنواني Network وBroadcast لكل شبكة LAN، ويستخدم /30 لوصلة Point-to-Point ذات جهازين في هذا التمرين. المتبقي من مساحة العناوين: {result.remaining.toLocaleString("en-US")} عنواناً.</p>
  </>}
  <button className="secondaryButton" onClick={()=>{setBase("192.168.1.0");setBasePrefix("24");setNeeds(initial)}}>إعادة المثال الأصلي</button>
 </section>;
}

const drills=[
 {q:"لديك 192.168.10.77/27. ما عنوان الشبكة؟",opts:["192.168.10.0","192.168.10.64","192.168.10.96"],a:1,why:"/27 يترك 5 بتات للأجهزة، وحجم الكتلة 32. تقع 77 ضمن المجال 64–95، لذلك عنوان الشبكة هو .64."},
 {q:"ما حجم الكتلة (Block Size) للبادئة /26؟",opts:["16","32","64"],a:2,why:"/26 يعني 6 بتات للأجهزة، لذلك 2⁶ = 64 عنواناً في كل كتلة."},
 {q:"كم عدد عناوين الأجهزة القابلة للاستخدام تقليدياً في /28؟",opts:["14","16","30"],a:0,why:"/28 يترك 4 بتات للأجهزة: 16 عنواناً إجمالياً، ناقص Network وBroadcast = 14."},
 {q:"أي بادئة توفر 6 شبكات فرعية على الأقل من شبكة /24 باستخدام FLSM؟",opts:["/25","/26","/27"],a:2,why:"نحتاج 3 بتات للاستعارة لأن 2³ = 8 شبكات، إذن /24 + 3 = /27."},
 {q:"كم بتاً للأجهزة في /20؟",opts:["12","20","8"],a:0,why:"عدد Host Bits = 32 − Prefix = 32 − 20 = 12."}
];
export function Day14Drill(){
 const [answers,setAnswers]=useState({});
 const [checked,setChecked]=useState(false);
 const score=drills.reduce((n,q,i)=>n+(answers[i]===q.a?1:0),0);
 return <section className="toolCard"><div className="toolTitle"><div><span className="eyebrow">GUIDED PRACTICE</span><h3>تدريب Subnetting — Day 14</h3><p>طبّق Block Size وتحديد الشبكة وعدد الأجهزة.</p></div><span className="toolIcon">✎</span></div>
 {drills.map((q,i)=><div className="question" key={i}><b>{i+1}. {q.q}</b><div className="answerOptions">{q.opts.map((v,j)=><label className={checked&&j===q.a?"correctOption":""} key={v}><input type="radio" name={"d14-"+i} checked={answers[i]===j} disabled={checked} onChange={()=>setAnswers(old=>({...old,[i]:j}))}/>{v}</label>)}</div>{checked&&<p className="answerWhy">{answers[i]===q.a?"إجابة صحيحة.":"راجع القاعدة: "}{q.why}</p>}</div>)}
 {!checked?<button className="primaryButton" disabled={Object.keys(answers).length!==drills.length} onClick={()=>setChecked(true)}>تصحيح التدريب</button>:<div className="scorePanel"><b>النتيجة: {score} / {drills.length}</b><button className="secondaryButton" onClick={()=>{setAnswers({});setChecked(false)}}>إعادة التدريب</button></div>}
 </section>;
}
