/**
 * data.js — enige bron voor alle content en configuratie.
 * Pas hier gegevens aan; draai daarna `npm run build`.
 *
 * ⚠️ PLACEHOLDERS die vóór livegang gecontroleerd/vervangen moeten worden
 * zijn gemarkeerd met  // TODO
 */

const site = {
  name: 'Slotenmaker Breda e.o.',
  shortName: 'Slotenmaker Breda',
  group: 'Woonst Sloten Service',
  legalName: 'Woonst Deuren en meer',
  domain: 'https://www.woonst.nu',            // root van het domein
  tagline: 'Betrouwbare slotenmaker voor Breda, Oosterhout, Waspik & Geertruidenberg',

  // Contactgegevens
  phoneDisplay: '076 - 000 00 00',            // TODO: echte 076-nummer invullen
  phoneTel: '+31760000000',                   // TODO: idem (tel: formaat)
  phoneIsPlaceholder: true,                    // toont een subtiele notitie; op false zetten bij echt nummer
  whatsappDisplay: '06 47 14 98 36',
  whatsappIntl: '31647149836',
  email: 'info@woonst.nu',

  // Bereikbaarheid (eerlijk geformuleerd — geen 24/7-claim)
  hoursShort: '7 dagen per week bereikbaar',
  hoursLong: 'Ma t/m zo bereikbaar, ook ’s avonds. Bel voor de actuele beschikbaarheid.', // TODO: exacte tijden bevestigen

  // Bedrijfsgegevens (Woonst Deuren en meer)
  address: 'Ringvaert 18',
  postcode: '5171 MX',
  city: 'Kaatsheuvel',
  kvk: '18091124',
  btw: 'NL058367731B02',                       // TODO: BTW-nummer verifiëren

  // Regio
  regionLabel: 'Breda, Oosterhout, Waspik, Geertruidenberg en omstreken',
};

/* ------------------------------------------------------------------ */
/* USP's (waardeproposities onder de hero)                             */
/* ------------------------------------------------------------------ */
const usps = [
  { icon: 'door',   title: 'Schadevrij openen', text: 'Buitengesloten? We openen uw deur waar mogelijk zonder schade aan slot of kozijn.' },
  { icon: 'euro',   title: 'Vaste prijs vooraf', text: 'U hoort de prijs altijd vooraf aan de telefoon. Transparant, geen verrassingen achteraf.' },
  { icon: 'clock',  title: 'Snel ter plaatse', text: 'Lokale slotenmakers in de regio Breda — vaak binnen korte tijd bij u aan de deur.' },
  { icon: 'shield', title: 'SKG-gecertificeerd', text: 'Wij werken met SKG®-gekeurd hang- en sluitwerk dat voldoet aan de eisen van het PKVW.' },
];

