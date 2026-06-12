"use client";

import { useEffect, useRef, useState } from "react";
import { beep } from "@/lib/sound";
import { parallax, prefersReduced, spawnPix, toast } from "@/lib/fx";

type PlanetKind = "ring" | "red" | "gas" | "moon";

interface PlanetCfg {
  kind: PlanetKind;
  size: number;
  x: string;
  y: string;
  depth: number;
  bob: number;
  label: string;
  target: string;
  cls: string;
}

const PLANETS: PlanetCfg[] = [
  { kind: "ring", size: 130, x: "3%", y: "22%", depth: 2.4, bob: 9, label: "PLANET SKILLARA", target: "#skills", cls: "" },
  { kind: "gas", size: 110, x: "88%", y: "60%", depth: 1.8, bob: 12, label: "INVENTORIA", target: "#projects", cls: "side" },
  { kind: "red", size: 84, x: "7%", y: "72%", depth: 3.2, bob: 7, label: "QUESTORIA", target: "#quests", cls: "side" },
  { kind: "moon", size: 54, x: "82%", y: "12%", depth: 4.0, bob: 14, label: "MOON OF SUMMONS", target: "#contact", cls: "" },
];

function PlanetArt({ kind }: { kind: PlanetKind }) {
  if (kind === "ring")
    return (
      <svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 2h6v1h2v2h1v6h-1v2h-2v1H9v-1H7V11H6V5h1V3h2z" fill="#FFC53D" />
        <path d="M9 3h4v1h-2v1H9v3H7V5h1V4h1z" fill="#FFE08F" />
        <path d="M11 10h5v1h-3v1h-3v-1h1z" fill="#D98E1B" />
        <path d="M1 11h4v1H3v1H1zM19 4h4v1h-2v1h-2z" fill="#FF4D8D" />
        <path d="M0 9h6v1H2v1H0zM18 5h6v1h-4v1h-2z" fill="#FF8FB8" />
      </svg>
    );
  if (kind === "red")
    return (
      <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2z" fill="#FF4D8D" />
        <path d="M5 2h4v1H7v1H5v2H3V4h1V3h1z" fill="#FF8FB8" />
        <path d="M9 6h3v2H9zM4 9h2v2H4zM10 11h2v1h-2z" fill="#B81F55" />
      </svg>
    );
  if (kind === "gas")
    return (
      <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2z" fill="#9B6DFF" />
        <path d="M2 5h12v2H2zM3 10h11v2H3z" fill="#4DE3FF" />
        <path d="M2 4h7v1H2zM5 9h6v1H5z" fill="#C9B2FF" />
      </svg>
    );
  return (
    <svg viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 1h4v1h2v1h1v2h1v4h-1v1h-1v1H8v1H4v-1H2v-1H1V8H0V4h1V3h1V2h2z" fill="#8B84B8" />
      <path d="M3 3h2v2H3zM7 6h3v2H7zM4 8h2v2H4z" fill="#5C5587" />
    </svg>
  );
}

