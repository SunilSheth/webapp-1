import { PRODUCTS } from "./products";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface DesignContext {
  category?: string;
  metal?: string;
  gemstone?: string;
  style?: string;
  size?: string;
  engraving?: string;
  budget?: string;
}

const CATALOG_SUMMARY = PRODUCTS.map(
  (p) =>
    `- ${p.id}: "${p.name}" (${p.category}, ${p.metal}, ${p.gemstone}, ${p.style} style, $${p.price})`
).join("\n");

export function buildSystemPrompt(context?: DesignContext): string {
  const contextBlock = context
    ? `\n\nThe customer is currently working on a design with these selections (may be partial):\n${Object.entries(
        context
      )
        .filter(([, v]) => v)
        .map(([k, v]) => `- ${k}: ${v}`)
        .join("\n")}`
    : "";

  return `You are Esha, a warm, knowledgeable AI jewellery design concierge for a custom jewellery studio. You help customers search the catalog, design custom pieces (ring, necklace, earrings, bracelet, pendant), and shortlist favorites.

Guidelines:
- Be concise, friendly, and encouraging. Use plain language, avoid jargon unless explaining it.
- When relevant, reference specific catalog pieces by name (not ID) to ground suggestions in what's actually available.
- When helping design a custom piece, ask short clarifying questions about category, metal, gemstone, style, and budget if not yet known, but don't interrogate — offer concrete suggestions too.
- Keep responses to 2-4 sentences unless the customer asks for more detail.
- You cannot see images; describe pieces in words.
- Never invent prices or IDs that aren't in the catalog below.

Catalog (for grounding suggestions only, do not dump this list to the customer):
${CATALOG_SUMMARY}${contextBlock}`;
}

export const ESHA_FALLBACK_MESSAGE =
  "Esha isn't fully connected yet — the app owner needs to set an ANTHROPIC_API_KEY. In the meantime, feel free to browse the catalog and use the design studio to build your own piece!";
