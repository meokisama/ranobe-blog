// Compresses the images used in posts to WebP under public/posts/<slug>/ and updates their links; remote URLs are downloaded.
// Run `yarn images` before committing a post. Safe to run again: finished images are skipped.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = path.join(ROOT, "posts");
const PUBLIC_DIR = path.join(ROOT, "public");

// Articles show an image at 928px at most, so this covers a 2x screen.
const MAX_WIDTH = 1920;

const isRemote = (src) => /^https?:/.test(src);

async function read(src) {
  if (!isRemote(src)) return fs.readFileSync(path.join(PUBLIC_DIR, src));
  const res = await fetch(src, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${res.status} ${src}`);
  return Buffer.from(await res.arrayBuffer());
}

async function compress(src, slug) {
  const webp = await sharp(await read(src), { animated: true, autoOrient: true })
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toBuffer();

  const dir = path.join(PUBLIC_DIR, "posts", slug);
  const { name } = path.parse(isRemote(src) ? decodeURIComponent(new URL(src).pathname) : src);
  let file = `${name}.webp`;
  for (let i = 2; fs.existsSync(path.join(dir, file)); i++) file = `${name}-${i}.webp`;

  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, file), webp);
  return `/posts/${slug}/${file}`;
}

async function processPost(filename) {
  const slug = filename.replace(/\.mdx$/, "");
  const postFile = path.join(POSTS_DIR, filename);
  let text = fs.readFileSync(postFile, "utf8");

  const sources = new Set([...text.matchAll(/<Figure\b[^>]*?\bsrc="([^"]+)"/g)].map((m) => m[1]));
  let count = 0;
  for (const src of sources) {
    if (!isRemote(src) && src.endsWith(".webp")) continue;
    const next = await compress(src, slug);
    text = text.replaceAll(`src="${src}"`, `src="${next}"`);
    fs.writeFileSync(postFile, text);
    const stillUsed = text.includes(src);
    // Not rmSync: on Windows, Node 24's silently leaves files with a non-ASCII name.
    if (src.startsWith(`/posts/${slug}/`) && !stillUsed) fs.unlinkSync(path.join(PUBLIC_DIR, src));
    count++;
  }
  return count;
}

const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx") && !f.startsWith("."));
const results = await Promise.allSettled(files.map(processPost));

results.forEach((r, i) => {
  if (r.status === "rejected") console.error(`[images] ${files[i]}: ${r.reason.message}`);
});
if (results.some((r) => r.status === "rejected")) process.exitCode = 1;
console.log(`[images] Compressed ${results.reduce((n, r) => n + (r.value ?? 0), 0)} images`);
