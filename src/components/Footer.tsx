import Link from "next/link";
import { projects } from "@/content/projects";
import { footer, type NavItem, navigation, projectsSection, site } from "@/content/site";

const projectLinks = [
  ...projects.slice(0, 3).map(({ slug, title }) => ({ title, href: `/projecten/${slug}` })),
  projectsSection.link,
];

function FooterList({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <nav aria-label={`${title} (footer)`}>
      <h2 className="footer__title">{title}</h2>
      <ul className="footer__list">
        {items.map((item) => (
          <li key={item.href}>
            <Link className="footer__link" href={item.href}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="c-footer section container">
      <div className="footer__grid">
        <div className="footer__brand">
          <img className="footer__logo" src="/images/logo-footer.svg" alt="" width={84} height={96} />
          <p className="footer__text">{footer.text}</p>
        </div>
        <FooterList title="Navigatie" items={navigation} />
        <FooterList title="Werkwijze" items={footer.procedure} />
        <FooterList title="Projecten" items={projectLinks} />
        <div>
          <h2 className="footer__title">Contact</h2>
          <ul className="footer__list">
            <li>
              <a className="footer__link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            {footer.contact.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <Link className="c-link c-link--secondary footer__cta" href={footer.contact.cta.href}>
            {footer.contact.cta.title}
          </Link>
        </div>
      </div>
      <div className="footer__bottom">
        <span>
          © {new Date().getFullYear()} {site.name} - Alle rechten voorbehouden
        </span>
        <ul className="footer__legal">
          {footer.legal.map((item) => (
            <li key={item.href}>
              <Link className="footer__link" href={item.href}>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
