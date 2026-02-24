export type City = {
  name: string;
  slug: string;
  state?: string;
  population?: string;
  description?: string;
  districts?: string[];
  postalCodes?: string[];
};

export const cities: City[] = [
  // Hauptstandort
  { name: "Neuenkirchen", slug: "neuenkirchen", state: "NRW", description: "Professionelle Umzüge in Neuenkirchen und Umgebung – direkt vor Ort." },
  // Kreis Steinfurt
  { name: "Rheine", slug: "rheine", state: "NRW", description: "Ihr Umzugspartner für Rheine – schnell, sicher und zuverlässig." },
  { name: "Emsdetten", slug: "emsdetten", state: "NRW", description: "Umzüge in Emsdetten zum Festpreis – stressfrei umziehen." },
  { name: "Steinfurt", slug: "steinfurt", state: "NRW", description: "Professionelle Umzüge in Steinfurt und Borghorst." },
  { name: "Greven", slug: "greven", state: "NRW", description: "Zuverlässige Umzüge in Greven – von Profis für Sie." },
  { name: "Ibbenbüren", slug: "ibbenbueren", state: "NRW", description: "Umzugsservice in Ibbenbüren – kompetent und günstig." },
  { name: "Lengerich", slug: "lengerich", state: "NRW", description: "Umzüge in Lengerich – Ihr lokaler Umzugspartner." },
  { name: "Wettringen", slug: "wettringen", state: "NRW", description: "Umzüge in Wettringen – nah, schnell, zuverlässig." },
  { name: "Saerbeck", slug: "saerbeck", state: "NRW", description: "Professionelle Umzüge in Saerbeck." },
  { name: "Mettingen", slug: "mettingen", state: "NRW", description: "Umzugsservice in Mettingen – faire Preise, top Service." },
  { name: "Recke", slug: "recke", state: "NRW", description: "Umzüge in Recke – Ihr Partner vor Ort." },
  { name: "Hopsten", slug: "hopsten", state: "NRW", description: "Professionelle Umzüge in Hopsten und Umgebung." },
  { name: "Hörstel", slug: "hoerstel", state: "NRW", description: "Umzüge in Hörstel – pünktlich und zuverlässig." },
  { name: "Ochtrup", slug: "ochtrup", state: "NRW", description: "Umzugsservice in Ochtrup zum Festpreis." },
  { name: "Metelen", slug: "metelen", state: "NRW", description: "Umzüge in Metelen – stressfrei umziehen." },
  { name: "Laer", slug: "laer", state: "NRW", description: "Professionelle Umzüge in Laer." },
  { name: "Nordwalde", slug: "nordwalde", state: "NRW", description: "Umzüge in Nordwalde – Ihr lokaler Partner." },
  { name: "Altenberge", slug: "altenberge", state: "NRW", description: "Umzugsservice in Altenberge." },
  // Münsterland & Umgebung
  { name: "Münster", slug: "muenster", state: "NRW", description: "Umzüge in Münster – Ihre professionelle Umzugsfirma." },
  { name: "Warendorf", slug: "warendorf", state: "NRW", description: "Umzüge in Warendorf und Umgebung." },
  { name: "Coesfeld", slug: "coesfeld", state: "NRW", description: "Professionelle Umzüge in Coesfeld." },
  { name: "Ahaus", slug: "ahaus", state: "NRW", description: "Umzugsservice in Ahaus – schnell und günstig." },
  { name: "Gronau", slug: "gronau", state: "NRW", description: "Umzüge in Gronau – nah an der Grenze, top Service." },
  { name: "Bocholt", slug: "bocholt", state: "NRW", description: "Professionelle Umzüge in Bocholt." },
  { name: "Borken", slug: "borken", state: "NRW", description: "Umzüge in Borken – zuverlässig und fair." },
  { name: "Dülmen", slug: "duelmen", state: "NRW", description: "Umzugsservice in Dülmen." },
  { name: "Telgte", slug: "telgte", state: "NRW", description: "Umzüge in Telgte – Ihr Umzugspartner." },
  { name: "Ladbergen", slug: "ladbergen", state: "NRW", description: "Professionelle Umzüge in Ladbergen." },
  { name: "Tecklenburg", slug: "tecklenburg", state: "NRW", description: "Umzüge in Tecklenburg und Umgebung." },
  // Osnabrück & Niedersachsen
  { name: "Osnabrück", slug: "osnabrueck", state: "Niedersachsen", description: "Umzüge in Osnabrück – professionell und stressfrei." },
  { name: "Bramsche", slug: "bramsche", state: "Niedersachsen", description: "Umzugsservice in Bramsche." },
  { name: "Georgsmarienhütte", slug: "georgsmarienhuette", state: "Niedersachsen", description: "Umzüge in Georgsmarienhütte." },
  { name: "Melle", slug: "melle", state: "Niedersachsen", description: "Professionelle Umzüge in Melle." },
  { name: "Bad Bentheim", slug: "bad-bentheim", state: "Niedersachsen", description: "Umzüge in Bad Bentheim – nah an der Grenze." },
  { name: "Nordhorn", slug: "nordhorn", state: "Niedersachsen", description: "Umzugsservice in Nordhorn." },
  { name: "Lingen", slug: "lingen", state: "Niedersachsen", description: "Umzüge in Lingen (Ems) – schnell und zuverlässig." },
  { name: "Meppen", slug: "meppen", state: "Niedersachsen", description: "Professionelle Umzüge in Meppen." },
  { name: "Papenburg", slug: "papenburg", state: "Niedersachsen", description: "Umzüge in Papenburg und Umgebung." },
  // Weitere NRW Städte
  { name: "Bielefeld", slug: "bielefeld", state: "NRW", description: "Umzüge in Bielefeld – professionell und günstig." },
  { name: "Gütersloh", slug: "guetersloh", state: "NRW", description: "Umzugsservice in Gütersloh." },
  { name: "Herford", slug: "herford", state: "NRW", description: "Professionelle Umzüge in Herford." },
  { name: "Minden", slug: "minden", state: "NRW", description: "Umzüge in Minden – Ihr Umzugspartner." },
  { name: "Detmold", slug: "detmold", state: "NRW", description: "Umzugsservice in Detmold und Lippe." },
  { name: "Paderborn", slug: "paderborn", state: "NRW", description: "Professionelle Umzüge in Paderborn." },
  { name: "Hamm", slug: "hamm", state: "NRW", description: "Umzüge in Hamm – schnell und stressfrei." },
  { name: "Dortmund", slug: "dortmund", state: "NRW", description: "Umzüge in Dortmund – Ihr zuverlässiger Partner." },
  { name: "Essen", slug: "essen", state: "NRW", description: "Professionelle Umzüge in Essen." },
  // Niederlande
  { name: "Enschede", slug: "enschede", state: "Niederlande", description: "Umzüge nach und von Enschede – grenzüberschreitend umziehen." },
  { name: "Hengelo", slug: "hengelo", state: "Niederlande", description: "Internationale Umzüge Hengelo – Deutschland-Niederlande." },
  { name: "Almelo", slug: "almelo", state: "Niederlande", description: "Umzüge nach Almelo – Ihr Partner für NL-Umzüge." },
  { name: "Oldenzaal", slug: "oldenzaal", state: "Niederlande", description: "Grenzüberschreitende Umzüge Oldenzaal." },
  { name: "Deventer", slug: "deventer", state: "Niederlande", description: "Umzüge nach Deventer – professionell über die Grenze." },
  { name: "Zwolle", slug: "zwolle", state: "Niederlande", description: "Internationale Umzüge nach Zwolle." },
  { name: "Apeldoorn", slug: "apeldoorn", state: "Niederlande", description: "Umzüge nach Apeldoorn – Deutschland-Niederlande." },
  { name: "Arnhem", slug: "arnhem", state: "Niederlande", description: "Professionelle Umzüge nach Arnhem." },
  { name: "Nijmegen", slug: "nijmegen", state: "Niederlande", description: "Umzüge nach Nijmegen – grenzüberschreitend." },
  { name: "Amsterdam", slug: "amsterdam", state: "Niederlande", description: "Internationale Umzüge nach Amsterdam." },
  { name: "Utrecht", slug: "utrecht", state: "Niederlande", description: "Umzüge nach Utrecht – Ihr Partner für die Niederlande." },
  { name: "Rotterdam", slug: "rotterdam", state: "Niederlande", description: "Professionelle Umzüge nach Rotterdam." },
  { name: "Den Haag", slug: "den-haag", state: "Niederlande", description: "Umzüge nach Den Haag – Deutschland-Niederlande." },
  { name: "Eindhoven", slug: "eindhoven", state: "Niederlande", description: "Internationale Umzüge nach Eindhoven." },
];

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}

export function getAllCitySlugs(): string[] {
  return cities.map((city) => city.slug);
}
