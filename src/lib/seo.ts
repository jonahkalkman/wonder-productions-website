import type { Metadata } from "next";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";

/**
 * SITE_URL is the public address, read when the site is built. Without it the site
 * asks search engines not to index it, so previews and mock content stay out of Google.
 */
export const indexable = Boolean(process.env.SITE_URL);
export const siteUrl = new URL(process.env.SITE_URL || "http://localhost:3000").origin;

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;

const defaultShareImage = "/images/share/default.jpg";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  /** Use the title as is, without the company name behind it. */
  absoluteTitle?: boolean;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
};

/** Title, description, canonical and share card for one page. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image = defaultShareImage,
  imageAlt = site.name,
  type = "website",
  noindex = false,
}: PageSeo): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, title, description, url: path, siteName: site.name, locale: "nl_NL", images },
    twitter: { card: "summary_large_image", title, description, images },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

const organizationId = `${siteUrl}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/images/share/logo.png"),
      image: absoluteUrl(defaultShareImage),
      description: site.description,
      email: site.email,
      areaServed: { "@type": "Country", name: "Nederland" },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: site.name,
      url: absoluteUrl("/"),
      inLanguage: "nl-NL",
      publisher: { "@id": organizationId },
    },
  ],
};

export type Crumb = { title: string; href: string };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map(({ title, href }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: title,
    item: absoluteUrl(href),
  })),
});

export const projectSchema = (project: Project) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: project.title,
  description: project.seoDescription,
  url: absoluteUrl(`/projecten/${project.slug}`),
  image: absoluteUrl(project.shareImage ?? defaultShareImage),
  dateCreated: project.year,
  inLanguage: "nl-NL",
  locationCreated: { "@type": "Place", name: project.location },
  creator: { "@type": "Organization", "@id": organizationId, name: site.name, url: absoluteUrl("/") },
});
