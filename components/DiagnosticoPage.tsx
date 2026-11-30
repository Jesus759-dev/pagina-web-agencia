"use client";

import { useEffect, useRef, useState } from "react";
import WaLink from "@/components/WaLink";
import { trackDiagnostico, trackFormLead } from "@/lib/analytics";
import { captureAttribution, getAttribution } from "@/lib/leadTracking";
import { computeDiagnostico, type DiagAnswers, type DiagResult } from "@/lib/diagnostico";
import { getDiagnostico, diagSummaryLine } from "@/lib/diagnosticoContent";
import { getTier, formatMXN } from "@/lib/pricing";
import { localeBase, type Locale } from "@/lib/i18n";

type AiText = { resumen: string; problemas: string[]; primerPaso: string };

const EMPTY: DiagAnswers = { giro: "", empleados: "", users: 10, usanHoy: [], areas: [], dolores: [], horas: "", cuando: "", nota: "" };
const STORE_KEY = "nv-diagnostico-v1";

export default function DiagnosticoPage({ lang = "es" }: { lang?: Locale }) {
  const c = getDiagnostico(lang);
  const base = localeBase(lang);
  const total = c.questions.length;

  const [step, setStep] = useState<"intro" | number | "loading" | "report">("intro");
  const [a, setA] = useState<DiagAnswers>(EMPTY);
  const [result, setResult] = useState<DiagResult | null>(null);
  const [ai, setAi] = useState<AiText | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const sidRef = useRef<string>("");

  // sessionId + restaurar respuestas (con try/catch: nunca romper el render)
  useEffect(() => {
    try {
      sidRef.current = sessionStorage.getItem("nv-diag-sid") || crypto.randomUUID();
      sessionStorage.setItem("nv-diag-sid", sidRef.current);
      const saved = sessionStorage.getItem(STORE_KEY);
      if (saved) setA({ ...EMPTY, ...JSON.parse(saved) });
    } catch { /* storage bloqueado: seguimos sin persistencia */ }
    captureAttribution();
  }, []);

  const save = (next: DiagAnswers) => {
    setA(next);
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(next)); } catch {}
  };

  const begin = () => { trackDiagnostico("diagnostico_start"); setStep(0); };

  async function finish(finalAnswers: DiagAnswers) {
    setStep("loading");
    const r = computeDiagnostico(finalAnswers);
    setResult(r);
    let text: AiText | null = null;
    try {
      const res = await fetch("/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, sessionId: sidRef.current, answers: finalAnswers }),
      });
      const data = await res.json();
      if (data?.ok && data.resumen) text = { resumen: data.resumen, problemas: data.problemas, primerPaso: data.primerPaso };
    } catch { /* la IA falló: usamos respaldo */ }
    setAi(text ?? c.fallback(finalAnswers, r));
    trackDiagnostico("diagnostico_complete");
    setStep("report");
  }

  // ---- navegación del cuestionario ----
  const goNext = (idx: number, next: DiagAnswers) => {
    if (idx + 1 >= total) finish(next);
    else setStep(idx + 1);
  };

  return (
    <div lang={lang} className="diag-root">
      <main className="mx-auto max-w-[760px] px-5 pb-24 pt-[130px] sm:px-8 sm:pt-[160px]">
        {/* --------- Intro --------- */}
        {step === "intro" && (
          <section>
            <div className="mb-[18px] font-code text-[13px] uppercase tracking-[0.12em]" style={{ color: "var(--accent)" }}>{c.eyebrow}</div>
            <h1 className="m-0 font-heading text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[46px]">{c.h1}</h1>
            <p className="mt-5 text-[17px] leading-[1.6] text-muted">{c.intro}</p>
            <button
              onClick={begin}
              className="mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold text-white"
              style={{ background: "var(--accent)" }}
            >
              {c.start} <span aria-hidden="true">→</span>
            </button>
          </section>
        )}

        {/* --------- Preguntas --------- */}
        {typeof step === "number" && (
          <QuestionScreen
            q={c.questions[step]}
            idx={step}
            total={total}
            c={c}
            a={a}
            onBack={() => setStep(step === 0 ? "intro" : step - 1)}
            onAnswer={(next, advance) => { save(next); if (advance) goNext(step, next); }}
            onNext={(next) => { save(next); goNext(step, next); }}
          />
        )}

        {/* --------- Cargando --------- */}
        {step === "loading" && (
          <section className="py-20 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-line" style={{ borderTopColor: "var(--accent)" }} />
            <p className="mt-5 text-[16px] text-muted">{c.loadingReport}</p>
          </section>
        )}

        {/* --------- Reporte --------- */}
        {step === "report" && result && ai && (
          <Report lang={lang} c={c} a={a} r={result} ai={ai} base={base} unlocked={unlocked} onUnlock={() => setUnlocked(true)} sid={sidRef.current} />
        )}
      </main>
    </div>
  );
}

