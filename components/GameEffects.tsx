"use client";

import { useEffect } from "react";
import { beep } from "@/lib/sound";
import { finePointer, spawnPix, toast } from "@/lib/fx";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/* Document-level interactivity: scroll reveals, hover/click bleeps,
   3D tilt on project cards, and the Konami rainbow easter egg. */
export default function GameEffects() {
  useEffect(() => {
    /* reveal on scroll + animate data-w bars */
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            e.target.querySelectorAll<HTMLElement>(".fill[data-w]").forEach((f) => {
              f.style.width = f.dataset.w + "%";
            });
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));

    function onOver(e: MouseEvent) {
      if ((e.target as Element | null)?.closest?.(".c-btn,.item,.hud-nav a"))
        beep(520, 0.04, "square", 0.02);
    }
    function onClick(e: MouseEvent) {
      if ((e.target as Element | null)?.closest?.("a,button")) beep(330, 0.05, "triangle", 0.03);
    }
    document.addEventListener("mouseover", onOver);
    document.addEventListener("click", onClick);

    /* 3D tilt on project cards */
    const fine = finePointer();
    function onTilt(e: MouseEvent) {
      const card = (e.target as Element | null)?.closest?.(".item");
      document.querySelectorAll<HTMLElement>(".item").forEach((c) => {
        if (c !== card) {
          c.style.transform = "";
          return;
        }
        const r = c.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `translate(-3px,-3px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
      });
    }
    function onTiltOut(e: MouseEvent) {
      const c = (e.target as Element | null)?.closest?.(".item") as HTMLElement | null;
      if (c && !c.contains(e.relatedTarget as Node)) c.style.transform = "";
    }
    if (fine) {
      document.addEventListener("mousemove", onTilt);
      document.addEventListener("mouseout", onTiltOut);
    }

    /* Konami code → rainbow mode */
    let kIdx = 0;
    function onKey(e: KeyboardEvent) {
      kIdx = e.key === KONAMI[kIdx] ? kIdx + 1 : e.key === KONAMI[0] ? 1 : 0;
      if (kIdx === KONAMI.length) {
        kIdx = 0;
        document.body.classList.toggle("konami");
        toast("⭐ KONAMI CODE! RAINBOW MODE");
        beep(523, 0.08);
        setTimeout(() => beep(659, 0.08), 90);
        setTimeout(() => beep(784, 0.08), 180);
        setTimeout(() => beep(1046, 0.2), 270);
        for (let i = 0; i < 40; i++)
          setTimeout(
            () => spawnPix(Math.random() * innerWidth, Math.random() * innerHeight * 0.5, true),
            i * 22
          );
      }
    }
    document.addEventListener("keydown", onKey);

    return () => {
      io.disconnect();
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("click", onClick);
      if (fine) {
        document.removeEventListener("mousemove", onTilt);
        document.removeEventListener("mouseout", onTiltOut);
      }
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return null;
}
