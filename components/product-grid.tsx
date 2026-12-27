"use client";

import { useEffect, useState } from "react";

import type { RichContentConfig } from "@/config/rich-content";
import { RichContent } from "@/components/rich-content";
import type { Product } from "@/lib/api";
import { ProductTile } from "@/components/product-tile";

type ProductGridProps = {
  products: Product[];
  richContent: RichContentConfig[];
};

function getColumnCount(width: number): number {
  if (width >= 1280) return 4;
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

function useColumnCount() {
  const [columnCount, setColumnCount] = useState(1);

  useEffect(() => {
    const updateColumnCount = () => setColumnCount(getColumnCount(window.innerWidth));

    updateColumnCount();
    window.addEventListener("resize", updateColumnCount);
    return () => window.removeEventListener("resize", updateColumnCount);
  }, []);

  return columnCount;
}

function getContentPositions(productsLength: number, columnCount: number, richContent: RichContentConfig[]) {
  const totalRows = Math.ceil(productsLength / columnCount);
  const positions = new Map<number, RichContentConfig[]>();

  for (const content of richContent) {
    const requestedPosition = Math.max(0, (content.insertionRow - 1) * columnCount);
    const position = content.insertionRow <= totalRows || content.fallback !== "end" ? requestedPosition : productsLength;
    const contentAtPosition = positions.get(position) ?? [];

    contentAtPosition.push(content);
    positions.set(position, contentAtPosition);
  }

  return positions;
}

export function ProductGrid({ products, richContent }: ProductGridProps) {
  const columnCount = useColumnCount();
  const contentPositions = getContentPositions(products.length, columnCount, richContent);
  const items: React.ReactNode[] = [];

  for (let productIndex = 0; productIndex <= products.length; productIndex += 1) {
    for (const content of contentPositions.get(productIndex) ?? []) {
      items.push(<RichContent key={content.id} config={content} />);
    }

    if (productIndex < products.length) {
      const product = products[productIndex];
      items.push(<ProductTile key={product.id} product={product} />);
    }
  }

  return <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{items}</div>;
}
