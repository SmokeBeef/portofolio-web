"use client";

import { useEffect, useRef } from "react";
import { finePointer, parallax, spawnPix } from "@/lib/fx";

const HOT_SELECTOR =
  "a,button,.item,.skill,.avatar,input,textarea,select,.quest,.planet,#ufo,#alien";

export default function PixelCursor() {
  const curRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!finePointer()) return;
    const cur = curRef.current!;
    const ring = ringRef.current!;
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let lastTrail = 0;
    let raf = 0;
    let pressed = false;

    /* press-scale must live inside the same transform as the translation —
       the standalone CSS `scale` property composes outside `transform` and
       would scale the translation too, snapping the cursor toward (0,0) */
    function place() {
      cur.style.transform = `translate(${mx}px,${my}px) scale(${pressed ? 0.8 : 1})`;
    }

    function onMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
      place();
      const hot = (e.target as Element | null)?.closest?.(HOT_SELECTOR);
      cur.classList.toggle("hot", !!hot);
      ring.classList.toggle("hot", !!hot);
      const now = performance.now();
      if (now - lastTrail > 36) {
        lastTrail = now;
        spawnPix(mx, my, false);
      }
      parallax.tx = (mx / innerWidth - 0.5) * 26;
      parallax.ty = (my / innerHeight - 0.5) * 26;
    }
    function ringLoop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      raf = requestAnimationFrame(ringLoop);
    }
    function onDown() {
      pressed = true;
      place();
    }
    function onUp() {
      pressed = false;
      place();
    }
    function onClick(e: MouseEvent) {
      const n = (e.target as Element | null)?.closest?.("a,button") ? 14 : 7;
      for (let i = 0; i < n; i++) spawnPix(e.clientX, e.clientY, true);
    }

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("click", onClick);
    raf = requestAnimationFrame(ringLoop);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div id="cursorRing" ref={ringRef} />
      <div id="cursor" ref={curRef}>
        <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
          <g className="arrow">
            <path
              d="M2 1h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v2h-4v1h-1v1h-1v1h-1v1h-2z"
              fill="#0A0814"
            />
            <path
              d="M3 2h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-3v1h-1v1h-1v1h-1v1h-1z"
              fill="#FFC53D"
            />
          </g>
          <g className="hand">
            <path d="M5 1h3v5h2v-3h3v3h2v7h-1v2h-8v-2h-2v-4h-2v-3h3z" fill="#0A0814" />
            <path
              d="M6 2h1v6h1v-5h1v5h1v-4h1v4h1v-3h1v3h1v4h-1v2h-6v-2h-2v-4h-2v-2h2v1h1z"
              fill="#4DE3FF"
            />
          </g>
        </svg>
      </div>
    </>
  );
}
