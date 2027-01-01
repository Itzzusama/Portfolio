"use client";

import { useRef, useState } from "react";
import { bugs } from "@/data/content";
import { ScrollTrigger, useGSAP } from "./motion";

export function BugFixes() {
  const root = useRef<HTMLElement>(null);
  const [fixed, setFixed] = useState(0);
  const done = fixed === bugs.length;

  useGSAP(
    () => {
      const rows = root.current!.querySelectorAll(".bug");
      rows.forEach((row, i) =>
        ScrollTrigger.create({
          trigger: row,
          start: "center 72%",
          onEnter: () => setFixed(i + 1),
          onLeaveBack: () => setFixed(i),
        }),
      );
    },
    { scope: root },
  );

  return (
    <section className={`bugs ${done ? "is-done" : ""}`} ref={root}>
      <div className="bugs-copy">
        <h2>
          <span className="bugs-before" aria-hidden={done}>App acting up?</span>
          <span className="bugs-after" aria-hidden={!done}>All fixed.</span>
        </h2>
        <p>Send me the app someone else left half finished. I find what is wrong, fix it and tell you what it was.</p>
      </div>
      <ul className="bugs-list">
        {bugs.map((b, i) => (
          <li className={`bug ${i < fixed ? "is-fixed" : ""}`} key={b.title}>
            <span className="bug-dot" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path className="bug-x" d="M7 7 17 17M17 7 7 17" />
                <path className="bug-ok" pathLength={1} d="M5 12.5 10 17.5 19 7" />
              </svg>
            </span>
            <span className="bug-text"><b>{b.title}</b><small>{i < fixed ? b.fix : "Open issue"}</small></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
