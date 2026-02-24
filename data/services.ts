export interface ServiceData {
  slug: string;
  name: string;
  headline: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  ctaUrl?: string;
  benefits: string[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export const services: ServiceData[] = [
  {
    slug: "privatumzug",
    name: "Privatumzug",
    headline: "Stressfreier Privatumzug zum Festpreis",
    description: "Ob Einzimmerwohnung oder Einfamilienhaus – wir übernehmen Ihren kompletten Privatumzug. Von der sorgfältigen Verpackung über den sicheren Transport bis zur Möbelmontage am Zielort. Alles aus einer Hand, komplett versichert und zum garantierten Festpreis.",
    metaTitle: "Privatumzug - Dodo Transporte & Umzüge | Festpreisgarantie",
    metaDescription: "Professioneller Privatumzug mit Festpreisgarantie. ✓ Kostenlose Besichtigung ✓ Komplett versichert ✓ Möbelmontage inklusive. Jetzt Angebot anfordern!",
    benefits: [
      "Kostenlose Besichtigung und Festpreisangebot",
      "Professionelle Verpackung mit hochwertigem Material",
      "De- und Montage aller Möbel inklusive",
      "Komplett versicherter Transport",
      "Einrichtung der Halteverbotszone",
      "Flexible Terminwahl – auch am Wochenende",
    ],
    process: [
      { title: "Anfrage & Besichtigung", description: "Sie kontaktieren uns und wir vereinbaren einen kostenlosen Besichtigungstermin. Wir erfassen den Umfang und erstellen ein transparentes Festpreisangebot." },
      { title: "Planung & Vorbereitung", description: "Wir planen den Umzug im Detail: Halteverbotszone, Verpackungsmaterial, Teamgröße und Zeitplanung – alles wird vorbereitet." },
      { title: "Umzugstag", description: "Unser erfahrenes Team verpackt, transportiert und montiert alles sicher. Sie lehnen sich zurück und wir kümmern uns um den Rest." },
      { title: "Übergabe & Kontrolle", description: "Gemeinsam prüfen wir, ob alles an seinem Platz steht. Erst wenn Sie zufrieden sind, ist der Umzug für uns abgeschlossen." },
    ],
    faqs: [
      { question: "Was kostet ein Privatumzug?", answer: "Die Kosten richten sich nach Wohnungsgröße, Entfernung und Zusatzleistungen. Nach einer kostenlosen Besichtigung erhalten Sie ein verbindliches Festpreisangebot – ohne versteckte Kosten." },
      { question: "Wie weit im Voraus sollte ich buchen?", answer: "Wir empfehlen 2-4 Wochen Vorlauf. In dringenden Fällen sind auch kurzfristige Umzüge möglich – sprechen Sie uns einfach an." },
      { question: "Muss ich selbst verpacken?", answer: "Nein, unser Verpackungsservice übernimmt das komplette Einpacken. Sie können aber natürlich auch selbst vorpacken, um Kosten zu sparen." },
      { question: "Sind meine Sachen während des Umzugs versichert?", answer: "Ja, alle Umzüge sind durch unsere Transportversicherung vollständig abgedeckt." },
    ],
  },
  {
    slug: "firmenumzug",
    name: "Firmenumzug",
    ctaUrl: "/angebot/firmenumzug",
    headline: "Professionelle Firmen- & Büroumzüge",
    description: "Minimale Ausfallzeit, maximale Effizienz – wir planen und realisieren Ihren Firmenumzug reibungslos. Von der IT-Infrastruktur über Büromöbel bis zum Aktenarchiv: Alles wird sicher transportiert, damit Ihr Betrieb schnellstmöglich weiterläuft.",
    metaTitle: "Firmenumzug - Dodo Transporte & Umzüge | Minimale Ausfallzeit",
    metaDescription: "Professionelle Firmenumzüge mit minimaler Ausfallzeit. ✓ IT-Transport ✓ Wochenend-Umzüge ✓ Festpreisgarantie. Jetzt Angebot anfordern!",
    benefits: [
      "Minimale Ausfallzeit für Ihren Betrieb",
      "Umzüge am Wochenende und nach Feierabend",
      "Sichere Verpackung von IT-Equipment und Elektronik",
      "Beschriftungssystem für schnellen Wiederaufbau",
      "Koordination mit Ihrem IT-Dienstleister",
      "Entsorgung alter Büromöbel auf Wunsch",
    ],
    process: [
      { title: "Bestandsaufnahme", description: "Wir besichtigen Ihre Büroräume, erfassen den Umfang und besprechen besondere Anforderungen wie IT, Tresorschränke oder Spezialgeräte." },
      { title: "Umzugsplanung", description: "Sie erhalten einen detaillierten Umzugsplan mit Zeitfenster, Teamgröße und Ablauf – abgestimmt auf Ihren Geschäftsbetrieb." },
      { title: "Umzugsdurchführung", description: "Unser Team verpackt, transportiert und baut alles am neuen Standort wieder auf. Auf Wunsch auch nachts oder am Wochenende." },
      { title: "Übergabe & Check", description: "Gemeinsam prüfen wir den neuen Standort. Erst wenn alles steht und funktioniert, ist der Umzug abgeschlossen." },
    ],
    faqs: [
      { question: "Können Sie auch am Wochenende umziehen?", answer: "Ja, Wochenend- und Feierabend-Umzüge gehören zu unserem Standard bei Firmenumzügen, damit Ihr Betrieb nicht unterbrochen wird." },
      { question: "Wie wird IT-Equipment transportiert?", answer: "IT-Geräte werden in speziellen Behältern transportiert. Wir koordinieren bei Bedarf auch mit Ihrem IT-Dienstleister für Ab- und Aufbau." },
      { question: "Wie lange dauert ein Firmenumzug?", answer: "Das hängt von der Bürogröße ab. Kleine Büros schaffen wir an einem Tag, größere Firmen planen wir über ein Wochenende." },
    ],
  },
  {
    slug: "fernumzug",
    name: "Fernumzug",
    headline: "Fernumzüge deutschlandweit & international",
    description: "Ob von Neuenkirchen nach München, Berlin oder in die Niederlande – wir bringen Sie sicher ans Ziel. Mit erfahrenen Teams, modernster Ausstattung und sorgfältiger Planung meistern wir auch weite Strecken zuverlässig und zum Festpreis.",
    metaTitle: "Fernumzug - Dodo Transporte & Umzüge | Deutschlandweit & International",
    metaDescription: "Professionelle Fernumzüge deutschlandweit und in die Niederlande. ✓ Festpreisgarantie ✓ Komplett versichert ✓ Erfahrenes Team. Jetzt Angebot anfordern!",
    benefits: [
      "Deutschlandweite und internationale Umzüge",
      "Festpreisgarantie – keine Überraschungen",
      "Sorgfältige Verpackung für langen Transport",
      "GPS-überwachte Fahrzeuge für maximale Sicherheit",
      "Zwischenlagerung bei Bedarf möglich",
      "Umzüge in die Niederlande und zurück",
    ],
    process: [
      { title: "Beratung & Angebot", description: "Wir besprechen Ihren Fernumzug im Detail – per Telefon, Video oder vor Ort. Sie erhalten ein transparentes Festpreisangebot." },
      { title: "Logistik & Planung", description: "Route, Fahrzeuggröße, Halteverbotszonen an Start und Ziel – wir koordinieren die gesamte Logistik." },
      { title: "Verpackung & Transport", description: "Professionelle Verpackung mit speziellem Schutzmaterial. Sicherer Transport mit modernen Fahrzeugen." },
      { title: "Lieferung & Aufbau", description: "Pünktliche Anlieferung, Möbelmontage und Kartons an den richtigen Platz – fertig eingerichtet." },
    ],
    faqs: [
      { question: "Führen Sie auch Umzüge ins Ausland durch?", answer: "Ja, wir führen regelmäßig Umzüge in die Niederlande durch. Auch andere europäische Ziele sind auf Anfrage möglich." },
      { question: "Wie wird der Preis bei Fernumzügen berechnet?", answer: "Der Preis richtet sich nach Umzugsvolumen, Entfernung und Zusatzleistungen. Sie erhalten ein verbindliches Festpreisangebot." },
      { question: "Wie lange dauert ein Fernumzug?", answer: "Je nach Entfernung und Volumen 1-3 Tage. Wir stimmen den Zeitplan genau mit Ihnen ab." },
    ],
  },
  {
    slug: "entruempelung",
    name: "Entrümpelung",
    ctaUrl: "/angebot/entruempelung",
    headline: "Professionelle Entrümpelung & Haushaltsauflösung",
    description: "Wohnung, Haus, Keller oder Dachboden – wir entrümpeln schnell, sauber und umweltgerecht. Brauchbare Gegenstände werden gespendet oder recycelt. Sie müssen sich um nichts kümmern, wir hinterlassen alles besenrein.",
    metaTitle: "Entrümpelung - Dodo Transporte & Umzüge | Schnell & Umweltgerecht",
    metaDescription: "Professionelle Entrümpelung und Haushaltsauflösung. ✓ Besenreine Übergabe ✓ Umweltgerechte Entsorgung ✓ Faire Preise. Jetzt Angebot anfordern!",
    benefits: [
      "Komplette Entrümpelung aus einer Hand",
      "Besenreine Übergabe garantiert",
      "Umweltgerechte Entsorgung und Recycling",
      "Wertanrechnung für brauchbare Gegenstände",
      "Keller, Dachboden, Wohnung oder Haus",
      "Kurzfristige Termine möglich",
    ],
    process: [
      { title: "Besichtigung", description: "Wir besichtigen die Räumlichkeiten kostenlos und erstellen ein Angebot mit Wertanrechnung." },
      { title: "Terminvereinbarung", description: "Wir stimmen einen passenden Termin mit Ihnen ab – auch kurzfristig möglich." },
      { title: "Entrümpelung", description: "Unser Team räumt alles aus, sortiert fachgerecht und entsorgt umweltgerecht." },
      { title: "Besenreine Übergabe", description: "Die Räume werden sauber hinterlassen und sind sofort wieder nutzbar." },
    ],
    faqs: [
      { question: "Was passiert mit brauchbaren Gegenständen?", answer: "Brauchbare Möbel und Gegenstände werden nach Möglichkeit gespendet oder recycelt. Der Wert wird auf den Preis angerechnet." },
      { question: "Wie schnell kann eine Entrümpelung stattfinden?", answer: "In dringenden Fällen auch innerhalb von 24-48 Stunden. Regulär planen wir 3-7 Tage Vorlauf ein." },
      { question: "Entrümpeln Sie auch einzelne Räume?", answer: "Ja, wir entrümpeln einzelne Räume, Keller, Dachböden oder komplette Häuser – ganz nach Ihrem Bedarf." },
    ],
  },
  {
    slug: "moebelmontage",
    name: "Möbelmontage",
    headline: "Fachgerechte Möbelmontage & Demontage",
    description: "Küche, Schrank, Bett oder Regal – unsere erfahrenen Monteure bauen Ihre Möbel fachgerecht ab und am neuen Standort wieder auf. Sorgfältig, schnell und ohne Beschädigungen. Auch IKEA-Montage und Küchenmontage gehören zu unserem Service.",
    metaTitle: "Möbelmontage - Dodo Transporte & Umzüge | Professioneller Auf- & Abbau",
    metaDescription: "Professionelle Möbelmontage und Demontage. ✓ Küchenmontage ✓ IKEA-Montage ✓ Erfahrene Monteure. Jetzt Termin vereinbaren!",
    benefits: [
      "Fachgerechte De- und Montage aller Möbelarten",
      "Küchenmontage inklusive Elektro- und Wasseranschluss",
      "IKEA- und Flatpack-Möbelmontage",
      "Schrankwände und begehbare Kleiderschränke",
      "Erfahrene Monteure mit eigenem Werkzeug",
      "Auf Wunsch auch ohne Umzug buchbar",
    ],
    process: [
      { title: "Auftragsklärung", description: "Sie teilen uns mit, welche Möbel montiert oder demontiert werden sollen. Fotos helfen bei der Planung." },
      { title: "Angebot", description: "Basierend auf Art und Anzahl der Möbelstücke erhalten Sie ein faires Festpreisangebot." },
      { title: "Montage", description: "Unsere Monteure kommen zum vereinbarten Termin mit eigenem Werkzeug und montieren alles fachgerecht." },
      { title: "Endkontrolle", description: "Wir prüfen gemeinsam, ob alles fest steht und einwandfrei funktioniert." },
    ],
    faqs: [
      { question: "Montieren Sie auch Küchen?", answer: "Ja, wir montieren komplette Küchen inklusive Elektro- und Wasseranschlüsse. Sprechen Sie uns einfach an." },
      { question: "Kann ich Möbelmontage ohne Umzug buchen?", answer: "Ja, unseren Montageservice können Sie auch separat buchen – z.B. für neue Möbel oder nach einem Kauf." },
      { question: "Was kostet eine Möbelmontage?", answer: "Der Preis richtet sich nach Art und Anzahl der Möbelstücke. Kontaktieren Sie uns für ein individuelles Angebot." },
    ],
  },
  {
    slug: "halteverbotszone",
    name: "Halteverbotszone",
    headline: "Halteverbotszone beantragen & einrichten",
    description: "Kein Parkplatzstress am Umzugstag. Wir beantragen die Halteverbotszone bei der zuständigen Behörde, stellen die Schilder auf und sorgen dafür, dass am Umzugstag genügend Platz für den Umzugswagen direkt vor Ihrer Tür ist.",
    metaTitle: "Halteverbotszone - Dodo Transporte & Umzüge | Beantragung & Einrichtung",
    metaDescription: "Halteverbotszone für Ihren Umzug. ✓ Beantragung bei der Behörde ✓ Aufstellung der Schilder ✓ Stressfrei am Umzugstag. Jetzt anfragen!",
    benefits: [
      "Kompletter Service: Beantragung und Aufstellung",
      "Rechtzeitige Genehmigung garantiert",
      "Schilder werden pünktlich aufgestellt",
      "Parkplatz direkt vor Ihrer Tür am Umzugstag",
      "Kürzere Laufwege = schnellerer Umzug",
      "Auch einzeln ohne Umzug buchbar",
    ],
    process: [
      { title: "Adressdaten", description: "Sie teilen uns die Adressen mit, an denen Halteverbotszonen benötigt werden." },
      { title: "Behördenantrag", description: "Wir stellen den Antrag bei der zuständigen Straßenverkehrsbehörde und kümmern uns um alle Formalitäten." },
      { title: "Schilder aufstellen", description: "Mindestens 3 Werktage vor dem Umzug stellen wir die Halteverbotsschilder auf." },
      { title: "Umzugstag", description: "Am Umzugstag steht der Platz für den Umzugswagen bereit. Nach dem Umzug räumen wir die Schilder ab." },
    ],
    faqs: [
      { question: "Wie lange dauert die Genehmigung?", answer: "In der Regel 5-10 Werktage. Wir empfehlen, mindestens 2 Wochen vor dem Umzug zu buchen." },
      { question: "Was passiert, wenn trotzdem jemand im Halteverbot parkt?", answer: "Falschparker werden von der Behörde abgeschleppt. Die Kosten trägt der Falschparker, nicht Sie." },
      { question: "Brauche ich an beiden Adressen eine Halteverbotszone?", answer: "Wir empfehlen es, da es den Umzug deutlich beschleunigt. Wir beantragen gerne beide Zonen für Sie." },
    ],
  },
  {
    slug: "einlagerung",
    name: "Einlagerung",
    headline: "Sichere Einlagerung für Ihre Möbel",
    description: "Zwischenlagerung, Langzeitlagerung oder Stauraum für sperrige Möbel – unsere sauberen, trockenen und sicheren Lagerräume bieten den idealen Schutz für Ihren Besitz. Flexibel buchbar, ab einem Monat.",
    metaTitle: "Einlagerung - Dodo Transporte & Umzüge | Sicher & Flexibel",
    metaDescription: "Sichere Einlagerung für Möbel und Hausrat. ✓ Trockene Lagerräume ✓ Flexibel ab 1 Monat ✓ Versichert. Jetzt Lagerplatz anfragen!",
    benefits: [
      "Saubere, trockene und sichere Lagerräume",
      "Flexibel buchbar ab einem Monat",
      "Transport zum Lager inklusive möglich",
      "Versicherter Lagerbestand",
      "Ideal als Zwischenlagerung beim Umzug",
      "Zugang nach Absprache jederzeit möglich",
    ],
    process: [
      { title: "Bedarf klären", description: "Wir besprechen, wie viel Stauraum Sie benötigen und für welchen Zeitraum." },
      { title: "Lagerraum reservieren", description: "Sie erhalten ein Angebot und wir reservieren den passenden Lagerraum für Sie." },
      { title: "Einlagerung", description: "Auf Wunsch holen wir Ihre Möbel ab und lagern sie sicher ein – oder Sie liefern selbst an." },
      { title: "Auslagerung", description: "Wenn Sie Ihre Sachen wieder brauchen, liefern wir sie an die gewünschte Adresse." },
    ],
    faqs: [
      { question: "Wie groß sind die Lagerräume?", answer: "Wir bieten verschiedene Größen – von einzelnen Regalflächen bis zu großen Lagereinheiten für einen kompletten Haushalt." },
      { question: "Sind meine Sachen im Lager versichert?", answer: "Ja, der eingelagerte Bestand ist über unsere Lagerversicherung geschützt." },
      { question: "Kann ich kurzfristig auf meine Sachen zugreifen?", answer: "Ja, nach vorheriger Absprache können Sie Ihre eingelagerten Gegenstände jederzeit einsehen oder abholen." },
    ],
  },
  {
    slug: "verpackungsservice",
    name: "Verpackungsservice",
    headline: "Professioneller Verpackungsservice",
    description: "Keine Lust auf Kartons packen? Unser Team verpackt Ihren gesamten Hausrat professionell und sicher. Mit hochwertigem Verpackungsmaterial, speziellem Schutz für Zerbrechliches und systematischer Beschriftung – damit am Zielort alles schnell an seinen Platz findet.",
    metaTitle: "Verpackungsservice - Dodo Transporte & Umzüge | Professionell Verpacken",
    metaDescription: "Professioneller Verpackungsservice für Ihren Umzug. ✓ Hochwertiges Material ✓ Spezialschutz für Glas & Porzellan ✓ Beschriftung. Jetzt anfragen!",
    benefits: [
      "Komplettes Einpacken des gesamten Hausrats",
      "Hochwertiges Verpackungsmaterial inklusive",
      "Spezialverpackung für Glas, Porzellan und Kunst",
      "Systematische Beschriftung aller Kartons",
      "Zeitersparnis – Sie müssen nichts selbst einpacken",
      "Auspacken am Zielort auf Wunsch inklusive",
    ],
    process: [
      { title: "Umfang besprechen", description: "Wir klären, ob der gesamte Haushalt oder nur bestimmte Bereiche verpackt werden sollen." },
      { title: "Material liefern", description: "Wir bringen alle nötigen Kartons, Folien, Polster und Spezialmaterial mit." },
      { title: "Verpacken", description: "Unser Team verpackt systematisch und sicher – Raum für Raum, mit Beschriftung." },
      { title: "Transportfertig", description: "Alles ist sicher verpackt und bereit für den Umzugstag." },
    ],
    faqs: [
      { question: "Kann ich auch nur einzelne Räume verpacken lassen?", answer: "Ja, Sie bestimmen den Umfang. Wir verpacken einzelne Zimmer, nur Zerbrechliches oder den gesamten Haushalt." },
      { question: "Was passiert mit dem Verpackungsmaterial nach dem Umzug?", answer: "Auf Wunsch nehmen wir alle Kartons und Materialien nach dem Umzug wieder mit und entsorgen sie umweltgerecht." },
      { question: "Wie lange dauert das Verpacken?", answer: "Eine 2-3 Zimmer Wohnung ist in der Regel in 3-5 Stunden verpackt. Bei größeren Wohnungen planen wir entsprechend mehr Zeit ein." },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
