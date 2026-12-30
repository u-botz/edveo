import type { Metadata } from "next";
import AppSite from "../components/apps/AppSite";
import { schoolApp } from "@/lib/apps";
export const metadata: Metadata = { title: "Edveo School — One app for your whole school", description: "Edveo School brings attendance, fees, class diary and notices together for parents, teachers and school leaders. Coming soon to Google Play and the App Store.", alternates: { canonical: "/school" }, openGraph: { title: "Edveo School — Your whole school, in one app", description: "For parents, teachers and school leaders. Coming soon.", url: "/school", siteName: "Edveo School", images: [{ url: "/edveo-brand.png", width: 1080, height: 1080, alt: "Edveo" }] } };
export default function SchoolPage() { return <AppSite app={schoolApp} />; }
