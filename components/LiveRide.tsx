import type { Ref } from "react";
import { clamp, mix, smooth, span } from "./motion";

const ROUTE = "M60 470C60 430 70 408 104 392L176 358C214 340 206 300 200 266C194 230 214 212 246 200C286 184 300 160 296 116";
const BLOCKS = [
  [118, 150, 46, 34], [176, 128, 36, 40], [24, 330, 40, 34], [118, 250, 48, 40], [118, 306, 34, 26], [226, 410, 60, 40],
  [300, 400, 50, 54], [150, 410, 44, 50], [322, 130, 60, 46], [228, 140, 44, 36], [20, 410, 24, 40],
];

/** The ride screen at 372 x 812. paintRide() moves everything on it. */
export function LiveRide({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div className="ride" ref={ref} aria-hidden="true">
      <div className="ride-screen">
        <svg data-part="map" width="372" height="540" viewBox="0 0 372 540" fill="none">
          <g data-r="camera">
            <rect x="-200" y="-200" width="800" height="1000" fill="#F1E9EF" />
            <path d="M-200 60C-60 40 0 120 60 100S200-20 420-40V-200H-200Z" fill="#CFE3EC" />
            <path d="M230 250 340 210 372 330 262 362ZM-60 180 70 150 90 260-60 300Z" fill="#D5E6CF" />
            {BLOCKS.map(([x, y, w, h]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="5" fill="#E2D3E2" transform={`rotate(-20 ${x + w / 2} ${y + h / 2})`} />
            ))}
            <g stroke="#fff" strokeLinecap="round">
              <path strokeWidth="9" d="M-80 330 140 240M20 560 0 200M-60 520 260 380 460 330M150 560 130 330M330 560 280 340 260 200M90 240 180 40M380 60 200 130M-60 130 120 190 200 266" />
              <path strokeWidth="20" d={ROUTE} />
              <path strokeWidth="20" d="M60 470V640M296 116 300-60M104 392-80 440M246 200 460 250" />
            </g>
            <path d={ROUTE} stroke="#CDB6CE" strokeWidth="9" strokeLinecap="round" />
            <path data-r="route" pathLength="1" strokeDasharray="0 2" d={ROUTE} stroke="#4C294F" strokeWidth="9" strokeLinecap="round" />
            <path data-r="traffic" pathLength="1" strokeDasharray="0 2" d={ROUTE} stroke="#E8804A" strokeWidth="9" />
            <circle cx="60" cy="470" r="11" fill="#fff" stroke="#4C294F" strokeWidth="7" />
            <g transform="translate(296 116)">
              <path d="M0 0C-24-28-22-54 0-56 22-54 24-28 0 0Z" fill="#C7A46A" stroke="#fff" strokeWidth="4" />
              <circle cy="-34" r="8" fill="#fff" />
            </g>
            <g data-r="car">
              <circle r="24" fill="#fff" />
              <g data-r="heading">
                <rect x="-9" y="-17" width="18" height="34" rx="7" fill="#4C294F" />
                <rect x="-6.5" y="-9" width="13" height="8" rx="2.5" fill="#DCCBDD" />
              </g>
            </g>
          </g>
        </svg>
        <div className="ride-chip ride-live" data-part="chips"><i />LIVE</div>
        <div className="ride-chip ride-speed" data-part="chips" data-r="speed">0 km/h</div>
        <div className="ride-sheet" data-part="sheet">
          <strong>Arriving in <span data-r="eta">6 min</span></strong>
          <div className="ride-bar"><i data-r="bar" /></div>
          <div className="ride-ends"><span>Pickup</span><span data-r="left">3.2 km left</span><span>Drop-off</span></div>
        </div>
        <div className="ride-driver" data-part="driver"><b>AK</b><p>Adam K.<small>Sedan <em>★ 4.9</em></small></p></div>
        <div className="ride-pay" data-part="pay"><span>Pay with card</span><span>$12.40</span></div>
      </div>
      <div className="ride-island" />
    </div>
  );
}

const STARTS: Record<string, number> = { map: 0.14, chips: 0.34, sheet: 0.46, driver: 0.56, pay: 0.66 };

/** p runs 0 to 1: the screen builds itself, then the car drives the route. */
const found = new WeakMap<HTMLElement, { named: Record<string, Element>; blocks: HTMLElement[] }>();
function lookUp(root: HTMLElement) {
  let f = found.get(root);
  if (!f) {
    const named = Object.fromEntries([...root.querySelectorAll<HTMLElement>("[data-r]")].map((e) => [e.dataset.r!, e as Element]));
    f = { named, blocks: [...root.querySelectorAll<HTMLElement>("[data-part]")] };
    found.set(root, f);
  }
  return f;
}

export function paintRide(root: HTMLElement, p: number) {
  const { named, blocks } = lookUp(root);
  const get = <T extends Element>(name: string) => named[name] as T;
  blocks.forEach((el) => {
    const from = STARTS[el.dataset.part!];
    const k = smooth(span(p, from, from + 0.08));
    el.style.opacity = String(k);
    el.style.translate = el.dataset.part === "map" ? "0 0" : `0 ${(1 - k) * 60}px`;
  });

  const go = smooth(span(p, 0.36, 1)) * 0.93;
  const drawn = smooth(span(p, 0.22, 0.34));
  const route = get<SVGPathElement>("route");
  const length = route.getTotalLength();
  const here = route.getPointAtLength(go * length);
  const a = route.getPointAtLength(Math.max(0, go * length - 3));
  const b = route.getPointAtLength(Math.min(length, go * length + 3));
  route.style.strokeDasharray = `${Math.max(0, drawn - go)} 2`;
  route.style.strokeDashoffset = String(-go);

  const jam = clamp(go, 0.56, 0.69);
  const traffic = get<SVGPathElement>("traffic");
  traffic.style.strokeDasharray = `0 ${jam} ${0.69 - jam} 2`;
  traffic.style.opacity = String(span(p, 0.3, 0.36) * (go < 0.69 ? 1 : 0));

  get("car").setAttribute("transform", `translate(${here.x} ${here.y}) scale(${smooth(span(p, 0.3, 0.36))})`);
  get("heading").setAttribute("transform", `rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90})`);

  const zoom = mix(1, 1.3, smooth(span(p, 0.34, 0.6)));
  get("camera").setAttribute(
    "transform",
    `translate(${186 - mix(186, here.x, 0.55) * zoom} ${260 - mix(270, here.y, 0.5) * zoom}) scale(${zoom})`,
  );
  const moving = go > 0.01 && go < 0.92;
  get("speed").textContent = `${moving ? Math.round(36 + Math.sin(go * 24) * 6) : 0} km/h`;
  get("eta").textContent = `${Math.max(1, Math.ceil(6 * (1 - go)))} min`;
  get("left").textContent = `${(3.2 * (1 - go)).toFixed(1)} km left`;
  get<HTMLElement>("bar").style.width = `${go * 100}%`;
}
