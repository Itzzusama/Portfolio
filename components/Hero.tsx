"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { alsoLive, apps } from "@/data/content";
import { Letters } from "./Letters";
import { Mark } from "./Mark";
import { gsap, reducedMotion, useGSAP } from "./motion";
import { WhatsAppButton } from "./WhatsAppPicker";

const COLS = 9;
const ROWS = 7;
const icons = [...apps.map((a) => a.icon), alsoLive[1].icon];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q(".hero-copy > :not(h1)"), { y: 46, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, delay: 0.55 });
      gsap.from(q(".hero-mark"), { scale: 0.4, rotate: -70, opacity: 0, duration: 1.6, ease: "expo.out" });
      gsap.from(q(".horizon"), { yPercent: 18, duration: 1.8, ease: "expo.out" });

      // The wall shows through the ring, so its edge follows the ring as it grows.
      const mark = q(".hero-mark")[0];
      const wall = q(".wall")[0] as HTMLElement;
      const hole = { open: 0 };
      const cut = () => {
        const pin = q(".hero-pin")[0].getBoundingClientRect();
        const ring = q(".hero-ring")[0].getBoundingClientRect();
        const r = ring.width * 0.352 * Number(gsap.getProperty(mark, "scaleX")) * hole.open;
        wall.style.clipPath = `circle(${r}px at ${ring.left + ring.width / 2 - pin.left}px ${ring.top + ring.height / 2 - pin.top}px)`;
      };

      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.15, invalidateOnRefresh: true },
          defaults: { ease: "none" },
          onUpdate: cut,
        })
        .to(mark, { scale: 13, duration: 0.62, ease: "power2.in" }, 0)
        .to(q(".mark-a"), { opacity: 0, duration: 0.14 }, 0.04)
        .to(hole, { open: 1, duration: 0.16, ease: "power1.out" }, 0.1)
        .to(q(".hero-copy"), { y: -140, opacity: 0, duration: 0.3 }, 0.02)
        .fromTo(q(".wall-grid"), { scale: 2.1, rotate: -24 }, { scale: 1, rotate: -9, duration: 1, ease: "power1.out" }, 0)
        .fromTo(q(".wall-note"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.14 }, 0.72);
    },
    { scope: root },
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-pin">
        <div className="horizon" />
        <div className="hero-copy">
          <Letters as="h1" text="Apps and websites, built properly." />
          <p>
            I&rsquo;m Usama Aman. I build iPhone and Android apps in React Native, make websites, and fix the ones that
            are acting up.
          </p>
          <div className="row">
            <WhatsAppButton />
            <Link className="link" href="/portfolio">See the portfolio</Link>
          </div>
        </div>
        <div className="wall" aria-hidden="true">
          <div className="wall-grid">
            {Array.from({ length: COLS * ROWS }, (_, i) => {
              const col = i % COLS;
              const row = Math.floor(i / COLS);
              return (
                <span key={i}><Image src={icons[(col + row * 3) % icons.length]} alt="" width={200} height={200} sizes="200px" /></span>
              );
            })}
          </div>
          <p className="wall-note">50+ apps shipped.</p>
        </div>
        <div className="hero-ring"><div className="hero-mark"><Mark /></div></div>
      </div>
    </section>
  );
}
