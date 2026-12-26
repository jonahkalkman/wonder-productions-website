/**
 * All copy for the site lives here. In the WordPress theme these values came
 * from custom fields and menus. Everything except the company name and e-mail
 * address is mock content.
 */

export const site = {
  name: "Wonder Productions",
  email: "info@wonderproductions.nl",
  /** Homepage title and description in search results. */
  seoTitle: "Magische evenementen en belevingen | Wonder Productions",
  description:
    "Wonder Productions bedenkt, ontwerpt en produceert sprookjesachtige evenementen, voorstellingen en lichtroutes in heel Nederland. Vertel ons je idee.",
};

export type NavItem = { title: string; href: string };

export const navigation: NavItem[] = [
  { title: "Over ons", href: "/#about" },
  { title: "Werkwijze", href: "/#procedure" },
  { title: "Projecten", href: "/#projects" },
  { title: "Contact", href: "/#contact" },
];

/** Extra content in the menu on phones, next to the navigation. */
export const mobileMenu = {
  projectsTitle: "Uitgelicht",
  allProjects: "Alle projecten",
  contactTitle: "Contact",
};

export const hero = {
  title: "Wij maken wonderen werkelijkheid",
  text: "Sprookjesachtige evenementen, voorstellingen en belevingen, van eerste idee tot laatste applaus.",
  image: "/images/scenes/hero.svg",
  imageAlt: "Illustratie van een verlicht kasteel onder een volle maan, met een pad vol lantaarns",
  linkOne: { title: "Bekijk onze projecten", href: "/#projects" },
  linkTwo: { title: "Vertel ons je idee", href: "/#contact" },
};

export const about = {
  title: "Over Wonder Productions",
  text: "Sinds 2017 bouwen wij werelden waar je even in mag verdwalen. Van een lichtroute door een winters bos tot een familievoorstelling op een kasteelplein: ons team van makers, ontwerpers en producenten bedenkt het verhaal, bouwt het decor en regelt alles daaromheen. Zodat jouw publiek maar één ding hoeft te doen: zich verwonderen.",
};

export type ClientMark = "tower" | "wave" | "linden" | "sun" | "kite" | "moon";

export type Client = { name: string; kind: string; mark: ClientMark; url?: string };

export const clients: Client[] = [
  { name: "Slot Valkenoord", kind: "Kasteel", mark: "tower" },
  { name: "Festival Lichtgolf", kind: "Festival", mark: "wave" },
  { name: "Theater De Lindehof", kind: "Theater", mark: "linden" },
  { name: "Duinpark Zonnekust", kind: "Vakantiepark", mark: "sun" },
  { name: "Museum De Vlieger", kind: "Museum", mark: "kite" },
  { name: "Grand Hotel Maanzicht", kind: "Hotel", mark: "moon" },
];

export const procedure = {
  title: "Onze werkwijze",
  items: [
    {
      id: "dromen",
      title: "Dromen",
      text: "Elk project begint met een goed gesprek en een leeg vel papier. Wat moet je publiek voelen, en waar praten ze op de terugweg nog over? Samen zoeken we het verhaal dat bij jouw plek, doelgroep en budget past. Je krijgt van ons een concept dat je meteen voor je ziet.",
      image: "/images/scenes/proces-dromen.svg",
      imageAlt: "Illustratie van een opengeslagen boek waar een kasteel uit oprijst",
    },
    {
      id: "ontwerpen",
      title: "Ontwerpen",
      text: "Dan wordt het verhaal tastbaar. Onze ontwerpers tekenen decor, licht, geluid en kostuums uit tot in de details, en testen of alles ook echt kan op locatie. Met schetsen en maquettes loop je alvast door de wereld die we gaan bouwen.",
      image: "/images/scenes/proces-ontwerpen.svg",
      imageAlt: "Illustratie van een bouwtekening van een podium met een potlood",
    },
    {
      id: "organiseren",
      title: "Organiseren",
      text: "Vergunningen, veiligheid, planning, crew, catering en kaartverkoop: wij houden alle draden in handen. Je hebt één vast aanspreekpunt en weet altijd waar we staan. Geen verrassingen achter de schermen, die bewaren we voor het publiek.",
      image: "/images/scenes/proces-organiseren.svg",
      imageAlt: "Illustratie van een kalender met afgevinkte dagen en een ster op de grote dag",
    },
    {
      id: "beleven",
      title: "Beleven",
      text: "De lichten gaan uit, het doek gaat open. Tijdens de show staat ons team klaar bij techniek, spelers en gasten, zodat jij gewoon mee kunt kijken. Na afloop breken we alles netjes af en kijken we samen terug: wat gaan we volgend jaar nog mooier maken?",
      image: "/images/scenes/proces-beleven.svg",
      imageAlt: "Illustratie van een theaterpodium met spelers, een decorkasteel en publiek",
    },
  ],
};

export const projectsSection = {
  title: "Onze projecten",
  link: { title: "Alle projecten", href: "/projecten" },
};

export const projectsPage = {
  title: "Onze projecten",
  text: "Van een lichtroute door het bos tot een gala in een balzaal: bekijk welke evenementen, voorstellingen en tentoonstellingen we bedachten en produceerden voor kastelen, musea, festivals en vakantieparken.",
  seoTitle: "Onze evenementen en projecten",
  seoDescription:
    "Bekijk onze projecten: lichtroutes, familievoorstellingen, festivals, gala's en tentoonstellingen die Wonder Productions bedacht, ontwierp en produceerde.",
};

export const contact = {
  title: "Neem contact op",
  text: "Heb je een plek, een plan of alleen nog maar een droom? Vertel ons erover.",
};

export const footer = {
  text: "Wij bedenken, ontwerpen en produceren sprookjesachtige evenementen, voorstellingen en belevingen. Van eerste schets tot laatste applaus.",
  contact: {
    lines: ["Maandag t/m vrijdag", "9.00 – 17.30 uur", "Actief in heel Nederland"],
    cta: { title: "Maak kennis", href: "/#contact" },
  },
  procedure: procedure.items.map(({ id, title }) => ({ title, href: `/#${id}` })),
  legal: [
    { title: "Cookiebeleid", href: "/cookiebeleid" },
    { title: "Privacy policy", href: "/privacy-policy" },
  ],
};
