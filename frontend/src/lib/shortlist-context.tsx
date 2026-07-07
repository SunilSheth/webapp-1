"use client";

import { useEffect, useSyncExternalStore } from "react";
import { ShortlistItem } from "./types";
import * as store from "./shortlist-store";

export function useShortlist() {
  const items = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot
  );

  useEffect(() => {
    store.ensureLoaded();
  }, []);

  return {
    items,
    addItem: (item: Omit<ShortlistItem, "id" | "addedAt">) => store.addItem(item),
    removeItem: (id: string) => store.removeItem(id),
    refresh: () => store.refresh(),
  };
}
