import type { Metadata } from "next";
import ConsultancyShell, { PageHero, PageCta } from "../components/ConsultancyShell";
import { journey } from "@/lib/consultancy";
import g from "../components/growth/growthHome.module.css";
import s from "../consultancy.module.css";
export const metadata: Metadata = { title: "Our Approach — EDVEO", description: "Understand, plan, build, improve and scale. A connected consultancy approach shaped around your educational institution.", alternates: { canonical: "/approach" } };
// Same colour order as the steps on the homepage.
const tones = ["bone", "brand", "operations", "academics", "technology"];
export default function ApproachPage() {
  return <ConsultancyShell>
    <PageHero title="A growth journey. With you, at every step." photo="planning" description="We begin by understanding your institution. Then we connect strategy to execution, working alongside your team to build the capabilities that support lasting growth." />
    <div className={g.wrap}>
      <ol className={s.steps}>{journey.map((step, i) => <li key={step.title} data-tone={tones[i]}><h2>{step.title}</h2><div><p>{step.description}</p><div className={s.outcome}><strong>What you get</strong><p>{step.deliverable}</p></div></div></li>)}</ol>
      <div className={`${g.section} ${s.pair}`}>
        <div className={s.tile} data-tone="bone"><h3>A plan that fits your institution</h3><p>The work, pace and priorities depend on your starting point. We agree the scope with your leadership team and connect each activity to a practical institutional need.</p></div>
        <div className={`${s.tile} ${s.plain}`}><h3>Progress you can discuss</h3><p>We agree what progress should look like for the engagement. Admissions activity, operational clarity or academic development can each require different measures and review points.</p></div>
      </div>
    </div>
    <PageCta title="Let’s find your starting point." />
  </ConsultancyShell>;
}
