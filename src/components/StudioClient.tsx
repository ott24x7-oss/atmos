"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ThemePreview } from "./ThemePreview";
import { categories } from "@/data/categories";
import { applyUrl, slugify } from "@/lib/format";
import { variantsFrom } from "@/lib/palette";
import { useStore } from "@/lib/store";
import type { Palette, Theme } from "@/lib/types";

const fields: { key: keyof Palette; label: string }[] = [
  { key: "header", label: "Header" },
  { key: "headerFg", label: "Header text" },
  { key: "incoming", label: "Incoming bubble" },
  { key: "incomingFg", label: "Incoming text" },
  { key: "outgoing", label: "Outgoing bubble" },
  { key: "outgoingFg", label: "Outgoing text" },
  { key: "accent", label: "Accent" },
  { key: "inputBg", label: "Input" },
  { key: "chatBg", label: "Chat" },
];

const starter: Palette = {
  bg: "#0C0A12",
  header: "#120E1A",
  headerFg: "#F0ECF8",
  chatBg: "#08060C",
  incoming: "#1A1628",
  incomingFg: "#E8E4F4",
  outgoing: "#7C3AED",
  outgoingFg: "#F8F4FF",
  accent: "#A78BFA",
  inputBg: "#161222",
  inputFg: "#F0ECF8",
  hint: "#8880A0",
  wallpaper: "linear-gradient(180deg, #08060C 0%, #161028 100%)",
};

export function StudioClient() {
  const { user, publishTheme } = useStore();
  const router = useRouter();
  const [name, setName] = useState("Untitled palette");
  const [description, setDescription] = useState(
    "A custom Telegram look designed in Atmos Studio.",
  );
  const [category, setCategory] = useState("vibes");
  const [addTheme, setAddTheme] = useState("");
  const [image, setImage] = useState("");
  const [palette, setPalette] = useState<Palette>(starter);
  const [saved, setSaved] = useState(false);

  const preview = useMemo(() => palette, [palette]);

  function setColor(key: keyof Palette, value: string) {
    setPalette((p) => ({
      ...p,
      [key]: value,
      wallpaper:
        key === "chatBg"
          ? `linear-gradient(180deg, ${value} 0%, ${p.header} 100%)`
          : p.wallpaper,
    }));
  }

  function publish() {
    if (!user) {
      router.push("/signup");
      return;
    }
    const slug = slugify(name) || `theme-${Date.now()}`;
    const theme: Theme = {
      slug,
      name,
      description,
      category,
      tags: ["custom", category],
      author: { username: user.username, displayName: user.displayName },
      addTheme: addTheme.trim() || "desert",
      image: image.trim(),
      featured: false,
      views: 0,
      likes: 0,
      rating: 0,
      ratingsCount: 0,
      createdAt: new Date().toISOString().slice(0, 10),
      platforms: ["android", "desktop"],
      variants: variantsFrom({ ...palette, bg: palette.chatBg }),
    };
    publishTheme(theme);
    setSaved(true);
    router.push(`/themes/${slug}`);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex justify-center lg:justify-start">
        <ThemePreview
          palette={preview}
          platform="android"
          name={name}
          image={image.trim() || undefined}
          variant="night"
        />
      </div>
      <div className="space-y-4 rounded-2xl border border-white/8 bg-[#12121a] p-5">
        <div>
          <label htmlFor="theme-name" className="text-sm text-zinc-300">
            Theme name
          </label>
          <input
            id="theme-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 h-12 w-full rounded-xl border border-white/10 bg-[#0a0a0f] px-3 text-[16px] text-white outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label htmlFor="theme-desc" className="text-sm text-zinc-300">
            Description
          </label>
          <textarea
            id="theme-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="mt-1 w-full rounded-xl border border-white/10 bg-[#0a0a0f] px-3 py-2 text-[16px] text-white outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label htmlFor="theme-cat" className="text-sm text-zinc-300">
            Category
          </label>
          <select
            id="theme-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 h-12 w-full rounded-xl border border-white/10 bg-[#0a0a0f] px-3 text-[16px] text-white outline-none"
          >
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="wallpaper" className="text-sm text-zinc-300">
            Wallpaper image URL
          </label>
          <input
            id="wallpaper"
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://…"
            className="mt-1 h-12 w-full rounded-xl border border-white/10 bg-[#0a0a0f] px-3 text-[16px] text-white outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label htmlFor="addtheme" className="text-sm text-zinc-300">
            Telegram shortname
          </label>
          <input
            id="addtheme"
            value={addTheme}
            onChange={(e) => setAddTheme(e.target.value)}
            placeholder="your-theme from t.me/addtheme/…"
            className="mt-1 h-12 w-full rounded-xl border border-white/10 bg-[#0a0a0f] px-3 text-[16px] text-white outline-none focus:border-violet-500"
          />
          <p className="mt-1 text-xs text-zinc-500">
            Publish the palette in{" "}
            <a
              href="https://core.telegram.org/themes"
              className="text-zinc-300 underline"
              target="_blank"
              rel="noreferrer"
            >
              Telegram Theme Editor
            </a>
            , then paste the shortname. Preview apply:{" "}
            <a href={applyUrl(addTheme || "desert")} className="text-[#2AABEE]">
              t.me/addtheme/{addTheme || "desert"}
            </a>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {fields.map((f) => (
            <label key={f.key} className="text-xs text-zinc-400">
              {f.label}
              <input
                type="color"
                value={toHex(palette[f.key] ?? "#000000")}
                onChange={(e) => setColor(f.key, e.target.value)}
                className="mt-1 h-10 w-full cursor-pointer rounded border border-white/10 bg-transparent"
              />
            </label>
          ))}
        </div>
        <button
          type="button"
          onClick={publish}
          className="flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-violet-600 text-sm font-semibold text-white hover:bg-violet-500"
        >
          {user ? "Publish to gallery" : "Sign in to publish"}
        </button>
        {saved ? <p className="text-center text-sm text-emerald-400">Published.</p> : null}
      </div>
    </div>
  );
}

function toHex(value: string) {
  if (value.startsWith("#") && (value.length === 7 || value.length === 4)) return value;
  return "#7C3AED";
}
