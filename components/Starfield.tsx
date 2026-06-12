"use client";

import { useEffect, useRef } from "react";
import { parallax, prefersReduced } from "@/lib/fx";

interface Star {
  x: number;
  y: number;
  r: number;
  s: number;
  c: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

const COLORS = ["#FFC53D", "#4DE3FF", "#FF4D8D", "#9B6DFF", "#E8E4FF"];

export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const cx = cv.getContext("2d");
    if (!cx) return;

    const reduced = prefersReduced();
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let raf = 0;

    function sizeCanvas() {
      cv!.width = innerWidth;
      cv!.height = innerHeight;
      stars = Array.from({ length: Math.min(140, innerWidth / 8) }, () => ({
        x: Math.random() * cv!.width,
        y: Math.random() * cv!.height,
        r: Math.random() * 1.6 + 0.3,
        s: Math.random() * 0.35 + 0.05,
        c: COLORS[(Math.random() * 5) | 0],
      }));
    }

    function drawStars() {
      cx!.clearRect(0, 0, cv!.width, cv!.height);
      /* single easing tick shared with planets/astronaut via the parallax store */
      parallax.x += (parallax.tx - parallax.x) * 0.04;
      parallax.y += (parallax.ty - parallax.y) * 0.04;
      for (const st of stars) {
        const depth = st.r / 1.9;
        cx!.globalAlpha = 0.35 + Math.abs(Math.sin(Date.now() / 900 + st.x)) * 0.5;
        cx!.fillStyle = st.c;
        cx!.fillRect(st.x - parallax.x * depth, st.y - parallax.y * depth, st.r * 2, st.r * 2);
        if (!reduced) {
          st.y += st.s;
          if (st.y > cv!.height) st.y = -2;
        }
      }
      if (!reduced && Math.random() < 0.004 && shootingStars.length < 2) {
        shootingStars.push({
          x: Math.random() * cv!.width * 0.8,
          y: Math.random() * cv!.height * 0.3,
          vx: 7 + Math.random() * 6,
          vy: 3 + Math.random() * 3,
          life: 1,
        });
      }
      for (const s of shootingStars) {
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.02;
        cx!.globalAlpha = Math.max(0, s.life);
        const grad = cx!.createLinearGradient(s.x, s.y, s.x - s.vx * 8, s.y - s.vy * 8);
        grad.addColorStop(0, "#FFFFFF");
        grad.addColorStop(0.4, "#4DE3FF");
        grad.addColorStop(1, "transparent");
        cx!.strokeStyle = grad;
        cx!.lineWidth = 2;
        cx!.beginPath();
        cx!.moveTo(s.x, s.y);
        cx!.lineTo(s.x - s.vx * 8, s.y - s.vy * 8);
        cx!.stroke();
        cx!.fillStyle = "#FFFFFF";
        cx!.fillRect(s.x - 2, s.y - 2, 4, 4);
      }
      shootingStars = shootingStars.filter(
        (s) => s.life > 0 && s.x < cv!.width + 80 && s.y < cv!.height + 80
      );
      cx!.globalAlpha = 1;
      raf = requestAnimationFrame(drawStars);
    }

    sizeCanvas();
    drawStars();
    addEventListener("resize", sizeCanvas);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", sizeCanvas);
    };
  }, []);

  return <canvas id="starfield" ref={ref} />;
}
