"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { growthChallenges } from "@/lib/growth";
import s from "./growthHome.module.css";

export default function GrowthPicker() {
  const [active, setActive] = useState(0);
  const current = growthChallenges[active];
  return <div className={s.picker} data-tone={current.capability}>
    <div className={s.pickerButtons} role="group" aria-label="Choose your growth priority">
      {growthChallenges.map((item, i) => <button key={item.id} type="button" aria-pressed={active === i} aria-controls="growth-detail" onClick={() => setActive(i)}>{item.label}</button>)}
    </div>
    <div className={s.pickerPanel} id="growth-detail" aria-live="polite"><div key={current.id}>
      <h3>{current.question}</h3><p>{current.description}</p>
      <ul>{current.actions.map(action => <li key={action}>{action}</li>)}</ul>
      <p className={s.outcome}><strong>What you get</strong>{current.deliverable}</p>
      <Link href={`/contact?priority=${current.id}`} className={s.panelButton}>Discuss this priority <ArrowUpRight aria-hidden="true" /></Link>
    </div></div>
  </div>;
}
