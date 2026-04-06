"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLang, Lang } from "@/context/LanguageContext";

const nav: Record<Lang, { href: string; label: string }[]> = {
  cs: [
    { href: "/produkt", label: "Produkt" },
    { href: "/jak-funguje", label: "Jak funguje" },
    { href: "/dokumenty", label: "Dokumenty" },
    { href: "/kontakt", label: "Kontakt" },
  ],
  en: [
    { href: "/produkt", label: "Product" },
    { href: "/jak-funguje", label: "How it works" },
    { href: "/dokumenty", label: "Documents" },
    { href: "/kontakt", label: "Contact" },
  ],
  uk: [
    { href: "/produkt", label: "Продукт" },
    { href: "/jak-funguje", label: "Як працює" },
    { href: "/dokumenty", label: "Документи" },
    { href: "/kontakt", label: "Контакт" },
  ],
};

const langs: Lang[] = ["cs", "en", "uk"];

export default function Navbar() {
  const { lang, setLang } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = nav[lang];

  return (
    <nav style={{ backgroundColor: "var(--navy)" }} className="sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span
              className="text-2xl font-black tracking-widest text-white"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              LEO<span style={{ color: "var(--amber)" }}>STIM</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-semibold tracking-wide transition-colors text-gray-200 hover:text-white"
                style={pathname === l.href ? { color: "var(--amber)" } : {}}
              >
                {l.label}
              </Link>
            ))}

            {/* 3-way language switcher */}
            <div className="ml-4 flex rounded overflow-hidden border border-gray-500">
              {langs.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="px-2.5 py-1 text-xs font-bold transition-colors"
                  style={
                    lang === l
                      ? { backgroundColor: "var(--amber)", color: "var(--navy)" }
                      : { color: "#ccc" }
                  }
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ backgroundColor: "var(--navy)" }} className="md:hidden border-t border-teal-900 px-4 pb-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-gray-200 font-semibold border-b border-teal-900 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <div className="flex gap-2 mt-4">
            {langs.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="px-3 py-1 text-xs font-bold rounded border border-gray-500 transition-colors"
                style={
                  lang === l
                    ? { backgroundColor: "var(--amber)", color: "var(--navy)", borderColor: "var(--amber)" }
                    : { color: "#ccc" }
                }
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
