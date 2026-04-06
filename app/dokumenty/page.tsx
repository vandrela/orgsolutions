"use client";
import { useLang } from "@/context/LanguageContext";

const t = {
  cs: {
    title: "Dokumenty",
    subtitle: "Bezpečnostní listy a regulatorní dokumentace",
    sdsTitle: "Bezpečnostní list (SDS)",
    sdsDesc:
      "Bezpečnostní list pro LeoStim je v přípravě ve spolupráci s právním a chemickým poradcem. Dokument bude dostupný ke stažení po dokončení procesu registrace.",
    sdsPending: "V přípravě",
    ufiTitle: "UFI kód (Unique Formula Identifier)",
    ufiDesc:
      "UFI kód je v procesu registrace na ECHA (Evropská agentura pro chemické látky). Po dokončení registrace bude zobrazen zde a uveden na etiketě produktu.",
    ufiPending: "Registrace probíhá — ECHA",
    ghsTitle: "GHS piktogramy a H/P věty",
    ghsDesc:
      "GHS klasifikace, výstražné věty (H-věty) a pokyny pro bezpečné zacházení (P-věty) budou doplněny po finalizaci bezpečnostního listu.",
    ghsPending: "Čeká na SDS",
    reachTitle: "REACH & CLP soulad",
    reachDesc:
      "LeoStim splňuje požadavky nařízení REACH (ES) č. 1907/2006 a nařízení CLP (ES) č. 1272/2008 platných v Evropské unii.",
    reachStatus: "EU Compliant",
    notifyTitle: "Upozornit mě při dostupnosti",
    notifyDesc:
      "Chcete být informováni, jakmile bude bezpečnostní list dostupný ke stažení?",
    notifyBtn: "Kontaktujte nás",
    legalNote:
      "Veškerá dokumentace je připravována v souladu s platnými předpisy EU. Informace budou průběžně aktualizovány.",
  },
  en: {
    title: "Documents",
    subtitle: "Safety data sheets and regulatory documentation",
    sdsTitle: "Safety Data Sheet (SDS)",
    sdsDesc:
      "The Safety Data Sheet for LeoStim is being prepared in cooperation with a legal and chemical consultant. The document will be available for download once the registration process is complete.",
    sdsPending: "In preparation",
    ufiTitle: "UFI Code (Unique Formula Identifier)",
    ufiDesc:
      "The UFI code is being registered with ECHA (European Chemicals Agency). Once registration is complete, it will be displayed here and printed on the product label.",
    ufiPending: "Registration in progress — ECHA",
    ghsTitle: "GHS pictograms & H/P statements",
    ghsDesc:
      "GHS classification, hazard statements (H-statements) and precautionary statements (P-statements) will be added after the Safety Data Sheet is finalised.",
    ghsPending: "Pending SDS",
    reachTitle: "REACH & CLP compliance",
    reachDesc:
      "LeoStim complies with the requirements of REACH Regulation (EC) No 1907/2006 and CLP Regulation (EC) No 1272/2008 applicable in the European Union.",
    reachStatus: "EU Compliant",
    notifyTitle: "Notify me when available",
    notifyDesc:
      "Would you like to be notified as soon as the safety data sheet is available for download?",
    notifyBtn: "Contact us",
    legalNote:
      "All documentation is being prepared in compliance with applicable EU regulations. Information will be updated as it becomes available.",
  },
  uk: {
    title: "Документи",
    subtitle: "Паспорти безпеки та регуляторна документація",
    sdsTitle: "Паспорт безпеки (SDS)",
    sdsDesc:
      "Паспорт безпеки для LeoStim готується у співпраці з юридичним та хімічним консультантом. Документ буде доступний для завантаження після завершення процесу реєстрації.",
    sdsPending: "Готується",
    ufiTitle: "Код UFI (Унікальний ідентифікатор формули)",
    ufiDesc:
      "Код UFI перебуває в процесі реєстрації в ECHA (Європейське агентство з хімічних речовин). Після завершення реєстрації він буде відображений тут та нанесений на етикетку продукту.",
    ufiPending: "Реєстрація триває — ECHA",
    ghsTitle: "Піктограми GHS та фрази H/P",
    ghsDesc:
      "Класифікація GHS, попереджувальні фрази (H-фрази) та застереження безпеки (P-фрази) будуть додані після фіналізації паспорта безпеки.",
    ghsPending: "Очікує SDS",
    reachTitle: "Відповідність REACH та CLP",
    reachDesc:
      "LeoStim відповідає вимогам Регламенту REACH (ЄС) № 1907/2006 та Регламенту CLP (ЄС) № 1272/2008, що діють у Європейському Союзі.",
    reachStatus: "Відповідає вимогам ЄС",
    notifyTitle: "Повідомити мене про наявність",
    notifyDesc:
      "Бажаєте отримати сповіщення, щойно паспорт безпеки стане доступним для завантаження?",
    notifyBtn: "Зв'яжіться з нами",
    legalNote:
      "Вся документація готується відповідно до чинного законодавства ЄС. Інформація оновлюватиметься в міру надходження.",
  },
};

