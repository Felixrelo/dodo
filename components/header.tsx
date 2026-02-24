"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import brandConfig from "@/brand.json";

const services = [
  { name: "Privatumzug", href: "/privatumzug" },
  { name: "Fernumzug", href: "/fernumzug" },
  { name: "Entrümpelung", href: "/entruempelung" },
  { name: "Möbelmontage", href: "/moebelmontage" },
  { name: "Halteverbotszone", href: "/halteverbotszone" },
  { name: "Einlagerung", href: "/einlagerung" },
  { name: "Verpackungsservice", href: "/verpackungsservice" },
];

function FlagDE({ className = "w-5 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="160" fill="#000" />
      <rect y="160" width="640" height="160" fill="#D00" />
      <rect y="320" width="640" height="160" fill="#FFCE00" />
    </svg>
  );
}

function FlagEN({ className = "w-5 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="480" fill="#012169" />
      <path d="M75 0l244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0h75z" fill="#fff" />
      <path d="M424 281l216 159v40L369 281h55zm-184 20l6 35L54 480H0l240-179zM640 0v3L391 191l2-44L590 0h50zM0 0l239 176h-60L0 42V0z" fill="#C8102E" />
      <path d="M241 0v480h160V0H241zM0 160v160h640V160H0z" fill="#fff" />
      <path d="M273 0v480h96V0h-96zM0 192v96h640v-96H0z" fill="#C8102E" />
    </svg>
  );
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState<"de" | "en">("de");
  const pathname = usePathname();

  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center">
            <Image src="/logo-inverted.png" alt={brandConfig.company.name} width={160} height={60} className="h-12 w-auto" priority />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <div className="relative">
              <button onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors">
                Leistungen
                <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-2 bg-[#1a1a1a] rounded-lg shadow-lg border border-white/10 py-2 min-w-[200px]">
                  {services.map((service) => (
                    <Link key={service.href} href={service.href} className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/10 hover:text-white" onClick={() => setServicesOpen(false)}>
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/staedte" className="text-gray-300 hover:text-white transition-colors">Standorte</Link>
            <Link href="/#contact" className="text-gray-300 hover:text-white transition-colors">Kontakt</Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a href={`tel:${brandConfig.company.phone}`} className="flex items-center font-semibold" style={{ color: primaryColor }}>
              <Phone className="h-4 w-4 mr-2" />{brandConfig.company.phone}
            </a>
            <div className="relative">
              <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition-colors">
                {lang === "de" ? <FlagDE /> : <FlagEN />}
                <span className="text-sm text-gray-300 uppercase">{lang}</span>
                <ChevronDown className={`h-3 w-3 text-gray-400 transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-2 bg-[#1a1a1a] rounded-lg shadow-lg border border-white/10 py-1 min-w-[120px]">
                  <button onClick={() => { setLang("de"); setLangOpen(false); }} className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 ${lang === "de" ? "text-white" : "text-gray-400"}`}>
                    <FlagDE /> Deutsch
                  </button>
                  <button onClick={() => { setLang("en"); setLangOpen(false); }} className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 ${lang === "en" ? "text-white" : "text-gray-400"}`}>
                    <FlagEN /> English
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <div className="relative">
              <button onClick={() => setLangOpen(!langOpen)} className="p-2 rounded-lg">
                {lang === "de" ? <FlagDE /> : <FlagEN />}
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-2 bg-[#1a1a1a] rounded-lg shadow-lg border border-white/10 py-1 min-w-[120px]">
                  <button onClick={() => { setLang("de"); setLangOpen(false); }} className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 ${lang === "de" ? "text-white" : "text-gray-400"}`}>
                    <FlagDE /> Deutsch
                  </button>
                  <button onClick={() => { setLang("en"); setLangOpen(false); }} className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 ${lang === "en" ? "text-white" : "text-gray-400"}`}>
                    <FlagEN /> English
                  </button>
                </div>
              )}
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-lg text-gray-300">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col space-y-4">
              <div className="text-white font-medium">Leistungen</div>
              {services.map((service) => (
                <Link key={service.href} href={service.href} className="text-gray-400 pl-4" onClick={() => setIsOpen(false)}>{service.name}</Link>
              ))}
              <Link href="/staedte" className="text-gray-300 font-medium" onClick={() => setIsOpen(false)}>Standorte</Link>
              <Link href="/#contact" className="text-gray-300 font-medium" onClick={() => setIsOpen(false)}>Kontakt</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
