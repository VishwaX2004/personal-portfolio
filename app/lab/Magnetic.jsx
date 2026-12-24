"use client";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
export default function Magnetic() {
  const [sent, setSent] = useState(false);
  function follow(e) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--x",
      (e.clientX - box.left - box.width / 2) * 0.36 + "px",
    );
    e.currentTarget.style.setProperty(
      "--y",
      (e.clientY - box.top - box.height / 2) * 0.42 + "px",
    );
  }
  return (
    <div
      className="group p-8"
      onPointerMove={follow}
      onPointerLeave={(e) => e.currentTarget.removeAttribute("style")}
      onPointerUp={(e) => e.currentTarget.removeAttribute("style")}
    >
      <button
        onClick={() => setSent(!sent)}
        aria-pressed={sent}
        className="relative isolate flex w-48 items-center justify-between overflow-hidden rounded-full bg-white py-2 pl-6 pr-2 text-base font-semibold text-black shadow-[0_0_0_8px_#ffffff0d,0_0_0_9px_#ffffff1a,0_0_55px_#ffffff20] motion-safe:group-hover:translate-x-[var(--x)] motion-safe:group-hover:translate-y-[var(--y)] motion-safe:transition-transform! duration-200! active:scale-95"
      >
        <span
          key={String(sent)}
          className="absolute inset-0 -z-10 m-auto size-48 rounded-full bg-zinc-400 opacity-0 group-active:opacity-40 motion-safe:group-active:animate-ping"
        />
        {sent ? "Saved" : "Save idea"}
        <span className="grid size-12 place-items-center rounded-full bg-black text-white motion-safe:transition-transform group-hover:rotate-45">
          {sent ? <Check className="-rotate-45" /> : <ArrowUpRight />}
        </span>
      </button>
    </div>
  );
}
