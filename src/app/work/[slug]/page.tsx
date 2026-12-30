import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ConsultancyShell, { PageCta } from "../../components/ConsultancyShell";
import { projectStories, projectTones } from "@/lib/growth";
import { projectPhotography } from "@/lib/photography";
import g from "../../components/growth/growthHome.module.css";
import s from "../../consultancy.module.css";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projectStories.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectStories.find(item => item.slug === slug);
  return { title: project ? `${project.client} — Project Story — EDVEO` : "Project not found — EDVEO", robots: { index: false, follow: true } };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projectStories.find(item => item.slug === slug);
  if (!project) notFound();
  const image = projectPhotography[project.slug];
  return <ConsultancyShell><div data-tone={projectTones[project.category]}>
    <section className={s.pageHero}><div className={g.wrap}>
      <Link href="/work" className={s.back}><ArrowLeft size={18} aria-hidden="true" />All project stories</Link>
      <p className={s.projectName}>{project.client}<span className={s.tag}>{project.category}</span><span className={s.tag}>Draft project story, scope awaiting confirmation</span></p>
      <h1 className={s.storyTitle}>{project.headline}</h1><p>{project.summary}</p>
      <div className={s.banner}><Image src={image.src} alt={image.alt} fill loading="eager" sizes="(max-width: 1320px) 95vw, 1320px" style={{ objectPosition: image.position }} /></div>
      <p className={s.note}>Illustrative photograph, not customer project imagery.</p>
    </div></section>
    <div className={`${g.wrap} ${s.story}`}>
      <aside><h2>Proposed areas of focus</h2>{project.scope.map(item => <p key={item}>{item}</p>)}</aside>
      <div><article><h2>The challenge</h2><p>{project.challenge}</p></article><article><h2>The proposed approach</h2><p>{project.approach}</p></article><article><h2>The intended deliverable</h2><p>{project.deliverable}</p></article></div>
    </div>
  </div><PageCta title="Let’s explore your institution’s possibilities." /></ConsultancyShell>;
}
