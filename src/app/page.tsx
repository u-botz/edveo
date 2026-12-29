import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import SiteNavbar from "./components/SiteNavbar";
import SiteFooter from "./components/SiteFooter";
import CustomerMarquee from "./components/CustomerMarquee";
import GrowthSelector from "./components/GrowthSelector";
import GrowthJourney from "./components/GrowthJourney";
import ProjectGrid from "./components/ProjectGrid";
import Reveal from "./components/Reveal";
import MobileGrowthContact from "./components/MobileGrowthContact";
import { capabilities, institutions } from "@/lib/consultancy";
import { COMPANY_WHATSAPP_CTA_URL } from "@/lib/companyPublicInfo";
import base from "./consultancy.module.css";
import s from "./growth.module.css";
import photo from "./photography.module.css";
import { photography } from "@/lib/photography";
import type { Metadata } from "next";
export const metadata: Metadata = { alternates: { canonical: "/" } };
const faqs=[
 ["Can we start with one specific challenge?","Yes. We can focus on a priority such as admissions, branding, operations or academic development. The scope starts with your institution’s needs."],
 ["Is EDVEO a consultancy or a technology company?","EDVEO is an educational growth and consultancy company. Our technology capabilities support the strategy through LMS, ERP, CRM, websites, AI tools and automation."],
 ["What happens in our first conversation?","We discuss your institution, where you want to go and what is getting in the way. From there, we explore the right starting point and agree any next steps."],
];
export default function Home() {
 return <div className={base.site}><SiteNavbar activePage="home" /><main id="main-content">
  <section className={photo.hero} data-growth-hero><div className={photo.wrap}>
   <span className={photo.eyebrow}>Educational growth & consultancy</span>
   <h1 className={photo.title}>We grow educational<br />institutions.</h1>
   <div className={photo.intro}><p>We help institutions strengthen admissions, build their brand and improve how they work. Practical strategy, connected to the people who make it happen.</p><div className={photo.actions}><Link href="/contact" className={photo.button}>Discuss your growth plan <ArrowUpRight aria-hidden="true" /></Link><Link href="/work" className={photo.link}>Explore our work <ArrowRight aria-hidden="true" /></Link></div></div>
   <figure className={photo.heroFigure}><Image src={photography.hero.src} alt={photography.hero.alt} fill preload sizes="(max-width: 800px) 100vw, 1280px" /><figcaption className={photo.heroCaption}><span>For the people building<br />the future of education.</span><a href="#growth">Find your next step <ArrowUpRight aria-hidden="true" /></a></figcaption></figure>
   <div className={photo.heroFoot}><span>Strategy. Brand. Technology. Institutional growth.</span><span>Build. Connect. Grow.</span></div>
  </div></section>
  <CustomerMarquee />
  <GrowthSelector />
  <section className={s.workSection} id="work"><div className={s.wrap}><Reveal><div className={s.sectionHeading}><div><span className={s.kicker}>02 / Institutions. Possibilities.</span><h2>The next chapter<br />looks different for everyone.</h2></div><Link href="/work" className={s.textLink}>Explore project stories <ArrowUpRight aria-hidden="true" /></Link></div><p className={s.draftNote}>Project descriptions are draft copy for review. Photographs are illustrative and do not depict these customers or delivered work.</p><ProjectGrid /></Reveal></div></section>
  <GrowthJourney />
  <section className={s.capabilitySection}><div className={s.wrap}><Reveal><div className={s.sectionHeading}><div><span className={s.kicker}>04 / The capabilities behind the work</span><h2>Five ways in.<br />One shared direction.</h2></div><p>Start with one priority, or bring the pieces together. Your goals shape the engagement.</p></div><div className={photo.expertiseLayout}><figure className={photo.expertisePhoto}><Image src={photography.expertise.src} alt={photography.expertise.alt} fill sizes="(max-width: 800px) 100vw, 40vw" /><figcaption>Better institutions begin with<br />the people and learning inside them.</figcaption></figure><div className={`${s.capabilityList} ${photo.expertiseList}`}>{capabilities.map((c,i)=><Link href={`/services#${c.id}`} key={c.id}><span>0{i+1}</span><h3>{c.title}</h3><p>{c.short}</p><ArrowUpRight aria-hidden="true" /></Link>)}</div></div></Reveal></div></section>
  <section className={s.technologySection}><div className={`${s.wrap} ${s.techGrid}`}><Reveal><span className={s.kicker}>EDVEO Technology</span><h2>Good strategy.<br />Connected systems.</h2><p>Technology works best when it supports the way your institution actually runs. We connect digital decisions to your larger growth plan.</p><Link href="/technology" className={s.textLink}>Explore our technology <ArrowUpRight aria-hidden="true" /></Link></Reveal><div><figure className={photo.techFigure}><Image src={photography.technology.src} alt={photography.technology.alt} fill sizes="(max-width: 800px) 100vw, 45vw" /></figure><div className={photo.techLabels}><span>Learning platforms</span><span>ERP & CRM</span><span>AI & automation</span></div></div></div></section>
  <section className={photo.peopleSection}><div className={`${photo.wrap} ${photo.peopleGrid}`}><figure className={photo.peopleFigure}><Image src={photography.about.src} alt={photography.about.alt} fill sizes="(max-width: 800px) 100vw, 50vw" /><figcaption className={photo.photoLabel}>Illustrative photography</figcaption></figure><div className={photo.peopleCopy}><span className={s.kicker}>Working alongside your institution</span><h2>Progress starts<br />with people.</h2><p>Every institution has its own ambitions, challenges and ways of working. We begin by listening, then work with your team to connect the plan to practical action.</p><Link href="/about" className={s.textLink}>Get to know EDVEO <ArrowUpRight aria-hidden="true" /></Link></div></div></section>
  <section className={s.institutionSection}><div className={s.wrap}><span className={s.kicker}>For the people building education</span><div className={s.institutionHeading}><h2>Your ambition.<br />Our shared starting point.</h2><p>We work with institutions at different stages of growth. Tell us where yours is headed.</p></div><div className={s.institutionLinks}>{institutions.map(item=><Link href={`/contact?institution=${encodeURIComponent(item.title)}`} key={item.title}>{item.title}<ArrowUpRight aria-hidden="true" /></Link>)}</div></div></section>
  <section className={s.faqSection}><div className={`${s.wrap} ${s.faqGrid}`}><div><span className={s.kicker}>Before we begin</span><h2>A little<br />more clarity.</h2></div><div>{faqs.map(([q,a])=><details key={q}><summary>{q}<Plus aria-hidden="true" /></summary><p>{a}</p></details>)}<a className={s.textLink} href={COMPANY_WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp <ArrowUpRight aria-hidden="true" /></a></div></div></section>
 </main><SiteFooter /><MobileGrowthContact /></div>;
}
