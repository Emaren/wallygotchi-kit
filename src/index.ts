export type WallyPresence = "off" | "subtle" | "on";

export type WalletSkinId =
  | "sleek-black"
  | "forged-steel"
  | "casino-neon"
  | "pixel-egg"
  | "aurora-ledger"
  | "parchment-gold"
  | "ocean-arcade";

export type SkinTokens = {
  surface: string;
  surfaceAlt: string;
  border: string;
  accent: string;
  accentSoft: string;
  text: string;
  muted: string;
  glow: string;
  gradientA: string;
  gradientB: string;
};

export type WalletSkin = {
  id: WalletSkinId;
  name: string;
  tagline: string;
  mood: string;
  description: string;
  tokens: SkinTokens;
};

export const SKIN_PACKS: WalletSkin[] = [
  {
    id: "sleek-black",
    name: "Sleek Black",
    tagline: "Quiet power.",
    mood: "Minimal",
    description: "Low-noise interface for serious wallet moments.",
    tokens: {
      surface: "#141414",
      surfaceAlt: "#1d1d1d",
      border: "#333333",
      accent: "#f7c35f",
      accentSoft: "rgba(247, 195, 95, 0.2)",
      text: "#f2f0eb",
      muted: "#a6a19a",
      glow: "rgba(247, 195, 95, 0.35)",
      gradientA: "#1a1a1a",
      gradientB: "#101010"
    }
  },
  {
    id: "forged-steel",
    name: "Forged",
    tagline: "Rugged premium.",
    mood: "Industrial",
    description: "Matte metal shell with heat-line highlights.",
    tokens: {
      surface: "#242e36",
      surfaceAlt: "#2f3b45",
      border: "#5b6b79",
      accent: "#d9923b",
      accentSoft: "rgba(217, 146, 59, 0.2)",
      text: "#f3efe6",
      muted: "#c6bda9",
      glow: "rgba(217, 146, 59, 0.3)",
      gradientA: "#314150",
      gradientB: "#1d252c"
    }
  },
  {
    id: "casino-neon",
    name: "Casino",
    tagline: "Dopamine glossy.",
    mood: "Energetic",
    description: "High-contrast stage style for reward-heavy demos.",
    tokens: {
      surface: "#0c1f24",
      surfaceAlt: "#102f36",
      border: "#1f5d6b",
      accent: "#f4c430",
      accentSoft: "rgba(244, 196, 48, 0.2)",
      text: "#ebf6f9",
      muted: "#9fc5cd",
      glow: "rgba(54, 214, 209, 0.35)",
      gradientA: "#134a57",
      gradientB: "#0a2229"
    }
  },
  {
    id: "pixel-egg",
    name: "Pixel Egg",
    tagline: "Full Wallygotchi.",
    mood: "Playful",
    description: "Collector-style frame with pixel energy and warmth.",
    tokens: {
      surface: "#2a2748",
      surfaceAlt: "#34315d",
      border: "#5f5a9b",
      accent: "#ffb347",
      accentSoft: "rgba(255, 179, 71, 0.22)",
      text: "#faf7ff",
      muted: "#cbc2e8",
      glow: "rgba(255, 179, 71, 0.35)",
      gradientA: "#4c4780",
      gradientB: "#2a2748"
    }
  },
  {
    id: "aurora-ledger",
    name: "Aurora Ledger",
    tagline: "Cold clarity.",
    mood: "Technical",
    description: "Clean diagnostic look with emerald edge lighting.",
    tokens: {
      surface: "#122126",
      surfaceAlt: "#1a3138",
      border: "#2f616c",
      accent: "#6de1c2",
      accentSoft: "rgba(109, 225, 194, 0.2)",
      text: "#ecf8f6",
      muted: "#9bc8c0",
      glow: "rgba(109, 225, 194, 0.28)",
      gradientA: "#25525c",
      gradientB: "#122126"
    }
  },
  {
    id: "parchment-gold",
    name: "Parchment Gold",
    tagline: "Heritage luxury.",
    mood: "Classic",
    description: "Warm paper, brass edges, and old-bank confidence.",
    tokens: {
      surface: "#f0e5cf",
      surfaceAlt: "#e8d8bc",
      border: "#b18a4d",
      accent: "#845722",
      accentSoft: "rgba(132, 87, 34, 0.17)",
      text: "#2f2413",
      muted: "#6d5330",
      glow: "rgba(177, 138, 77, 0.26)",
      gradientA: "#e5cfa9",
      gradientB: "#f4e8d4"
    }
  },
  {
    id: "ocean-arcade",
    name: "Ocean Arcade",
    tagline: "Playful depth.",
    mood: "Adventure",
    description: "Blue-water palette with rounded toy-like energy.",
    tokens: {
      surface: "#123451",
      surfaceAlt: "#1a4b73",
      border: "#2d739f",
      accent: "#ffcc5c",
      accentSoft: "rgba(255, 204, 92, 0.2)",
      text: "#eef8ff",
      muted: "#afcadf",
      glow: "rgba(82, 189, 255, 0.32)",
      gradientA: "#1f5f90",
      gradientB: "#112e47"
    }
  }
];

export const DEFAULT_SKIN_ID: WalletSkinId = "sleek-black";
export const DEFAULT_PRESENCE: WallyPresence = "subtle";

export function getSkinById(skinId: string | null | undefined): WalletSkin {
  if (!skinId) {
    return SKIN_PACKS[0];
  }

  return SKIN_PACKS.find((skin) => skin.id === skinId) ?? SKIN_PACKS[0];
}

export function isSkinId(value: string): value is WalletSkinId {
  return SKIN_PACKS.some((skin) => skin.id === value);
}
