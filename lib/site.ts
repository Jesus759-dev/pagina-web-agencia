import type { Locale } from "@/lib/i18n";

/**
 * Site-wide constants. Single source of truth for the WhatsApp contact links
 * (number, prefilled messages per context, mobile vs desktop URL) so every
 * CTA stays in sync. Render links through components/WaLink.tsx.
 */
export const WHATSAPP_NUMBER = "529937226350";
/** Human-readable number, shown as the desktop fallback ("copy this"). */
export const WHATSAPP_DISPLAY = "+52 993 722 6350";

/**
 * Domicilio del negocio — el MISMO texto que aparece en el Perfil de Empresa
 * en Google. Para el SEO local lo que cuenta es que el NAP (nombre, dirección
 * y teléfono) coincida letra por letra entre Google y el sitio, así que esto
 * es la única fuente: de aquí lo toman el pie de página y el JSON-LD.
 */
export const BUSINESS_ADDRESS = {
  /** Calle y número, como lo muestra Google. */
  street: "C. Privada B, Mza. E, Lt. 5",
  /** Colonia: en México va en la dirección aunque Schema.org no tenga campo. */
  neighborhood: "Medellín y Madero 2ª Sección",
  locality: "Villahermosa",
  region: "Tabasco",
  postalCode: "86270",
  country: "MX",
  countryName: "México",
} as const;

/** Una sola línea, para el pie de página y los datos estructurados. */
export const BUSINESS_ADDRESS_LINE = `${BUSINESS_ADDRESS.street}, ${BUSINESS_ADDRESS.neighborhood}, ${BUSINESS_ADDRESS.postalCode} ${BUSINESS_ADDRESS.locality}, ${BUSINESS_ADDRESS.region}`;

/** Lo que va en streetAddress del schema: calle + colonia. */
export const BUSINESS_STREET_ADDRESS = `${BUSINESS_ADDRESS.street}, ${BUSINESS_ADDRESS.neighborhood}`;

/**
 * Ficha del negocio en Google (Perfil de Empresa). El enlace para compartir es
 * el mismo que Jesús manda a un cliente; el kgmid es el identificador de la
 * entidad en el grafo de conocimiento de Google, útil para que no confunda
 * este negocio con las otras empresas llamadas "Neurovia".
 */
export const GOOGLE_BUSINESS_URL = "https://share.google/PD6YaSDHqpFTMijnm";
export const GOOGLE_KG_URL = "https://www.google.com/search?kgmid=/g/11nr285ngk";

/**
 * Horario de atención, igual al del Perfil de Empresa. `days` usa los nombres
 * de Schema.org; el texto visible se arma en cada idioma más abajo.
 */
export const BUSINESS_HOURS = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
  { days: ["Saturday"], opens: "09:00", closes: "14:00" },
] as const;

export function businessHoursText(lang: Locale = "es"): string {
  return lang === "en"
    ? "Monday to Friday, 9:00 to 18:00 · Saturday, 9:00 to 14:00"
    : "Lunes a viernes de 9:00 a 18:00 · Sábado de 9:00 a 14:00";
}

/**
 * Píxel de medición de OpenAI (anuncios en ChatGPT). El ID es público por
 * diseño —viaja en el HTML—, igual que el de GA4. Se carga desde
 * components/Analytics.tsx con las mismas reglas que Meta: solo en el dominio
 * real y nunca para tráfico interno.
 *
 * DEBUG escribe en la consola del navegador todo lo que hace el SDK. Sirve
 * mientras se valida la fuente de datos en Ads Manager; después hay que
 * ponerlo en false, porque lo verían todos los visitantes en su consola.
 */
export const OPENAI_PIXEL_ID = "RgfbtxQ4gc3BYKmGpLgRsS";
export const OPENAI_PIXEL_DEBUG = true;

/**
 * Meta (Facebook/Instagram) Pixel ID, read from NEXT_PUBLIC_META_PIXEL_ID
 * (.env.local for dev, .env.production for the Hostinger build). Never hardcode it
 * here: when the variable is missing the pixel simply is not rendered.
 */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

/**
 * Calendly (or Cal.com/TidyCal) event URL for /agenda, e.g.
 * https://calendly.com/neurovia/20min. Empty = the page offers WhatsApp booking
 * instead (components/CalendlyEmbed.tsx). Set NEXT_PUBLIC_CALENDLY_URL in .env.production.
 */
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL ?? "";

/**
 * Where a WhatsApp CTA lives. The prefilled message depends on it so the
 * visitor never lands on an empty chat box.
 */
export type WaContext = "general" | "float" | "pos" | "custom" | "inventario" | "agenda" | "expo" | "monday" | "diagnostico" | "migracion" | "checador";

