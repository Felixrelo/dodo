import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import brandConfig from "@/brand.json";

const services = [
  { name: "Privatumzug", href: "/privatumzug" },
  { name: "Fernumzug", href: "/fernumzug" },
  { name: "Entrümpelung", href: "/entruempelung" },
  { name: "Möbelmontage", href: "/moebelmontage" },
  { name: "Halteverbotszone", href: "/halteverbotszone" },
];

const legal = [
  { name: "Impressum", href: "/impressum" },
  { name: "Datenschutz", href: "/datenschutz" },
];

export function Footer() {
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";

  return (
    <footer className="bg-[#0a0a0a] text-gray-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Image src="/logo-inverted.png" alt={brandConfig.company.name} width={160} height={60} className="h-14 w-auto mb-2" />
            <p className="text-sm mb-4">{brandConfig.company.tagline || "Ihr zuverlässiger Partner für professionelle Umzüge."}</p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center"><Phone className="h-4 w-4 mr-2" style={{ color: primaryColor }} />{brandConfig.company.phone}</div>
              <div className="flex items-center"><Mail className="h-4 w-4 mr-2" style={{ color: primaryColor }} />{brandConfig.company.email}</div>
              <div className="flex items-start"><MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" style={{ color: primaryColor }} /><span>{brandConfig.company.address?.street}, {brandConfig.company.address?.postalCode} {brandConfig.company.address?.city}</span></div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Leistungen</h4>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.href}><Link href={service.href} className="hover:text-white transition-colors">{service.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Servicegebiete</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/staedte" className="hover:text-white transition-colors">Alle Standorte</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm">
              {legal.map((item) => (
                <li key={item.href}><Link href={item.href} className="hover:text-white transition-colors">{item.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-sm text-center space-y-2">
          <p>&copy; {new Date().getFullYear()} {brandConfig.company.name}. Alle Rechte vorbehalten.</p>
          <p>Made by <a href="https://www.relofair.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">Relofair</a></p>
        </div>
      </div>
    </footer>
  );
}
