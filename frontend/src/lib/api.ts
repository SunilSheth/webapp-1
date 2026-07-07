import { getDeviceId } from "./device-id";
import { ChatMessage, DesignContext } from "./esha";
import { Category, Gemstone, Metal, Product, ShortlistItem } from "./types";

// Server-side code (e.g. in Docker) may need a different, internal-network
// URL to reach the backend than the browser does. API_INTERNAL_URL is a
// plain (non-NEXT_PUBLIC) env var so it's read at request time on the
// server, not baked into the client bundle at build time.
export const API_BASE_URL =
  typeof window === "undefined"
    ? process.env.API_INTERNAL_URL ||
      process.env.NEXT_PUBLIC_API_BASE_URL ||
      "http://localhost:8000"
    : process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.detail || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export interface ProductFilters {
  category?: Category | "all";
  metal?: Metal | "all";
  gemstone?: Gemstone | "all";
  q?: string;
  maxPrice?: number;
}

export function fetchProducts(
  filters: ProductFilters = {},
  init?: RequestInit
): Promise<Product[]> {
  const params = new URLSearchParams();
  if (filters.category && filters.category !== "all") params.set("category", filters.category);
  if (filters.metal && filters.metal !== "all") params.set("metal", filters.metal);
  if (filters.gemstone && filters.gemstone !== "all") params.set("gemstone", filters.gemstone);
  if (filters.q) params.set("q", filters.q);
  if (filters.maxPrice != null) params.set("max_price", String(filters.maxPrice));
  const qs = params.toString();
  return apiFetch<Product[]>(`/api/products${qs ? `?${qs}` : ""}`, init);
}

export async function fetchProduct(
  id: string,
  init?: RequestInit
): Promise<Product | null> {
  const res = await fetch(`${API_BASE_URL}/api/products/${id}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export function fetchShortlist(): Promise<ShortlistItem[]> {
  return apiFetch<ShortlistItem[]>("/api/shortlist", {
    headers: { "X-Device-Id": getDeviceId() },
  });
}

export function addShortlistItem(
  item: Omit<ShortlistItem, "id" | "addedAt">
): Promise<ShortlistItem> {
  return apiFetch<ShortlistItem>("/api/shortlist", {
    method: "POST",
    headers: { "X-Device-Id": getDeviceId() },
    body: JSON.stringify(item),
  });
}

export function removeShortlistItemRequest(id: string): Promise<void> {
  return apiFetch<void>(`/api/shortlist/${id}`, {
    method: "DELETE",
    headers: { "X-Device-Id": getDeviceId() },
  });
}

export function sendChatMessage(
  messages: ChatMessage[],
  context?: DesignContext
): Promise<{ reply: string; configured: boolean }> {
  return apiFetch("/api/esha/chat", {
    method: "POST",
    body: JSON.stringify({ messages, context }),
  });
}
