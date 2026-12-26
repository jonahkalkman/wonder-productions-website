/** Mock projects. Add an entry here and it appears on the homepage with its own page. */
export type Project = {
  slug: string;
  title: string;
  /** The same title with a soft hyphen (\u00AD) where a long word may break on phones. */
  displayTitle?: string;
  summary: string;
  image: string;
  imageAlt: string;
  client: string;
  location: string;
  year: string;
  role: string;
  body: string[];
  /** Shown in search results: title up to about 40 characters, description up to about 155. */
  seoTitle: string;
  seoDescription: string;
  /** 1200 x 630 JPG or PNG for social media. Without it the general share image is used. */
  shareImage?: string;
};

export const projects: Project[] = [
  {
    slug: "winterwonderwoud",
    title: "Winterwonderwoud",
    displayTitle: "Winter\u00ADwonderwoud",
    summary: "Een lichtroute van twee kilometer door een slapend bos.",
    image: "/images/scenes/project-winterwoud.svg",
    imageAlt: "Illustratie van een besneeuwd pad met lantaarns door een donker dennenbos",
    client: "Duinpark Zonnekust",
    location: "Schoorl",
    year: "2024",
    role: "Concept, lichtontwerp en productie",
    seoTitle: "Winterwonderwoud, lichtroute in Schoorl",
    seoDescription:
      "Een lichtroute van twee kilometer door het bos bij Schoorl, met twaalf verlichte scènes. Bekijk hoe we deze winterse avondwandeling bedachten en maakten.",
    shareImage: "/images/share/winterwonderwoud.jpg",
    body: [
      "Hoe krijg je gezinnen in december naar een vakantiepark aan zee? Door het bos ernaast wakker te maken. Voor Duinpark Zonnekust maakten we een avondwandeling langs twaalf verlichte scènes, verteld door een uil die de weg kwijt is.",
      "Langs de route klonk het verhaal uit verborgen speakers en reageerden de bomen op de stemmen van kinderen. Alle verlichting draaide op accu's die we overdag oplaadden, zodat het bos zelf zo donker en stil mogelijk bleef.",
      "De route was drie weken lang te bezoeken. Het volgende hoofdstuk van de uil ligt al op de tekentafel.",
    ],
  },
  {
    slug: "het-verloren-kroonjuweel",
    title: "Het verloren kroonjuweel",
    summary: "Familievoorstelling waarin het publiek zelf het kasteel doorzoekt.",
    image: "/images/scenes/project-kroonjuweel.svg",
    imageAlt: "Illustratie van een kasteel met vlaggetjes en een kroon op het toegangspad",
    client: "Slot Valkenoord",
    location: "Vorden",
    year: "2023",
    role: "Script, regie, decor en kostuums",
    seoTitle: "Het verloren kroonjuweel, kasteeltheater",
    seoDescription:
      "Een familievoorstelling waarin het publiek zelf kasteel Slot Valkenoord in Vorden doorzoekt. Lees hoe we script, regie, decor en kostuums maakten.",
    shareImage: "/images/share/het-verloren-kroonjuweel.jpg",
    body: [
      "Op de ochtend van de kroning is het belangrijkste juweel verdwenen. In deze wandelvoorstelling hielpen bezoekers de hofhouding zoeken: door de keukens, over de zolder en langs een draak die vooral erg moe was.",
      "Slot Valkenoord wilde jonge gezinnen laten kennismaken met de geschiedenis van het huis. We verstopten daarom echte verhalen over de bewoners in elke scène en werkten met decors die nergens een muur raakten.",
      "Acht acteurs speelden de voorstelling vier keer per dag, een hele zomervakantie lang.",
    ],
  },
  {
    slug: "nacht-van-de-lantaarns",
    title: "Nacht van de lantaarns",
    summary: "Een stad dooft haar lampen en laat duizend lichtjes te water.",
    image: "/images/scenes/project-lantaarns.svg",
    imageAlt: "Illustratie van lantaarns die boven een gracht met gevels zweven",
    client: "Festival Lichtgolf",
    location: "Deventer",
    year: "2024",
    role: "Concept, productie en vergunningen",
    seoTitle: "Nacht van de lantaarns in Deventer",
    seoDescription:
      "Een binnenstad dooft het licht en laat duizend lantaarns te water. Zo produceerden we de opening van Festival Lichtgolf in Deventer, inclusief vergunningen.",
    shareImage: "/images/share/nacht-van-de-lantaarns.jpg",
    body: [
      "Voor de opening van Festival Lichtgolf vroegen we een hele binnenstad om één uur lang het licht uit te doen. In het donker lieten bewoners duizend zelfgemaakte lantaarns te water, begeleid door een koor op drie bruggen.",
      "De maanden ervoor gaven we workshops op scholen en in buurthuizen. Iedere lantaarn droeg een wens. Na afloop haalden we ze met een bootje allemaal weer uit het water.",
      "Achter de schermen stemden we de avond af met gemeente, hulpdiensten en ruim honderd winkeliers.",
    ],
  },
  {
    slug: "carrousel-aan-zee",
    title: "Carrousel aan zee",
    summary: "Een nostalgische kermis op het strand, met een eigen orkest.",
    image: "/images/scenes/project-carrousel.svg",
    imageAlt: "Illustratie van een draaimolen op het strand bij ondergaande zon",
    client: "Duinpark Zonnekust",
    location: "Egmond aan Zee",
    year: "2022",
    role: "Concept, styling en productie",
    seoTitle: "Carrousel aan zee, kermis op het strand",
    seoDescription:
      "Vijf zomeravonden een nostalgische kermis op het strand van Egmond aan Zee, met draaimolen en orkest. Bekijk het concept, de styling en de productie.",
    shareImage: "/images/share/carrousel-aan-zee.jpg",
    body: [
      "Vijf zomeravonden lang stond er een kermis op het strand zoals je grootouders die kenden: een houten draaimolen, suikerspinnen en een orkest dat het tempo van de paarden bepaalde.",
      "We zochten kleine kermisfamilies met historische attracties bij elkaar en bouwden er een decor van canvas en gloeilampen omheen. Wind, zand en zout waren de lastigste gasten: alles moest binnen een uur stormvast kunnen zijn.",
      "Op de laatste avond draaide de molen door tot de zon onder was, en daarna nog één rondje.",
    ],
  },
  {
    slug: "het-middernachtbal",
    title: "Het middernachtbal",
    displayTitle: "Het middernacht\u00ADbal",
    summary: "Een gala waar elke gast een rol speelt en de klok het verhaal vertelt.",
    image: "/images/scenes/project-middernachtbal.svg",
    imageAlt: "Illustratie van dansende paren onder kroonluchters in een balzaal",
    client: "Grand Hotel Maanzicht",
    location: "Den Haag",
    year: "2023",
    role: "Concept, regie en gastbeleving",
    seoTitle: "Het middernachtbal, themagala in Den Haag",
    seoDescription:
      "Een interactief gala in Den Haag waar elke gast een rol speelt. Lees hoe we het jubileum van Grand Hotel Maanzicht omtoverden tot een bal in 1923.",
    shareImage: "/images/share/het-middernachtbal.jpg",
    body: [
      "Grand Hotel Maanzicht vierde zijn jubileum niet met een receptie, maar met een bal in 1923. Gasten kregen vooraf een brief met hun naam, hun geheim en één opdracht voor de avond.",
      "Elk heel uur veranderde er iets: de muziek, het licht, een deur die eerder op slot zat. Dansers en acteurs mengden zich onopvallend tussen de gasten en trokken het verhaal op gang.",
      "Om middernacht viel alles op zijn plek. De balzaal bleef nog tot ver daarna vol.",
    ],
  },
  {
    slug: "de-vliegende-stad",
    title: "De vliegende stad",
    summary: "Interactieve tentoonstelling voor kleine uitvinders.",
    image: "/images/scenes/project-vliegende-stad.svg",
    imageAlt: "Illustratie van luchtballonnen boven een rij trapgevels",
    client: "Museum De Vlieger",
    location: "Zwolle",
    year: "2025",
    role: "Tentoonstellingsontwerp en bouw",
    seoTitle: "De vliegende stad, tentoonstelling Zwolle",
    seoDescription:
      "Een interactieve tentoonstelling voor kinderen in Museum De Vlieger in Zwolle. Bekijk hoe we deze zwevende stad van ballonnen ontwierpen en bouwden.",
    shareImage: "/images/share/de-vliegende-stad.jpg",
    body: [
      "Wat als een stad te vol wordt om op de grond te blijven? In Museum De Vlieger bouwden kinderen verder aan een zwevende stad van luchtballonnen, hangbruggen en tuinen in manden.",
      "Iedere bezoeker voegde een huisje toe aan de maquette, die in de loop van de maanden steeds verder de vide in groeide. De natuurkunde erachter ontdekten ze spelenderwijs, met wind, gewicht en heel veel karton.",
      "Het decor is modulair gebouwd en gaat na dit museum op reis langs bibliotheken.",
    ],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** The projects that follow this one, starting over at the end of the list. */
export function getMoreProjects(slug: string, count = 3) {
  const index = projects.findIndex((project) => project.slug === slug);
  return [...projects.slice(index + 1), ...projects.slice(0, index)].slice(0, count);
}
