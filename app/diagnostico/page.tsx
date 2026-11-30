import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DiagnosticoPage from "@/components/DiagnosticoPage";
import { buildDiagnosticoMetadata, buildDiagnosticoJsonLd } from "@/lib/diagnosticoContent";

export const metadata: Metadata = buildDiagnosticoMetadata("es");

export default function Page() {
  return (
    <>
      <div className="no-print">
        <Navbar lang="es" />
      </div>
      <DiagnosticoPage lang="es" />
      <div className="no-print">
        <Footer lang="es" />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildDiagnosticoJsonLd("es")) }} />
    </>
  );
}
