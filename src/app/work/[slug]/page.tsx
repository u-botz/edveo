import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ConsultancyShell,{PageCta} from "../../components/ConsultancyShell";
import ProjectArtwork from "../../components/ProjectArtwork";
import { projectStories } from "@/lib/growth";
import s from "../../growth.module.css";
export function generateStaticParams(){return projectStories.map(project=>({slug:project.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const project=projectStories.find(item=>item.slug===slug);return {title:project?`${project.client} — Project Story — EDVEO`:"Project not found — EDVEO",robots:{index:false,follow:true}};}
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const project=projectStories.find(item=>item.slug===slug);if(!project)notFound();return <ConsultancyShell><section className={s.storyHero}><div className={s.wrap}><Link href="/work" className={s.storyBreadcrumb}><ArrowLeft size={15} aria-hidden="true" />All project stories</Link><div><span className={s.kicker}>{project.client} / {project.category}</span><span className={s.draftTag}>Draft project story · Scope awaiting confirmation</span></div><h1>{project.headline}</h1><p>{project.summary}</p></div></section><div className={`${s.wrap} ${s.storyVisual}`}><ProjectArtwork project={project} large /></div><div className={`${s.wrap} ${s.storyBody}`}><aside><span>Proposed areas of focus</span>{project.scope.map(item=><p key={item}>{item}</p>)}<span className={s.draftTag}>Illustrative photograph, not customer project imagery</span></aside><div><article><h2>The challenge</h2><p>{project.challenge}</p></article><article><h2>The proposed approach</h2><p>{project.approach}</p></article><article><h2>The intended deliverable</h2><p>{project.deliverable}</p></article></div></div><PageCta title="Let’s explore your institution’s possibilities." /></ConsultancyShell>}
