/**
 * Canonical origin for sitemap.xml and robots.txt (no trailing slash).
 *
 * Defaults to the www host because edveo.co redirects there: a sitemap or canonical tag has to
 * name the address that answers, not one that redirects. We intentionally do not use
 * VERCEL_URL (*.vercel.app).
 *
 * Override when needed (e.g. staging): set NEXT_PUBLIC_SITE_URL.
 */
const DEFAULT_SITE = "https://www.edveo.co";

export function publicSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/+$/, "");
  }
  return DEFAULT_SITE;
}
