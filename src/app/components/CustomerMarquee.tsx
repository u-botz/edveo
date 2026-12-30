"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { customers } from "@/lib/consultancy";
import s from "./growth/growthHome.module.css";

export default function CustomerMarquee() {
  const [paused, setPaused] = useState(false);
  const names = (copy: boolean) => <ul aria-hidden={copy || undefined}>{customers.map(({ name, logo }) => <li key={name}>
    {logo && <Image src={logo.src} width={logo.width} height={logo.height} alt={logo.wordmark ? name : ""} unoptimized loading="eager" />}
    {!logo?.wordmark && name}
  </li>)}</ul>;

  return <section className={s.customers} aria-labelledby="customers-title">
    <div className={`${s.wrap} ${s.customersTop}`}>
      <h2 id="customers-title">Institutions we work with</h2>
      <button type="button" aria-label={paused ? "Resume the running logos" : "Pause the running logos"} onClick={() => setPaused(!paused)}>{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button>
    </div>
    <div className={s.running} data-paused={paused || undefined}>{names(false)}{names(true)}</div>
  </section>;
}
