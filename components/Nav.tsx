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
  const path = usePathname();
  const [section, setSection] = useState("");

  useEffect(() => {
    const read = () => {
      const mid = innerHeight * 0.6;
      const inside = (id: string) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return !!r && r.top < mid && r.bottom > mid;
      };
      setSection(inside("contact") ? "contact" : inside("about") ? "about" : "");
    };
    read();
    addEventListener("scroll", read, { passive: true });
    return () => removeEventListener("scroll", read);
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
