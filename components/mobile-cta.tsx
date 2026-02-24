"use client";

import { useEffect, useState } from "react";
import { Phone, ArrowRight } from "lucide-react";
import brandConfig from "@/brand.json";

export function MobileCTA() {
  const [visible, setVisible] = useState(false);
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";
  const ctaUrl = brandConfig.cta?.primary?.url || "/angebot";
  const ctaText = brandConfig.cta?.primary?.text || "Angebot anfordern";

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0a0a0a] border-t border-white/10 pb-safe transition-transform duration-300 ${visible ? "translate-y-0" : "translate-y-full"}`}>
      <div className="grid grid-cols-2 divide-x divide-white/10">
        <a href={`tel:${brandConfig.company.phone}`} className="flex items-center justify-center gap-2 py-4 bg-[#1a1a1a] text-white hover:opacity-90 transition-opacity">
          <Phone className="w-5 h-5" />
          <span className="font-semibold">Anrufen</span>
        </a>
        <a href={ctaUrl} className="flex items-center justify-center gap-2 py-4 text-black hover:opacity-90 transition-opacity" style={{ backgroundColor: primaryColor }}>
          <span className="font-semibold">{ctaText}</span>
          <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
