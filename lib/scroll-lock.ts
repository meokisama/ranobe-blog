import { useEffect } from "react";

// A count, because two overlays can be open at once.
let locks = 0;

export const isScrollLocked = () => locks > 0;

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    locks++;
    document.documentElement.style.overflow = "hidden";
    return () => {
      if (--locks === 0) document.documentElement.style.overflow = "";
    };
  }, [locked]);
}
