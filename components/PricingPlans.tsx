import WaLink from "@/components/WaLink";
import { getPricing } from "@/lib/pricing";
import type { WaContext } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

/**
 * Bloque de precios reutilizable (3 planes + pago único + condiciones).
 * Fuente única: lib/pricing.ts. Lo usan /alternativa-a-monday y /migracion.
 */
export default function PricingPlans({
  lang = "es",
  waContext = "monday",
  ctaLabel,
}: {
  lang?: Locale;
  waContext?: WaContext;
  ctaLabel: string;
}) {
  const p = getPricing(lang);

  return (
    <section className="mx-auto max-w-[1100px] px-5 pt-[88px] sm:px-10">
      <h2 className="m-0 max-w-[760px] font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[34px]">
        {p.tiersTitle}
      </h2>
      <p className="mt-4 max-w-[760px] text-[16px] leading-[1.6] text-muted">{p.tiersLead}</p>
      <div className="mt-[48px] grid grid-cols-1 gap-[22px] md:grid-cols-3">
        {p.tiers.map((t) => (
          <div
            key={t.id}
            className={`relative rounded-2xl bg-white p-[30px] ${t.highlight ? "shadow-xl" : "svc-card border border-line"}`}
            style={t.highlight ? { border: "2px solid var(--accent)" } : undefined}
          >
            {t.badge && (
              <div
                className="absolute -top-3 left-6 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
                style={{ background: "var(--accent)" }}
              >
                {t.badge}
              </div>
            )}
            <div className="font-code text-[12px] uppercase tracking-[0.12em]" style={{ color: "var(--accent)" }}>{t.tag}</div>
            <p className="mt-2 font-heading text-ink">
              <span className="text-[34px] font-bold leading-none">{t.price}</span>
              <span className="text-[14px] font-normal text-faint"> {t.priceSuffix}</span>
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14.5px] leading-[1.5] text-ink-2">
                  <span className="mt-0.5 font-semibold" style={{ color: "var(--accent)" }} aria-hidden="true">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <WaLink
              context={waContext}
              lang={lang}
              location={`plan-${t.id}`}
              className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold no-underline ${t.highlight ? "" : "cta-outline"}`}
              style={t.highlight ? { background: "var(--accent)", color: "#fff" } : undefined}
            >
              {ctaLabel}
            </WaLink>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[13px] leading-[1.6] text-faint">{p.tiersFootnote}</p>

      <div className="mt-8 grid grid-cols-1 gap-[22px] md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface-2 p-[30px]">
          <h3 className="m-0 font-heading text-[19px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink">{p.oneTimeTitle}</h3>
          <p className="mt-2 font-heading text-[22px] font-bold text-ink">{p.oneTimePrice}</p>
          <p className="mt-3 text-[15px] leading-[1.6] text-muted">{p.oneTimeDesc}</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-[30px]">
          <h3 className="m-0 font-heading text-[19px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink">{p.termsTitle}</h3>
          <ul className="mt-3 flex flex-col gap-2.5">
            {p.terms.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-ink-2">
                <span className="mt-0.5 font-semibold" style={{ color: "var(--accent)" }} aria-hidden="true">•</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
