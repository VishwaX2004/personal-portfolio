"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

const garageLabels = ["Storefront", "Featured cars", "Catalog", "Shopping cart", "My orders", "Dashboard", "Order details"];
const control = "grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-black/80 text-white hover:border-[#ffae42] hover:text-[#ffae42]";

const kyroLabels = ["Storefront", "Featured picks", "Catalog", "Fragrance", "My orders", "Sign in", "Dashboard", "Orders", "Order details"];

const posLabels = ["Sign in", "Dashboard", "Checkout", "Inventory", "Users", "Suppliers"];

export default function StoreTour({ screens, name, slug }) {
  const kyro = slug === "kyro-fragrance";
  const labels = slug === "smart-pos" ? posLabels : kyro ? kyroLabels : garageLabels;
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const screen = screens[index];
  if (!screen) return null;
  const move = (step) => setIndex(i => (i + step + screens.length) % screens.length);
  const keys = (event) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };
  const controls = (
    <div className="flex items-center gap-2 text-sm">
      <span aria-live="polite" className="mr-auto font-medium">
        <span className="mr-2 font-mono text-xs text-[#ffae42]">{index + 1}/{screens.length}</span>
        {labels[index] || "Preview"}
      </span>
      <button className={control} aria-label="Previous screenshot" onClick={() => move(-1)}><ChevronLeft size={18} /></button>
      <button className={control} aria-label="Next screenshot" onClick={() => move(1)}><ChevronRight size={18} /></button>
    </div>
  );
  return (
    <div onKeyDown={keys} className="flex min-w-0 flex-col justify-center gap-4 self-stretch bg-[radial-gradient(ellipse_at_60%_45%,#713c0d,#261a10_55%,#141312_85%)] p-3 sm:p-7">
      <button aria-label="Enlarge screenshot" onClick={() => dialog.current.showModal()} className="group relative aspect-[1.82] w-full overflow-hidden rounded-xl border border-white/20 bg-black shadow-2xl">
        <Image unoptimized={kyro || slug === "smart-pos"} src={screen.src} alt={screen.alt} fill sizes="(min-width:1024px) 50vw, 90vw" className="object-contain" />
        <span className="absolute right-2 bottom-2 rounded-full border border-white/20 bg-black/80 p-2 group-hover:text-[#ffae42]"><Maximize2 size={16} /></span>
      </button>
      {controls}
      <dialog ref={dialog} aria-label={name + " screenshots"} className="fixed inset-0 m-auto w-[96vw] max-w-none bg-transparent text-white backdrop:bg-black/95">
        <div className="flex justify-end pb-2"><button aria-label="Close gallery" className={control} onClick={() => dialog.current.close()}><X size={20} /></button></div>
        <Image unoptimized={kyro || slug === "smart-pos"} src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="96vw" className="mx-auto max-h-[calc(95dvh-112px)] w-full object-contain" />
        <div className="mx-auto mt-2 max-w-xl">{controls}</div>
      </dialog>
    </div>
  );
}
