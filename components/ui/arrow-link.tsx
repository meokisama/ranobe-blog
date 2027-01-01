import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ArrowLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={cn("group label items-center gap-2", className)}>
      {children}
      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:rotate-45" />
    </Link>
  );
}
