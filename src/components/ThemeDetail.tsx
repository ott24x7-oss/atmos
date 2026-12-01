"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Bookmark, ExternalLink, Heart, Monitor, Smartphone, Star } from "lucide-react";
import { ThemePreview } from "./ThemePreview";
import { applyUrl, formatCount } from "@/lib/format";
import { useStore } from "@/lib/store";
import { PLATFORMS, VARIANTS, type Platform, type Theme, type Variant } from "@/lib/types";

const variantLabel: Record<Variant, string> = {
  night: "Night",
  day: "Day",
  amoled: "AMOLED",
  glass: "Glass",
};

export function ThemeDetail({ theme }: { theme: Theme }) {
  const { likes, boards, ratings, toggleLike, toggleBoard, rate } = useStore();
  const [variant, setVariant] = useState<Variant>("night");
  const [platform, setPlatform] = useState<Platform>("android");
  const palette = theme.variants[variant][platform];
  const liked = likes.includes(theme.slug);
  const saved = boards.includes(theme.slug);
  const myRating = ratings[theme.slug] ?? 0;

  const applyHref = useMemo(() => applyUrl(theme.addTheme), [theme.addTheme]);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div>
        <ThemePreview
          palette={palette}
          platform={platform}
          name={theme.name}
          image={theme.image}
          variant={variant}
        />
        <div className="mt-5 flex flex-wrap gap-2">
          {VARIANTS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={`min-h-11 cursor-pointer rounded-full px-4 text-sm transition-colors duration-200 ${
                variant === v
                  ? "bg-white text-[#0a0a0f]"
                  : "bg-white/6 text-zinc-300 hover:bg-white/10"
              }`}
            >
              {variantLabel[v]}
            </button>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          {PLATFORMS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPlatform(p)}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm capitalize ${
                platform === p
                  ? "bg-violet-600 text-white"
                  : "bg-white/6 text-zinc-300 hover:bg-white/10"
              }`}
            >
              {p === "android" ? (
                <Smartphone className="size-4" aria-hidden />
              ) : (
                <Monitor className="size-4" aria-hidden />
              )}
              {p}
            </button>
          ))}
        </div>
      </div>

      <aside className="rounded-2xl border border-white/8 bg-[#12121a] p-6">
        <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">
          {theme.category}
        </p>
        <h1 className="mt-2 font-heading text-3xl tracking-tight text-white">
          {theme.name}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
          {theme.description}
        </p>
        <p className="mt-4 text-sm text-zinc-500">
          by{" "}
          <Link href={`/u/${theme.author.username}`} className="text-zinc-200 hover:text-white">
            {theme.author.displayName}
          </Link>
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
          <span className="inline-flex items-center gap-1">
            <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden />
            {theme.rating.toFixed(1)} · {theme.ratingsCount}
          </span>
          <span>{formatCount(theme.views + (liked ? 1 : 0))} views</span>
          <span>{formatCount(theme.likes + (liked ? 1 : 0))} likes</span>
        </div>

        <a
          href={applyHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#2AABEE] px-5 text-sm font-semibold text-white hover:bg-[#1f9ad9]"
        >
          Apply in Telegram
          <ExternalLink className="size-4" aria-hidden />
        </a>
        <p className="mt-2 text-center text-xs leading-relaxed text-zinc-500">
          Opens the official <code className="text-zinc-400">t.me/addtheme/{theme.addTheme}</code>{" "}
          link. Atmos never sees your Telegram account.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => toggleLike(theme.slug)}
            className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm ${
              liked ? "bg-pink-500/20 text-pink-200" : "bg-white/6 text-zinc-200 hover:bg-white/10"
            }`}
            aria-pressed={liked}
          >
            <Heart className={`size-4 ${liked ? "fill-current" : ""}`} aria-hidden />
            {liked ? "Liked" : "Like"}
          </button>
          <button
            type="button"
            onClick={() => toggleBoard(theme.slug)}
            className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm ${
              saved ? "bg-violet-500/20 text-violet-200" : "bg-white/6 text-zinc-200 hover:bg-white/10"
            }`}
            aria-pressed={saved}
          >
            <Bookmark className={`size-4 ${saved ? "fill-current" : ""}`} aria-hidden />
            {saved ? "Saved" : "Save"}
          </button>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm text-zinc-400">Your rating</legend>
          <div className="mt-2 flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => rate(theme.slug, n)}
                className="grid size-11 cursor-pointer place-items-center"
                aria-label={`Rate ${n} stars`}
              >
                <Star
                  className={`size-5 ${
                    n <= myRating ? "fill-amber-400 text-amber-400" : "text-zinc-600"
                  }`}
                />
              </button>
            ))}
          </div>
        </fieldset>
      </aside>
    </div>
  );
}
