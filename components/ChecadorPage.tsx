import { Check, FileDown, Smartphone, UserPlus } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WaLink from "@/components/WaLink";
import ChecadorPreventaForm from "@/components/ChecadorPreventaForm";
import { buildChecadorJsonLd } from "@/lib/checador";
import { getDict, type Locale } from "@/lib/i18n";

/**
 * /checador-obligatorio-2027 — PREVENTA del checador digital (registro
 * electrónico de jornada). El producto aún no existe: todo el texto, en
 * lib/i18n.ts (`checador`), va en futuro o neutro. Un solo <h1>.
 * Mismo esqueleto visual que /migracion (components/MigracionPage.tsx).
 */
const STEP_ICONS = [UserPlus, Smartphone, FileDown];

const h2 = "m-0 font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[34px]";
const ctaPrimary = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white no-underline";
const ctaOutline = "cta-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold no-underline";

export default function ChecadorPage({ lang = "es" }: { lang?: Locale }) {
  const d = getDict(lang).checador;
  const jsonLd = buildChecadorJsonLd(lang);
  const [, ...cols] = d.compareHead;

  return (
    <div lang={lang}>
      <Navbar lang={lang} />
      <main>
        {/* 1. Hero */}
        <section className="bg-hero">
          <div className="mx-auto max-w-[1240px] xl:max-w-[1520px] 2xl:max-w-[1680px] px-5 pb-16 pt-[150px] sm:px-10 sm:pt-[180px]">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-code text-[12px] uppercase tracking-[0.12em]" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} aria-hidden="true" />
              {d.eyebrow}
            </div>
            <h1 className="m-0 max-w-[900px] font-heading text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[52px]">{d.h1}</h1>
            <p className="m-0 mt-6 max-w-[680px] text-lg leading-[1.6] text-muted">{d.heroLead}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#apartar" className={ctaPrimary} style={{ background: "var(--accent)" }}>
                {d.ctaReserve} <span aria-hidden="true">→</span>
              </a>
              <WaLink context="checador" lang={lang} location="checador-hero" className={ctaOutline}>
                {d.ctaWa}
              </WaLink>
            </div>
          </div>
        </section>

        {/* 2. Qué dice la ley */}
        <section className="mx-auto max-w-[1100px] px-5 pt-[88px] sm:px-10">
          <h2 className={h2}>{d.lawTitle}</h2>
          <div className="mt-[42px] grid grid-cols-1 gap-[22px] md:grid-cols-3">
            {d.lawCards.map((card) => (
              <div key={card.title} className="svc-card rounded-2xl border border-line bg-white p-[28px]">
                <h3 className="m-0 font-heading text-[20px] font-semibold tracking-[-0.02em] text-ink">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-muted">{card.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-[860px] text-[13px] leading-[1.6] text-faint">{d.lawNote}</p>
        </section>

        {/* 3. Cómo va a funcionar */}
        <section className="mx-auto max-w-[1100px] px-5 pt-[88px] sm:px-10">
          <h2 className={h2}>{d.howTitle}</h2>
          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {d.howSteps.map((s, i) => {
              const Icon = STEP_ICONS[i] ?? Check;
              return (
                <li key={s.title} className="rounded-2xl border border-line bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white" style={{ background: "var(--accent)" }} aria-hidden="true">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="font-code text-[12px] uppercase tracking-[0.12em] text-faint">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="m-0 mt-4 font-heading text-[19px] font-semibold tracking-[-0.01em] text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.55] text-muted">{s.desc}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 4. Lo que incluirá */}
        <section className="mx-auto max-w-[920px] px-5 pt-[88px] sm:px-10">
          <h2 className={h2}>{d.featuresTitle}</h2>
          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {d.features.map((it) => (
              <li key={it} className="flex items-start gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] leading-[1.5] text-ink-2">
                <Check size={18} strokeWidth={2.5} className="mt-0.5 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
                {it}
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Comparativa: tabla en pantallas medianas, tarjetas apiladas en celular */}
        <section className="mx-auto max-w-[1000px] px-5 pt-[88px] sm:px-10">
          <h2 className={h2}>{d.compareTitle}</h2>

          <div className="mt-7 hidden md:block">
            <table className="w-full border-collapse text-left text-[14.5px]">
              <thead>
                <tr>
                  {d.compareHead.map((h, i) => (
                    <th
                      key={i}
                      scope="col"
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
                    <th scope="row" className="border-b border-line-soft py-3.5 pr-4 font-semibold text-ink">{r.feature}</th>
                    <td className="border-b border-line-soft px-3 py-3.5 text-muted">{r.clock}</td>
                    <td className="border-b border-line-soft px-3 py-3.5 text-muted">{r.paper}</td>
                    <td className="border-b border-line-soft px-3 py-3.5 font-semibold text-ink" style={{ background: "color-mix(in srgb, var(--accent) 8%, transparent)" }}>{r.neurovia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-7 flex flex-col gap-3 md:hidden">
            {d.compareRows.map((r) => (
              <div key={r.feature} className="rounded-2xl border border-line bg-white p-5">
                <div className="font-heading text-[18px] font-semibold text-ink">{r.feature}</div>
                <dl className="mt-3 flex flex-col gap-2 text-[14.5px]">
                  {[r.clock, r.paper].map((v, i) => (
                    <div key={i} className="flex justify-between gap-4">
                      <dt className="text-faint">{cols[i]}</dt>
                      <dd className="m-0 text-right text-muted">{v}</dd>
                    </div>
                  ))}
                  <div className="-mx-2 flex justify-between gap-4 rounded-lg px-2 py-1.5" style={{ background: "color-mix(in srgb, var(--accent) 8%, transparent)" }}>
                    <dt className="font-semibold" style={{ color: "var(--accent)" }}>{cols[2]}</dt>
                    <dd className="m-0 text-right font-semibold text-ink">{r.neurovia}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Precio fundador */}
        <section className="mx-auto max-w-[920px] px-5 pt-[88px] sm:px-10">
          <h2 className={h2}>{d.priceTitle}</h2>
          <div className="mt-7 rounded-3xl border-2 bg-white p-7 sm:p-10" style={{ borderColor: "var(--accent)" }}>
            <span className="inline-block rounded-full px-3 py-1 font-code text-[11.5px] uppercase tracking-[0.12em] text-white" style={{ background: "var(--accent)" }}>
              {d.priceBadge}
            </span>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-heading text-[56px] leading-none tracking-[-0.03em] text-ink sm:text-[68px]">{d.priceAmount}</span>
              <span className="text-[16px] font-semibold text-ink-2">{d.priceUnitShort}</span>
            </div>
            <p className="m-0 mt-2 text-[15px] font-semibold" style={{ color: "var(--accent)" }}>{d.priceFrozen}</p>
            <p className="m-0 mt-1 text-[14px] text-faint">{d.priceRegular}</p>
            <ul className="mt-6 flex flex-col gap-2.5">
              {d.priceIncludes.map((it) => (
                <li key={it} className="flex items-center gap-2.5 text-[15px] text-ink-2">
                  <Check size={18} strokeWidth={2.5} className="shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  {it}
                </li>
              ))}
            </ul>
            <p className="m-0 mt-6 text-[16px] leading-[1.6] text-muted">{d.priceText}</p>
            <a href="#apartar" className={`${ctaPrimary} mt-6`} style={{ background: "var(--accent)" }}>
              {d.ctaReserve} <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* 7. Formulario de preventa */}
        <section id="apartar" className="mx-auto max-w-[760px] scroll-mt-28 px-5 pt-[88px] sm:px-10">
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
            <h2 className={h2}>{d.formTitle}</h2>
            <p className="m-0 mt-3 text-[15.5px] leading-[1.6] text-muted">{d.formLead}</p>
            <div className="mt-7">
              <ChecadorPreventaForm lang={lang} />
            </div>
          </div>
        </section>

        {/* 8. Preguntas frecuentes */}
        <section className="mx-auto max-w-[820px] px-5 pb-[100px] pt-[88px] sm:px-10">
          <h2 className="m-0 font-heading text-[28px] font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[36px]">{d.faqTitle}</h2>
          <div className="mt-10 flex flex-col gap-7">
            {d.faq.map((f) => (
              <div key={f.q} className="border-b border-line-soft pb-7">
                <h3 className="m-0 font-heading text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-ink">{f.q}</h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-muted">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href="#apartar" className={ctaPrimary} style={{ background: "var(--accent)" }}>{d.ctaReserve}</a>
            <WaLink context="checador" lang={lang} location="checador-faq" className={ctaOutline}>{d.ctaWa}</WaLink>
          </div>
          <p className="mx-auto mt-10 max-w-[760px] text-center text-[12px] leading-[1.6] text-faint">{d.footnote}</p>
        </section>
      </main>
      <Footer lang={lang} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
