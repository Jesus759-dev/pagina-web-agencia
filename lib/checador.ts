import type { Metadata } from "next";
import { getDict, type Locale } from "@/lib/i18n";

/**
 * /checador-obligatorio-2027 — metadata y JSON-LD de la PREVENTA del checador.
 * El texto vive en lib/i18n.ts (clave `checador`). Mismo patrón que
 * lib/migracionContent.ts: title absoluto (sin duplicar "| Neurovia Systems"),
 * canonical, hreflang es-MX / en-US / x-default y Service + FAQPage.
 */

const SITE_URL = "https://neuroviasystems.com.mx";
/** La misma imagen social que las páginas de servicio (lib/serviceContent.ts). */
const OG_IMAGE = `${SITE_URL}/images/og-robotic-hand.jpg`;
export const CHECADOR_SLUG = "checador-obligatorio-2027";
/** Fecha de lanzamiento: la oferta del schema es PreOrder hasta este día. */
export const CHECADOR_LAUNCH = "2026-12-15";

const pathOf = (lang: Locale) => `${lang === "en" ? "/en" : ""}/${CHECADOR_SLUG}`;

export function buildChecadorMetadata(lang: Locale): Metadata {
  const d = getDict(lang).checador;
  const path = pathOf(lang);
  return {
    // absolute: el layout aplica la plantilla "%s | Neurovia Systems"; el título ya la trae.
    title: { absolute: d.metaTitle },
    description: d.metaDescription,
    keywords: d.keywords,
    alternates: {
      canonical: path,
      languages: {
        "es-MX": `${SITE_URL}/${CHECADOR_SLUG}`,
        "en-US": `${SITE_URL}/en/${CHECADOR_SLUG}`,
        "x-default": `${SITE_URL}/${CHECADOR_SLUG}`,
      },
    },
    openGraph: {
      title: d.metaTitle,
      description: d.metaDescription,
      url: `${SITE_URL}${path}`,
      siteName: "Neurovia Systems",
      locale: lang === "en" ? "en_US" : "es_MX",
      type: "website",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: d.h1, type: "image/jpeg" }],
    },
    twitter: { card: "summary_large_image", title: d.metaTitle, description: d.metaDescription, images: [OG_IMAGE] },
  };
}

export function buildChecadorJsonLd(lang: Locale) {
  const d = getDict(lang).checador;
  const path = pathOf(lang);
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: d.serviceName,
        serviceType: d.serviceType,
        areaServed: { "@type": "Country", name: lang === "en" ? "Mexico" : "México" },
        provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Neurovia Systems", url: SITE_URL },
        url,
        description: d.metaDescription,
        // Preventa: PreOrder hasta el lanzamiento. Nunca InStock.
        offers: {
          "@type": "Offer",
          url: `${url}#apartar`,
          price: "29",
          priceCurrency: "MXN",
          availability: "https://schema.org/PreOrder",
          availabilityStarts: CHECADOR_LAUNCH,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "29",
            priceCurrency: "MXN",
            valueAddedTaxIncluded: false,
            unitText: d.priceUnit,
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}
