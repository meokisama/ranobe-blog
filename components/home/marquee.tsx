import { cn } from "@/lib/utils";

const WORDS = [
  { text: "Rom-com", jp: "ラブコメ" },
  { text: "Isekai", jp: "異世界" },
  { text: "Bí ẩn", jp: "ミステリー" },
  { text: "Thanh xuân", jp: "青春" },
  { text: "Giả tưởng", jp: "ファンタジー" },
  { text: "Bi kịch", jp: "悲劇" },
];

// The animation moves the strip by half its width, so its two halves must be identical.
const STRIP = [...WORDS, ...WORDS, ...WORDS, ...WORDS];

export default function Marquee() {
  return (
    <section aria-hidden className="mt-24 flex select-none overflow-hidden border-y border-line py-6 md:mt-36 md:py-8">
      <div className="flex shrink-0 animate-marquee items-center">
        {STRIP.map((word, i) => (
          <span key={i} className="flex shrink-0 items-center">
            <span className={cn("display px-[3vw] text-[clamp(3.5rem,11vw,10rem)] italic leading-[1.05]", i % 2 === 0 && "text-stroke")}>{word.text}</span>
            <span className="font-jp text-[clamp(1rem,2vw,1.75rem)] text-accent">{word.jp}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
