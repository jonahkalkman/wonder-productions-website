import Link from "next/link";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

/** Path to the current page, which is the last crumb. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const all = [{ title: "Home", href: "/" }, ...crumbs];

  return (
    <nav className="c-breadcrumbs" aria-label="Kruimelpad">
      <ol>
        {all.map(({ title, href }, index) => (
          <li key={href}>
            {index < all.length - 1 ? <Link href={href}>{title}</Link> : <span aria-current="page">{title}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(all)} />
    </nav>
  );
}
