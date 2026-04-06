"use client";
import { useLang } from "@/context/LanguageContext";

const t = {
  cs: {
    title: "Produkt",
    subtitle: "Kompletní technická specifikace",
    compositionTitle: "Složení",
    composition: [
      { label: "Soli huminových kyselin", value: "150 g/l" },
      { label: "Soli fulvových kyselin", value: "20 g/l" },
      { label: "K₂O (Draslík)", value: "95 g/l" },
      { label: "Polysacharidy", value: "80 g/l" },
      { label: "SiO₂ (Křemík)", value: "12 g/l" },
      { label: "N (Dusík)", value: "10 g/l" },
      { label: "P₂O₅ (Fosfor)", value: "5 g/l" },
      { label: "Stopové prvky (celkem)", value: "7 g/l" },
    ],
    physicalTitle: "Fyzikální parametry",
    physical: [
      { label: "pH", value: "9,0–10,5" },
      { label: "Hustota", value: "1,30–1,35 g/cm³" },
      { label: "Barva", value: "Černá" },
      { label: "Rozpustnost", value: "100 %" },
      { label: "Pracovní teplota", value: "+5 až +35 °C" },
      { label: "Teplota skladování", value: "+5 až +30 °C" },
      { label: "Trvanlivost", value: "24 měsíců od plnění" },
      { label: "Balení", value: "10L HDPE (recyklovatelné)" },
      { label: "EAN-13", value: "08594235170000" },
    ],
    storageNote: "Skladovat v krytu, chránit před přímým slunečním zářením.",
    methodsTitle: "Způsoby aplikace",
    methods: [
      { icon: "🌿", label: "Foliární postřik" },
      { icon: "💧", label: "Kapková závlaha" },
      { icon: "🧴", label: "Mísení s pesticidy a hnojivy (doporučen jar test)" },
      { icon: "🚁", label: "Dronová aplikace (zředit min. 1:1 s vodou)" },
      { icon: "🌱", label: "Moření osiva" },
    ],
    dosageTitle: "Dávkování dle plodiny",
    dosageHeaders: ["Plodina", "Moření osiva", "Foliárně / Kapkově"],
    dosage: [
      { crop: "Obilniny, řepka, kukuřice, slunečnice, sója", seed: "0,8–1 l/t", foliar: "0,2–0,4 l/ha" },
      { crop: "Cukrovka, zelenina", seed: "0,8–1 l/t", foliar: "0,2–0,4 l/ha" },
      { crop: "Sady, lesní plody, réva vinná", seed: "—", foliar: "0,5–1,5 l/ha" },
      { crop: "Půdní aplikace (podmítka)", seed: "—", foliar: "7–10 l/ha" },
      { crop: "Kapková závlaha", seed: "—", foliar: "1 l / 100 l vody" },
    ],
    downloadSDS: "Stáhnout bezpečnostní list (SDS)",
    sdsNote: "Bezpečnostní list je v přípravě ve spolupráci s právním poradcem.",
  },
  en: {
    title: "Product",
    subtitle: "Complete technical specification",
    compositionTitle: "Composition",
    composition: [
      { label: "Humic acid salts", value: "150 g/l" },
      { label: "Fulvic acid salts", value: "20 g/l" },
      { label: "K₂O (Potassium)", value: "95 g/l" },
      { label: "Polysaccharides", value: "80 g/l" },
      { label: "SiO₂ (Silicon)", value: "12 g/l" },
      { label: "N (Nitrogen)", value: "10 g/l" },
      { label: "P₂O₅ (Phosphorus)", value: "5 g/l" },
      { label: "Trace elements (total)", value: "7 g/l" },
    ],
    physicalTitle: "Physical parameters",
    physical: [
      { label: "pH", value: "9.0–10.5" },
      { label: "Density", value: "1.30–1.35 g/cm³" },
      { label: "Colour", value: "Black" },
      { label: "Solubility", value: "100%" },
      { label: "Working temperature", value: "+5 to +35 °C" },
      { label: "Storage temperature", value: "+5 to +30 °C" },
      { label: "Shelf life", value: "24 months from packing" },
      { label: "Container", value: "10L HDPE (recyclable)" },
      { label: "EAN-13", value: "08594235170000" },
    ],
    storageNote: "Store covered, protect from direct sunlight.",
    methodsTitle: "Application methods",
    methods: [
      { icon: "🌿", label: "Foliar spraying" },
      { icon: "💧", label: "Drip irrigation" },
      { icon: "🧴", label: "Tank mix with pesticides and fertilisers (jar test recommended)" },
      { icon: "🚁", label: "Drone application (dilute min 1:1 with water)" },
      { icon: "🌱", label: "Seed treatment" },
    ],
    dosageTitle: "Dosage by crop",
    dosageHeaders: ["Crop", "Seed treatment", "Foliar / Drip"],
    dosage: [
      { crop: "Cereals, rapeseed, corn, sunflower, soy", seed: "0.8–1 l/t", foliar: "0.2–0.4 l/ha" },
      { crop: "Sugar beet, vegetables", seed: "0.8–1 l/t", foliar: "0.2–0.4 l/ha" },
      { crop: "Orchards, berries, grapes", seed: "—", foliar: "0.5–1.5 l/ha" },
      { crop: "Soil application (under cultivation)", seed: "—", foliar: "7–10 l/ha" },
      { crop: "Drip irrigation", seed: "—", foliar: "1 l / 100 l water" },
    ],
    downloadSDS: "Download Safety Data Sheet (SDS)",
    sdsNote: "Safety Data Sheet is being prepared with a legal consultant.",
  },
  uk: {
    title: "Продукт",
    subtitle: "Повна технічна специфікація",
    compositionTitle: "Склад",
    composition: [
      { label: "Солі гумінових кислот", value: "150 г/л" },
      { label: "Солі фульвових кислот", value: "20 г/л" },
      { label: "K₂O (Калій)", value: "95 г/л" },
      { label: "Полісахариди", value: "80 г/л" },
      { label: "SiO₂ (Кремній)", value: "12 г/л" },
      { label: "N (Азот)", value: "10 г/л" },
      { label: "P₂O₅ (Фосфор)", value: "5 г/л" },
      { label: "Мікроелементи (загалом)", value: "7 г/л" },
    ],
    physicalTitle: "Фізичні параметри",
    physical: [
      { label: "pH", value: "9,0–10,5" },
      { label: "Щільність", value: "1,30–1,35 г/см³" },
      { label: "Колір", value: "Чорний" },
      { label: "Розчинність", value: "100 %" },
      { label: "Робоча температура", value: "+5 до +35 °C" },
      { label: "Температура зберігання", value: "+5 до +30 °C" },
      { label: "Термін придатності", value: "24 місяці від пакування" },
      { label: "Упаковка", value: "10Л HDPE (переробна)" },
      { label: "EAN-13", value: "08594235170000" },
    ],
    storageNote: "Зберігати під навісом, захищати від прямих сонячних променів.",
    methodsTitle: "Способи застосування",
    methods: [
      { icon: "🌿", label: "Листкове обприскування" },
      { icon: "💧", label: "Крапельний полив" },
      { icon: "🧴", label: "Змішування з пестицидами та добривами (рекомендується jar-тест)" },
      { icon: "🚁", label: "Застосування дроном (розбавити мін. 1:1 з водою)" },
      { icon: "🌱", label: "Обробка насіння" },
    ],
    dosageTitle: "Норми внесення за культурою",
    dosageHeaders: ["Культура", "Обробка насіння", "Листково / Краплинно"],
    dosage: [
      { crop: "Зернові, ріпак, кукурудза, соняшник, соя", seed: "0,8–1 л/т", foliar: "0,2–0,4 л/га" },
      { crop: "Цукровий буряк, овочі", seed: "0,8–1 л/т", foliar: "0,2–0,4 л/га" },
      { crop: "Сади, ягоди, виноград", seed: "—", foliar: "0,5–1,5 л/га" },
      { crop: "Ґрунтове внесення (під оранку)", seed: "—", foliar: "7–10 л/га" },
      { crop: "Крапельний полив", seed: "—", foliar: "1 л / 100 л води" },
    ],
    downloadSDS: "Завантажити паспорт безпеки (SDS)",
    sdsNote: "Паспорт безпеки готується у співпраці з юридичним консультантом.",
  },
};

