import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { absoluteUrl } from "@/lib/seo";

// The cookie and privacy pages are left out while they hold placeholder text.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/") },
    { url: absoluteUrl("/projecten") },
    ...projects.map(({ slug, image }) => ({
      url: absoluteUrl(`/projecten/${slug}`),
      images: [absoluteUrl(image)],
    })),
  ];
}
