import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";
import { institutions } from "@/lib/consultancy";
import { growthChallenges } from "@/lib/growth";
export const metadata: Metadata = { title: "Discuss Your Growth Plan — EDVEO", description: "Discuss your educational institution’s goals with EDVEO. Start a conversation about growth consultancy, branding, technology or academic development.", alternates: { canonical: "/contact" } };
export default async function ContactPage({ searchParams }: { searchParams: Promise<{institution?: string;priority?:string}> }) {
 const { institution,priority } = await searchParams;
 const initialInstitution = institutions.some(item => item.title === institution) ? institution : "";
 const initialPriority = growthChallenges.find(item=>item.id===priority)?.label ?? "";
 return <ContactPageClient initialInstitution={initialInstitution} initialPriority={initialPriority} />;
}
