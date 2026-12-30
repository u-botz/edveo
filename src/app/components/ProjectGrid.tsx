import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectStories, projectTones } from "@/lib/growth";
import { projectPhotography } from "@/lib/photography";
import s from "../consultancy.module.css";
export default function ProjectGrid() {
  return <div className={s.projects}>{projectStories.map(project => {
    const image = projectPhotography[project.slug];
    return <article key={project.slug} className={s.project} data-tone={projectTones[project.category]}>
      <div className={s.projectPhoto}><Image src={image.src} alt="" fill sizes="(max-width: 800px) 90vw, 700px" style={{ objectPosition: image.position }} /></div>
      <div className={s.projectText}>
        <p className={s.projectName}>{project.client}<span className={s.tag}>{project.category}</span><span className={s.tag}>Draft project story</span></p>
        <h2>{project.headline}</h2><p>{project.summary}</p>
        <Link href={`/work/${project.slug}`} aria-label={`Read the ${project.client} draft project story`}>Read the story <ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </article>;
  })}</div>;
}
