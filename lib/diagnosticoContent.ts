import type { Locale } from "@/lib/i18n";
import type { Area, DiagAnswers, DiagResult } from "@/lib/diagnostico";
import { formatMXN, ONE_TIME_APP_MXN, ONE_TIME_GESTION_MXN } from "@/lib/pricing";

/**
 * Copy bilingüe de /diagnostico: preguntas, opciones, reporte, formulario de
 * desbloqueo, botones y textos de respaldo de la IA. La lógica (números) vive en
 * lib/diagnostico.ts; aquí solo texto visible.
 */

export type QKind = "single" | "multi" | "number" | "text";
export interface QOption { id: string; label: string }
export interface Question {
  id: keyof DiagAnswers;
  kind: QKind;
  title: string;
  help?: string;
  options?: QOption[];
  max?: number; // multi: máximo de selecciones
}

export interface DiagContent {
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  eyebrow: string;
  h1: string;
  intro: string;
  start: string;
  progress: (n: number, total: number) => string;
  back: string;
  next: string;
  finish: string;
  questions: Question[];
  // Reporte
  loadingReport: string;
  resumenTitle: string;
  problemasTitle: string;
  modulesTitle: string;
  timeTitle: string;
  timeText: Record<DiagResult["timeWeeksKey"], string>;
  lockedTitle: string;
  unlockCta: string;
  planTitle: string;
  planIntro: string;
  oneTimeLabel: string;
  twoWaysTitle: string;
  subLabel: string;
  subNote: string;
  ownLabel: string;
  ownNote: string;
  ownRange: string;
  recommendedBadge: string;
  savingsTitle: string;
  savingsText: (perMonth: string) => string;
  savingsFormula: string;
  migrationTitle: string;
  migrationText: Record<Exclude<DiagResult["migration"]["kind"], "none">, string>;
  migrationLink: string;
  // Formulario de desbloqueo
  unlock: {
    title: string;
    lead: string;
    name: string;
    company: string;
    whatsapp: string;
    consentPre: string;
    consentLink: string;
    consentPost: string;
    submit: string;
    sending: string;
    errorName: string;
    errorPhone: string;
    errorConsent: string;
    errorGeneric: string;
  };
  // Botones del reporte completo
  waReport: string;
  agendaCta: string;
  pdfCta: string;
  // Textos de respaldo si la IA falla (brief 1.4)
  fallback: (a: DiagAnswers, r: DiagResult) => { resumen: string; problemas: string[]; primerPaso: string };
  // Etiquetas para armar el mensaje de WhatsApp / lead
  moduleLabel: Record<Area, string>;
  giroLabel: Record<string, string>;
  faq: { q: string; a: string }[];
}

const MODULE_ES: Record<Area, string> = {
  crm: "CRM y ventas",
  compras: "Compras y requisiciones",
  almacen: "Almacén e inventario",
  cfdi: "Facturación CFDI",
  proyectos: "Proyectos u obras",
  mantenimiento: "Mantenimiento",
  rh: "Asistencia y RH",
  reportes: "Reportes para dirección",
  hse: "Seguridad y cumplimiento (HSE)",
};
const MODULE_EN: Record<Area, string> = {
  crm: "CRM and sales",
  compras: "Purchasing and requisitions",
  almacen: "Warehouse and inventory",
  cfdi: "CFDI invoicing",
  proyectos: "Projects or site work",
  mantenimiento: "Maintenance",
  rh: "Attendance and HR",
  reportes: "Management reports",
  hse: "Safety and compliance (HSE)",
};
const GIRO_ES: Record<string, string> = {
  construccion: "Construcción", petrolero: "Petrolero y servicios industriales", comercio: "Comercio y distribución",
  manufactura: "Manufactura", servicios: "Servicios profesionales", salud: "Salud", otro: "Otro",
};
const GIRO_EN: Record<string, string> = {
  construccion: "Construction", petrolero: "Oil & gas and industrial services", comercio: "Trade and distribution",
  manufactura: "Manufacturing", servicios: "Professional services", salud: "Healthcare", otro: "Other",
};

