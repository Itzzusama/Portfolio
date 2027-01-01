"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Glass } from "./Glass";
import { scroller } from "./motion";
import { WhatsAppPicker } from "./WhatsAppPicker";

type Item = { href: string; text: string; Icon: () => React.ReactNode };

/** Sections with a pale background. The glass switches to dark text over them. */
const PALE = ".sites, .live, .toolbox, .all, .see-all";

export function Dock({ items, active, path }: { items: Item[]; active: number; path: string }) {
  const bar = useRef<HTMLElement>(null);
  const drag = useRef({ from: 0, last: 0, since: 0, moved: false, on: false });
  const [pull, setPull] = useState<{ at: number; stretch: number } | null>(null);
  /** The item just chosen. The lens waits there until the page or the scroll arrives. */
  const [chosen, setChosen] = useState<{ i: number; scrolling: boolean } | null>(null);
  const [pale, setPale] = useState(false);

  useEffect(() => {
    const look = () => {
      const y = innerHeight - 50;
      setPale([...document.querySelectorAll(PALE)].some((s) => {
        const r = s.getBoundingClientRect();
        return r.top < y && r.bottom > y;
      }));
    };
    const first = requestAnimationFrame(look);
    addEventListener("scroll", look, { passive: true });
    addEventListener("resize", look);
    return () => {
      cancelAnimationFrame(first);
      removeEventListener("scroll", look);
      removeEventListener("resize", look);
    };
  }, [path]);

  // On this page the scroll itself says when it is done, because it passes other sections on the way.
  if (chosen && !chosen.scrolling && chosen.i === active) setChosen(null);
  useEffect(() => {
    if (!chosen) return;
    const clear = () => setChosen(null);
    const giveUp = setTimeout(clear, 4000);
    addEventListener("wheel", clear, { passive: true });
    return () => {
      clearTimeout(giveUp);
      removeEventListener("wheel", clear);
    };
  }, [chosen]);

  const choose = (e: React.MouseEvent, i: number) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    const [page, hash] = items[i].href.split("#");
    const here = !page || page === path;
    setChosen({ i, scrolling: here });
    if (!here) return;
    e.preventDefault();
    e.nativeEvent.stopImmediatePropagation(); // Lenis also listens for hash links
    history.replaceState(history.state, "", hash ? `${path}#${hash}` : path);
    scroller.go(hash ? `#${hash}` : 0, () => setChosen(null));
  };

  const links = () => [...bar.current!.querySelectorAll<HTMLAnchorElement>("a")];
  const place = (x: number) => {
    const first = links()[0].getBoundingClientRect();
    return Math.max(0, Math.min(items.length - 1, (x - first.left) / first.width - 0.5));
  };

  const down = (e: React.PointerEvent) => {
    if (e.button) return;
    drag.current = { from: e.clientX, last: e.clientX, since: e.timeStamp, moved: false, on: true };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.on) return;
    if (!d.moved && Math.abs(e.clientX - d.from) < 7) return;
    if (!d.moved) bar.current!.setPointerCapture(e.pointerId);
    d.moved = true;
    setPull({ at: place(e.clientX), stretch: Math.min(0.28, Math.abs(e.clientX - d.last) / 60) });
    d.last = e.clientX;
  };
  const release = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d.on && d.moved) {
      // A browser may cancel the touch; the finger's last position still says what was meant.
      const x = e.type === "pointerup" ? e.clientX : d.last;
      const start = Math.round(place(d.from));
      let to = Math.round(place(x));
      // A quick flick counts even when it stops short of the next item.
      const quick = e.timeStamp - d.since < 260 && Math.abs(x - d.from) > 22;
      if (to === start && quick) to = Math.max(0, Math.min(items.length - 1, start + Math.sign(x - d.from)));
      links()[to].click();
    }
    d.on = false;
    setPull(null);
  };

  const at = pull?.at ?? chosen?.i ?? active;
  return (
    // Without data-lenis-prevent, a finger that drifts up or down here counts as a page scroll and cancels the jump.
    <div className={`dock ${pale ? "is-pale" : ""}`} data-lenis-prevent="">
      <nav
        className="dock-bar" aria-label="Quick menu" ref={bar}
        onPointerDown={down} onPointerMove={move} onPointerUp={release} onPointerCancel={release}
        onDragStart={(e) => e.preventDefault()} onContextMenu={(e) => e.preventDefault()}
      >
        <Glass className="dock-pane" bezel={20} bend={70} blur={5} />
        {items.map(({ href, text, Icon }, i) => (
          <Link key={text} href={href} draggable={false} onClick={(e) => choose(e, i)} aria-current={i === active ? "page" : undefined}
            className={i === Math.round(at) ? "is-on" : ""}><Icon /><span>{text}</span></Link>
        ))}
        <Glass
          className={`dock-lens ${pull ? "is-held" : ""}`} bezel={13} bend={24} blur={0} plain={!pull}
          style={{ translate: `${at * 100}% 0`, scale: pull ? `${1.14 + pull.stretch} ${1.16 - pull.stretch * 0.5}` : undefined }}
        />
      </nav>
      <WhatsAppPicker />
    </div>
  );
}
