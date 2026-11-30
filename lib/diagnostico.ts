import {
  recommendPlan,
  type PlanId,
  PLAN_PRICE,
  ONE_TIME_GESTION_MXN,
  ONE_TIME_APP_MXN,
} from "@/lib/pricing";

/**
 * Cálculo del diagnóstico — función PURA (brief 1.3). La IA solo redacta; los
 * números (plan, precio, tiempo, ahorro, ruta de migración, prioridad) salen de
 * aquí, nunca de la IA. Trabaja sobre ids estables; las etiquetas visibles están
 * en lib/diagnosticoContent.ts.
 */

export type Giro = "construccion" | "petrolero" | "comercio" | "manufactura" | "servicios" | "salud" | "otro";
export type Empleados = "1-5" | "6-15" | "16-50" | "51-200" | "200+";
export type Horas = "<5" | "5-15" | "15-30" | "30+";
export type Cuando = "este-mes" | "1-3-meses" | "explorando";
export type UsanHoy = "excel" | "aspel" | "contpaqi" | "sap" | "odoo" | "monday" | "papel" | "sistema-viejo" | "nada";
export type Area = "crm" | "compras" | "almacen" | "cfdi" | "proyectos" | "mantenimiento" | "rh" | "reportes" | "hse";
export type Dolor =
  | "doble-captura" | "inventario" | "reportes-lentos" | "errores-factura"
  | "compras-sin-control" | "depende-persona" | "sin-vision-campo";

export interface DiagAnswers {
  giro: Giro | "";
  empleados: Empleados | "";
  users: number;
  usanHoy: UsanHoy[];
  areas: Area[];
  dolores: Dolor[];
  horas: Horas | "";
  cuando: Cuando | "";
  nota?: string;
}

export type MigrationKind = "contpaqi-aspel" | "monday" | "excel" | "none";

export interface DiagResult {
  modules: Area[];
  moduleCount: number;
  plan: PlanId;
  planPriceMXN: number;
  oneTimeMXN: number;
  timeWeeksKey: "corto" | "medio" | "largo";
  savingsPerMonthMXN: number;
  hoursMid: number;
  migration: { kind: MigrationKind; href?: string };
  priority: "alta" | "normal";
}

const HOURS_MID: Record<Horas, number> = { "<5": 3, "5-15": 10, "15-30": 22, "30+": 35 };

export function computeDiagnostico(a: DiagAnswers): DiagResult {
  const mods = new Set<Area>(a.areas);
  // Dolores que implican un módulo concreto (brief 1.3).
  if (a.dolores.includes("inventario")) mods.add("almacen");
  if (a.dolores.includes("compras-sin-control")) mods.add("compras");
  if (a.dolores.includes("errores-factura")) mods.add("cfdi");
  if (a.dolores.includes("reportes-lentos")) mods.add("reportes");
  if (a.dolores.includes("sin-vision-campo")) mods.add("proyectos");
  if (mods.size === 0) mods.add("crm"); // nunca 0 módulos
  const modules = Array.from(mods);
  const moduleCount = modules.length;

  const needsCFDI = modules.includes("cfdi");
  const needsIntegration = a.usanHoy.some((u) => u === "contpaqi" || u === "aspel" || u === "sap");
  const users = Number.isFinite(a.users) && a.users > 0 ? a.users : 1;
  const plan = recommendPlan({ moduleCount, users, needsCFDI, needsIntegration });

  // App web pequeña (1-2 módulos, sin CFDI ni integración) → pago único menor.
  const oneTimeMXN = moduleCount <= 2 && !needsCFDI && !needsIntegration ? ONE_TIME_APP_MXN : ONE_TIME_GESTION_MXN;

  const timeWeeksKey: DiagResult["timeWeeksKey"] = moduleCount <= 2 ? "corto" : moduleCount === 3 ? "medio" : "largo";

  const hoursMid = a.horas ? HOURS_MID[a.horas] : 3;
  const savingsPerMonthMXN = Math.round(hoursMid * 4.3 * 0.6 * 90);

  let migration: DiagResult["migration"] = { kind: "none" };
  if (a.usanHoy.includes("contpaqi") || a.usanHoy.includes("aspel")) migration = { kind: "contpaqi-aspel", href: "/migracion" };
  else if (a.usanHoy.includes("monday")) migration = { kind: "monday", href: "/alternativa-a-monday" };
  else if (a.usanHoy.includes("excel") || a.usanHoy.includes("papel")) migration = { kind: "excel", href: "/migracion" };

  const bigCompany = a.empleados === "16-50" || a.empleados === "51-200" || a.empleados === "200+";
  const priority: "alta" | "normal" = a.cuando === "este-mes" && bigCompany ? "alta" : "normal";

  return {
    modules,
    moduleCount,
    plan,
    planPriceMXN: PLAN_PRICE[plan],
    oneTimeMXN,
    timeWeeksKey,
    savingsPerMonthMXN,
    hoursMid,
    migration,
    priority,
  };
}
