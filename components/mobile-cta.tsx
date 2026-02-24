"use client";

import { Phone, ArrowRight } from "lucide-react";
import brandConfig from "@/brand.json";

export function MobileCTA() {
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";
  const ctaUrl = brandConfig.cta?.primary?.url || "/angebot";
  const ctaText = brandConfig.cta?.primary?.text || "Angebot anfordern";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0a0a0a] border-t border-white/10 pb-safe">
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
