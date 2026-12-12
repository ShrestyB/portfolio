"use client";

import { useEffect, useRef } from "react";

// A dot that follows the mouse and a ring that trails it. Over anything with data-cursor="..." the ring
// grows and shows that word. Mouse and trackpad only; touch screens keep their normal behaviour.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!media.matches) return;
    const html = document.documentElement;
    const p = { x: -100, y: -100 };
    const r = { x: -100, y: -100 };
    let raf = 0;
    let seen = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      p.x = e.clientX;
      p.y = e.clientY;
      if (!seen) {
        seen = true;
        r.x = p.x;
        r.y = p.y;
        html.classList.add("has-cursor");
      }
      const target = (e.target as Element | null)?.closest?.<HTMLElement>("[data-cursor], a, button");
      const word = target?.dataset.cursor ?? "";
      ring.current?.classList.toggle("is-big", Boolean(word));
      ring.current?.classList.toggle("is-hover", Boolean(target) && !word);
      if (label.current) label.current.textContent = word;
    };
    const leave = () => {
      p.x = r.x = -100;
      p.y = r.y = -100;
    };
    const tick = () => {
      r.x += (p.x - r.x) * 0.18;
      r.y += (p.y - r.y) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      html.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor-layer">
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring">
        <span ref={label} />
      </div>
    </div>
  );
}
