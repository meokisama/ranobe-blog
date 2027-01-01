import { cache } from "react";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { CATEGORIES, getCategoryByName } from "@/lib/site";
import { removeAccents } from "@/lib/utils";

export interface Post {
  slug: string;
  fullTitle: string;
  title: string;
  kicker: string;
  /** The kicker, or the category when the title has no kicker. */
  label: string;
  author: string;
  thumbnail: string;
  date: string;
  description: string;
  category: string;
  categorySlug: string;
  readingMinutes: number;
  jp: string;
  romaji: string;
}

export interface SearchEntry {
  slug: string;
  title: string;
  category: string;
  date: string;
  thumbnail: string;
  /** Title, details and content, without accents and in lower case. */
  t: string;
  d: string;
  c: string;
}

const POSTS_DIR = path.join(process.cwd(), "posts");

// "[Giáng sinh 2024] Ai đã sát hại anh hùng?" has the kicker "Giáng sinh 2024".
function splitTitle(full: string): { kicker: string; title: string } {
  const m = /^\[(.+?)\]\s*(.+)$/.exec(full);
  return m ? { kicker: m[1], title: m[2] } : { kicker: "", title: full };
}

function seriesDetail(content: string): Record<string, string> {
  const tag = /<SeriesDetail\b([^>]*)\/>/.exec(content);
  if (!tag) return {};
  return Object.fromEntries([...tag[1].matchAll(/(\w+)="([^"]*)"/g)].map(([, name, value]) => [name, value.replace(/&quot;/g, '"')]));
}

function plainText(content: string): string {
  return content
    .replace(/<SeriesDetail\b[^>]*\/>/g, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<\/?[A-Za-z][^>]*>/g, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/[#*_~`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("."))
    .map((f) => f.replace(/\.mdx$/, ""));
}

// React's cache lasts one request, so an edited post shows up in dev without a restart.
const readPosts = cache(() =>
  getPostSlugs()
    .map((slug) => {
      const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, `${slug}.mdx`), "utf8"));
      const fullTitle = String(data.title ?? "Untitled");
      const { kicker, title } = splitTitle(fullTitle);
      const category = String(data.category ?? "");
      const { jp = "", romaji = "" } = seriesDetail(content);
      const words = content
        .replace(/<[^>]+>/g, " ")
        .split(/\s+/)
        .filter(Boolean).length;

      const post: Post = {
        slug,
        fullTitle,
        title,
        kicker,
        label: kicker || category,
        author: String(data.author ?? ""),
        thumbnail: String(data.thumbnail ?? ""),
        // YAML parses a date written without quotes into a Date.
        date: data.publishDate instanceof Date ? data.publishDate.toISOString().slice(0, 10) : String(data.publishDate ?? "1970-01-01"),
        description: String(data.description ?? ""),
        category,
        categorySlug: getCategoryByName(category)?.slug ?? "",
        readingMinutes: Math.max(1, Math.round(words / 230)),
        jp,
        romaji,
      };
      return { post, content };
    })
    .sort((a, b) => +new Date(b.post.date) - +new Date(a.post.date) || a.post.slug.localeCompare(b.post.slug)),
);

export function getAllPosts(): Post[] {
  return readPosts().map(({ post }) => post);
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getPostsByCategory(slug: string): Post[] {
  return getAllPosts().filter((p) => p.categorySlug === slug);
}

export function getCategoryCounts(): Record<string, number> {
  return Object.fromEntries(CATEGORIES.map((c) => [c.slug, getPostsByCategory(c.slug).length]));
}

export function getSearchIndex(): SearchEntry[] {
  return readPosts().map(({ post, content }) => {
    const details = Object.entries(seriesDetail(content)).flatMap(([name, value]) => (name.endsWith("_url") ? [] : value));
    return {
      slug: post.slug,
      title: post.fullTitle,
      category: post.category,
      date: post.date,
      thumbnail: post.thumbnail,
      t: removeAccents(post.fullTitle),
      d: removeAccents([post.description, post.author, post.category, ...details].join(" ")),
      c: removeAccents(plainText(content)),
    };
  });
}
