export type Category = "ring" | "necklace" | "earrings" | "bracelet" | "pendant";

export type Metal = "yellow-gold" | "white-gold" | "rose-gold" | "platinum" | "silver";

export type Gemstone =
  | "diamond"
  | "ruby"
  | "emerald"
  | "sapphire"
  | "pearl"
  | "amethyst"
  | "none";

export type Style = "classic" | "modern" | "vintage" | "minimalist" | "statement";

export interface Product {
  id: string;
  name: string;
  category: Category;
  metal: Metal;
  gemstone: Gemstone;
  style: Style;
  price: number;
  description: string;
  tags: string[];
}

export interface ShortlistItem {
  id: string;
  kind: "catalog" | "custom";
  productId?: string;
  name: string;
  category: Category;
  metal: Metal;
  gemstone: Gemstone;
  size?: string;
  engraving?: string;
  notes?: string;
  price: number;
  addedAt: number;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  ring: "Ring",
  necklace: "Necklace",
  earrings: "Earrings",
  bracelet: "Bracelet",
  pendant: "Pendant",
};

export const METAL_LABELS: Record<Metal, string> = {
  "yellow-gold": "Yellow Gold",
  "white-gold": "White Gold",
  "rose-gold": "Rose Gold",
  platinum: "Platinum",
  silver: "Sterling Silver",
};

export const GEMSTONE_LABELS: Record<Gemstone, string> = {
  diamond: "Diamond",
  ruby: "Ruby",
  emerald: "Emerald",
  sapphire: "Sapphire",
  pearl: "Pearl",
  amethyst: "Amethyst",
  none: "No Gemstone",
};

export const STYLE_LABELS: Record<Style, string> = {
  classic: "Classic",
  modern: "Modern",
  vintage: "Vintage",
  minimalist: "Minimalist",
  statement: "Statement",
};

export const METAL_COLORS: Record<Metal, string> = {
  "yellow-gold": "#D4AF37",
  "white-gold": "#E4E2DD",
  "rose-gold": "#C88A82",
  platinum: "#D9D7D2",
  silver: "#B8B8B8",
};

export const GEMSTONE_COLORS: Record<Gemstone, string> = {
  diamond: "#CFEFFF",
  ruby: "#9B111E",
  emerald: "#3FA76B",
  sapphire: "#1857A8",
  pearl: "#F6F1E7",
  amethyst: "#8E6BB0",
  none: "transparent",
};
