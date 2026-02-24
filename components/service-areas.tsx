import { MapPin } from "lucide-react";
import brandConfig from "@/brand.json";

export function ServiceAreas() {
  const areas = brandConfig.serviceAreas || [];
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";
  const googleMapsUrl = brandConfig.links?.googleMaps || "#";

  return (
    <section id="service-areas" className="py-20 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Unser Servicegebiet</h2>
          <p className="text-lg text-gray-400">Wir sind für Sie in der gesamten Region unterwegs.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex flex-wrap gap-3">
              {areas.map((area: string) => (
                <div key={area} className="flex items-center gap-2 bg-[#1a1a1a] px-4 py-2 rounded-full border border-white/10">
                  <MapPin className="h-4 w-4" style={{ color: primaryColor }} />
                  <span className="font-medium text-gray-300">{area}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <p className="text-gray-400 mb-4">
                Auch wenn Ihr Ort nicht aufgeführt ist – kontaktieren Sie uns!
                Wir führen Umzüge in ganz Deutschland durch.
              </p>
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold" style={{ color: primaryColor }}>
                <MapPin className="h-5 w-5" />
                Auf Google Maps ansehen
              </a>
            </div>
          </div>
          <div className="bg-[#1a1a1a] rounded-xl aspect-video flex items-center justify-center border border-white/10">
            <div className="text-gray-500 text-center p-8">
              <MapPin className="h-12 w-12 mx-auto mb-2" style={{ color: primaryColor }} />
              <p>Karte wird geladen...</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