export default function ProduktPage() {
  const { lang } = useLang();
  const c = t[lang];

  return (
    <div style={{ backgroundColor: "var(--bg)" }} className="min-h-screen">
      {/* Page header */}
      <div style={{ backgroundColor: "var(--navy)" }} className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1
            className="text-4xl sm:text-5xl font-black text-white"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            {c.title}
          </h1>
          <p className="text-gray-400 mt-2">{c.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Composition + Physical */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Composition */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2
              className="text-xl font-black mb-5"
              style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              {c.compositionTitle}
            </h2>
            <table className="w-full text-sm">
              <tbody>
                {c.composition.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100">
                    <td className="py-2.5 text-gray-600">{row.label}</td>
                    <td className="py-2.5 font-bold text-right" style={{ color: "var(--blue)" }}>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Physical params */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2
              className="text-xl font-black mb-5"
              style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              {c.physicalTitle}
            </h2>
            <table className="w-full text-sm">
              <tbody>
                {c.physical.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100">
                    <td className="py-2.5 text-gray-600">{row.label}</td>
                    <td className="py-2.5 font-bold text-right" style={{ color: "var(--navy)" }}>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-gray-400">{c.storageNote}</p>
          </div>
        </div>

        {/* Application methods */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2
            className="text-xl font-black mb-5"
            style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            {c.methodsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {c.methods.map((m) => (
              <div
                key={m.label}
                className="flex items-center gap-3 p-4 rounded-lg"
                style={{ backgroundColor: "var(--bg)" }}
              >
                <span className="text-2xl">{m.icon}</span>
                <span className="text-sm font-medium text-gray-700">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dosage table */}
        <div className="bg-white rounded-xl shadow-sm p-6 overflow-x-auto">
          <h2
            className="text-xl font-black mb-5"
            style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            {c.dosageTitle}
          </h2>
          <table className="w-full text-sm min-w-[500px]">
            <thead>
              <tr style={{ backgroundColor: "var(--navy)" }}>
                {c.dosageHeaders.map((h) => (
                  <th key={h} className="text-left text-white font-semibold px-4 py-3 first:rounded-tl-lg last:rounded-tr-lg">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.dosage.map((row, i) => (
                <tr key={row.crop} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-4 py-3 text-gray-700">{row.crop}</td>
                  <td className="px-4 py-3 font-medium text-center" style={{ color: "var(--blue)" }}>{row.seed}</td>
                  <td className="px-4 py-3 font-medium text-center" style={{ color: "var(--blue)" }}>{row.foliar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* SDS Download */}
        <div
          className="rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          style={{ backgroundColor: "var(--navy)" }}
        >
          <div className="text-3xl">📄</div>
          <div className="flex-1">
            <p className="text-white font-semibold">{c.downloadSDS}</p>
            <p className="text-gray-400 text-sm mt-1">{c.sdsNote}</p>
          </div>
          <button
            disabled
            className="px-6 py-2.5 rounded font-bold text-sm opacity-50 cursor-not-allowed"
            style={{ backgroundColor: "var(--amber)", color: "var(--navy)" }}
          >
            PDF
          </button>
        </div>
      </div>
    </div>
  );
}
