"use client";

import { useEffect, useRef, useState } from "react";
import { isSoundOn, toggleSound } from "@/lib/sound";
import { toast } from "@/lib/fx";
import ExportCvButton from "./ExportCvButton";

const LINKS = [
  ["#character", "Character"],
  ["#skills", "Skills"],
  ["#projects", "Inventory"],
  ["#quests", "Quest log"],
  ["#contact", "Summon"],
] as const;

export default function Hud({ name }: { name: string }) {
  const [lvl, setLvl] = useState(1);
  const [sndOn, setSndOn] = useState(true);
  const fillRef = useRef<HTMLDivElement>(null);
  const lvlRef = useRef(1);

  useEffect(() => {
    setSndOn(isSoundOn());
    function onScroll() {
      const h = document.documentElement;
      const pct = Math.min(100, (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 || 0);
      if (fillRef.current) fillRef.current.style.width = pct + "%";
      const next = 1 + Math.floor(pct / 20);
      if (next !== lvlRef.current) {
        lvlRef.current = next;
        setLvl(next);
        if (pct >= 99) toast("ACHIEVEMENT: FULL SCROLL! 🏆");
      }
    }
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="hud">
      <div className="hud-name">{name.toUpperCase()}</div>
      <div className="hud-xp">
        <span className="lvl">LV.{lvl}</span>
        <div className="bar">
          <div className="fill" ref={fillRef} />
        </div>
      </div>
      <nav className="hud-nav">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
        <ExportCvButton name={name} variant="hud" />
        <button
          className="hud-btn"
          title="Toggle sound"
          onClick={() => setSndOn(toggleSound())}
        >
          {sndOn ? "🔊" : "🔇"}
        </button>
      </nav>
    </header>
  );
}
