import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Archive from "@/components/blog/archive";
import PageTitle from "@/components/blog/page-title";
import { pageMetadata } from "@/lib/metadata";
import { getCategoryCounts, getPostsByCategory } from "@/lib/posts";
import { CATEGORIES, getCategoryBySlug } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategoryBySlug((await params).category);
  if (!category) return {};
  return pageMetadata({ path: `/blog/category/${category.slug}`, title: category.title, description: category.description });
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const posts = getPostsByCategory(slug);

  return (
    <>
      <PageTitle
        jp={category.kanji}
        title={category.name}
        count={posts.length}
        description={category.description}
      />
      <Archive posts={posts} counts={getCategoryCounts()} active={slug} />
    </>
  );
}
