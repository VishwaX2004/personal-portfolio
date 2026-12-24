"use client";
import { useState } from "react";
import { Heart, Headphones, Minus, Plus } from "lucide-react";
export default function Product() {
  const [saved, save] = useState(false),
    [qty, set] = useState(0);
  return (
    <div className="w-[min(88%,272px)] rounded-3xl border border-white/20 bg-zinc-950 p-3 text-white shadow-xl">
      <div className="relative grid h-32 max-md:h-[clamp(80px,12svh,128px)] place-items-center rounded-2xl bg-linear-to-br from-white to-zinc-400 text-black">
        <Headphones
          size={94}
          strokeWidth={2.5}
          className="-rotate-12 drop-shadow-xl max-md:size-[min(10svh,94px)]"
        />
        <button
          aria-label="Save headphones"
          aria-pressed={saved}
          onClick={() => save(!saved)}
          className="absolute top-1 right-1 grid size-11 place-items-center rounded-full hover:bg-white/50 active:scale-90"
        >
          <Heart size={20} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <p className="flex justify-between px-1 py-4 max-md:py-2 font-semibold">
        Studio 01 <span>$120</span>
      </p>
      {qty ? (
        <div className="flex items-center justify-between rounded-full bg-white text-black">
          <button
            className="grid size-11 place-items-center"
            aria-label="Remove one"
            onClick={() => set(qty - 1)}
          >
            <Minus size={18} />
          </button>
          <span aria-live="polite" className="text-sm">
            {qty} in bag · ${qty * 120}
          </span>
          <button
            className="grid size-11 place-items-center"
            aria-label="Add one"
            onClick={() => set(qty + 1)}
          >
            <Plus size={18} />
          </button>
        </div>
      ) : (
        <button
          className="h-11 w-full rounded-full bg-white text-sm font-semibold text-black hover:bg-zinc-300"
          onClick={() => set(1)}
        >
          Add to bag
        </button>
      )}
    </div>
  );
}