/* ------------------------------------------------------------------ */
/* Diensten                                                           */
/* ------------------------------------------------------------------ */
const services = [
  {
    slug: 'spoedslotenmaker',
    icon: 'bolt',
    name: 'Spoedslotenmaker',
    menu: 'Spoedslotenmaker',
    short: 'Snelle spoedhulp bij een dichtgevallen of defecte deur, 7 dagen per week.',
    metaTitle: 'Spoedslotenmaker Breda e.o. | Snel een slotenmaker nodig',
    metaDesc: 'Met spoed een slotenmaker nodig in Breda, Oosterhout of omgeving? Snelle spoedhulp, vaste prijs vooraf en schadevrij openen waar mogelijk. Bel direct.',
    heroTitle: 'Spoedslotenmaker in de regio Breda',
    intro: 'Voor uw deur staan, een afgebroken sleutel of een slot dat het begeeft: het gebeurt altijd op het verkeerde moment. Onze spoedslotenmakers helpen u snel en vakkundig weer op weg — 7 dagen per week, met een vaste prijs die u vooraf hoort.',
    bullets: [
      'Directe hulp bij buitengesloten zijn',
      'Afgebroken sleutel uit het slot verwijderen',
      'Klemmende of defecte sloten',
      'Vaste prijs vooraf, geen voorrijkosten-verrassingen',
    ],
  },
  {
    slug: 'deur-openen',
    icon: 'door',
    name: 'Deur openen bij buitengesloten',
    menu: 'Deur openen (buitengesloten)',
    short: 'Buitengesloten? Wij openen uw deur zo veel mogelijk zonder schade.',
    metaTitle: 'Deur openen bij buitengesloten — Slotenmaker Breda e.o.',
    metaDesc: 'Buitengesloten in Breda of omgeving? Wij openen uw deur waar mogelijk schadevrij, tegen een vaste prijs die u vooraf hoort. Bel uw lokale slotenmaker.',
    heroTitle: 'Buitengesloten? Wij openen uw deur',
    intro: 'Sleutel binnen laten liggen of de deur achter u dichtgetrokken? Blijf rustig. Onze slotenmaker opent uw deur in de meeste gevallen schadevrij, zodat u geen nieuw slot nodig heeft. Lukt schadevrij openen niet, dan bespreken we vooraf de vervolgstappen en de kosten.',
    bullets: [
      'Schadevrije openingstechnieken waar mogelijk',
      'Woning-, schuur- en bedrijfsdeuren',
      'Legitimatie gevraagd — veilig voor u en ons',
      'Vaste prijs vooraf per telefoon',
    ],
  },
  {
    slug: 'sloten-vervangen',
    icon: 'lock',
    name: 'Sloten vervangen',
    menu: 'Sloten vervangen',
    short: 'Versleten of onveilig slot? Wij vervangen het door gecertificeerd sluitwerk.',
    metaTitle: 'Sloten vervangen in Breda e.o. | SKG-gekeurd sluitwerk',
    metaDesc: 'Slot vervangen in Breda, Oosterhout of omgeving? Wij monteren SKG-gecertificeerde sloten en adviseren eerlijk. Vaste prijs vooraf. Bel uw slotenmaker.',
    heroTitle: 'Sloten vervangen door gecertificeerd sluitwerk',
    intro: 'Een slot dat stroef draait, verouderd is of niet meer voldoet na een verhuizing of inbraak(poging) vervangt u het beste op tijd. Wij adviseren u eerlijk over welk SKG-gekeurd slot bij uw situatie past en monteren het vakkundig.',
    bullets: [
      'SKG® 2- en 3-sterren cilinders en sloten',
      'Gelijksluitend maken (één sleutel voor meerdere deuren)',
      'Advies op maat, geen onnodige vervanging',
      'Vaste prijs inclusief materiaal vooraf',
    ],
  },
  {
    slug: 'cilinderslot-vervangen',
    icon: 'cylinder',
    name: 'Cilinderslot vervangen',
    menu: 'Cilinderslot vervangen',
    short: 'Nieuwe cilinder nodig na verlies van een sleutel of verhuizing? Snel geregeld.',
    metaTitle: 'Cilinderslot vervangen Breda e.o. | Vanaf SKG 2-sterren',
    metaDesc: 'Cilinderslot vervangen in de regio Breda? Wij plaatsen inbraakwerende, SKG-gekeurde cilinders en kunnen deze gelijksluitend maken. Vaste prijs vooraf.',
    heroTitle: 'Cilinderslot vervangen',
    intro: 'De cilinder is het hart van uw slot — en vaak het zwakste punt bij een inbraak. Bij een verloren sleutel, een verhuizing of een verouderde cilinder plaatsen we snel een nieuwe, inbraakwerende cilinder. Op wens maken we meerdere deuren gelijksluitend.',
    bullets: [
      'Inbraakwerende, kerntrekbeveiligde cilinders',
      'SKG® 2- of 3-sterren keurmerk',
      'Gelijksluitend: één sleutel voor voor- en achterdeur',
      'Ook anti-kerntrek beslag leverbaar',
    ],
  },
  {
    slug: 'inbraakbeveiliging',
    icon: 'shield',
    name: 'Inbraakbeveiliging',
    menu: 'Inbraakbeveiliging',
    short: 'Voorkom inbraak met gecertificeerd hang- en sluitwerk volgens het PKVW.',
    metaTitle: 'Inbraakbeveiliging Breda e.o. | PKVW & SKG-gekeurd',
    metaDesc: 'Woning of bedrijf beter beveiligen tegen inbraak in de regio Breda? Wij adviseren en monteren PKVW/SKG-gecertificeerd hang- en sluitwerk. Vraag advies aan.',
    heroTitle: 'Inbraakbeveiliging voor woning en bedrijf',
    intro: 'De beste inbraak is de inbraak die niet gebeurt. Wij kijken met een deskundige blik naar de zwakke plekken van uw woning of bedrijfspand en adviseren over gecertificeerd hang- en sluitwerk dat inbrekers buiten houdt — conform de eisen van het Politiekeurmerk Veilig Wonen.',
    bullets: [
      'Gratis, vrijblijvend beveiligingsadvies',
      'PKVW-conform hang- en sluitwerk',
      'Extra bijzetsloten, dievenklauwen en anti-inkijk',
      'Beveiliging van ramen, deuren en schuifpuien',
    ],
  },
  {
    slug: 'inbraakschade-herstel',
    icon: 'hammer',
    name: 'Inbraakschade herstel',
    menu: 'Inbraakschade herstel',
    short: 'Na een inbraak snel weer veilig: herstel van deuren, kozijnen en sloten.',
    metaTitle: 'Inbraakschade herstellen Breda e.o. | Snel weer veilig',
    metaDesc: 'Inbraakschade in Breda of omgeving? Wij herstellen deuren, kozijnen en sloten en maken uw woning snel weer veilig. Hulp bij afhandeling met de verzekering.',
    heroTitle: 'Inbraakschade herstellen',
    intro: 'Een inbraak grijpt in. Wij zorgen dat uw woning of bedrijf snel weer veilig en afsluitbaar is: van het noodafdichten van een geforceerde deur tot volledig herstel van sloten en kozijnen. Waar nodig helpen we u met de onderbouwing voor de verzekering.',
    bullets: [
      'Direct weer afsluitbaar maken',
      'Herstel van deuren, kozijnen en sloten',
      'Vervanging door inbraakwerend sluitwerk',
      'Ondersteuning bij verzekeringsafhandeling',
    ],
  },
  {
    slug: 'hang-en-sluitwerk',
    icon: 'wrench',
    name: 'Hang- en sluitwerk',
    menu: 'Hang- en sluitwerk',
    short: 'Montage en reparatie van sloten, scharnieren, deurkrukken en meerpuntssluitingen.',
    metaTitle: 'Hang- en sluitwerk Breda e.o. | Montage & reparatie',
    metaDesc: 'Hang- en sluitwerk laten monteren of repareren in de regio Breda? Van meerpuntssluitingen tot deurbeslag — vakkundig gemonteerd, vaste prijs vooraf.',
    heroTitle: 'Hang- en sluitwerk monteren en repareren',
    intro: 'Onder hang- en sluitwerk valt alles wat uw deuren en ramen laat sluiten en beveiligen. Wij monteren en repareren het vakkundig: van een klemmende meerpuntssluiting tot nieuw deurbeslag, scharnieren en raamboompjes.',
    bullets: [
      'Meerpuntssluitingen (meerpuntssloten)',
      'Deurkrukken, schilden en veiligheidsbeslag',
      'Scharnieren, raamsluitingen en espagnoletten',
      'Afstelling van klemmende deuren',
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Werkgebied (plaatsen)                                              */
/* ------------------------------------------------------------------ */
const towns = [
  { slug: 'breda',           name: 'Breda',           lead: true,  blurb: 'Van de binnenstad tot Ginneken, Prinsenbeek en de Haagse Beemden — uw slotenmaker in heel Breda.' },
  { slug: 'oosterhout',      name: 'Oosterhout',      lead: true,  blurb: 'Snel ter plaatse in heel Oosterhout, inclusief Den Hout, Dorst en Oosteind.' },
  { slug: 'waspik',          name: 'Waspik',          lead: true,  blurb: 'Uw vertrouwde slotenmaker in Waspik en het omliggende Langstraat-gebied.' },
  { slug: 'geertruidenberg', name: 'Geertruidenberg', lead: true,  blurb: 'Slotenmaker voor de vesting Geertruidenberg, Raamsdonksveer en Raamsdonk.' },
  { slug: 'raamsdonksveer',  name: 'Raamsdonksveer',  lead: false, blurb: 'Vakkundige slotenhulp in Raamsdonksveer en directe omgeving.' },
  { slug: 'made',            name: 'Made',            lead: false, blurb: 'Slotenmaker voor Made, Drimmelen en de omliggende dorpen.' },
  { slug: 'dongen',          name: 'Dongen',          lead: false, blurb: 'Snel geholpen in Dongen, ’s Gravenmoer en Klein-Dongen.' },
  { slug: 'etten-leur',      name: 'Etten-Leur',      lead: false, blurb: 'Uw slotenmaker in Etten-Leur en omstreken, ten westen van Breda.' },
  { slug: 'teteringen',      name: 'Teteringen',      lead: false, blurb: 'Lokale slotenhulp in Teteringen, op een steenworp van Breda.' },
  { slug: 'prinsenbeek',     name: 'Prinsenbeek',     lead: false, blurb: 'Slotenmaker voor Prinsenbeek en de westkant van Breda.' },
];

/* ------------------------------------------------------------------ */
/* Werkwijze                                                          */
/* ------------------------------------------------------------------ */
const steps = [
  { n: 1, title: 'U belt ons', text: 'U legt uw situatie uit. Wij stellen een paar gerichte vragen om u zo goed mogelijk te helpen.' },
  { n: 2, title: 'Vaste prijs vooraf', text: 'U hoort direct wat het gaat kosten. Duidelijk en transparant, nog voordat we langskomen.' },
  { n: 3, title: 'Vakkundig aan het werk', text: 'Onze slotenmaker komt langs en lost het probleem vakkundig op — waar mogelijk schadevrij.' },
  { n: 4, title: 'Weer veilig verder', text: 'U kunt weer veilig naar binnen. U betaalt de prijs die vooraf is afgesproken.' },
];

/* ------------------------------------------------------------------ */
/* Reviews — PLACEHOLDER. Vervang door echte reviews vóór livegang.   */
/* Publiceer nooit verzonnen reviews: dat is misleidend en verboden.  */
/* ------------------------------------------------------------------ */
const reviewsArePlaceholder = true; // TODO: op false zetten zodra dit echte reviews zijn
const reviews = [
  { name: '[Voorbeeld – vervang]', place: 'Breda',           stars: 5, text: '[Voorbeeldreview – vervang door een echte klantbeoordeling voordat de site live gaat.]' },
  { name: '[Voorbeeld – vervang]', place: 'Oosterhout',      stars: 5, text: '[Voorbeeldreview – vervang door een echte klantbeoordeling voordat de site live gaat.]' },
  { name: '[Voorbeeld – vervang]', place: 'Geertruidenberg', stars: 5, text: '[Voorbeeldreview – vervang door een echte klantbeoordeling voordat de site live gaat.]' },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                */
/* ------------------------------------------------------------------ */
const faq = [
  { q: 'Wat kost een slotenmaker?', a: 'De prijs hangt af van uw situatie, bijvoorbeeld of de deur schadevrij te openen is of dat er een slot vervangen moet worden. Daarom noemen we geen vaste tarieven op de website, maar hoort u de prijs altijd vooraf en compleet aan de telefoon. Zo weet u precies waar u aan toe bent, zonder verrassingen achteraf.' },
  { q: 'Hoe snel kunnen jullie er zijn?', a: 'Wij werken met slotenmakers in de regio Breda, Oosterhout, Waspik en Geertruidenberg. Daardoor zijn we vaak snel bij u. Bij spoed geven we u direct aan de telefoon een realistische inschatting van de aanrijtijd.' },
  { q: 'Openen jullie de deur zonder schade?', a: 'In de meeste gevallen kunnen we uw deur schadevrij openen, zodat u geen nieuw slot nodig heeft. Is schadevrij openen niet mogelijk, dan bespreken we dat eerst met u — inclusief de kosten — voordat we verdergaan.' },
  { q: 'Werken jullie met gecertificeerde sloten?', a: 'Ja. Wij monteren SKG®-gekeurd hang- en sluitwerk dat voldoet aan de eisen van het Politiekeurmerk Veilig Wonen (PKVW). Zo bent u verzekerd van inbraakwerende kwaliteit.' },
  { q: 'Kan ik met pin of contant betalen?', a: 'Betaling regelen we ter plaatse. Bel ons gerust vooraf als u een specifieke betaalwens heeft, dan houden we daar rekening mee.' },
  { q: 'Moet ik me legitimeren?', a: 'Ja, bij het openen van een deur vragen we u om een geldig legitimatiebewijs en bij voorkeur een bewijs dat u op het adres woont. Dat is voor uw en onze veiligheid en voorkomt misbruik.' },
  { q: 'Helpen jullie ook na een inbraak?', a: 'Zeker. Wij herstellen inbraakschade, maken uw woning snel weer afsluitbaar en vervangen beschadigd sluitwerk door inbraakwerende sloten. Waar nodig ondersteunen we u bij de afhandeling met uw verzekering.' },
  { q: 'In welke plaatsen werken jullie?', a: 'Wij zijn actief in Breda, Oosterhout, Waspik, Geertruidenberg, Raamsdonksveer, Made, Dongen, Etten-Leur, Teteringen, Prinsenbeek en de omliggende plaatsen.' },
];

module.exports = { site, usps, services, towns, steps, reviews, reviewsArePlaceholder, faq };
