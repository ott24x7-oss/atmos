import Link from "next/link";
import { ArrowRight, Eye, Palette, Zap } from "lucide-react";
import { ThemeGrid } from "@/components/ThemeGrid";
import { ThemePreview } from "@/components/ThemePreview";
import { categories } from "@/data/categories";
import { catalog, getFeatured } from "@/data/themes";

export default function Home() {
  const featured = getFeatured();
  const hero = featured[2] ?? catalog[0];

  return (
    <div className="space-y-20">
      <section className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-violet-300">
            {catalog.length}+ original palettes
          </p>
          <h1 className="mt-3 max-w-xl font-heading text-5xl leading-[1.08] tracking-tight text-white sm:text-6xl">
            Telegram themes you can see before you apply.
          </h1>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-zinc-400">
            Browse day, night, AMOLED, and glass variants. Preview the chat live. Apply in one tap
            through an official <span className="text-zinc-200">t.me/addtheme</span> link — no
            Telegram login on this site.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/themes"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#0a0a0f] hover:bg-zinc-200"
            >
              Browse themes
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/studio"
              className="inline-flex h-12 items-center rounded-full bg-violet-600 px-6 text-sm font-semibold text-white hover:bg-violet-500"
            >
              Open Studio
            </Link>
          </div>
        </div>
        <div className="flex justify-center">
          <ThemePreview
            palette={hero.variants.night.android}
            platform="android"
            name={hero.name}
            image={hero.image}
            variant="night"
          />
        </div>
      </section>

      <section>
        <h2 className="font-heading text-2xl text-white">Browse by category</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className="rounded-2xl border border-white/8 bg-[#12121a] p-5 hover:border-white/16"
            >
              <h3 className="font-heading text-lg text-white">{c.name}</h3>
              <p className="mt-1 text-sm text-zinc-400">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 className="font-heading text-2xl text-white">Featured</h2>
          <Link href="/themes" className="text-sm text-zinc-400 hover:text-white">
            View all
          </Link>
        </div>
        <ThemeGrid themes={featured} />
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            icon: Eye,
            title: "Live preview",
            body: "Every theme renders as a real chat — bubbles, header, input — before you touch Telegram.",
          },
          {
            icon: Zap,
            title: "Official apply links",
            body: "One tap opens t.me/addtheme. Telegram shows its own preview. We never see your account.",
          },
          {
            icon: Palette,
            title: "Creator Studio",
            body: "Design a palette, generate day/night/AMOLED/glass, publish to the gallery.",
          },
        ].map((f) => (
          <div key={f.title} className="rounded-2xl border border-white/8 bg-[#12121a] p-6">
            <f.icon className="size-5 text-violet-400" aria-hidden />
            <h3 className="mt-3 font-heading text-lg text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
