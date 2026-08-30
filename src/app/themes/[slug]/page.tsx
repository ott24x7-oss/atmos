import Link from "next/link";
import type { Metadata } from "next";
import { CustomThemeLoader } from "@/components/CustomThemeLoader";
import { ThemeDetail } from "@/components/ThemeDetail";
import { ThemeGrid } from "@/components/ThemeGrid";
import { catalog } from "@/data/themes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return catalog.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const theme = catalog.find((t) => t.slug === slug);
  if (!theme) return { title: "Theme" };
  return {
    title: `${theme.name} Telegram theme`,
    description: theme.description,
  };
}

export default async function ThemePage({ params }: Props) {
  const { slug } = await params;
  const theme = catalog.find((t) => t.slug === slug);
  if (!theme) return <CustomThemeLoader slug={slug} />;

  const related = catalog
    .filter((t) => t.category === theme.category && t.slug !== theme.slug)
    .slice(0, 4);

  return (
    <article>
      <p className="mb-6 text-sm text-zinc-500">
        <Link href="/themes" className="hover:text-white">
          Themes
        </Link>
        <span className="mx-2">/</span>
        {theme.name}
      </p>
      <ThemeDetail theme={theme} />
      <section className="mt-16">
        <h2 className="font-heading text-2xl text-white">More in {theme.category}</h2>
        <div className="mt-5">
          <ThemeGrid themes={related} />
        </div>
      </section>
    </article>
  );
}
