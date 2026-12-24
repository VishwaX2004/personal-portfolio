"use client";
import { useState } from "react";
export default function Loader() {
  const [speed, set] = useState(1),
    [paused, pause] = useState(false);
  return (
    <div className="text-center text-white">
      <div className="mb-8 flex h-28 items-center justify-center gap-2">
        {Array.from({ length: 11 }, (_, i) => (
          <span
            key={i}
            className="w-2 rounded-full bg-linear-to-b from-white to-zinc-500 motion-safe:animate-bounce"
            style={{
              height: 20 + 54 * Math.sin((i * Math.PI) / 10),
              animationDelay: (-i * 0.09) / speed + "s",
              animationDuration: 1 / speed + "s",
              animationPlayState: paused ? "paused" : "running",
            }}
          />
        ))}
      </div>
      <div className="flex items-center justify-center gap-2 max-[330px]:gap-1 motion-reduce:hidden">
        {[0.5, 1, 2].map((n) => (
          <button
            key={n}
            aria-pressed={speed === n}
            onClick={() => set(n)}
            className="size-11 rounded-full border border-white/20 text-sm aria-pressed:bg-white aria-pressed:text-black"
          >
            {n}×
          </button>
        ))}
        <button
          className="h-11 w-20 max-[330px]:w-16 rounded-full border border-white/30 text-sm"
          onClick={() => pause(!paused)}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <p className="motion-safe:hidden">Motion reduced</p>
    </div>
  );
}
