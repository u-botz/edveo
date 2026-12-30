import type { MetadataRoute } from "next";
import { publicSiteUrl } from "@/lib/publicSiteUrl";
export default function sitemap(): MetadataRoute.Sitemap {
 const base = publicSiteUrl();
 return ["", "/services", "/approach", "/about", "/technology", "/products", "/teaching", "/school", "/contact", "/privacy-policy", "/terms-of-service"].map(path => ({url: `${base}${path || "/"}`, changeFrequency: path.includes("policy") || path.includes("terms") ? "yearly" : "monthly", priority: path === "" ? 1 : path === "/services" ? 0.9 : 0.7}));
}
