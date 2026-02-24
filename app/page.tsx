import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Trust } from "@/components/trust";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Reviews } from "@/components/reviews";
import { ServiceAreas } from "@/components/service-areas";
import { Contact } from "@/components/contact";
import { FAQ } from "@/components/faq";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services />
        <Process />
        <Reviews />
        <ServiceAreas />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
