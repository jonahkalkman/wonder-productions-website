"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/content/site";
import { FadeIn } from "./FadeIn";

function MobileLogo() {
  return <img className="header__image-mobile" src="/images/logo-mobile.svg" alt={site.name} width={74} height={80} />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = menuButton.current;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.classList.add("fixed");
    document.addEventListener("keydown", onKeyDown);
    closeButton.current?.focus();
    return () => {
      document.body.classList.remove("fixed");
      document.removeEventListener("keydown", onKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <div
        id="mobile-menu"
        className={`mobile-menu__wrapper hide-sm ${open ? "mobile-menu__wrapper--active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="row mobile-menu__bar">
          <MobileLogo />
          <button ref={closeButton} type="button" className="c-link mobile-menu-close" onClick={() => setOpen(false)}>
            Sluiten
          </button>
        </div>
        <ul className="mobile-menu__list">
          {navigation.map((item) => (
            <li key={item.href} className="nav__item mobile-menu__item">
              <Link className="mobile-menu__link" href={item.href} onClick={() => setOpen(false)}>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <FadeIn as="header" className="c-header container">
        <div className="row">
          <Link className="header__home-mobile hide-sm" href="/">
            <MobileLogo />
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="c-link hide-sm header__menu-mobile"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
          <Link className="col-xs-3 hide-xs-only" href="/">
            <img className="header__image" src="/images/logo.svg" alt={site.name} width={540} height={340} />
          </Link>
          <nav className="c-nav col-xs-9 hide-xs-only" aria-label="Hoofdnavigatie">
            <ul className="nav__list">
              {navigation.map((item) => (
                <li key={item.href} className="nav__item">
                  <Link href={item.href}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </FadeIn>
    </>
  );
}
