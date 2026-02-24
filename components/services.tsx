import Link from "next/link";
import { Truck, Building2, Trash2, Wrench, ShieldCheck, Package, Warehouse, ArrowRight } from "lucide-react";
import brandConfig from "@/brand.json";

const serviceIcons: Record<string, any> = {
  "Privatumzug": Truck,
  "Firmenumzug": Building2,
  "Fernumzug": Truck,
  "Entrümpelung": Trash2,
  "Möbelmontage": Wrench,
  "Halteverbotszone": ShieldCheck,
  "Einlagerung": Warehouse,
  "Verpackungsservice": Package,
};

const serviceDescriptions: Record<string, string> = {
  "Privatumzug": "Stressfreier Umzug für Ihr Zuhause. Von der Verpackung bis zur Möbelmontage.",
  "Firmenumzug": "Professionelle Büroumzüge mit minimaler Ausfallzeit.",
  "Fernumzug": "Deutschlandweite Umzüge sicher und zuverlässig.",
  "Entrümpelung": "Schnelle und umweltgerechte Entrümpelung.",
  "Möbelmontage": "Fachgerechte Demontage und Montage Ihrer Möbel.",
  "Halteverbotszone": "Beantragung und Einrichtung von Halteverbotszonen.",
  "Einlagerung": "Sichere Zwischenlagerung für Ihre Möbel.",
  "Verpackungsservice": "Professionelles Verpacken Ihres gesamten Hausrats.",
};

export function Services() {
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";
  const services = brandConfig.services || [];

  return (
    <section id="services" className="py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Unsere Leistungen</h2>
          <p className="text-lg text-gray-400">Alles für Ihren erfolgreichen Umzug – von A bis Z professionell betreut.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service: string) => {
            const Icon = serviceIcons[service] || Truck;
            const slug = service.toLowerCase().replace(/ü/g, "ue").replace(/ö/g, "oe").replace(/ä/g, "ae").replace(/ß/g, "ss").replace(/\s+/g, "-");
            return (
              <Link key={service} href={`/${slug}`} className="group bg-[#1a1a1a] rounded-xl p-6 hover:bg-[#222222] transition-all duration-300 hover:-translate-y-1 border border-white/10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 transition-colors" style={{ backgroundColor: `${primaryColor}20` }}>
                  <Icon className="h-6 w-6" style={{ color: primaryColor }} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{service}</h3>
                <p className="text-gray-400 mb-4">{serviceDescriptions[service] || `Professioneller ${service}-Service.`}</p>
                <div className="flex items-center font-medium" style={{ color: primaryColor }}>
                  Mehr erfahren <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
