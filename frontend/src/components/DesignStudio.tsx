"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import JewelryIcon from "./JewelryIcon";
import EshaChat from "./EshaChat";
import { useShortlist } from "@/lib/shortlist-context";
import { estimatePrice } from "@/lib/pricing";
import {
  CATEGORY_LABELS,
  Category,
  GEMSTONE_LABELS,
  Gemstone,
  METAL_LABELS,
  Metal,
  Product,
  STYLE_LABELS,
  Style,
} from "@/lib/types";

const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[];
const METALS = Object.keys(METAL_LABELS) as Metal[];
const GEMSTONES = Object.keys(GEMSTONE_LABELS) as Gemstone[];
const STYLES = Object.keys(STYLE_LABELS) as Style[];

const SIZE_OPTIONS: Partial<Record<Category, string[]>> = {
  ring: Array.from({ length: 10 }, (_, i) => `US ${i + 4}`),
  necklace: ['14"', '16"', '18"', '20"', '22"', '24"'],
  pendant: ['16"', '18"', '20"', '22"'],
  bracelet: ['6"', '6.5"', '7"', '7.5"', '8"', '8.5"'],
};

interface DesignStudioProps {
  initialProduct?: Product;
}

export default function DesignStudio({ initialProduct }: DesignStudioProps) {
  const router = useRouter();
  const { addItem } = useShortlist();

  const [category, setCategory] = useState<Category>(initialProduct?.category ?? "ring");
  const [metal, setMetal] = useState<Metal>(initialProduct?.metal ?? "yellow-gold");
  const [gemstone, setGemstone] = useState<Gemstone>(initialProduct?.gemstone ?? "diamond");
  const [style, setStyle] = useState<Style>(initialProduct?.style ?? "classic");
  const [size, setSize] = useState<string>(SIZE_OPTIONS[category]?.[2] ?? "");
  const [engraving, setEngraving] = useState("");
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const price = useMemo(
    () => estimatePrice(category, metal, gemstone),
    [category, metal, gemstone]
  );

  const sizeOptions = SIZE_OPTIONS[category];

  function handleCategoryChange(next: Category) {
    setCategory(next);
    setSize(SIZE_OPTIONS[next]?.[0] ?? "");
  }

  async function handleAddToShortlist() {
    const name = initialProduct
      ? `${initialProduct.name} (customized)`
      : `Custom ${STYLE_LABELS[style]} ${CATEGORY_LABELS[category]}`;

    setSaving(true);
    setSaveError(null);
    try {
      await addItem({
        kind: initialProduct ? "catalog" : "custom",
        productId: initialProduct?.id,
        name,
        category,
        metal,
        gemstone,
        size: size || undefined,
        engraving: engraving || undefined,
        notes: notes || undefined,
        price,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : "Couldn't save to your shortlist. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-semibold text-neutral-900">
        {initialProduct ? `Customize: ${initialProduct.name}` : "Design your own piece"}
      </h1>
      <p className="mt-1 text-neutral-600">
        Choose every detail, preview it live, and ask Esha for guidance along
        the way.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr_360px]">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-gradient-to-br from-neutral-100 to-neutral-50 p-10">
          <JewelryIcon
            category={category}
            metal={metal}
            gemstone={gemstone}
            className="h-64 w-64"
          />
          <p className="mt-4 text-center text-sm text-neutral-500">
            Live preview · {METAL_LABELS[metal]}
            {gemstone !== "none" && ` with ${GEMSTONE_LABELS[gemstone]}`}
          </p>
          <p className="mt-2 text-2xl font-semibold text-neutral-900">
            ${price.toLocaleString()}
          </p>
        </div>

        <div className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-6">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => handleCategoryChange(c)}
                  className={`rounded-full border px-3 py-1.5 text-sm ${
                    category === c
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-300 text-neutral-700 hover:border-neutral-500"
                  }`}
                >
                  {CATEGORY_LABELS[c]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Metal
            </label>
            <div className="flex flex-wrap gap-2">
              {METALS.map((m) => (
                <button
                  key={m}
                  onClick={() => setMetal(m)}
                  className={`rounded-full border px-3 py-1.5 text-sm ${
                    metal === m
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-300 text-neutral-700 hover:border-neutral-500"
                  }`}
                >
                  {METAL_LABELS[m]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Gemstone
            </label>
            <div className="flex flex-wrap gap-2">
              {GEMSTONES.map((g) => (
                <button
                  key={g}
                  onClick={() => setGemstone(g)}
                  className={`rounded-full border px-3 py-1.5 text-sm ${
                    gemstone === g
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-300 text-neutral-700 hover:border-neutral-500"
                  }`}
                >
                  {GEMSTONE_LABELS[g]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Style
            </label>
            <div className="flex flex-wrap gap-2">
              {STYLES.map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`rounded-full border px-3 py-1.5 text-sm ${
                    style === s
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-300 text-neutral-700 hover:border-neutral-500"
                  }`}
                >
                  {STYLE_LABELS[s]}
                </button>
              ))}
            </div>
          </div>

          {sizeOptions && (
            <div>
              <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
                Size
              </label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
              >
                {sizeOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Engraving (optional)
            </label>
            <input
              value={engraving}
              onChange={(e) => setEngraving(e.target.value.slice(0, 30))}
              placeholder="Up to 30 characters"
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Notes for our jewellers (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="Anything else we should know?"
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-500"
            />
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <div className="flex items-center gap-3">
              <button
                onClick={handleAddToShortlist}
                disabled={saving}
                className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
              >
                {saving ? "Saving…" : "Add to shortlist"}
              </button>
              {saved && (
                <button
                  onClick={() => router.push("/shortlist")}
                  className="text-sm font-medium text-amber-700 hover:underline"
                >
                  Saved! View shortlist →
                </button>
              )}
            </div>
            {saveError && <p className="text-sm text-red-600">{saveError}</p>}
          </div>
        </div>

        <div className="h-[36rem] overflow-hidden rounded-2xl border border-neutral-200 bg-white lg:h-auto">
          <div className="border-b border-neutral-200 bg-amber-50 px-4 py-3">
            <p className="text-sm font-semibold text-neutral-900">Ask Esha</p>
            <p className="text-xs text-neutral-500">
              Esha can see your current selections
            </p>
          </div>
          <div className="h-[calc(100%-3rem)]">
            <EshaChat
              context={{
                category: CATEGORY_LABELS[category],
                metal: METAL_LABELS[metal],
                gemstone: GEMSTONE_LABELS[gemstone],
                style: STYLE_LABELS[style],
                size: size || undefined,
                engraving: engraving || undefined,
              }}
              greeting={
                initialProduct
                  ? `I see you're customizing the ${initialProduct.name}. Want suggestions on metal, stone, or style to make it yours?`
                  : "Let's design something beautiful together. What occasion is this piece for, or what look are you going for?"
              }
              compact
            />
          </div>
        </div>
      </div>
    </div>
  );
}
