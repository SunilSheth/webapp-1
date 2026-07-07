import Link from "next/link";
import JewelryIcon from "@/components/JewelryIcon";
import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/lib/api";
import { Category, CATEGORY_LABELS, Product } from "@/lib/types";

const CATEGORIES: Category[] = ["ring", "necklace", "earrings", "bracelet", "pendant"];

export default async function Home() {
  let featured: Product[] = [];
  let catalogUnavailable = false;
  try {
    const products = await fetchProducts({}, { cache: "no-store" });
    featured = products.slice(0, 4);
  } catch {
    catalogUnavailable = true;
  }

  return (
    <div>
      <section className="border-b border-neutral-200 bg-gradient-to-b from-amber-50 to-neutral-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 sm:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-amber-700">
              Custom jewellery, designed with you
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-neutral-900 sm:text-5xl">
              Meet Esha, your AI jewellery designer.
            </h1>
            <p className="mt-4 max-w-md text-neutral-600">
              Search our collection, customize every detail — metal, gemstone,
              style, engraving — and shortlist your favorites. Esha is with you
              every step, offering ideas grounded in what we actually craft.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/search"
                className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800"
              >
                Browse the collection
              </Link>
              <Link
                href="/design"
                className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-800 hover:border-neutral-900"
              >
                Start a custom design
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {featured.map((p) => (
              <div
                key={p.id}
                className="flex aspect-square items-center justify-center rounded-2xl bg-white p-6 shadow-sm"
              >
                <JewelryIcon
                  category={p.category}
                  metal={p.metal}
                  gemstone={p.gemstone}
                  className="h-full w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-6 text-xl font-semibold text-neutral-900">
          Shop by category
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/search?category=${cat}`}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-6 text-center transition hover:border-neutral-900"
            >
              <JewelryIcon
                category={cat}
                metal="yellow-gold"
                gemstone="diamond"
                className="h-16 w-16 transition group-hover:scale-110"
              />
              <span className="text-sm font-medium text-neutral-800">
                {CATEGORY_LABELS[cat]}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-xl font-semibold text-neutral-900">Featured pieces</h2>
          <Link href="/search" className="text-sm font-medium text-amber-700 hover:underline">
            View all →
          </Link>
        </div>
        {catalogUnavailable ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 p-12 text-center text-neutral-500">
            The catalog is temporarily unavailable. Please make sure the API
            server is running and try again.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-neutral-600">
            Chat with Esha in the bottom-right corner. Describe an occasion, a
            style you love, or a budget — Esha will help you find or design
            the perfect piece.
          </p>
        </div>
      </section>
    </div>
  );
}
