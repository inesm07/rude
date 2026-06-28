"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/data";

const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#menu", label: "Menu" },
  { href: "#galeria", label: "Galeria" },
  { href: "#contactos", label: "Contactos" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 64);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isLight = !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-editorial ${
        scrolled || menuOpen
          ? "bg-cream/95 backdrop-blur-sm border-b border-ink/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-rude flex items-center justify-between h-20 lg:h-24">
        <a
          href="#top"
          className={`font-display text-2xl lg:text-3xl tracking-wide leading-none transition-colors duration-500 ${
            isLight ? "text-cream" : "text-ink"
          }`}
        >
          RUDE
          <span className="block text-[9px] font-body font-normal tracking-widest2 uppercase mt-0.5">
            Viseu
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`eyebrow transition-colors duration-300 hover:text-bordeaux ${
                isLight ? "text-cream/90" : "text-ink/80"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#reservas"
            className={`hidden sm:inline-flex items-center border px-5 py-2.5 text-[11px] uppercase tracking-widest2 transition-all duration-300 ${
              isLight
                ? "border-cream text-cream hover:bg-cream hover:text-ink"
                : "border-ink text-ink hover:bg-bordeaux hover:text-cream hover:border-bordeaux"
            }`}
          >
            Reservar Mesa
          </a>
          <button
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className={`lg:hidden p-2 transition-colors ${isLight ? "text-cream" : "text-ink"}`}
          >
            {menuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Painel de navegação móvel — sobreposição cheia, discreta e direta */}
      <div
        className={`lg:hidden fixed inset-0 top-20 bg-cream transition-opacity duration-500 ease-editorial ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col h-full px-8 pt-10 pb-12 justify-between">
          <ul className="flex flex-col gap-7">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
                className={`transition-all duration-500 ease-editorial ${
                  menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                }`}
              >
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-4xl text-ink hover:text-bordeaux transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4">
            <a href={`tel:${siteConfig.phone}`} className="eyebrow text-ink/70">
              {siteConfig.phoneDisplay} · {siteConfig.instagram}
            </a>
            <a
              href="#reservas"
              onClick={() => setMenuOpen(false)}
              className="inline-flex justify-center items-center bg-bordeaux text-cream py-4 text-xs uppercase tracking-widest2"
            >
              Reservar Mesa
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
