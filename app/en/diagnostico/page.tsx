import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DiagnosticoPage from "@/components/DiagnosticoPage";
import { buildDiagnosticoMetadata, buildDiagnosticoJsonLd } from "@/lib/diagnosticoContent";

export const metadata: Metadata = buildDiagnosticoMetadata("en");

export default function Page() {
  return (
    <>
      <div className="no-print">
        <Navbar lang="en" />
      </div>
      <DiagnosticoPage lang="en" />
      <div className="no-print">
        <Footer lang="en" />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildDiagnosticoJsonLd("en")) }} />
    </>
  );
}
