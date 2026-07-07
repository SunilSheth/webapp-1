"use client";

import { useEffect, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/lib/api";
import {
  CATEGORY_LABELS,
  Category,
  GEMSTONE_LABELS,
  Gemstone,
  METAL_LABELS,
  Metal,
  Product,
} from "@/lib/types";

const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[];
const METALS = Object.keys(METAL_LABELS) as Metal[];
const GEMSTONES = Object.keys(GEMSTONE_LABELS) as Gemstone[];

export default function SearchClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as Category | null;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">(
    initialCategory && CATEGORIES.includes(initialCategory) ? initialCategory : "all"
  );
  const [metal, setMetal] = useState<Metal | "all">("all");
  const [gemstone, setGemstone] = useState<Gemstone | "all">("all");
  const [maxPrice, setMaxPrice] = useState(7000);

  const [results, setResults] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, startTransition] = useTransition();

  useEffect(() => {
    let cancelled = false;
    const timeout = setTimeout(() => {
      startTransition(async () => {
        try {
          const products = await fetchProducts({ category, metal, gemstone, q: query, maxPrice });
          if (!cancelled) {
            setResults(products);
            setError(null);
          }
        } catch {
          if (!cancelled) setError("Couldn't reach the catalog. Is the API server running?");
        }
      });
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [query, category, metal, gemstone, maxPrice]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-semibold text-neutral-900">
        Search the collection
      </h1>
      <p className="mt-1 text-neutral-600">
        Find a piece you love, then customize it — or ask Esha for help.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-6 rounded-2xl border border-neutral-200 bg-white p-5 h-fit">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Search
            </label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. vintage, gift, statement…"
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category | "all")}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            >
              <option value="all">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABELS[c]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Metal
            </label>
            <select
              value={metal}
              onChange={(e) => setMetal(e.target.value as Metal | "all")}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            >
              <option value="all">All metals</option>
              {METALS.map((m) => (
                <option key={m} value={m}>
                  {METAL_LABELS[m]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">
              Gemstone
            </label>
            <select
              value={gemstone}
              onChange={(e) => setGemstone(e.target.value as Gemstone | "all")}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            >
              <option value="all">All gemstones</option>
              {GEMSTONES.map((g) => (
                <option key={g} value={g}>
                  {GEMSTONE_LABELS[g]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 flex justify-between text-xs font-medium uppercase tracking-wide text-neutral-500">
              <span>Max price</span>
              <span className="normal-case text-neutral-700">
                ${maxPrice.toLocaleString()}
              </span>
            </label>
            <input
              type="range"
              min={200}
              max={7000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </aside>

        <div>
          {error ? (
            <div className="rounded-2xl border border-dashed border-red-300 p-12 text-center text-red-600">
              {error}
            </div>
          ) : (
            <>
              <p className="mb-4 text-sm text-neutral-500">
                {loading
                  ? "Searching…"
                  : `${results.length} piece${results.length === 1 ? "" : "s"} found`}
              </p>
              {!loading && results.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-neutral-300 p-12 text-center text-neutral-500">
                  No pieces match your filters yet. Try widening your search, or
                  ask Esha to design something new for you.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {results.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
