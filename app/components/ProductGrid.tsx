"use client";

import { useState } from "react";
import Link from "next/link";
import { productCategories, products } from "@/app/lib/products";

export function ProductGrid() {
  const [active, setActive] = useState<string>("All");
  const visible = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2.5" role="tablist" aria-label="Product categories">
        {productCategories.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
              active === c
                ? "bg-brand-indigo text-white"
                : "border border-brand-sand text-slate-700 hover:border-brand-purple hover:text-brand-purple"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <Link
            key={p.slug}
            href={p.href}
            className={`group flex flex-col gap-3 rounded-2xl bg-white p-7 transition-shadow hover:shadow-md ${
              p.status === "live" ? "border-2 border-brand-gold" : "border border-brand-sand"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-brand-purple">
                {p.category}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  p.status === "live"
                    ? "bg-brand-tint text-brand-purple-dark"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {p.badge}
              </span>
            </div>
            <h3 className="font-heading text-2xl font-semibold text-brand-indigo">{p.name}</h3>
            <p className="leading-relaxed text-slate-600">{p.summary}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <span key={t} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                  {t}
                </span>
              ))}
            </div>
            <span className="mt-auto font-semibold text-brand-purple group-hover:text-brand-purple-dark">
              {p.linkLabel} →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}