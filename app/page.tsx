"use client";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

const t = {
  cs: {
    hero: "Kapalný huminový biostimulátor nové generace.",
    heroSub: "Stimuluje kořeny, zlepšuje výnosy, chrání vaše plodiny.",
    cta: "Zjistit více",
    ctaContact: "Kontaktujte nás",
    purpose:
      "LeoStim je vysoce účinný kapalný organominerální biostimulátor obsahující soli huminových a fulvových kyselin, polysacharidy, křemík, aminokyseliny a makroprvky NPK v přístupné formě. Stimuluje rozvoj kořenového systému, zlepšuje vstřebávání živin, zvyšuje odolnost rostlin vůči stresu a chorobám, obnovuje úrodnost půdy a snižuje závislost na pesticidech.",
    benefitsTitle: "Klíčové vlastnosti",
    benefits: [
      { icon: "🌱", title: "Rozvoj kořenů", desc: "Stimuluje hustý kořenový systém pro lepší příjem vody a živin z půdy." },
      { icon: "🌍", title: "Plodnost půdy", desc: "Obnovuje půdní mikrobiom a zvyšuje dostupnost organické hmoty." },
      { icon: "🛡️", title: "Odolnost vůči stresu", desc: "Zvyšuje odolnost rostlin vůči suchu, mrazu a biotickému stresu." },
      { icon: "🚁", title: "Vhodné pro drony", desc: "Kompatibilní s dronovou aplikací — zředit min. 1:1 s vodou." },
      { icon: "🐝", title: "Bezpečné pro přírodu", desc: "Bezpečné pro včely, žížaly a teplokrevné živočichy." },
      { icon: "🧪", title: "Kompatibilita", desc: "Mísitelné s agrochemikáliemi a hnojivy (doporučen jar test)." },
    ],
    compositionTitle: "Složení (g/l)",
    composition: [
      { label: "Soli huminových kyselin", value: "150 g/l", num: 150 },
      { label: "Soli fulvových kyselin", value: "20 g/l", num: 20 },
      { label: "K₂O (Draslík)", value: "95 g/l", num: 95 },
      { label: "Polysacharidy", value: "80 g/l", num: 80 },
      { label: "SiO₂ (Křemík)", value: "12 g/l", num: 12 },
      { label: "N (Dusík)", value: "10 g/l", num: 10 },
    ],
    specTitle: "Parametry",
    specs: [
      { label: "pH", value: "9,0–10,5" },
      { label: "Hustota", value: "1,30–1,35 g/cm³" },
      { label: "Barva", value: "Černá" },
      { label: "Trvanlivost", value: "24 měsíců" },
      { label: "Balení", value: "10L HDPE (recyklovatelné)" },
    ],
    learnMore: "Celý popis produktu →",
  },
  en: {
    hero: "Next generation liquid humic biostimulant.",
    heroSub: "Stimulates roots, improves yields, protects your crops.",
    cta: "Learn more",
    ctaContact: "Contact us",
    purpose:
      "LeoStim is a highly effective liquid organo-mineral biostimulant combining humic and fulvic acid salts, polysaccharides, silicon, amino acids and NPK macronutrients in bioavailable form. Stimulates root development, improves nutrient absorption, boosts plant immunity and stress tolerance, restores soil fertility and reduces pesticide dependency.",
    benefitsTitle: "Key features",
    benefits: [
      { icon: "🌱", title: "Root development", desc: "Stimulates dense root systems for better uptake of water and soil nutrients." },
      { icon: "🌍", title: "Soil fertility", desc: "Restores soil microbiome and increases availability of organic matter." },
      { icon: "🛡️", title: "Stress tolerance", desc: "Boosts plant resistance to drought, frost and biotic stress." },
      { icon: "🚁", title: "Drone compatible", desc: "Compatible with drone application — dilute min 1:1 with water." },
      { icon: "🐝", title: "Safe for nature", desc: "Safe for bees, earthworms and warm-blooded animals." },
      { icon: "🧪", title: "Compatibility", desc: "Mixable with agrochemicals and fertilisers (jar test recommended)." },
    ],
    compositionTitle: "Composition (g/l)",
    composition: [
      { label: "Humic acid salts", value: "150 g/l", num: 150 },
      { label: "Fulvic acid salts", value: "20 g/l", num: 20 },
      { label: "K₂O (Potassium)", value: "95 g/l", num: 95 },
      { label: "Polysaccharides", value: "80 g/l", num: 80 },
      { label: "SiO₂ (Silicon)", value: "12 g/l", num: 12 },
      { label: "N (Nitrogen)", value: "10 g/l", num: 10 },
    ],
    specTitle: "Parameters",
    specs: [
      { label: "pH", value: "9.0–10.5" },
      { label: "Density", value: "1.30–1.35 g/cm³" },
      { label: "Colour", value: "Black" },
      { label: "Shelf life", value: "24 months" },
      { label: "Container", value: "10L HDPE (recyclable)" },
    ],
    learnMore: "Full product details →",
  },
  uk: {
    hero: "Рідкий гуміновий біостимулятор нового покоління.",
    heroSub: "Стимулює коріння, покращує врожайність, захищає ваші культури.",
    cta: "Дізнатися більше",
    ctaContact: "Зв'яжіться з нами",
    purpose:
      "LeoStim — це високоефективний рідкий органомінеральний біостимулятор, що містить солі гумінових та фульвових кислот, полісахариди, кремній, амінокислоти та макроелементи NPK у доступній формі. Стимулює розвиток кореневої системи, покращує засвоєння поживних речовин, підвищує стійкість рослин до стресу та хвороб, відновлює родючість ґрунту та знижує залежність від пестицидів.",
    benefitsTitle: "Ключові властивості",
    benefits: [
      { icon: "🌱", title: "Розвиток кореневої системи", desc: "Стимулює розгалужену кореневу систему для кращого засвоєння води та поживних речовин." },
      { icon: "🌍", title: "Родючість ґрунту", desc: "Відновлює ґрунтовий мікробіом та підвищує вміст органічної речовини." },
      { icon: "🛡️", title: "Стійкість до стресу", desc: "Підвищує стійкість рослин до посухи, морозу та біотичного стресу." },
      { icon: "🚁", title: "Сумісне з дронами", desc: "Сумісне з дронами — розбавити мін. 1:1 з водою." },
      { icon: "🐝", title: "Безпечне для природи", desc: "Безпечне для бджіл, дощових черв'яків та теплокровних тварин." },
      { icon: "🧪", title: "Сумісність", desc: "Змішується з агрохімікатами та добривами (рекомендується jar-тест)." },
    ],
    compositionTitle: "Склад (г/л)",
    composition: [
      { label: "Солі гумінових кислот", value: "150 г/л", num: 150 },
      { label: "Солі фульвових кислот", value: "20 г/л", num: 20 },
      { label: "K₂O (Калій)", value: "95 г/л", num: 95 },
      { label: "Полісахариди", value: "80 г/л", num: 80 },
      { label: "SiO₂ (Кремній)", value: "12 г/л", num: 12 },
      { label: "N (Азот)", value: "10 г/л", num: 10 },
    ],
    specTitle: "Параметри",
    specs: [
      { label: "pH", value: "9,0–10,5" },
      { label: "Щільність", value: "1,30–1,35 г/см³" },
      { label: "Колір", value: "Чорний" },
      { label: "Термін придатності", value: "24 місяці" },
      { label: "Упаковка", value: "10Л HDPE (переробна)" },
    ],
    learnMore: "Повний опис продукту →",
  },
};

