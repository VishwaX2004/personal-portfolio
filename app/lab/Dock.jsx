"use client";
import { useState } from "react";
import { House, Compass, Bookmark } from "lucide-react";
export default function Dock() {
  const [active, set] = useState(0);
  const tabs = ["Home", "Explore", "Saved"];
  return (
    <div className="w-[min(90%,340px)] text-center text-white">
      <p
        key={active}
        aria-live="polite"
        className="mb-8 text-3xl font-semibold tracking-tight"
      >
        {["Welcome back", "Discover new ideas", "Your collection"][active]}
      </p>
      <nav
        aria-label="Demo navigation"
        className="rounded-full border border-white/15 bg-zinc-900 p-2 shadow-xl"
      >
        <div className="relative flex">
          <span
            className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-white transition-transform duration-300"
            style={{ transform: "translateX(" + active * 100 + "%)" }}
          />
          {[House, Compass, Bookmark].map((Icon, i) => (
            <button
              key={tabs[i]}
              onClick={() => set(i)}
              aria-pressed={i === active}
              className="relative flex flex-1 flex-col items-center gap-1 py-3 text-xs text-zinc-300 hover:text-white aria-pressed:text-black"
            >
              <Icon size={19} />
              {tabs[i]}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
