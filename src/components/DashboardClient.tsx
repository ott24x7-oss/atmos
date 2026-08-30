"use client";

import Link from "next/link";
import { ThemeGrid } from "./ThemeGrid";
import { useAllThemes, useStore } from "@/lib/store";

export function DashboardClient() {
  const { user, customThemes, boards } = useStore();
  const all = useAllThemes();
  const saved = all.filter((t) => boards.includes(t.slug));

  if (!user) {
    return (
      <div className="rounded-2xl border border-white/8 bg-[#12121a] px-6 py-16 text-center">
        <h1 className="font-heading text-3xl text-white">Creator dashboard</h1>
        <p className="mt-2 text-zinc-400">Sign in to publish palettes and see saved boards.</p>
        <Link
          href="/signup"
          className="mt-6 inline-flex h-12 items-center rounded-full bg-violet-600 px-6 text-sm font-semibold text-white"
        >
          Create a free account
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">{user.plan} plan</p>
        <h1 className="mt-2 font-heading text-4xl text-white">Hey, {user.displayName}</h1>
        <p className="mt-2 text-zinc-400">
          Publish from Studio. Apply links stay official Telegram <code>t.me/addtheme</code> URLs.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/studio"
            className="inline-flex h-11 items-center rounded-full bg-violet-600 px-5 text-sm font-medium text-white"
          >
            Open Studio
          </Link>
          <Link
            href={`/u/${user.username}`}
            className="inline-flex h-11 items-center rounded-full bg-white/8 px-5 text-sm text-white"
          >
            Public profile
          </Link>
        </div>
      </div>
      <section>
        <h2 className="font-heading text-2xl text-white">Your published themes</h2>
        <div className="mt-4">
          <ThemeGrid themes={customThemes} />
        </div>
      </section>
      <section>
        <h2 className="font-heading text-2xl text-white">Saved board</h2>
        <div className="mt-4">
          <ThemeGrid themes={saved} />
        </div>
      </section>
    </div>
  );
}
