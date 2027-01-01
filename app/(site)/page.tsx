import type { Metadata } from "next";
import Hero from "@/components/home/hero";
import Splash from "@/components/home/splash";
import Petals from "@/components/home/petals";
import Latest from "@/components/home/latest";
import Marquee from "@/components/home/marquee";
import Chapters from "@/components/home/chapters";
import Reel from "@/components/home/reel";
import Authors from "@/components/home/authors";
import { getAllPosts, getPostsByCategory } from "@/lib/posts";
import { AUTHORS, getAuthor, getCategoryBySlug } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

function CategoryShelf({ slug, title, accent, caption }: { slug: string; title: string; accent: string; caption: string }) {
  const category = getCategoryBySlug(slug)!;
  const posts = getPostsByCategory(slug);
  return (
    <Reel
      caption={caption}
      title={title}
      accent={accent}
      description={`${category.description} ${posts.length} bài viết.`}
      href={`/blog/category/${slug}`}
      backdrop={category.kanji}
      backdropJp
      posts={posts}
      closing={{
        eyebrow: "Chuyên mục",
        title: "Mở",
        accent: category.name,
        text: `Xem cả ${posts.length} bài của chuyên mục dưới dạng danh sách.`,
      }}
    />
  );
}

export default function HomePage() {
  const posts = getAllPosts();

  const heroItems = posts.slice(0, 12).map((p) => ({
    slug: p.slug,
    title: p.title,
    thumbnail: p.thumbnail,
    label: p.label,
  }));

  const christmas = getPostsByCategory("12-ngay-giang-sinh");
  const years = [...new Set(christmas.map((p) => p.date.slice(0, 4)))];
  const latestSeason = christmas.filter((p) => p.date.startsWith(years[0])).reverse();

  const counts = Object.fromEntries(
    AUTHORS.map((a) => [a.username, posts.filter((p) => getAuthor(p.author)?.username === a.username).length]),
  );

  return (
    <>
      <Splash />
      <Petals />
      <Hero items={heroItems} />
      <Latest posts={posts.slice(0, 7)} />
      <Marquee />
      <Chapters />
      <CategoryShelf slug="xa-hoi-tren-giay" title="Xã Hội" accent="Trên Giấy" caption="紙の上の社会" />
      <Reel
        caption="聖夜の十二冊"
        title="12 Ngày"
        accent="Giáng Sinh"
        description={`Mỗi mùa đông, mười hai bộ light novel được điểm mặt trong mười hai ngày trước lễ Giáng Sinh. ${christmas.length} bài qua ${years.length} mùa.`}
        href="/blog/category/12-ngay-giang-sinh"
        backdrop="12"
        season={`’${years[0].slice(2)}`}
        posts={latestSeason}
        closing={{
          eyebrow: "Còn nữa",
          title: "Những mùa",
          accent: "trước",
          text: `Xem trọn bộ ${christmas.length} bài của cả ${years.length} mùa Giáng Sinh.`,
        }}
      />
      <CategoryShelf slug="ki-su-gia" title="Kí Sự" accent="Giả" caption="偽りの記録" />
      <CategoryShelf slug="phong-van" title="Phỏng" accent="Vấn" caption="インタビュー" />
      <Authors counts={counts} />
    </>
  );
}
