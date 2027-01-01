import Image from "next/image";
import { alsoLive, apps, moreProjects, sites } from "@/data/content";
import { StoreLinks } from "./StoreLinks";

export function AllProjects() {
  return (
    <section className="all" id="projects">
      <h2>All projects</h2>
      <ul className="all-list">
        {[...apps, ...alsoLive].map((a) => (
          <li key={a.name}>
            <Image src={a.icon} alt="" width={64} height={64} />
            <b>{a.name}</b>
            <span>{a.line}</span>
            <StoreLinks {...a} />
          </li>
        ))}
        {sites.map((s) => (
          <li key={s.name}>
            <span className="all-globe" aria-hidden="true">{s.name[0]}</span>
            <b>{s.name}</b>
            <span>{s.host}</span>
            <StoreLinks name={s.name} site={s.url} />
          </li>
        ))}
      </ul>
      <p className="all-more"><b>I also worked on</b> {moreProjects.join(", ")}.</p>
    </section>
  );
}
