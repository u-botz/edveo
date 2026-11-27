"use client";
import { useEffect, useRef } from "react";
import s from "../growth.module.css";
export default function Reveal({children}: {children:React.ReactNode}) {
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const element=ref.current;
  if(!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if(element.getBoundingClientRect().top < window.innerHeight) return;
  element.dataset.visible="false";
  const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){element.dataset.visible="true";observer.disconnect();}},{threshold:0.08});
  observer.observe(element); return ()=>observer.disconnect();
 },[]);
 return <div ref={ref} className={s.reveal}>{children}</div>;
}
