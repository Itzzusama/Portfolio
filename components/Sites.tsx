"use client";

import Image from "next/image";
import { useRef } from "react";
import { sites } from "@/data/content";
import { gsap, reducedMotion, useGSAP } from "./motion";

export function Sites() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".site").forEach((site, i) => {
        const q = gsap.utils.selector(site);
        const travel = (shot: HTMLElement) => () => -Math.max(0, shot.offsetHeight - (shot.parentElement?.clientHeight ?? 0));
        const tl = gsap.timeline({
          scrollTrigger: { trigger: site, start: "top 75%", end: "bottom bottom", scrub: 0.15, invalidateOnRefresh: true },
          defaults: { ease: "none" },
        });
        tl.fromTo(
          q(".browser"),
          { scale: 0.42, rotateX: 38, rotateZ: i % 2 ? 7 : -7, y: 90 },
          { scale: 1, rotateX: 0, rotateZ: 0, y: 0, duration: 0.42, ease: "power2.out" },
          0,
        ).fromTo(q(".site-head"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.14 }, 0.26);
        q<HTMLElement>(".shot").forEach((shot) => tl.to(shot, { y: travel(shot), duration: 0.52 }, 0.46));
      });
    },
    { scope: root },
  );

  return (
    <section className="sites" id="websites" ref={root}>
      <div className="sites-title"><h2>Websites people remember.</h2></div>
      {sites.map((s) => (
        <article className="site" key={s.id}>
          <div className="site-pin">
            <div className="site-head">
              <h3>{s.name}</h3>
              <p>{s.line}</p>
              <a className="link" href={s.url} target="_blank" rel="noreferrer">Open {s.host}</a>
            </div>
            <div className="browser">
              <div className="browser-bar"><i /><i /><i /><span>{s.host}</span></div>
              <div className="browser-view">
                <Image className="shot wide" src={s.image} alt={s.alt} width={1600} height={s.h} sizes="(max-width: 1200px) 92vw, 1200px" />
                <Image className="shot tall" src={s.mobile} alt={`${s.alt} on a phone`} width={780} height={s.mh} sizes="92vw" />
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
