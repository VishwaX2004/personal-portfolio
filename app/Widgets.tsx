"use client";
import { useRef, useState, type ReactNode } from "react";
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
export function Skills({ skills }: { skills: string[] }) {
  const [paused, set] = useState(false);
  return (
    <div className="skills">
      <div className="flex justify-between items-center">
        <small>Tech stack</small>
        <button
          aria-label={paused ? "Resume skills" : "Pause skills"}
          onClick={() => set(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="strip">
          <div style={{ animationPlayState: paused ? "paused" : "running" }}>
            {[...skills, ...skills, ...skills, ...skills].map((_, j) => (
              <span key={j} aria-hidden={j >= skills.length}>
                {skills[(j + i * 3) % skills.length]}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
export function Services({ rows }: { rows: string[][] }) {
  const [selected, set] = useState(-1);
  return (
    <div
      className="services"
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--band")}
    >
      {rows.map(([name, desc], i) => (
        <button
          onPointerEnter={(e) =>
            e.currentTarget.parentElement?.style.setProperty(
              "--band",
              e.currentTarget.offsetTop + "px",
            )
          }
          key={name}
          aria-expanded={selected === i}
          onClick={() => set(selected === i ? -1 : i)}
        >
          <small>0{i + 1}</small>
          <span>
            {name}
            {selected === i && <span className="desc">{desc}</span>}
          </span>
          <ArrowDownRight />
        </button>
      ))}
    </div>
  );
}
function Modal({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <dialog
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
      <h4>{title}</h4>
      {children}
    </dialog>
  );
}
function Demo({ i }: { i: number }) {
  const [n, set] = useState(0),
    [q, query] = useState("");
  const sizes = ["S", "M", "L", "XL"],
    items = ["Metal Garage", "VISCO", "MERGEPOINT", "FOT Boarding"],
    stages = ["Order received", "Packed", "Shipped", "Delivered"];
  return (
    <div className="demo">
      <small>Interactive example</small>
      {i === 0 && (
        <>
          <p>Everyday tee · {sizes[n]}</p>
          {sizes.map((s, k) => (
            <button
              className={"pill " + (k === n ? "light" : "")}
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
          <button className="pill" onClick={() => set(n + 1)}>
            Add to bag
          </button>
          {n > 0 && (
            <div className="drawer">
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
            aria-label="Search projects"
            placeholder="Search projects"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <p>
            {items
              .filter((x) => x.toLowerCase().includes(q.toLowerCase()))
              .join(" · ") || "No matches"}
          </p>
        </>
      )}
      {i === 3 && (
        <>
          <p>{n} of 50 in stock</p>
          <meter min={0} max={50} value={n} />
          <input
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
          <button className="pill" onClick={() => set((n + 1) % 4)}>
            Next image →
          </button>
        </>
      )}
      {i === 5 && (
        <>
          <p>
            {n + 1}/4 · {stages[n]}
          </p>
          <progress value={n + 1} max={4} />
          <button className="pill" onClick={() => set((n + 1) % 4)}>
            {n === 3 ? "Reset" : "Next stage"}
          </button>
        </>
      )}
    </div>
  );
}
export function Gallery({ names }: { names: string[] }) {
  const [index, set] = useState(0),
    [grid, show] = useState(false),
    [demo, select] = useState(-1),
    start = useRef(0),
    dragged = useRef(false);
  const move = (d: number) => set((v) => (v + d + 6) % 6);
  return (
    <section id="components" className="wrap gallery">
      <div>
        <small>Component library</small>
        <h2 className="metal">UI Lab</h2>
        <p>
          Try the controls behind a storefront, from picking a size to tracking
          a delivery.
        </p>
        <div className="flex gap-2 flex-wrap">
          <button className="pill light" onClick={() => show(!grid)}>
            {grid ? "Carousel" : "View all"}
          </button>
          <a href="#contact" className="pill">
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
          className={grid ? "tiles" : "rail"}
          onPointerDown={(e) => {
            start.current = e.clientX;
            dragged.current = false;
            (e.target as HTMLElement)
              .closest("button")
              ?.setPointerCapture(e.pointerId);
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
                className="tile"
                onClick={() => {
                  if (!dragged.current) select(i);
                }}
              >
                <small>0{i + 1} / 06 ↗</small>
                <Icon strokeWidth={1} />
                <strong>{names[i]}</strong>
              </button>
            );
          })}
        </div>
        {!grid && (
          <div className="flex items-center gap-3 mt-6">
            <progress aria-label="Gallery" value={index + 1} max={6} />
            <button
              className="circle"
              aria-label="Previous component"
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              className="circle"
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
export function Contact({ online }: { online: boolean }) {
  const [open, show] = useState(false),
    [status, set] = useState("");
  return (
    <>
      <button
        className="pill light"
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
                <input required minLength={2} maxLength={80} name="name" />
              </label>
              <label>
                Email
                <input required type="email" name="email" maxLength={254} />
              </label>
              <input name="website" hidden tabIndex={-1} autoComplete="off" />
              <label>
                Message
                <textarea
                  required
                  name="message"
                  minLength={10}
                  maxLength={3000}
                  rows={4}
                />
              </label>
              <button className="pill light" disabled={status === "Sending…"}>
                Send
              </button>
              <p role="status">{status}</p>
            </form>
          ) : (
            <p>Message storage is offline. Please try again later.</p>
          )}
        </Modal>
      )}
    </>
  );
}
