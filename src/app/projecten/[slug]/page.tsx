import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/FadeIn";
import { JsonLd } from "@/components/JsonLd";
import { RevealHeading } from "@/components/RevealHeading";
import { ProjectTeasers } from "@/components/ProjectTeasers";
import { getMoreProjects, getProject, projects } from "@/content/projects";
import { pageMetadata, projectSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: project.seoTitle,
    description: project.seoDescription,
    path: `/projecten/${project.slug}`,
    image: project.shareImage,
    imageAlt: project.imageAlt,
    type: "article",
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const facts = [
    ["Opdrachtgever", project.client],
    ["Locatie", project.location],
    ["Jaar", project.year],
    ["Onze rol", project.role],
  ];

  return (
    <article className="c-page section container">
      <JsonLd data={projectSchema(project)} />
      <div className="row">
        <div className="col-xs-12">
          <FadeIn immediate>
            <Breadcrumbs
              crumbs={[
                { title: "Projecten", href: "/projecten" },
                { title: project.title, href: `/projecten/${project.slug}` },
              ]}
            />
          </FadeIn>
          <RevealHeading as="h1" className="page__title" delay={90} immediate>
            {project.displayTitle ?? project.title}
          </RevealHeading>
          <FadeIn as="p" className="page__intro" delay={300} immediate>
            {project.summary}
          </FadeIn>
        </div>
        <FadeIn className="col-xs-12" delay={400} immediate>
          <Image
            className="page__image"
            src={project.image}
            alt={project.imageAlt}
            width={1200}
            height={900}
            sizes="(max-width: 1366px) 100vw, 1366px"
            preload
          />
        </FadeIn>
        <div className="col-xs-12">
          <div className="page__details">
            <div className="page__body">
              {project.body.map((paragraph) => (
                <FadeIn as="p" key={paragraph}>
                  {paragraph}
                </FadeIn>
              ))}
            </div>
            <FadeIn as="dl" className="page__facts">
              {facts.map(([term, value]) => (
                <FadeIn key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </FadeIn>
              ))}
            </FadeIn>
            <FadeIn as="p" className="page__back">
              <Link className="c-link c-link--secondary" href="/projecten">
                Alle projecten
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
      <section className="page__section page__more" aria-labelledby="more-projects">
        <RevealHeading as="h2" id="more-projects">
          Meer projecten
        </RevealHeading>
        <ProjectTeasers projects={getMoreProjects(project.slug)} heading="h3" />
      </section>
    </article>
  );
}
