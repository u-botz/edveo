import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectStories } from "@/lib/growth";
import ProjectArtwork from "./ProjectArtwork";
import s from "../growth.module.css";
export default function ProjectGrid() {
 return <div className={s.projectGrid}>{projectStories.map(project=><article key={project.slug} className={s.projectCard}><Link href={`/work/${project.slug}`} className={s.projectArtLink} aria-label={`Read ${project.client} draft project story`}><ProjectArtwork project={project} /><span className={s.projectOpen}><ArrowUpRight aria-hidden="true" /></span></Link><div className={s.projectMeta}><span>{project.client}</span><span>{project.category}</span></div><h3><Link href={`/work/${project.slug}`}>{project.headline}</Link></h3><span className={s.draftTag}>Draft project story</span></article>)}</div>;
}
