"use client";

import type { Body, Constraint } from "matter-js";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { apps, tools } from "@/data/content";
import { Letters } from "./Letters";
import { reducedMotion } from "./motion";

/** The pile rests this far above the bottom edge, clear of the dock. */
const FLOOR = 96;

/** Real physics: everything falls in, piles up, and can be thrown around. */
export function Toolbox() {
  const box = useRef<HTMLDivElement>(null);
  const shake = useRef<() => void>(() => {});

  useEffect(() => {
    if (reducedMotion()) return;
    const el = box.current!;
    let stop = () => {};
    let gone = false;

    const start = async () => {
      const M = (await import("matter-js")).default;
      if (gone) return;
      const things = [...el.querySelectorAll<HTMLElement>(".thing")];
      const sizes = things.map((t) => ({ w: t.offsetWidth, h: t.offsetHeight }));
      el.classList.add("is-live");
      const engine = M.Engine.create({ gravity: { x: 0, y: 1.1 }, enableSleeping: true });

      let walls: Body[] = [];
      let W = 0;
      let H = 0;
      const build = () => {
        W = el.clientWidth;
        H = el.clientHeight;
        M.Composite.remove(engine.world, walls);
        const o = { isStatic: true, friction: 0.6 };
        walls = [
          M.Bodies.rectangle(W / 2, H + 60 - FLOOR, W * 3, 120, o),
          M.Bodies.rectangle(-60, H / 2 - 1000, 120, H + 3000, o),
          M.Bodies.rectangle(W + 60, H / 2 - 1000, 120, H + 3000, o),
        ];
        M.Composite.add(engine.world, walls);
      };
      build();

      const bodies = things.map((_, i) => {
        const { w, h } = sizes[i];
        return M.Bodies.rectangle(w / 2 + ((i * 0.37) % 1) * (W - w), -80 - i * 95, w, h, {
          chamfer: { radius: Math.min(h / 2 - 1, things[i].classList.contains("is-icon") ? h * 0.26 : h / 2 - 1) },
          restitution: 0.42, friction: 0.35, frictionAir: 0.012, angle: ((i % 7) - 3) * 0.16,
        });
      });
      M.Composite.add(engine.world, bodies);

      let hold: Constraint | null = null;
      const at = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      const down = (e: PointerEvent) => {
        const i = things.indexOf((e.target as HTMLElement).closest<HTMLElement>(".thing")!);
        if (i < 0) return;
        e.preventDefault();
        const p = at(e);
        const b = bodies[i];
        hold = M.Constraint.create({
          pointA: p, bodyB: b, pointB: { x: p.x - b.position.x, y: p.y - b.position.y }, stiffness: 0.16, damping: 0.08, length: 0,
        });
        bodies.forEach((o) => M.Sleeping.set(o, false));
        M.Composite.add(engine.world, hold);
        el.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => { if (hold) hold.pointA = at(e); };
      const up = () => { if (hold) M.Composite.remove(engine.world, hold); hold = null; };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      shake.current = () =>
        bodies.forEach((b) => {
          M.Sleeping.set(b, false);
          M.Body.setVelocity(b, { x: (Math.random() - 0.5) * 34, y: -14 - Math.random() * 20 });
          M.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.5);
        });

      let inView = true;
      const watch = new IntersectionObserver(([x]) => { inView = x.isIntersecting; });
      watch.observe(el);
      const size = new ResizeObserver(() => { if (el.clientWidth !== W || el.clientHeight !== H) build(); });
      size.observe(el);

      let frame = 0;
      let last = performance.now();
      const loop = (now: number) => {
        frame = requestAnimationFrame(loop);
        const dt = Math.min(33, now - last);
        last = now;
        if (!inView || (!hold && bodies.every((b) => b.isSleeping))) return;
        M.Engine.update(engine, dt / 2);
        M.Engine.update(engine, dt / 2);
        bodies.forEach((b, i) => {
          if (b.position.y > H + 200 || b.position.x < -200 || b.position.x > W + 200) {
            M.Body.setPosition(b, { x: W / 2, y: -100 });
            M.Body.setVelocity(b, { x: 0, y: 0 });
          }
          things[i].style.transform = `translate(${b.position.x - sizes[i].w / 2}px, ${b.position.y - sizes[i].h / 2}px) rotate(${b.angle}rad)`;
        });
      };
      frame = requestAnimationFrame(loop);

      stop = () => {
        cancelAnimationFrame(frame);
        watch.disconnect();
        size.disconnect();
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        M.Engine.clear(engine);
        el.classList.remove("is-live");
        things.forEach((t) => { t.style.transform = ""; });
      };
    };

    const seen = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return;
      seen.disconnect();
      start();
    }, { threshold: 0.35 });
    seen.observe(el);
    return () => {
      gone = true;
      seen.disconnect();
      stop();
    };
  }, []);

  return (
    <section className="toolbox">
      <div className="toolbox-head">
        <Letters text="My toolbox. Throw it around." />
        <button className="btn btn-dark" type="button" onClick={() => shake.current()}>Shake it</button>
      </div>
      <div className="pit" ref={box}>
        {tools.map((t, i) => <span className={`thing tone-${i % 4}`} key={t}>{t}</span>)}
        {apps.map((a) => (
          <span className="thing is-icon" key={a.id}><Image src={a.icon} alt={a.name} width={110} height={110} draggable={false} /></span>
        ))}
      </div>
    </section>
  );
}
