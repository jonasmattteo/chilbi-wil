// Alles, was sich jedes Jahr ändert, steht in dieser Datei.

/** Nächste Chilbi: Samstag bis Montag am Wochenende des ersten Oktobersonntags. */
export const naechsteChilbi = {
  jahr: 2027,
  von: '2027-10-02',
  bis: '2027-10-04',
  datum: '2.–4. Oktober 2027',
};

/**
 * Anmeldung für Stände und Beizli.
 * Der Link erscheint erst, wenn `jahr` dem Jahr der nächsten Chilbi entspricht.
 */
export const anmeldung = {
  jahr: 2026,
  formular:
    'https://docs.google.com/forms/d/e/1FAIpQLSe71aHL0y6qG8rId6YsIbL_9kPNf2R8fRDFAFERJdStKCLPCg/viewform',
};

/** Kontaktadresse. Solange sie leer ist, zeigt die Seite keinen Kontakt-Abschnitt. */
export const kontaktEmail = 'info@chilbi-wil.ch';

/** ort: Name auf dem Lageplan, falls er anders lautet als `wo`. Damit verlinkt das Programm auf die Karte. */
export interface Punkt { zeit: string; was: string; wo?: string; ort?: string }
export const programm: { jahr: number; tage: { tag: string; punkte: Punkt[] }[] } = {
  jahr: 2026,
  tage: [
    {
      tag: 'Samstag',
      punkte: [
        { zeit: 'ab 17 Uhr', was: 'Festbetrieb' },
        { zeit: '18:00 Uhr', was: 'Dorfmusik Höri', wo: 'Musiker-Chnelle' },
        { zeit: 'ab 20 Uhr', was: 'Musik in vielen Beizli' },
      ],
    },
    {
      tag: 'Sonntag',
      punkte: [
        { zeit: '10:00 Uhr', was: 'Chilbi-Gottesdienst', wo: 'Kafistube, Weingut Neukom', ort: 'Frauenturnverein' },
        { zeit: 'ab 11 Uhr', was: 'Festbetrieb' },
        { zeit: '12:00 Uhr', was: 'Ländlerformation Raphael Fuchs & Co', wo: 'TV-Beiz' },
        { zeit: '12:30 Uhr', was: 'Platzkonzert Steelband', wo: 'Füürwehr-Trotte' },
        { zeit: '14:00 Uhr', was: 'Jass-Sonntag, Drehorgelmusik', wo: 'Weingemeinschaft Baumann' },
        { zeit: '14:00 Uhr', was: 'Örgler Trio', wo: 'Füürwehr-Trotte' },
        { zeit: '14:00 Uhr', was: 'Musikgesellschaft Rorbas-Freienstein-Teufen', wo: 'Musiker-Chnelle' },
        { zeit: 'ab 20 Uhr', was: 'Musik in vielen Beizli' },
      ],
    },
    {
      tag: 'Montag',
      punkte: [
        { zeit: 'ab 17 Uhr', was: 'Festbetrieb' },
        { zeit: '20:00 Uhr', was: 'Guggenmusik Spectaculus', wo: 'Lambo Bierwagen', ort: 'Club Lambo' },
        { zeit: 'ab 20 Uhr', was: 'Musik in vielen Beizli' },
      ],
    },
  ],
};

/**
 * Standorte auf dem Lageplan.
 * punkte: Pixel [x, y] auf dem Flyer-Plan 2026 (1349 × 1916). `kartenausschnitt`
 * sagt, welcher Teil davon in public/karte.svg zu sehen ist.
 */