const es: DiagContent = {
  metaTitle: "Diagnóstico gratis con IA para tu empresa en 3 minutos",
  metaDescription:
    "Contesta 8 preguntas y recibe al momento qué sistema necesita tu empresa, cuánto cuesta y en cuánto tiempo queda. Gratis y sin compromiso.",
  keyword: "diagnóstico gratis sistema empresa",
  eyebrow: "Diagnóstico gratis",
  h1: "Descubre qué sistema necesita tu empresa en 3 minutos",
  intro: "Contesta 8 preguntas rápidas. Al final te decimos qué módulos necesitas, el plan, el precio, en cuánto tiempo queda y cuánto puedes ahorrar. Gratis y sin compromiso.",
  start: "Empezar el diagnóstico",
  progress: (n, total) => `Pregunta ${n} de ${total}`,
  back: "Atrás",
  next: "Siguiente",
  finish: "Ver mi resultado",
  questions: [
    {
      id: "giro", kind: "single", title: "¿A qué se dedica tu empresa?",
      options: [
        { id: "construccion", label: "Construcción" },
        { id: "petrolero", label: "Petrolero y servicios industriales" },
        { id: "comercio", label: "Comercio y distribución" },
        { id: "manufactura", label: "Manufactura" },
        { id: "servicios", label: "Servicios profesionales" },
        { id: "salud", label: "Salud" },
        { id: "otro", label: "Otro" },
      ],
    },
    {
      id: "empleados", kind: "single", title: "¿Cuántos empleados tienen?",
      options: [
        { id: "1-5", label: "1 a 5" }, { id: "6-15", label: "6 a 15" }, { id: "16-50", label: "16 a 50" },
        { id: "51-200", label: "51 a 200" }, { id: "200+", label: "Más de 200" },
      ],
    },
    { id: "users", kind: "number", title: "¿Cuántas personas usarían el sistema?", help: "De 1 a 500." },
    {
      id: "usanHoy", kind: "multi", title: "¿Qué usan hoy?", help: "Puedes elegir varias.",
      options: [
        { id: "excel", label: "Excel" }, { id: "aspel", label: "Aspel" }, { id: "contpaqi", label: "CONTPAQi" },
        { id: "sap", label: "SAP Business One" }, { id: "odoo", label: "Odoo" }, { id: "monday", label: "monday.com" },
        { id: "papel", label: "Papel" }, { id: "sistema-viejo", label: "Un sistema viejo propio" }, { id: "nada", label: "Nada" },
      ],
    },
    {
      id: "areas", kind: "multi", title: "¿Qué áreas quieres resolver?", help: "Puedes elegir varias.",
      options: [
        { id: "crm", label: "Ventas y clientes (CRM)" }, { id: "compras", label: "Compras y requisiciones" },
        { id: "almacen", label: "Almacén e inventario" }, { id: "cfdi", label: "Facturación CFDI" },
        { id: "proyectos", label: "Proyectos u obras" }, { id: "mantenimiento", label: "Mantenimiento" },
        { id: "rh", label: "Asistencia y RH" }, { id: "reportes", label: "Reportes para dirección" },
        { id: "hse", label: "Seguridad y cumplimiento (HSE)" },
      ],
    },
    {
      id: "dolores", kind: "multi", title: "¿Qué te duele más?", help: "Hasta 3.", max: 3,
      options: [
        { id: "doble-captura", label: "Capturamos lo mismo varias veces" },
        { id: "inventario", label: "No sé mi inventario real" },
        { id: "reportes-lentos", label: "Los reportes tardan días" },
        { id: "errores-factura", label: "Errores en facturas o cotizaciones" },
        { id: "compras-sin-control", label: "Las compras no tienen control" },
        { id: "depende-persona", label: "Todo depende de una persona" },
        { id: "sin-vision-campo", label: "No sé qué pasa en campo u obra" },
      ],
    },
    {
      id: "horas", kind: "single", title: "¿Cuántas horas a la semana se pierden en capturas y reportes?",
      options: [
        { id: "<5", label: "Menos de 5" }, { id: "5-15", label: "5 a 15" }, { id: "15-30", label: "15 a 30" }, { id: "30+", label: "Más de 30" },
      ],
    },
    {
      id: "cuando", kind: "single", title: "¿Para cuándo lo necesitas?",
      options: [
        { id: "este-mes", label: "Este mes" }, { id: "1-3-meses", label: "En 1 a 3 meses" }, { id: "explorando", label: "Solo estoy explorando" },
      ],
    },
    { id: "nota", kind: "text", title: "Cuéntanos en una frase tu situación", help: "Opcional, máximo 300 caracteres." },
  ],
  loadingReport: "Preparando tu diagnóstico…",
  resumenTitle: "Tu situación",
  problemasTitle: "Lo que te está costando",
  modulesTitle: "Módulos que necesitas",
  timeTitle: "Tiempo estimado",
  timeText: { corto: "2 a 4 semanas", medio: "4 a 6 semanas", largo: "6 a 10 semanas, por etapas" },
  lockedTitle: "Tu plan, precio, ahorro y ruta de migración",
  unlockCta: "Ver mi plan y precio",
  planTitle: "Plan recomendado",
  planIntro: "Según tus módulos, el plan que mejor te queda es:",
  oneTimeLabel: "O en pago único desde",
  twoWaysTitle: "Dos formas de tenerlo",
  subLabel: "Suscripción mensual",
  subNote: "Hospedaje, respaldos, soporte y mejoras incluidos. Precio fijo, usuarios ilimitados.",
  ownLabel: "Desarrollo a la medida · pago único",
  ownNote: "El sistema es de tu empresa, con tu base de datos. Mantenimiento opcional. El precio final se define según tus módulos.",
  ownRange: `desde ${formatMXN(ONE_TIME_APP_MXN)} para una app web · desde ${formatMXN(ONE_TIME_GESTION_MXN)} para un sistema de gestión`,
  recommendedBadge: "Recomendado para ti",
  savingsTitle: "Ahorro estimado",
  savingsText: (perMonth) => `Alrededor de ${perMonth} al mes en tiempo recuperado.`,
  savingsFormula: "Estimado con un costo de $90 por hora y 60% de reducción en capturas.",
  migrationTitle: "Tu ruta de migración",
  migrationText: {
    "contpaqi-aspel": "Conectamos tu sistema con tu contabilidad o migramos tus catálogos desde CONTPAQi o Aspel.",
    monday: "Te pasamos de monday.com a tu propio sistema, sin pagar por usuario.",
    excel: "Cargamos tus hojas de Excel en tu sistema nuevo, con todo tu historial.",
  },
  migrationLink: "Ver cómo migramos",
  unlock: {
    title: "Ver mi plan, precio y ahorro",
    lead: "Déjanos tus datos y te mostramos el reporte completo al instante. También te lo podemos mandar por WhatsApp.",
    name: "Tu nombre",
    company: "Empresa",
    whatsapp: "WhatsApp (10 dígitos)",
    consentPre: "Acepto el ",
    consentLink: "aviso de privacidad",
    consentPost: " y que me contacten.",
    submit: "Ver mi plan y precio",
    sending: "Enviando…",
    errorName: "Escribe tu nombre.",
    errorPhone: "Escribe un WhatsApp válido de 10 dígitos.",
    errorConsent: "Necesitamos tu consentimiento para contactarte.",
    errorGeneric: "No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.",
  },
  waReport: "Mandarme el reporte por WhatsApp",
  agendaCta: "Agendar llamada de 20 min",
  pdfCta: "Descargar PDF",
  fallback: (a, r) => {
    const mods = r.modules.map((m) => MODULE_ES[m]).join(", ");
    const giro = a.giro ? GIRO_ES[a.giro] : "tu empresa";
    return {
      resumen: `Tienes una empresa de ${giro.toLowerCase()} con ${a.users} ${a.users === 1 ? "persona" : "personas"} que usarían el sistema. Hoy la operación se apoya en herramientas sueltas y eso te quita tiempo.`,
      problemas: [
        "Captura repetida y reportes que tardan más de lo que deberían.",
        "Áreas que no se hablan entre sí, así que la información no cuadra.",
        "Decisiones que dependen de juntar datos a mano.",
      ],
      primerPaso: `El primer paso es ordenar ${mods || "tu operación"} en un solo sistema; en una llamada de 20 minutos te decimos cómo.`,
    };
  },
  moduleLabel: MODULE_ES,
  giroLabel: GIRO_ES,
  faq: [
    { q: "¿El diagnóstico tiene costo?", a: "No. Es gratis, toma unos 3 minutos y no te compromete a nada." },
    { q: "¿Los precios que me da son reales?", a: "Sí. Salen de nuestros planes publicados, no los inventa la inteligencia artificial; la IA solo redacta el resumen." },
    { q: "¿Qué pasa con mis datos?", a: "Usamos tu nombre y WhatsApp solo para contactarte, conforme a nuestro aviso de privacidad. No los vendemos ni los compartimos." },
  ],
};

