import type { ComponentType } from "react";

import type { RichContentConfig, RichContentType } from "@/config/rich-content";

type RichContentComponentProps = RichContentConfig["props"];

function PromoContent({ eyebrow, title, body, actionLabel }: RichContentComponentProps) {
  return (
    <section className="flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl bg-indigo-700 p-8 text-white sm:p-10 lg:flex-row lg:items-end lg:gap-10">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-indigo-100">{body}</p>
      </div>
      <span className="mt-8 inline-flex w-fit rounded-lg bg-white px-4 py-3 text-sm font-semibold text-indigo-800 lg:mt-0">
        {actionLabel}
      </span>
    </section>
  );
}

const richContentRegistry: Record<RichContentType, ComponentType<RichContentComponentProps>> = {
  promo: PromoContent,
};

export function RichContent({ config }: { config: RichContentConfig }) {
  const Component = richContentRegistry[config.type];

  return (
    <div className="col-span-full" data-rich-content-id={config.id}>
      <Component {...config.props} />
    </div>
  );
}
