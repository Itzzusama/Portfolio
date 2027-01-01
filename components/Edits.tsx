"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { edits } from "@/data/content";
import { clamp, gsap, reducedMotion, scroller, ScrollTrigger, useGSAP } from "./motion";

/** A reel of vertical edits that slides with the scroll, or with a sideways swipe. The one in the middle plays. Press it to watch with sound. */
export function Edits() {
  const root = useRef<HTMLElement>(null);
  const player = useRef<HTMLDialogElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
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

  // A sideways swipe, drag or trackpad push moves the page along the reel, so both ways of moving always agree.
  useEffect(() => {
    if (reducedMotion()) return; // there the reel is an ordinary sideways scroller
    const el = root.current!;
    const pin = el.querySelector<HTMLElement>(".edits-pin")!;
    const cards = el.querySelectorAll<HTMLElement>(".edit");
    const last = cards.length - 1;
    const top = () => el.getBoundingClientRect().top + scrollY;
    const length = () => el.offsetHeight - innerHeight;
    const gap = () => cards[1].offsetLeft - cards[0].offsetLeft;
    const where = () => ((scrollY - top()) / length()) * last;
    const to = (card: number, smooth: boolean) => scroller.slide(top() + (clamp(card, 0, last) / last) * length(), smooth);

    let drag: { id: number; x: number; y: number; at: number; since: number; on: boolean } | null = null;
    let dragged = false;
    const down = (e: PointerEvent) => {
      dragged = false;
      if (e.button || !e.isPrimary) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, at: where(), since: e.timeStamp, on: false };
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.on) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
        drag.on = dragged = true;
        pin.setPointerCapture(e.pointerId);
      }
      to(drag.at - dx / gap(), false);
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const { on, x, at, since } = drag;
      drag = null;
      if (!on) return;
      const dx = e.type === "pointerup" ? e.clientX - x : 0;
      const start = Math.round(at);
      let card = Math.round(at - dx / gap());
      // A quick flick counts even when it is short.
      if (card === start && Math.abs(dx) > 24 && e.timeStamp - since < 350) card = start - Math.sign(dx);
      to(card, true);
    };
    const click = (e: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      e.preventDefault();
      e.stopPropagation();
    };
    let settle = 0;
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); // otherwise the browser may go back a page
      e.stopPropagation();
      to(where() + e.deltaX / gap(), false);
      clearTimeout(settle);
      settle = window.setTimeout(() => to(Math.round(where()), true), 140);
    };
    const noDrag = (e: Event) => e.preventDefault();
    // A finger never moves perfectly level. Lenis would read the small up or down part as a scroll and stop the card halfway.
    const ours = (e: Event) => { if (dragged) e.stopPropagation(); };
    pin.addEventListener("pointerdown", down);
    pin.addEventListener("pointermove", move);
    pin.addEventListener("pointerup", up);
    pin.addEventListener("pointercancel", up);
    pin.addEventListener("click", click, true);
    pin.addEventListener("wheel", wheel, { passive: false });
    pin.addEventListener("dragstart", noDrag);
    pin.addEventListener("touchmove", ours, { passive: true });
    pin.addEventListener("touchend", ours);
    return () => {
      clearTimeout(settle);
      pin.removeEventListener("pointerdown", down);
      pin.removeEventListener("pointermove", move);
      pin.removeEventListener("pointerup", up);
      pin.removeEventListener("pointercancel", up);
      pin.removeEventListener("click", click, true);
      pin.removeEventListener("wheel", wheel);
      pin.removeEventListener("dragstart", noDrag);
      pin.removeEventListener("touchmove", ours);
      pin.removeEventListener("touchend", ours);
    };
  }, []);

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
                {near && i === active && <video src={`/edits/preview/${e.id}.mp4`} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />}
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
          <div
            className={`edit-stage${wide ? " is-wide" : ""}`}
            onTouchStart={(e) => {
              // The strip along the bottom of the video belongs to its own seek bar.
              const v = e.currentTarget.querySelector("video")!.getBoundingClientRect();
              const t = e.touches[0];
              swipe.current = e.touches.length === 1 && t.clientY < v.bottom - 90 ? { x: t.clientX, y: t.clientY } : null;
            }}
            onTouchEnd={(e) => {
              if (!swipe.current) return;
              const dx = e.changedTouches[0].clientX - swipe.current.x;
              const dy = e.changedTouches[0].clientY - swipe.current.y;
              swipe.current = null;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(-Math.sign(dx));
            }}
          >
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
