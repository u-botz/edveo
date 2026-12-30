import Image from "next/image";
import type { EdveoApp } from "@/lib/apps";
import s from "./apps.module.css";

export default function Phone({ screen, eager = false }: { screen: EdveoApp["screens"][number]; eager?: boolean }) {
  const { image, mini } = screen;
  return <div className={s.phone}>
    {image && <Image src={image} alt={`App screen: ${screen.caption}`} width={620} height={1342} sizes="300px" loading={eager ? "eager" : "lazy"} />}
    {mini && <div className={s.mini} role="img" aria-label={`Sample app screen: ${screen.caption}`}><div aria-hidden="true">
      <small>{mini.app}</small><b>{mini.title}</b>
      <div className={s.miniCard}><small>{mini.card.label}</small><strong>{mini.card.title}</strong><span>{mini.card.note}</span>{mini.card.action && <em>{mini.card.action}</em>}</div>
      {mini.rows.map(([name, value]) => <p key={name}><span>{name}</span><strong>{value}</strong></p>)}
    </div></div>}
  </div>;
}
