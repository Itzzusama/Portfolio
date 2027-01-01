"use client";

import { useEffect, useRef, useState } from "react";
import { person, whatsappMessages } from "@/data/content";
import { Glass } from "./Glass";
import { WhatsApp } from "./icons";

const OPEN = "open-whatsapp-picker";
const chat = (text = "") => `${person.whatsapp}${text && `?text=${encodeURIComponent(text)}`}`;

const plainClick = (e: React.MouseEvent) => !(e.metaKey || e.ctrlKey || e.shiftKey);

/** A WhatsApp button for anywhere on the page. It opens the picker in the dock. */
export function WhatsAppButton() {
  return (
    <a
      className="btn" href={chat()} target="_blank" rel="noreferrer"
      onClick={(e) => {
        if (!plainClick(e)) return;
        e.preventDefault();
        e.stopPropagation();
        dispatchEvent(new Event(OPEN));
      }}
    >
      <WhatsApp />WhatsApp me
    </a>
  );
}

/** The round dock button, and the messages that spring up from it. */
export function WhatsAppPicker() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    addEventListener(OPEN, show);
    return () => removeEventListener(OPEN, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    root.current!.querySelector<HTMLElement>(".wa-message")!.focus({ preventScroll: true });
    const from = scrollY;
    const close = () => setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      back?.focus({ preventScroll: true });
    };
    const away = (e: PointerEvent) => { if (!root.current!.contains(e.target as Node)) close(); };
    const scrolled = () => { if (Math.abs(scrollY - from) > 80) close(); };
    addEventListener("keydown", key);
    addEventListener("pointerdown", away);
    addEventListener("scroll", scrolled, { passive: true });
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("pointerdown", away);
      removeEventListener("scroll", scrolled);
    };
  }, [open]);

  const send = (e: React.MouseEvent<HTMLAnchorElement>, i: number) => {
    if (!plainClick(e)) return;
    e.preventDefault();
    if (sent !== null) return;
    const url = e.currentTarget.href;
    setSent(i);
    // Long enough to see it go, short enough that browsers still count it as the visitor's click.
    setTimeout(() => {
      const tab = window.open(url, "_blank");
      if (tab) tab.opener = null;
      else location.href = url;
      setOpen(false);
      setTimeout(() => setSent(null), 400);
    }, 750);
  };

  return (
    <div className={`wa ${open ? "is-open" : ""} ${sent !== null ? "is-sending" : ""}`} ref={root}>
      <div className="wa-list" role="dialog" aria-label="Choose a WhatsApp message" inert={!open}>
        {whatsappMessages.map((text, i) => (
          <a
            className={`wa-message ${sent === i ? "is-sent" : ""}`} key={text} href={chat(text)} target="_blank" rel="noreferrer"
            style={{ "--i": whatsappMessages.length - i } as React.CSSProperties} onClick={(e) => send(e, i)}
          >
            {text}
            <svg className="wa-ticks" viewBox="0 0 26 16" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path pathLength={1} d="m2 8.500 5 5L17 3" /><path pathLength={1} d="m12 12 2 1.500L24 3" />
            </svg>
          </a>
        ))}
        <a className="wa-own" href={chat()} target="_blank" rel="noreferrer" style={{ "--i": 0 } as React.CSSProperties} onClick={() => setOpen(false)}>
          Write my own
        </a>
      </div>
      <button
        className="dock-wa" type="button" aria-expanded={open} aria-label={open ? "Close messages" : "Message me on WhatsApp"}
        onClick={() => setOpen(!open)}
      >
        <Glass className="dock-pane" bezel={18} bend={60} blur={5} plain />
        <WhatsApp />
        <svg className="wa-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
      <div className="wa-shade" aria-hidden="true" onClick={() => setOpen(false)} />
    </div>
  );
}
