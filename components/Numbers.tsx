"use client";

import { useRef } from "react";
import { numbers } from "@/data/content";
import { gsap, reducedMotion, useGSAP } from "./motion";

export function Numbers() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".number").forEach((row, i) => {
        const big = row.querySelector<HTMLElement>(".number-value")!;
        const { value, suffix } = numbers[i];
        const count = { n: 0 };
        const side = i % 2 ? 1 : -1;
        gsap
          .timeline({ scrollTrigger: { trigger: row, start: "top 78%" } })
          .from(big, { scale: 0.2, xPercent: side * 60, opacity: 0, duration: 1.1, ease: "back.out(1.4)" }, 0)
          .to(count, { n: value, duration: 1.1, ease: "power2.out", onUpdate: () => { big.textContent = `${Math.round(count.n)}${suffix}`; } }, 0)
          .from(row.querySelector(".number-label"), { opacity: 0, x: side * -80, duration: 0.7, ease: "power3.out" }, 0.35);
      });
    },
    { scope: root },
  );

  return (
    <section className="numbers" ref={root}>
      <h2 className="sr">Experience</h2>
      {numbers.map((n) => (
        <p className="number" key={n.label}>
          <span className="number-value">{n.value}{n.suffix}</span>
          <span className="number-label">{n.label}</span>
        </p>
      ))}
    </section>
  );
}
