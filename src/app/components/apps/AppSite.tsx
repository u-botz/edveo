import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { askAboutApp, type EdveoApp } from "@/lib/apps";
import { COMPANY_LEGAL_NAME } from "@/lib/companyPublicInfo";
import { publicSiteUrl } from "@/lib/publicSiteUrl";
import g from "../growth/growthHome.module.css";
import Phone from "./Phone";
import StoreButtons from "./StoreButtons";
import s from "./apps.module.css";

/** A stand-alone site for one app. Everything on it leads to the store buttons. */
export default function AppSite({ app }: { app: EdveoApp }) {
  const store = app.play ?? app.appStore;
  const get = { href: store ?? askAboutApp(app.name), label: store ? "Get the app" : "Tell me when it’s ready" };
  const schema = { "@context": "https://schema.org", "@type": "MobileApplication", name: app.name, applicationCategory: "EducationalApplication", operatingSystem: "Android", url: `${publicSiteUrl()}${app.site}`, installUrl: store, publisher: { "@id": `${publicSiteUrl()}/#organization` } };
  return <div className={g.site}><div className={s.appSite} data-tone={app.tone}>
    <header className={s.top}><div className={g.wrap}>
      <a href="#top" className={s.appName}><span className={s.icon} aria-hidden="true" />{app.name}</a>
      <a className={s.get} href={get.href} target="_blank" rel="noopener noreferrer">{get.label}</a>
    </div></header>
    <main id="main-content">
      <section className={s.hero}><div className={`${g.wrap} ${s.heroGrid}`}>
        <div><h1>{app.headline}</h1><p>{app.line}</p><StoreButtons app={app} />
          {app.play && <div className={s.qr}><Image src={`/apps/${app.id}-play-qr.svg`} alt={`QR code that opens ${app.name} on Google Play`} width={112} height={112} unoptimized loading="eager" /><p>On a computer?<br />Scan this with your Android phone.</p></div>}
        </div>
        <div className={s.duo}>{app.screens.slice(0, 2).map(screen => <Phone key={screen.caption} screen={screen} eager />)}</div>
      </div></section>
      <section className={g.section} aria-labelledby="inside"><div className={g.wrap}><h2 id="inside">See it before you {store ? "download" : "get"} it.</h2></div>
        <ul className={s.shelf} tabIndex={0} aria-label="App screens">{app.screens.map(screen => <li key={screen.caption}><Phone screen={screen} /><p>{screen.caption}</p></li>)}</ul>
        <p className={`${g.wrap} ${s.sample}`}>Screens show sample names and data.</p>
      </section>
      <section className={g.section} aria-label="Who it is for"><div className={`${g.wrap} ${s.groups}`}>{app.groups?.map(group => <div key={group.title}><h2>{group.title}</h2><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div></section>
      <section className={s.final}><div className={g.wrap}><h2>{store ? `Download ${app.name}.` : `${app.name} is on its way.`}</h2><StoreButtons app={app} /></div></section>
    </main>
    <footer className={s.bottom}><div className={g.wrap}><p>{app.name} is made by <Link href="/">Edveo <ArrowUpRight aria-hidden="true" /></Link></p><nav aria-label="Legal"><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms-of-service">Terms</Link><Link href="/delete-account">Delete account</Link></nav><p>© {new Date().getFullYear()} {COMPANY_LEGAL_NAME}</p></div></footer>
    <a className={s.sticky} href={get.href} target="_blank" rel="noopener noreferrer">{get.label}<ArrowUpRight aria-hidden="true" /></a>
    {store && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
  </div></div>;
}