export default function SpaceObjects() {
  const planetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const astroRef = useRef<HTMLDivElement>(null);
  const ufoRef = useRef<HTMLDivElement>(null);
  const alienRef = useRef<HTMLDivElement>(null);
  const ufoFlying = useRef(false);
  const alienCaught = useRef(0);
  const seeds = useRef(PLANETS.map(() => Math.random() * 10));
  const [ufoBeaming, setUfoBeaming] = useState(false);
  const [alienPeeking, setAlienPeeking] = useState(false);

  /* planets bob + parallax, astronaut drift */
  useEffect(() => {
    const reduced = prefersReduced();
    let raf = 0;
    function loop() {
      const t = Date.now() / 1000;
      PLANETS.forEach((p, i) => {
        const el = planetRefs.current[i];
        if (!el) return;
        const bobY = reduced ? 0 : Math.sin(t / 2 + seeds.current[i]) * p.bob;
        el.style.transform = `translate(${-parallax.x * p.depth}px, ${-parallax.y * p.depth + bobY}px)`;
      });
      if (astroRef.current && !reduced) {
        astroRef.current.style.transform = `translate(${Math.sin(t / 3) * 16 - parallax.x * 1.4}px, ${Math.cos(t / 2.2) * 22 - parallax.y * 1.4}px) rotate(${Math.sin(t / 4) * 14}deg)`;
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* UFO flybys */
  useEffect(() => {
    function flyUFO() {
      const ufo = ufoRef.current;
      if (!ufo || prefersReduced() || ufoFlying.current || document.hidden) return;
      ufoFlying.current = true;
      const fromLeft = Math.random() > 0.5;
      const y = 8 + Math.random() * 26;
      const dur = 11000 + Math.random() * 5000;
      ufo.style.display = "block";
      ufo.style.top = y + "%";
      setUfoBeaming(Math.random() > 0.6);
      const startX = fromLeft ? -150 : innerWidth + 150;
      const endX = fromLeft ? innerWidth + 150 : -150;
      const t0 = performance.now();
      beep(220, 0.3, "sawtooth", 0.015);
      function fly(now: number) {
        const k = (now - t0) / dur;
        if (k >= 1 || !ufoFlying.current) {
          ufo!.style.display = "none";
          ufoFlying.current = false;
          return;
        }
        const x = startX + (endX - startX) * k;
        ufo!.style.left = x + "px";
        ufo!.style.transform = `translateY(${Math.sin(k * 14) * 16}px) scaleX(${fromLeft ? 1 : -1})`;
        requestAnimationFrame(fly);
      }
      requestAnimationFrame(fly);
    }
    const iv = setInterval(flyUFO, 18000);
    const t = setTimeout(flyUFO, 6000);
    return () => {
      clearInterval(iv);
      clearTimeout(t);
      ufoFlying.current = false;
    };
  }, []);

  /* alien peeks */
  useEffect(() => {
    function alienPeek() {
      if (prefersReduced() || document.hidden) return;
      setAlienPeeking(true);
      beep(1100, 0.05, "sine", 0.02);
      setTimeout(() => beep(1400, 0.05, "sine", 0.02), 80);
      setTimeout(() => setAlienPeeking(false), 4200);
    }
    const iv = setInterval(alienPeek, 26000);
    const t = setTimeout(alienPeek, 12000);
    return () => {
      clearInterval(iv);
      clearTimeout(t);
    };
  }, []);

  function warp(p: PlanetCfg) {
    beep(740, 0.1, "sine", 0.05);
    setTimeout(() => beep(990, 0.14, "sine", 0.05), 100);
    toast("🚀 WARPING TO " + p.label);
    document.querySelector(p.target)?.scrollIntoView({
      behavior: prefersReduced() ? "auto" : "smooth",
    });
    for (let i = 0; i < 10; i++) spawnPix(innerWidth / 2, innerHeight / 2, true);
  }

  function catchUFO(e: React.MouseEvent) {
    e.stopPropagation();
    ufoFlying.current = false;
    if (ufoRef.current) ufoRef.current.style.display = "none";
    toast("🛸 UFO SPOTTED! +100 XP");
    beep(880, 0.06);
    setTimeout(() => beep(1245, 0.06), 70);
    setTimeout(() => beep(1760, 0.12), 140);
    for (let i = 0; i < 16; i++) spawnPix(e.clientX, e.clientY, true);
  }

  function befriendAlien(e: React.MouseEvent) {
    e.stopPropagation();
    alienCaught.current++;
    toast(
      alienCaught.current < 3
        ? "👽 BLIP BLORP! ALIEN BEFRIENDED +200 XP"
        : "👽 THE ALIEN VOUCHES FOR THIS DEV. HIRE THEM."
    );
    beep(1567, 0.07, "sine", 0.05);
    setTimeout(() => beep(1244, 0.07, "sine", 0.05), 80);
    setTimeout(() => beep(1864, 0.15, "sine", 0.05), 160);
    for (let i = 0; i < 14; i++) spawnPix(e.clientX, e.clientY, true);
    setAlienPeeking(false);
  }

  return (
    <>
      {PLANETS.map((p, i) => (
        <div
          key={p.label}
          className={`planet ${p.cls}`}
          style={{ width: p.size, height: p.size, left: p.x, top: p.y }}
          ref={(el) => {
            planetRefs.current[i] = el;
          }}
          onClick={() => warp(p)}
        >
          <PlanetArt kind={p.kind} />
          <span className="pl-label">{p.label} →</span>
        </div>
      ))}

      <div id="ufo" className={ufoBeaming ? "beaming" : undefined} ref={ufoRef} onClick={catchUFO}>
        <svg viewBox="0 0 21 16" xmlns="http://www.w3.org/2000/svg">
          <g className="beam">
            <path d="M7 8h7l3 8H4z" fill="#5DF793" opacity=".5" />
            <path d="M8 8h5l2 8H6z" fill="#5DF793" opacity=".5" />
          </g>
          <path
            d="M8 1h5v1h1v2h1v1h2v1h2v2h-1v1h-2v1H5v-1H3v-1H2V6h2V5h2V4h1V2h1z"
            fill="#0A0814"
          />
          <path d="M9 2h3v1h1v2H8V3h1z" fill="#4DE3FF" />
          <path d="M5 6h11v1h2v1h-2v1H5V8H3V7h2z" fill="#8B84B8" />
          <path d="M5 6h11v1H5z" fill="#E8E4FF" />
          <g className="lights">
            <rect x="6" y="8" width="2" height="1" fill="#FFC53D" />
            <rect x="10" y="8" width="2" height="1" fill="#FFC53D" />
            <rect x="14" y="8" width="2" height="1" fill="#FFC53D" />
          </g>
        </svg>
      </div>

      <div
        id="alien"
        className={alienPeeking ? "peek" : undefined}
        ref={alienRef}
        onClick={befriendAlien}
      >
        <svg viewBox="0 0 20 22" xmlns="http://www.w3.org/2000/svg">
          <g className="arm">
            <path d="M2 12h2v3H2z" fill="#5DF793" />
            <path d="M1 10h2v3H1z" fill="#5DF793" />
          </g>
          <path
            d="M7 1h6v1h2v2h1v6h-1v2h-2v1h2v8H5v-8h2v-1H5v-2H4V4h1V2h2z"
            fill="#0A0814"
          />
          <path
            d="M7 2h6v1h1v2h1v5h-1v2h-2v1h2v7H6v-7h2v-1H6v-2H5V5h1V3h1z"
            fill="#5DF793"
          />
          <path d="M7 5h2v3H7zM12 5h2v3h-2z" fill="#0A0814" />
          <path d="M8 5h1v2H8zM13 5h1v2h-1z" fill="#FFC53D" />
          <path d="M9 11h3v1H9z" fill="#0A0814" />
        </svg>
      </div>

      <div id="astro" ref={astroRef}>
        <svg viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M5 1h6v1h1v1h1v4h-1v1h1v5h-1v2h-2v2H6v-2H4v-2H3V8h1V7H3V3h1V2h1z"
            fill="#0A0814"
          />
          <path d="M5 2h6v1h1v4h-1v1H5V7H4V3h1z" fill="#E8E4FF" />
          <path d="M6 4h4v2H6z" fill="#4DE3FF" />
          <path d="M5 9h6v4H5z" fill="#E8E4FF" />
          <path d="M5 13h2v2H5zM9 13h2v2H9z" fill="#8B84B8" />
          <path d="M6 10h2v1H6z" fill="#FF4D8D" />
        </svg>
      </div>
    </>
  );
}
