import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import CustomerMarquee from "./components/CustomerMarquee";
import SiteNavbar from "./components/SiteNavbar";
import SiteFooter from "./components/SiteFooter";
import MobileGrowthContact from "./components/MobileGrowthContact";
import GrowthPicker from "./components/growth/GrowthPicker";
import HeroWall from "./components/growth/HeroWall";
import { capabilities, institutions, journey } from "@/lib/consultancy";
import { COMPANY_WHATSAPP_CTA_URL } from "@/lib/companyPublicInfo";
import s from "./components/growth/growthHome.module.css";

export const metadata: Metadata = {
  title: "Edveo — Growth partner for educational institutions",
  description: "Edveo is an educational growth and consultancy company in Kerala. We help schools, coaching centres and academies grow through admissions, branding and marketing, operations, academics and technology.",
  alternates: { canonical: "/" },
};

const apps = [["Edveo School", "for schools"], ["Edveo Teaching", "for online teachers"], ["Edveo Live", "for one-to-one classes"]];
const faqs = [
  ["Can we start with one specific challenge?", "Yes. We can focus on a priority such as admissions, branding, operations or academic development. The scope starts with your institution’s needs."],
  ["Is Edveo a consultancy or a technology company?", "Edveo is an educational growth and consultancy company. Our technology supports the strategy through LMS, ERP, CRM, websites, AI tools and automation."],
  ["What happens in our first conversation?", "We discuss your institution, where you want to go and what is getting in the way. From there, we explore the right starting point and agree any next steps."],
];

export default function Home() {
  return <div className={s.site}><SiteNavbar activePage="home" /><main id="main-content">
    <section className={s.hero} data-growth-hero>
      <HeroWall />
      <div className={`${s.wrap} ${s.heroCopy}`}>
        <h1>We grow educational institutions.</h1>
        <p>Your growth partner for admissions, branding, operations, academics and technology.</p>
        <div className={s.actions}><Link className={s.button} href="/contact">Discuss your growth plan <ArrowUpRight aria-hidden="true" /></Link><a className={s.ghost} href="#growth">Where do you want to grow? <ArrowDown aria-hidden="true" /></a></div>
      </div>
    </section>

    <section className={s.statement}><div className={s.wrap}>
      <p>We work beside schools, coaching centres and academies to win more <a href="#branding" data-tone="branding">admissions</a>, build a <a href="#branding" data-tone="branding">brand</a> people trust, run smoother <a href="#operations" data-tone="operations">operations</a> and raise the standard of <a href="#academics" data-tone="academics">teaching</a>. One <a href="#consultancy" data-tone="consultancy">strategy</a> holds it all together.</p>
    </div></section>

    <CustomerMarquee />

    <section id="growth" className={s.section} aria-labelledby="growth-title"><div className={s.wrap}>
      <div className={s.heading}><h2 id="growth-title">Where do you want to grow?</h2><p>Start with what matters most to your institution. We connect the right people and work around it.</p></div>
      <GrowthPicker />
    </div></section>

    <section className={s.section} aria-labelledby="services-title"><div className={s.wrap}>
      <div className={s.heading}><h2 id="services-title">Five ways we help you grow.</h2><p>Begin with one, or bring them together under a single growth plan.</p></div>
      <div className={s.cards}>{capabilities.map((service, i) => <article key={service.id} id={service.id} className={s.card} data-tone={service.id} style={{ "--i": i } as React.CSSProperties}>
        <p className={s.cardWord} aria-hidden="true">{service.word}</p>
        <div className={s.cardBody}>
          <div className={s.cardPhoto}><Image src={`/images/${service.photo}.jpg`} alt="" fill sizes="(max-width: 800px) 90vw, 420px" /></div>
          <div><h3>{service.title}</h3><p>{service.description}</p></div>
          <div><ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul><Link href={`/services#${service.id}`}>More about this <ArrowUpRight aria-hidden="true" /></Link></div>
        </div>
      </article>)}</div>
      <div className={s.apps}><p>When your plan needs software, we already make it.</p><ul>{apps.map(([name, who]) => <li key={name}><strong>{name}</strong> {who}</li>)}</ul><Link href="/technology">See our technology <ArrowUpRight aria-hidden="true" /></Link></div>
    </div></section>

    <section className={s.section} aria-labelledby="journey-title"><div className={s.wrap}>
      <div className={s.heading}><h2 id="journey-title">From ambition to action, one step up at a time.</h2><p>Build. Connect. Grow. Every stage ends with something your team can use.</p></div>
      <ol className={s.stairs}>{journey.map((step, i) => <li key={step.title} style={{ "--step": i } as React.CSSProperties}><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
    </div></section>

    <section id="institutions" className={s.section} aria-labelledby="institutions-title"><div className={s.wrap}>
      <div className={s.heading}><h2 id="institutions-title">For the people building education.</h2></div>
      <div className={s.institutions}>{institutions.map(item => <Link key={item.title} href={`/contact?institution=${encodeURIComponent(item.title)}`}><h3>{item.title}</h3><p>{item.description}</p><ArrowUpRight aria-hidden="true" /></Link>)}</div>
    </div></section>

    <section className={s.section} aria-labelledby="faq-title"><div className={`${s.wrap} ${s.faq}`}><h2 id="faq-title">A little more clarity.</h2><div>{faqs.map(([q, a]) => <details key={q}><summary>{q}<Plus aria-hidden="true" /></summary><p>{a}</p></details>)}</div></div></section>

    <section className={s.closing}><div className={s.wrap}><h2>Your next chapter starts with a conversation.</h2><div className={s.actions}><Link className={s.button} href="/contact">Discuss your growth plan <ArrowUpRight aria-hidden="true" /></Link><a className={s.ghost} href={COMPANY_WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">Message us on WhatsApp <ArrowUpRight aria-hidden="true" /></a></div></div></section>
  </main><SiteFooter /><MobileGrowthContact /></div>;
}
