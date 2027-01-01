"use client";

import { useEffect, useId, useRef, useState } from "react";

type Props = { className?: string; style?: React.CSSProperties; bezel: number; bend: number; blur: number; plain?: boolean; ref?: React.Ref<HTMLSpanElement> };

/** Draws how far each pixel should be bent: nothing in the middle, more towards the rounded edge. */
function lens(w: number, h: number, radius: number, bezel: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const r = Math.min(radius, w / 2, h / 2);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - (w / 2 - r);
      const qy = Math.abs(py) - (h / 2 - r);
      const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const edge = r - out - Math.min(Math.max(qx, qy), 0); // distance to the edge
      const k = Math.max(0, 1 - edge / bezel) ** 2;
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) { nx = (qx / out) * Math.sign(px); ny = (qy / out) * Math.sign(py); }
      else if (qx > qy) nx = Math.sign(px);
      else ny = Math.sign(py);
      const i = (y * w + x) * 4;
      img.data[i] = 128 - nx * k * 127;
      img.data[i + 1] = 128 - ny * k * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

/**
 * A pane that bends what is behind it, like Apple's glass.
 * `plain` switches the bending off, which costs nothing to draw.
 * Only Chromium can bend a backdrop; phones and other browsers get the CSS blur from the class.
 */
export function Glass({ className = "", style, bezel, bend, blur, plain, ref }: Props) {
  const id = `glass${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const own = useRef<HTMLSpanElement>(null);
  const [map, setMap] = useState<{ w: number; h: number; src: string } | null>(null);

  useEffect(() => {
    // Bending the backdrop is redrawn on every scrolled frame, which is too much for a phone.
    if (!("userAgentData" in navigator) || matchMedia("(pointer: coarse)").matches) return;
    const el = own.current!;
    const draw = () => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (w && h) setMap((m) => (m?.w === w && m.h === h ? m : { w, h, src: lens(w, h, parseFloat(getComputedStyle(el).borderTopLeftRadius), bezel) }));
    };
    const size = new ResizeObserver(draw);
    size.observe(el);
    return () => size.disconnect();
  }, [bezel]);

  return (
    <span className={className} ref={ref} style={style} aria-hidden="true">
      <span className="glass" ref={own} style={map && !plain ? { backdropFilter: `url(#${id}) saturate(1.6)` } : undefined}>
        {map && (
          <svg width="0" height="0">
            <filter id={id} x="0" y="0" width={map.w} height={map.h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feImage href={map.src} x="0" y="0" width={map.w} height={map.h} preserveAspectRatio="none" result="bend" />
              <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="soft" />
              <feDisplacementMap in="soft" in2="bend" scale={bend} xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
        )}
      </span>
    </span>
  );
}