const en: DiagContent = {
  metaTitle: "Free AI assessment for your company in 3 minutes",
  metaDescription:
    "Answer 8 questions and get, right away, which system your company needs, how much it costs and how long it takes. Free and with no commitment.",
  keyword: "free business system assessment",
  eyebrow: "Free assessment",
  h1: "Find out which system your company needs in 3 minutes",
  intro: "Answer 8 quick questions. At the end we tell you which modules you need, the plan, the price, how long it takes and how much you can save. Free and with no commitment.",
  start: "Start the assessment",
  progress: (n, total) => `Question ${n} of ${total}`,
  back: "Back",
  next: "Next",
  finish: "See my result",
  questions: [
    {
      id: "giro", kind: "single", title: "What does your company do?",
      options: [
        { id: "construccion", label: "Construction" }, { id: "petrolero", label: "Oil & gas and industrial services" },
        { id: "comercio", label: "Trade and distribution" }, { id: "manufactura", label: "Manufacturing" },
        { id: "servicios", label: "Professional services" }, { id: "salud", label: "Healthcare" }, { id: "otro", label: "Other" },
      ],
    },
    {
      id: "empleados", kind: "single", title: "How many employees do you have?",
      options: [
        { id: "1-5", label: "1 to 5" }, { id: "6-15", label: "6 to 15" }, { id: "16-50", label: "16 to 50" },
        { id: "51-200", label: "51 to 200" }, { id: "200+", label: "More than 200" },
      ],
    },
    { id: "users", kind: "number", title: "How many people would use the system?", help: "From 1 to 500." },
    {
      id: "usanHoy", kind: "multi", title: "What do you use today?", help: "You can pick several.",
      options: [
        { id: "excel", label: "Excel" }, { id: "aspel", label: "Aspel" }, { id: "contpaqi", label: "CONTPAQi" },
        { id: "sap", label: "SAP Business One" }, { id: "odoo", label: "Odoo" }, { id: "monday", label: "monday.com" },
        { id: "papel", label: "Paper" }, { id: "sistema-viejo", label: "An old in-house system" }, { id: "nada", label: "Nothing" },
      ],
    },
    {
      id: "areas", kind: "multi", title: "Which areas do you want to solve?", help: "You can pick several.",
      options: [
        { id: "crm", label: "Sales and customers (CRM)" }, { id: "compras", label: "Purchasing and requisitions" },
        { id: "almacen", label: "Warehouse and inventory" }, { id: "cfdi", label: "CFDI invoicing" },
        { id: "proyectos", label: "Projects or site work" }, { id: "mantenimiento", label: "Maintenance" },
        { id: "rh", label: "Attendance and HR" }, { id: "reportes", label: "Management reports" },
        { id: "hse", label: "Safety and compliance (HSE)" },
      ],
    },
    {
      id: "dolores", kind: "multi", title: "What hurts the most?", help: "Up to 3.", max: 3,
      options: [
        { id: "doble-captura", label: "We capture the same data several times" },
        { id: "inventario", label: "I don't know my real inventory" },
        { id: "reportes-lentos", label: "Reports take days" },
        { id: "errores-factura", label: "Errors in invoices or quotes" },
        { id: "compras-sin-control", label: "Purchasing has no control" },
        { id: "depende-persona", label: "Everything depends on one person" },
        { id: "sin-vision-campo", label: "I don't know what happens on site" },
      ],
    },
    {
      id: "horas", kind: "single", title: "How many hours a week are lost on data entry and reports?",
      options: [
        { id: "<5", label: "Less than 5" }, { id: "5-15", label: "5 to 15" }, { id: "15-30", label: "15 to 30" }, { id: "30+", label: "More than 30" },
      ],
    },
    {
      id: "cuando", kind: "single", title: "When do you need it?",
      options: [
        { id: "este-mes", label: "This month" }, { id: "1-3-meses", label: "In 1 to 3 months" }, { id: "explorando", label: "Just exploring" },
      ],
    },
    { id: "nota", kind: "text", title: "Tell us your situation in one line", help: "Optional, up to 300 characters." },
  ],
  loadingReport: "Preparing your assessment…",
  resumenTitle: "Your situation",
  problemasTitle: "What it's costing you",
  modulesTitle: "Modules you need",
  timeTitle: "Estimated time",
  timeText: { corto: "2 to 4 weeks", medio: "4 to 6 weeks", largo: "6 to 10 weeks, in stages" },
  lockedTitle: "Your plan, price, savings and migration path",
  unlockCta: "See my plan and price",
  planTitle: "Recommended plan",
  planIntro: "Based on your modules, the plan that fits you best is:",
  oneTimeLabel: "Or as a one-time payment from",
  twoWaysTitle: "Two ways to have it",
  subLabel: "Monthly subscription",
  subNote: "Hosting, backups, support and improvements included. Flat price, unlimited users.",
  ownLabel: "Custom development · one-time",
  ownNote: "The system belongs to your company, with your database. Optional maintenance. The final price depends on your modules.",
  ownRange: `from ${formatMXN(ONE_TIME_APP_MXN)} for a web app · from ${formatMXN(ONE_TIME_GESTION_MXN)} for a management system`,
  recommendedBadge: "Recommended for you",
  savingsTitle: "Estimated savings",
  savingsText: (perMonth) => `About ${perMonth} per month in recovered time.`,
  savingsFormula: "Estimated at $90 per hour and a 60% reduction in data entry.",
  migrationTitle: "Your migration path",
  migrationText: {
    "contpaqi-aspel": "We connect your system to your accounting or migrate your catalogs from CONTPAQi or Aspel.",
    monday: "We move you from monday.com to your own system, without paying per user.",
    excel: "We load your Excel sheets into your new system, with your full history.",
  },
  migrationLink: "See how we migrate",
  unlock: {
    title: "See my plan, price and savings",
    lead: "Leave your details and we'll show you the full report instantly. We can also send it to you on WhatsApp.",
    name: "Your name",
    company: "Company",
    whatsapp: "WhatsApp (10 digits)",
    consentPre: "I accept the ",
    consentLink: "privacy notice",
    consentPost: " and being contacted.",
    submit: "See my plan and price",
    sending: "Sending…",
    errorName: "Enter your name.",
    errorPhone: "Enter a valid 10-digit WhatsApp number.",
    errorConsent: "We need your consent to contact you.",
    errorGeneric: "Couldn't send. Try again or message us on WhatsApp.",
  },
  waReport: "Send me the report on WhatsApp",
  agendaCta: "Book a 20-min call",
  pdfCta: "Download PDF",
  fallback: (a, r) => {
    const mods = r.modules.map((m) => MODULE_EN[m]).join(", ");
    const giro = a.giro ? GIRO_EN[a.giro] : "your company";
    return {
      resumen: `You run a ${giro.toLowerCase()} company with ${a.users} ${a.users === 1 ? "person" : "people"} who would use the system. Today the operation relies on scattered tools and that costs you time.`,
      problemas: [
        "Repeated data entry and reports that take longer than they should.",
        "Areas that don't talk to each other, so the data doesn't add up.",
        "Decisions that depend on pulling data together by hand.",
      ],
      primerPaso: `The first step is to bring ${mods || "your operation"} into a single system; in a 20-minute call we tell you how.`,
    };
  },
  moduleLabel: MODULE_EN,
  giroLabel: GIRO_EN,
  faq: [
    { q: "Is the assessment free?", a: "Yes. It's free, takes about 3 minutes and commits you to nothing." },
    { q: "Are the prices it gives me real?", a: "Yes. They come from our published plans, not invented by the AI; the AI only writes the summary." },
    { q: "What happens with my data?", a: "We use your name and WhatsApp only to contact you, per our privacy notice. We don't sell or share them." },
  ],
};

