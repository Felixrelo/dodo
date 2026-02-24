import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kostenloses Angebot anfordern | Dodo Transporte & Umzüge",
  description: "Fordern Sie jetzt Ihr kostenloses und unverbindliches Umzugsangebot an. Festpreisgarantie und schnelle Antwort innerhalb von 24 Stunden.",
};

export default function QuotePage() {
  return (
    <>
      <Header />
      <main className="bg-[#0a0a0a]">
        <iframe
          src="https://funnel.relofair.com/?utm_source=dodoumzug&lang=de"
          className="w-full border-0"
          style={{ height: "calc(100vh - 64px)" }}
          title="Angebot anfordern"
          allow="geolocation"
        />
      </main>
      <Footer />
    </>
  );
}
