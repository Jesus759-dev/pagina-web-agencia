import type { Metadata } from "next";
import ChecadorPage from "@/components/ChecadorPage";
import { buildChecadorMetadata } from "@/lib/checador";

export const metadata: Metadata = buildChecadorMetadata("es");

export default function Page() {
  return <ChecadorPage lang="es" />;
}
