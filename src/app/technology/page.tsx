import type { Metadata } from "next";
import ConsultancyShell, { PageHero, PageCta } from "../components/ConsultancyShell";
import g from "../components/growth/growthHome.module.css";
import s from "../consultancy.module.css";
export const metadata: Metadata = { title: "EDVEO Technology — Digital Systems for Institutional Growth", description: "LMS, ERP, CRM, AI education tools, websites and automation that support your institution’s growth strategy.", alternates: { canonical: "/technology" } };
const areas = [
 {title:"Learning management", description:"Connect learning delivery and academic workflows through an LMS selected around your programmes and student experience.", items:["LMS and digital learning platforms", "Teaching and learning workflows", "Education tools and academic support"]},
 {title:"Institutional management", description:"Bring administrative processes and admissions activity into a more organised digital environment with ERP and CRM solutions.", items:["ERP for institutional administration", "CRM for enquiries and admissions", "Management visibility and reporting"]},
 {title:"AI & automation", description:"Identify where AI tools and automated workflows can support your educators and administrative teams. The starting point is a real institutional need.", items:["AI tutoring and education tools", "Process and workflow automation", "Digital systems connected to team needs"]},
 {title:"Websites & digital presence", description:"Connect your website to your brand and admissions journey, helping prospective learners and families understand your institution and take the next step.", items:["Institutional website development", "Brand and content alignment", "Enquiry journeys and digital touchpoints"]},
];
export default function TechnologyPage() {
  return <ConsultancyShell>
    <PageHero title="Good strategy deserves the right systems." photo="digital" description="Technology is part of our institutional growth approach. We connect digital tools to your goals, operations and learning experience, with scope shaped around your needs." />
    <div className={`${g.wrap} ${s.pair}`}>{areas.map((a, i) => <article key={a.title} className={`${s.tile} ${i % 3 ? s.plain : ""}`} data-tone="technology"><div><h2>{a.title}</h2></div><div><p>{a.description}</p><ul>{a.items.map(item => <li key={item}>{item}</li>)}</ul></div></article>)}</div>
    <PageCta title="Find the right digital foundation." />
  </ConsultancyShell>;
}
