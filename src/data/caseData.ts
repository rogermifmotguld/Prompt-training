import bjornPortrait from '../assets/images/suspect_bjorn_holm_1796466512480.jpg';
import henrikPortrait from '../assets/images/suspect_henrik_ek_1796466512735.jpg';
import karinPortrait from '../assets/images/suspect_karin_sjoberg_1796466513213.jpg';
import gregerPortrait from '../assets/images/suspect_greger_blom_1796466515400.jpg';

export type DetectiveRoleId = 'kartspanare' | 'tekniker' | 'forhorsledare';

export interface DetectiveRole {
  id: DetectiveRoleId;
  title: string;
  defaultName: string;
  responsibility: string;
  tip: string;
}

export const DETECTIVE_ROLES: DetectiveRole[] = [
  {
    id: 'kartspanare',
    title: 'Kartspanare',
    defaultName: 'Detektiv 1',
    responsibility: 'Kartor, flyktvägar & tidsberäkningar',
    tip: 'Kolla hur lång tid det tar att springa mellan gatorna på 80-talskartan.',
  },
  {
    id: 'tekniker',
    title: 'Kriminaltekniker',
    defaultName: 'Detektiv 2',
    responsibility: 'Labbrapporter, vapenspår & filmklipp',
    tip: 'Pausa filmklippen och jämför skoavtryck, kläder och radioutrustning.',
  },
  {
    id: 'forhorsledare',
    title: 'Förhörsledare',
    responsibility: 'Vittnen, alibikontroll & motsägelser',
    defaultName: 'Detektiv 3',
    tip: 'Jämför vad vittnen och misstänkta säger med kvitton och register.',
  },
];

export type ClueCategory = 'karta' | 'rapport' | 'film';

export interface Clue {
  id: string;
  code: string;
  title: string;
  category: ClueCategory;
  sourceLabel: string;
  summary: string;
  recommendedRole: DetectiveRoleId;
}

export const CLUES: Clue[] = [
  {
    id: 'clue_grand_footprints',
    code: 'B-01',
    title: 'Spår vid telefonkiosken (Grand)',
    category: 'karta',
    sourceLabel: 'Kartan · Biograf Grand',
    summary: 'Stora skoavtryck i snöslasket (Tretorn Vinter, storlek 44) mitt emot bion där någon stod och spanade kl. 23:10.',
    recommendedRole: 'kartspanare',
  },
  {
    id: 'clue_antenna_knob',
    code: 'B-02',
    title: 'Tappad röd antennknopp',
    category: 'karta',
    sourceLabel: 'Kartan · Tunnelgatan / Dekorima',
    summary: 'En liten röd plastknopp från en polisradio/walkie-talkie hittades i snön precis vid foten av trappan.',
    recommendedRole: 'tekniker',
  },
  {
    id: 'clue_stairs_escape',
    code: 'B-03',
    title: 'Flyktspår uppför 89 trappsteg',
    category: 'karta',
    sourceLabel: 'Kartan · Tunnelgatans trappor',
    summary: 'Tydliga löpspår i nysnön österut uppför trappan mot Malmskillnadsgatan. Storlek 44, tunga snabba steg.',
    recommendedRole: 'kartspanare',
  },
  {
    id: 'clue_jacket_dump',
    code: 'B-04',
    title: 'Slängd mörkblå täckjacka & lapp',
    category: 'karta',
    sourceLabel: 'Kartan · David Bagares gata',
    summary: 'Mörkblå täckjacka i en papperskorg med krutstänk på höger ärm och en lapp från Väktarbolaget Nord: "79.4 MHz".',
    recommendedRole: 'tekniker',
  },
  {
    id: 'clue_magnum_bullet',
    code: 'R-01',
    title: 'Kulanalys: .357 Magnum',
    category: 'rapport',
    sourceLabel: 'SKL Labbrapport 02',
    summary: 'Kulan från brottsplatsen är en ovanlig .357 Magnum som avlossades på nära håll med höger hand.',
    recommendedRole: 'tekniker',
  },
  {
    id: 'clue_burglary_key',
    code: 'R-02',
    title: 'Väktarnyckel vid vapenstöld',
    category: 'rapport',
    sourceLabel: 'Inbrottsrapport 04 · Hamngatan 12',
    summary: 'Greger Bloms .357 Magnum stals den 25 feb utan brytmärken — tjuven använde huvudnyckeln som Björn Holm ansvarade för.',
    recommendedRole: 'forhorsledare',
  },
  {
    id: 'clue_greger_hospital',
    code: 'R-03',
    title: 'Sjukhusjournal & T-banestämpel',
    category: 'rapport',
    sourceLabel: 'Alibiregistret 05',
    summary: 'Greger Blom låg gipsad på Sabbatsbergs akut 21:05–01:30. Karin Sjöberg stämplade på T-banan vid Hötorget 23:16.',
    recommendedRole: 'forhorsledare',
  },
  {
    id: 'clue_kiosk_receipt_sister',
    code: 'R-04',
    title: 'Kassarulle & Släktskap + Skokvitto',
    category: 'rapport',
    sourceLabel: 'Register 05 & Kassarulle 06',
    summary: 'Nybrokajens kiosk stängde 23:00 (kaffet såldes 22:20), Ulla är Björn Holms syster, och Björn kvitterade ut Tretorn-skor strl 44 + radio 79.4 MHz utan röd knopp!',
    recommendedRole: 'forhorsledare',
  },
  {
    id: 'clue_video_walkie',
    code: 'F-01',
    title: 'Bankomatfilm: Walkie-talkie kl. 23:18',
    category: 'film',
    sourceLabel: 'Filmklipp 1 · Sveavägen 40',
    summary: 'En man i mörkblå täckjacka och keps följer efter statsministern kl. 23:18:46 och pratar i en walkie-talkie med röd antennknopp.',
    recommendedRole: 'tekniker',
  },
  {
    id: 'clue_video_henrik_trench',
    code: 'F-02',
    title: 'Gatufilm: Henrik Ek på Kungsgatan 23:22',
    category: 'film',
    sourceLabel: 'Filmklipp 3 · Korvkiosken Kungsgatan',
    summary: 'Henrik Ek i ljus trenchcoat står lugnt i kö på Kungsgatan kl. 23:22:08 — han ljög om Café Roxy men hann omöjligt vara vid Dekorima 23:21!',
    recommendedRole: 'kartspanare',
  },
];

