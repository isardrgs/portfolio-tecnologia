"use client";

import React, { useEffect, useState } from "react";
import { Menu, Moon, Sun, X, Globe } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { Language } from "@/data/translations";

const NAV_IDS = ["home", "skills", "about", "projects", "contact"] as const;

export function Navbar() {
  const { theme, toggleTheme, language, setLanguage, t, mounted } = useApp();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track active section on scroll (Nielsen Heuristic #1: Visibility of system status)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    NAV_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navItems = [
    { id: "home", label: t.nav.home },
    { id: "skills", label: t.nav.skills },
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: "pt", label: "PT" },
    { code: "en", label: "EN" },
    { code: "es", label: "ES" },
  ];

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const logoSrc =
    mounted && theme === "dark"
      ? `${basePath}/logos/logo-rosa.svg`
      : `${basePath}/logos/logo-vinho.svg`;

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 pb-2">
      <nav
        aria-label="Navegação principal"
        className="mx-auto max-w-6xl rounded-full border border-border-subtle bg-surface/85 dark:bg-surface/85 backdrop-blur-md shadow-sm px-4 sm:px-6 h-16 flex items-center justify-between gap-3"
      >
        {/* Brand Logo Only */}
        <a
          href="#home"
          className="flex items-center group shrink-0"
          aria-label="Isabelle — Início"
        >
          <span className="w-10 h-10 rounded-full bg-surface-soft border border-border-subtle flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:rotate-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="Logo Isabelle"
              className="w-8 h-8 object-contain"
            />
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? "bg-vinho text-white dark:bg-rosa dark:text-vinho font-semibold shadow-xs"
                      : "text-ink-muted hover:text-ink hover:bg-surface-soft"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Language Switcher + Theme Toggle */}
        <div className="flex items-center gap-2">
          {/* Language Pills (PT | EN | ES) */}
          <div
            className="flex items-center rounded-full border border-border-subtle bg-surface-soft p-0.5"
            role="group"
            aria-label={t.nav.langTooltip}
            title={t.nav.langTooltip}
          >
            <Globe className="w-3.5 h-3.5 text-ink-muted ml-2 mr-1 hidden sm:block" />
            {languages.map((lang) => {
              const selected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  aria-pressed={selected}
                  className={`px-2 py-1 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                    selected
                      ? "bg-vinho text-white dark:bg-rosa dark:text-vinho"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
            aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
            className="w-9 h-9 rounded-full border border-border-subtle bg-surface-soft hover:bg-rosa/50 dark:hover:bg-vinho flex items-center justify-center text-vinho dark:text-rosa transition-colors cursor-pointer"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-full border border-border-subtle bg-surface-soft flex items-center justify-center text-ink cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mx-auto max-w-6xl mt-2 rounded-3xl border border-border-subtle bg-surface shadow-lg p-3">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-vinho text-white dark:bg-rosa dark:text-vinho font-semibold"
                        : "text-ink hover:bg-surface-soft"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
