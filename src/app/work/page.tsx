import type { Metadata } from "next";
import ConsultancyShell, { PageCta } from "../components/ConsultancyShell";
import ProjectGrid from "../components/ProjectGrid";
import s from "../growth.module.css";
export const metadata:Metadata={title:"Project Stories — EDVEO",description:"Explore EDVEO’s approach to institutional growth, branding and connected technology.",alternates:{canonical:"/work"},robots:{index:false,follow:true}};
export default function WorkPage(){return <ConsultancyShell><section className={s.workIntro}><div className={s.wrap}><span className={s.kicker}>Our work / Project stories</span><h1>Different institutions.<br />Shared ambition.</h1><p>Explore the possibilities when institutional strategy, creativity and technology come together.</p></div></section><section className={s.workListing}><div className={s.wrap}><p className={s.draftNote}>Project stories are draft copy for review. Photographs are illustrative and do not depict the named customers or delivered work.</p><ProjectGrid /></div></section><PageCta title="What could your next chapter look like?" /></ConsultancyShell>}
