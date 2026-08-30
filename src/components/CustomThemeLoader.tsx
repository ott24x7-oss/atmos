"use client";

import Link from "next/link";
import { ThemeDetail } from "./ThemeDetail";
import { useStore } from "@/lib/store";

export function CustomThemeLoader({ slug }: { slug: string }) {
  const { customThemes, ready } = useStore();
  if (!ready) {
    return <div className="h-96 animate-pulse rounded-2xl bg-white/5" aria-hidden />;
  }
  const theme = customThemes.find((t) => t.slug === slug);
  if (!theme) {
    return (
      <div className="rounded-2xl border border-white/8 bg-[#12121a] px-6 py-16 text-center">
        <h1 className="font-heading text-3xl text-white">Theme not found</h1>
        <p className="mt-2 text-zinc-400">This palette is not in the catalog.</p>
        <Link href="/themes" className="mt-6 inline-flex text-sm text-violet-300 hover:text-white">
          Back to gallery
        </Link>
      </div>
    );
  }
  return <ThemeDetail theme={theme} />;
}
