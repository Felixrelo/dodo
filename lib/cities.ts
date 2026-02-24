export interface CityData {
  slug: string;
  name: string;
  state: string;
  population?: string;
  area?: string;
  districts?: string[];
  description: string;
  metaTitle: string;
  metaDescription: string;
}

function makeCity(name: string, slug: string, state: string, description: string, population?: string, districts?: string[]): CityData {
  return {
    slug,
    name,
    state,
    population,
    districts,
    description,
    metaTitle: `Umzugsunternehmen ${name} - Dodo Transporte & Umzüge`,
    metaDescription: `Professionelle Umzüge in ${name}. ✓ Festpreisgarantie ✓ Kostenlose Besichtigung ✓ Komplett versichert. Jetzt Angebot anfordern!`,
  };
}

export const cities: CityData[] = [
  // Hauptstandort
  makeCity("Neuenkirchen", "neuenkirchen", "NRW", "Professionelle Umzüge in Neuenkirchen und Umgebung – direkt vor Ort.", "14.000"),
  // Kreis Steinfurt
  makeCity("Rheine", "rheine", "NRW", "Ihr Umzugspartner für Rheine – schnell, sicher und zuverlässig.", "76.000"),
  makeCity("Emsdetten", "emsdetten", "NRW", "Umzüge in Emsdetten zum Festpreis – stressfrei umziehen.", "36.000"),
  makeCity("Steinfurt", "steinfurt", "NRW", "Professionelle Umzüge in Steinfurt und Borghorst.", "35.000"),
  makeCity("Greven", "greven", "NRW", "Zuverlässige Umzüge in Greven – von Profis für Sie.", "37.000"),
  makeCity("Ibbenbüren", "ibbenbueren", "NRW", "Umzugsservice in Ibbenbüren – kompetent und günstig.", "52.000"),
  makeCity("Lengerich", "lengerich", "NRW", "Umzüge in Lengerich – Ihr lokaler Umzugspartner.", "22.000"),
  makeCity("Wettringen", "wettringen", "NRW", "Umzüge in Wettringen – nah, schnell, zuverlässig.", "8.000"),
  makeCity("Saerbeck", "saerbeck", "NRW", "Professionelle Umzüge in Saerbeck.", "7.000"),
  makeCity("Mettingen", "mettingen", "NRW", "Umzugsservice in Mettingen – faire Preise, top Service.", "12.000"),
  makeCity("Recke", "recke", "NRW", "Umzüge in Recke – Ihr Partner vor Ort.", "12.000"),
  makeCity("Hopsten", "hopsten", "NRW", "Professionelle Umzüge in Hopsten und Umgebung.", "8.000"),
  makeCity("Hörstel", "hoerstel", "NRW", "Umzüge in Hörstel – pünktlich und zuverlässig.", "20.000"),
  makeCity("Ochtrup", "ochtrup", "NRW", "Umzugsservice in Ochtrup zum Festpreis.", "20.000"),
  makeCity("Metelen", "metelen", "NRW", "Umzüge in Metelen – stressfrei umziehen.", "6.500"),
  makeCity("Laer", "laer", "NRW", "Professionelle Umzüge in Laer.", "7.000"),
  makeCity("Nordwalde", "nordwalde", "NRW", "Umzüge in Nordwalde – Ihr lokaler Partner.", "10.000"),
  makeCity("Altenberge", "altenberge", "NRW", "Umzugsservice in Altenberge.", "10.000"),
  // Münsterland & Umgebung
  makeCity("Münster", "muenster", "NRW", "Umzüge in Münster – Ihre professionelle Umzugsfirma für die Universitätsstadt.", "315.000", ["Altstadt", "Gievenbeck", "Hiltrup", "Kinderhaus", "Handorf", "Wolbeck", "Roxel", "Amelsbüren"]),
  makeCity("Warendorf", "warendorf", "NRW", "Umzüge in Warendorf und Umgebung.", "38.000"),
  makeCity("Coesfeld", "coesfeld", "NRW", "Professionelle Umzüge in Coesfeld.", "37.000"),
  makeCity("Ahaus", "ahaus", "NRW", "Umzugsservice in Ahaus – schnell und günstig.", "40.000"),
  makeCity("Gronau", "gronau", "NRW", "Umzüge in Gronau – nah an der Grenze, top Service.", "48.000"),
  makeCity("Bocholt", "bocholt", "NRW", "Professionelle Umzüge in Bocholt.", "72.000"),
  makeCity("Borken", "borken", "NRW", "Umzüge in Borken – zuverlässig und fair.", "43.000"),
  makeCity("Dülmen", "duelmen", "NRW", "Umzugsservice in Dülmen.", "47.000"),
  makeCity("Telgte", "telgte", "NRW", "Umzüge in Telgte – Ihr Umzugspartner.", "20.000"),
  makeCity("Ladbergen", "ladbergen", "NRW", "Professionelle Umzüge in Ladbergen.", "7.000"),
  makeCity("Tecklenburg", "tecklenburg", "NRW", "Umzüge in Tecklenburg und Umgebung.", "9.000"),
  // Osnabrück & Niedersachsen
  makeCity("Osnabrück", "osnabrueck", "Niedersachsen", "Umzüge in Osnabrück – professionell und stressfrei.", "165.000", ["Innenstadt", "Wüste", "Schinkel", "Haste", "Dodesheide", "Sutthausen"]),
  makeCity("Bramsche", "bramsche", "Niedersachsen", "Umzugsservice in Bramsche.", "31.000"),
  makeCity("Georgsmarienhütte", "georgsmarienhuette", "Niedersachsen", "Umzüge in Georgsmarienhütte.", "32.000"),
  makeCity("Melle", "melle", "Niedersachsen", "Professionelle Umzüge in Melle.", "47.000"),
  makeCity("Bad Bentheim", "bad-bentheim", "Niedersachsen", "Umzüge in Bad Bentheim – nah an der niederländischen Grenze.", "16.000"),
  makeCity("Nordhorn", "nordhorn", "Niedersachsen", "Umzugsservice in Nordhorn.", "54.000"),
  makeCity("Lingen", "lingen", "Niedersachsen", "Umzüge in Lingen (Ems) – schnell und zuverlässig.", "57.000"),
  makeCity("Meppen", "meppen", "Niedersachsen", "Professionelle Umzüge in Meppen.", "35.000"),
  makeCity("Papenburg", "papenburg", "Niedersachsen", "Umzüge in Papenburg und Umgebung.", "37.000"),
  // Weitere NRW Städte
  makeCity("Bielefeld", "bielefeld", "NRW", "Umzüge in Bielefeld – professionell und günstig.", "334.000"),
  makeCity("Gütersloh", "guetersloh", "NRW", "Umzugsservice in Gütersloh.", "100.000"),
  makeCity("Herford", "herford", "NRW", "Professionelle Umzüge in Herford.", "67.000"),
  makeCity("Minden", "minden", "NRW", "Umzüge in Minden – Ihr Umzugspartner.", "82.000"),
  makeCity("Detmold", "detmold", "NRW", "Umzugsservice in Detmold und Lippe.", "74.000"),
  makeCity("Paderborn", "paderborn", "NRW", "Professionelle Umzüge in Paderborn.", "155.000"),
  makeCity("Hamm", "hamm", "NRW", "Umzüge in Hamm – schnell und stressfrei.", "179.000"),
  makeCity("Dortmund", "dortmund", "NRW", "Umzüge in Dortmund – Ihr zuverlässiger Partner.", "588.000", ["Innenstadt", "Hörde", "Hombruch", "Brackel", "Aplerbeck", "Eving", "Mengede"]),
  makeCity("Essen", "essen", "NRW", "Professionelle Umzüge in Essen.", "583.000", ["Stadtmitte", "Rüttenscheid", "Werden", "Kettwig", "Steele", "Borbeck"]),
  // Niederlande
  makeCity("Enschede", "enschede", "Niederlande", "Umzüge nach und von Enschede – grenzüberschreitend umziehen.", "160.000"),
  makeCity("Hengelo", "hengelo", "Niederlande", "Internationale Umzüge Hengelo – Deutschland-Niederlande.", "81.000"),
  makeCity("Almelo", "almelo", "Niederlande", "Umzüge nach Almelo – Ihr Partner für NL-Umzüge.", "73.000"),
  makeCity("Oldenzaal", "oldenzaal", "Niederlande", "Grenzüberschreitende Umzüge Oldenzaal.", "32.000"),
  makeCity("Deventer", "deventer", "Niederlande", "Umzüge nach Deventer – professionell über die Grenze.", "101.000"),
  makeCity("Zwolle", "zwolle", "Niederlande", "Internationale Umzüge nach Zwolle.", "130.000"),
  makeCity("Apeldoorn", "apeldoorn", "Niederlande", "Umzüge nach Apeldoorn – Deutschland-Niederlande.", "163.000"),
  makeCity("Arnhem", "arnhem", "Niederlande", "Professionelle Umzüge nach Arnhem.", "162.000"),
  makeCity("Nijmegen", "nijmegen", "Niederlande", "Umzüge nach Nijmegen – grenzüberschreitend.", "177.000"),
  makeCity("Amsterdam", "amsterdam", "Niederlande", "Internationale Umzüge nach Amsterdam.", "873.000"),
  makeCity("Utrecht", "utrecht", "Niederlande", "Umzüge nach Utrecht – Ihr Partner für die Niederlande.", "361.000"),
  makeCity("Rotterdam", "rotterdam", "Niederlande", "Professionelle Umzüge nach Rotterdam.", "652.000"),
  makeCity("Den Haag", "den-haag", "Niederlande", "Umzüge nach Den Haag – Deutschland-Niederlande.", "548.000"),
  makeCity("Eindhoven", "eindhoven", "Niederlande", "Internationale Umzüge nach Eindhoven.", "235.000"),
];

export function getCityBySlug(slug: string): CityData | undefined {
  return cities.find(city => city.slug === slug);
}

export function getAllCitySlugs(): string[] {
  return cities.map(city => city.slug);
}
