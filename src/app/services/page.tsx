import type { Metadata } from "next";
import Image from "next/image";
import photo from "../photography.module.css";
import { Check } from "lucide-react";
import ConsultancyShell, { PageHero, PageCta } from "../components/ConsultancyShell";
import { capabilities } from "@/lib/consultancy";
import s from "../consultancy.module.css";
export const metadata: Metadata = { title: "Our Expertise — EDVEO", description: "Five connected capabilities for institutional growth: consultancy, branding and marketing, technology, operations and academic development.", alternates: { canonical: "/services" } };
const images = [
 {src:"/images/planning.jpg",alt:"People reviewing a written plan together"},
 {src:"/images/workshop.jpg",alt:"A collaborative workshop with ideas on a wall"},
 {src:"/images/digital.jpg",alt:"People reviewing a laptop screen together"},
 {src:"/images/strategy.jpg",alt:"A group taking part in a planning discussion"},
 {src:"/images/classroom.jpg",alt:"An instructor leading a learning session"},
];
export default function ServicesPage() {
  return <ConsultancyShell>
    <PageHero eyebrow="Our expertise" title={<>Five capabilities.<br />One direction: <span className={s.emphasis}>growth.</span></>} description="The strongest institutions connect their ambition to every part of the organisation. Our services bring those parts together around your priorities." />
    <section className={s.section}><div className={s.wrap}>{capabilities.map((c, i) => <article key={c.id} id={c.id} className={s.serviceDetail}><span className={s.detailNumber}>0{i+1}</span><div><h2>{c.title}</h2><h3>{c.short}</h3><p>{c.description}</p><div className={photo.serviceImage}><Image src={images[i].src} alt={images[i].alt} fill sizes="(max-width: 800px) 100vw, 40vw" /></div></div><div><ul className={s.checkList}>{c.items.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul><div className={s.outcome}><small>What we work towards</small><p>{c.outcome}</p></div></div></article>)}</div></section>
    <PageCta title="Start with what matters most." description="We shape the scope around your institution, whether you need focused support or a connected growth plan." />
  </ConsultancyShell>;
}
