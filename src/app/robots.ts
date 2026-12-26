import type { MetadataRoute } from "next";
import { absoluteUrl, indexable } from "@/lib/seo";

// Crawling stays allowed without SITE_URL: crawlers must be able to read the noindex tag.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(indexable && { sitemap: absoluteUrl("/sitemap.xml") }),
  };
}
