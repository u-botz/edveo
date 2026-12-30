import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import ConsultancyShell, { PageHero, PageCta } from "../components/ConsultancyShell";
import { capabilities } from "@/lib/consultancy";
import g from "../components/growth/growthHome.module.css";
import s from "../consultancy.module.css";
export const metadata: Metadata = { title: "Our Expertise — EDVEO", description: "Five connected capabilities for institutional growth: consultancy, branding and marketing, operations, academic development and technology.", alternates: { canonical: "/services" } };
export default function ServicesPage() {
  return <ConsultancyShell>
    <PageHero title="Five capabilities. One direction: growth." photo="workshop" description="The strongest institutions connect their ambition to every part of the organisation. Our services bring those parts together around your priorities." />
    <div className={g.wrap}>
      <ul className={s.jump}>{capabilities.map(c => <li key={c.id}><a href={`#${c.id}`} data-tone={c.id}>{c.title}</a></li>)}</ul>
      <div className={s.services}>{capabilities.map(c => <article key={c.id} id={c.id} className={s.service} data-tone={c.id}>
        <div className={s.block}><p aria-hidden="true">{c.word}</p><div className={s.blockPhoto}><Image src={`/images/${c.photo}.jpg`} alt="" fill sizes="(max-width: 800px) 90vw, 620px" /></div></div>
        <div className={s.detail}><h2>{c.title}</h2><h3>{c.short}</h3><p>{c.description}</p>
          <ul className={s.ticks}>{c.items.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
          <div className={s.outcome}><strong>What we work towards</strong><p>{c.outcome}</p></div>
        </div>
      </article>)}</div>
    </div>
    <PageCta title="Start with what matters most." />
  </ConsultancyShell>;
}
