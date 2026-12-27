export type RichContentType = "promo";

export type PromoContentProps = {
  eyebrow: string;
  title: string;
  body: string;
  actionLabel: string;
};

export type RichContentConfig = {
  id: string;
  type: RichContentType;
  insertionRow: number;
  fallback: "end";
  props: PromoContentProps;
};

export const richContentConfig: RichContentConfig[] = [
  {
    id: "seasonal-promo",
    type: "promo",
    insertionRow: 2,
    fallback: "end",
    props: {
      eyebrow: "Made for the moment",
      title: "Small details. Big difference.",
      body: "Discover considered pieces designed to bring a little more joy to every day.",
      actionLabel: "Explore the collection",
    },
  },
];
