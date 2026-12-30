"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import EdveoLogo from "./EdveoLogo";
import s from "./siteNavbar.module.css";

export type NavPage = "home" | "solutions" | "pricing" | "resources" | "about" | "contact" | "product" | "services" | "approach" | "technology";
const links = [{ href: "/work", label: "Our work" }, { href: "/services", label: "Expertise" }, { href: "/approach", label: "Approach" }, { href: "/products", label: "Products" }, { href: "/about", label: "About" }];
export default function SiteNavbar(_props: { activePage?: NavPage }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    if (open) document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return <header className={s.header}>
    <a className={s.skip} href="#main-content">Skip to content</a>
    <div className={s.bar}>
      <Link href="/" className={s.brand} aria-label="EDVEO home" onClick={() => setOpen(false)}><EdveoLogo variant="footer" /></Link>
      <button className={s.toggle} type="button" ref={toggle} aria-expanded={open} aria-controls="site-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="site-navigation" aria-label="Main navigation" className={`${s.nav} ${open ? s.open : ""}`}>
        {links.map(l => <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined} onClick={() => setOpen(false)}>{l.label}</Link>)}
        <Link href="/contact" className={s.cta} onClick={() => setOpen(false)}>Discuss your growth <ArrowUpRight aria-hidden="true" /></Link>
      </nav>
    </div>
  </header>;
}
