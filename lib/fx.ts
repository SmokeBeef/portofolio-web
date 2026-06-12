/* Shared client-side effects: toast bus, pixel particles, parallax state. */

export const TOAST_EVENT = "dq:toast";

export function toast(msg: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: msg }));
}

export function prefersReduced() {
  return typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function finePointer() {
  return typeof window !== "undefined" && matchMedia("(pointer:fine)").matches && !prefersReduced();
}

/* Mouse-driven parallax. Targets (tx/ty) are set by the cursor layer;
   the starfield loop eases x/y toward them each frame and every other
   layer (planets, astronaut) reads the eased values. */
export const parallax = { tx: 0, ty: 0, x: 0, y: 0 };

const PIX_COLORS = ["#FFC53D", "#4DE3FF", "#FF4D8D", "#9B6DFF", "#5DF793"];

export function spawnPix(x: number, y: number, burst: boolean) {
  const d = document.createElement("div");
  d.className = "pix";
  const size = burst ? Math.random() * 6 + 4 : Math.random() * 4 + 3;
  d.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${PIX_COLORS[(Math.random() * 5) | 0]}`;
  document.body.appendChild(d);
  const ang = Math.random() * Math.PI * 2;
  const sp = burst ? Math.random() * 90 + 50 : Math.random() * 16 + 6;
  const dx = Math.cos(ang) * sp;
  const dy = Math.sin(ang) * sp + (burst ? -30 : 14);
  const dur = burst ? 600 : 450;
  d.animate(
    [
      { transform: "translate(0,0)", opacity: 1 },
      { transform: `translate(${dx}px,${dy}px)`, opacity: 0 },
    ],
    { duration: dur, easing: "cubic-bezier(.2,.8,.4,1)" }
  ).onfinish = () => d.remove();
}
