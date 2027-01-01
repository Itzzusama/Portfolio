"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { App } from "@/data/content";
import { clamp, mix, reducedMotion, smooth, span } from "./motion";

const W = 1.62;
const H = 3.46;

function rounded(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** One phone body. The screen picture is swapped while its back faces the viewer. */
function makePhone() {
  const phone = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x3a3342, metalness: 1, roughness: 0.28 });
  const black = new THREE.MeshBasicMaterial({ color: 0x07050a });

  const bodyShape = new THREE.ExtrudeGeometry(rounded(W - 0.06, H - 0.06, 0.24), {
    depth: 0.11, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 5, curveSegments: 20,
  });
  bodyShape.translate(0, 0, -0.055);
  phone.add(new THREE.Mesh(bodyShape, metal));

  const glass = new THREE.ShapeGeometry(rounded(W - 0.05, H - 0.05, 0.25), 20);
  const front = new THREE.Mesh(glass, black);
  front.position.z = 0.087;
  phone.add(front);

  const w = W - 0.13;
  const h = H - 0.13;
  const face = new THREE.ShapeGeometry(rounded(w, h, 0.215), 20);
  const pos = face.attributes.position;
  for (let i = 0; i < pos.count; i++) face.attributes.uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  const screen = new THREE.Mesh(face, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
  screen.position.z = 0.09;
  phone.add(screen);

  const island = new THREE.Mesh(new THREE.ShapeGeometry(rounded(0.42, 0.12, 0.06), 12), black);
  island.position.set(0, H / 2 - 0.2, 0.093);
  phone.add(island);

  const back = new THREE.Mesh(glass, new THREE.MeshStandardMaterial({ color: 0x2a1c2e, metalness: 0.6, roughness: 0.35 }));
  back.rotation.y = Math.PI;
  back.position.z = -0.087;
  phone.add(back);
  for (const [x, y] of [[0.42, 1.3], [0.42, 0.86], [0.02, 1.08]]) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 32), metal);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 32), black);
    ring.rotation.x = lens.rotation.x = Math.PI / 2;
    ring.position.set(x, y, -0.1);
    lens.position.set(x, y, -0.105);
    phone.add(ring, lens);
  }
  return { phone, screen: screen.material as THREE.MeshBasicMaterial };
}

export default function PhoneStage({ list }: { list: App[] }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    const section = el.closest<HTMLElement>(".apps")!;
    const articles = [...section.querySelectorAll<HTMLElement>(".app")];
    const still = reducedMotion();

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    el.append(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = pmrem.fromScene(new RoomEnvironment(), 0.03);
    scene.environment = room.texture;
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 6);
    scene.add(key);

    const main = makePhone();
    const second = makePhone();
    scene.add(second.phone, main.phone);

    const loader = new THREE.TextureLoader();
    const load = (src: string) => {
      const t = loader.load(src);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    };
    const textures = list.map((a) => a.screens.map(load));
    // Send each picture to the graphics card as it arrives, so nothing stalls while scrolling.
    const waiting = textures.flat();
    const upload = setInterval(() => {
      const i = waiting.findIndex((t) => (t.image as HTMLImageElement | null)?.complete);
      if (i >= 0) renderer.initTexture(waiting.splice(i, 1)[0]);
      if (!waiting.length) clearInterval(upload);
    }, 60);

    let narrow = false; // room for one phone, not two
    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      narrow = width < 700;
      camera.position.z = width < 560 ? 8.8 : 11;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    let visible = false;
    const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    watch.observe(section);

    let at = 0;
    let pair = 0;
    let skip = false;
    let was = -1;
    const draw = (time: number) => {
      if (!visible) return;
      // How far through the list we are: 0 = first app centred, 1 = second app centred, ...
      const mid = innerHeight / 2;
      let goal = 0;
      articles.forEach((a, i) => {
        if (i === 0) return;
        const r = a.getBoundingClientRect();
        goal += span(mid, r.top - r.height / 2, r.top + r.height / 2);
      });
      goal = clamp(goal, 0, list.length - 1);
      at = still ? Math.round(goal) : mix(at, goal, 0.26);

      // Standing still it only floats, so half the frames are enough.
      skip = !skip && Math.abs(at - was) < 0.0004;
      was = at;
      if (skip) return;

      const i = Math.floor(at);
      const turn = smooth(span(at - i, 0.22, 0.78));
      const app = list[Math.min(list.length - 1, turn > 0.5 ? i + 1 : i)];
      const set = textures[list.indexOf(app)];
      if (main.screen.map !== set[0]) { main.screen.map = set[0]; main.screen.needsUpdate = true; }
      if (set[1] && second.screen.map !== set[1]) { second.screen.map = set[1]; second.screen.needsUpdate = true; }

      const s = time / 1000;
      const lift = Math.sin(turn * Math.PI);
      pair = mix(pair, set[1] && !narrow ? 1 - lift : 0, still ? 1 : 0.12);
      const float = still ? 0 : Math.sin(s * 1.1) * 0.03;

      main.phone.position.set(mix(0, -0.55, pair), float, lift * -1.1);
      main.phone.rotation.set(0.05 + lift * 0.18, -0.3 + turn * Math.PI * 2 + (still ? 0 : Math.sin(s * 0.6) * 0.05), 0.06 - lift * 0.2);
      second.phone.visible = pair > 0.02;
      second.phone.position.set(mix(0, 1.15, pair), 0.14 - float, -1.1);
      second.phone.rotation.set(0.05, -0.42 - (1 - pair) * 1.2, mix(0, 0.09, pair));
      second.phone.scale.setScalar(mix(0.7, 0.96, pair));
      renderer.render(scene, camera);
    };
    renderer.setAnimationLoop(draw);

    return () => {
      clearInterval(upload);
      renderer.setAnimationLoop(null);
      observer.disconnect();
      watch.disconnect();
      textures.flat().forEach((t) => t.dispose());
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [list]);

  return <div className="phone-canvas" ref={host} aria-hidden="true" />;
}
