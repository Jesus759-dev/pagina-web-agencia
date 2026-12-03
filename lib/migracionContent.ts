import type { Locale } from "@/lib/i18n";

/**
 * Contenido bilingüe de /migracion. Los precios NO viven aquí: se muestran con
 * el componente compartido PricingPlans (lib/pricing.ts). Marcas de terceros
 * solo en texto, sin logos (aviso legal al pie).
 */

export interface MigCard { title: string; desc?: string; href?: string }
export interface MigStep { title: string; desc: string }
export interface MigRow { feature: string; excel: string; aspel: string; neurovia: string }
export interface MigFaq { q: string; a: string }

export interface MigData {
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  eyebrow: string;
  h1: string;
  heroLead: string;
  ctaDiag: string;
  ctaWa: string;
  chooseTitle: string;
  choose: MigCard[];
  whatTitle: string;
  whatItems: string[];
  fromTitle: string;
  fromCards: MigCard[];
  fromNote: string;
  howTitle: string;
  howSteps: MigStep[];
  howHighlight: string;
  compareTitle: string;
  compareHead: string[];
  compareRows: MigRow[];
  priceTitle: string;
  priceLead: string;
  faqTitle: string;
  faq: MigFaq[];
  closeTitle: string;
  footnote: string;
}

const es: MigData = {
  metaTitle: "Migra de Aspel, CONTPAQi o Excel a un sistema a tu medida | Neurovia Systems",
  metaDescription:
    "Pasa de Excel, Aspel o CONTPAQi a un sistema hecho para tu operación, conectado a tu contabilidad. Migramos tus datos y operas en paralelo hasta que todo cuadre.",
  keyword: "migrar de aspel contpaqi excel",
  eyebrow: "Migración",
  h1: "Migra de Excel, Aspel o CONTPAQi sin detener tu operación",
  heroLead:
    "Tu contabilidad puede seguir en CONTPAQi o Aspel. Lo que cambia es tu operación: ventas, compras, inventario y proyectos en un sistema hecho para ti, conectado a tu contador.",
  ctaDiag: "Haz tu diagnóstico gratis (3 min)",
  ctaWa: "Pregúntanos por WhatsApp",
  chooseTitle: "¿Migrar o conectar?",
  choose: [
    {
      title: "Conectar",
      desc: "Si tu contador trabaja en CONTPAQi o Aspel, lo dejamos ahí. Tu sistema nuevo le pasa la información de ventas, compras y facturas.",
    },
    {
      title: "Migrar",
      desc: "Si usas Aspel o CONTPAQi para inventario y ventas, o todo está en Excel, pasamos esa operación a tu sistema nuevo.",
    },
  ],
  whatTitle: "Qué migramos",
  whatItems: [
    "Clientes", "Proveedores", "Productos y servicios", "Existencias por almacén",
    "Listas de precios", "Saldos pendientes", "Historial de ventas y compras", "Usuarios",
  ],
  fromTitle: "Desde dónde migramos",
  fromCards: [
    { title: "Excel o Google Sheets" },
    { title: "Aspel", desc: "SAE, COI, NOI" },
    { title: "CONTPAQi", desc: "Comercial, Contabilidad, Nóminas" },
    { title: "SAP Business One" },
    { title: "Odoo" },
    { title: "monday.com", desc: "Ver la alternativa a monday.com", href: "/alternativa-a-monday" },
    { title: "Sistemas viejos o hechos en casa" },
  ],
  fromNote: "Trabajamos con los respaldos y exportaciones de tu sistema actual.",
  howTitle: "Cómo lo hacemos",
  howSteps: [
    { title: "Diagnóstico", desc: "Revisamos tu operación y qué conviene migrar o conectar." },
    { title: "Respaldo y limpieza", desc: "Respaldamos y depuramos tus datos antes de moverlos." },
    { title: "Construcción", desc: "Armamos tu sistema a la medida de tu proceso." },
    { title: "Operación en paralelo (1 a 2 semanas)", desc: "Trabajas con los dos sistemas a la vez hasta que los números cuadren." },
    { title: "Arranque y capacitación", desc: "Tu equipo arranca y le damos soporte por WhatsApp." },
  ],
  howHighlight: "Tu operación no se detiene ni un día.",
  compareTitle: "Con qué te quedas",
  compareHead: ["", "Solo Excel", "Solo Aspel o CONTPAQi", "Neurovia + tu contabilidad"],
  compareRows: [
    { feature: "Inventario en tiempo real", excel: "✗", aspel: "Parcial", neurovia: "✓" },
    { feature: "Compras con autorización", excel: "✗", aspel: "Limitado", neurovia: "✓" },
    { feature: "Hecho a tu proceso", excel: "✗", aspel: "✗", neurovia: "✓" },
    { feature: "Acceso desde el celular", excel: "Limitado", aspel: "Limitado", neurovia: "✓" },
    { feature: "Contabilidad para tu contador", excel: "✗", aspel: "✓", neurovia: "✓ (conectado)" },
  ],
  priceTitle: "Tiempo y precio",
  priceLead: "Listo en 4 a 6 semanas para la mayoría de empresas. Mismos planes y pago único que en el resto del sitio:",
  faqTitle: "Preguntas frecuentes",
  faq: [
    { q: "¿Tengo que dejar CONTPAQi o Aspel?", a: "No necesariamente; si tu contador lo usa, nos conectamos." },
    { q: "¿Pierdo mi historial?", a: "No; migramos tus catálogos e historial a partir de tus respaldos." },
    { q: "¿Cuánto tarda?", a: "4 a 6 semanas en promedio." },
    { q: "¿Qué pasa si algo no cuadra?", a: "Por eso operamos en paralelo hasta que los números coinciden." },
    { q: "¿Y si solo uso Excel?", a: "Es el caso más común; cargamos tus hojas tal cual." },
  ],
  closeTitle: "Tu empresa ya creció más que tu Excel.",
  footnote:
    "Aspel, CONTPAQi, SAP, Odoo y monday.com son marcas registradas de sus respectivos dueños. Neurovia Systems no está afiliada a ellas.",
};

