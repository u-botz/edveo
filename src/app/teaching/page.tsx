import type { Metadata } from "next";
import AppSite from "../components/apps/AppSite";
import { teachingApp } from "@/lib/apps";
export const metadata: Metadata = { title: "Edveo Teaching — Download the online teaching app", description: "Download the Edveo online teaching app on Google Play. Live classes, courses, tests and practice for online teachers and their students.", alternates: { canonical: "/teaching" }, openGraph: { title: "Edveo Teaching — Your classes, in one app", description: "Live classes, courses, tests and practice. Download it on Google Play.", url: "/teaching", siteName: "Edveo Teaching", images: [{ url: "/edveo-brand.png", width: 1080, height: 1080, alt: "Edveo" }] } };
export default function TeachingPage() { return <AppSite app={teachingApp} />; }
