export type WeekdayId = 'mandag' | 'tisdag' | 'onsdag' | 'torsdag' | 'fredag' | 'lordag';

export interface MathTask {
  id: string;
  dayId: WeekdayId;
  leftAddend: number;
  targetSum: 10;
  answer: number;
  column: 'left' | 'right';
}

export interface WeekdaySheet {
  id: WeekdayId;
  label: string;
  subtitle: string;
  accentHex: string;
  surfaceBg: string;
  borderHex: string;
  mascot: 'bunny' | 'chick' | 'eggs' | 'rabbit';
  tasks: MathTask[];
}

function makeTasks(
  dayId: WeekdayId,
  leftNumbers: number[],
  rightNumbers: number[]
): MathTask[] {
  const left = leftNumbers.map((num, index) => ({
    id: `${dayId}-l-${index}`,
    dayId,
    leftAddend: num,
    targetSum: 10 as const,
    answer: 10 - num,
    column: 'left' as const,
  }));
  const right = rightNumbers.map((num, index) => ({
    id: `${dayId}-r-${index}`,
    dayId,
    leftAddend: num,
    targetSum: 10 as const,
    answer: 10 - num,
    column: 'right' as const,
  }));
  return [...left, ...right];
}

export const WEEKLY_MATH_SHEETS: WeekdaySheet[] = [
  {
    id: 'mandag',
    label: 'Måndag',
    subtitle: 'Träna 10-kompisarna i ordning',
    accentHex: '#65A30D',
    surfaceBg: '#F4F7EA',
    borderHex: '#D9E4BC',
    mascot: 'bunny',
    tasks: makeTasks('mandag', [1, 2, 3, 4, 5, 6, 7], [8, 9, 10, 0]),
  },
  {
    id: 'tisdag',
    label: 'Tisdag',
    subtitle: 'Blandade 10-kompisar',
    accentHex: '#EA580C',
    surfaceBg: '#FDF1EA',
    borderHex: '#F7D4BE',
    mascot: 'eggs',
    tasks: makeTasks('tisdag', [3, 7, 1, 4, 6, 5, 2], [0, 10, 8, 9]),
  },
  {
    id: 'onsdag',
    label: 'Onsdag',
    subtitle: 'Mitt i veckan-träning',
    accentHex: '#D97706',
    surfaceBg: '#FCF5E6',
    borderHex: '#F3DFB5',
    mascot: 'chick',
    tasks: makeTasks('onsdag', [10, 8, 6, 1, 7, 9, 4], [2, 5, 3, 0]),
  },
  {
    id: 'torsdag',
    label: 'Torsdag',
    subtitle: 'Snabba 10-kompisar',
    accentHex: '#DC2626',
    surfaceBg: '#FCEEEE',
    borderHex: '#F5C7C7',
    mascot: 'chick',
    tasks: makeTasks('torsdag', [8, 2, 7, 10, 0, 1, 9], [6, 5, 4, 3]),
  },
  {
    id: 'fredag',
    label: 'Fredag',
    subtitle: 'Fredagens 10-kompisar',
    accentHex: '#7C3AED',
    surfaceBg: '#F3EFFC',
    borderHex: '#D9CCF5',
    mascot: 'rabbit',
    tasks: makeTasks('fredag', [0, 7, 4, 8, 6, 10, 1], [0, 2, 9, 5]),
  },
  {
    id: 'lordag',
    label: 'Lördag valfri',
    subtitle: 'Helgens extra 10-kompisar',
    accentHex: '#0284C7',
    surfaceBg: '#ECF6FC',
    borderHex: '#BFE2F5',
    mascot: 'rabbit',
    tasks: makeTasks('lordag', [10, 2, 6, 3, 8, 0, 5], [1, 4, 7, 9]),
  },
];

export type PetShopItemId =
  | 'badanka'
  | 'jordgubbsschampo'
  | 'blarosett'
  | 'stjarnhalsband'
  | 'pipboll'
  | 'morotsleksak'
  | 'hundkex'
  | 'kungakrona';

export interface PetShopItem {
  id: PetShopItemId;
  name: string;
  category: 'Bad' | 'Pynt' | 'Leksak' | 'Godis';
  priceCoins: number;
  description: string;
  effectText: string;
  accentColor: string;
}