const en: MigData = {
  metaTitle: "Migrate from Aspel, CONTPAQi or Excel to a custom system | Neurovia Systems",
  metaDescription:
    "Move from Excel, Aspel or CONTPAQi to a system built for your operation, connected to your accounting. We migrate your data and you run in parallel until everything adds up.",
  keyword: "migrate from aspel contpaqi excel",
  eyebrow: "Migration",
  h1: "Migrate from Excel, Aspel or CONTPAQi without stopping your operation",
  heroLead:
    "Your accounting can stay in CONTPAQi or Aspel. What changes is your operation: sales, purchasing, inventory and projects in a system built for you, connected to your accountant.",
  ctaDiag: "Take your free assessment (3 min)",
  ctaWa: "Ask us on WhatsApp",
  chooseTitle: "Migrate or connect?",
  choose: [
    { title: "Connect", desc: "If your accountant works in CONTPAQi or Aspel, we leave it there. Your new system feeds it sales, purchasing and invoices." },
    { title: "Migrate", desc: "If you use Aspel or CONTPAQi for inventory and sales, or everything is in Excel, we move that operation to your new system." },
  ],
  whatTitle: "What we migrate",
  whatItems: [
    "Customers", "Suppliers", "Products and services", "Stock per warehouse",
    "Price lists", "Open balances", "Sales and purchase history", "Users",
  ],
  fromTitle: "What we migrate from",
  fromCards: [
    { title: "Excel or Google Sheets" },
    { title: "Aspel", desc: "SAE, COI, NOI" },
    { title: "CONTPAQi", desc: "Comercial, Contabilidad, Nóminas" },
    { title: "SAP Business One" },
    { title: "Odoo" },
    { title: "monday.com", desc: "See the monday.com alternative", href: "/alternativa-a-monday" },
    { title: "Old or in-house systems" },
  ],
  fromNote: "We work from your current system's backups and exports.",
  howTitle: "How we do it",
  howSteps: [
    { title: "Assessment", desc: "We review your operation and what to migrate or connect." },
    { title: "Backup and cleanup", desc: "We back up and clean your data before moving it." },
    { title: "Build", desc: "We build your system to measure your process." },
    { title: "Parallel run (1 to 2 weeks)", desc: "You run both systems at once until the numbers match." },
    { title: "Go-live and training", desc: "Your team starts and we support you over WhatsApp." },
  ],
  howHighlight: "Your operation doesn't stop for a single day.",
  compareTitle: "What you end up with",
  compareHead: ["", "Excel only", "Aspel or CONTPAQi only", "Neurovia + your accounting"],
  compareRows: [
    { feature: "Real-time inventory", excel: "✗", aspel: "Partial", neurovia: "✓" },
    { feature: "Purchasing with approvals", excel: "✗", aspel: "Limited", neurovia: "✓" },
    { feature: "Built for your process", excel: "✗", aspel: "✗", neurovia: "✓" },
    { feature: "Mobile access", excel: "Limited", aspel: "Limited", neurovia: "✓" },
    { feature: "Accounting for your accountant", excel: "✗", aspel: "✓", neurovia: "✓ (connected)" },
  ],
  priceTitle: "Time and price",
  priceLead: "Live in 4 to 6 weeks for most companies. Same plans and one-time option as the rest of the site:",
  faqTitle: "Frequently asked questions",
  faq: [
    { q: "Do I have to drop CONTPAQi or Aspel?", a: "Not necessarily; if your accountant uses it, we connect to it." },
    { q: "Do I lose my history?", a: "No; we migrate your catalogs and history from your backups." },
    { q: "How long does it take?", a: "4 to 6 weeks on average." },
    { q: "What if something doesn't add up?", a: "That's why we run in parallel until the numbers match." },
    { q: "What if I only use Excel?", a: "It's the most common case; we load your sheets as they are." },
  ],
  closeTitle: "Your company already outgrew your Excel.",
  footnote:
    "Aspel, CONTPAQi, SAP, Odoo and monday.com are trademarks of their respective owners. Neurovia Systems is not affiliated with them.",
};

