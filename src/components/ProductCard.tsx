import Link from "next/link";
import JewelryIcon from "./JewelryIcon";
import {
  CATEGORY_LABELS,
  GEMSTONE_LABELS,
  METAL_LABELS,
  Product,
} from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:shadow-lg">
      <Link
        href={`/design/${product.id}`}
        className="flex aspect-square items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-50 p-8"
      >
        <JewelryIcon
          category={product.category}
          metal={product.metal}
          gemstone={product.gemstone}
          className="h-full w-full transition group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs uppercase tracking-wide text-amber-700">
          {CATEGORY_LABELS[product.category]}
        </p>
        <h3 className="font-medium text-neutral-900">{product.name}</h3>
        <p className="text-sm text-neutral-500">
          {METAL_LABELS[product.metal]}
          {product.gemstone !== "none" && ` · ${GEMSTONE_LABELS[product.gemstone]}`}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-semibold text-neutral-900">
            ${product.price.toLocaleString()}
          </span>
          <Link
            href={`/design/${product.id}`}
            className="rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-900 hover:text-neutral-900"
          >
            Customize
          </Link>
        </div>
      </div>
    </div>
  );
}
