import type { Metadata } from "next";
import MigracionPage from "@/components/MigracionPage";
import { buildMigracionMetadata } from "@/lib/migracionContent";

export const metadata: Metadata = buildMigracionMetadata("es");

export default function Page() {
  return <MigracionPage lang="es" />;
}
