export const materialGroups = ['standard', 'engineering', 'support'];

export const groupLabels = {
  de: {
    standard: 'Grundmaterialien',
    engineering: 'Faserverstärkte Materialien (CF/GF)',
    support: 'Stützmaterialien',
  },
  en: {
    standard: 'Base materials',
    engineering: 'Fibre-reinforced materials (CF/GF)',
    support: 'Support materials',
  },
  hr: {
    standard: 'Osnovni materijali',
    engineering: 'Materijali ojačani vlaknima (CF/GF)',
    support: 'Potporni materijali',
  },
  fr: {
    standard: 'Matériaux de base',
    engineering: 'Matériaux renforcés de fibres (CF/GF)',
    support: 'Matériaux de support',
  },
};

export const materials = [
  {
    name: 'PLA',
    group: 'standard',
    descriptions: {
      de: 'Für Anschauungsmodelle, Formproben und Prototypen zur Prüfung von Passform und Gestaltung.',
      en: 'For display models, shape studies and prototypes used to check fit and design.',
      hr: 'Za pokazne modele, provjeru oblika i prototipove za provjeru pristajanja i dizajna.',
      fr: 'Pour les maquettes, les études de forme et les prototypes servant à vérifier l’ajustement et le design.',
    },
  },
  {
    name: 'PETG',
    group: 'standard',
    descriptions: {
      de: 'Für Gehäuse, Halterungen und praktische Teile für Alltag und Werkstatt.',
      en: 'For enclosures, holders and practical parts for everyday use and the workshop.',
      hr: 'Za kućišta, nosače i praktične dijelove za svakodnevnu uporabu i radionicu.',
      fr: 'Pour les boîtiers, les supports et les pièces pratiques du quotidien ou de l’atelier.',
    },
  },
  {
    name: 'ABS',
    group: 'standard',
    descriptions: {
      de: 'Für Funktionsgehäuse und technische Bauteile im Innenbereich, abgestimmt auf die Belastung.',
      en: 'For functional enclosures and indoor technical parts, selected for the expected loads.',
      hr: 'Za funkcionalna kućišta i tehničke dijelove u zatvorenom prostoru, uz odabir prema opterećenju.',
      fr: 'Pour les boîtiers fonctionnels et les pièces techniques en intérieur, selon les efforts prévus.',
    },
  },
  {
    name: 'ASA',
    group: 'standard',
    descriptions: {
      de: 'UV- und witterungsbeständig. Für Abdeckungen, Gehäuse und Halterungen im Außenbereich.',
      en: 'UV- and weather-resistant. For outdoor covers, enclosures and brackets.',
      hr: 'Otporan na UV zračenje i vremenske uvjete. Za vanjske pokrove, kućišta i nosače.',
      fr: 'Résistant aux UV et aux intempéries. Pour les capots, boîtiers et supports extérieurs.',
    },
  },
  {
    name: 'TPU',
    group: 'standard',
    descriptions: {
      de: 'Für flexible Puffer, Griffe und Schutzteile. Härte und Filamentzuführung werden passend zum Bauteil ausgewählt.',
      en: 'For flexible bumpers, grips and protective parts. Hardness and filament feeding are selected for each part.',
      hr: 'Za savitljive odbojnike, rukohvate i zaštitne dijelove. Tvrdoća i način dovoda filamenta odabiru se prema dijelu.',
      fr: 'Pour les butées souples, les poignées et les protections. La dureté et l’alimentation du filament sont choisies selon la pièce.',
    },
  },
  {
    name: 'PET',
    group: 'standard',
    descriptions: {
      de: 'Für technische Funktionsteile und Vorrichtungen nach Prüfung von Geometrie und Einsatz.',
      en: 'For technical functional parts and fixtures after reviewing the geometry and intended use.',
      hr: 'Za tehničke funkcionalne dijelove i naprave nakon provjere geometrije i namjene.',
      fr: 'Pour les pièces techniques fonctionnelles et les montages après examen de la géométrie et de l’usage.',
    },
  },
  {
    name: 'PA (Nylon)',
    group: 'standard',
    descriptions: {
      de: 'Für Gelenkteile, Führungen und funktionale Prototypen. Die passende PA-Variante wird am Bauteil geprüft.',
      en: 'For joint components, guides and functional prototypes. The PA grade is reviewed for the part.',
      hr: 'Za dijelove zglobova, vodilice i funkcionalne prototipove. Vrsta PA materijala provjerava se prema dijelu.',
      fr: 'Pour les articulations, les guides et les prototypes fonctionnels. La variété de PA est étudiée selon la pièce.',
    },
  },
  {
    name: 'PC',
    group: 'standard',
    descriptions: {
      de: 'Für technische Gehäuse, Halterungen und Funktionsprototypen nach Prüfung der Anforderungen.',
      en: 'For technical enclosures, brackets and functional prototypes after reviewing the requirements.',
      hr: 'Za tehnička kućišta, nosače i funkcionalne prototipove nakon provjere zahtjeva.',
      fr: 'Pour les boîtiers techniques, les supports et les prototypes fonctionnels après examen des exigences.',
    },
  },
  {
    name: 'PLA-CF / PLA-GF',
    group: 'engineering',
    descriptions: {
      de: 'Faserverstärkte PLA-Varianten für Anschauungsmodelle und Prototypen mit gezielt gewählter Oberflächenwirkung.',
      en: 'Fibre-reinforced PLA options for display models and prototypes with a selected surface finish.',
      hr: 'PLA varijante ojačane vlaknima za pokazne modele i prototipove s odabranim izgledom površine.',
      fr: 'Variantes de PLA renforcées de fibres pour les maquettes et les prototypes avec une finition de surface choisie.',
    },
  },
  {
    name: 'PETG-CF / PETG-GF',
    group: 'engineering',
    descriptions: {
      de: 'Faserverstärkte PETG-Varianten für Gehäuse, Halterungen und Vorrichtungen nach Bauteilprüfung.',
      en: 'Fibre-reinforced PETG options for enclosures, brackets and fixtures after reviewing the part.',
      hr: 'PETG varijante ojačane vlaknima za kućišta, nosače i naprave nakon provjere dijela.',
      fr: 'Variantes de PETG renforcées de fibres pour les boîtiers, les supports et les montages après examen de la pièce.',
    },
  },
  {
    name: 'ABS-CF / ABS-GF',
    group: 'engineering',
    descriptions: {
      de: 'Faserverstärkte ABS-Varianten für technische Gehäuse und Baugruppenteile nach Prüfung der Druckausrichtung.',
      en: 'Fibre-reinforced ABS options for technical enclosures and assembly parts after reviewing print orientation.',
      hr: 'ABS varijante ojačane vlaknima za tehnička kućišta i dijelove sklopova uz provjeru orijentacije ispisa.',
      fr: 'Variantes d’ABS renforcées de fibres pour les boîtiers techniques et les assemblages après étude de l’orientation d’impression.',
    },
  },
  {
    name: 'ASA-CF / ASA-GF',
    group: 'engineering',
    descriptions: {
      de: 'Faserverstärkte ASA-Varianten für Außenabdeckungen und Halterungen nach Prüfung des Einsatzorts.',
      en: 'Fibre-reinforced ASA options for outdoor covers and brackets after reviewing the installation conditions.',
      hr: 'ASA varijante ojačane vlaknima za vanjske pokrove i nosače nakon provjere uvjeta ugradnje.',
      fr: 'Variantes d’ASA renforcées de fibres pour les capots et les supports extérieurs après examen des conditions d’installation.',
    },
  },
  {
    name: 'PA6-CF / PA6-GF',
    group: 'engineering',
    descriptions: {
      de: 'Faserverstärkte PA6-Varianten für technische Halterungen und Vorrichtungen nach Prüfung von Belastung und Geometrie.',
      en: 'Fibre-reinforced PA6 options for technical brackets and fixtures after reviewing loads and geometry.',
      hr: 'PA6 varijante ojačane vlaknima za tehničke nosače i naprave nakon provjere opterećenja i geometrije.',
      fr: 'Variantes de PA6 renforcées de fibres pour les supports techniques et les montages après examen des charges et de la géométrie.',
    },
  },
  {
    name: 'PAHT-CF / PAHT-GF',
    group: 'engineering',
    descriptions: {
      de: 'Faserverstärkte PAHT-Varianten für technische Funktionsteile nach Prüfung von Filament, Geometrie und Einsatz.',
      en: 'Fibre-reinforced PAHT options for technical functional parts after reviewing the filament, geometry and use.',
      hr: 'PAHT varijante ojačane vlaknima za tehničke funkcionalne dijelove nakon provjere filamenta, geometrije i namjene.',
      fr: 'Variantes de PAHT renforcées de fibres pour les pièces techniques fonctionnelles après examen du filament, de la géométrie et de l’usage.',
    },
  },
  {
    name: 'PPA-CF / PPA-GF',
    group: 'engineering',
    descriptions: {
      de: 'Für technische Sonderanfragen, ausschließlich nach Prüfung von Modell und Filament und bestätigter Düsentemperatur ≤ 300 °C.',
      en: 'For specialist technical enquiries, only after reviewing the model and filament and confirming a nozzle temperature ≤ 300 °C.',
      hr: 'Za posebne tehničke upite, isključivo nakon provjere modela i filamenta te potvrđene temperature mlaznice ≤ 300 °C.',
      fr: 'Pour les demandes techniques spécifiques, uniquement après examen du modèle et du filament et confirmation d’une température de buse ≤ 300 °C.',
    },
  },
  {
    name: 'PET-CF / PET-GF',
    group: 'engineering',
    descriptions: {
      de: 'Faserverstärkte PET-Varianten für technische Halterungen, Vorrichtungen und Funktionsteile nach Bauteilprüfung.',
      en: 'Fibre-reinforced PET options for technical brackets, fixtures and functional parts after reviewing the part.',
      hr: 'PET varijante ojačane vlaknima za tehničke nosače, naprave i funkcionalne dijelove nakon provjere dijela.',
      fr: 'Variantes de PET renforcées de fibres pour les supports techniques, les montages et les pièces fonctionnelles après examen de la pièce.',
    },
  },
  {
    name: 'PVA & Support',
    group: 'support',
    descriptions: {
      de: 'PVA und weitere Stützmaterialien für komplexe Geometrien. Die Kombination wird auf das Hauptmaterial abgestimmt.',
      en: 'PVA and other support materials for complex geometries. The combination is selected to suit the main material.',
      hr: 'PVA i drugi potporni materijali za složenu geometriju. Kombinacija se odabire prema glavnom materijalu.',
      fr: 'PVA et autres matériaux de support pour les géométries complexes. Leur choix est adapté au matériau principal.',
    },
  },
];
