"use client";

import { useState } from "react";
import Link from "next/link";
import JewelryIcon from "@/components/JewelryIcon";
import { useShortlist } from "@/lib/shortlist-context";
import { CATEGORY_LABELS, GEMSTONE_LABELS, METAL_LABELS } from "@/lib/types";

export default function ShortlistPage() {
  const { items, removeItem } = useShortlist();
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleRemove(id: string) {
    setRemovingId(id);
    setError(null);
    try {
      await removeItem(id);
    } catch {
      setError("Couldn't remove that item. Please try again.");
    } finally {
      setRemovingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-semibold text-neutral-900">Your shortlist</h1>
      <p className="mt-1 text-neutral-600">
        Pieces and custom designs you&apos;ve saved to consider later.
      </p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 p-12 text-center">
          <p className="text-neutral-600">Your shortlist is empty for now.</p>
          <div className="mt-4 flex justify-center gap-3">
            <Link
              href="/search"
              className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              Browse the collection
            </Link>
            <Link
              href="/design"
              className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-800 hover:border-neutral-900"
            >
              Start a design
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items
            .slice()
            .sort((a, b) => b.addedAt - a.addedAt)
            .map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white"
              >
                <div className="flex aspect-square items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-50 p-8">
                  <JewelryIcon
                    category={item.category}
                    metal={item.metal}
                    gemstone={item.gemstone}
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <p className="text-xs uppercase tracking-wide text-amber-700">
                    {CATEGORY_LABELS[item.category]}
                    {item.kind === "custom" && " · Custom design"}
                  </p>
                  <h3 className="font-medium text-neutral-900">{item.name}</h3>
                  <p className="text-sm text-neutral-500">
                    {METAL_LABELS[item.metal]}
                    {item.gemstone !== "none" && ` · ${GEMSTONE_LABELS[item.gemstone]}`}
                    {item.size && ` · Size ${item.size}`}
                  </p>
                  {item.engraving && (
                    <p className="text-sm italic text-neutral-500">
                      Engraving: &ldquo;{item.engraving}&rdquo;
                    </p>
                  )}
                  {item.notes && (
                    <p className="text-sm text-neutral-500">Notes: {item.notes}</p>
                  )}
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <span className="font-semibold text-neutral-900">
                      ${item.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => handleRemove(item.id)}
                      disabled={removingId === item.id}
                      className="rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-red-500 hover:text-red-600 disabled:opacity-50"
                    >
                      {removingId === item.id ? "Removing…" : "Remove"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
