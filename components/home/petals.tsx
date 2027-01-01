"use client";

import { useEffect, useRef } from "react";

const SPRITE = 96;
// Far, middle, near: the blur in sprite pixels, and the opacity. The near ones are out of focus.
const LAYERS = [
  [1.5, 0.28],
  [0, 0.42],
  [9, 0.16],
] as const;

type Petal = { x: number; y: number; depth: number; layer: number; box: number; turn: number; spin: number; flip: number; tumble: number; sway: number };

function sprite(colour: string, blur: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SPRITE;
  const ctx = canvas.getContext("2d")!;
  // Where canvas filters are missing the near petals are only fainter.
  ctx.filter = `blur(${blur}px)`;
  ctx.translate(SPRITE / 2, SPRITE / 2);
  ctx.scale(SPRITE * 0.26, SPRITE * 0.32);
  ctx.beginPath();
  ctx.moveTo(0, 1);
  ctx.bezierCurveTo(-0.75, 0.75, -0.7, -0.55, -0.12, -1);
  ctx.lineTo(0, -0.82);
  ctx.lineTo(0.12, -1);
  ctx.bezierCurveTo(0.7, -0.55, 0.75, 0.75, 0, 1);
  ctx.fillStyle = colour;
  ctx.fill();
  const light = ctx.createLinearGradient(0, -1, 0, 1);
  light.addColorStop(0, "rgb(255 255 255 / 0.45)");
  light.addColorStop(1, "rgb(255 255 255 / 0)");
  ctx.fillStyle = light;
  ctx.fill();
  return canvas;
}

export default function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let sprites: HTMLCanvasElement[] = [];
    const dye = () => {
      const colour = getComputedStyle(canvas).getPropertyValue("--accent");
      sprites = LAYERS.map(([blur]) => sprite(colour, blur));
    };
    const themed = new MutationObserver(dye);
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    dye();

    let width = 0;
    let height = 0;
    let ratio = 1;
    let petals: Petal[] = [];
    const fit = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const count = Math.min(30, Math.max(10, Math.round((width * height) / 55000)));
      petals = Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          depth,
          layer: depth < 0.4 ? 0 : depth < 0.8 ? 1 : 2,
          box: 14 + depth * depth * 52,
          turn: Math.random() * 6.28,
          spin: (Math.random() - 0.5) * 1.2,
          flip: Math.random() * 6.28,
          tumble: 0.6 + Math.random() * 1.4,
          sway: Math.random() * 6.28,
        };
      }).sort((a, b) => a.depth - b.depth);
    };
    const sized = new ResizeObserver(fit);
    sized.observe(canvas);

    let frame = 0;
    let last = performance.now();
    let seen = window.scrollY;
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const moved = window.scrollY - seen;
      seen = window.scrollY;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const petal of petals) {
        petal.sway += dt * (0.6 + petal.depth);
        petal.x += (6 + 12 * petal.depth + Math.sin(petal.sway) * 16) * dt;
        petal.y += (12 + 26 * petal.depth) * dt - moved * (0.1 + 0.35 * petal.depth);
        petal.turn += petal.spin * dt;
        petal.flip += petal.tumble * dt;
        if (petal.x > width + petal.box) petal.x = -petal.box;
        if (petal.y < -petal.box || petal.y > height + petal.box) {
          // Wrapped, not reset to an edge: a jump to an anchor would line every petal up there.
          const span = height + 2 * petal.box;
          petal.y = ((((petal.y + petal.box) % span) + span) % span) - petal.box;
          petal.x = Math.random() * width;
        }

        ctx.setTransform(ratio, 0, 0, ratio, petal.x * ratio, petal.y * ratio);
        ctx.rotate(petal.turn);
        ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(petal.flip)));
        ctx.globalAlpha = LAYERS[petal.layer][1];
        ctx.drawImage(sprites[petal.layer], -petal.box / 2, -petal.box / 2, petal.box, petal.box);
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      themed.disconnect();
    };
  }, []);

  // lvh, not the visible height: a phone's address bar sliding away would resize the canvas and scatter the petals again.
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 h-lvh w-full" />;
}