export interface MapLocation {
  id: string;
  name: string;
  address: string;
  timeTag: string;
  x: number; // 0-1000 SVG coordinate
  y: number; // 0-640 SVG coordinate
  kind: 'crime' | 'clue' | 'landmark';
  shortDesc: string;
  investigationNote: string;
  clueId?: string;
}

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id: 'grand',
    name: 'Biograf Grand',
    address: 'Sveavägen 45',
    timeTag: 'Kl. 21:00–23:12',
    x: 245,
    y: 118,
    kind: 'clue',
    shortDesc: 'Här såg statsminister Folke Lind filmen tillsammans med sin fru Astrid.',
    investigationNote:
      'Vid den röda telefonkiosken tvärs över gatan stod någon och väntade i kylan. I snöslasket syns djupa avtryck av Tretorn Vinter-kängor i storlek 44.',
    clueId: 'clue_grand_footprints',
  },
  {
    id: 'adolf_fredrik',
    name: 'Adolf Fredriks kyrka',
    address: 'Holländargatan',
    timeTag: 'Kvarteret bredvid',
    x: 155,
    y: 195,
    kind: 'landmark',
    shortDesc: 'Lugn kyrkogård strax väster om Sveavägen.',
    investigationNote:
      'Inga spår efter gärningsmannen här — alla vittnen såg honom röra sig österut från Sveavägen, aldrig västerut.',
  },
  {
    id: 'crime_scene',
    name: 'Korsningen vid Dekorima',
    address: 'Sveavägen / Tunnelgatan',
    timeTag: 'Kl. 23:21 (Brottsplats)',
    x: 268,
    y: 312,
    kind: 'crime',
    shortDesc: 'Här föll det ödesdigra skottet kl. 23:21 när Folke och Astrid gick söderut.',
    investigationNote:
      'Polisteknikerna spärrade av hörnet. Vid trappans fot i snön låg en liten avslagen röd antennknopp från en polisradio, samt färska spår storlek 44 österut.',
    clueId: 'clue_antenna_knob',
  },
  {
    id: 'stairs',
    name: 'Tunnelgatans trappor',
    address: 'Upp mot Malmskillnadsgatan',
    timeTag: 'Kl. 23:21–23:22',
    x: 412,
    y: 312,
    kind: 'clue',
    shortDesc: '89 branta stentrappor upp på åsen. Gärningsmannens flyktväg!',
    investigationNote:
      'Långa, snabba löpsteg i nysnön uppför alla 89 trappsteg. Bara en pigg person med rejäla vinterskor (strl 44) klarar denna brant på under 90 sekunder.',
    clueId: 'clue_stairs_escape',
  },
  {
    id: 'david_bagare',
    name: 'David Bagares gata',
    address: 'Vid Johannes kyrka',
    timeTag: 'Kl. 23:23',
    x: 545,
    y: 222,
    kind: 'clue',
    shortDesc: 'Uppe på åsen efter trapporna. Här slängde flyktmannen något i en papperskorg.',
    investigationNote:
      'I den gröna papperskorgen låg en hopknölad mörkblå täckjacka! På höger ärm finns krutstänk och i fickan en lapp från Väktarbolaget Nord: "79.4 MHz".',
    clueId: 'clue_jacket_dump',
  },
  {
    id: 'hotorget_tbana',
    name: 'Hötorget T-bana',
    address: 'Kungsgatan / Sveavägen',
    timeTag: 'Kl. 23:16',
    x: 235,
    y: 445,
    kind: 'clue',
    shortDesc: 'Tunnelbanestation nära Kungsgatan.',
    investigationNote:
      'Spärrvakten sparade biljettloggen från kvällen: Journalisten Karin Sjöbergs månadskort stämplades här kl. 23:16 på väg söderut mot Södermalm.',
  },
  {
    id: 'kungsgatan_roxy',
    name: 'Café Roxy & Korvkiosken',
    address: 'Kungsgatan 28',
    timeTag: 'Kl. 23:12–23:22',
    x: 365,
    y: 472,
    kind: 'clue',
    shortDesc: 'Här satt skådespelaren Henrik Ek — men smet ut en sväng!',
    investigationNote:
      'Kvitto från Café Roxy kl. 23:12, och korvgubben minns en man i ljus trenchcoat kl. 23:22. Avståndet från Dekorima visar att man inte hinner gå dit på 1 minut!',
  },
  {
    id: 'hamngatan_shop',
    name: 'Bloms Antik & Vapen',
    address: 'Hamngatan 12',
    timeTag: 'Inbrott 25 feb',
    x: 610,
    y: 495,
    kind: 'clue',
    shortDesc: 'Greger Bloms antikbutik där en .357 Magnum försvann tre dagar före mordet.',
    investigationNote:
      'Låset var helt oskadat — tjuven kom in med huvudnyckel från Väktarbolaget Nord! Samma natt hade Björn Holm vaktpass #4 på den här gatan.',
  },
  {
    id: 'nybrokajen_kiosk',
    name: 'Nybrokajen & Nattkiosken',
    address: 'Nybroplan / Kajen',
    timeTag: 'Alibi påstått kl. 23:20',
    x: 830,
    y: 505,
    kind: 'clue',
    shortDesc: 'Här påstod Björn Holm och hans syster Ulla att han köpte kaffe kl. 23:20.',
    investigationNote:
      'En kontroll visar att Nattkiosken alltid stänger kl. 23:00! Och från Nybrokajen tar det 14 minuter att gå till Sveavägen.',
  },
  {
    id: 'sabbatsberg',
    name: 'Sabbatsbergs Sjukhus',
    address: 'Dalagatan (västerut)',
    timeTag: 'Kl. 21:05–01:30',
    x: 78,
    y: 92,
    kind: 'landmark',
    shortDesc: 'Akutmottagningen där antikhandlaren Greger Blom satt med bruten fot.',
    investigationNote:
      'Intagningslistan visar att Greger Blom kom in kl. 21:05 och blev gipsad på höger fotled — han lämnade inte sjukhuset förrän kl. 01:30.',
  },
];

