import "@/lib/chat/serverEnv"; // debe ir primero: llena process.env
import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { computeDiagnostico, type DiagAnswers } from "@/lib/diagnostico";
import { getDiagnostico } from "@/lib/diagnosticoContent";
import { getTier, formatMXN } from "@/lib/pricing";

/**
 * /api/diagnostico — la IA SOLO redacta (brief 1.4). Recibe las respuestas,
 * recalcula el resultado con la misma función pura que el cliente y pide a Claude
 * un resumen en el lenguaje del visitante. Nunca inventa precios ni tiempos.
 * Si no hay clave o la IA falla, responde { ok:false } y el cliente usa su
 * texto de respaldo: la página nunca se rompe.
 */

const MODEL = process.env.CHAT_MODEL || "claude-opus-5";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQ_PER_WINDOW = 30; // por IP, igual que el chat
const hits = new Map<string, number[]>();
const sessions = new Map<string, number>(); // sessionId -> conteo, límite suave

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW_MS) hits.delete(k);
  return recent.length > MAX_REQ_PER_WINDOW;
}

const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const arr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, 12) : []);

function sanitizeAnswers(raw: Record<string, unknown>): DiagAnswers {
  const n = Number((raw as { users?: unknown }).users);
  return {
    giro: str(raw.giro, 30) as DiagAnswers["giro"],
    empleados: str(raw.empleados, 10) as DiagAnswers["empleados"],
    users: Number.isFinite(n) ? Math.max(1, Math.min(500, Math.round(n))) : 1,
    usanHoy: arr(raw.usanHoy) as DiagAnswers["usanHoy"],
    areas: arr(raw.areas) as DiagAnswers["areas"],
    dolores: arr(raw.dolores) as DiagAnswers["dolores"],
    horas: str(raw.horas, 10) as DiagAnswers["horas"],
    cuando: str(raw.cuando, 20) as DiagAnswers["cuando"],
    nota: str(raw.nota, 300),
  };
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const lang = body.lang === "en" ? "en" : "es";
  const sessionId = str(body.sessionId, 64);
  if (sessionId) {
    const c = (sessions.get(sessionId) ?? 0) + 1;
    sessions.set(sessionId, c);
    if (sessions.size > 5000) sessions.clear();
    if (c > 5) return NextResponse.json({ ok: false, error: "session_limit" }, { status: 429 });
  }

  const answers = sanitizeAnswers((body.answers as Record<string, unknown>) ?? {});
  const result = computeDiagnostico(answers);

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ ok: false, reason: "no_ai" });
  }

  const c = getDiagnostico(lang);
  const planName = getTier(result.plan, lang).tag;
  const mods = result.modules.map((m) => c.moduleLabel[m]).join(", ");
  const giro = answers.giro ? c.giroLabel[answers.giro] : "-";
  const facts = [
    `Giro: ${giro}`,
    `Empleados: ${answers.empleados || "-"}`,
    `Usuarios del sistema: ${answers.users}`,
    `Usan hoy: ${answers.usanHoy.join(", ") || "-"}`,
    `Módulos recomendados: ${mods}`,
    `Plan: ${planName} (${formatMXN(result.planPriceMXN)}/mes)`,
    `Tiempo: ${c.timeText[result.timeWeeksKey]}`,
    `Ahorro estimado: ${formatMXN(result.savingsPerMonthMXN)}/mes`,
    answers.nota ? `En sus palabras: ${answers.nota}` : "",
  ].filter(Boolean).join("\n");

  const system =
    lang === "en"
      ? "You write the summary of a business diagnosis. Do NOT invent prices, times or figures; use only the calculated data provided. Mexican/neutral Spanish is not needed here — write in clear English, direct tone, no jargon. Reply with ONLY a JSON object with keys: resumen (string, 2 sentences about their situation), problemas (array of exactly 3 short bullet strings in their language), primerPaso (string, 1 sentence). No markdown, no extra text."
      : "Redactas el resumen de un diagnóstico empresarial. No inventes precios, tiempos ni cifras; usa solo los datos calculados que se te dan. Español de México, tono directo, sin tecnicismos. Responde SOLO con un objeto JSON con las claves: resumen (string, 2 frases sobre su situación), problemas (arreglo de exactamente 3 viñetas cortas en su lenguaje), primerPaso (string, 1 frase). Sin markdown, sin texto extra.";

  try {
    const workspace = process.env.ANTHROPIC_WORKSPACE_ID;
    const client = new Anthropic(workspace ? { defaultHeaders: { "anthropic-workspace-id": workspace } } : {});
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 600,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      system: [{ type: "text", text: system }],
      messages: [{ role: "user", content: `Datos calculados del diagnóstico:\n${facts}` }],
    });
    const text = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    const json = JSON.parse(text.replace(/^```json?/i, "").replace(/```$/, "").trim()) as {
      resumen?: unknown; problemas?: unknown; primerPaso?: unknown;
    };
    const resumen = typeof json.resumen === "string" ? json.resumen.slice(0, 600) : "";
    const problemas = Array.isArray(json.problemas)
      ? json.problemas.filter((p): p is string => typeof p === "string").slice(0, 3).map((p) => p.slice(0, 200))
      : [];
    const primerPaso = typeof json.primerPaso === "string" ? json.primerPaso.slice(0, 300) : "";
    if (!resumen || problemas.length < 3 || !primerPaso) {
      return NextResponse.json({ ok: false, reason: "bad_shape" });
    }
    return NextResponse.json({ ok: true, resumen, problemas, primerPaso });
  } catch (error) {
    console.error("[diagnostico] IA falló", error instanceof Error ? error.message : String(error));
    return NextResponse.json({ ok: false, reason: "ai_error" });
  }
}
