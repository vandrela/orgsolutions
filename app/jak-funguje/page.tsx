"use client";
import { useLang } from "@/context/LanguageContext";

const t = {
  cs: {
    title: "Jak funguje",
    subtitle: "Věda za LeoStim biostimulantem",
    whatTitle: "Co jsou huminové kyseliny?",
    what: "Huminové kyseliny jsou přirozené organické sloučeniny vznikající rozkladem organické hmoty — zejména leonarditu, hnědého uhlí a rašeliny. Jsou základní složkou zdravé půdy a klíčovým faktorem její produktivity. Huminové a fulvové kyseliny v LeoStim jsou extrahovány z leonarditu nejvyšší kvality a jsou v kapalné, biologicky přístupné formě.",
    howTitle: "Jak LeoStim působí v půdě",
    how: [
      {
        icon: "🔬",
        title: "Chelatace živin",
        desc: "Huminové kyseliny tvoří cheláty s kovy a minerály, čímž je přeměňují na formu přístupnou pro rostliny. Minerály, které by jinak zůstaly v půdě nevyužity, jsou rostlině zpřístupněny.",
      },
      {
        icon: "🌱",
        title: "Stimulace kořenů",
        desc: "Fulvové kyseliny stimulují syntézu auxinů — rostlinných hormonů podporujících růst. Výsledkem je hustší a hlubší kořenový systém s větší absorpční plochou.",
      },
      {
        icon: "💧",
        title: "Zadržování vody",
        desc: "Huminové kyseliny zlepšují strukturu půdy a její kapacitu pro zadržování vody. Snižují stres způsobený suchem a snižují spotřebu závlahové vody.",
      },
      {
        icon: "🦠",
        title: "Podpora mikrobiálního života",
        desc: "Polysacharidy v LeoStim slouží jako zdroj energie pro půdní mikroorganismy. Zdravý mikrobiom urychluje cykly živin a potlačuje patogeny.",
      },
      {
        icon: "🛡️",
        title: "Obranyschopnost rostlin",
        desc: "Křemík a huminové kyseliny posilují buněčné stěny rostlin, zvyšují odolnost vůči plísním, škůdcům a teplotním výkyvům.",
      },
      {
        icon: "♻️",
        title: "Obnova půdní úrodnosti",
        desc: "Pravidelná aplikace LeoStim doplňuje organický uhlík v degradované půdě, obnovuje strukturu a dlouhodobě zvyšuje její produktivitu.",
      },
    ],
    compTitle: "LeoStim vs. ošetřená půda bez biostimulantu",
    compTable: [
      { metric: "Délka kořenového systému", without: "Průměrná", with: "O 30–50 % vyšší" },
      { metric: "Příjem živin", without: "Omezený", with: "Výrazně zlepšený" },
      { metric: "Odolnost vůči suchu", without: "Nízká", with: "Zvýšená" },
      { metric: "Aktivita mikrobioty", without: "Snížená", with: "Obnovená" },
      { metric: "Závislost na pesticidech", without: "Vysoká", with: "Snížená" },
    ],
    colWithout: "Bez LeoStim",
    colWith: "S LeoStim",
    droneTitle: "Dronová kompatibilita",
    droneText:
      "LeoStim je jedním z mála kapalných biostimulantek certifikovaných pro dronovou aplikaci. Díky 100% rozpustnosti a kapalné formě je ideální pro UAS (drony) — zředění min. 1:1 s vodou zajišťuje optimální rozprašování bez ucpání trysek.",
  },
  en: {
    title: "How it works",
    subtitle: "The science behind LeoStim biostimulant",
    whatTitle: "What are humic acids?",
    what: "Humic acids are natural organic compounds formed by the decomposition of organic matter — primarily leonardite, brown coal and peat. They are the core component of healthy soil and a key factor in its productivity. The humic and fulvic acids in LeoStim are extracted from premium-grade leonardite in liquid, bioavailable form.",
    howTitle: "How LeoStim works in soil",
    how: [
      {
        icon: "🔬",
        title: "Nutrient chelation",
        desc: "Humic acids chelate metals and minerals, converting them into plant-available forms. Minerals that would otherwise remain locked in the soil become accessible to the plant.",
      },
      {
        icon: "🌱",
        title: "Root stimulation",
        desc: "Fulvic acids stimulate auxin synthesis — plant hormones that drive growth. The result is a denser, deeper root system with greater absorptive surface area.",
      },
      {
        icon: "💧",
        title: "Water retention",
        desc: "Humic acids improve soil structure and water-holding capacity. They reduce drought stress and lower irrigation water consumption.",
      },
      {
        icon: "🦠",
        title: "Microbial support",
        desc: "Polysaccharides in LeoStim serve as energy sources for soil microorganisms. A healthy microbiome accelerates nutrient cycling and suppresses pathogens.",
      },
      {
        icon: "🛡️",
        title: "Plant defence",
        desc: "Silicon and humic acids strengthen plant cell walls, increasing resistance to fungi, pests and temperature extremes.",
      },
      {
        icon: "♻️",
        title: "Soil fertility restoration",
        desc: "Regular LeoStim application replenishes organic carbon in degraded soils, restores structure and increases long-term productivity.",
      },
    ],
    compTitle: "LeoStim vs. untreated soil",
    compTable: [
      { metric: "Root system length", without: "Average", with: "30–50% greater" },
      { metric: "Nutrient uptake", without: "Limited", with: "Significantly improved" },
      { metric: "Drought resistance", without: "Low", with: "Enhanced" },
      { metric: "Microbiome activity", without: "Reduced", with: "Restored" },
      { metric: "Pesticide dependency", without: "High", with: "Reduced" },
    ],
    colWithout: "Without LeoStim",
    colWith: "With LeoStim",
    droneTitle: "Drone compatibility",
    droneText:
      "LeoStim is one of the few liquid biostimulants compatible with drone (UAS) application. Thanks to 100% solubility and liquid formulation, it is ideal for aerial spraying — dilution of min 1:1 with water ensures optimal atomisation without nozzle clogging.",
  },
  uk: {
    title: "Як це працює",
    subtitle: "Наука за біостимулятором LeoStim",
    whatTitle: "Що таке гумінові кислоти?",
    what: "Гумінові кислоти — це природні органічні сполуки, що утворюються в результаті розкладання органічної речовини, зокрема леонардиту, бурого вугілля та торфу. Вони є основним компонентом здорового ґрунту та ключовим чинником його продуктивності. Гумінові та фульвові кислоти в LeoStim екстраговані з леонардиту преміальної якості у рідкій біодоступній формі.",
    howTitle: "Як LeoStim діє в ґрунті",
    how: [
      {
        icon: "🔬",
        title: "Хелатування поживних речовин",
        desc: "Гумінові кислоти утворюють хелати з металами та мінералами, переводячи їх у форму, доступну для рослин. Мінерали, які інакше залишалися б недоступними в ґрунті, стають засвоюваними рослиною.",
      },
      {
        icon: "🌱",
        title: "Стимуляція коренів",
        desc: "Фульвові кислоти стимулюють синтез ауксинів — рослинних гормонів росту. Результат — густіша та глибша коренева система з більшою поглинальною поверхнею.",
      },
      {
        icon: "💧",
        title: "Утримання вологи",
        desc: "Гумінові кислоти покращують структуру ґрунту та його водоутримувальну здатність. Зменшують стрес від посухи та знижують витрати поливної води.",
      },
      {
        icon: "🦠",
        title: "Підтримка мікробіому",
        desc: "Полісахариди в LeoStim є джерелом енергії для ґрунтових мікроорганізмів. Здоровий мікробіом прискорює цикли поживних речовин та пригнічує патогени.",
      },
      {
        icon: "🛡️",
        title: "Захист рослин",
        desc: "Кремній та гумінові кислоти зміцнюють клітинні стінки рослин, підвищуючи стійкість до грибків, шкідників та температурних перепадів.",
      },
      {
        icon: "♻️",
        title: "Відновлення родючості ґрунту",
        desc: "Регулярне застосування LeoStim поповнює органічний вуглець у деградованих ґрунтах, відновлює структуру та довгостроково підвищує продуктивність.",
      },
    ],
    compTitle: "LeoStim проти необробленого ґрунту",
    compTable: [
      { metric: "Довжина кореневої системи", without: "Середня", with: "На 30–50 % більша" },
      { metric: "Засвоєння поживних речовин", without: "Обмежене", with: "Суттєво покращене" },
      { metric: "Стійкість до посухи", without: "Низька", with: "Підвищена" },
      { metric: "Активність мікробіому", without: "Знижена", with: "Відновлена" },
      { metric: "Залежність від пестицидів", without: "Висока", with: "Знижена" },
    ],
    colWithout: "Без LeoStim",
    colWith: "З LeoStim",
    droneTitle: "Сумісність з дронами",
    droneText:
      "LeoStim — один із небагатьох рідких біостимуляторів, сумісних із застосуванням дронами (БпЛА). Завдяки 100% розчинності та рідкій формулі він ідеально підходить для авіаційного обприскування — розведення мін. 1:1 з водою забезпечує оптимальне розпилення без засмічення форсунок.",
  },
};

