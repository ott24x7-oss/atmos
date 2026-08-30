import { notFound } from "next/navigation";
import { BrowseClient } from "@/components/BrowseClient";
import { categories } from "@/data/categories";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  return { title: cat ? `${cat.name} themes` : "Category" };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  return <BrowseClient initialCategory={cat.slug} title={`${cat.name} themes`} subtitle={cat.blurb} />;
}
