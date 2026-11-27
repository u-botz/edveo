import Image from "next/image";
import type { ProjectStory } from "@/lib/growth";
import { projectPhotography } from "@/lib/photography";
import photo from "../photography.module.css";
export default function ProjectArtwork({project,large=false}:{project:ProjectStory;large?:boolean}) {
 const image=projectPhotography[project.slug];
 return <figure className={`${photo.projectPhoto} ${large?photo.storyPhoto:""}`}><Image src={image.src} alt={image.alt} fill sizes={large?"(max-width: 800px) 100vw, 1280px":"(max-width: 800px) 100vw, 33vw"} style={{objectPosition:image.position}} /><figcaption className={photo.photoLabel}>Illustrative photograph</figcaption></figure>;
}
