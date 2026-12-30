import { ArrowUpRight, Play, Smartphone } from "lucide-react";
import { askAboutApp, type EdveoApp } from "@/lib/apps";
import s from "./apps.module.css";

/** A store becomes a real button only when its link is set in lib/apps.ts. */
export default function StoreButtons({ app }: { app: EdveoApp }) {
  const stores = [
    { name: "Google Play", get: "Get it on", href: app.play, icon: <Play aria-hidden="true" fill="currentColor" /> },
    { name: "App Store", get: "Download on the", href: app.appStore, icon: <Smartphone aria-hidden="true" /> },
  ];
  return <div className={s.stores}>
    {!app.play && !app.appStore && <div className={s.notify}><a className={s.store} href={askAboutApp(app.name)} target="_blank" rel="noopener noreferrer"><ArrowUpRight aria-hidden="true" /><span><small>Be the first to know</small>Tell me on WhatsApp</span></a></div>}
    {stores.map(({ name, get, href, icon }) => href
      ? <a key={name} className={s.store} href={href} target="_blank" rel="noopener noreferrer">{icon}<span><small>{get}</small>{name}</span></a>
      : <p key={name} className={s.soon}>{icon}<span><small>Coming soon to</small>{name}</span></p>)}
  </div>;
}
