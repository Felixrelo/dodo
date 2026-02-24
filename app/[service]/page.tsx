import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone, ArrowRight, CheckCircle, Star } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getServiceBySlug, getAllServiceSlugs, services as allServices } from "@/data/services";
import brandConfig from "@/brand.json";

interface PageProps {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map((service) => ({ service }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";
  const ctaUrl = service.ctaUrl || "/angebot";

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-[#0a0a0a] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="flex flex-wrap gap-3 mb-6">
                {["Kostenlose Besichtigung", "Festpreisgarantie", "100% Versichert"].map((badge) => (
                  <div key={badge} className="flex items-center bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                    <CheckCircle className="h-4 w-4 mr-2" style={{ color: primaryColor }} />
                    <span className="text-sm font-medium">{badge}</span>
                  </div>
                ))}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {service.headline}
              </h1>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl">{service.description}</p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Link
                  href={ctaUrl}
                  className="inline-flex items-center text-black px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: primaryColor }}
                >
                  Kostenloses Angebot <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <a
                  href={`tel:${brandConfig.company.phone}`}
                  className="inline-flex items-center bg-white/5 border border-white/10 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  <Phone className="mr-2 h-5 w-5" /> Jetzt anrufen
                </a>
              </div>

              <div className="flex items-center gap-1">
                <div className="flex">
                  {[1,2,3,4,5].map((i) => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <span className="font-semibold text-sm ml-1">5.0</span>
                <span className="text-gray-500 text-sm ml-1">– 31 Google Bewertungen</span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-[#111111]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white mb-8">Ihre Vorteile</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3 bg-[#1a1a1a] rounded-xl p-5 border border-white/10">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: primaryColor }} />
                  <span className="text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white mb-8">So läuft&apos;s ab</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.process.map((step, index) => (
                <div key={index} className="relative">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-black font-bold mb-4" style={{ backgroundColor: primaryColor }}>
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-[#111111]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Häufige Fragen</h2>
            <div className="space-y-4">
              {service.faqs.map((faq, index) => (
                <div key={index} className="bg-[#1a1a1a] rounded-xl p-5 border border-white/10">
                  <h3 className="font-semibold text-white mb-2">{faq.question}</h3>
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#0a0a0a]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Jetzt {service.name} anfragen</h2>
            <p className="text-gray-400 mb-8">Fordern Sie Ihr kostenloses und unverbindliches Angebot an.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={ctaUrl}
                className="inline-flex items-center justify-center text-black px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: primaryColor }}
              >
                Kostenloses Angebot <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <a
                href={`tel:${brandConfig.company.phone}`}
                className="inline-flex items-center justify-center border-2 px-8 py-4 rounded-xl font-semibold transition-colors"
                style={{ borderColor: primaryColor, color: primaryColor }}
              >
                <Phone className="mr-2 h-5 w-5" /> {brandConfig.company.phone}
              </a>
            </div>
          </div>
        </section>

        {/* Other Services */}
        <section className="py-16 bg-[#111111]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white mb-6">Weitere Leistungen</h2>
            <div className="flex flex-wrap gap-3">
              {allServices
                .filter((s) => s.slug !== service.slug)
                .map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}`}
                    className="px-4 py-2 bg-[#1a1a1a] rounded-full border border-white/10 text-gray-300 hover:text-white hover:border-white/20 transition-colors"
                  >
                    {s.name}
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
