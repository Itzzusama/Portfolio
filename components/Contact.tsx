"use client";

import { useRef } from "react";
import { person } from "@/data/content";
import { LinkedIn } from "./icons";
import { Mark } from "./Mark";
import { gsap, reducedMotion, useGSAP } from "./motion";
import { WhatsAppButton } from "./WhatsAppPicker";

export function Contact() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q(".horizon"), {
        yPercent: 12, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 25%", scrub: 0.15 },
      });
      // Plays by itself once in view, so nothing is ever left half faded at the end of the page.
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 62%" }, defaults: { ease: "back.out(1.5)" } })
        .from(q(".contact-mark"), { scale: 0.2, rotate: -160, opacity: 0, duration: 1 }, 0)
        .from(q("h2"), { y: 70, opacity: 0, duration: 0.8 }, 0.12)
        .from(q(".contact-lead"), { y: 40, opacity: 0, duration: 0.6 }, 0.28)
        .from(q(".contact-row > *"), { y: 46, scale: 0.8, opacity: 0, stagger: 0.08, duration: 0.6 }, 0.38);
    },
    { scope: root },
  );

  return (
    <footer className="contact" id="contact" ref={root}>
      <div className="contact-in">
        <Mark className="contact-mark" />
        <h2>Got an idea?</h2>
        <p className="contact-lead">Tell me what you need. A sentence or two is enough to start.</p>
        <div className="contact-row">
          <WhatsAppButton />
          <a className="btn btn-line" href={`mailto:${person.email}?subject=New%20project`}>Email me</a>
          <a className="btn btn-line" href={person.fiverr} target="_blank" rel="noreferrer">Hire me on Fiverr</a>
          <a className="btn btn-line" href={person.linkedin} target="_blank" rel="noreferrer"><LinkedIn />LinkedIn</a>
        </div>
      </div>
      <div className="contact-foot">
        <div className="horizon" />
        <span>{person.name}</span>
        <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={`mailto:${person.email}`}>{person.email}</a>
      </div>
    </footer>
  );
}
