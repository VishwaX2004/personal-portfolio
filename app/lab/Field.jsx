"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
export default function Field() {
  const [value, set] = useState(""),
    [visible, toggle] = useState(false);
  const score = [
    value.length >= 12,
    /[a-zA-Z]/.test(value),
    /\d/.test(value),
    /[^a-zA-Z0-9]/.test(value),
  ].filter(Boolean).length;
  return (
    <div className="w-[min(88%,340px)] rounded-2xl border border-white/15 bg-zinc-950 p-5 text-white">
      <p className="mb-5 text-sm text-zinc-300">Try a made-up password.</p>
      <div className="relative">
        <label className="block">
          <input
            autoComplete="off"
            type={visible ? "text" : "password"}
            placeholder=" "
            value={value}
            onChange={(e) => set(e.target.value)}
            className="peer h-16 w-full rounded-xl border border-white/30 bg-black px-3 pt-4 pr-12 text-base focus:border-white"
          />
          <span className="pointer-events-none absolute left-3 top-2 text-xs text-zinc-400 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs">
            Demo password
          </span>
        </label>
        <button
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-0 top-2 grid size-12 place-items-center"
          onClick={() => toggle(!visible)}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      <div className="my-4 flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={
              "h-1 flex-1 rounded-full transition-colors " +
              (score >= i ? "bg-white" : "bg-white/15")
            }
          />
        ))}
      </div>
      <p aria-live="polite" className="text-xs text-zinc-300">
        {score}/4 ·{" "}
        {value.length < 12
          ? "Try 12 or more characters"
          : !/[a-zA-Z]/.test(value)
            ? "Add a letter"
            : !/[0-9]/.test(value)
              ? "Add a number"
              : !/[^a-zA-Z0-9]/.test(value)
                ? "Add a symbol"
                : "All checks met"}
      </p>
    </div>
  );
}
