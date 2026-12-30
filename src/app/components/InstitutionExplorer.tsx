"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { institutions } from "@/lib/consultancy";
import g from "./growth/growthHome.module.css";

const tones = ["bone", "brand", "operations", "academics"];

export default function InstitutionExplorer() {
  const [selected, setSelected] = useState(0);
  const institution = institutions[selected];
  return <section className={g.section} id="institutions"><div className={g.wrap}>
    <div className={g.heading}><h2>Different institutions. Real possibilities.</h2><p>Your challenges are specific. Your growth plan should be too.</p></div>
    <div className={g.picker}>
      <div className={g.pickerButtons} role="group" aria-label="Choose your institution type">{institutions.map((item, i) => <button key={item.title} type="button" data-tone={tones[i]} aria-pressed={selected === i} aria-controls="institution-detail" onClick={() => setSelected(i)}>{item.title}</button>)}</div>
      <div className={g.pickerPanel} data-tone={tones[selected]} id="institution-detail" aria-live="polite" aria-atomic="true"><div key={institution.title}>
        <h3>{institution.heading}</h3><p>{institution.description}</p><ul>{institution.focus.map(f => <li key={f}>{f}</li>)}</ul>
        <Link href={`/contact?institution=${encodeURIComponent(institution.title)}`} className={g.panelButton}>Discuss your institution <ArrowUpRight aria-hidden="true" /></Link>
      </div></div>
    </div>
  </div></section>;
}
