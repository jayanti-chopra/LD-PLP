export type ProductRating = {
  rate: number;
  count: number;
};

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
};

const API_URL = "https://fakestoreapi.com";

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}.`);
  }

  return response.json() as Promise<T>;
}

export function getProducts(): Promise<Product[]> {
  return fetchJson<Product[]>("/products").then((products) => {
    const uniqueProducts = new Map<number, Product>();

    for (const product of products) {
      uniqueProducts.set(product.id, product);
    }

    return Array.from(uniqueProducts.values());
  });
}

export function getCategories(): Promise<string[]> {
  return fetchJson<string[]>("/products/categories");
}
