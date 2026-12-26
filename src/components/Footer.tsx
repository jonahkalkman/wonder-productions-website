import Link from "next/link";
import { footer, type NavItem, navigation, site } from "@/content/site";

function FooterList({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <nav className="col-xs-12 col-sm-4" aria-label={title}>
      <h2 className="footer__title">{title}</h2>
      <ul className="footer__list">
        {items.map((item) => (
          <li key={item.href} className="list__item">
            <Link className="item__link" href={item.href}>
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
    <footer id="footer" className="container">
      <div className="c-footer row">
        <div className="col-xs-12 col-sm-4">
          <h2 className="footer__title">{site.name}</h2>
          <a className="c-link c-link--secondary footer__item" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <img className="footer__logo" src="/images/logo-footer.svg" alt="" width={84} height={96} />
        </div>
        <FooterList title="Navigatie" items={navigation} />
        <FooterList title="Werkwijze" items={footer.procedure} />
      </div>
      <div className="row">
        <div className="col-xs-12 col-sm-8">
          <span className="footer__link">{site.name} - Alle rechten voorbehouden</span>
        </div>
        <div className="col-xs-12 col-sm-4 footer__rights">
          {footer.legal.map((item) => (
            <Link key={item.href} className="footer__link" href={item.href}>
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
