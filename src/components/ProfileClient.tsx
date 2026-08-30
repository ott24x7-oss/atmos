"use client";

import { ThemeGrid } from "./ThemeGrid";
import { useAllThemes } from "@/lib/store";

export function ProfileClient({ username }: { username: string }) {
  const themes = useAllThemes().filter((t) => t.author.username === username);
  const author = themes[0]?.author;

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">Creator</p>
      <h1 className="mt-2 font-heading text-4xl text-white">
        {author?.displayName ?? username}
      </h1>
      <p className="mt-2 text-zinc-400">@{username}</p>
      <div className="mt-8">
        <ThemeGrid themes={themes} />
      </div>
    </div>
  );
}
