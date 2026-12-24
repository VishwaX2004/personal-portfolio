"use client";
import { useState } from "react";
export default function Tilt() {
  const [back, flip] = useState(false);
  function tilt(e) {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--rx",
      (0.5 - (e.clientY - b.top) / b.height) * 32 + "deg",
    );
    e.currentTarget.style.setProperty(
      "--ry",
      ((e.clientX - b.left) / b.width - 0.5) * 36 + "deg",
    );
  }
  return (
    <button
      aria-label="Flip studio pass"
      aria-pressed={back}
      className="w-[min(78%,330px)] max-sm:w-[min(92%,330px)] max-[350px]:[&_span]:text-[11px] perspective-[850px]"
      onClick={() => flip(!back)}
      onPointerMove={tilt}
      onPointerLeave={(e) => e.currentTarget.removeAttribute("style")}
      onPointerUp={(e) => e.currentTarget.removeAttribute("style")}
    >
      <span
        className="relative block aspect-[1.63] transform-3d transition-transform duration-500 motion-safe:rotate-x-[var(--rx,0deg)] motion-safe:rotate-y-[calc(var(--ry,0deg)+var(--flip))]"
        style={{ "--flip": back ? "180deg" : "0deg" }}
      >
        {[false, true].map((side) => (
          <span
            key={String(side)}
            aria-hidden={side !== back}
            className={
              "absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/70 bg-linear-to-br from-white via-zinc-400 to-zinc-100 p-[7%] text-left font-mono text-xs text-black shadow-xl backface-hidden " +
              (side ? "rotate-y-180 " : "") +
              (side !== back
                ? "motion-reduce:invisible"
                : "motion-reduce:rotate-y-0")
            }
          >
            <span className="flex justify-between">
              VP / STUDIO <span>2026</span>
            </span>
            {side ? (
              <span className="h-10 bg-[repeating-linear-gradient(90deg,black_0_3px,transparent_3px_6px,black_6px_7px,transparent_7px_9px)]" />
            ) : (
              <span className="font-sans text-[clamp(20px,6vw,32px)] font-black tracking-tighter">
                All access
              </span>
            )}
            <span className="flex justify-between">
              {side ? "VISHWA PRAMUDITHA" : "MEMBER PASS"}
              <span>№ 001</span>
            </span>
            {!side && (
              <span className="absolute -right-20 top-8 size-36 rounded-full bg-[repeating-radial-gradient(circle,transparent_0_3px,#111_3px_4px)]" />
            )}
          </span>
        ))}
      </span>
    </button>
  );
}
