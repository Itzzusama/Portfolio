import { About } from "@/components/About";
import { Apps } from "@/components/Apps";
import { BugFixes } from "@/components/BugFixes";
import { Hero } from "@/components/Hero";
import { LiveCode } from "@/components/LiveCode";
import { Marquee } from "@/components/Marquee";
import { Numbers } from "@/components/Numbers";
import { SeeAll } from "@/components/SeeAll";
import { Toolbox } from "@/components/Toolbox";
import { apps, featured } from "@/data/content";

const picks = featured.map((id) => apps.find((a) => a.id === id)!);

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Marquee />
      <Apps list={picks} />
      <SeeAll />
      <LiveCode />
      <Toolbox />
      <BugFixes />
      <Numbers />
    </main>
  );
}
