"use client";

import { useState } from "react";
import { beep } from "@/lib/sound";

export default function BootScreen() {
  const [gone, setGone] = useState(false);

  function start() {
    beep(523, 0.1);
    setTimeout(() => beep(659, 0.1), 100);
    setTimeout(() => beep(784, 0.18), 200);
    setGone(true);
  }

  return (
    <div id="boot" className={gone ? "gone" : undefined} onClick={start}>
      <div className="boot-logo">DEV.QUEST</div>
      <div className="boot-sub">An interactive developer portfolio</div>
      <div className="press-start">▶ PRESS START (CLICK ANYWHERE)</div>
      <div className="boot-credits">© {new Date().getFullYear()} — INSERT COFFEE TO CONTINUE</div>
    </div>
  );
}
