import Link from "next/link";
import { MapPin, Navigation, ArrowRight } from "lucide-react";
import brandConfig from "@/brand.json";
import { cities } from "@/data/cities";

export function ServiceAreas() {
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";
  const address = brandConfig.company.address;
  const mapQuery = encodeURIComponent(`${address.street}, ${address.postalCode} ${address.city}`);

  return (
    <section id="service-areas" className="relative py-20 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6">
              <Navigation className="h-4 w-4" style={{ color: primaryColor }} />
              <span className="text-sm text-gray-300">Ihr Umzugspartner in der Region</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Unser Servicegebiet</h2>
            <p className="text-lg text-gray-400 mb-8 max-w-lg">
              Von Neuenkirchen aus sind wir für Sie in der gesamten Region und deutschlandweit im Einsatz. Kurze Wege, schnelle Hilfe – Ihr Umzug ist bei uns in besten Händen.
            </p>

            <div className="mb-8">
              <div className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">Hauptstandort</div>
              <div className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full font-medium">
                <MapPin className="h-4 w-4" />
                Neuenkirchen
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/angebot" className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-black hover:opacity-90 transition-opacity" style={{ backgroundColor: primaryColor }}>
                Angebot erhalten <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                <MapPin className="h-4 w-4" /> Auf Google Maps
              </a>
            </div>
          </div>

          {/* Right side */}
          <div className="space-y-6">
            {/* Map embed */}
            <div className="rounded-xl overflow-hidden border border-white/10 aspect-video">
              <iframe
                title="Dodo Transporte Standort"
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${mapQuery}&zoom=11`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Service areas card */}
            <div className="bg-[#1a1a1a] rounded-xl border border-white/10 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white font-semibold text-lg">Wir kommen zu Ihnen</h3>
                  <p className="text-gray-400 text-sm">Im Umkreis von 100km und weiter</p>
                </div>
                <div className="px-3 py-1 rounded-full text-sm font-bold text-black" style={{ backgroundColor: primaryColor }}>
                  {cities.length}+ Orte
                </div>
              </div>

              <div className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">Weitere Servicegebiete</div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-6">
                {cities.slice(1, 13).map((city) => (
                  <Link key={city.slug} href={`/staedte/${city.slug}`} className="flex items-center gap-2 text-gray-300 text-sm hover:text-white transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: primaryColor }} />
                    {city.name}
                  </Link>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-sm text-gray-400 mb-3">
                  <span className="text-white font-medium">Ihr Ort nicht dabei?</span> Kein Problem! Wir führen Umzüge in ganz Deutschland durch. Kontaktieren Sie uns für ein individuelles Angebot.
                </p>
                <Link href="/staedte" className="inline-flex items-center text-sm font-semibold" style={{ color: primaryColor }}>
                  Gesamte Servicegebiet ansehen <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
