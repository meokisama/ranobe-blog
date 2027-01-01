import { useSyncExternalStore } from "react";

export const SPLASH_SEEN_KEY = "splash_seen";

type Phase = "playing" | "revealed" | "done";

let phase: Phase = typeof window !== "undefined" && sessionStorage.getItem(SPLASH_SEEN_KEY) === "1" ? "done" : "playing";
let started = false;
const listeners = new Set<() => void>();

function setPhase(next: Phase) {
  phase = next;
  listeners.forEach((notify) => notify());
}

export function startSplash() {
  if (started || phase === "done") return;
  started = true;
  sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
  // Just before the white fades, so the hero's 3D scene doesn't render behind the splash.
  setTimeout(() => setPhase("revealed"), 6400);
  setTimeout(() => setPhase("done"), 9000);
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function useSplashPhase() {
  return useSyncExternalStore<Phase>(
    subscribe,
    () => phase,
    () => "playing",
  );
}
