import { ClipboardList, Eye, Truck, ThumbsUp } from "lucide-react";
import brandConfig from "@/brand.json";

const steps = [
  { icon: ClipboardList, title: "Anfrage senden", description: "Füllen Sie unser kurzes Formular aus oder rufen Sie uns an." },
  { icon: Eye, title: "Kostenlose Besichtigung", description: "Wir kommen vorbei und erstellen ein unverbindliches Angebot." },
  { icon: Truck, title: "Umzugstag", description: "Unser erfahrenes Team kümmert sich um den kompletten Umzug." },
  { icon: ThumbsUp, title: "Fertig!", description: "Sie genießen Ihr neues Zuhause – stressfrei angekommen." },
];

export function Process() {
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";

  return (
    <section id="process" className="py-20 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">So funktioniert's</h2>
          <p className="text-lg text-gray-400">In vier einfachen Schritten zu Ihrem stressfreien Umzug.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: `${primaryColor}20` }}>
                <step.icon className="h-8 w-8" style={{ color: primaryColor }} />
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-black text-sm font-bold flex items-center justify-center" style={{ backgroundColor: primaryColor }}>
                  {index + 1}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
