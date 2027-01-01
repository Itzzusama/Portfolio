"use client";

import { useRef } from "react";
import { LiveRide, paintRide } from "./LiveRide";
import { reducedMotion, ScrollTrigger, span, useGSAP } from "./motion";

const SOURCE = `export function useLiveRide(rideId) {
  const [driver, setDriver] = useState(null);
  const filter = useRef(new KalmanFilter({ q: 3 }));

  useEffect(() => {
    const socket = io(API_URL, { transports: ['websocket'] });
    socket.emit('ride:join', { rideId });

    socket.on('driver:move', async ({ lat, lng, speed }) => {
      const point = filter.current.next({ lat, lng });
      const [road, route] = await Promise.all([
        snapToRoad(point),
        getRoute(point, dropoff, { traffic: true }),
      ]);
      setDriver({ ...road, route, eta: route.km / speed });
    });

    return () => socket.disconnect();
  }, [rideId]);

  return driver;
}`;

const TOKENS =
  /('[^']*')|\b(export|function|const|await|async|return|new|null|true)\b|\b(use[A-Z]\w*|KalmanFilter|Promise|io|snapToRoad|getRoute|setDriver)\b|(\d+)/g;
const KINDS = ["str", "key", "fn", "num"];

/** Split once: every run of code with its colour and where it starts. */
const parts: { text: string; kind: string; at: number }[] = [];
let last = 0;
for (const m of SOURCE.matchAll(TOKENS)) {
  if (m.index > last) parts.push({ text: SOURCE.slice(last, m.index), kind: "", at: last });
  parts.push({ text: m[0], kind: KINDS[m.slice(1).findIndex(Boolean)], at: m.index });
  last = m.index + m[0].length;
}
parts.push({ text: SOURCE.slice(last), kind: "", at: last });

export function LiveCode() {
  const root = useRef<HTMLElement>(null);
  const ride = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const spans = [...root.current!.querySelectorAll<HTMLElement>(".code-part")];
      const caret = root.current!.querySelector<HTMLElement>(".caret")!;
      const pane = root.current!.querySelector<HTMLElement>(".code")!;
      let typed = -1;
      const type = (n: number) => {
        if (n === typed) return;
        typed = n;
        spans.forEach((el, i) => {
          const { text, at } = parts[i];
          const shown = text.slice(0, Math.max(0, n - at));
          if (el.textContent !== shown) el.textContent = shown;
          if (n >= at && n <= at + text.length) el.after(caret);
        });
        pane.scrollTop = Math.max(0, caret.offsetTop - pane.clientHeight * 0.7);
      };
      const paint = (p: number) => {
        type(Math.floor(span(p, 0.04, 0.72) * SOURCE.length));
        paintRide(ride.current!, p);
      };
      if (reducedMotion()) return paint(1);
      paint(0);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 30%",
        end: "bottom bottom",
        onUpdate: (self) => paint(self.progress),
        onRefresh: (self) => paint(self.progress),
      });
    },
    { scope: root },
  );

  return (
    <section className="live" ref={root}>
      <div className="live-pin">
        <h2>Write it once. <span>Run it everywhere.</span></h2>
        <div className="live-row">
          <div className="editor">
            <div className="browser-bar"><i /><i /><i /><span>useLiveRide.js</span></div>
            <pre className="code" aria-label="Code for live ride tracking">
              {parts.map((p) => <span className={`code-part ${p.kind}`} key={p.at}>{p.text}</span>)}
              <span className="caret" />
            </pre>
          </div>
          <LiveRide ref={ride} />
        </div>
      </div>
    </section>
  );
}
