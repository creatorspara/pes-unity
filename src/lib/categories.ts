import type { GameEdition, NormalizedCategorySlug } from "@/types/content";

export interface CategoryDefinition {
  slug: NormalizedCategorySlug;
  name: string;
  description: string;
  shortLabel: string;
}

export const NORMALIZED_CATEGORIES: CategoryDefinition[] = [
  {
    slug: "stadiums",
    name: "Stadiums",
    shortLabel: "Stadiums",
    description:
      "Custom stadium packs, stadium server repacks, exterior views, turf, pressrooms, and tunnel upgrades.",
  },
  {
    slug: "tools-and-sider",
    name: "Tools & Sider",
    shortLabel: "Tools",
    description:
      "Gameplay selectors, face ID changers, option file changers, Sider GUI modules, and patch utilities.",
  },
  {
    slug: "patches-and-mod-packs",
    name: "Patches & Mod Packs",
    shortLabel: "Mod Packs",
    description:
      "All-in-one season packs, Next-Gen league mod packs, legends packs, and full sider setups.",
  },
  {
    slug: "kits",
    name: "Kits",
    shortLabel: "Kits",
    description:
      "Club and national team kitpacks, tight kit body mods, fonts, and season uniform updates.",
  },
  {
    slug: "faces-and-tattoos",
    name: "Faces & Tattoos",
    shortLabel: "Faces",
    description:
      "Player facepacks, manager faces, and realistic player tattoo packs converted across PES editions.",
  },
  {
    slug: "scoreboards-and-menus",
    name: "Scoreboards & Menus",
    shortLabel: "Scoreboards",
    description:
      "Broadcast scoreboards, substitution boards, graphic menus, league entrances, and gate mods.",
  },
  {
    slug: "graphics-and-adboards",
    name: "Graphics & Adboards",
    shortLabel: "Graphics",
    description:
      "Visual enhancers, animated adboards, glossy club logos, pitch logos, match balls, tifos, and smoke mods.",
  },
  {
    slug: "tutorials",
    name: "Tutorials",
    shortLabel: "Tutorials",
    description:
      "Step-by-step installation guides, Sider CPK usage walkthroughs, and tifo creation tutorials.",
  },
  {
    slug: "audio-and-soundtracks",
    name: "Audio & Soundtracks",
    shortLabel: "Soundtracks",
    description:
      "Custom soundtrack packs and in-game menu audio compilations.",
  },
  {
    slug: "announcements",
    name: "Community & Announcements",
    shortLabel: "Updates",
    description:
      "PES Unity platform updates, logo inaugurations, test logs, and community announcements.",
  },
];

export const GAME_EDITIONS: { slug: string; name: GameEdition; description: string }[] = [
  {
    slug: "pes-2017",
    name: "PES 2017",
    description: "Mods, stadium packs, tools, kits, and tutorials built for Pro Evolution Soccer 2017.",
  },
  {
    slug: "pes-2018",
    name: "PES 2018",
    description: "Facepacks, kitpacks, and broadcast scoreboards for Pro Evolution Soccer 2018.",
  },
  {
    slug: "pes-2020",
    name: "PES 2020",
    description: "Kitpacks and visual mods compatible with eFootball PES 2020.",
  },
  {
    slug: "pes-2021",
    name: "PES 2021",
    description: "Legends packs, adboards, and season updates compatible with eFootball PES 2021.",
  },
  {
    slug: "efootball",
    name: "eFootball",
    description: "Unofficial PES 2022 / eFootball inspired adboards and modern visual conversions.",
  },
];

