import path from "node:path";
import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import sharp from "sharp";
import SeriesDetail from "@/components/post/series-detail";

async function Figure({ src, alt }: { src: string; alt?: string }) {
  const { width, height } = await sharp(path.join(process.cwd(), "public", src)).metadata();
  return (
    <figure>
      <Image
        src={src}
        alt={alt ?? ""}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 928px, 100vw"
        // With an auto width, the image is 0px tall until it loads and then pushes the text down.
        style={{ width: `min(100%, ${width}px, ${((88 * width) / height).toFixed(2)}svh)` }}
        className="mx-auto h-auto rounded-sm bg-surface"
      />
      {alt && <figcaption className="mt-3 text-center font-sans text-[0.8rem] text-muted">{alt}</figcaption>}
    </figure>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    SeriesDetail,
    Figure,
    a: ({ href = "", ...props }) => {
      const external = /^https?:\/\//.test(href);
      return <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...props} />;
    },
  };
}
