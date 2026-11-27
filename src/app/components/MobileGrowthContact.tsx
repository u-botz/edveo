"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_WHATSAPP_CTA_URL } from "@/lib/companyPublicInfo";
import s from "../growth.module.css";
export default function MobileGrowthContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-growth-hero]");
    const footer = document.querySelector("footer");
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(Boolean(hero && hero.getBoundingClientRect().bottom < 90 && (!footer || footer.getBoundingClientRect().top > window.innerHeight)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  if (!visible) return null;
  return <a className={s.mobileContact} href={COMPANY_WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer">Let’s discuss your institution <ArrowUpRight aria-hidden="true" /></a>;
}