function CanisterSVG() {
  return (
    <svg width="160" height="220" viewBox="0 0 160 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M55 30 Q55 15 80 15 Q105 15 105 30" stroke="#C47A15" strokeWidth="8" fill="none" strokeLinecap="round"/>
      <rect x="25" y="35" width="110" height="160" rx="12" fill="#1C3A6E" stroke="#2E6DA4" strokeWidth="2"/>
      <rect x="35" y="65" width="90" height="100" rx="6" fill="#2E6DA4" opacity="0.4"/>
      <rect x="40" y="78" width="80" height="24" rx="4" fill="#C47A15" opacity="0.9"/>
      <rect x="42" y="112" width="76" height="4" rx="2" fill="white" opacity="0.4"/>
      <rect x="42" y="122" width="60" height="4" rx="2" fill="white" opacity="0.3"/>
      <rect x="42" y="132" width="70" height="4" rx="2" fill="white" opacity="0.3"/>
      <rect x="42" y="142" width="50" height="4" rx="2" fill="white" opacity="0.2"/>
      <circle cx="115" cy="162" r="18" fill="#C47A15"/>
      <text x="115" y="167" textAnchor="middle" fill="#1C3A6E" fontSize="11" fontWeight="900" fontFamily="Montserrat, sans-serif">10L</text>
      <rect x="60" y="25" width="40" height="14" rx="4" fill="#2E6DA4" stroke="#C47A15" strokeWidth="1.5"/>
    </svg>
  );
}

