"use client";

import { useEffect, useState, type FormEvent } from "react";
import { captureAttribution, getAttribution } from "@/lib/leadTracking";
import { trackFormLead } from "@/lib/analytics";
import { getDict, type Locale } from "@/lib/i18n";

/**
 * Formulario de PREVENTA del checador 2027. Mismo mecanismo que el resto del
 * sitio: POST a /api/lead (validación + honeypot + límite por IP en el
 * servidor, entrega por Telegram/correo) y, si sale bien, trackFormLead con el
 * mismo eventId que recibe el servidor (deduplicación con la Conversions API).
 *
 * A diferencia de LeadForm no navega a /gracias: muestra el aviso aquí mismo,
 * como el desbloqueo de /diagnostico, para no disparar el lead dos veces.
 */
export default function ChecadorPreventaForm({ lang = "es" }: { lang?: Locale }) {
  const t = getDict(lang).checador.form;
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(captureAttribution, []);

  const field =
    "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink outline-none transition-colors placeholder:text-faint focus:border-[var(--accent)]";
  const label = "block text-[13px] font-semibold text-ink";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setError("");

    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/\D/g, "");
    const employees = String(data.get("employees") ?? "");
    const city = String(data.get("city") ?? "").trim();
    const consent = data.get("consent") === "on";

    if (name.length < 2) return setError(t.errName);
    if (company.length < 2) return setError(t.errCompany);
    if (!/^[1-9]\d{9}$/.test(phone)) return setError(t.errPhone);
    if (!employees) return setError(t.errEmployees);
    if (city.length < 2) return setError(t.errCity);
    if (!consent) return setError(t.errConsent);

    setSending(true);
    const eventId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          company,
          need: "checador",
          message: `${t.leadIntro}\n${t.leadEmployees}: ${employees}\n${t.leadCity}: ${city}`,
          consent,
          website: String(data.get("website") ?? ""), // honeypot
          source: "form",
          eventId,
          page: window.location.pathname,
          attribution: getAttribution(),
        }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (!res.ok || !json?.ok) throw new Error(String(res.status));
      trackFormLead("checador_preventa", eventId);
      setDone(true);
    } catch {
      setError(t.errSend);
      setSending(false);
    }
  }

  if (done) {
    return (
      <div role="status" aria-live="polite" className="rounded-2xl px-6 py-8 text-center" style={{ background: "var(--accent-soft)" }}>
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-[22px] text-white" style={{ background: "var(--accent)" }} aria-hidden="true">
          ✓
        </div>
        <p className="m-0 mt-4 text-[17px] font-semibold leading-[1.5] text-ink">{t.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="text-left">
      {/* honeypot: invisible para personas, tentador para bots */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          No llenar este campo
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="ck-name">{t.name} *</label>
          <input id="ck-name" name="name" required autoComplete="name" placeholder={t.namePh} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="ck-company">{t.company} *</label>
          <input id="ck-company" name="company" required autoComplete="organization" placeholder={t.companyPh} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="ck-phone">{t.phone} *</label>
          <input id="ck-phone" name="phone" required inputMode="tel" autoComplete="tel-national" maxLength={20} placeholder={t.phonePh} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="ck-employees">{t.employees} *</label>
          <select id="ck-employees" name="employees" required defaultValue="" className={`${field} appearance-none`}>
            <option value="" disabled>—</option>
            {t.employeesOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="ck-city">{t.city} *</label>
          <input id="ck-city" name="city" required autoComplete="address-level2" placeholder={t.cityPh} className={field} />
        </div>
      </div>

      <label className="mt-4 flex items-start gap-2.5 text-[13.5px] leading-snug text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 flex-none accent-[var(--accent)]" />
        <span>
          {t.consentPrefix}{" "}
          <a href="/aviso-de-privacidad" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">
            {t.consentLink}
          </a>{" "}
          {t.consentSuffix}
        </span>
      </label>

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-[#fdecec] px-4 py-3 text-[14px] text-[#a21f1f]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-bold no-underline disabled:opacity-70 sm:w-auto"
      >
        {sending ? t.sending : t.submit} <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
