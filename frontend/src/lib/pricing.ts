import { Category, Gemstone, Metal } from "./types";

const BASE_PRICE: Record<Category, number> = {
  ring: 800,
  necklace: 600,
  earrings: 500,
  bracelet: 700,
  pendant: 400,
};

const METAL_PREMIUM: Record<Metal, number> = {
  "yellow-gold": 0,
  "white-gold": 100,
  "rose-gold": 100,
  platinum: 600,
  silver: -300,
};

const GEMSTONE_PREMIUM: Record<Gemstone, number> = {
  diamond: 1200,
  ruby: 700,
  emerald: 650,
  sapphire: 600,
  pearl: 150,
  amethyst: 200,
  none: 0,
};

export function estimatePrice(category: Category, metal: Metal, gemstone: Gemstone) {
  const total = BASE_PRICE[category] + METAL_PREMIUM[metal] + GEMSTONE_PREMIUM[gemstone];
  return Math.max(150, Math.round(total / 10) * 10);
}
