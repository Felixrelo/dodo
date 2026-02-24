import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Entrümpelung anfragen | Dodo Transporte & Umzüge",
  description: "Fordern Sie jetzt Ihr kostenloses Angebot für eine professionelle Entrümpelung an.",
};

export default function EntruempelungQuotePage() {
  return (
    <>
      <Header />
      <main className="bg-[#0a0a0a]">
        <iframe
          src="https://funnel.relofair.com/entruempelung?utm_source=dodoumzug&lang=de"
          className="w-full border-0"
          style={{ height: "calc(100vh - 64px)" }}
          title="Entrümpelung anfragen"
          allow="geolocation"
        />
      </main>
      <Footer />
    </>
  );
}
