import type { MetadataRoute } from "next";
import { SERVICE_SLUGS } from "@/lib/serviceContent";
import { PRODUCT_SLUGS } from "@/lib/productContent";
import { GUIDE_SLUGS } from "@/lib/guidesContent";

const BASE = "https://neuroviasystems.com.mx";

/**
 * Sitemap: the homepage plus one dedicated local-SEO landing page per
 * service (app/<slug>/page.tsx). The `images`/`videos` extensions on the
 * homepage help Google index the project screenshots and showcase video.
 *
 * Hash-fragment anchors (#servicios, #proyectos, …) are NOT added — Google
 * treats them as the same URL as "/", so listing them would only pollute
 * Search Console reports. The real service routes below, however, ARE
 * distinct URLs and must be listed so Google discovers and ranks them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const servicePages: MetadataRoute.Sitemap = SERVICE_SLUGS.flatMap((slug) => {
    const alternates = {
      languages: {
        es: `${BASE}/${slug}`,
        en: `${BASE}/en/${slug}`,
      },
    };
    return [
      {
        url: `${BASE}/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
        alternates,
      },
      {
        url: `${BASE}/en/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates,
      },
    ];
  });

  // Productos propios: el índice y una ficha por producto, ES + EN.
  const productPages: MetadataRoute.Sitemap = ["", ...PRODUCT_SLUGS.map((s) => `/${s}`)].flatMap((sub) => {
    const alternates = {
      languages: {
        es: `${BASE}/productos${sub}`,
        en: `${BASE}/en/productos${sub}`,
      },
    };
    return [
      {
        url: `${BASE}/productos${sub}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: sub ? 0.8 : 0.7,
        alternates,
      },
      {
        url: `${BASE}/en/productos${sub}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: sub ? 0.7 : 0.6,
        alternates,
      },
    ];
  });

  // Guías: solo en español (el mercado es México), sin versión en inglés.
  const guidePages: MetadataRoute.Sitemap = [
    { url: `${BASE}/guias`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
    ...GUIDE_SLUGS.map((slug) => ({
      url: `${BASE}/guias/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  return [
    {
      url: BASE,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          es: BASE,
          en: `${BASE}/en`,
        },
      },
      images: [
        `${BASE}/projects/requisiciones-dashboard.png`,
        `${BASE}/projects/chemiservis-offshore.png`,
        `${BASE}/projects/chemiservis-hidraulica.png`,
        `${BASE}/projects/chemiservis-login.jpg`,
        `${BASE}/projects/royers-construction.jpg`,
        `${BASE}/projects/provalsa.jpg`,
      ],
      videos: [
        {
          title: "Neurovia Systems — Presentación institucional",
          thumbnail_loc: `${BASE}/projects/requisiciones-dashboard.png`,
          description:
            "Conoce cómo Neurovia Systems desarrolla software con inteligencia artificial, automatización empresarial y plataformas web para empresas en Latinoamérica.",
          content_loc: `${BASE}/videos/neurovia-showcase.mp4`,
          family_friendly: "yes",
          live: "no",
        },
      ],
    },
    {
      url: `${BASE}/en`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          es: BASE,
          en: `${BASE}/en`,
        },
      },
    },
    {
      url: `${BASE}/nosotros`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          es: `${BASE}/nosotros`,
          en: `${BASE}/en/nosotros`,
        },
      },
    },
    {
      url: `${BASE}/en/nosotros`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: {
        languages: {
          es: `${BASE}/nosotros`,
          en: `${BASE}/en/nosotros`,
        },
      },
    },
    {
      url: `${BASE}/precios`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          es: `${BASE}/precios`,
          en: `${BASE}/en/precios`,
        },
      },
    },
    {
      url: `${BASE}/en/precios`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          es: `${BASE}/precios`,
          en: `${BASE}/en/precios`,
        },
      },
    },
    {
      url: `${BASE}/alternativa-a-monday`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          es: `${BASE}/alternativa-a-monday`,
          en: `${BASE}/en/alternativa-a-monday`,
        },
      },
    },
    {
      url: `${BASE}/en/alternativa-a-monday`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          es: `${BASE}/alternativa-a-monday`,
          en: `${BASE}/en/alternativa-a-monday`,
        },
      },
    },
    {
      url: `${BASE}/diagnostico`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: { es: `${BASE}/diagnostico`, en: `${BASE}/en/diagnostico` } },
    },
    {
      url: `${BASE}/en/diagnostico`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: { languages: { es: `${BASE}/diagnostico`, en: `${BASE}/en/diagnostico` } },
    },
    {
      url: `${BASE}/migracion`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: { es: `${BASE}/migracion`, en: `${BASE}/en/migracion` } },
    },
    {
      url: `${BASE}/en/migracion`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: { languages: { es: `${BASE}/migracion`, en: `${BASE}/en/migracion` } },
    },
    {
      url: `${BASE}/checador-obligatorio-2027`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: { es: `${BASE}/checador-obligatorio-2027`, en: `${BASE}/en/checador-obligatorio-2027` } },
    },
    {
      url: `${BASE}/en/checador-obligatorio-2027`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
      alternates: { languages: { es: `${BASE}/checador-obligatorio-2027`, en: `${BASE}/en/checador-obligatorio-2027` } },
    },
    {
      url: `${BASE}/casos-de-exito`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          es: `${BASE}/casos-de-exito`,
          en: `${BASE}/en/casos-de-exito`,
        },
      },
    },
    {
      url: `${BASE}/en/casos-de-exito`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          es: `${BASE}/casos-de-exito`,
          en: `${BASE}/en/casos-de-exito`,
        },
      },
    },
    {
      url: `${BASE}/sistemas`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: {
        languages: {
          es: `${BASE}/sistemas`,
          en: `${BASE}/en/sistemas`,
        },
      },
    },
    {
      url: `${BASE}/en/sistemas`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: {
          es: `${BASE}/sistemas`,
          en: `${BASE}/en/sistemas`,
        },
      },
    },
    {
      url: `${BASE}/agenda`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE}/aviso-de-privacidad`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    ...servicePages,
    ...productPages,
    ...guidePages,
  ];
}
