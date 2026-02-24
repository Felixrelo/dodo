import { CheckCircle, Phone, ArrowRight } from "lucide-react";
import brandConfig from "@/brand.json";
import { Counter } from "./counter";

const trustBadges = ["Kostenlose Besichtigung", "Festpreisgarantie", "100% Versichert"];

export function Hero() {
  const ctaUrl = brandConfig.cta?.primary?.url || "/angebot";
  const ctaText = brandConfig.cta?.primary?.text || "Angebot anfordern";
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";

  return (
    <section className="relative bg-[#0a0a0a] text-white overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        <source src="/hero-video.mov" type="video/quicktime" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-[#0a0a0a]/60 to-transparent" />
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

          <a
            href="https://share.google/S06AD9Ebd3vLddoo4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-8 bg-white/5 border border-white/10 backdrop-blur-sm px-5 py-3 rounded-2xl hover:bg-white/10 transition-colors"
          >
            <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-white font-bold text-sm">5.0</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
              </div>
              <span className="text-gray-400 text-xs">31 Google Bewertungen</span>
            </div>
          </a>

          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex items-center gap-8 flex-wrap">
              <Counter value={3000} label="Umzüge" color={primaryColor} />
              <Counter value={1650} label="Zufriedene Kunden" color={primaryColor} />
              <Counter value={10} label="Jahre Erfahrung" color={primaryColor} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
