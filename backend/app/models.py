from typing import Literal

from pydantic import BaseModel, Field

Category = Literal["ring", "necklace", "earrings", "bracelet", "pendant"]
Metal = Literal["yellow-gold", "white-gold", "rose-gold", "platinum", "silver"]
Gemstone = Literal[
    "diamond", "ruby", "emerald", "sapphire", "pearl", "amethyst", "none"
]
Style = Literal["classic", "modern", "vintage", "minimalist", "statement"]


class Product(BaseModel):
    id: str
    name: str
    category: Category
    metal: Metal
    gemstone: Gemstone
    style: Style
    price: float
    description: str
    tags: list[str] = Field(default_factory=list)


class ShortlistItemIn(BaseModel):
    kind: Literal["catalog", "custom"]
    productId: str | None = None
    name: str
    category: Category
    metal: Metal
    gemstone: Gemstone
    size: str | None = None
    engraving: str | None = None
    notes: str | None = None
    price: float


class ShortlistItem(ShortlistItemIn):
    id: str
    addedAt: int


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class DesignContext(BaseModel):
    category: str | None = None
    metal: str | None = None
    gemstone: str | None = None
    style: str | None = None
    size: str | None = None
    engraving: str | None = None
    budget: str | None = None


class ChatRequest(BaseModel):
    messages: list[ChatMessage]
    context: DesignContext | None = None


class ChatResponse(BaseModel):
    reply: str
    configured: bool
