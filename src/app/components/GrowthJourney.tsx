"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { journey } from "@/lib/consultancy";
import s from "../growth.module.css";
const outputs = [
 ["Institutional goals", "Current challenges", "Opportunities to explore"],
 ["Agreed priorities", "Ownership and responsibilities", "A practical roadmap"],
 ["Brand and communication", "Systems and workflows", "Implementation support"],
 ["Teacher development", "Academic review", "Team capability"],
 ["Progress against goals", "What to refine", "The next stage of growth"],
];
export default function GrowthJourney() {
 const [active,setActive] = useState(0);
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>{for(const entry of entries) if(entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));},{rootMargin:"-25% 0px -45% 0px",threshold:0});
  root.current?.querySelectorAll("[data-step]").forEach(item=>observer.observe(item));
  return ()=>observer.disconnect();
 },[]);
 return <section ref={root} className={s.journeySection} id="journey"><div className={`${s.wrap} ${s.journeyGrid}`}>
  <div className={s.journeySticky}><span className={s.kicker}>03 / How progress happens</span><h2>From ambition<br />to action.</h2><p>One connected journey.<br />Shaped around your institution.</p><nav aria-label="Growth journey stages" className={s.journeyNav}>{journey.map((step,i)=><a href={`#journey-${i}`} key={step.title} aria-current={active===i?"step":undefined}><span>0{i+1}</span>{step.title}<span className={s.stageLine} /></a>)}</nav><Link href="/approach" className={s.textLink}>Our approach in detail <ArrowUpRight aria-hidden="true" /></Link></div>
  <div className={s.journeyStages}>{journey.map((step,i)=><article key={step.title} id={`journey-${i}`} data-step={i} className={`${s.journeyStage} ${active===i?s.activeStage:""}`}><div className={s.stageHeader}><span>0{i+1}</span><span>{step.title}</span><ArrowUpRight aria-hidden="true" /></div><h3>{step.description}</h3><div className={s.outputSheet}><div className={s.sheetHeader}><span>EDVEO / {step.title}</span><span>Working focus</span></div>{outputs[i].map(item=><div className={s.sheetRow} key={item}><Check aria-hidden="true" />{item}</div>)}<p>{step.deliverable}</p></div></article>)}</div>
 </div></section>;
}
