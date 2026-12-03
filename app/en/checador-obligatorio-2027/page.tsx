import type { Metadata } from "next";
import ChecadorPage from "@/components/ChecadorPage";
import { buildChecadorMetadata } from "@/lib/checador";

export const metadata: Metadata = buildChecadorMetadata("en");

export default function Page() {
  return <ChecadorPage lang="en" />;
}