export default function Home() {
  const { lang } = useLang();
  const c = t[lang];

  return (
    <>
      {/* Hero */}
      <section
        style={{ backgroundColor: "var(--navy)" }}
        className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #C47A15 0%, transparent 50%), radial-gradient(circle at 80% 20%, #2E6DA4 0%, transparent 40%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="text-xs font-bold tracking-[0.3em] uppercase mb-4 opacity-70" style={{ color: "var(--amber)" }}>
              Organic Leonardite Solutions
            </div>
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-2"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              LEO<span style={{ color: "var(--amber)" }}>STIM</span>
            </h1>
            <div className="h-1 w-24 mb-6 rounded" style={{ backgroundColor: "var(--amber)" }} />
            <p className="text-xl sm:text-2xl text-gray-200 font-semibold mb-3">{c.hero}</p>
            <p className="text-lg text-gray-400 mb-8">{c.heroSub}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/produkt"
                className="inline-block px-8 py-3 font-bold rounded text-sm tracking-wide transition-all hover:opacity-90"
                style={{ backgroundColor: "var(--amber)", color: "var(--navy)" }}
              >
                {c.cta}
              </Link>
              <Link
                href="/kontakt"
                className="inline-block px-8 py-3 font-bold rounded text-sm tracking-wide border-2 border-gray-400 text-gray-200 hover:border-white hover:text-white transition-colors"
              >
                {c.ctaContact}
              </Link>
            </div>
          </div>
          <div className="absolute right-16 top-1/2 -translate-y-1/2 hidden lg:block">
            <CanisterSVG />
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section style={{ backgroundColor: "var(--bg)" }} className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-gray-700 leading-relaxed">{c.purpose}</p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-3xl font-black text-center mb-12"
            style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            {c.benefitsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-xl p-6 border-t-4 shadow-sm hover:shadow-md transition-shadow"
                style={{ borderColor: "var(--amber)", backgroundColor: "var(--bg)" }}
              >
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  {b.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Composition + Specs snapshot */}
      <section style={{ backgroundColor: "var(--bg)" }} className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2
                className="text-2xl font-black mb-6"
                style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                {c.compositionTitle}
              </h2>
              <div className="space-y-4">
                {c.composition.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{item.label}</span>
                      <span className="text-sm font-bold" style={{ color: "var(--blue)" }}>{item.value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ backgroundColor: "var(--blue)", width: `${Math.min(100, (item.num / 150) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2
                className="text-2xl font-black mb-6"
                style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                {c.specTitle}
              </h2>
              <table className="w-full text-sm">
                <tbody>
                  {c.specs.map((s) => (
                    <tr key={s.label} className="border-b border-gray-200">
                      <td className="py-3 text-gray-500 font-medium">{s.label}</td>
                      <td className="py-3 font-semibold text-right" style={{ color: "var(--navy)" }}>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-6">
                <Link href="/produkt" className="font-bold text-sm hover:underline" style={{ color: "var(--amber)" }}>
                  {c.learnMore}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