export interface TravelCheck {
  id: string;
  fromId: string;
  toId: string;
  fromLabel: string;
  toLabel: string;
  distanceMeters: number;
  timeWalkOrRun: string;
  conclusion: string;
}

export const TRAVEL_CHECKS: TravelCheck[] = [
  {
    id: 'tc_escape',
    fromId: 'crime_scene',
    toId: 'david_bagare',
    fromLabel: 'Dekorima (23:21)',
    toLabel: 'David Bagares gata (23:23)',
    distanceMeters: 280,
    timeWalkOrRun: '1 min 35 sek (löpning uppför trappan)',
    conclusion: 'Stämmer exakt med Nattvandraren Eriks iakttagelse kl. 23:23!',
  },
  {
    id: 'tc_henrik',
    fromId: 'crime_scene',
    toId: 'kungsgatan_roxy',
    fromLabel: 'Dekorima (23:21)',
    toLabel: 'Korvkiosken Kungsgatan (23:22)',
    distanceMeters: 420,
    timeWalkOrRun: '4–5 min promenad / minst 2 min spurt',
    conclusion: 'Henrik Ek stod lugnt i korvkön 23:22:08 — omöjligt att hinna dit om han skjutit 23:21!',
  },
  {
    id: 'tc_bjorn',
    fromId: 'nybrokajen_kiosk',
    toId: 'grand',
    fromLabel: 'Nybrokajen (påstått 23:20)',
    toLabel: 'Sveavägen / Grand (23:12)',
    distanceMeters: 1150,
    timeWalkOrRun: '14 min rask promenad',
    conclusion: 'Om Björn verkligen hade varit vid Nybrokajen kl. 23:20 hade det inte stämt — men kioskens kassarulle bevisar att han var där redan 22:20 och hann gott till Grand före 23:10!',
  },
];

export interface PoliceReport {
  id: string;
  number: string;
  title: string;
  department: string;
  date: string;
  classification: string;
  summary: string;
  sections: {
    heading: string;
    rows: { label: string; value: string; highlight?: boolean }[];
  }[];
  clueId?: string;
  clueButtonLabel?: string;
}

