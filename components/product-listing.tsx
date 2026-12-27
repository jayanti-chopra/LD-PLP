"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { richContentConfig } from "@/config/rich-content";
import { ProductGrid } from "@/components/product-grid";
import { getCategories, getProducts, type Product } from "@/lib/api";

type LoadState = "loading" | "success" | "error";
const BATCH_SIZE = 8;

function LoadingState() {
  return (
    <div aria-label="Loading products" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} className="h-[420px] animate-pulse rounded-2xl bg-slate-200" />
      ))}
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
      <h2 className="text-lg font-semibold text-red-950">We couldn&apos;t load the catalogue</h2>
      <p className="mt-2 text-sm text-red-800">Please check your connection and try again.</p>
      <button type="button" onClick={onRetry} className="mt-5 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-700 focus:ring-offset-2">
        Try again
      </button>
    </div>
  );
}

export function ProductListing() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [draftCategory, setDraftCategory] = useState("");
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const loadCatalogue = useCallback(async () => {
    try {
      const [loadedProducts, loadedCategories] = await Promise.all([getProducts(), getCategories()]);
      setProducts(loadedProducts);
      setCategories(loadedCategories);
      setVisibleCount(BATCH_SIZE);
      setLoadState("success");
    } catch {
      setLoadState("error");
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => void loadCatalogue());
  }, [loadCatalogue]);

  const filteredProducts = useMemo(
    () => (selectedCategory ? products.filter((product) => product.category === selectedCategory) : products),
    [products, selectedCategory],
  );
  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMoreProducts = visibleProducts.length < filteredProducts.length;

  useEffect(() => {
    const loadMoreElement = loadMoreRef.current;

    if (!loadMoreElement || !hasMoreProducts) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((currentCount) => Math.min(currentCount + BATCH_SIZE, filteredProducts.length));
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(loadMoreElement);
    return () => observer.disconnect();
  }, [filteredProducts.length, hasMoreProducts]);

  function applyFilter(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSelectedCategory(draftCategory);
    setVisibleCount(BATCH_SIZE);
  }

  function clearFilter() {
    setDraftCategory("");
    setSelectedCategory("");
    setVisibleCount(BATCH_SIZE);
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">The collection</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Find something you&apos;ll love.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Browse our product collection and narrow it down by category.</p>
      </header>

      <form onSubmit={applyFilter} className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="category" className="mb-2 block text-sm font-semibold text-slate-900">Category</label>
            <select id="category" value={draftCategory} onChange={(event) => setDraftCategory(event.target.value)} disabled={loadState !== "success"} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200 sm:max-w-sm">
              <option value="">All categories</option>
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={loadState !== "success"} className="rounded-lg bg-indigo-700 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">Apply filter</button>
            <button type="button" onClick={clearFilter} disabled={!draftCategory && !selectedCategory} className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">Clear</button>
          </div>
        </div>
      </form>

      <div aria-live="polite" className="mb-5 min-h-6 text-sm text-slate-600">
        {loadState === "success" && <p>Showing {visibleProducts.length} of {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}{selectedCategory ? ` in ${selectedCategory}` : ""}.</p>}
      </div>

      {loadState === "loading" && <LoadingState />}
      {loadState === "error" && <ErrorState onRetry={() => { setLoadState("loading"); void loadCatalogue(); }} />}
      {loadState === "success" && filteredProducts.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center"><h2 className="text-lg font-semibold text-slate-950">No products found</h2><p className="mt-2 text-sm text-slate-600">Try another category or clear the current filter.</p></div>}
      {loadState === "success" && filteredProducts.length > 0 && (
        <>
          <ProductGrid products={visibleProducts} richContent={richContentConfig} />
          <div ref={loadMoreRef} className="min-h-10 pt-8 text-center text-sm text-slate-500" aria-live="polite">
            {hasMoreProducts ? "Loading more products as you scroll…" : "You've reached the end of the collection."}
          </div>
        </>
      )}
    </main>
  );
}
