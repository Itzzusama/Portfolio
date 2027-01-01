"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { person } from "@/data/content";
import { Dock } from "./Dock";
import { Chat, Grid, Home, Person } from "./icons";
import { Mark } from "./Mark";

const items = [
  { href: "/", text: "Home", Icon: Home },
  { href: "/portfolio", text: "Portfolio", Icon: Grid },
  { href: "/#about", text: "About", Icon: Person },
  { href: "#contact", text: "Contact", Icon: Chat },
];

/** The logo sits at the top of the page. The menu is the glass dock, always at the bottom. */
export function Nav() {
  // The live build adds a slash at the end ("/portfolio/"), the local one does not.
  const path = usePathname().replace(/(.)\/$/, "$1");
  const [section, setSection] = useState("");

  useEffect(() => {
    // The browser reports when a section crosses a line 60% down the screen, so scrolling itself costs nothing.
    const inside = new Set<string>();
    const watch = new IntersectionObserver((list) => {
      list.forEach((e) => (e.isIntersecting ? inside.add(e.target.id) : inside.delete(e.target.id)));
      setSection(inside.has("contact") ? "contact" : inside.has("about") ? "about" : "");
    }, { rootMargin: "-60% 0px -39% 0px" });
    ["about", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) watch.observe(el);
    });
    return () => watch.disconnect();
  }, [path]);

  const active = section === "contact" ? 3 : section === "about" ? 2 : path === "/portfolio" ? 1 : 0;

  return (
    <>
      <header className="top">
        <Link className="brand" href="/" aria-label={`${person.name}, home`}><Mark className="brand-mark" /><span>{person.name}</span></Link>
      </header>
      <Dock items={items} active={active} path={path} />
    </>
  );
}
