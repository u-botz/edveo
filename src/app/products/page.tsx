import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import ConsultancyShell, { PageCta, PageHero } from "../components/ConsultancyShell";
import Phone from "../components/apps/Phone";
import { edveoApps } from "@/lib/apps";
import g from "../components/growth/growthHome.module.css";
import s from "../components/apps/apps.module.css";
export const metadata: Metadata = { title: "Products — Edveo Teaching, Edveo School and Edveo Live", description: "The Edveo apps: Edveo Teaching for online teachers, Edveo School for schools and Edveo Live for one-to-one classes.", alternates: { canonical: "/products" } };
export default function ProductsPage() {
  return <ConsultancyShell>
    <PageHero title="Three apps, built for education." tone="technology" description="When your growth plan needs software, these are the tools we make ourselves." />
    <div className={`${g.wrap} ${s.products}`}>{edveoApps.map(app => <article key={app.id} id={app.id} className={s.product} data-tone={app.tone}>
      <div className={s.productText}><p>{app.audience}</p><h2>{app.name}</h2><p>{app.line}</p>
        <div className={s.productLinks}><a className={s.visit} href={app.site}>{app.play ? "Get the app" : `Visit ${app.name}`} <ArrowUpRight aria-hidden="true" /></a><span className={s.status}>{app.play ? "On Google Play now" : "App coming soon"}</span></div>
      </div>
      <div className={s.productPhones}>{app.screens.slice(0, 2).map(screen => <Phone key={screen.caption} screen={screen} />)}</div>
    </article>)}</div>
    <PageCta title="Not sure which one fits?" />
  </ConsultancyShell>;
}
