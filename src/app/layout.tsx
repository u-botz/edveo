import type { Metadata } from "next";
import { Anek_Latin } from "next/font/google";
import { COMPANY_LEGAL_NAME, COMPANY_PHONE_TEL } from "@/lib/companyPublicInfo";
import { CONTACT_EMAIL } from "@/lib/contactEmail";
import { publicSiteUrl } from "@/lib/publicSiteUrl";
import "./globals.css";
const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek" });
export const metadata: Metadata = {
  metadataBase: new URL(publicSiteUrl()),
  title: "EDVEO — Educational Growth & Consultancy",
  description: "We grow educational institutions through consultancy, branding and marketing, technology, operations and academic development. Build. Connect. Grow.",
  keywords: "education consultancy, institutional growth, school consultancy, admissions marketing, education branding, academic development, Kerala, India",
  openGraph: {
    title: "EDVEO — We grow educational institutions",
    description: "One partner for institutional strategy, branding, technology, operations and academic development.",
    images: [{ url: "/edveo-brand.png", width: 1080, height: 1080, alt: "EDVEO" }],
    siteName: "EDVEO", locale: "en_IN", type: "website",
  },
};
// Tells Google that "Edveo Technologies" is this company, not a misspelling of a similar name.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${publicSiteUrl()}/#organization`,
  name: "Edveo",
  alternateName: "Edveo Technologies",
  legalName: COMPANY_LEGAL_NAME,
  url: `${publicSiteUrl()}/`,
  logo: `${publicSiteUrl()}/edveo-brand.png`,
  email: CONTACT_EMAIL,
  telephone: COMPANY_PHONE_TEL.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Chettiyangadi",
    addressLocality: "Manjeri",
    postalCode: "676123",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  sameAs: ["https://www.linkedin.com/company/ubotz", "https://www.instagram.com/edveo_/"],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={anek.variable}><body id="top">{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} /></body></html>;
}
