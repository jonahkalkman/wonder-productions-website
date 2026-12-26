"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, type MouseEvent, type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { footer, hero, mobileMenu, navigation, site } from "@/content/site";
import { RevealText } from "./RevealText";

/** Milliseconds until the closing panel is gone. Matches $menu-duration in _menu.scss. */
const DURATION = 700;

/** Appears with the given delay once the menu opens. */
function Item({ reveal, delay, className = "", children }: { reveal: string; delay: number; className?: string; children: ReactNode }) {
  return (
    <div
      className={`fade-in ${className}`.trim()}
      data-reveal={reveal}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

type Props = { open: boolean; onClose: () => void; opener: RefObject<HTMLButtonElement | null> };

/** Full-screen menu for phones: a panel that drops down, after which its content follows step by step. */
export function MobileMenu({ open, onClose, opener }: Props) {
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [revealed, setRevealed] = useState(false);
  const reveal = revealed ? "shown" : "hidden";

  // The content stays in place while the panel closes, and resets once it is gone
  useEffect(() => {
    if (open) {
      setRevealed(true);
      return;
    }
    const reset = window.setTimeout(() => setRevealed(false), DURATION);
    return () => window.clearTimeout(reset);
  }, [open]);

  // The next page has arrived
  useEffect(() => onClose(), [pathname, onClose]);

  useEffect(() => {
    if (!open) return;
    const openerButton = opener.current;
    const behind = [...document.body.children].filter((element) => element !== panel.current && !element.hasAttribute("inert"));
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    // For example a phone turned sideways, where the normal header takes over
    const wide = matchMedia("(min-width: 50.0625rem)");

    document.body.classList.add("fixed");
    for (const element of behind) element.setAttribute("inert", "");
    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onClose);
    panel.current?.scrollTo(0, 0);
    closeButton.current?.focus();
    return () => {
      document.body.classList.remove("fixed");
      for (const element of behind) element.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onClose);
      openerButton?.focus({ preventScroll: true });
    };
  }, [open, onClose, opener]);

  // Links to another page leave the menu open, so the page transition slides over it
  const onLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.pathname === pathname) onClose();
  };

  return (
    <div
      ref={panel}
      id="mobile-menu"
      className={`c-menu hide-sm ${open ? "c-menu--open" : ""}`.trim()}
      data-reveal={reveal}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="container">
        <div className="header__bar">
          <img className="header__logo header__logo--mobile" src="/images/logo-mobile-sand.svg" alt="" width={42} height={48} />
          <button ref={closeButton} type="button" className="c-link header__toggle" onClick={onClose}>
            Sluiten
          </button>
        </div>

        <nav className="menu__nav" aria-label="Mobiele navigatie">
          <ul className="menu__list">
            {navigation.map((item, index) => (
              <li key={item.href} style={{ "--reveal-delay": `${250 + index * 70}ms` } as CSSProperties}>
                <Link className="menu__link" href={item.href} onClick={onLinkClick}>
                  <RevealText>{item.title}</RevealText>
                </Link>
              </li>
            ))}
          </ul>
          <img className="menu__sparkle" src="/images/sparkle-sand.svg" alt="" width={64} height={64} />
        </nav>

        <div className="menu__featured">
          <Item reveal={reveal} delay={560}>
            <div className="menu__heading">
              <p className="menu__label">{mobileMenu.projectsTitle}</p>
              <Link className="menu__more" href="/projecten" onClick={onLinkClick}>
                {mobileMenu.allProjects}
              </Link>
            </div>
          </Item>
          <ul className="menu__projects">
            {projects.slice(0, 2).map(({ slug, title, displayTitle, image }, index) => (
              <li key={slug}>
                <Item reveal={reveal} delay={640 + index * 90}>
                  <Link className="menu__project" href={`/projecten/${slug}`} onClick={onLinkClick}>
                    <Image src={image} alt="" width={1200} height={900} sizes="50vw" />
                    <span>{displayTitle ?? title}</span>
                  </Link>
                </Item>
              </li>
            ))}
          </ul>
        </div>

        <Item reveal={reveal} delay={820} className="menu__contact">
          <p className="menu__label menu__details">{mobileMenu.contactTitle}</p>
          <a href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className="menu__details">{footer.contact.lines.slice(0, 2).join(", ")}</p>
          <Link className="c-button c-button--accent" href={hero.linkTwo.href} onClick={onLinkClick}>
            {hero.linkTwo.title}
          </Link>
        </Item>
      </div>
    </div>
  );
}
