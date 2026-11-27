import Image from "next/image";
import s from "./edveoLogo.module.css";
export type EdveoLogoVariant = "nav" | "navCompact" | "footer" | "default";
export default function EdveoLogo({ variant = "default" }: { variant?: EdveoLogoVariant }) {
  return <span className={`${s.logo} ${variant === "footer" ? s.light : ""}`}>
    <span className={s.mark}><Image src="/edveo-brand.png" alt="" width={96} height={96} /></span>
    <span className={s.wordmark}>EDVEO</span>
  </span>;
}
