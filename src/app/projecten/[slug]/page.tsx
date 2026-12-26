import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/FadeIn";
import { JsonLd } from "@/components/JsonLd";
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
        <FadeIn className="col-xs-12" immediate>
          <Breadcrumbs
            crumbs={[
              { title: "Projecten", href: "/projecten" },
              { title: project.title, href: `/projecten/${project.slug}` },
            ]}
          />
          <h1 className="page__title">{project.displayTitle ?? project.title}</h1>
          <p className="page__intro">{project.summary}</p>
        </FadeIn>
        <FadeIn className="col-xs-12" delay={120} immediate>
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
        <FadeIn className="col-xs-12 col-sm-8">
          <div className="page__body">
            {project.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="page__back">
            <Link className="c-link c-link--secondary" href="/projecten">
              Alle projecten
            </Link>
          </p>
        </FadeIn>
        <FadeIn className="col-xs-12 col-sm-4" delay={120}>
          <dl className="page__facts">
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
      <section className="page__section page__more" aria-labelledby="more-projects">
        <h2 id="more-projects">Meer projecten</h2>
        <ProjectTeasers projects={getMoreProjects(project.slug)} heading="h3" />
      </section>
    </article>
  );
}
