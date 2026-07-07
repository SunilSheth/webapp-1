import * as api from "./api";
import { ShortlistItem } from "./types";

type Listener = () => void;

let items: ShortlistItem[] = [];
let loadingPromise: Promise<void> | null = null;
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): ShortlistItem[] {
  return items;
}

const EMPTY_SNAPSHOT: ShortlistItem[] = [];

export function getServerSnapshot(): ShortlistItem[] {
  return EMPTY_SNAPSHOT;
}

export function ensureLoaded() {
  if (loadingPromise) return loadingPromise;
  loadingPromise = api
    .fetchShortlist()
    .then((fetched) => {
      items = fetched;
      emit();
    })
    .catch(() => {
      // leave items as-is; caller can retry via refresh()
    });
  return loadingPromise;
}

export function refresh() {
  loadingPromise = null;
  return ensureLoaded();
}

export async function addItem(item: Omit<ShortlistItem, "id" | "addedAt">) {
  const created = await api.addShortlistItem(item);
  items = [created, ...items];
  emit();
  return created;
}

export async function removeItem(id: string) {
  await api.removeShortlistItemRequest(id);
  items = items.filter((i) => i.id !== id);
  emit();
}
