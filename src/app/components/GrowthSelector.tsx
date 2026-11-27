"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { growthChallenges } from "@/lib/growth";
import s from "../growth.module.css";
export default function GrowthSelector() {
 const [active,setActive] = useState(0);
 const current = growthChallenges[active];
 return <section id="growth" className={s.growthSection}><div className={s.wrap}>
  <div className={s.sectionHeading}><div><span className={s.kicker}>01 / Find your direction</span><h2>Where do you<br />want to grow?</h2></div><p>Start with what matters to your institution.<br />We’ll connect the right capabilities around it.</p></div>
  <div className={s.selectorGrid}>
   <div className={s.challengeButtons} role="group" aria-label="Choose your growth priority">{growthChallenges.map((item,i)=><button key={item.id} type="button" aria-pressed={active===i} aria-controls="growth-detail" onClick={()=>setActive(i)}><span>0{i+1}</span>{item.label}<ArrowUpRight aria-hidden="true" /></button>)}</div>
   <div className={s.challengeDetail} id="growth-detail" aria-live="polite" aria-atomic="true"><div key={current.id} className={s.panelEntrance}>
    <span className={s.smallLabel}>{current.category}</span><h3>{current.question}</h3><p>{current.description}</p>
    <ul>{current.actions.map(item=><li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
    <div className={s.deliverable}><span>A possible starting point</span><p>{current.deliverable}</p></div>
    <div className={s.panelActions}><Link href={`/contact?priority=${current.id}`} className={s.textLink}>Discuss this priority <ArrowUpRight aria-hidden="true" /></Link><Link href={`/services#${current.capability}`} className={s.quietLink}>Related expertise <ArrowRight aria-hidden="true" /></Link></div>
   </div></div>
  </div>
 </div></section>;
}