type BadgeVariant = "pending" | "progress" | "compliant";

function StatusBadge({ variant, label }: { variant: BadgeVariant; label: string }) {
  const styles: Record<BadgeVariant, { bg: string; text: string; dot: string }> = {
    pending: { bg: "#FFF3CD", text: "#856404", dot: "#C47A15" },
    progress: { bg: "#D1ECF1", text: "#0C5460", dot: "#0D7C8C" },
    compliant: { bg: "#D4EDDA", text: "#155724", dot: "#28a745" },
  };
  const s = styles[variant];
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
      style={{ backgroundColor: s.bg, color: s.text }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.dot }} />
      {label}
    </span>
  );
}

export default function DokumentyPage() {
  const { lang } = useLang();
  const c = t[lang];

  const docs = [
    {
      icon: "📄",
      title: c.sdsTitle,
      desc: c.sdsDesc,
      badge: <StatusBadge variant="pending" label={c.sdsPending} />,
      action: null,
    },
    {
      icon: "🔢",
      title: c.ufiTitle,
      desc: c.ufiDesc,
      badge: <StatusBadge variant="progress" label={c.ufiPending} />,
      action: null,
    },
    {
      icon: "⚠️",
      title: c.ghsTitle,
      desc: c.ghsDesc,
      badge: <StatusBadge variant="pending" label={c.ghsPending} />,
      action: null,
    },
    {
      icon: "🇪🇺",
      title: c.reachTitle,
      desc: c.reachDesc,
      badge: <StatusBadge variant="compliant" label={c.reachStatus} />,
      action: null,
    },
  ];

  return (
    <div style={{ backgroundColor: "var(--bg)" }} className="min-h-screen">
      {/* Header */}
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        {docs.map((doc) => (
          <div key={doc.title} className="bg-white rounded-xl shadow-sm p-6 flex gap-5">
            <div className="text-3xl shrink-0 mt-0.5">{doc.icon}</div>
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                <h2
                  className="text-lg font-black"
                  style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  {doc.title}
                </h2>
                {doc.badge}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{doc.desc}</p>
            </div>
          </div>
        ))}

        {/* Notify CTA */}
        <div
          className="rounded-xl p-8 text-center"
          style={{ backgroundColor: "var(--navy)" }}
        >
          <h3
            className="text-xl font-black text-white mb-2"
            style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            {c.notifyTitle}
          </h3>
          <p className="text-gray-400 text-sm mb-5">{c.notifyDesc}</p>
          <a
            href="/kontakt"
            className="inline-block px-8 py-3 rounded font-bold text-sm"
            style={{ backgroundColor: "var(--amber)", color: "var(--navy)" }}
          >
            {c.notifyBtn}
          </a>
        </div>

        <p className="text-xs text-gray-400 text-center">{c.legalNote}</p>
      </div>
    </div>
  );
}