export const POLICE_REPORTS: PoliceReport[] = [
  {
    id: 'rep_crime_scene',
    number: 'RAPPORT 01 · K-86-0228',
    title: 'Brottsplatsprotokoll — Sveavägen / Tunnelgatan',
    department: 'Stockholmspolisen · Spaningsledning Norrmalm',
    date: '1986-02-28 kl. 23:38',
    classification: 'Förundersökning',
    summary:
      'Klockan 23:21 avlossades ett skott i korsningen Sveavägen/Tunnelgatan utanför färgbutiken Dekorima. Statsminister Folke Lind och hans fru Astrid var på väg hem till fots från Biograf Grand utan livvakter.',
    sections: [
      {
        heading: 'Observationer på platsen',
        rows: [
          { label: 'Tidpunkt för skottet', value: '23:21:00 (bekräftat av taxiradio & vittnen)' },
          { label: 'Väderlek', value: 'Nollgradigt, lätt snöslask på trottoar och stentrappa' },
          { label: 'Flyktriktning', value: 'Österut in på Tunnelgatan och uppför 89 trappsteg' },
          { label: 'Upphittat vid trappan', value: 'Röd plastknopp (antennknopp från polisradio)', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'rep_skl',
    number: 'RAPPORT 02 · SKL-449',
    title: 'Kriminalteknisk analys (SKL Labbrapport)',
    department: 'Statens Kriminaltekniska Laboratorium',
    date: '1986-03-01 kl. 09:15',
    classification: 'Tekniskt bevis',
    summary:
      'Laboratoriet har analyserat kulan från brottsplatsen, gipsavgjutningar av skoavtryck samt den mörkblå täckjacka som hittades i en papperskorg på David Bagares gata.',
    sections: [
      {
        heading: 'Labbanalyser',
        rows: [
          { label: 'Vapen & kaliber', value: 'Revolver kaliber .357 Magnum (mycket ovanlig)', highlight: true },
          { label: 'Skoavtryck i slasken', value: 'Tretorn Vinter, gummisula storlek 44', highlight: true },
          { label: 'Krutspår på jackan', value: 'Tydliga krutrester på HÖGER ärm (mörkblå täckjacka)' },
          { label: 'Föremål i jackfickan', value: 'Lapp från Väktarbolaget Nord: "79.4 MHz"' },
        ],
      },
    ],
    clueId: 'clue_magnum_bullet',
    clueButtonLabel: 'Lägg till .357 Magnum-spåret i Bevistavlan',
  },
  {
    id: 'rep_medical',
    number: 'RAPPORT 03 · RM-108',
    title: 'Rättsmedicinskt utlåtande (Sammanfattning)',
    department: 'Rättsmedicinska avdelningen, Stockholm',
    date: '1986-03-01 kl. 11:00',
    classification: 'Sekretess (anpassad)',
    summary:
      'Undersökningen fastställer exakt hur gärningsmannen agerade vid ögonblicket för skottet. (Anpassad sammanfattning utan otäcka detaljer.)',
    sections: [
      {
        heading: 'Slutsatser om gärningsmannen',
        rows: [
          { label: 'Skjutavstånd', value: 'Nära håll (mindre än 2 meter), avlossat bakifrån' },
          { label: 'Skjuthand', value: 'Högerhänt (stämmer med krutstänk på höger jackärm)' },
          { label: 'Fysisk rörlighet', value: 'Sprang direkt uppför 89 branta trappsteg — kan ej ha skadad eller gipsad fot', highlight: true },
        ],
      },
    ],
  },
  {
    id: 'rep_burglary',
    number: 'RAPPORT 04 · IN-86-0225',
    title: 'Inbrottsrapport & Vapenregister (Hamngatan 12)',
    department: 'Norrmalms Närpolis & Vapenroteln',
    date: '1986-02-26 (kompletterad 1986-03-01)',
    classification: 'Vapenstöld',
    summary:
      'Endast tre dagar före mordet stals en registrerad .357 Magnum från antikhandlaren Greger Bloms butik på Hamngatan 12. Greger vågade först inte berätta om stölden eftersom han glömt slå på larmet.',
    sections: [
      {
        heading: 'Utredningsfynd i butiken',
        rows: [
          { label: 'Stulet vapen', value: '1 st Revolver .357 Magnum + 6 patroner', highlight: true },
          { label: 'Brytmärken på dörren?', value: 'NEJ — dörren låstes upp med en huvudnyckel!', highlight: true },
          { label: 'Vaktbolag på gatan', value: 'Väktarbolaget Nord (nattbevakning Hamngatan)' },
          { label: 'Vaktlista 25 feb natt', value: 'Vaktpass #4 ansvarig för huvudnycklar: Björn Holm', highlight: true },
        ],
      },
    ],
    clueId: 'clue_burglary_key',
    clueButtonLabel: 'Säkra väktarnyckel-spåret i Bevistavlan',
  },
  {
    id: 'rep_alibi',
    number: 'RAPPORT 05 · REG-312',
    title: 'Alibikontroll: Sjukhus, T-bana & Folkbokföring',
    department: 'Spaningsledningens Registergrupp',
    date: '1986-03-01 kl. 14:20',
    classification: 'Registerutdrag',
    summary:
      'Oberoende datorregister från sjukhus, SL Tunnelbanan och Skatteverket som kontrollerar de misstänktas och vittnenas berättelser.',
    sections: [
      {
        heading: 'Verifierade registerutdrag',
        rows: [
          { label: 'Sabbatsbergs Sjukhus (Akuten)', value: 'Greger Blom inskriven 21:05 med bruten fotled. Gipsad, utskriven 01:30.', highlight: true },
          { label: 'SL Spärrlogg Hötorget', value: 'Karin Sjöbergs månadskort #8841 stämplat 23:16 mot Södermalm.', highlight: true },
          { label: 'Skatteverket / Folkbokföring', value: 'Kioskbiträdet Ulla Lindqvist (f. Holm) är SYSTER till Björn Holm!', highlight: true },
        ],
      },
    ],
    clueId: 'clue_greger_hospital',
    clueButtonLabel: 'Säkra sjukhus- och T-banealibin i Bevistavlan',
  },
  {
    id: 'rep_kiosk_gear',
    number: 'RAPPORT 06 · EK-904',
    title: 'Kioskens kassarulle & Väktarbolagets utrustning',
    department: 'Ekobrott & Utrustningskontroll',
    date: '1986-03-01 kl. 16:05',
    classification: 'Avgörande kontroll',
    summary:
      'Polisen hämtade in pappersrullen från kassaapparaten på Nybrokajens Nattkiosk och gick igenom personalens utrustningsskåp hos Väktarbolaget Nord.',
    sections: [
      {
        heading: 'Kassarulle — Nybrokajens Nattkiosk (28 feb)',
        rows: [
          { label: 'Kioskens stängningstid', value: '23:00:00 (kassan låstes för natten kl. 23:02)', highlight: true },
          { label: 'Sista sålda kaffekoppen', value: 'Kl. 22:20 — INTE kl. 23:20 som Ulla påstod!', highlight: true },
        ],
      },
      {
        heading: 'Väktarbolaget Nord — Skåp #4 (Björn Holm)',
        rows: [
          { label: 'Kvitterade vinterskor', value: 'Tretorn Vinter-kängor, STORLEK 44 (han ljög och sa 42!)', highlight: true },
          { label: 'Kvitterad polisradio', value: 'Walkie-talkie inställd på 79.4 MHz — RÖD ANTENNKNOPP SAKNAS!', highlight: true },
        ],
      },
    ],
    clueId: 'clue_kiosk_receipt_sister',
    clueButtonLabel: 'Säkra kassarullen & skokvittot i Bevistavlan',
  },
];

export interface VideoClip {
  id: string;
  title: string;
  cameraLabel: string;
  location: string;
  dateTimeStart: string;
  durationSec: number;
  clueTimestampSec: number;
  clueTimestampLabel: string;
  sceneType: 'atm_sveavagen' | 'super8_grand' | 'street_kungsgatan';
  description: string;
  clueHighlightText: string;
  clueId?: string;
}

export const VIDEO_CLIPS: VideoClip[] = [
  {
    id: 'vid_atm',
    title: 'Filmklipp 1: Bankomatkamera Sveavägen 40',
    cameraLabel: 'KAM-04 · SVEAVÄGEN NORR',
    location: 'Sveavägen 40 (100 m norr om brottsplatsen)',
    dateTimeStart: '23:18:40',
    durationSec: 12,
    clueTimestampSec: 6,
    clueTimestampLabel: '23:18:46',
    sceneType: 'atm_sveavagen',
    description:
      'Grynig svartvit övervakningsfilm. Statsminister Folke Lind och Astrid promenerar söderut. Efter ett par sekunder syns en förföljare längre bak.',
    clueHighlightText:
      'Kl. 23:18:46 höjer mannen i mörkblå täckjacka och keps handen och pratar i en walkie-talkie med röd antennknopp!',
    clueId: 'clue_video_walkie',
  },
  {
    id: 'vid_grand',
    title: 'Filmklipp 2: Turistens Super-8 vid Biograf Grand',
    cameraLabel: 'SUPER-8 · PRIVATFILM',
    location: 'Utanför Biograf Grand, Sveavägen 45',
    dateTimeStart: '23:12:04',
    durationSec: 12,
    clueTimestampSec: 8,
    clueTimestampLabel: '23:12:12',
    sceneType: 'super8_grand',
    description:
      'En turist filmade biokön och neonskylten vid Grand. Kameran råkar svepa förbi telefonkiosken tvärs över gatan.',
    clueHighlightText:
      'Kl. 23:12:12 syns en person i mörkblå täckjacka vid telefonkiosken med tunga Tretorn-kängor (storlek 44) i snöslasket.',
  },
  {
    id: 'vid_kungsgatan',
    title: 'Filmklipp 3: Gatufilm utanför Korvkiosken (Kungsgatan)',
    cameraLabel: 'KAM-11 · KUNGSGATAN',
    location: 'Kungsgatan 28',
    dateTimeStart: '23:22:02',
    durationSec: 12,
    clueTimestampSec: 6,
    clueTimestampLabel: '23:22:08',
    sceneType: 'street_kungsgatan',
    description:
      'Kamera vid banken mitt emot korvkiosken på Kungsgatan, bara en minut efter skottet vid Dekorima.',
    clueHighlightText:
      'Kl. 23:22:08 står skådespelaren Henrik Ek i ljus beige trenchcoat helt lugn i korvkön — han kunde omöjligt ha skjutit kl. 23:21!',
    clueId: 'clue_video_henrik_trench',
  },
];

export interface InterviewClaim {
  id: string;
  quote: string;
  verdict: 'lie' | 'truth_alibi' | 'truth_witness';
  requiredClueIds: string[]; // Any one of these clues unlocks the check
  hintText: string;
  resolutionTitle: string;
  resolutionDetail: string;
}

export interface InterviewPerson {
  id: string;
  name: string;
  role: string;
  age: number;
  kind: 'suspect' | 'witness';
  portraitUrl?: string;
  sketchVariant?: 'ulla' | 'sven' | 'erik';
  coatColor: string;
  shoeSize: string;
  motiveOrContext: string;
  claims: InterviewClaim[];
}

export const INTERVIEWS: InterviewPerson[] = [
  {
    id: 'bjorn_holm',
    name: 'Björn Holm',
    role: 'Misstänkt · F.d. polis / Säkerhetsvakt',
    age: 45,
    kind: 'suspect',
    portraitUrl: bjornPortrait,
    coatColor: 'Påstår bara gul reflexjacka',
    shoeSize: 'Påstår 42 (egentligen 44!)',
    motiveOrContext:
      'Blev avskedad efter en säkerhetskonflikt och skyllde på Statsminister Folke Lind. Jobbar nu på Väktarbolaget Nord.',
    claims: [
      {
        id: 'claim_bjorn_jacket',
        quote:
          '”Jag äger ingen mörkblå täckjacka! På jobbet har jag alltid min gula reflexjacka.”',
        verdict: 'lie',
        requiredClueIds: ['clue_jacket_dump', 'clue_video_walkie'],
        hintText: 'Kolla vad som hittades på David Bagares gata eller i Filmklipp 1!',
        resolutionTitle: 'LÖGN AVSLÖJAD — Mörkblå jacka med vaktlapp',
        resolutionDetail:
          'Den slängda mörkblå täckjackan på David Bagares gata hade krutstänk och en lapp från Väktarbolaget Nord (79.4 MHz)!',
      },
      {
        id: 'claim_bjorn_shoes',
        quote:
          '”Mina fötter är ganska små — jag har skostorlek 42, så avtrycken vid Dekorima kan inte vara mina.”',
        verdict: 'lie',
        requiredClueIds: ['clue_kiosk_receipt_sister'],
        hintText: 'Läs Rapport 06 (Väktarbolagets utrustningslista) för att se hans riktiga skostorlek.',
        resolutionTitle: 'LÖGN AVSLÖJAD — Skostorlek 44',
        resolutionDetail:
          'Utrustningslistan från Väktarbolaget Nord visar att Björn kvitterade ut Tretorn Vinter-kängor i storlek 44!',
      },
      {
        id: 'claim_bjorn_alibi',
        quote:
          '”Kl. 23:20 stod jag borta vid Nybrokajen och köpte en kopp kaffe av Ulla i Nattkiosken.”',
        verdict: 'lie',
        requiredClueIds: ['clue_kiosk_receipt_sister'],
        hintText: 'Kontrollera kassarullen och folkbokföringen i Rapport 05 och 06.',
        resolutionTitle: 'FALSKT ALIBI — Kiosken var stängd!',
        resolutionDetail:
          'Kioskens kassarulle visar att kiosken stängde 23:00 och kaffet såldes kl. 22:20 — och Ulla är dessutom Björns syster!',
      },
    ],
  },
  {
    id: 'henrik_ek',
    name: 'Henrik Ek',
    role: 'Misstänkt · Teaterskådespelare',
    age: 38,
    kind: 'suspect',
    portraitUrl: henrikPortrait,
    coatColor: 'Ljus beige trenchcoat',
    shoeSize: 'Storlek 41',
    motiveOrContext:
      'Var arg för att regeringen drog in pengar till hans teater. Hade på sig en ljus trenchcoat hela kvällen.',
    claims: [
      {
        id: 'claim_henrik_cafe',
        quote:
          '”Jag lovar, jag satt inne på Café Roxy hela kvällen mellan 22:45 och 23:45 och gick aldrig ut!”',
        verdict: 'lie',
        requiredClueIds: ['clue_video_henrik_trench'],
        hintText: 'Titta på Filmklipp 3 från Kungsgatan!',
        resolutionTitle: 'LJÖG OM CAFÉET — MEN BEVISAR HANS OSKULD!',
        resolutionDetail:
          'Henrik smet visst ut (han skämdes för att han gick och köpte nattkorv i smyg), men Filmklipp 3 visar honom på Kungsgatan kl. 23:22:08 — han hann aldrig vara vid Dekorima 23:21!',
      },
    ],
  },
  {
    id: 'karin_sjoberg',
    name: 'Karin Sjöberg',
    role: 'Misstänkt · Kriminaljournalist',
    age: 34,
    kind: 'suspect',
    portraitUrl: karinPortrait,
    coatColor: 'Mörkröd ullkappa',
    shoeSize: 'Storlek 37',
    motiveOrContext:
      'Skrev en mycket kritisk artikel om Folke Lind dagen innan. Sågs utanför Biograf Grand kl. 23:10.',
    claims: [
      {
        id: 'claim_karin_subway',
        quote:
          '”Ja, jag var vid Grand 23:10 för att se om statsministern var där, men 23:16 gick jag ner i tunnelbanan vid Hötorget!”',
        verdict: 'truth_alibi',
        requiredClueIds: ['clue_greger_hospital'],
        hintText: 'Kontrollera SL Tunnelbanans spärrlogg i Rapport 05.',
        resolutionTitle: 'BEKRÄFTAT ALIBI — På tunnelbanan 23:16',
        resolutionDetail:
          'Spärrloggen vid Hötorget visar att Karins kort stämplades 23:16 mot Södermalm, fem minuter före skottet.',
      },
    ],
  },
  {
    id: 'greger_blom',
    name: 'Greger Blom',
    role: 'Misstänkt · Antik- & vapenhandlare',
    age: 57,
    kind: 'suspect',
    portraitUrl: gregerPortrait,
    coatColor: 'Tweedväst & grå rock',
    shoeSize: 'Storlek 43 (gipsad högerfot)',
    motiveOrContext:
      'Ägde en registrerad .357 Magnum på Hamngatan 12. Försökte först dölja att den var borta.',
    claims: [
      {
        id: 'claim_greger_burglary',
        quote:
          '”Min .357 Magnum? Eh... jag bara råkade förlägga den i förrådet, inget inbrott har hänt!”',
        verdict: 'lie',
        requiredClueIds: ['clue_burglary_key'],
        hintText: 'Läs Rapport 04 (Inbrottsrapporten från Hamngatan 12).',
        resolutionTitle: 'LJÖG OM INBROTTET — Stals med väktarnyckel!',
        resolutionDetail:
          'Greger vågade först inte berätta om stölden för att han glömt slå på larmet. Inbrottsrapporten visar att tjuven låste upp med väktarnyckeln som Björn Holm hade!',
      },
      {
        id: 'claim_greger_hospital',
        quote:
          '”Jag kunde omöjligt springa uppför några trappor kl. 23:21 — jag låg på Sabbatsbergs sjukhus med bruten fot!”',
        verdict: 'truth_alibi',
        requiredClueIds: ['clue_greger_hospital'],
        hintText: 'Kontrollera Sabbatsbergs sjukhusjournal i Rapport 05.',
        resolutionTitle: 'BEKRÄFTAT ALIBI — Gipsad på akuten',
        resolutionDetail:
          'Sjukhusjournalen bekräftar att Greger kom in 21:05 med bruten fotled och var kvar till 01:30.',
      },
    ],
  },
  {
    id: 'ulla_lindqvist',
    name: 'Ulla Lindqvist',
    role: 'Vittne · Kioskbiträde på Nybrokajen',
    age: 42,
    kind: 'witness',
    sketchVariant: 'ulla',
    coatColor: 'Kioskuniform',
    shoeSize: '—',
    motiveOrContext:
      'Lämnade in ett skriftligt vittnesmål dagen efter mordet som ger Björn Holm ett perfekt alibi.',
    claims: [
      {
        id: 'claim_ulla_coffee',
        quote:
          '”Jag är helt säker! Björn Holm kom in till mig på Nybrokajen och köpte kaffe prick kl. 23:20!”',
        verdict: 'lie',
        requiredClueIds: ['clue_kiosk_receipt_sister'],
        hintText: 'Läs Rapport 05 (Folkbokföring) och Rapport 06 (Kassarullen)!',
        resolutionTitle: 'LJUGANDE VITTNE — Kiosken stängde 23:00!',
        resolutionDetail:
          'Kassarullen avslöjar att kiosken stängde 23:00 (kaffet köptes 22:20), och Skatteverket visar att Ulla är Björns syster!',
      },
      {
        id: 'claim_ulla_trenchcoat',
        quote:
          '”Dessutom hörde jag att gärningsmannen hade en ljus trenchcoat och sprang ner mot Kungsgatan!”',
        verdict: 'lie',
        requiredClueIds: ['clue_stairs_escape', 'clue_video_walkie'],
        hintText: 'Jämför med spåren i Tunnelgatans trappor och Filmklipp 1.',
        resolutionTitle: 'FALSKT SPÅR — Försökte lura polisen',
        resolutionDetail:
          'Både spåren i snön, Taxi-Sven och Filmklipp 1 visar att gärningsmannen hade mörkblå täckjacka och sprang österut uppför trapporna.',
      },
    ],
  },
  {
    id: 'sven_berg',
    name: 'Sven ”Taxi-Sven” Berg',
    role: 'Vittne · Taxichaufför på Tunnelgatan',
    age: 52,
    kind: 'witness',
    sketchVariant: 'sven',
    coatColor: 'Taxiuniform',
    shoeSize: '—',
    motiveOrContext:
      'Stod parkerad med sin gula taxi på Tunnelgatan och väntade på en körning kl. 23:21.',
    claims: [
      {
        id: 'claim_sven_stairs',
        quote:
          '”Jag såg allt! En man i mörkblå täckjacka stoppade ner en walkie-talkie i fickan och sprang österut uppför trapporna med stora kliv.”',
        verdict: 'truth_witness',
        requiredClueIds: ['clue_antenna_knob', 'clue_stairs_escape', 'clue_video_walkie'],
        hintText: 'Kolla spåren vid Tunnelgatan och Filmklipp 1.',
        resolutionTitle: 'TROVÄRDIGT VITTNE — Bekräftas av spåren',
        resolutionDetail:
          'Stämmer perfekt med den tappade röda antennknoppen, skoavtrycken i storlek 44 uppför trapporna och Filmklipp 1.',
      },
    ],
  },
  {
    id: 'erik_nordin',
    name: 'Erik Nordin',
    role: 'Vittne · Nattvandrare vid Johannes kyrka',
    age: 19,
    kind: 'witness',
    sketchVariant: 'erik',
    coatColor: 'Vinterparkas',
    shoeSize: '—',
    motiveOrContext:
      'Gick kvällspromenad uppe vid Malmskillnadsgatan och David Bagares gata kl. 23:23.',
    claims: [
      {
        id: 'claim_erik_trash',
        quote:
          '”Kl. 23:23 kom en andfådd man springande uppför trapporna. Han slängde sin mörkblå jacka i papperskorgen på David Bagares gata!”',
        verdict: 'truth_witness',
        requiredClueIds: ['clue_jacket_dump'],
        hintText: 'Undersök David Bagares gata på Stockholmskartan!',
        resolutionTitle: 'TROVÄRDIGT VITTNE — Jackan hittades!',
        resolutionDetail:
          'Jackan hittades precis i den papperskorgen, med krutstänk och lappen "79.4 MHz" från Väktarbolaget Nord.',
      },
    ],
  },
];

export interface AccusationQuestion {
  id: string;
  question: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  explanation: string;
}

export const ACCUSATION_QUESTIONS: AccusationQuestion[] = [
  {
    id: 'q_culprit',
    question: '1. Vem är den riktiga gärningsmannen?',
    options: [
      { id: 'bjorn', label: 'Björn Holm (Säkerhetsvakt på Väktarbolaget Nord)' },
      { id: 'henrik', label: 'Henrik Ek (Skådespelare i ljus trenchcoat)' },
      { id: 'greger', label: 'Greger Blom (Antik- och vapenhandlare)' },
      { id: 'karin', label: 'Karin Sjöberg (Kriminaljournalist)' },
    ],
    correctOptionId: 'bjorn',
    explanation:
      'Björn Holm hade motiv, skostorlek 44, mörkblå jacka med krutstänk, polisradion på 79.4 MHz utan röd antennknopp och huvudnyckeln till vapnet.',
  },
  {
    id: 'q_weapon',
    question: '2. Vilket vapen användes och hur fick gärningsmannen tag på det?',
    options: [
      { id: 'w1', label: 'En .357 Magnum som stals från Greger Bloms butik med väktarens huvudnyckel' },
      { id: 'w2', label: 'En gammal teaterpistol som Henrik Ek tog från Café Roxy' },
      { id: 'w3', label: 'Ett tjänstevapen som hittades i en papperskorg vid Hötorget' },
    ],
    correctOptionId: 'w1',
    explanation:
      'SKL fann en .357 Magnum-kula, och Greger Bloms revolver stals 25 feb utan brytmärken — med nyckeln som Björn Holm ansvarade för.',
  },
  {
    id: 'q_route',
    question: '3. Vilken flyktväg tog gärningsmannen direkt efter skottet kl. 23:21?',
    options: [
      { id: 'r1', label: 'Söderut längs Sveavägen till korvkiosken på Kungsgatan' },
      { id: 'r2', label: 'Österut uppför Tunnelgatans 89 trappsteg till David Bagares gata' },
      { id: 'r3', label: 'Västerut genom Adolf Fredriks kyrkogård mot Sabbatsbergs sjukhus' },
    ],
    correctOptionId: 'r2',
    explanation:
      'Spåren i storlek 44, Taxi-Sven och Nattvandraren Erik bekräftar att han sprang uppför trapporna och slängde jackan på David Bagares gata kl. 23:23.',
  },
  {
    id: 'q_liar',
    question: '4. Vilket vittne ljög för att ge mördaren ett falskt alibi — och vad avslöjade lögnen?',
    options: [
      { id: 'l1', label: 'Taxi-Sven ljög om att han såg en walkie-talkie' },
      { id: 'l2', label: 'Ulla Lindqvist ljög om kaffeköpet kl. 23:20 — kiosken stängde 23:00 och hon är Björns syster' },
      { id: 'l3', label: 'Erik Nordin ljög om att någon slängde en jacka i papperskorgen' },
    ],
    correctOptionId: 'l2',
    explanation:
      'Kassarullen bevisade att Nybrokajens kiosk stängde kl. 23:00 (sista kaffet såldes 22:20), och Skatteverket visade att Ulla är Björns syster!',
  },
];
