# Product Listing Page

A responsive product listing page built with Next.js, React, TypeScript, Tailwind CSS, and the [Fake Store API](https://fakestoreapi.com/).

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npm run build
```

## Implemented features

- Responsive product grid with reusable product tiles.
- Product image, title, category, price, rating, and presentational Add to Cart button.
- Category filtering with explicit Apply and Clear actions.
- Loading skeletons, retryable API errors, empty results, and accessible result announcements.
- Infinite scrolling using `IntersectionObserver`, with client-side batching and product ID deduplication.
- Configuration-driven full-width rich content with responsive row placement and an end-of-list fallback.

## Architecture

- `lib/api.ts` contains typed Fake Store API access and product deduplication.
- `components/product-listing.tsx` owns catalogue loading, filters, visible product batching, and infinite scrolling.
- `components/product-grid.tsx` calculates responsive column counts and inserts rich content at configured rows.
- `components/rich-content.tsx` provides the component registry. New rich-content types can be added by registering a component and extending the configuration type.
- `config/rich-content.ts` keeps content and insertion settings separate from grid rendering.

The Fake Store API is loaded once in the browser. Filtering and infinite scrolling operate on the cached product list because the API does not provide the pagination needed for server-driven infinite scrolling.

## AI tools used

OpenAI Codex was used to assist with implementation, code review, and validation. No AI service is required at runtime.

## Known limitations

- Add to Cart is intentionally disabled; cart functionality is outside the assignment scope.
- Products and categories depend on the availability of the public Fake Store API.
- Filtering and batching are client-side, so this approach is intended for the small API dataset rather than a large production catalogue.
- Rich content currently includes one promo/banner type; the registry is designed for additional types.
