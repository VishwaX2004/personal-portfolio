"use client";
import { useState } from "react";
import {
  MousePointer2,
  Layers,
  TextCursorInput,
  AudioLines,
  PanelTop,
  ShoppingBag,
  Scan,
  RotateCcw,
  Code2,
  Copy,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import Magnetic from "./Magnetic.jsx";
import Tilt from "./Tilt.jsx";
import Field from "./Field.jsx";
import Loader from "./Loader.jsx";
import Dock from "./Dock.jsx";
import Product from "./Product.jsx";
import Spotlight from "./Spotlight.jsx";
const demos = [
  [
    "Magnetic button",
    MousePointer2,
    Magnetic,
    "Move close to the button or tap to save an idea.",
  ],
  [
    "3D studio pass",
    Layers,
    Tilt,
    "Move across the pass to tilt it. Tap to flip.",
  ],
  [
    "Password field",
    TextCursorInput,
    Field,
    "Try the four checks with sample text. Nothing is sent.",
  ],
  ["Wave loader", AudioLines, Loader, "Change the speed or pause the wave."],
  ["Sliding menu", PanelTop, Dock, "Pick a destination to move the highlight."],
  [
    "Product card",
    ShoppingBag,
    Product,
    "Save the headphones or change the quantity in your bag.",
  ],
  [
    "Spotlight cursor",
    Scan,
    Spotlight,
    "Move, tap or press Enter to shift the spotlight.",
  ],
];
function Source({ text }) {
  const [label, set] = useState("Copy code");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      set("Copied!");
    } catch {
      set("Select text below");
    }
  }
  return (
    <div className="min-w-0 bg-[#101112] flex flex-col h-[340px]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-300 p-4 pb-0">
        <span>JSX · Tailwind CSS · lucide-react</span>
        <button
          className="flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 hover:bg-white/10"
          onClick={copy}
          aria-live="polite"
        >
          <Copy size={15} />
          {label}
        </button>
      </div>
      <pre
        tabIndex={0}
        className="flex-1 overflow-auto rounded-xl bg-black p-4 text-xs leading-6 text-zinc-200 select-text m-4 mt-0"
      >
        <code>{text}</code>
      </pre>
    </div>
  );
}
export default function Lab({ sources, children }) {
  const [index, select] = useState(0),
    [code, show] = useState(false),
    [version, reset] = useState(0);
  const [title, , Preview, hint] = demos[index];
  const step = (d) => select((index + d + demos.length) % demos.length);
  return (
    <section
      id="components"
      className="mx-auto w-[min(87%,1360px)] py-[clamp(20px,3svh,40px)]"
    >
      <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[.16em] text-zinc-400">
        Components
        <span className="h-px grow bg-white/15" />
        04
      </div>
      <div className="my-4 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[clamp(48px,5vw,80px)] font-extrabold leading-none tracking-[-.08em]">
          UI Lab
        </h2>
        <p className="pb-1 text-xs text-zinc-400 sm:text-sm">
          Try a component, then see how it works.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(240px,28%)_1fr] lg:gap-8">
        <div className="hidden flex-col justify-between gap-3 lg:flex">
          {demos.map(([name, Icon], i) => (
            <button
              key={name}
              aria-pressed={index === i}
              onClick={() => select(i)}
              className="group flex min-h-13 grow items-center gap-3 rounded-lg px-4 text-left text-[14px] font-medium text-zinc-400 hover:bg-white/10 hover:text-white aria-pressed:bg-white aria-pressed:text-black transition-colors duration-200"
            >
              <Icon size={18} />
              {name}
              <ChevronRight
                size={16}
                className="ml-auto opacity-0 group-aria-pressed:opacity-100"
              />
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between gap-2 lg:hidden">
          <button
            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25"
            onClick={() => step(-1)}
            aria-label="Previous demo"
          >
            <ArrowLeft size={17} />
          </button>
          <select
            aria-label="Select component"
            className="h-10 min-w-0 grow rounded-lg border border-white/20 bg-zinc-900 px-3 text-sm"
            value={index}
            onChange={(e) => select(Number(e.target.value))}
          >
            {demos.map(([name], i) => (
              <option key={name} value={i}>
                {i + 1}. {name}
              </option>
            ))}
          </select>
          <button
            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25"
            onClick={() => step(1)}
            aria-label="Next demo"
          >
            <ArrowRight size={17} />
          </button>
        </div>
        <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101112]">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 p-3 text-sm">
            <div className="flex rounded-full bg-black p-1.5">
              <button
                aria-pressed={!code}
                onClick={() => show(false)}
                className="min-h-9 rounded-full px-3 text-xs text-zinc-400 aria-pressed:bg-zinc-800 aria-pressed:text-white"
              >
                Preview
              </button>
              <button
                aria-pressed={code}
                onClick={() => show(true)}
                className="flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs text-zinc-400 aria-pressed:bg-zinc-800 aria-pressed:text-white"
              >
                <Code2 size={14} />
                Code
              </button>
            </div>
            <button
              disabled={code}
              title="Reset demo"
              aria-label="Reset demo"
              onClick={() => reset(version + 1)}
              className="grid size-10 place-items-center rounded-full hover:bg-white/10 disabled:invisible"
            >
              <RotateCcw size={16} />
            </button>
          </div>
          <div
            hidden={code}
            className="grid h-[340px] place-items-center bg-[radial-gradient(#ffffff18_1px,transparent_1px)] [background-size:18px_18px] py-6"
          >
            <Preview key={index + "-" + version} />
          </div>
          {code && <Source key={index} text={sources[index]} />}
          <div
            aria-live="polite"
            className="mt-auto flex items-center gap-4 border-t border-white/10 px-4 py-3 text-xs text-zinc-300"
          >
            <span className="hidden font-mono text-[11px] text-zinc-400 sm:inline">
              0{index + 1} / 07
            </span>
            {code ? title : hint}
          </div>
        </div>
      </div>
    </section>
  );
}