/* ============================ Pregunta ============================ */
function QuestionScreen({
  q, idx, total, c, a, onBack, onAnswer, onNext,
}: {
  q: ReturnType<typeof getDiagnostico>["questions"][number];
  idx: number; total: number;
  c: ReturnType<typeof getDiagnostico>;
  a: DiagAnswers;
  onBack: () => void;
  onAnswer: (next: DiagAnswers, advance: boolean) => void;
  onNext: (next: DiagAnswers) => void;
}) {
  const pct = Math.round(((idx + 1) / total) * 100);
  const current = a[q.id];
  const selected: string[] = Array.isArray(current) ? (current as string[]) : [];

  const pick = (optId: string) => {
    if (q.kind === "single") {
      onAnswer({ ...a, [q.id]: optId }, true);
    } else if (q.kind === "multi") {
      const has = selected.includes(optId);
      let nextSel = has ? selected.filter((x) => x !== optId) : [...selected, optId];
      if (!has && q.max && nextSel.length > q.max) return; // respeta el máximo
      onAnswer({ ...a, [q.id]: nextSel }, false);
    }
  };

  return (
    <section>
      {/* barra de progreso */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-[13px] text-faint">
          <button onClick={onBack} className="navlink inline-flex items-center gap-1">← {c.back}</button>
          <span>{c.progress(idx + 1, total)}</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line-soft">
          <div className="h-full rounded-full transition-all duration-300" style={{ width: `${pct}%`, background: "var(--accent)" }} />
        </div>
      </div>

      <h2 className="m-0 font-heading text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[32px]">{q.title}</h2>
      {q.help && <p className="mt-2 text-[14px] text-faint">{q.help}</p>}

      {(q.kind === "single" || q.kind === "multi") && (
        <div className="mt-7 flex flex-col gap-2.5">
          {q.options!.map((opt) => {
            const on = q.kind === "multi" ? selected.includes(opt.id) : current === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => pick(opt.id)}
                aria-pressed={on}
                className="flex items-center justify-between gap-3 rounded-xl border bg-white px-5 py-3.5 text-left text-[16px] font-medium text-ink transition-colors"
                style={on ? { borderColor: "var(--accent)", background: "color-mix(in srgb, var(--accent) 7%, #fff)" } : { borderColor: "var(--line, #e5e9ef)" }}
              >
                {opt.label}
                <span aria-hidden="true" className="text-[13px] font-bold" style={{ color: on ? "var(--accent)" : "transparent" }}>✓</span>
              </button>
            );
          })}
        </div>
      )}

      {q.kind === "number" && (
        <input
          type="number" min={1} max={500} inputMode="numeric"
          value={typeof current === "number" ? current : 10}
          onChange={(e) => { const n = Math.max(1, Math.min(500, Number(e.target.value) || 1)); onAnswer({ ...a, users: n }, false); }}
          className="mt-7 w-full max-w-[220px] rounded-xl border border-line bg-white px-5 py-3.5 text-[18px] text-ink outline-none focus:border-[color:var(--accent)]"
        />
      )}

      {q.kind === "text" && (
        <textarea
          maxLength={300} rows={3}
          value={typeof current === "string" ? current : ""}
          onChange={(e) => onAnswer({ ...a, nota: e.target.value }, false)}
          className="mt-7 w-full rounded-xl border border-line bg-white px-5 py-3.5 text-[16px] text-ink outline-none focus:border-[color:var(--accent)]"
        />
      )}

      {/* Botón Siguiente para multi/number/text (single avanza solo) */}
      {q.kind !== "single" && (
        <button
          onClick={() => onNext(a)}
          disabled={q.kind === "multi" && selected.length === 0}
          className="mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3 text-[15px] font-semibold text-white disabled:opacity-40"
          style={{ background: "var(--accent)" }}
        >
          {idx + 1 >= total ? c.finish : c.next} <span aria-hidden="true">→</span>
        </button>
      )}
    </section>
  );
}

