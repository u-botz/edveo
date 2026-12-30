import type { Metadata } from "next";
import ConsultancyShell, { PageCta, PageHero } from "../components/ConsultancyShell";
import CustomerMarquee from "../components/CustomerMarquee";
import ProjectGrid from "../components/ProjectGrid";
import g from "../components/growth/growthHome.module.css";
import s from "../consultancy.module.css";
export const metadata: Metadata = { title: "Project Stories — EDVEO", description: "Explore EDVEO’s approach to institutional growth, branding and connected technology.", alternates: { canonical: "/work" }, robots: { index: false, follow: true } };
export default function WorkPage() {
  return <ConsultancyShell>
    <PageHero title="Different institutions. Shared ambition." photo="students" description="Explore the possibilities when institutional strategy, creativity and technology come together." />
    <CustomerMarquee />
    <div className={`${g.section} ${g.wrap}`}><p className={s.note}>Project stories are draft copy for review. Photographs are illustrative and do not depict the named customers or delivered work.</p><ProjectGrid /></div>
    <PageCta title="What could your next chapter look like?" />
  </ConsultancyShell>;
}
