import type { Metadata } from "next";
import ConsultancyShell, { PageHero, PageCta } from "../components/ConsultancyShell";
import { journey } from "@/lib/consultancy";
import s from "../consultancy.module.css";
export const metadata: Metadata = { title: "Our Approach — EDVEO", description: "Understand, plan, build, improve and scale. A connected consultancy approach shaped around your educational institution.", alternates: { canonical: "/approach" } };
export default function ApproachPage() {
  return <ConsultancyShell><PageHero eyebrow="Our approach" title={<>A growth journey.<br />With you, <span className={s.emphasis}>at every step.</span></>} description="We begin by understanding your institution. Then we connect strategy to execution, working alongside your team to build the capabilities that support lasting growth." />
    <section className={s.section}><div className={s.wrap}>{journey.map((step,i) => <article className={s.processRow} key={step.title}><span className={s.detailNumber}>0{i+1}</span><h2>{step.title}</h2><div><p>{step.description}</p><div className={s.outcome}><small>The focus</small><p>{step.deliverable}</p></div></div></article>)}<div className={s.values}><div><h3>A plan that fits your institution</h3><p>The work, pace and priorities depend on your starting point. We agree the scope with your leadership team and connect each activity to a practical institutional need.</p></div><div><h3>Progress you can discuss</h3><p>We agree what progress should look like for the engagement. Admissions activity, operational clarity or academic development can each require different measures and review points.</p></div></div></div></section>
    <PageCta title="Let’s find your starting point." />
  </ConsultancyShell>;
}