export function slugifyLabel(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getNormalizedCategoryDef(slug: string): CategoryDefinition | undefined {
  return NORMALIZED_CATEGORIES.find((c) => c.slug === slug);
}

export function classifyPost(params: {
  title: string;
  bodyText: string;
  originalLabels: string[];
}): {
  gameEdition: GameEdition;
  primaryCategorySlug: NormalizedCategorySlug;
  primaryCategory: string;
  categories: NormalizedCategorySlug[];
} {
  const combined = `${params.title} ${params.originalLabels.join(" ")} ${params.bodyText.slice(0, 600)}`.toLowerCase();
  const labelsLower = params.originalLabels.map((l) => l.toLowerCase());

  // Determine Game Edition
  let gameEdition: GameEdition = "General";
  if (labelsLower.some((l) => l.includes("pes 2017")) || /\bpes\s*2017\b/.test(params.title.toLowerCase())) {
    gameEdition = "PES 2017";
  } else if (labelsLower.some((l) => l.includes("pes 2018")) || /\bpes\s*2018\b/.test(params.title.toLowerCase())) {
    gameEdition = "PES 2018";
  } else if (labelsLower.some((l) => l.includes("pes 2020")) || /\bpes\s*2020\b/.test(params.title.toLowerCase())) {
    gameEdition = "PES 2020";
  } else if (/\befootball\b|\bpes\s*2022\b/.test(params.title.toLowerCase())) {
    gameEdition = "eFootball";
  } else if (/\bpes\s*2021\b|\bpes\s*21\b/.test(params.title.toLowerCase())) {
    gameEdition = "PES 2021";
  } else if (/\bpes\s*2017\b/.test(combined)) {
    gameEdition = "PES 2017";
  } else if (/\bpes\s*2018\b/.test(combined)) {
    gameEdition = "PES 2018";
  } else if (/\bpes\s*2021\b/.test(combined)) {
    gameEdition = "PES 2021";
  }

  // Determine normalized categories
  const matched = new Set<NormalizedCategorySlug>();
  const t = params.title.toLowerCase();

  if (
    labelsLower.includes("tutorial") ||
    /\bhow to\b|\btutorial\b/.test(t)
  ) {
    matched.add("tutorials");
  }
  if (
    labelsLower.includes("tools") ||
    /\bselector\b|\bchanger\b|\btool\b|\btools\b|\bgui for sider\b|\benabler\b|\bforce close\b/.test(t)
  ) {
    matched.add("tools-and-sider");
  }
  if (
    labelsLower.some((l) => l.includes("stadium")) ||
    /\bstadium\b|\bestadio\b|\bemirates\b|\bkonami stadium\b|\bpress\s*room\b|\bpressroom\b/.test(t)
  ) {
    matched.add("stadiums");
  }
  if (
    labelsLower.some((l) => l.includes("kit")) ||
    /\bkitpack\b|\bkit\b|\bbody mod\b/.test(t)
  ) {
    matched.add("kits");
  }
  if (
    labelsLower.some((l) => l.includes("face") || l.includes("tattoo")) ||
    /\bfacepack\b|\btattoopack\b|\blegends pack\b/.test(t)
  ) {
    matched.add("faces-and-tattoos");
  }
  if (
    labelsLower.some((l) => l.includes("scoreboard") || l.includes("menu")) ||
    /\bscoreboard\b|\bsb\b|\bsubstitution board\b|\bgraphic menu\b|\bgate\b|\btunnel/.test(t)
  ) {
    matched.add("scoreboards-and-menus");
  }
  if (
    /\bsound\s*track\b|\bsoundtrack\b/.test(t)
  ) {
    matched.add("audio-and-soundtracks");
  }
  if (
    /\badboard\b|\benhancer\b|\bglossy logo\b|\blogo on pitch\b|\btifo\b|\bsmoke\s*bomb\b|\bball pack\b/.test(t)
  ) {
    matched.add("graphics-and-adboards");
  }
  if (
    /\bmod pack\b|\bsider season\b|\bsuper fix\b|\bspecial edition\b/.test(t)
  ) {
    matched.add("patches-and-mod-packs");
  }
  if (
    /\bshortner\b|\blowest rate\b|\binaguration\b|\btest\s+log\b/.test(t)
  ) {
    matched.add("announcements");
  }

  // Fallback inference from body if title was generic/empty
  if (matched.size === 0) {
    if (/\bstadium\b/.test(combined)) matched.add("stadiums");
    else if (/\bsider\b|\btool\b/.test(combined)) matched.add("tools-and-sider");
    else matched.add("patches-and-mod-packs");
  }

  const priorityOrder: NormalizedCategorySlug[] = [
    "tutorials",
    "tools-and-sider",
    "patches-and-mod-packs",
    "stadiums",
    "kits",
    "faces-and-tattoos",
    "scoreboards-and-menus",
    "audio-and-soundtracks",
    "graphics-and-adboards",
    "announcements",
  ];

  const ordered = priorityOrder.filter((slug) => matched.has(slug));
  const primaryCategorySlug = ordered[0] ?? "patches-and-mod-packs";
  const primaryDef = getNormalizedCategoryDef(primaryCategorySlug);

  return {
    gameEdition,
    primaryCategorySlug,
    primaryCategory: primaryDef?.name ?? "Patches & Mod Packs",
    categories: ordered,
  };
}
