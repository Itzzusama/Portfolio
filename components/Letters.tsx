"use client";

import { useRef } from "react";
import { gsap, reducedMotion, useGSAP } from "./motion";

type Props = { text: string; as?: "h1" | "h2"; className?: string };

/** A headline whose letters drop in, then lift and turn gold near the pointer. */
export function Letters({ text, as: Tag = "h2", className = "" }: Props) {
  const root = useRef<HTMLHeadingElement>(null);

  useGSAP(
    (_, contextSafe) => {
      if (reducedMotion()) return;
      const el = root.current!;
      const letters = gsap.utils.toArray<HTMLElement>(".letter", el);
      gsap.from(letters, {
        yPercent: 130, rotate: () => gsap.utils.random(-50, 50), opacity: 0, duration: 1.1, ease: "back.out(1.9)",
        stagger: { each: 0.022, from: "random" }, delay: Tag === "h1" ? 0.15 : 0,
        scrollTrigger: Tag === "h1" ? undefined : { trigger: el, start: "top 82%" },
        onComplete: () => { ready = true; },
      });

      let ready = false;
      if (!matchMedia("(hover: hover)").matches) return;
      const lift = letters.map((l) => gsap.quickTo(l, "y", { duration: 0.45, ease: "power3" }));
      const tilt = letters.map((l) => gsap.quickTo(l, "rotation", { duration: 0.45, ease: "power3" }));
      const move = contextSafe!((e: PointerEvent) => {
        if (!ready) return;
        letters.forEach((l, i) => {
          const r = l.getBoundingClientRect();
          const dx = r.left + r.width / 2 - e.clientX;
          const near = Math.max(0, 1 - Math.hypot(dx, r.top + r.height / 2 - e.clientY) / (r.height * 1.7));
          lift[i](-near * r.height * 0.24);
          tilt[i](near * gsap.utils.clamp(-14, 14, dx * 0.12));
          l.style.setProperty("--near", near.toFixed(2));
        });
      });
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    },
    { scope: root },
  );

  return (
    <Tag className={`letters ${className}`} ref={root} aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span className="word" key={w} aria-hidden="true">
          {[...word].map((c, i) => <span className="letter" key={i}>{c}</span>)}
        </span>
      ))}
    </Tag>
  );
}