export function getMigracion(lang: Locale): MigData {
  return lang === "en" ? en : es;
}

const SITE_URL = "https://neuroviasystems.com.mx";
/** La misma imagen social que las páginas de servicio (lib/serviceContent.ts). */
const OG_IMAGE = `${SITE_URL}/images/og-robotic-hand.jpg`;

export function buildMigracionMetadata(lang: Locale) {
  const d = getMigracion(lang);
  const path = `${lang === "en" ? "/en" : ""}/migracion`;
  return {
    title: { absolute: d.metaTitle },
    description: d.metaDescription,
    keywords: [d.keyword],
    alternates: {
      canonical: path,
      languages: { "es-MX": `${SITE_URL}/migracion`, "en-US": `${SITE_URL}/en/migracion`, "x-default": `${SITE_URL}/migracion` },
    },
    openGraph: { title: d.metaTitle, description: d.metaDescription, url: `${SITE_URL}${path}`, siteName: "Neurovia Systems", locale: lang === "en" ? "en_US" : "es_MX", type: "website" as const, images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: d.h1, type: "image/jpeg" }] },
    twitter: { card: "summary_large_image" as const, title: d.metaTitle, description: d.metaDescription, images: [OG_IMAGE] },
  };
}

export function buildMigracionJsonLd(lang: Locale) {
  const d = getMigracion(lang);
  const path = `${lang === "en" ? "/en" : ""}/migracion`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${path}#service`,
        name: lang === "en" ? "Migration from Aspel, CONTPAQi or Excel" : "Migración desde Aspel, CONTPAQi o Excel",
        serviceType: lang === "en" ? "Data and system migration" : "Migración de datos y sistemas",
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
