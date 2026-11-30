import type { Locale } from "@/lib/i18n";

/**
 * Fuente ÚNICA de precios de los sistemas a la medida (suscripción + pago único).
 * La usan /alternativa-a-monday, /diagnostico y /migracion para no duplicar cifras.
 * Precios en MXN, al mes, más IVA (la suscripción). Definidos por Jesús 2026-11-27.
 */

export type PlanId = "esencial" | "operacion" | "empresa";

/** Precio mensual (MXN) de cada plan de suscripción. */
export const PLAN_PRICE: Record<PlanId, number> = {
  esencial: 1490,
  operacion: 2490,
  empresa: 3990,
};

/** Pago único (MXN): sistema de gestión completo vs. app web de 1-2 módulos. */
export const ONE_TIME_GESTION_MXN = 65000;
export const ONE_TIME_APP_MXN = 32000;

export function formatMXN(n: number): string {
  return "$" + Math.round(n).toLocaleString("es-MX");
}

export interface PlanTier {
  id: PlanId;
  tag: string;
  price: string;
  priceSuffix: string;
  highlight?: boolean;
  badge?: string;
  features: string[];
}

export interface PricingBundle {
  tiersTitle: string;
  tiersLead: string;
  tiers: PlanTier[];
  tiersFootnote: string;
  oneTimeTitle: string;
  oneTimePrice: string;
  oneTimeDesc: string;
  termsTitle: string;
  terms: string[];
}

const es: PricingBundle = {
  tiersTitle: "Planes: precio fijo, usuarios ilimitados",
  tiersLead:
    "Todos los planes son con usuarios ilimitados y precio fijo al mes, más IVA. La migración desde monday.com, Aspel, CONTPAQi o Excel va incluida con plan anual.",
  tiers: [
    {
      id: "esencial",
      tag: "Esencial",
      price: formatMXN(PLAN_PRICE.esencial),
      priceSuffix: "/mes + IVA",
      features: [
        "Usuarios ilimitados",
        "1 módulo (CRM o proyectos)",
        "Automatizaciones básicas",
        "Tablero general",
        "Soporte por WhatsApp en horario laboral",
        "Migración incluida con plan anual",
      ],
    },
    {
      id: "operacion",
      tag: "Operación",
      price: formatMXN(PLAN_PRICE.operacion),
      priceSuffix: "/mes + IVA",
      highlight: true,
      badge: "El más elegido",
      features: [
        "Usuarios ilimitados",
        "Hasta 3 módulos (CRM, proyectos, compras/almacén, servicio)",
        "Automatizaciones ilimitadas",
        "Tableros por área",
        "Facturación CFDI 4.0 opcional",
        "Soporte por WhatsApp prioritario",
        "Migración incluida con plan anual",
      ],
    },
    {
      id: "empresa",
      tag: "Empresa",
      price: formatMXN(PLAN_PRICE.empresa),
      priceSuffix: "/mes + IVA",
      features: [
        "Usuarios ilimitados",
        "Los módulos que necesites, hechos a tu proceso",
        "Automatizaciones ilimitadas + avisos por WhatsApp",
        "Tableros de dirección a la medida",
        "Facturación CFDI 4.0 incluida",
        "Asistente con IA incluido",
        "Soporte prioritario + mejoras mensuales",
      ],
    },
  ],
  tiersFootnote: "Precios de referencia; el plan final se define en el diagnóstico según tus módulos.",
  oneTimeTitle: "¿Prefieres que el sistema sea tuyo? Pago único",
  oneTimePrice: `desde ${formatMXN(ONE_TIME_GESTION_MXN)} MXN + IVA`,
  oneTimeDesc:
    `En vez de suscripción, pagas una vez y el sistema es de tu empresa, con tu base de datos. El mantenimiento es opcional. Desde ${formatMXN(ONE_TIME_GESTION_MXN)} para sistemas de gestión y desde ${formatMXN(ONE_TIME_APP_MXN)} si es una app web de 1 o 2 módulos.`,
  termsTitle: "Para que te quede claro",
  terms: [
    "Con plan anual, la migración e implementación van gratis: recuperas tu inversión en el año.",
    "Con plan mensual sin plazo, la implementación se cobra desde $8,000.",
    "Los cambios a la medida fuera de los módulos de tu plan se cotizan aparte.",
  ],
};

