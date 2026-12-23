"use client";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDownRight,
  Pause,
  Play,
  X,
  ShoppingBag,
  Search,
  Shirt,
  Layers,
  Truck,
  Images,
} from "lucide-react";
import Image from "next/image";
export function Skills({ skills }) {
  const [paused, set] = useState(false);
  return (
    <div className="mt-14 compact:mt-10 [&>div:first-child]:mb-4">
      <div className="flex justify-between items-center">
        <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
          Tech stack
        </small>
        <button
          className="grid size-9 place-items-center rounded-full border border-white/20 text-zinc-300 hover:bg-white/10 motion-reduce:hidden"
          aria-label={paused ? "Resume skills" : "Pause skills"}
          onClick={() => set(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%_94%,transparent)] motion-reduce:[mask-image:none]">
        <div
          className={
            "flex w-max animate-[roll_44s_linear_infinite] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:animate-none " +
            (paused ? "[animation-play-state:paused]" : "")
          }
        >
          {[...skills, ...skills, ...skills, ...skills].map((skill, i) => (
            <span
              key={i}
              aria-hidden={i >= skills.length}
              className="m-1 rounded-full border border-white/15 px-5 py-2.5 text-sm text-zinc-300 compact:px-4 compact:py-2 motion-reduce:aria-hidden:hidden"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
export function Services({ rows }) {
  const [selected, set] = useState(-1);
  return (
    <div
      className="relative isolate mt-[66px] border-b border-[#333] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-[var(--size)] before:translate-y-[var(--band)] before:bg-[#d8d3c6] before:opacity-0 before:transition-[transform,opacity] before:duration-300 has-[button:hover]:before:opacity-100 motion-reduce:before:transition-none"
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--band")}
    >
      {rows.map(([name, desc], i) => (
        <button
          className="grid w-full grid-cols-[8%_1fr_auto] items-center border-t border-[#333] px-[1vw] py-[2.1vw] text-left text-[clamp(20px,3.45vw,60px)] font-[680] tracking-[-0.055em] uppercase hover:text-black focus-visible:bg-[#d8d3c6] focus-visible:text-black aria-expanded:bg-[#d8d3c6] aria-expanded:text-black [&_svg]:size-[1em] [&:is(:hover,:focus-visible,[aria-expanded=true])_small]:text-inherit compact:grid-cols-[30px_1fr_auto] compact:px-[2px] compact:py-[23px] compact:text-[clamp(16px,4.4vw,28px)]"
          onPointerEnter={(e) => {
            e.currentTarget.parentElement?.style.setProperty(
              "--size",
              e.currentTarget.offsetHeight + "px",
            );
            e.currentTarget.parentElement?.style.setProperty(
              "--band",
              e.currentTarget.offsetTop + "px",
            );
          }}
          key={name}
          aria-expanded={selected === i}
          onClick={() => set(selected === i ? -1 : i)}
        >
          <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
            0{i + 1}
          </small>
          <span>
            {name}
            {selected === i && (
              <span className="my-3 block text-base font-normal leading-[1.6] tracking-normal normal-case">
                {desc}
              </span>
            )}
          </span>
          <ArrowDownRight />
        </button>
      ))}
    </div>
  );
}
function Modal({ title, children, close }) {
  const ref = useRef(null);
  return (
    <dialog
      className="rounded-[20px] border border-[#ffffff19] p-[clamp(25px,3.6vw,60px)] m-auto w-[min(92%,520px)] max-h-[90svh] bg-[#161718] backdrop:bg-black/75 backdrop:backdrop-blur-[7px]"
      aria-label={title}
      ref={(e) => {
        ref.current = e;
        if (e && !e.open) e.showModal();
      }}
      onClose={close}
    >
      <button
        className="float-right"
        aria-label="Close"
        onClick={() => ref.current?.close()}
      >
        <X />
      </button>
      <h4 className="mb-7 text-[28px] font-bold tracking-[-0.05em]">{title}</h4>
      {children}
    </dialog>
  );
}
function Demo({ i }) {
  const [n, set] = useState(0),
    [q, query] = useState("");
  const sizes = ["S", "M", "L", "XL"],
    items = ["Metal Garage", "VISCO", "MERGEPOINT", "FOT Boarding"],
    stages = ["Order received", "Packed", "Shipped", "Delivered"];
  return (
    <div className="[&_button]:mx-1 [&_button]:my-[6px] [&_button]:px-[15px]">
      <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
        Interactive example
      </small>
      {i === 0 && (
        <>
          <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
            Everyday tee · {sizes[n]}
          </p>
          {sizes.map((s, k) => (
            <button
              className={
                "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px] " +
                (k === n
                  ? "bg-[#f2f1ec] text-[#101010] hover:bg-[#cec8bb]!"
                  : "")
              }
              key={s}
              onClick={() => set(k)}
            >
              {s}
            </button>
          ))}
        </>
      )}
      {i === 1 && (
        <>
          <button
            className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px]"
            onClick={() => set(n + 1)}
          >
            Add to bag
          </button>
          {n > 0 && (
            <div className="mt-5 animate-[slide_300ms] bg-[#333] p-[22px]">
              Everyday tee × {n}{" "}
              <button aria-label="Remove one" onClick={() => set(n - 1)}>
                −
              </button>
            </div>
          )}
        </>
      )}
      {i === 2 && (
        <>
          <input
            className="mt-[6px] mb-[18px] block w-full rounded-lg border border-[#555] bg-[#090909] p-3"
            aria-label="Search projects"
            placeholder="Search projects"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
            {items
              .filter((x) => x.toLowerCase().includes(q.toLowerCase()))
              .join(" · ") || "No matches"}
          </p>
        </>
      )}
      {i === 3 && (
        <>
          <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
            {n} of 50 in stock
          </p>
          <meter
            className="my-5 block h-[3px] w-full accent-white [&::-webkit-progress-bar]:bg-[#333] [&::-webkit-progress-value]:bg-white"
            min={0}
            max={50}
            value={n}
          />
          <input
            className="mt-[6px] mb-[18px] block w-full rounded-lg border border-[#555] bg-[#090909] p-3"
            aria-label="Stock"
            type="range"
            min={0}
            max={50}
            value={n}
            onChange={(e) => set(+e.target.value)}
          />
        </>
      )}
      {i === 4 && (
        <>
          <Image
            width={500}
            height={300}
            src={
              "/" +
              ["metal-garage", "visco", "mergepoint", "fot-boarding"][n] +
              ".svg"
            }
            alt={items[n]}
          />
          <button
            className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px]"
            onClick={() => set((n + 1) % 4)}
          >
            Next image →
          </button>
        </>
      )}
      {i === 5 && (
        <>
          <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
            {n + 1}/4 · {stages[n]}
          </p>
          <progress
            className="my-5 block h-[3px] w-full accent-white [&::-webkit-progress-bar]:bg-[#333] [&::-webkit-progress-value]:bg-white"
            value={n + 1}
            max={4}
          />
          <button
            className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px]"
            onClick={() => set((n + 1) % 4)}
          >
            {n === 3 ? "Reset" : "Next stage"}
          </button>
        </>
      )}
    </div>
  );
}
export function Gallery({ names }) {
  const [index, set] = useState(0),
    [grid, show] = useState(false),
    [demo, select] = useState(-1),
    start = useRef(0),
    dragged = useRef(false);
  const move = (d) => set((v) => (v + d + 6) % 6);
  return (
    <section
      id="components"
      className="mx-auto w-[min(87%,1360px)] py-[clamp(80px,10vw,165px)] grid items-center grid-cols-[35%_59%] gap-[6%] compact:grid-cols-1 compact:gap-[34px]"
    >
      <div>
        <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
          Component library
        </small>
        <h2 className="my-[22px] pb-[0.08em] text-[clamp(54px,8.1vw,138px)] font-[850] leading-[0.95] tracking-[-0.08em] compact:text-[13vw] bg-[linear-gradient(#fafaf8_13%,#edeef0_29%,#c9cdd2_49%,#777e89_72%,#464d5a_87%)] bg-clip-text text-transparent">
          UI Lab
        </h2>
        <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
          Try the controls behind a storefront, from picking a size to tracking
          a delivery.
        </p>
        <div className="flex gap-2 flex-wrap">
          <button
            className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px] bg-[#f2f1ec] text-[#101010] hover:bg-[#cec8bb]!"
            onClick={() => show(!grid)}
          >
            {grid ? "Carousel" : "View all"}
          </button>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px]"
          >
            Message me
          </a>
        </div>
      </div>
      <div
        className="min-w-0 overflow-hidden"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div
          className={
            grid
              ? "grid grid-cols-2 gap-3"
              : "flex touch-pan-y gap-[14px] [&>button]:w-[55%] [&>button]:p-[5%] [&>button:not(:first-child)]:scale-[0.91] [&>button:not(:first-child)]:opacity-[0.38] compact:[&>button]:w-[76%]"
          }
          onPointerDown={(e) => {
            start.current = e.clientX;
            dragged.current = false;
            e.target.closest("button")?.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            const d = e.clientX - start.current;
            if (!grid && Math.abs(d) > 35) {
              dragged.current = true;
              move(d > 0 ? -1 : 1);
            }
          }}
        >
          {names.map((_, k) => {
            const i = grid ? k : (index + k) % 6,
              Icon = [Shirt, ShoppingBag, Search, Layers, Images, Truck][i];
            return (
              <button
                key={i}
                tabIndex={grid || k === 0 ? 0 : -1}
                className="flex aspect-[0.78] w-full flex-none flex-col justify-between rounded-2xl bg-[linear-gradient(145deg,#f0eee8,#b4b0a7)] p-[8%] text-left text-[clamp(16px,1.9vw,34px)] tracking-[-0.055em] text-[#141414] hover:brightness-110 [&_small]:text-[#333] [&_svg]:h-auto [&_svg]:w-[44%] [&_svg]:self-center"
                onClick={() => {
                  if (!dragged.current) select(i);
                }}
              >
                <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
                  0{i + 1} / 06 ↗
                </small>
                <Icon strokeWidth={1} />
                <strong>{names[i]}</strong>
              </button>
            );
          })}
        </div>
        {!grid && (
          <div className="flex items-center gap-3 mt-6">
            <progress
              className="my-5 block h-[3px] w-full accent-white [&::-webkit-progress-bar]:bg-[#333] [&::-webkit-progress-value]:bg-white"
              aria-label="Gallery"
              value={index + 1}
              max={6}
            />
            <button
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] w-[43px] flex-none [&_svg]:w-5 compact:w-[38px]"
              aria-label="Previous component"
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] w-[43px] flex-none [&_svg]:w-5 compact:w-[38px]"
              aria-label="Next component"
              onClick={() => move(1)}
            >
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
      {demo >= 0 && (
        <Modal title={names[demo]} close={() => select(-1)}>
          <Demo i={demo} />
        </Modal>
      )}
    </section>
  );
}
export function Contact({ online }) {
  const [open, show] = useState(false),
    [status, set] = useState("");
  return (
    <>
      <button
        className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px] bg-[#f2f1ec] text-[#101010] hover:bg-[#cec8bb]!"
        onClick={() => {
          set("");
          show(true);
        }}
      >
        Send a message ↗
      </button>
      {open && (
        <Modal title="Send a message" close={() => show(false)}>
          {online ? (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                set("Sending…");
                try {
                  const r = await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(
                      Object.fromEntries(new FormData(form)),
                    ),
                  });
                  if (r.status === 201) {
                    form.reset();
                    set("Message received. Thank you!");
                  } else
                    set(
                      r.status === 429
                        ? "Please wait ten minutes before trying again."
                        : r.status === 400
                          ? "Check your name, email and message."
                          : "Could not save your message. Try again later.",
                    );
                } catch {
                  set("Connection failed. Please try again.");
                }
              }}
            >
              <label>
                Name
                <input
                  className="mt-[6px] mb-[18px] block w-full rounded-lg border border-[#555] bg-[#090909] p-3"
                  required
                  minLength={2}
                  maxLength={80}
                  name="name"
                />
              </label>
              <label>
                Email
                <input
                  className="mt-[6px] mb-[18px] block w-full rounded-lg border border-[#555] bg-[#090909] p-3"
                  required
                  type="email"
                  name="email"
                  maxLength={254}
                />
              </label>
              <input name="website" hidden tabIndex={-1} autoComplete="off" />
              <label>
                Message
                <textarea
                  className="mt-[6px] mb-[18px] block w-full rounded-lg border border-[#555] bg-[#090909] p-3"
                  required
                  name="message"
                  minLength={10}
                  maxLength={3000}
                  rows={4}
                />
              </label>
              <button
                className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px] bg-[#f2f1ec] text-[#101010] hover:bg-[#cec8bb]!"
                disabled={status === "Sending…"}
              >
                Send
              </button>
              <p
                className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]"
                role="status"
              >
                {status}
              </p>
            </form>
          ) : (
            <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
              Message storage is offline. Please try again later.
            </p>
          )}
        </Modal>
      )}
    </>
  );
}
