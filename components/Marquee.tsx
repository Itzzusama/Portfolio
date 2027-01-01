"use client";

import { useRef } from "react";
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from "./motion";

const rows = [["Apps", "Websites", "Bug fixes"], ["iPhone", "Android", "Web"]];

/** Two ribbons that slide with the scroll and lean when you scroll fast. */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const lines = gsap.utils.toArray<HTMLElement>(".ribbon-line");
      lines.forEach((line, i) =>
        gsap.fromTo(line, { xPercent: i ? -38 : 0 }, {
          xPercent: i ? 0 : -38, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.15 },
        }),
      );
      const lean = gsap.quickTo(lines, "skewX", { duration: 0.5, ease: "power3" });
      ScrollTrigger.create({
        trigger: root.current, start: "top bottom", end: "bottom top",
        onUpdate: (s) => lean(gsap.utils.clamp(-24, 24, s.getVelocity() / -110)),
      });
      const settle = () => lean(0);
      ScrollTrigger.addEventListener("scrollEnd", settle);
      return () => ScrollTrigger.removeEventListener("scrollEnd", settle);
    },
    { scope: root },
  );

  return (
    <div className="ribbons" ref={root} aria-hidden="true">
      {rows.map((words, r) => (
        <div className="ribbon" key={r}>
          <div className="ribbon-line">
            {Array.from({ length: 5 }, (_, i) => words.map((w) => <span key={`${i}${w}`}>{w}</span>))}
          </div>
        </div>
      ))}
    </div>
  );
}