export const kartenausschnitt = { x: -1300, y: 40, breite: 4800, hoehe: 1730 };
export interface Standort { name: string; angebot?: string; punkte: [number, number][] }
export interface Gruppe { titel: string; hinweis?: string; farbe: string; orte: Standort[] }
export const lageplan: { jahr: number; gruppen: Gruppe[] } = {
  jahr: 2026,
  gruppen: [
    {
      titel: 'Beizli und Verpflegung',
      farbe: 'rot',
      orte: [
        { name: 'Musiker-Chnelle', angebot: 'Ochs am Spiess', punkte: [[721, 288]] },
        { name: 'Club Lambo', angebot: 'Bierwagen', punkte: [[921, 577]] },
        { name: 'Berliner', punkte: [[665, 487]] },
        { name: 'Chnuschperwägeli', angebot: 'Confiserie', punkte: [[768, 525]] },
        { name: 'Indian Food', punkte: [[874, 657]] },
        { name: 'Giuseppe Miceli', angebot: 'Marroni', punkte: [[790, 679]] },
        { name: 'Gin Garage', punkte: [[740, 868]] },
        { name: 'Gini with the bottles', punkte: [[740, 941]] },
        { name: 'Zur Scharfen Schare', angebot: 'Holzofen-Pizza', punkte: [[840, 870]] },
        { name: 'TV-Beiz', angebot: 'Raclette, Chnoblibrot', punkte: [[558, 1106]] },
        { name: 'Kulturverein Wil ZH', angebot: 'Crêpes, Glacé (Ronkies)', punkte: [[674, 1202]] },
        { name: 'Churros Gebäck', punkte: [[948, 1164]] },
        { name: 'Apo-Verein', angebot: 'Baked Potatoes, Sausage Rolls, Irish Drinks', punkte: [[643, 1420]] },
        { name: 'Füürwehr-Trotte', angebot: 'Pommes, Grill', punkte: [[1150, 1517]] },
        { name: 'Frauenturnverein', angebot: 'Kafistube', punkte: [[796, 1540]] },
      ],
    },
    {
      titel: 'Weinbau',
      farbe: 'gruen',
      orte: [
        { name: 'Wein- & Obstbau Lamprecht', angebot: 'Lachsbrötli', punkte: [[982, 567]] },
        { name: 'Weingemeinschaft Baumann', angebot: 'Winzersuppe, Treberwurst', punkte: [[558, 767]] },
        { name: 'Weingut Sonnenberg', angebot: 'Fischchnusperli', punkte: [[777, 1164]] },
        { name: 'Weingut Neukom', angebot: 'Weindegu', punkte: [[823, 1436]] },
      ],
    },
    {
      titel: 'Stände und Handwerk',
      hinweis: 'Am Sonntag ab 11 Uhr',
      farbe: 'grau',
      orte: [
        { name: 'Handwerk, Mony Siegrist', punkte: [[615, 375]] },
        { name: 'Glasritzen', punkte: [[692, 627]] },
        { name: 'Gemeindebibliothek', punkte: [[794, 597]] },
        { name: 'Töffli-Egge', angebot: 'Bächerwiesstrasse', punkte: [[1640, 483]] },
        { name: 'Kreativ-Gschänkli', punkte: [[734, 784]] },
        { name: 'Bienenstand, Erika Zollinger', punkte: [[875, 950]] },
        { name: 'Kinderflohmarkt', punkte: [[786, 1010]] },
        { name: 'MOJUGA', punkte: [[737, 1086]] },
        { name: 'Div. Handwerk, Käti Kruit', punkte: [[969, 1291]] },
        { name: 'Webstube', punkte: [[831, 1360]] },
        { name: 'Spielzeuge, Modas Moreta', punkte: [[988, 1445]] },
        { name: 'Lockä-Werk, Irene Heller', punkte: [[1078, 1568]] },
        { name: 'Trais Fluors', punkte: [[1005, 1657]] },
      ],
    },
    {
      titel: 'Bahnen und Spiel',
      farbe: 'gelb',
      orte: [
        { name: 'Karussell', punkte: [[736, 366]] },
        { name: 'Schiessbude', punkte: [[756, 452]] },
        { name: 'Schiffschaukel', punkte: [[981, 642]] },
        { name: 'Hüpfburg', punkte: [[1173, 1631]] },
      ],
    },
    {
      titel: 'Gut zu wissen',
      farbe: 'blau',
      orte: [
        { name: 'Haltestelle Postauto und Festbus', punkte: [[795, 132]] },
        { name: 'WC', punkte: [[806, 315], [856, 527], [627, 1102], [867, 1515], [1241, 1540]] },
        { name: 'Information', punkte: [[715, 197], [866, 598], [906, 1706]] },
      ],
    },
  ],
};

