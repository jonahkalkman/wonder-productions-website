"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/content/site";

function MobileLogo() {
  return <img className="header__logo header__logo--mobile" src="/images/logo-mobile.svg" alt={site.name} width={42} height={48} />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        <div className="container">
          <div className="header__bar">
            <MobileLogo />
            <button
              ref={closeButton}
              type="button"
              className="c-link header__toggle"
              onClick={() => setOpen(false)}
            >
              Sluiten
            </button>
          </div>
        </div>
        <ul className="mobile-menu__list">
          {navigation.map((item) => (
            <li key={item.href} className="nav__item">
              <Link className="mobile-menu__link" href={item.href} onClick={() => setOpen(false)}>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <header className={`c-header ${scrolled ? "c-header--scrolled" : ""}`.trim()}>
        <div className="container">
          <div className="header__bar">
            <Link href="/">
              <span className="hide-sm">
                <MobileLogo />
              </span>
              <img
                className="header__logo hide-xs-only"
                src="/images/logo.svg"
                alt={site.name}
                width={157}
                height={88}
              />
            </Link>
            <button
              ref={menuButton}
              type="button"
              className="c-link header__toggle hide-sm"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              Menu
            </button>
            <nav className="hide-xs-only" aria-label="Hoofdnavigatie">
              <ul className="nav__list">
                {navigation.map((item) => (
                  <li key={item.href} className="nav__item">
                    <Link href={item.href}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
