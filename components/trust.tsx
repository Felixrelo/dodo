import Image from "next/image";
import brandConfig from "@/brand.json";

export function Trust() {
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";

  return (
    <section className="py-16 bg-[#111111] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
          <Image
            src="/logo-nav.png"
            alt={brandConfig.company.name}
            width={200}
            height={130}
            className="h-32 w-auto flex-shrink-0"
          />
          <div className="h-10 w-px bg-white/10 hidden sm:block" />
          <p className="text-gray-400 text-center sm:text-left max-w-xl">
            <span className="text-white font-semibold">Dodo Transporte</span> – Ihr professioneller Umzugspartner mit über 10 Jahren Erfahrung. Festpreisgarantie, volle Versicherung und ein erfahrenes Team für Ihren stressfreien Umzug.
          </p>
        </div>
      </div>
    </section>
  );
}