export const PET_SHOP_ITEMS: PetShopItem[] = [
  {
    id: 'badanka',
    name: 'Gul Badanka',
    category: 'Bad',
    priceCoins: 6,
    description: 'En glad liten badanka som guppar i badkaret bredvid hunden.',
    effectText: 'Simmar med i badkaret',
    accentColor: '#F59E0B',
  },
  {
    id: 'jordgubbsschampo',
    name: 'Jordgubbsschampo',
    category: 'Bad',
    priceCoins: 8,
    description: 'Luktar sött av sommarjordgubbar och gör rosa såpbubblor.',
    effectText: 'Ger rosa & lila såpbubblor',
    accentColor: '#EC4899',
  },
  {
    id: 'pipboll',
    name: 'Blå Pipboll',
    category: 'Leksak',
    priceCoins: 10,
    description: 'En studsig blå boll att leka med när badet är klart.',
    effectText: 'Ligger bredvid hunden i scenen',
    accentColor: '#0284C7',
  },
  {
    id: 'morotsleksak',
    name: 'Mjuk Morot',
    category: 'Leksak',
    priceCoins: 10,
    description: 'En gosig tygmorot som hunden älskar att bära runt på.',
    effectText: 'Syns i hundens lekhörna',
    accentColor: '#EA580C',
  },
  {
    id: 'blarosett',
    name: 'Himmelblå Rosett',
    category: 'Pynt',
    priceCoins: 10,
    description: 'En fin blå rosett som sitter jättefint vid örat efter badet.',
    effectText: 'Kan sättas på hunden',
    accentColor: '#0EA5E9',
  },
  {
    id: 'stjarnhalsband',
    name: 'Stjärnhalsband',
    category: 'Pynt',
    priceCoins: 12,
    description: 'Ett mjukt rött halsband med en glänsande guldbricka.',
    effectText: 'Kan sättas på hunden',
    accentColor: '#DC2626',
  },
  {
    id: 'hundkex',
    name: 'Krispiga Hundkex',
    category: 'Godis',
    priceCoins: 8,
    description: 'Ett gäng knapriga kex att ge som belöning när pälsen är ren.',
    effectText: 'Ger hunden extra hjärtan',
    accentColor: '#B45309',
  },
  {
    id: 'kungakrona',
    name: 'Liten Guldkrona',
    category: 'Pynt',
    priceCoins: 15,
    description: 'För världens sötaste nybadade hund!',
    effectText: 'Kan sättas på hunden',
    accentColor: '#CA8A04',
  },
];

export type BathStage = 'dirty' | 'wet' | 'soapy' | 'rinsed' | 'dried' | 'finished';

export type BathTool = 'shower' | 'shampoo' | 'rinse' | 'towel' | 'brush';

export interface BathStepMeta {
  tool: BathTool;
  stepNumber: number;
  label: string;
  instruction: string;
  targetStage: BathStage;
}

export const BATH_STEPS: BathStepMeta[] = [
  {
    tool: 'shower',
    stepNumber: 1,
    label: 'Blöt pälsen',
    instruction: 'Klicka eller gnugga med duschen över hunden så pälsen blir blöt.',
    targetStage: 'wet',
  },
  {
    tool: 'shampoo',
    stepNumber: 2,
    label: 'Tvåla in',
    instruction: 'Gnugga in schampot över hunden tills massor av bubblor kommer fram!',
    targetStage: 'soapy',
  },
  {
    tool: 'rinse',
    stepNumber: 3,
    label: 'Skölj rent',
    instruction: 'Skölj bort allt skum med varmt vatten så strösslet och smutsen försvinner.',
    targetStage: 'rinsed',
  },
  {
    tool: 'towel',
    stepNumber: 4,
    label: 'Torka torr',
    instruction: 'Gnugga med den mjuka handduken så hunden skakar sig torr.',
    targetStage: 'dried',
  },
  {
    tool: 'brush',
    stepNumber: 5,
    label: 'Borsta fluffig',
    instruction: 'Borsta pälsen så den blir silkeslen och fluffig!',
    targetStage: 'finished',
  },
];

export type HouseRoomId = 'vardagsrum' | 'kok' | 'badrum' | 'skrivbord' | 'tradgard';

export interface SimsNeeds {
  energy: number;
  hunger: number;
  hygiene: number;
  fun: number;
  teamBond: number;
}

export interface HouseStation {
  id: HouseRoomId;
  name: string;
  actionLabel: string;
  coopActionLabel: string;
  description: string;
  xPct: number;
  yPct: number;
  girlTargetX: number;
  girlTargetY: number;
  dogTargetX: number;
  dogTargetY: number;
  thoughtEmoji: string;
}

