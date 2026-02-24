import { CheckCircle, Phone, ArrowRight } from "lucide-react";
import brandConfig from "@/brand.json";

const trustBadges = ["Kostenlose Besichtigung", "Festpreisgarantie", "100% Versichert"];

export function Hero() {
  const ctaUrl = brandConfig.cta?.primary?.url || "/angebot";
  const ctaText = brandConfig.cta?.primary?.text || "Angebot anfordern";
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";

  return (
    <section className="relative bg-[#0a0a0a] text-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-3xl">
          <div className="flex flex-wrap gap-3 mb-8">
            {trustBadges.map((badge) => (
              <div key={badge} className="flex items-center bg-white/5 border border-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <CheckCircle className="h-4 w-4 mr-2" style={{ color: primaryColor }} />
                <span className="text-sm font-medium">{badge}</span>
              </div>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Ihr zuverlässiger Partner für{" "}
            <span style={{ color: primaryColor }}>stressfreie Umzüge</span>
          </h1>

          <p className="text-xl text-gray-400 mb-8 max-w-2xl">
            {brandConfig.company.tagline || "Professionelle Umzüge zum Festpreis"}. Von der Planung bis zur Möbelmontage – wir kümmern uns um alles.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href={ctaUrl} className="inline-flex items-center justify-center text-black px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity" style={{ backgroundColor: primaryColor }}>
              {ctaText} <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a href={`tel:${brandConfig.company.phone}`} className="inline-flex items-center justify-center bg-white/5 border border-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors">
              <Phone className="mr-2 h-5 w-5" /> Jetzt anrufen
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex items-center gap-8 flex-wrap">
              <div><div className="text-3xl font-bold" style={{ color: primaryColor }}>500+</div><div className="text-sm text-gray-500">Zufriedene Kunden</div></div>
              <div><div className="text-3xl font-bold" style={{ color: primaryColor }}>4.9</div><div className="text-sm text-gray-500">Google Bewertung</div></div>
              <div><div className="text-3xl font-bold" style={{ color: primaryColor }}>10+</div><div className="text-sm text-gray-500">Jahre Erfahrung</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
