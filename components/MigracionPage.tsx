import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WaLink from "@/components/WaLink";
import PricingPlans from "@/components/PricingPlans";
import { getMigracion, buildMigracionJsonLd } from "@/lib/migracionContent";
import { localeBase, type Locale } from "@/lib/i18n";

/**
 * /migracion — migra de Aspel, CONTPAQi o Excel. Un solo <h1>. Reutiliza
 * PricingPlans (lib/pricing.ts). Marcas de terceros solo en texto, sin logos.
 */
export default function MigracionPage({ lang = "es" }: { lang?: Locale }) {
  const d = getMigracion(lang);
  const base = localeBase(lang);
  const jsonLd = buildMigracionJsonLd(lang);

  return (
    <div lang={lang}>
      <Navbar lang={lang} />
      <main>
        {/* Hero */}
        <section className="bg-hero">
          <div className="mx-auto max-w-[1240px] xl:max-w-[1520px] 2xl:max-w-[1680px] px-5 pb-16 pt-[150px] sm:px-10 sm:pt-[180px]">
            <div className="mb-[18px] font-code text-[13px] uppercase tracking-[0.12em]" style={{ color: "var(--accent)" }}>{d.eyebrow}</div>
            <h1 className="m-0 max-w-[900px] font-heading text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[52px]">{d.h1}</h1>
            <p className="m-0 mt-6 max-w-[680px] text-lg leading-[1.6] text-muted">{d.heroLead}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={`${base}/diagnostico`} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white no-underline" style={{ background: "var(--accent)" }}>
                {d.ctaDiag} <span aria-hidden="true">→</span>
              </a>
              <WaLink context="migracion" lang={lang} location="migracion-hero" className="cta-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold no-underline">
                {d.ctaWa}
              </WaLink>
            </div>
          </div>
        </section>

        {/* Migrar o conectar */}
        <section className="mx-auto max-w-[920px] px-5 pt-[88px] sm:px-10">
          <h2 className="m-0 font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[34px]">{d.chooseTitle}</h2>
          <div className="mt-[42px] grid grid-cols-1 gap-[22px] md:grid-cols-2">
            {d.choose.map((card) => (
              <div key={card.title} className="svc-card rounded-2xl border border-line bg-white p-[32px]">
                <h3 className="m-0 font-heading text-[20px] font-semibold tracking-[-0.02em] text-ink">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-muted">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Qué migramos */}
        <section className="mx-auto max-w-[920px] px-5 pt-[88px] sm:px-10">
          <h2 className="m-0 font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[34px]">{d.whatTitle}</h2>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {d.whatItems.map((it) => (
              <li key={it} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[15px] font-medium text-ink-2">
                <span aria-hidden="true" style={{ color: "var(--accent)" }}>✓</span>{it}
              </li>
            ))}
          </ul>
        </section>

        {/* Desde dónde */}
        <section className="mx-auto max-w-[1000px] px-5 pt-[88px] sm:px-10">
          <h2 className="m-0 font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[34px]">{d.fromTitle}</h2>
          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {d.fromCards.map((card) =>
              card.href ? (
                <a key={card.title} href={`${base}${card.href}`} className="svc-card rounded-2xl border border-line bg-white p-5 no-underline">
                  <div className="font-heading text-[17px] font-semibold text-ink">{card.title}</div>
                  <div className="mt-1 text-[13.5px]" style={{ color: "var(--accent)" }}>{card.desc} →</div>
                </a>
              ) : (
                <div key={card.title} className="rounded-2xl border border-line bg-white p-5">
                  <div className="font-heading text-[17px] font-semibold text-ink">{card.title}</div>
                  {card.desc && <div className="mt-1 text-[13.5px] text-faint">{card.desc}</div>}
                </div>
              )
            )}
          </div>
          <p className="mt-5 text-[14px] text-faint">{d.fromNote}</p>
        </section>

        {/* Cómo lo hacemos */}
        <section className="mx-auto max-w-[920px] px-5 pt-[88px] sm:px-10">
          <h2 className="m-0 font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[34px]">{d.howTitle}</h2>
          <ol className="mt-8 flex flex-col gap-4">
            {d.howSteps.map((s, i) => (
              <li key={s.title} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-heading text-[16px] font-bold text-white" style={{ background: "var(--accent)" }}>{i + 1}</span>
                <div>
                  <h3 className="m-0 font-heading text-[17px] font-semibold tracking-[-0.01em] text-ink">{s.title}</h3>
                  <p className="mt-1 text-[14.5px] leading-[1.55] text-muted">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-heading text-[20px] font-bold tracking-[-0.02em]" style={{ color: "var(--accent)" }}>{d.howHighlight}</p>
        </section>

        {/*
          Prueba antes de decidir — PENDIENTE de que Jesús lo confirme (brief 2.6).
          Deja esta sección comentada hasta la confirmación.
          <section className="mx-auto max-w-[820px] px-5 pt-[88px] sm:px-10">
            <h2>Prueba antes de decidir</h2>
            <p>Te mostramos tu sistema funcionando con una muestra de tus propios datos antes del arranque.</p>
          </section>
        */}

        {/* Comparativa */}
        <section className="mx-auto max-w-[920px] px-5 pt-[88px] sm:px-10">
          <h2 className="m-0 font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[34px]">{d.compareTitle}</h2>
          <div className="mt-7 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[14.5px]">
              <thead>
                <tr>
                  {d.compareHead.map((h, i) => (
                    <th
                      key={i}
                      className={`border-b py-3 ${i === 0 ? "pr-4 font-semibold text-faint" : "px-3 font-semibold"} ${i === 3 ? "text-white" : "text-ink-2"}`}
                      style={i === 3 ? { background: "var(--accent)", borderColor: "var(--accent)" } : { borderColor: "var(--line, #e5e9ef)" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {d.compareRows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <td className="border-b border-line-soft py-3.5 pr-4 font-semibold text-ink">{r.feature}</td>
                    <td className="border-b border-line-soft px-3 py-3.5 text-muted">{r.excel}</td>
                    <td className="border-b border-line-soft px-3 py-3.5 text-muted">{r.aspel}</td>
                    <td className="border-b border-line-soft px-3 py-3.5 font-semibold text-ink" style={{ background: "color-mix(in srgb, var(--accent) 8%, transparent)" }}>{r.neurovia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Tiempo y precio */}
        <section className="mx-auto max-w-[1100px] px-5 pt-[88px] sm:px-10">
          <h2 className="m-0 font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[34px]">{d.priceTitle}</h2>
          <p className="mt-4 max-w-[760px] text-[16px] leading-[1.6] text-muted">{d.priceLead}</p>
        </section>
        <PricingPlans lang={lang} waContext="migracion" ctaLabel={d.ctaWa} />

        {/* FAQ */}
        <section className="mx-auto max-w-[820px] px-5 pt-[88px] sm:px-10">
          <h2 className="m-0 font-heading text-[28px] font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[36px]">{d.faqTitle}</h2>
          <div className="mt-10 flex flex-col gap-7">
            {d.faq.map((f) => (
              <div key={f.q} className="border-b border-line-soft pb-7">
                <h3 className="m-0 font-heading text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-ink">{f.q}</h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cierre */}
        <section className="mx-auto max-w-[920px] px-5 pt-[88px] sm:px-10">
          <div className="rounded-2xl border border-line bg-white p-8 text-center sm:p-12">
            <h2 className="m-0 font-heading text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[36px]">{d.closeTitle}</h2>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a href={`${base}/diagnostico`} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white no-underline" style={{ background: "var(--accent)" }}>{d.ctaDiag}</a>
              <WaLink context="migracion" lang={lang} location="migracion-cierre" className="cta-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold no-underline">{d.ctaWa}</WaLink>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-[760px] text-center text-[12px] leading-[1.6] text-faint">{d.footnote}</p>
        </section>

        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
