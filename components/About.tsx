"use client";

import Image from "next/image";
import { useRef } from "react";
import { about, person } from "@/data/content";
import { Mark } from "./Mark";
import { gsap, reducedMotion, useGSAP } from "./motion";

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.fromTo(q(".about-say span"), { opacity: 0.14 }, {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: q(".about-say"), start: "top 78%", end: "bottom 48%", scrub: 0.15 },
      });
      gsap.fromTo(q(".portrait-ring"), { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: q(".portrait"), start: "top 90%", end: "center 45%", scrub: 0.15 },
      });
      gsap.from(q(".portrait > svg"), {
        rotate: -120, ease: "none",
        scrollTrigger: { trigger: q(".portrait"), start: "top 90%", end: "center 45%", scrub: 0.15 },
      });
      gsap.from(q(".portrait-in"), {
        scale: 0.35, rotate: 25, ease: "none",
        scrollTrigger: { trigger: q(".portrait"), start: "top 95%", end: "center 55%", scrub: 0.15 },
      });
      q(".about-facts > div").forEach((row, i) =>
        gsap.from(row, { x: i % 2 ? 120 : -120, opacity: 0, duration: 0.8, ease: "back.out(1.5)", scrollTrigger: { trigger: row, start: "top 90%" } }),
      );
    },
    { scope: root },
  );

  return (
    <section className="about" id="about" ref={root}>
      <h2 className="sr">About me</h2>
      <p className="about-say">{about.statement.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>
      <div className="about-row">
        <div className="portrait">
          <div className="portrait-in">
            {person.photo ? <Image src={person.photo} alt={person.name} fill sizes="(max-width: 820px) 80vw, 460px" /> : <Mark />}
          </div>
          <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <path className="portrait-ring" pathLength={1} strokeDasharray="1" d="M47 22.700A94 94 0 1 0 153 22.700" stroke="#C7A46A" strokeWidth="7" strokeLinecap="round" />
          </svg>
        </div>
        <dl className="about-facts">
          {about.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
