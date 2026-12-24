"use client";
import { useState } from "react";
export default function Spotlight() {
  const [point, set] = useState([50, 50]);
  function move(e) {
    const r = e.currentTarget.getBoundingClientRect();
    set([
      ((e.clientX - r.left) * 100) / r.width,
      ((e.clientY - r.top) * 100) / r.height,
    ]);
  }
  return (
    <button
      aria-label="Move spotlight"
      onPointerMove={move}
      onPointerDown={move}
      onClick={(e) => {
        if (!e.detail)
          set(
            point[0] === 50 ? [75, 50] : point[0] === 75 ? [25, 50] : [50, 50],
          );
      }}
      className="relative h-72 max-md:h-[clamp(160px,30svh,288px)] w-full touch-pan-y overflow-hidden cursor-crosshair! text-[clamp(46px,9vw,112px)] font-black tracking-[-.085em] text-white/15"
    >
      EXPLORE
      <span
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center bg-white text-black"
        style={{
          clipPath:
            "circle(clamp(42px,8vw,84px) at " +
            point[0] +
            "% " +
            point[1] +
            "%)",
        }}
      >
        EXPLORE
      </span>
    </button>
  );
}
