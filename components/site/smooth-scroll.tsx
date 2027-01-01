"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { isScrollLocked } from "@/lib/scroll-lock";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.11,
      anchors: true,
      autoRaf: true,
      stopInertiaOnNavigate: true,
      // Lenis scrolls from script, which `overflow: hidden` doesn't block.
      virtualScroll: () => !isScrollLocked(),
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
