import PageTitle from "@/components/blog/page-title";
import { ChapterList } from "@/components/home/chapters";
import { pageMetadata } from "@/lib/metadata";
import { CATEGORIES } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/blog/category",
  title: "Chuyên mục",
  description: "Các chuyên mục bài viết trên Ranobe.",
});

export default function CategoriesPage() {
  return (
    <>
      <PageTitle
        jp="目次"
        title="Mục lục"
        description={`${CATEGORIES.length} chương, mỗi chương một cách nhìn khác nhau về light novel.`}
      />
      <section className="gutter">
        <div className="border-t border-line">
          <ChapterList />
        </div>
      </section>
    </>
  );
}
