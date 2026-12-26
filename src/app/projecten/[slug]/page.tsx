import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/FadeIn";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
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
      <div className="row">
        <FadeIn className="col-xs-12" immediate>
          <h1 className="page__title">{project.title}</h1>
          <p>{project.summary}</p>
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
            <Link className="c-link c-link--secondary" href="/#projects">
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
    </article>
  );
}
