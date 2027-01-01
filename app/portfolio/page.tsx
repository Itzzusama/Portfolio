import type { Metadata } from "next";
import { AllProjects } from "@/components/AllProjects";
import { Apps } from "@/components/Apps";
import { Edits } from "@/components/Edits";
import { Letters } from "@/components/Letters";
import { Sites } from "@/components/Sites";
import { alsoLive, apps, edits, sites } from "@/data/content";

export const metadata: Metadata = {
  title: "Portfolio, Usama Aman",
  description: "Apps and websites Usama Aman has live, with store links, plus sample video edits.",
};

export default function Portfolio() {
  return (
    <main>
      <section className="folio-top">
        <Letters as="h1" text="Things I have built." />
        <p>{apps.length + alsoLive.length} live apps, {sites.length} websites and {edits.length} videos. Scroll through them, or jump to a list.</p>
        <div className="row">
          <a className="btn" href="#apps">Apps</a>
          <a className="btn btn-line" href="#websites">Websites</a>
          <a className="btn btn-line" href="#edits">Videos</a>
          <a className="btn btn-line" href="#projects">Full list</a>
        </div>
      </section>
      <Apps list={apps} />
      <Sites />
      <Edits />
      <AllProjects />
    </main>
  );
}
