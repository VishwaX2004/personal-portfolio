"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

const garageLabels = ["Storefront", "Featured cars", "Catalog", "Shopping cart", "My orders", "Dashboard", "Order details"];
const control = "grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-black/80 text-white hover:border-[var(--accent)] hover:text-[var(--accent)]";

const kyroLabels = ["Storefront", "Featured picks", "Catalog", "Fragrance", "My orders", "Sign in", "Dashboard", "Orders", "Order details"];

const posLabels = ["Sign in", "Dashboard", "Checkout", "Inventory", "Users", "Suppliers"];

export default function StoreTour({ screens, name, slug }) {
  const kyro = slug === "kyro-fragrance";
  const beauty = slug === "crystal-beauty-clear";
  const labels = beauty ? ["Storefront", "Catalog", "My orders", "Profile", "Sign in", "Dashboard"] : slug === "smart-pos" ? posLabels : kyro ? kyroLabels : garageLabels;
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const screen = screens[index];
  if (!screen) return null;
  const move = (step) => setIndex(i => (i + step + screens.length) % screens.length);
  const keys = (event) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };
  const controls = (
    <div className="flex items-center gap-2 text-sm">
      <span aria-live="polite" className="mr-auto min-w-0 [overflow-wrap:anywhere] font-medium max-sm:text-xs">
        <span className="mr-2 font-mono text-xs text-[var(--accent)]">{index + 1}/{screens.length}</span>
        {labels[index] || "Preview"}
      </span>
      <button className={control} aria-label="Previous screenshot" onClick={() => move(-1)}><ChevronLeft size={18} /></button>
      <button className={control} aria-label="Next screenshot" onClick={() => move(1)}><ChevronRight size={18} /></button>
    </div>
  );
  return (
    <div onKeyDown={keys} className="flex min-w-0 flex-col justify-center gap-4 self-stretch relative isolate overflow-hidden bg-zinc-900 p-3 sm:p-7 min-[850px]:max-lg:p-4">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-12 -z-20 blur-2xl saturate-150">
        <Image src={screens[0].src} alt="" fill sizes="(min-width:850px) 50vw, 90vw" className="object-cover" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-black/5 via-black/15 to-black/90" />
      <button aria-label="Enlarge screenshot" onClick={() => { setExpanded(true); dialog.current.showModal(); }} className="group relative aspect-[1.82] w-full overflow-hidden rounded-xl border border-white/20 bg-[var(--matte)] shadow-2xl">
        <Image src={screen.src} alt={screen.alt} fill sizes="(min-width:850px) 50vw, 90vw" className="object-contain" />
        <span className="absolute right-2 bottom-2 rounded-full border border-white/20 bg-black/80 p-2 group-hover:text-[var(--accent)]"><Maximize2 size={16} /></span>
      </button>
      {controls}
      <dialog ref={dialog} onClose={() => setExpanded(false)} aria-label={name + " screenshots"} className="fixed inset-0 m-auto w-[96vw] max-w-none bg-transparent text-white backdrop:bg-black/95">
        <div className="flex justify-end pb-2"><button aria-label="Close gallery" className={control} onClick={() => dialog.current.close()}><X size={20} /></button></div>
        {expanded && <Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="96vw" className="mx-auto max-h-[max(90px,calc(95dvh_-_112px))] w-full object-contain" />}
        <div className="mx-auto mt-2 max-w-xl">{controls}</div>
      </dialog>
    </div>
  );
}