/** Gruppen mit dem Zeichen, das auf Karte, Liste und Flyer im Punkt steht: fortlaufende Nummer oder H, WC, i. */
const zeichen: Record<string, string> = { 'Haltestelle Postauto und Festbus': 'H', WC: 'WC', Information: 'i' };
let nummer = 0;
export const gruppen = lageplan.gruppen.map((g) => ({
  ...g,
  orte: g.orte.map((o) => ({
    ...o,
    zeichen: zeichen[o.name] ?? String(++nummer),
    anker: 'ort-' + o.name.toLowerCase().replace(/[^a-zäöüé0-9]+/g, '-'),
  })),
}));

/** Standort eines Programmpunkts auf der Karte. Ein Tippfehler in `ort` bricht den Bau ab, statt den Link still wegzulassen. */
export function standort(p: Punkt) {
  const name = p.ort ?? p.wo;
  const treffer = gruppen.flatMap((g) => g.orte.map((o) => ({ ...o, farbe: g.farbe }))).find((o) => o.name === name);
  if (p.ort && !treffer) throw new Error(`Programm: «${p.ort}» steht nicht auf dem Lageplan.`);
  return treffer;
}

/** Abfahrten ab Haltestelle an der Chilbi. Jedes Jahr mit dem Fahrplan abgleichen. */
export const bus = {
  jahr: 2026,
  linien: [
    { richtung: 'Hüntwangen', minute: '31', bis: 'bis 23:31 Uhr' },
    { richtung: 'Rafz', minute: '55', bis: 'bis 22:55 Uhr, am Samstag bis 23:55 Uhr' },
  ],
};

export const verein = {
  gv: { datum: '6. April 2027, 20:00 Uhr', ort: 'Sternensaal, Wil ZH' },
  vorstand: [
    { amt: 'Präsidium', name: 'Gisela Kaiser' },
    { amt: 'Kasse', name: 'Susanne Bachmann' },
    { amt: 'Aktuariat', name: 'Ruth Storrer' },
    { amt: 'Verkehr', name: 'Marco Angst' },
    { amt: 'Werbung', name: 'Jonas Stampa' },
  ],
};

/** logo: Dateiname in src/assets/logos */
export const links: { titel: string; eintraege: { name: string; url?: string; logo?: string }[] }[] = [
  { titel: 'Gemeinde', eintraege: [{ name: 'Gemeinde Wil ZH', url: 'https://www.wil-zh.ch', logo: 'gemeinde.png' }] },
  {
    titel: 'Vereine',
    eintraege: [
      { name: 'Club Lambo', url: 'https://www.lambo.ch', logo: 'lambo.png' },
      { name: 'Kulturverein Wil', url: 'https://kulturverein-wil.ch' },
      { name: 'Gin Garage', url: 'https://www.gin-garage.ch/', logo: 'gin-garage.png' },
      { name: 'Feuerwehr Rafz-Wil', logo: 'feuerwehr.jpg' },
      { name: 'Musikverein Wil', url: 'https://www.mvwil.ch', logo: 'musikverein.jpg' },
      { name: 'Turnverein Wil', url: 'https://www.turnvereinwil.ch', logo: 'turnverein.png' },
      { name: 'Apo-Verein', url: 'https://apo-verein.ch', logo: 'apo-verein.jpg' },
      { name: 'Webstube', url: 'https://www.webstube-wil.ch' },
    ],
  },
  {
    titel: 'Firmen',
    eintraege: [
      { name: 'Neukom Weingut', url: 'https://www.neukom-weingut.ch', logo: 'neukom.jpg' },
      { name: 'Weingemeinschaft Baumann', url: 'https://weingemeinschaft.ch', logo: 'baumann.png' },
      { name: 'Weingut Sonnenberg', url: 'https://www.weingut-angst.ch', logo: 'sonnenberg.jpg' },
      { name: 'Lamprecht Wein- und Obstbau', url: 'http://www.lamprecht-obstbau.ch', logo: 'lamprecht.png' },
    ],
  },
];