export const HOUSE_STATIONS: HouseStation[] = [
  {
    id: 'vardagsrum',
    name: 'Vardagsrummet',
    actionLabel: 'Vila i soffan',
    coopActionLabel: 'Lek & gör trick ihop',
    description: 'Mys i soffan eller öva roliga hundtrick med bollen och moroten.',
    xPct: 22,
    yPct: 58,
    girlTargetX: 18,
    girlTargetY: 64,
    dogTargetX: 28,
    dogTargetY: 67,
    thoughtEmoji: '⚽',
  },
  {
    id: 'kok',
    name: 'Köket',
    actionLabel: 'Ät mellis',
    coopActionLabel: 'Baka hundkex ihop',
    description: 'Fyll på energi och hunger med smörgås och krispiga hundkex!',
    xPct: 50,
    yPct: 56,
    girlTargetX: 46,
    girlTargetY: 62,
    dogTargetX: 55,
    dogTargetY: 66,
    thoughtEmoji: '🦴',
  },
  {
    id: 'badrum',
    name: 'Badrummet',
    actionLabel: 'Öppna stora badet',
    coopActionLabel: 'Bada hunden ihop',
    description: 'Tvåla in, blås bubblor och borsta pälsen skinande ren.',
    xPct: 79,
    yPct: 54,
    girlTargetX: 74,
    girlTargetY: 61,
    dogTargetX: 83,
    dogTargetY: 64,
    thoughtEmoji: '🫧',
  },
  {
    id: 'skrivbord',
    name: 'Läxhörnan',
    actionLabel: 'Öva mattebladet',
    coopActionLabel: 'Lös 10-kompisar ihop',
    description: 'Sätt er vid skrivbordet och räkna veckans 10-kompisar tillsammans!',
    xPct: 33,
    yPct: 28,
    girlTargetX: 29,
    girlTargetY: 34,
    dogTargetX: 39,
    dogTargetY: 37,
    thoughtEmoji: '🔟',
  },
  {
    id: 'tradgard',
    name: 'Trädgården',
    actionLabel: 'Busa på gräset',
    coopActionLabel: 'Leta skatt ihop',
    description: 'Hunden nosar upp gömda mynt i gräset medan ni gräver tillsammans!',
    xPct: 76,
    yPct: 26,
    girlTargetX: 70,
    girlTargetY: 32,
    dogTargetX: 81,
    dogTargetY: 35,
    thoughtEmoji: '🐾',
  },
];

export interface CoopWant {
  id: string;
  title: string;
  roomId: HouseRoomId;
  rewardCoins: number;
  rewardBond: number;
  description: string;
}

export const COOP_WANTS: CoopWant[] = [
  {
    id: 'want-dig',
    title: 'Nosa upp skatt i trädgården',
    roomId: 'tradgard',
    rewardCoins: 6,
    rewardBond: 15,
    description: 'Gå till Trädgården och klicka på "Leta skatt ihop".',
  },
  {
    id: 'want-bath',
    title: 'Bada bort leran tillsammans',
    roomId: 'badrum',
    rewardCoins: 10,
    rewardBond: 20,
    description: 'Gör klart ett helt bad i Badrummet.',
  },
  {
    id: 'want-tricks',
    title: 'Gör trickshow i vardagsrummet',
    roomId: 'vardagsrum',
    rewardCoins: 4,
    rewardBond: 15,
    description: 'Gå till Vardagsrummet och träna snurr & voff ihop.',
  },
  {
    id: 'want-bake',
    title: 'Baka hundkex i köket',
    roomId: 'kok',
    rewardCoins: 4,
    rewardBond: 12,
    description: 'Laga mat och dela på ett kex i Köket.',
  },
  {
    id: 'want-math',
    title: 'Räkna 10-kompisar vid skrivbordet',
    roomId: 'skrivbord',
    rewardCoins: 5,
    rewardBond: 15,
    description: 'Lös en 10-kompis i Läxhörnan eller på mattebladet.',
  },
];

export function getCareerTitle(xp: number): { level: number; title: string; nextXp: number } {
  if (xp < 30) return { level: 1, title: 'Nybörjar-kompisar', nextXp: 30 };
  if (xp < 70) return { level: 2, title: 'Kvarterets Skattletare', nextXp: 70 };
  if (xp < 120) return { level: 3, title: 'Hundsalongens Stjärnor', nextXp: 120 };
  if (xp < 180) return { level: 4, title: 'Matte-detektiver', nextXp: 180 };
  return { level: 5, title: 'Bästa Superteamet', nextXp: 250 };
}

