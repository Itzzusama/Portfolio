import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Go = (to: number | string, done: () => void) => void;
const jump: Go = (to, done) => {
  if (typeof to === "number") window.scrollTo({ top: to });
  else document.querySelector(to)?.scrollIntoView();
  done();
};
/** Scrolls the page. SmoothScroll swaps in Lenis while it is running. */
export const scroller: { go: Go; jump: Go; slide: (y: number, smooth: boolean) => void } = {
  go: jump,
  jump,
  slide: (y, smooth) => window.scrollTo({ top: y, behavior: smooth ? "smooth" : "instant" }),
};

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0..1 position of x between a and b */
export const span = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
export const smooth = (x: number) => x * x * (3 - 2 * x);

export { gsap, ScrollTrigger, useGSAP };
