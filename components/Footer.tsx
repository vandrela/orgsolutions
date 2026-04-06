"use client";
import Link from "next/link";
import { useLang, Lang } from "@/context/LanguageContext";

const t: Record<Lang, {
  tagline: string; nav: string;
  links: { href: string; label: string }[];
  contact: string; madeIn: string; rights: string;
}> = {
  cs: {
    tagline: "Kapalný huminový biostimulátor pro moderní zemědělství",
    nav: "Navigace",
    links: [
      { href: "/produkt", label: "Produkt" },
      { href: "/jak-funguje", label: "Jak funguje" },
      { href: "/dokumenty", label: "Dokumenty" },
      { href: "/kontakt", label: "Kontakt" },
    ],
    contact: "Kontakt",
    madeIn: "Vyrobeno na Ukrajině · Distribuováno v ČR a EU",
    rights: "Všechna práva vyhrazena.",
  },
  en: {
    tagline: "Liquid humic biostimulant for modern agriculture",
    nav: "Navigation",
    links: [
      { href: "/produkt", label: "Product" },
      { href: "/jak-funguje", label: "How it works" },
      { href: "/dokumenty", label: "Documents" },
      { href: "/kontakt", label: "Contact" },
    ],
    contact: "Contact",
    madeIn: "Made in Ukraine · Distributed in CZ & EU",
    rights: "All rights reserved.",
  },
  uk: {
    tagline: "Рідкий гуміновий біостимулятор для сучасного землеробства",
    nav: "Навігація",
    links: [
      { href: "/produkt", label: "Продукт" },
      { href: "/jak-funguje", label: "Як працює" },
      { href: "/dokumenty", label: "Документи" },
      { href: "/kontakt", label: "Контакт" },
    ],
    contact: "Контакт",
    madeIn: "Виготовлено в Україні · Поширюється в ЧР та ЄС",
    rights: "Всі права захищені.",
  },
};

export default function Footer() {
  const { lang } = useLang();
  const c = t[lang];

  return (
    <footer style={{ backgroundColor: "var(--navy)" }} className="text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div
              className="text-2xl font-black tracking-widest text-white mb-2"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              LEO<span style={{ color: "var(--amber)" }}>STIM</span>
            </div>
            <p className="text-sm text-gray-400">{c.tagline}</p>
            <p className="text-xs text-gray-500 mt-3">Organic Leonardite Solutions</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">{c.nav}</h4>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">{c.contact}</h4>
            <p className="text-sm">orgleosolutions@info.cz</p>
            <p className="text-sm">orgleosolutions.cz</p>
            <p className="text-xs text-gray-500 mt-3">{c.madeIn}</p>
          </div>
        </div>
        <div className="border-t border-teal-900 mt-8 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Organic Leonardite Solutions · LeoStim · {c.rights}
        </div>
      </div>
    </footer>
  );
}
