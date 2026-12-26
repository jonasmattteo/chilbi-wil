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
export const kontaktEmail = '';

export interface Punkt { zeit: string; was: string; wo?: string }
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
        { zeit: '10:00 Uhr', was: 'Chilbi-Gottesdienst', wo: 'Kafistube, Weingut Neukom' },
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
        { zeit: '20:00 Uhr', was: 'Guggenmusik Spectaculus', wo: 'Lambo Bierwagen' },
        { zeit: 'ab 20 Uhr', was: 'Musik in vielen Beizli' },
      ],
    },
  ],
};

/** Standorte auf dem Lageplan. x/y: Pixel auf src/assets/lageplan-2026.png (1349 × 1916). */
export interface Standort { name: string; angebot?: string; nr?: number; x: number; y: number }
export const lageplan: { jahr: number; gruppen: { titel: string; farbe: string; orte: Standort[] }[] } = {
  jahr: 2026,
  gruppen: [
    {
      titel: 'Beizli und Verpflegung',
      farbe: 'rot',
      orte: [
        { name: 'Musiker-Chnelle', angebot: 'Ochs am Spiess', x: 721, y: 288 },
        { name: 'Club Lambo', angebot: 'Bierwagen', x: 921, y: 577 },
        { name: 'Berliner', x: 665, y: 487 },
        { name: 'Chnuschperwägeli', angebot: 'Confiserie', x: 768, y: 525 },
        { name: 'Indian Food', x: 874, y: 657 },
        { name: 'Giuseppe Miceli', angebot: 'Marroni', x: 790, y: 679 },
        { name: 'Gin Garage', x: 740, y: 868 },
        { name: 'Gini with the bottles', x: 740, y: 941 },
        { name: 'Zur Scharfen Schare', angebot: 'Holzofen-Pizza', x: 840, y: 870 },
        { name: 'TV-Beiz', angebot: 'Raclette, Chnoblibrot', x: 558, y: 1106 },
        { name: 'Kulturverein Wil ZH', angebot: 'Crêpes, Glacé (Ronkies)', x: 674, y: 1202 },
        { name: 'Churros Gebäck', x: 948, y: 1164 },
        { name: 'Apo-Verein', angebot: 'Baked Potatoes, Sausage Rolls, Irish Drinks', x: 643, y: 1420 },
        { name: 'Füürwehr-Trotte', angebot: 'Pommes, Grill', x: 1150, y: 1517 },
        { name: 'Frauenturnverein', angebot: 'Kafistube', x: 796, y: 1540 },
      ],
    },
    {
      titel: 'Weinbau',
      farbe: 'gruen',
      orte: [
        { name: 'Wein- & Obstbau Lamprecht', angebot: 'Lachsbrötli', x: 982, y: 567 },
        { name: 'Weingemeinschaft Baumann', angebot: 'Winzersuppe, Treberwurst', x: 558, y: 767 },
        { name: 'Weingut Sonnenberg', angebot: 'Fischchnusperli', x: 777, y: 1164 },
        { name: 'Weingut Neukom', angebot: 'Weindegu', x: 823, y: 1436 },
      ],
    },
    {
      titel: 'Stände und Handwerk',
      farbe: 'grau',
      orte: [
        { nr: 1, name: 'Handwerk, Mony Siegrist', x: 615, y: 375 },
        { nr: 2, name: 'Glasritzen', x: 692, y: 627 },
        { nr: 3, name: 'Gemeindebibliothek', x: 794, y: 597 },
        { nr: 4, name: 'Töffli-Egge', x: 1236, y: 602 },
        { nr: 5, name: 'Kreativ-Gschänkli', x: 734, y: 784 },
        { nr: 6, name: 'Bienenstand, Erika Zollinger', x: 875, y: 950 },
        { nr: 7, name: 'Kinderflohmarkt', x: 786, y: 1010 },
        { nr: 8, name: 'MOJUGA', x: 737, y: 1086 },
        { nr: 9, name: 'Div. Handwerk, Käti Kruit', x: 969, y: 1291 },
        { nr: 10, name: 'Webstube', x: 831, y: 1360 },
        { nr: 11, name: 'Spielzeuge, Modas Moreta', x: 988, y: 1445 },
        { nr: 12, name: 'Lockä-Werk, Irene Heller', x: 1078, y: 1568 },
        { nr: 13, name: 'Trais Fluors', x: 1005, y: 1657 },
      ],
    },
    {
      titel: 'Bahnen und Spiel',
      farbe: 'blau',
      orte: [
        { name: 'Karussell', x: 736, y: 366 },
        { name: 'Schiessbude', x: 756, y: 452 },
        { name: 'Schiffschaukel', x: 981, y: 642 },
        { name: 'Hüpfburg', x: 1173, y: 1631 },
      ],
    },
  ],
};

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
