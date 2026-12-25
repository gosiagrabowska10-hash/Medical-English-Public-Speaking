import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // /login and /register stay crawlable so that crawlers can read their noindex rule.
    rules: [{ userAgent: "*", allow: "/", disallow: ["/preview/", "/app/", "/staff/", "/api/", "/design-system", "/verify/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
