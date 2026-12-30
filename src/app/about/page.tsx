import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ConsultancyShell, { PageHero, PageCta } from "../components/ConsultancyShell";
import CustomerMarquee from "../components/CustomerMarquee";
import InstitutionExplorer from "../components/InstitutionExplorer";
import g from "../components/growth/growthHome.module.css";
import s from "../consultancy.module.css";
export const metadata: Metadata = { title: "About Edveo Technologies — Educational Growth & Consultancy", description: "Edveo Technologies helps educational institutions build, manage, market and scale through consultancy, creative work, technology and academic development.", alternates: { canonical: "/about" } };
export default function AboutPage() {
  return <ConsultancyShell>
    <PageHero title="Built for education. Here for your growth." tone="technology" description="Edveo Technologies is an educational growth and consultancy company. We help institutions build, manage, market and scale their organisations with a connected approach." />
    <div className={g.wrap}>
      <p className={s.big}>An institution’s potential lives in its people and its purpose. <span>Our role is to help turn that potential into a stronger organisation.</span></p>
      <div className={s.banner}><Image src="/images/strategy.jpg" alt="" fill sizes="(max-width: 1320px) 95vw, 1320px" /></div>
      <div className={g.section}><div className={s.pair}>
        <div className={s.tile} data-tone="bone"><h2>Our vision</h2><p>To become a trusted leader in educational consultancy, institutional growth and technology.</p></div>
        <div className={s.tile} data-tone="brand"><h2>Our mission</h2><p>Empower institutions through strategy, creativity, technology and operational excellence.</p></div>
      </div></div>
    </div>
    <div className={g.section}><CustomerMarquee /></div>
    <section className={g.section}><div className={g.wrap}>
      <div className={g.heading}><h2>Consultancy and technology. One mission.</h2></div>
      <div className={s.pair}>
        <div className={`${s.tile} ${s.plain}`}><h3>EDVEO Consulting</h3><div><p>Strategy, branding and marketing, operations and academic development that help institutions move forward.</p><Link href="/services">Explore our capabilities <ArrowUpRight aria-hidden="true" /></Link></div></div>
        <div className={`${s.tile} ${s.plain}`}><h3>EDVEO Technology</h3><div><p>LMS, ERP, CRM, AI and digital systems that make institutional solutions scalable.</p><Link href="/technology">See our technology <ArrowUpRight aria-hidden="true" /></Link></div></div>
      </div>
    </div></section>
    <InstitutionExplorer />
    <PageCta title="Where would you like to grow?" />
  </ConsultancyShell>;
}
