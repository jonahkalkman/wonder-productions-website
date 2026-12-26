"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigation, site } from "@/content/site";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <MobileMenu open={open} onClose={close} opener={menuButton} />
      <header className={`c-header ${scrolled ? "c-header--scrolled" : ""}`.trim()}>
        <div className="container">
          <div className="header__bar">
            <Link href="/">
              <span className="hide-sm">
                <img
                  className="header__logo header__logo--mobile"
                  src="/images/logo-mobile.svg"
                  alt={site.name}
                  width={42}
                  height={48}
                />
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
