"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { ThemeGrid } from "./ThemeGrid";
import { categories } from "@/data/categories";
import { useAllThemes } from "@/lib/store";

export function BrowseClient({
  initialCategory,
  title,
  subtitle,
}: {
  initialCategory?: string;
  title: string;
  subtitle: string;
}) {
  const themes = useAllThemes();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState(initialCategory ?? "all");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return themes.filter((t) => {
      const catOk = category === "all" || t.category === category;
      const qOk =
        !query ||
        t.name.toLowerCase().includes(query) ||
        t.tags.some((tag) => tag.includes(query)) ||
        t.description.toLowerCase().includes(query);
      return catOk && qOk;
    });
  }, [themes, q, category]);

  return (
    <div>
      <div className="max-w-2xl">
        <h1 className="font-heading text-4xl tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-zinc-400">{subtitle}</p>
      </div>

      <label className="relative mt-8 block max-w-xl">
        <span className="sr-only">Search themes</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search palettes, tags, moods…"
          className="h-12 w-full rounded-full border border-white/10 bg-[#12121a] pl-11 pr-4 text-[16px] text-white outline-none placeholder:text-zinc-500 focus:border-violet-500"
        />
      </label>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`min-h-10 cursor-pointer rounded-full px-4 text-sm ${
            category === "all" ? "bg-white text-[#0a0a0f]" : "bg-white/6 text-zinc-300"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/categories/${c.slug}`}
            onClick={(e) => {
              if (!initialCategory) {
                e.preventDefault();
                setCategory(c.slug);
              }
            }}
            className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm ${
              category === c.slug ? "bg-white text-[#0a0a0f]" : "bg-white/6 text-zinc-300"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <p className="mt-6 mb-4 text-sm text-zinc-500">{filtered.length} themes</p>
      <ThemeGrid themes={filtered} />
    </div>
  );
}
