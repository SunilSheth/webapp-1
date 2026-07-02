import { ShortlistItem } from "./types";

const STORAGE_KEY = "esha-shortlist";
type Listener = () => void;

let items: ShortlistItem[] = [];
let hydrated = false;
const listeners = new Set<Listener>();

function readStorage(): ShortlistItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function ensureHydrated() {
  if (!hydrated && typeof window !== "undefined") {
    items = readStorage();
    hydrated = true;
  }
}

function persist() {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): ShortlistItem[] {
  ensureHydrated();
  return items;
}

const EMPTY_SNAPSHOT: ShortlistItem[] = [];

export function getServerSnapshot(): ShortlistItem[] {
  return EMPTY_SNAPSHOT;
}

export function addItem(item: Omit<ShortlistItem, "id" | "addedAt">) {
  ensureHydrated();
  items = [...items, { ...item, id: crypto.randomUUID(), addedAt: Date.now() }];
  persist();
  emit();
}

export function removeItem(id: string) {
  ensureHydrated();
  items = items.filter((i) => i.id !== id);
  persist();
  emit();
}

export function clearItems() {
  ensureHydrated();
  items = [];
  persist();
  emit();
}
