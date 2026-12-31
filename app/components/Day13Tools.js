"use client";
import { useMemo, useState } from "react";

const FULL = (1n << 32n) - 1n;
function parseIPv4(value) {
  const parts = value.trim().split(".");
  if (parts.length !== 4 || parts.some(p => !/^\d{1,3}$/.test(p) || Number(p) > 255)) return null;
  return parts.reduce((n, part) => (n << 8n) | BigInt(Number(part)), 0n);
}
function formatIPv4(value) {
  return [24n, 16n, 8n, 0n].map(shift => Number((value >> shift) & 255n)).join(".");
}
function prefixMask(prefix) {
  if (prefix === 0) return 0n;
  return (FULL ^ ((1n << BigInt(32 - prefix)) - 1n));
}
const questions = [
  { q: "كم عدد الـ bits في عنوان IPv4؟", a: ["16 bits", "32 bits", "64 bits"], correct: 1, why: "عنوان IPv4 يتكون من 32 bit، مقسمة إلى أربعة octets." },
  { q: "ما معنى Prefix /24؟", a: ["24 network bits", "24 host bits", "24 octets"], correct: 0, why: "الرقم بعد الشرطة المائلة يحدد عدد بتات الشبكة." },
  { q: "كم عدد العناوين القابلة للاستخدام تقليديًا في /26؟", a: ["64", "62", "128"], correct: 1, why: "عدد العناوين الكلي 2⁶ = 64، ونطرح عنوان الشبكة والبث: 62." },
  { q: "ما الاستخدام الشائع للبادئة /31؟", a: ["شبكة LAN كبيرة", "رابط Point-to-Point", "عنوان Loopback فقط"], correct: 1, why: "وفق RFC 3021 يمكن استخدام عنواني /31 على وصلة point-to-point." }
];
export function SubnetCalculator() {
  const [ip, setIp] = useState("192.168.1.70");
  const [prefix, setPrefix] = useState("26");
  const result = useMemo(() => {
    const address = parseIPv4(ip);
    const p = Number(prefix);
    if (address === null || !Number.isInteger(p) || p < 0 || p > 32) return null;
    const mask = prefixMask(p);
    const network = address & mask;
    const broadcast = network | (FULL ^ mask);
    const hostBits = 32 - p;
    const total = 2 ** hostBits;
    const usable = p <= 30 ? Math.max(total - 2, 0) : p === 31 ? 2 : 1;
    const first = p <= 30 ? network + 1n : network;
    const last = p <= 30 ? broadcast - 1n : broadcast;
    return { mask: formatIPv4(mask), network: formatIPv4(network), broadcast: formatIPv4(broadcast), total, usable, first: formatIPv4(first), last: formatIPv4(last), hostBits };
  }, [ip, prefix]);
  return <section className="toolCard">
    <div className="toolTitle"><div><span className="eyebrow">INTERACTIVE TOOL</span><h3>حاسبة IPv4 Subnet</h3><p>غيّر العنوان والبادئة وشاهد نتيجة التقسيم مباشرة.</p></div><span className="toolIcon">⌗</span></div>
    <div className="calcInputs"><label>IPv4 Address<input value={ip} onChange={e=>setIp(e.target.value)} inputMode="decimal" aria-label="IPv4 address"/></label><label>Prefix Length<select value={prefix} onChange={e=>setPrefix(e.target.value)}>{Array.from({length:33},(_,i)=><option key={i} value={i}>/{i}</option>)}</select></label></div>
    {!result ? <p className="errorText">أدخل عنوان IPv4 صحيحًا، مثل 192.168.1.70.</p> : <div className="resultGrid">
      <div><small>Subnet Mask</small><b>{result.mask}</b></div><div><small>Network Address</small><b>{result.network}/{prefix}</b></div><div><small>Broadcast Address</small><b>{result.broadcast}</b></div><div><small>Total Addresses</small><b>{result.total.toLocaleString("en-US")}</b></div><div><small>Usable Addresses</small><b>{result.usable.toLocaleString("en-US")}</b></div><div><small>Host Range</small><b>{result.first} – {result.last}</b></div>
    </div>}
    <p className="toolNote">ملاحظة: في /31 يُستخدم العنوانان على وصلة Point-to-Point، أما /32 فيمثل عنوانًا واحدًا (Host Route).</p>
  </section>;
}
export function Day13Quiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.reduce((sum,q,i)=>sum+(answers[i]===q.correct?1:0),0);
  return <section className="toolCard quizCard"><div className="toolTitle"><div><span className="eyebrow">KNOWLEDGE CHECK</span><h3>اختبر فهمك</h3><p>أجب عن الأسئلة الأربعة ثم اعرض التصحيح.</p></div><span className="toolIcon">✓</span></div>
    {questions.map((q,i)=><div className="question" key={i}><b>{i+1}. {q.q}</b><div className="answerOptions">{q.a.map((a,j)=><label className={submitted&&j===q.correct?"correctOption":""} key={a}><input type="radio" name={"q"+i} checked={answers[i]===j} disabled={submitted} onChange={()=>setAnswers(old=>({...old,[i]:j}))}/>{a}</label>)}</div>{submitted&&<p className="answerWhy">{answers[i]===q.correct?"إجابة صحيحة.":"راجع هذه النقطة: "}{q.why}</p>}</div>)}
    {!submitted?<button className="primaryButton" disabled={Object.keys(answers).length!==questions.length} onClick={()=>setSubmitted(true)}>تصحيح الإجابات</button>:<div className="scorePanel"><b>نتيجتك: {score} / {questions.length}</b><button className="secondaryButton" onClick={()=>{setAnswers({});setSubmitted(false)}}>إعادة المحاولة</button></div>}
  </section>;
}