export function getDiagnostico(lang: Locale): DiagContent {
  return lang === "en" ? en : es;
}

const SITE_URL = "https://neuroviasystems.com.mx";

export function buildDiagnosticoMetadata(lang: Locale) {
  const d = getDiagnostico(lang);
  const path = `${lang === "en" ? "/en" : ""}/diagnostico`;
  return {
    title: { absolute: `${d.metaTitle} | Neurovia Systems` },
    description: d.metaDescription,
    keywords: [d.keyword],
    alternates: {
      canonical: path,
      languages: { "es-MX": `${SITE_URL}/diagnostico`, "en-US": `${SITE_URL}/en/diagnostico`, "x-default": `${SITE_URL}/diagnostico` },
    },
    openGraph: { title: d.metaTitle, description: d.metaDescription, url: `${SITE_URL}${path}`, siteName: "Neurovia Systems", locale: lang === "en" ? "en_US" : "es_MX", type: "website" as const },
  };
}

export function buildDiagnosticoJsonLd(lang: Locale) {
  const d = getDiagnostico(lang);
  const path = `${lang === "en" ? "/en" : ""}/diagnostico`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${path}#service`,
        name: lang === "en" ? "Free business system assessment" : "Diagnóstico gratis de sistema para empresas",
        serviceType: lang === "en" ? "Business software assessment" : "Diagnóstico de software empresarial",
        areaServed: { "@type": "Country", name: lang === "en" ? "Mexico" : "México" },
        provider: { "@type": "Organization", name: "Neurovia Systems", url: SITE_URL },
        url: `${SITE_URL}${path}`,
        description: d.metaDescription,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}${path}#faq`,
        mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/** Resumen compacto del diagnóstico para el mensaje de WhatsApp y el lead. */
export function diagSummaryLine(a: DiagAnswers, r: DiagResult, lang: Locale, planName: string): string {
  const c = getDiagnostico(lang);
  const giro = a.giro ? c.giroLabel[a.giro] : "-";
  const mods = r.modules.map((m) => c.moduleLabel[m]).join(", ");
  if (lang === "en") {
    return `I did the assessment: ${giro}, ${a.users} users, modules: ${mods}. Suggested plan: ${planName} (${formatMXN(r.planPriceMXN)}/mo). I'd like to book.`;
  }
  return `Hola, hice el diagnóstico: ${giro}, ${a.users} usuarios, módulos: ${mods}. Plan sugerido: ${planName} (${formatMXN(r.planPriceMXN)}/mes). Quiero agendar.`;
}
