export const profile = {
  name: "Salahdine Parnasse",
  nickname: "Salahdine Parnasse",
  signature: "Le Prodige",
  tagline: "Double champion KSW. Plus jeune double champion de l'histoire du KSW.",
  birthDate: "1997-12-04",
  birthPlace: "Aubervilliers, Seine-Saint-Denis",
  birthYear: 1997,
  city: "Aubervilliers, France",
  origin: "Né à Aubervilliers d'un père guadeloupéen et d'une mère marocaine.",
  nationality: "Française et marocaine",
  disciplines: ["MMA", "Boxe anglaise"],
  weightClass: "Poids légers (-70 kg) · Poids plumes (-66 kg)",
  height: "1,79 m",
  reach: "1,86 m",
  stance: "Orthodoxe",
  team: "Atch Academy (MMA) · BAM L'Héritage (boxe)",
};

export const socials = {
  instagram: { handle: "salahdineparnasse", url: "https://www.instagram.com/salahdineparnasse/" },
  tiktok: { handle: "salahdineparnasse", url: "https://www.tiktok.com/@salahdineparnasse" },
  twitter: { handle: "SalahdineP", url: "https://x.com/SalahdineP" },
};

export type Fight = {
  date: string;
  opponent: string;
  event: string;
  venue?: string;
  result: "W" | "L" | "D" | "NC";
  method?: string;
  round?: number;
  time?: string;
  discipline?: "MMA" | "Boxe";
  isAmateur?: boolean;
  videoUrl?: string;
  note?: string;
};

// Palmarès MMA — combats vérifiés via Wikipedia, KSW, danslacage et presse spécialisée.
// Le record total pro est de 22 V – 2 D ; cette liste reprend les combats les plus marquants.
export const fights: Fight[] = [
  {
    date: "2026-01-17",
    opponent: "Marcin Held",
    event: "KSW 114",
    venue: "Radom, Pologne",
    result: "W",
    discipline: "MMA",
    note: "Dernière apparition KSW avant la signature avec Most Valuable Promotions.",
  },
  {
    date: "2025-05-10",
    opponent: "Marian Ziółkowski",
    event: "KSW 106",
    venue: "Lyon, France",
    result: "W",
    discipline: "MMA",
    note: "Combat à domicile : première grande date KSW en France pour Parnasse.",
  },
  {
    date: "2024-12-20",
    opponent: "Wilson Varela",
    event: "KSW 101",
    venue: "Paris La Défense Arena, Nanterre",
    result: "W",
    discipline: "MMA",
  },
  {
    date: "2023-09-30",
    opponent: "Roman Szymański",
    event: "KSW 87 — Titre Poids Légers",
    venue: "Gdańsk, Pologne",
    result: "W",
    discipline: "MMA",
    note: "Conquête du titre Lightweight : à 25 ans, Parnasse devient le plus jeune double champion de l'histoire du KSW (poids plumes + poids légers).",
  },
  {
    date: "2021-12-18",
    opponent: "Filip Pejić",
    event: "KSW 65 — Reconquête titre Featherweight",
    venue: "Łódź, Pologne",
    result: "W",
    discipline: "MMA",
    note: "Reprise de la ceinture KSW Featherweight (2ᵉ règne) : 3ᵉ double champion de l'histoire du KSW.",
  },
  {
    date: "2019-04-27",
    opponent: "Daniel Torres",
    event: "KSW 49 — Titre intérimaire Featherweight",
    venue: "Łódź, Pologne",
    result: "W",
    method: "TKO",
    discipline: "MMA",
    note: "Premier titre KSW à 21 ans : ceinture intérimaire des poids plumes.",
  },
  {
    date: "2017-12-23",
    opponent: "Łukasz Rajewski",
    event: "KSW 41 — Debut KSW",
    venue: "Wrocław, Pologne",
    result: "W",
    method: "Décision unanime",
    discipline: "MMA",
    note: "Début KSW à 20 ans, après 11 combats pros invaincus (10 V – 1 N).",
  },
  {
    date: "2015-06-20",
    opponent: "Jordan Berger",
    event: "Premier combat professionnel",
    venue: "France",
    result: "W",
    method: "Soumission (arm-triangle choke)",
    discipline: "MMA",
    note: "Premier combat pro à 17 ans, après une carrière amateur invaincue couronnée par Road to the Contenders à 15 ans.",
  },
];

export type UpcomingFight = {
  date: string;
  opponent: string;
  event: string;
  venue: string;
  ticketsUrl?: string;
};

// Le combat MVP du 16 mai 2026 est le prochain rendez-vous officiel — diffusion Netflix.
export const upcomingFights: UpcomingFight[] = [
  {
    date: "2026-05-16",
    opponent: "Kenneth Cross",
    event: "Most Valuable Promotions — Diffusion Netflix",
    venue: "États-Unis",
  },
];

export const record = {
  pro: { w: 22, l: 2, d: 0, finishRate: "Sur 22 victoires : 7 KO/TKO et 7 soumissions" },
  boxe: { titles: 0, w: 1, l: 0, d: 0, label: "1 combat pro · 1 KO (vs Franck Petitjean, oct. 2025)" },
};

// Palmarès boxe anglaise — début professionnel récent.
export const boxeFights: Fight[] = [
  {
    date: "2025-10-04",
    opponent: "Franck Petitjean",
    event: "Soirée Monny vs. Brugiroux — début pro boxe",
    venue: "Paris XVIIIᵉ",
    result: "W",
    method: "KO",
    round: 2,
    discipline: "Boxe",
    note: "Premier combat pro de boxe anglaise face à l'ancien champion d'Europe EBU des super-légers Franck Petitjean.",
  },
];