/* ============================ Reporte ============================ */
function Report({
  lang, c, a, r, ai, base, unlocked, onUnlock, sid,
}: {
  lang: Locale;
  c: ReturnType<typeof getDiagnostico>;
  a: DiagAnswers; r: DiagResult; ai: AiText; base: string; unlocked: boolean; onUnlock: () => void; sid: string;
}) {
  const planName = getTier(r.plan, lang).tag;
  const waMsg = diagSummaryLine(a, r, lang, planName);

  return (
    <section className="diag-report">
      <h1 className="m-0 font-heading text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[38px]">
        {lang === "en" ? "Your assessment" : "Tu diagnóstico"}
      </h1>

      {/* --- Gratis: resumen --- */}
      <div className="mt-7 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="m-0 font-heading text-[20px] font-semibold text-ink">{c.resumenTitle}</h2>
        <p className="mt-3 text-[16px] leading-[1.65] text-muted">{ai.resumen}</p>
        <h3 className="mt-6 font-heading text-[16px] font-semibold text-ink">{c.problemasTitle}</h3>
        <ul className="mt-3 flex flex-col gap-2">
          {ai.problemas.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-ink-2">
              <span className="mt-0.5 font-semibold" style={{ color: "var(--accent)" }} aria-hidden="true">→</span>{p}
            </li>
          ))}
        </ul>
      </div>

      {/* --- Gratis: módulos + tiempo --- */}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="m-0 font-heading text-[18px] font-semibold text-ink">{c.modulesTitle}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {r.modules.map((m) => (
              <li key={m} className="rounded-full border border-line px-3 py-1.5 text-[13.5px] font-medium text-ink-2">{c.moduleLabel[m]}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="m-0 font-heading text-[18px] font-semibold text-ink">{c.timeTitle}</h2>
          <p className="mt-3 font-heading text-[24px] font-bold" style={{ color: "var(--accent)" }}>{c.timeText[r.timeWeeksKey]}</p>
        </div>
      </div>

      {/* --- Bloqueado: plan, ahorro, migración --- */}
      <div className="relative mt-8">
        <div className={unlocked ? "" : "pointer-events-none select-none blur-[7px]"} aria-hidden={!unlocked}>
          <LockedContent lang={lang} c={c} r={r} base={base} planName={planName} />
        </div>

        {!unlocked && (
          <div className="absolute inset-0 flex items-start justify-center px-2 pt-6 sm:pt-10">
            <UnlockForm lang={lang} c={c} a={a} r={r} base={base} planName={planName} waMsg={waMsg} onUnlock={onUnlock} sid={sid} />
          </div>
        )}
      </div>

      {/* --- Botones del reporte completo (solo desbloqueado) --- */}
      {unlocked && (
        <div className="mt-8 flex flex-wrap gap-3 diag-actions">
          <WaLink context="diagnostico" message={waMsg} lang={lang} location="diagnostico-report"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white no-underline" style={{ background: "var(--accent)" }}>
            {c.waReport}
          </WaLink>
          <a href={`${base}/agenda`} className="cta-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold no-underline">{c.agendaCta}</a>
          <button onClick={() => window.print()} className="cta-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">{c.pdfCta}</button>
        </div>
      )}

      {/* Pie de impresión (solo en PDF) */}
      <div className="mt-10 hidden border-t border-line pt-5 text-[13px] text-faint print:block">
        Neurovia Systems · Villahermosa, Tabasco · +52 993 722 6350 · ventas@neuroviasystems.com.mx · neuroviasystems.com.mx
      </div>
    </section>
  );
}

function LockedContent({ lang, c, r, base, planName }: { lang: Locale; c: ReturnType<typeof getDiagnostico>; r: DiagResult; base: string; planName: string }) {
  const tier = getTier(r.plan, lang);
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="m-0 font-heading text-[22px] font-bold tracking-[-0.02em] text-ink">{c.twoWaysTitle}</h2>
        <p className="mt-2 text-[15px] text-muted">{c.planIntro}</p>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Opción 1: Suscripción (recomendada según el diagnóstico) */}
          <div className="relative rounded-2xl border-2 bg-white p-6" style={{ borderColor: "var(--accent)" }}>
            <div className="absolute -top-3 left-5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white" style={{ background: "var(--accent)" }}>{c.recommendedBadge}</div>
            <div className="font-code text-[12px] uppercase tracking-[0.12em]" style={{ color: "var(--accent)" }}>{c.subLabel}</div>
            <p className="mt-2 font-heading text-ink">
              <span className="text-[15px] font-semibold">{planName} · </span>
              <span className="text-[30px] font-bold">{tier.price}</span>
              <span className="text-[14px] font-normal text-faint"> {tier.priceSuffix}</span>
            </p>
            <p className="mt-2 text-[13.5px] leading-[1.5] text-muted">{c.subNote}</p>
          </div>
          {/* Opción 2: Desarrollo a la medida (pago único) */}
          <div className="rounded-2xl border border-line bg-white p-6">
            <div className="font-code text-[12px] uppercase tracking-[0.12em]" style={{ color: "var(--accent)" }}>{c.ownLabel}</div>
            <p className="mt-2 font-heading text-ink">
              <span className="text-[14px] font-normal text-faint">{lang === "en" ? "from " : "desde "}</span>
              <span className="text-[30px] font-bold">{formatMXN(r.oneTimeMXN)}</span>
              <span className="text-[14px] font-normal text-faint"> MXN + IVA</span>
            </p>
            <p className="mt-1.5 text-[13px] font-medium text-ink-2">{c.ownRange}</p>
            <p className="mt-2 text-[13.5px] leading-[1.5] text-muted">{c.ownNote}</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="m-0 font-heading text-[18px] font-semibold text-ink">{c.savingsTitle}</h2>
          <p className="mt-2 font-heading text-[26px] font-bold" style={{ color: "var(--accent)" }}>{formatMXN(r.savingsPerMonthMXN)}</p>
          <p className="mt-1 text-[14px] text-ink-2">{c.savingsText(formatMXN(r.savingsPerMonthMXN))}</p>
          <p className="mt-2 text-[12px] leading-[1.5] text-faint">{c.savingsFormula}</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="m-0 font-heading text-[18px] font-semibold text-ink">{c.migrationTitle}</h2>
          {r.migration.kind === "none" ? (
            <p className="mt-2 text-[15px] leading-[1.55] text-muted">{lang === "en" ? "We set up your system from scratch and load your initial data." : "Montamos tu sistema desde cero y cargamos tu información inicial."}</p>
          ) : (
            <>
              <p className="mt-2 text-[15px] leading-[1.55] text-muted">{c.migrationText[r.migration.kind]}</p>
              {r.migration.href && <a href={`${base}${r.migration.href}`} className="mt-2 inline-block text-[14px] font-semibold" style={{ color: "var(--accent)" }}>{c.migrationLink} →</a>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---- Formulario de desbloqueo (dispara el lead) ---- */
function UnlockForm({ lang, c, a, r, base, planName, waMsg, onUnlock, sid }: {
  lang: Locale; c: ReturnType<typeof getDiagnostico>; a: DiagAnswers; r: DiagResult; base: string; planName: string; waMsg: string; onUnlock: () => void; sid: string;
}) {
  const u = c.unlock;
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");

  function leadMessage(): string {
    const L = (arr: string[], map?: Record<string, string>) => arr.map((x) => (map ? map[x] ?? x : x)).join(", ") || "-";
    const lines = [
      `DIAGNÓSTICO (${r.priority === "alta" ? "PRIORIDAD ALTA" : "normal"})`,
      `Giro: ${a.giro ? c.giroLabel[a.giro] : "-"} · Empleados: ${a.empleados || "-"} · Usuarios: ${a.users}`,
      `Usan hoy: ${L(a.usanHoy)}`,
      `Áreas: ${L(a.areas)}`,
      `Dolores: ${L(a.dolores)}`,
      `Horas perdidas/sem: ${a.horas || "-"} · Para cuándo: ${a.cuando || "-"}`,
      `Plan: ${planName} (${formatMXN(r.planPriceMXN)}/mes) · Pago único desde ${formatMXN(r.oneTimeMXN)} · Tiempo: ${c.timeText[r.timeWeeksKey]} · Ahorro ~${formatMXN(r.savingsPerMonthMXN)}/mes`,
      `Módulos: ${r.modules.map((m) => c.moduleLabel[m]).join(", ")}`,
      a.nota ? `Nota: ${a.nota}` : "",
    ];
    return lines.filter(Boolean).join("\n").slice(0, 1900);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (name.trim().length < 2) return setErr(u.errorName);
    if (phone.replace(/\D/g, "").length !== 10) return setErr(u.errorPhone);
    if (!consent) return setErr(u.errorConsent);
    setSending(true);
    let eventId = "";
    try { eventId = crypto.randomUUID(); sessionStorage.setItem("nv-lead-event-id", eventId); } catch {}
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.replace(/\D/g, ""),
          company: company.trim(),
          need: "sistema",
          message: leadMessage(),
          source: "form",
          consent: true,
          page: typeof window !== "undefined" ? window.location.pathname : "/diagnostico",
          attribution: getAttribution(),
          eventId,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error("lead");
      trackDiagnostico("diagnostico_unlock");
      trackFormLead("diagnostico", eventId || undefined);
      onUnlock();
    } catch {
      setErr(u.errorGeneric);
      setSending(false);
    }
  }

  const field = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink outline-none focus:border-[color:var(--accent)]";

  return (
    <form onSubmit={submit} className="w-full max-w-[440px] rounded-2xl border border-line bg-white p-6 shadow-xl sm:p-7">
      <h2 className="m-0 font-heading text-[21px] font-bold leading-[1.2] tracking-[-0.02em] text-ink">{u.title}</h2>
      <p className="mt-2 text-[14px] leading-[1.55] text-muted">{u.lead}</p>
      <div className="mt-5 flex flex-col gap-3">
        <input className={field} placeholder={u.name} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        <input className={field} placeholder={u.company} value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
        <input className={field} placeholder={u.whatsapp} value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" />
        <label className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-ink-2">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
          <span>{u.consentPre}<a href={`${base}/aviso-de-privacidad`} target="_blank" rel="noopener noreferrer" className="navlink underline">{u.consentLink}</a>{u.consentPost}</span>
        </label>
      </div>
      {err && <p className="mt-3 text-[13px] font-medium text-red-600">{err}</p>}
      <button type="submit" disabled={sending} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white disabled:opacity-50" style={{ background: "var(--accent)" }}>
        {sending ? u.sending : u.submit}
      </button>
    </form>
  );
}
