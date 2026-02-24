import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Firmenumzug anfragen | Dodo Transporte & Umzüge",
  description: "Fordern Sie jetzt Ihr kostenloses Angebot für einen professionellen Firmenumzug an.",
};

export default function FirmenumzugQuotePage() {
  return (
    <>
      <Header />
      <main className="bg-[#0a0a0a]">
        <iframe
          src="https://funnel.relofair.com/firmenumzug?utm_source=dodoumzug&lang=de"
          className="w-full border-0"
          style={{ height: "calc(100vh - 64px)" }}
          title="Firmenumzug anfragen"
          allow="geolocation"
        />
      </main>
      <Footer />
    </>
  );
}
