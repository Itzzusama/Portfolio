"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, reducedMotion, scroller, ScrollTrigger } from "./motion";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const path = usePathname();

  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.2, anchors: true });
    scroller.go = (to, done) => lenis.scrollTo(to, { onComplete: done });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      scroller.go = scroller.jump;
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Scroll positions are measured in advance, so measure again whenever the page grows or shrinks.
  useEffect(() => {
    let height = document.body.offsetHeight;
    let timer = 0;
    const watch = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return;
      height = document.body.offsetHeight;
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    watch.observe(document.body);
    return () => {
      clearTimeout(timer);
      watch.disconnect();
    };
  }, []);

  // A new page has new heights, and may have been opened at a section.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(id);
  }, [path]);

  return <>{children}</>;
}
