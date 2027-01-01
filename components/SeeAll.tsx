import Image from "next/image";
import Link from "next/link";
import { alsoLive, apps, sites } from "@/data/content";

export function SeeAll() {
  return (
    <Link className="see-all" href="/portfolio">
      <span className="see-all-icons" aria-hidden="true">
        {apps.map((a) => <Image key={a.id} src={a.icon} alt="" width={96} height={96} />)}
      </span>
      <span className="see-all-text">See all {apps.length + alsoLive.length + sites.length} projects</span>
    </Link>
  );
}
