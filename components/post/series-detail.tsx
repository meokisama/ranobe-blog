import { ArrowUpRight } from "lucide-react";

type Field =
  | "jp"
  | "vn"
  | "romaji"
  | "publisher"
  | "author"
  | "illustrator"
  | "release"
  | "category"
  | "volume"
  | "en_trans"
  | "en_trans_url"
  | "vi_trans"
  | "vi_trans_url"
  | "safety";

function Translation({ label, url }: { label?: string; url?: string }) {
  if (!label) return null;
  if (!url) return <span>{label}</span>;
  return (
    <a href={url} target="_blank" rel="noreferrer" className="group/t inline-flex items-center gap-1">
      {label}
      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/t:rotate-45" />
    </a>
  );
}

function Blossom({ className }: { className: string }) {
  return (
    <svg viewBox="-2.1 -2.1 4.2 4.2" aria-hidden className={className} stroke="currentColor" strokeWidth={0.012}>
      {[0, 72, 144, 216, 288].map((turn) => (
        <path
          key={turn}
          d="M0-.06C-.74-.55-.95-1.55-.26-2L0-1.74 .26-2C.95-1.55 .74-.55 0-.06Z"
          transform={`rotate(${turn})`}
          fill="currentColor"
          fillOpacity={0.16}
        />
      ))}
      {Array.from({ length: 15 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 24})`}>
          <path d={i % 3 ? "M0-.1V-.62" : "M0-.1V-.86"} />
          <circle cy={i % 3 ? -0.65 : -0.89} r={0.035} fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

export default function SeriesDetail(d: Partial<Record<Field, string>>) {
  const translations = (d.en_trans || d.vi_trans) && (
    <span className="flex flex-wrap gap-x-4 gap-y-1">
      <Translation label={d.en_trans} url={d.en_trans_url} />
      <Translation label={d.vi_trans} url={d.vi_trans_url} />
    </span>
  );
  const facts = [
    { label: "Tác giả", value: d.author },
    { label: "Minh hoạ", value: d.illustrator },
    { label: "NXB", value: d.publisher },
    { label: "Phát hành", value: d.release },
    { label: "Số tập", value: d.volume },
    { label: "Bản dịch", value: translations },
    { label: "Thể loại", value: d.category, wide: true },
    { label: "Độ an toàn", value: d.safety, wide: true },
  ].filter((fact) => fact.value);

  return (
    <aside className="relative isolate !my-12 !max-w-[46rem] overflow-hidden rounded-sm border border-line bg-surface px-6 py-8 font-sans before:pointer-events-none before:absolute before:inset-1.5 before:border before:border-line md:!my-16 md:px-10 md:py-11">
      <Blossom className="absolute -bottom-20 -right-20 -z-10 size-56 rotate-12 text-accent opacity-30 md:-bottom-28 md:-right-28 md:size-80 md:opacity-40" />

      {d.jp && (
        <p lang="ja" className="font-jp text-[1.45rem] font-bold leading-[1.45] tracking-[0.02em] text-ink text-balance md:text-[1.75rem]">
          {d.jp}
        </p>
      )}
      {d.romaji && <p className="label mt-3 text-muted">{d.romaji}</p>}
      {d.vn && <p className="mt-2.5 font-serif text-[1.02rem] italic leading-relaxed text-muted">{d.vn}</p>}

      <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-line pt-7 sm:grid-cols-3 sm:gap-x-6">
        {facts.map((fact) => (
          <div key={fact.label} className={fact.wide ? "col-span-full" : "min-w-0"}>
            <dt className="label text-muted">{fact.label}</dt>
            <dd className="mt-1.5 font-display text-[1.05rem] italic leading-snug text-ink md:text-lg">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
