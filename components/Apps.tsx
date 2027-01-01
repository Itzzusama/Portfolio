"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { App } from "@/data/content";
import { gsap, ScrollTrigger, useGSAP } from "./motion";
import { StoreLinks } from "./StoreLinks";

const loadPhone = () => import("./PhoneStage");
const PhoneStage = dynamic(loadPhone, { ssr: false });

export function Apps({ list }: { list: App[] }) {
  const root = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(false);

  // Building the 3D phone is heavy, so it waits until the page has opened and the phone is close.
  useEffect(() => {
    let timer = 0;
    const preload = window.setTimeout(loadPhone, 1500);
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      watch.disconnect();
      timer = window.setTimeout(() => setStage(true), 320);
    }, { rootMargin: "100% 0px" });
    watch.observe(root.current!);
    return () => {
      clearTimeout(preload);
      clearTimeout(timer);
      watch.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      const stage = root.current!;
      gsap.utils.toArray<HTMLElement>(".app", stage).forEach((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) gsap.to(stage, { backgroundColor: list[i].color, duration: 0.6, overwrite: true });
          },
        }),
      );
      // On phones the text would slide under the 3D phone, so it fades out first.
      gsap.matchMedia().add("(max-width: 820px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".app", stage).forEach((el) =>
          gsap.fromTo(el, { opacity: 1 }, { opacity: 0, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "18% top", scrub: true } }),
        );
      });
    },
    { scope: root, dependencies: [list] },
  );

  return (
    <section className="apps" id="apps" ref={root} style={{ backgroundColor: list[0].color }}>
      <h2 className="sr">Apps</h2>
      <div className="apps-phone">{stage && <PhoneStage list={list} />}</div>
      <div className="apps-list">
        {list.map((app) => (
          <article className="app" key={app.id}>
            <Image className="app-icon" src={app.icon} alt="" width={96} height={96} />
            <h3>{app.name}</h3>
            <p className="app-line">{app.line}</p>
            <p>{app.detail}</p>
            <p className="built">{app.built}</p>
            <StoreLinks {...app} />
          </article>
        ))}
      </div>
    </section>
  );
}
