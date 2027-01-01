"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { edits } from "@/data/content";
import { clamp, gsap, reducedMotion, ScrollTrigger, useGSAP } from "./motion";

/** A reel of vertical edits that slides sideways with the scroll. The one in the middle plays. Press it to watch with sound. */
export function Edits() {
  const root = useRef<HTMLElement>(null);
  const player = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [landscape, setLandscape] = useState(false);

  useGSAP(
    () => {
      const strip = root.current!.querySelector<HTMLElement>(".edit-strip")!;
      const cards = gsap.utils.toArray<HTMLElement>(".edit");
      ScrollTrigger.create({ trigger: root.current, start: "top 120%", end: "bottom -20%", onToggle: (s) => setNear(s.isActive) });
      if (reducedMotion()) return;
      // Distance from the first card in the middle to the last card in the middle.
      const travel = () => cards[cards.length - 1].offsetLeft - cards[0].offsetLeft;
      const place = (p: number) => {
        const at = p * (cards.length - 1);
        gsap.set(strip, { x: -p * travel() });
        cards.forEach((card, i) => {
          const d = clamp(i - at, -2, 2);
          const far = Math.min(1, Math.abs(d));
          gsap.set(card, { rotateY: d * -24, scale: 1 - far * 0.16, y: far * 22 });
        });
        setActive(Math.round(at));
      };
      place(0);
      ScrollTrigger.create({
        trigger: root.current, start: "top top", end: "bottom bottom", invalidateOnRefresh: true,
        onUpdate: (s) => place(s.progress), onRefresh: (s) => place(s.progress),
      });
    },
    { scope: root },
  );

  // Only the middle card plays, and only while the reel is on screen.
  useEffect(() => {
    root.current?.querySelectorAll(".edit").forEach((card, i) => {
      const v = card.querySelector("video");
      if (!v) return;
      if (near && i === active && open === null && !reducedMotion()) v.play().catch(() => {});
      else v.pause();
    });
  }, [active, near, open]);

  useEffect(() => {
    if (open !== null && !player.current?.open) player.current?.showModal();
  }, [open]);

  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + edits.length) % edits.length));
  const shown = open === null ? null : edits[open];
  const wide = !!shown?.wide && landscape;

  return (
    <section className="edits" id="edits" ref={root} style={{ "--n": edits.length } as React.CSSProperties}>
      <div className="edits-pin">
        <div className="edits-head">
          <h2>Videos</h2>
          <p>Two videos about my services, then sample edits in different styles. Film and speech clips belong to their owners.</p>
        </div>
        <ul className="edit-strip">
          {edits.map((e, i) => (
            <li className={`edit${i === active ? " is-on" : ""}`} key={e.id}>
              <button type="button" onClick={() => { setLandscape(innerWidth > innerHeight); setOpen(i); }} aria-label={`Watch ${e.name}, ${e.style}, with sound`}>
                <Image src={`/edits/${e.id}.webp`} alt="" width={720} height={1280} sizes="(max-width: 820px) 70vw, 340px" />
                {near && Math.abs(i - active) < 2 && <video src={`/edits/${e.id}.mp4`} muted loop playsInline preload={i === active ? "auto" : "metadata"} aria-hidden="true" tabIndex={-1} />}
                <span className="edit-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>Watch with sound</span>
              </button>
              <h3>{e.name}</h3>
              <p>{e.style}</p>
            </li>
          ))}
        </ul>
        <div className="edits-bar" aria-hidden="true">{edits.map((e, i) => <i key={e.id} className={i === active ? "is-on" : ""} />)}</div>
      </div>

      <dialog className="edit-player" ref={player} data-lenis-prevent="" aria-label={shown ? shown.name : "Video player"} onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && player.current?.close()}>
        {shown && (
          <div className={`edit-stage${wide ? " is-wide" : ""}`}>
            <video key={shown.id} src={`/edits/${shown.id}${wide ? "-wide" : ""}.mp4`} poster={wide ? undefined : `/edits/${shown.id}.webp`} controls autoPlay playsInline />
            <div className="edit-row">
              <button type="button" className="edit-btn" onClick={() => step(-1)} aria-label="Previous edit">‹</button>
              <p><b>{shown.name}</b><span>{shown.style}</span></p>
              <button type="button" className="edit-btn" onClick={() => step(1)} aria-label="Next edit">›</button>
            </div>
            <button type="button" className="edit-btn edit-close" onClick={() => player.current?.close()} aria-label="Close">×</button>
          </div>
        )}
      </dialog>
    </section>
  );
}
