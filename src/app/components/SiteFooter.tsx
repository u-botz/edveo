import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import EdveoLogo from "./EdveoLogo";
import { CONTACT_EMAIL } from "@/lib/contactEmail";
import { COMPANY_LEGAL_NAME, COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL, COMPANY_WHATSAPP_URL, COMPANY_ADDRESS_DISPLAY } from "@/lib/companyPublicInfo";
import s from "./siteFooter.module.css";
export default function SiteFooter() {
  return <footer className={s.footer}><div className={s.wrap}>
    <div className={s.cta}><div><span className={s.eyebrow}>Your next chapter starts with a conversation</span><h2>Let’s build what’s <span>next.</span></h2></div><Link href="/contact" className={s.button}>Talk to EDVEO <ArrowUpRight aria-hidden="true" /></Link></div>
    <div className={s.grid}>
      <div className={s.brand}><Link href="/" aria-label="EDVEO home"><EdveoLogo variant="footer" /></Link><p>Educational growth & consultancy.<br />Built around your institution.</p><span>BUILD. CONNECT. GROW.</span></div>
      <nav aria-label="Explore"><h3>Explore</h3><Link href="/work">Our work</Link><Link href="/services">Our expertise</Link><Link href="/approach">Our approach</Link><Link href="/about">About EDVEO</Link><Link href="/technology">Technology</Link></nav>
      <div><h3>Start a conversation</h3><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><a href={COMPANY_PHONE_TEL}>{COMPANY_PHONE_DISPLAY}</a><a href={COMPANY_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight aria-hidden="true" /></a></div>
      <div><h3>Find us</h3><p>{COMPANY_ADDRESS_DISPLAY}</p><p>Kerala, India</p></div>
    </div>
    <div className={s.bottom}><span>© {new Date().getFullYear()} {COMPANY_LEGAL_NAME}. All rights reserved.</span><div><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms-of-service">Terms of service</Link><Link href="/delete-account">Delete account</Link></div><a href="#top">Back to top ↑</a></div>
  </div></footer>;
}
