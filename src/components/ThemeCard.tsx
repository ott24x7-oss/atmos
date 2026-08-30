import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { ThemePreview } from "./ThemePreview";
import { formatCount } from "@/lib/format";
import type { Theme } from "@/lib/types";

export function ThemeCard({ theme }: { theme: Theme }) {
  const palette = theme.variants.night.android;

  return (
    <Link
      href={`/themes/${theme.slug}`}
      className="group block rounded-2xl border border-white/8 bg-[#12121a] p-3 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
    >
      <div className="overflow-hidden rounded-xl">
        <ThemePreview palette={palette} platform="android" name={theme.name} compact />
      </div>
      <div className="mt-3 px-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-[15px] tracking-tight text-white">{theme.name}</h3>
          <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
            <Star className="size-3 fill-amber-400 text-amber-400" aria-hidden />
            {theme.rating.toFixed(1)}
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-zinc-400">
          {theme.description}
        </p>
        <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
          <span className="capitalize">{theme.category}</span>
          <span className="inline-flex items-center gap-1">
            <Heart className="size-3" aria-hidden />
            {formatCount(theme.likes)}
          </span>
        </div>
      </div>
    </Link>
  );
}
