import type { Metadata } from "next";
import { publicSiteUrl } from "@/lib/publicSiteUrl";
import "./globals.css";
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
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="top">{children}</body></html>;
}
