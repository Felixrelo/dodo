import { CheckCircle, Shield, Clock, Users } from "lucide-react";
import brandConfig from "@/brand.json";

const features = [
  { icon: CheckCircle, title: "Festpreisgarantie", description: "Keine versteckten Kosten. Der vereinbarte Preis ist der Endpreis." },
  { icon: Shield, title: "Vollversichert", description: "Ihr Hab und Gut ist während des gesamten Umzugs versichert." },
  { icon: Clock, title: "Pünktlich & Zuverlässig", description: "Wir halten uns an vereinbarte Termine und Zeitfenster." },
  { icon: Users, title: "Erfahrenes Team", description: "Geschulte Mitarbeiter mit jahrelanger Umzugserfahrung." },
];

export function Trust() {
  const primaryColor = brandConfig.theme?.colors?.primary || "#E8870C";

  return (
    <section className="py-16 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4" style={{ backgroundColor: `${primaryColor}20` }}>
                <feature.icon className="h-7 w-7" style={{ color: primaryColor }} />
              </div>
              <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
