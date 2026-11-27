import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteNavbar from "./SiteNavbar";
import SiteFooter from "./SiteFooter";
import s from "../consultancy.module.css";
export default function ConsultancyShell({ children }: { children: React.ReactNode }) {
  return <div className={s.site}><SiteNavbar /><main id="main-content">{children}</main><SiteFooter /></div>;
}
export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: React.ReactNode; description: string }) {
  return <section className={s.pageHero}><div className={s.wrap}><span className={s.eyebrow}>{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section>;
}
export function PageCta({ title = "Where would you like to grow?", description = "Let’s talk about your institution’s priorities and the next practical step." }: { title?: string; description?: string }) {
  return <section className={s.pageCta}><div className={s.wrap}><div><h2>{title}</h2><p>{description}</p></div><Link href="/contact" className={s.button}>Start a conversation <ArrowUpRight aria-hidden="true" /></Link></div></section>;
}
