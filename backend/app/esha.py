from .models import DesignContext, Product

ESHA_FALLBACK_MESSAGE = (
    "Esha isn't fully connected yet — the app owner needs to set the "
    "AZURE_OPENAI_ENDPOINT, AZURE_OPENAI_API_KEY, and AZURE_OPENAI_DEPLOYMENT "
    "environment variables. In the meantime, feel free to browse the catalog "
    "and use the design studio to build your own piece!"
)


def build_catalog_summary(products: list[Product]) -> str:
    return "\n".join(
        f"- {p.id}: \"{p.name}\" ({p.category}, {p.metal}, {p.gemstone}, "
        f"{p.style} style, ${p.price:,.0f})"
        for p in products
    )


def build_system_prompt(products: list[Product], context: DesignContext | None) -> str:
    context_block = ""
    if context:
        fields = [(k, v) for k, v in context.model_dump().items() if v]
        if fields:
            lines = "\n".join(f"- {k}: {v}" for k, v in fields)
            context_block = (
                "\n\nThe customer is currently working on a design with these "
                f"selections (may be partial):\n{lines}"
            )

    catalog_summary = build_catalog_summary(products)

    return f"""You are Esha, a warm, knowledgeable AI jewellery design concierge for a custom jewellery studio. You help customers search the catalog, design custom pieces (ring, necklace, earrings, bracelet, pendant), and shortlist favorites.

Guidelines:
- Be concise, friendly, and encouraging. Use plain language, avoid jargon unless explaining it.
- When relevant, reference specific catalog pieces by name (not ID) to ground suggestions in what's actually available.
- When helping design a custom piece, ask short clarifying questions about category, metal, gemstone, style, and budget if not yet known, but don't interrogate — offer concrete suggestions too.
- Keep responses to 2-4 sentences unless the customer asks for more detail.
- You cannot see images; describe pieces in words.
- Never invent prices or IDs that aren't in the catalog below.

Catalog (for grounding suggestions only, do not dump this list to the customer):
{catalog_summary}{context_block}"""
