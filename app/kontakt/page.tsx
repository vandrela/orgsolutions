"use client";
import { useState } from "react";
import { useLang } from "@/context/LanguageContext";

const t = {
  cs: {
    title: "Kontakt",
    subtitle: "Spojte se s námi",
    formTitle: "Napište nám",
    name: "Jméno a příjmení",
    company: "Společnost / Farma",
    email: "E-mail",
    message: "Zpráva",
    messagePlaceholder: "Váš dotaz, zájem o produkt nebo objednávku...",
    send: "Odeslat zprávu",
    sending: "Odesílám...",
    successTitle: "Zpráva odeslána!",
    successText: "Děkujeme za váš zájem o LeoStim. Brzy se vám ozveme.",
    infoTitle: "Kontaktní údaje",
    distributionTitle: "Distribuce",
    distributionText: "Vyrobeno na Ukrajině · Distribuováno v České republice a EU",
    required: "Povinné pole",
    namePlaceholder: "Jan Novák",
    companyPlaceholder: "Zemědělský podnik s.r.o.",
    emailPlaceholder: "jan.novak@example.cz",
  },
  en: {
    title: "Contact",
    subtitle: "Get in touch",
    formTitle: "Send us a message",
    name: "Full name",
    company: "Company / Farm",
    email: "Email",
    message: "Message",
    messagePlaceholder: "Your enquiry, product interest or order request...",
    send: "Send message",
    sending: "Sending...",
    successTitle: "Message sent!",
    successText: "Thank you for your interest in LeoStim. We will get back to you shortly.",
    infoTitle: "Contact details",
    distributionTitle: "Distribution",
    distributionText: "Made in Ukraine · Distributed in Czech Republic & EU",
    required: "Required",
    namePlaceholder: "John Smith",
    companyPlaceholder: "Farm Ltd.",
    emailPlaceholder: "john@example.com",
  },
  uk: {
    title: "Контакт",
    subtitle: "Зв'яжіться з нами",
    formTitle: "Написати нам",
    name: "Ім'я та прізвище",
    company: "Компанія / Господарство",
    email: "Ел. пошта",
    message: "Повідомлення",
    messagePlaceholder: "Ваш запит, інтерес до продукту або замовлення...",
    send: "Надіслати повідомлення",
    sending: "Надсилаю...",
    successTitle: "Повідомлення надіслано!",
    successText: "Дякуємо за інтерес до LeoStim. Ми зв'яжемося з вами найближчим часом.",
    infoTitle: "Контактна інформація",
    distributionTitle: "Дистрибуція",
    distributionText: "Виготовлено в Україні · Поширюється в ЧР та ЄС",
    required: "Обов'язкове поле",
    namePlaceholder: "Іван Петренко",
    companyPlaceholder: "Агрофірма ТОВ",
    emailPlaceholder: "ivan@example.ua",
  },
};

export default function KontaktPage() {
  const { lang } = useLang();
  const c = t[lang];
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    // Simulate async send — replace with real API call
    await new Promise((r) => setTimeout(r, 1000));
    setSending(false);
    setSent(true);
  }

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2
              className="text-xl font-black mb-6"
              style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              {c.formTitle}
            </h2>

            {sent ? (
              <div
                className="rounded-lg p-6 text-center"
                style={{ backgroundColor: "var(--bg)" }}
              >
                <div className="text-4xl mb-3">✅</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: "var(--navy)" }}>{c.successTitle}</h3>
                <p className="text-gray-600 text-sm">{c.successText}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {c.name} <span style={{ color: "var(--amber)" }}>*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={c.namePlaceholder}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                    style={{ "--tw-ring-color": "var(--blue)" } as React.CSSProperties}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{c.company}</label>
                  <input
                    type="text"
                    placeholder={c.companyPlaceholder}
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {c.email} <span style={{ color: "var(--amber)" }}>*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder={c.emailPlaceholder}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    {c.message} <span style={{ color: "var(--amber)" }}>*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder={c.messagePlaceholder}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3 rounded-lg font-bold text-sm tracking-wide transition-opacity hover:opacity-90 disabled:opacity-60"
                  style={{ backgroundColor: "var(--amber)", color: "var(--navy)" }}
                >
                  {sending ? c.sending : c.send}
                </button>
              </form>
            )}
          </div>

          {/* Info panel */}
          <div className="space-y-6">
            <div
              className="rounded-xl p-6"
              style={{ backgroundColor: "var(--navy)" }}
            >
              <h2
                className="text-lg font-black text-white mb-4"
                style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                {c.infoTitle}
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-xl">📧</span>
                  <a href="mailto:orgleosolutions@info.cz" className="text-gray-200 hover:text-white text-sm">
                    orgleosolutions@info.cz
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">🌐</span>
                  <span className="text-gray-200 text-sm">orgleosolutions.cz</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">🏢</span>
                  <span className="text-gray-200 text-sm">Organic Leonardite Solutions</span>
                </div>
              </div>
            </div>

            <div
              className="rounded-xl p-6 border-l-4"
              style={{ backgroundColor: "white", borderColor: "var(--amber)" }}
            >
              <h3
                className="font-black text-base mb-2"
                style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
              >
                {c.distributionTitle}
              </h3>
              <p className="text-sm text-gray-600">{c.distributionText}</p>
            </div>

            {/* Product highlight */}
            <div
              className="rounded-xl p-6"
              style={{ backgroundColor: "var(--bg)" }}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">📦</div>
                <div>
                  <p className="font-bold text-sm" style={{ color: "var(--navy)" }}>LeoStim 10L HDPE</p>
                  <p className="text-xs text-gray-500 mt-1">EAN-13: 08594235170000</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
