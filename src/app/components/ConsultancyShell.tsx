import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_WHATSAPP_CTA_URL } from "@/lib/companyPublicInfo";
import SiteNavbar from "./SiteNavbar";
import SiteFooter from "./SiteFooter";
import g from "./growth/growthHome.module.css";
import s from "../consultancy.module.css";

export default function ConsultancyShell({ children }: { children: React.ReactNode }) {
  return <div className={g.site}><SiteNavbar /><main id="main-content">{children}</main><SiteFooter /></div>;
}

/** `photo` shows through the Edveo diamond; `tone` fills the diamond when there is no photo. */
export function PageHero({ title, description, photo, tone = "bone" }: { title: string; description: string; photo?: string; tone?: string }) {
  return <section className={s.pageHero}>
    <div className={s.heroMark} data-tone={tone} aria-hidden="true">{photo && <Image src={`/images/${photo}.jpg`} alt="" fill loading="eager" sizes="(max-width: 800px) 75vw, 560px" />}</div>
    <div className={g.wrap}><h1>{title}</h1><p>{description}</p></div>
  </section>;
}

export function PageCta({ title }: { title: string }) {
  return <section className={g.closing}><div className={g.wrap}><h2>{title}</h2><div className={g.actions}>
    <Link className={g.button} href="/contact">Discuss your growth plan <ArrowUpRight aria-hidden="true" /></Link>
    <a className={g.ghost} href={COMPANY_WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">Message us on WhatsApp <ArrowUpRight aria-hidden="true" /></a>
  </div></div></section>;
}
