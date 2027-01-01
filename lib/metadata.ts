import type { Metadata } from "next";
import { SITE } from "@/lib/site";

type Options = { path: string; title: string; description: string; image?: string };

// Next replaces a parent's openGraph instead of merging into it, so every page needs the whole object, image included.
export function pageMetadata({ path, title, description, image = "/opengraph-image.jpg" }: Options): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: image, siteName: SITE.name, type: "website", locale: "vi_VN" },
    twitter: { card: "summary_large_image", title, description, images: image },
  };
}