export default function JakFungujePage() {
  const { lang } = useLang();
  const c = t[lang];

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* What are humic acids */}
        <section className="bg-white rounded-xl shadow-sm p-8 max-w-3xl">
          <h2
            className="text-2xl font-black mb-4"
            style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            {c.whatTitle}
          </h2>
          <p className="text-gray-700 leading-relaxed">{c.what}</p>
        </section>

        {/* Mechanism grid */}
        <section>
          <h2
            className="text-2xl font-black mb-8"
            style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            {c.howTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.how.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 border-l-4 shadow-sm"
                style={{ borderColor: "var(--teal)" }}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3
                  className="font-black text-base mb-2"
                  style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison table */}
        <section className="bg-white rounded-xl shadow-sm p-6 overflow-x-auto">
          <h2
            className="text-2xl font-black mb-6"
            style={{ color: "var(--navy)", fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
          >
            {c.compTitle}
          </h2>
          <table className="w-full text-sm min-w-[400px]">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 text-gray-500 font-semibold w-1/2"></th>
                <th
                  className="text-center py-3 px-4 font-bold rounded-tl"
                  style={{ backgroundColor: "#f3f4f6", color: "var(--muted)" }}
                >
                  {c.colWithout}
                </th>
                <th
                  className="text-center py-3 px-4 font-bold rounded-tr text-white"
                  style={{ backgroundColor: "var(--blue)" }}
                >
                  {c.colWith}
                </th>
              </tr>
            </thead>
            <tbody>
              {c.compTable.map((row, i) => (
                <tr key={row.metric} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="py-3 px-4 font-medium text-gray-700">{row.metric}</td>
                  <td className="py-3 px-4 text-center text-gray-500">{row.without}</td>
                  <td className="py-3 px-4 text-center font-semibold" style={{ color: "var(--blue)" }}>
                    {row.with}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Drone highlight */}
        <section
          className="rounded-xl p-8 flex flex-col sm:flex-row gap-6 items-start"
          style={{ backgroundColor: "var(--navy)" }}
        >
          <div className="text-5xl">🚁</div>
          <div>
            <h2
              className="text-xl font-black text-white mb-3"
              style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif" }}
            >
              {c.droneTitle}
            </h2>
            <p className="text-gray-300 leading-relaxed">{c.droneText}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
