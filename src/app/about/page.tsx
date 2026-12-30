import type { Metadata } from "next";
import Image from "next/image";
import photo from "../photography.module.css";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ConsultancyShell, { PageHero } from "../components/ConsultancyShell";
import InstitutionExplorer from "../components/InstitutionExplorer";
import s from "../consultancy.module.css";
export const metadata: Metadata = { title: "About Edveo Technologies — Educational Growth & Consultancy", description: "Edveo Technologies helps educational institutions build, manage, market and scale through consultancy, creative work, technology and academic development.", alternates: { canonical: "/about" } };
export default function AboutPage() {
  return <ConsultancyShell><PageHero eyebrow="About EDVEO" title={<>Built for education.<br /><div className={`${s.wrap} ${photo.serviceOverview}`}><figure className={photo.banner}><Image src="/images/strategy.jpg" alt="A group discussing ideas during a planning session" fill sizes="(max-width: 800px) 100vw, 1280px" /></figure><p className={photo.bannerCaption}>Illustrative photography</p></div>Here for your <span className={s.emphasis}>growth.</span></>} description="Edveo Technologies is an educational growth and consultancy company. We help institutions build, manage, market and scale their organisations with a connected approach." />
    <section className={s.section}><div className={s.wrap}><p className={s.statement}>An institution’s potential lives in its people and its purpose. <span>Our role is to help turn that potential into a stronger organisation.</span></p><div className={s.values}><div><span className={s.eyebrow}>Our vision</span><h3>A trusted partner for institutional growth</h3><p>To become a trusted leader in educational consultancy, institutional growth and technology.</p></div><div><span className={s.eyebrow}>Our mission</span><h3>Give institutions the means to move forward</h3><p>Empower institutions through strategy, creativity, technology and operational excellence.</p></div></div></div></section>
    <section className={s.technology}><div className={`${s.wrap} ${s.split}`}><div><span className={s.eyebrow}>One company. A connected purpose.</span><h2 className={s.title}>Consultancy and technology.<br />One <span className={s.emphasis}>mission.</span></h2></div><div><h3 style={{color:"#f8f8f2", fontWeight:400}}>EDVEO Consulting</h3><p className={s.intro}>Strategy, branding and marketing, operations and academic development that help institutions move forward.</p><h3 style={{color:"#f8f8f2", fontWeight:400}}>EDVEO Technology</h3><p className={s.intro}>LMS, ERP, CRM, AI and digital systems that make institutional solutions scalable.</p><Link href="/services" className={s.textLink}>Explore our capabilities <ArrowUpRight aria-hidden="true" /></Link></div></div></section>
    <InstitutionExplorer />
  </ConsultancyShell>;
}
