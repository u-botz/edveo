"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { customers } from "@/lib/consultancy";
import s from "../consultancy.module.css";

export default function CustomerMarquee() {
  const [paused, setPaused] = useState(false);

  return <section className={s.customers} aria-labelledby="customers-heading">
    <div className={s.wrap}>
      <div className={s.customerHeadingRow}>
        <h2 id="customers-heading" className={s.customersHeading}>Our customers</h2>
        <button type="button" className={s.customerToggle} aria-label={paused ? "Resume customer scrolling" : "Pause customer scrolling"} onClick={() => setPaused(!paused)}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </div>
      <div className={s.customerMarquee}>
        <div className={s.customerTrack} style={{ animationPlayState: paused ? "paused" : undefined }}>
          <ul className={s.customerNames}>{customers.map(name => <li key={name}>{name}</li>)}</ul>
          <ul className={`${s.customerNames} ${s.customerDuplicate}`} aria-hidden="true">{customers.map(name => <li key={name}>{name}</li>)}</ul>
        </div>
      </div>
    </div>
  </section>;
}
