export interface CityData {
  slug: string;
  name: string;
  state: string;
  population: string;
  area?: string;
  districts?: string[];
  description: string;
  metaTitle: string;
  metaDescription: string;
}

export const cities: CityData[] = [
  {
    "slug": "frankfurt",
    "name": "Frankfurt am Main",
    "state": "Hessen",
    "population": "760.000",
    "districts": [
      "Innenstadt",
      "Sachsenhausen",
      "Bockenheim",
      "Nordend",
      "Westend",
      "Bornheim",
      "Höchst",
      "Niederrad",
      "Gallus",
      "Ostend"
    ],
    "description": "Als Ihr  Umzugspartner  kennen wir Frankfurt am Main und Umgebung bestens. Professionelle Umzüge zum Festpreis – sicher, schnell und zuverlässig.",
    "metaTitle": "Umzugsunternehmen Frankfurt am Main - Dodo Transporte & Umzüge",
    "metaDescription": "Professionelle Umzüge in Frankfurt am Main. ✓ Festpreisgarantie ✓ Kostenlose Besichtigung ✓ Komplett versichert. Jetzt Angebot anfordern!"
  },
  {
    "slug": "hanau",
    "name": "Hanau",
    "state": "Hessen",
    "population": "98.000",
    "description": "Als Ihr  Umzugspartner  kennen wir Hanau und Umgebung bestens. Professionelle Umzüge zum Festpreis – sicher, schnell und zuverlässig.",
    "metaTitle": "Umzugsunternehmen Hanau - Dodo Transporte & Umzüge",
    "metaDescription": "Professionelle Umzüge in Hanau. ✓ Festpreisgarantie ✓ Kostenlose Besichtigung ✓ Komplett versichert. Jetzt Angebot anfordern!"
  },
  {
    "slug": "ruesselsheim",
    "name": "Rüsselsheim",
    "state": "Hessen",
    "population": "65.000",
    "description": "Als Ihr  Umzugspartner  kennen wir Rüsselsheim und Umgebung bestens. Professionelle Umzüge zum Festpreis – sicher, schnell und zuverlässig.",
    "metaTitle": "Umzugsunternehmen Rüsselsheim - Dodo Transporte & Umzüge",
    "metaDescription": "Professionelle Umzüge in Rüsselsheim. ✓ Festpreisgarantie ✓ Kostenlose Besichtigung ✓ Komplett versichert. Jetzt Angebot anfordern!"
  },
  {
    "slug": "bad-homburg",
    "name": "Bad Homburg",
    "state": "Hessen",
    "population": "55.000",
    "description": "Als Ihr  Umzugspartner  kennen wir Bad Homburg und Umgebung bestens. Professionelle Umzüge zum Festpreis – sicher, schnell und zuverlässig.",
    "metaTitle": "Umzugsunternehmen Bad Homburg - Dodo Transporte & Umzüge",
    "metaDescription": "Professionelle Umzüge in Bad Homburg. ✓ Festpreisgarantie ✓ Kostenlose Besichtigung ✓ Komplett versichert. Jetzt Angebot anfordern!"
  }
];

export function getCityBySlug(slug: string): CityData | undefined {
  return cities.find(city => city.slug === slug);
}

export function getAllCitySlugs(): string[] {
  return cities.map(city => city.slug);
}
