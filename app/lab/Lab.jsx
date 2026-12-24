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
    "Magnetic button", "Button",
    MousePointer2,
    Magnetic,
    "Move close to the button or tap to save an idea.",
  ],
  [
    "3D studio pass", "3D pass",
    Layers,
    Tilt,
    "Move across the pass to tilt it. Tap to flip.",
  ],
  [
    "Password field", "Password",
    TextCursorInput,
    Field,
    "Try the four checks with sample text. Nothing is sent.",
  ],
  ["Wave loader", "Loader", AudioLines, Loader, "Change the speed or pause the wave."],
  ["Sliding menu", "Menu", PanelTop, Dock, "Pick a destination to move the highlight."],
  [
    "Product card", "Product",
    ShoppingBag,
    Product,
    "Save the headphones or change the quantity in your bag.",
  ],
  [
    "Spotlight cursor", "Spotlight",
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
    <div className="min-w-0 bg-[#101112] flex flex-col h-[340px] max-md:h-[clamp(290px,45svh,420px)]">
      <div className="mb-3 flex flex-wrap max-md:gap-y-1 max-md:p-2 max-md:mb-0 max-md:[&_button]:px-2 max-md:[&>span]:max-w-[48%] items-center justify-between gap-2 text-xs text-zinc-300 p-4 pb-0">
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
        className="flex-1 overflow-auto rounded-xl bg-black p-4 text-xs leading-6 text-zinc-200 select-text m-4 mt-0 max-md:mx-2 max-md:mb-2 max-md:p-2 max-md:leading-5 max-md:whitespace-pre-wrap max-md:[overflow-wrap:anywhere]"
      >
        <code>{text}</code>
      </pre>
    </div>
  );
}
export default function Lab({ sources }) {
  const [index, select] = useState(0),
    [code, show] = useState(false),
    [version, reset] = useState(0);
  const [title, , , Preview, hint] = demos[index];

  return (
    <section
      id="components"
      className="mx-auto w-[min(87%,1360px)] max-lg:w-[92%] py-[clamp(20px,3svh,40px)] max-md:py-3"
    >
      <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[.16em] text-zinc-400">
        Components
        <span className="h-px grow bg-white/15" />
        04
      </div>
      <div className="my-4 flex flex-wrap items-end justify-between gap-4 max-md:my-3 max-md:items-center max-md:gap-2">
        <h2 className="text-[clamp(48px,5vw,80px)] max-md:text-[clamp(34px,10vw,46px)] font-extrabold leading-none tracking-[-.08em]">
          UI Lab
        </h2>
        <p className="pb-1 text-xs text-zinc-400 sm:text-sm max-md:max-w-[52%] max-md:pb-0 max-md:text-right max-md:text-balance">
          Try a component, then see how it works.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 max-md:gap-3 md:grid-cols-[minmax(226px,28%)_minmax(0,1fr)] lg:gap-8">
        <div className="hidden flex-col justify-between gap-3 md:flex">
          {demos.map(([name, , Icon], i) => (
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
        <div
          role="group"
          aria-label="Choose a component"
          className="flex flex-wrap gap-1.5 md:hidden"
        >
          {demos.map(([name, label, Icon], i) => (
            <button
              key={name}
              aria-label={name}
              aria-pressed={index === i}
              onClick={() => select(i)}
              className="flex min-h-14 grow basis-[21%] flex-col items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 text-[11px] font-medium text-zinc-300 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black active:scale-95 min-[580px]:basis-0"
            >
              <Icon size={18} aria-hidden />
              {label}
            </button>
          ))}
        </div>
        <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101112]">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 p-3 text-sm max-md:p-2">
            <div className="flex rounded-full bg-black p-1.5 max-md:p-0.5 max-md:[&_button]:min-h-11 max-md:[&_button]:px-3">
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
              className="grid size-10 place-items-center max-md:flex max-md:h-11 max-md:w-auto max-md:items-center max-md:gap-1.5 max-md:px-2 max-md:text-xs rounded-full hover:bg-white/10 disabled:invisible"
            >
              <RotateCcw size={16} />
              <span className="md:hidden">Reset</span>
            </button>
          </div>
          <div
            hidden={code}
            className="grid grid-cols-1 min-h-[340px] max-md:min-h-[clamp(180px,34svh,340px)] max-md:py-3 place-items-center bg-[radial-gradient(#ffffff18_1px,transparent_1px)] [background-size:18px_18px] py-6"
          >
            <Preview key={index + "-" + version} />
          </div>
          {code && <Source key={index} text={sources[index]} />}
          <div
            aria-live="polite"
            className="mt-auto flex items-center gap-4 max-md:gap-2 max-md:px-3 max-md:py-2.5 border-t border-white/10 px-4 py-3 text-xs text-zinc-300"
          >
            <span className="shrink-0 font-mono text-[11px] text-zinc-400">
              0{index + 1} / 07
            </span>
            <span>
              {!code && <strong className="block text-white md:hidden">{title}</strong>}
              {code ? title : hint}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
