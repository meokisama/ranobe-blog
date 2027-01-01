"use client";

import { motion } from "motion/react";
import { cn, EASE_OUT_EXPO } from "@/lib/utils";

type RevealProps = { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "li" };

export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </Tag>
  );
}

type SplitWordsProps = { text: string; delay?: number; stagger?: number; onView?: boolean };

export function SplitWords({ text, delay = 0, stagger = 0.045, onView = true }: SplitWordsProps) {
  const words = text.split(" ");
  const visible = { y: "0%", rotate: 0 };
  return (
    <span aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          // Letters reach up to 0.19em past their own width (ữ, an italic l), and overflow-hidden cuts that off.
          className={cn(
            "-mb-[0.18em] -ml-[0.2em] -mt-[0.22em] inline-block overflow-hidden px-[0.2em] pb-[0.18em] pt-[0.22em] align-bottom",
            i < words.length - 1 ? "mr-[0.04em]" : "-mr-[0.2em]",
          )}
        >
          <motion.span
            className="inline-block origin-bottom-left will-change-transform"
            initial={{ y: "115%", rotate: 4 }}
            {...(onView ? { whileInView: visible, viewport: { once: true, margin: "0px 0px -8% 0px" } } : { animate: visible })}
            transition={{ duration: 1.1, delay: delay + i * stagger, ease: EASE_OUT_EXPO }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
