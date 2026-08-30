import { ThemeCard } from "./ThemeCard";
import type { Theme } from "@/lib/types";

export function ThemeGrid({ themes }: { themes: Theme[] }) {
  if (themes.length === 0) {
    return (
      <div className="rounded-2xl border border-white/8 bg-[#12121a] px-6 py-16 text-center">
        <p className="text-lg text-white">No themes match this filter.</p>
        <p className="mt-2 text-sm text-zinc-400">
          Clear search or pick another category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {themes.map((theme) => (
        <ThemeCard key={theme.slug} theme={theme} />
      ))}
    </div>
  );
}
