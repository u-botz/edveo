"use client";
import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import s from "./growthHome.module.css";

const rows = [
  ["students", "admissions:brand", "classroom", "strategy:bone", "planning", "growth:academics"],
  ["academics:academics", "workshop", "enquiries:technology", "collaboration", "teachers:technology", "strategy"],
  ["digital", "operations:operations", "students", "brand:brand", "workshop", "vision:bone"],
  ["technology:bone", "strategy", "campus:academics", "classroom", "systems:operations", "collaboration"],
];

function Wall() {
  return <div className={s.wall}>{rows.map((row, r) => <div className={s.wallRow} key={r}>{[0, 1].map(copy => <div className={s.wallSet} key={copy}>{row.map(tile => {
    const [name, tone] = tile.split(":");
    return tone ? <span className={s.wallWord} data-tone={tone} key={tile}>{name}</span>
      : <span className={s.wallPhoto} key={tile}><Image src={`/images/${name}.jpg`} alt="" fill sizes="420px" loading="eager" /></span>;
  })}</div>)}</div>)}</div>;
}

/** The same moving wall twice, in step: faint behind everything, and in full colour through the Edveo diamond. */
export default function HeroWall() {
  const [paused, setPaused] = useState(false);
  return <>
    <div className={s.stage} data-paused={paused || undefined} aria-hidden="true">
      <div className={s.faint}><Wall /></div>
      <div className={s.through}><Wall /></div>
    </div>
    <button type="button" className={s.pause} onClick={() => setPaused(!paused)}>{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}{paused ? "Play" : "Pause"}</button>
  </>;
}