export const WA_MESSAGES: Record<Locale, Record<WaContext, string>> = {
  es: {
    general: "Hola, quiero cotizar un sistema para mi negocio. ¿Me pueden dar informes?",
    float: "Hola, quiero cotizar un sistema para mi negocio. ¿Me pueden dar informes?",
    pos: "Hola, quiero cotizar Tomín POS para mi negocio. ¿Cuánto cuesta?",
    custom: "Hola, necesito un sistema a la medida para mi empresa. ¿Podemos agendar una llamada esta semana?",
    inventario: "Hola, quiero cotizar un sistema de inventario. ¿Me pueden dar informes?",
    agenda: "Hola, quiero agendar una llamada para platicar de un proyecto. ¿Qué horarios tienen?",
    expo: "Hola, los vi en la Expo Construcción Villahermosa. Quiero ver cómo aplicaría un sistema en mi obra o mi empresa.",
    monday: "Hola, uso monday.com y quiero saber cuánto costaría pasarme a un sistema propio.",
    diagnostico: "Hola, hice el diagnóstico en su sitio y quiero platicar el plan que me salió.",
    migracion: "Hola, quiero migrar de Aspel, CONTPAQi o Excel a un sistema a la medida. ¿Me pueden dar informes?",
    checador: "Hola, quiero apartar el precio fundador del checador 2027 para mi empresa.",
  },
  en: {
    general: "Hi, I'd like a quote for a system for my business. Can you send me details?",
    float: "Hi, I'd like a quote for a system for my business. Can you send me details?",
    pos: "Hi, I'd like a quote for Tomín POS for my business. How much does it cost?",
    custom: "Hi, I need a custom system for my company. Can we schedule a call this week?",
    inventario: "Hi, I'd like a quote for an inventory system. Can you send me details?",
    agenda: "Hi, I'd like to book a call to talk about a project. What times do you have available?",
    expo: "Hi, I saw you at the Expo Construcción in Villahermosa. I'd like to see how a system would work for my company.",
    monday: "Hi, I use monday.com and I'd like to know how much it would cost to move to my own system.",
    diagnostico: "Hi, I did the assessment on your site and I'd like to talk through the plan I got.",
    migracion: "Hi, I want to migrate from Aspel, CONTPAQi or Excel to a custom system. Can you send me details?",
    checador: "Hi, I'd like to reserve the founder price of the 2027 time clock for my company.",
  },
};

export function waMessage(context: WaContext, lang: Locale = "es"): string {
  return WA_MESSAGES[lang][context];
}

/**
 * URL de WhatsApp para un mensaje ya escrito.
 *
 * Siempre wa.me: funciona igual en celular (abre la app) y en computadora
 * (abre WhatsApp Web o la app de escritorio), y es el formato que Google y Meta
 * reconocen en los informes. Antes se mandaba a web.whatsapp.com en escritorio.
 */
export function waLinkText(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** URL de WhatsApp para un CTA concreto, en el idioma de la página. */
export function waLink(context: WaContext, lang: Locale = "es"): string {
  return waLinkText(waMessage(context, lang));
}

/**
 * Landing page del producto Punto de Venta.
 * TODO: reemplazar con la URL final cuando esté disponible.
 */
export const POS_LANDING = "https://puntodeventa.neuroviasystems.cloud";

/** CRM — nuevo producto. */
export const CRM_URL = "https://crm.neuroviasystems.cloud/";

/**
 * Portal de sistemas en vivo desarrollados por Neurovia (acceso a las demos:
 * Requisiciones, Mantenimiento Vehicular, Inventario y Punto de Venta).
 */
export const SISTEMAS_PORTAL = "https://neuroviasystems.cloud/";

/**
 * Catálogo de sistemas en producción. Cada uno vive en su propio subdominio
 * del portal .cloud. Se muestran en la página /sistemas del sitio. El texto
 * (nombre/descripción) se traduce en lib/i18n.ts (mismo orden que este array).
 */
export type SistemaLink = {
  host: string;
  url: string;
  /** Marca el producto con un distintivo "Nuevo / New". */
  isNew?: boolean;
};

export const SISTEMAS: SistemaLink[] = [
  {
    host: "crm.neuroviasystems.cloud",
    url: "https://crm.neuroviasystems.cloud/",
    isNew: true,
  },
  {
    host: "requisiciones.neuroviasystems.cloud",
    url: "https://requisiciones.neuroviasystems.cloud",
  },
  {
    host: "mantenimiento.neuroviasystems.cloud",
    url: "https://mantenimiento.neuroviasystems.cloud",
  },
  {
    host: "inventario.neuroviasystems.cloud",
    url: "https://inventario.neuroviasystems.cloud",
  },
  {
    host: "puntodeventa.neuroviasystems.cloud",
    url: POS_LANDING,
  },
];
