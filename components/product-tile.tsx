import Image from "next/image";

import type { Product } from "@/lib/api";

type ProductTileProps = {
  product: Product;
};

export function ProductTile({ product }: ProductTileProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-square bg-slate-50">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-8"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex-1">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">
            {product.category}
          </p>
          <h2 className="line-clamp-2 text-base font-semibold leading-6 text-slate-950">
            {product.title}
          </h2>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-bold text-slate-950">
            {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(product.price)}
          </p>
          <p
            className="text-sm text-amber-700"
            aria-label={`${product.rating.rate} out of 5 stars from ${product.rating.count} ratings`}
          >
            <span aria-hidden="true">★</span> {product.rating.rate.toFixed(1)}
          </p>
        </div>
        <button
          type="button"
          disabled
          title="Cart functionality is not included in this demo"
          className="w-full cursor-not-allowed rounded-lg bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-500"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
