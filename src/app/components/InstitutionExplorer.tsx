"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { institutions } from "@/lib/consultancy";
import s from "../consultancy.module.css";

export default function InstitutionExplorer() {
  const [selected, setSelected] = useState(0);
  const institution = institutions[selected];
  return <section className={s.section} id="institutions"><div className={`${s.wrap} ${s.split}`}>
    <div><span className={s.eyebrow}>Who we work with</span><h2 className={s.title}>Different institutions.<br />Real <span className={s.emphasis}>possibilities.</span></h2><p className={s.intro}>Your challenges are specific. Your growth plan should be too. Explore how our capabilities connect to your institution.</p>
      <div className={s.audienceTabs} role="group" aria-label="Choose your institution type">{institutions.map((item, i) => <button key={item.title} type="button" aria-pressed={selected === i} aria-controls="institution-detail" onClick={() => setSelected(i)}>{item.title}<ArrowUpRight aria-hidden="true" /></button>)}</div>
    </div>
    <div className={s.audiencePanel} id="institution-detail" aria-live="polite" aria-atomic="true"><small>{institution.title}</small><h3>{institution.heading}</h3><p>{institution.description}</p><ul className={s.checkList}>{institution.focus.map(f => <li key={f}><Check aria-hidden="true" />{f}</li>)}</ul><Link href={`/contact?institution=${encodeURIComponent(institution.title)}`} className={s.textLink}>Let’s discuss your institution <ArrowUpRight aria-hidden="true" /></Link></div>
  </div></section>;
}