const en: PricingBundle = {
  tiersTitle: "Plans: flat price, unlimited users",
  tiersLead:
    "Every plan has unlimited users and a flat monthly price, plus VAT. Migration from monday.com, Aspel, CONTPAQi or Excel is included with an annual plan.",
  tiers: [
    {
      id: "esencial",
      tag: "Essential",
      price: formatMXN(PLAN_PRICE.esencial),
      priceSuffix: "/mo + VAT",
      features: [
        "Unlimited users",
        "1 module (CRM or projects)",
        "Basic automations",
        "General dashboard",
        "WhatsApp support in business hours",
        "Migration included with an annual plan",
      ],
    },
    {
      id: "operacion",
      tag: "Operation",
      price: formatMXN(PLAN_PRICE.operacion),
      priceSuffix: "/mo + VAT",
      highlight: true,
      badge: "Most popular",
      features: [
        "Unlimited users",
        "Up to 3 modules (CRM, projects, purchasing/warehouse, service)",
        "Unlimited automations",
        "Dashboards per area",
        "Optional CFDI 4.0 invoicing",
        "Priority WhatsApp support",
        "Migration included with an annual plan",
      ],
    },
    {
      id: "empresa",
      tag: "Enterprise",
      price: formatMXN(PLAN_PRICE.empresa),
      priceSuffix: "/mo + VAT",
      features: [
        "Unlimited users",
        "Whatever modules you need, built for your process",
        "Unlimited automations + WhatsApp alerts",
        "Custom management dashboards",
        "CFDI 4.0 invoicing included",
        "AI assistant included",
        "Priority support + monthly improvements",
      ],
    },
  ],
  tiersFootnote: "Reference prices; the final plan is defined in the assessment based on your modules.",
  oneTimeTitle: "Prefer the system to be yours? One-time payment",
  oneTimePrice: `from ${formatMXN(ONE_TIME_GESTION_MXN)} MXN + VAT`,
  oneTimeDesc:
    `Instead of a subscription, you pay once and the system belongs to your company, with your database. Maintenance is optional. From ${formatMXN(ONE_TIME_GESTION_MXN)} for management systems and from ${formatMXN(ONE_TIME_APP_MXN)} for a 1-2 module web app.`,
  termsTitle: "So it's clear",
  terms: [
    "With an annual plan, migration and setup are free: you recover your investment within the year.",
    "With a no-commitment monthly plan, setup is charged from $8,000.",
    "Custom changes outside your plan's modules are quoted separately.",
  ],
};

export function getPricing(lang: Locale): PricingBundle {
  return lang === "en" ? en : es;
}

export function getTier(id: PlanId, lang: Locale): PlanTier {
  return getPricing(lang).tiers.find((t) => t.id === id)!;
}

/**
 * Recomienda un plan a partir del diagnóstico (lógica del brief 1.3).
 * - 1 módulo y ≤10 usuarios → Esencial.
 * - 2 o 3 módulos → Operación.
 * - 4+ módulos, o CFDI, o integración con CONTPAQi/Aspel/SAP → Empresa.
 */
export function recommendPlan(opts: {
  moduleCount: number;
  users: number;
  needsCFDI: boolean;
  needsIntegration: boolean;
}): PlanId {
  if (opts.moduleCount >= 4 || opts.needsCFDI || opts.needsIntegration) return "empresa";
  if (opts.moduleCount >= 2) return "operacion";
  if (opts.moduleCount <= 1 && opts.users <= 10) return "esencial";
  return "operacion";
}
