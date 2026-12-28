"use client";

import { useState } from "react";
import { company, navigation } from "@/data/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-container site-header__inner">
        <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="wordmark__name">{company.name}</span>
          <span className="wordmark__descriptor">Engineering Construction &amp; Works</span>
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
          <span className="sr-only">Menu</span>
        </button>

        <nav
          aria-label="Main navigation"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          {navigation.map((item) => (
            <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="button button--small button--outline" href="#contact" onClick={() => setMenuOpen(false)}>
            Get in Touch <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
