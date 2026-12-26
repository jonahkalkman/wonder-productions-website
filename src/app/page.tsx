import { About } from "@/components/About";
import { Clients } from "@/components/Clients";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Procedure } from "@/components/Procedure";
import { Projects } from "@/components/Projects";
import { site } from "@/content/site";
import { organizationSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: site.seoTitle,
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <Hero />
      <About />
      <Clients />
      <Procedure />
      <Projects />
      <Contact />
    </>
  );
}
