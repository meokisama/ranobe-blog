import ArrowLink from "@/components/ui/arrow-link";
import { SplitWords } from "@/components/ui/reveal";

export default function SectionHead({ jp, title, href, cta }: { jp: string; title: string; href?: string; cta?: string }) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
      <div className="flex items-baseline gap-4">
        <h2 className="display text-[clamp(2.2rem,5.2vw,4.6rem)]">
          <SplitWords text={title} />
        </h2>
        <span className="hidden font-jp text-lg text-muted sm:inline">{jp}</span>
      </div>
      {href && (
        <ArrowLink href={href} className="hidden shrink-0 pb-2 text-muted transition-colors hover:text-ink sm:flex">
          {cta}
        </ArrowLink>
      )}
    </div>
  );
}
