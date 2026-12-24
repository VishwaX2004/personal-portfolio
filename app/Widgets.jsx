"use client";
import { useRef, useState } from "react";
import { Pause, Play, X } from "lucide-react";
export function Skills({ skills }) {
  const [paused, set] = useState(false);
  return (
    <div className="mt-[clamp(12px,4svh,56px)] max-md:mt-[1.5svh] [&>div:first-child]:mb-[1svh] max-md:[&>div:first-child]:mb-0 [@media(max-height:620px)]:grid [@media(max-height:620px)]:grid-cols-[auto_minmax(0,1fr)] [@media(max-height:620px)]:items-center [@media(max-height:620px)]:gap-2 [@media(max-height:620px)]:mt-1">
      <div className="flex justify-between items-center gap-2">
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
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%_94%,transparent)] motion-reduce:[mask-image:none] motion-reduce:overflow-x-auto">
        <div
          className={
            "flex w-max animate-[roll_44s_linear_infinite] motion-reduce:animate-none " +
            (paused ? "[animation-play-state:paused]" : "")
          }
        >
          {[...skills, ...skills, ...skills, ...skills].map((skill, i) => (
            <span
              key={i}
              aria-hidden={i >= skills.length}
              className="m-1 rounded-full border border-white/15 px-5 py-2.5 text-sm text-zinc-300 compact:px-4 compact:py-1.5 short:py-1 motion-reduce:aria-hidden:hidden"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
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
                if (status === "Sending…") return;
                const form = e.currentTarget;
                set("Sending…");
                try {
                  const r = await fetch("/api/contact", {
                    method: "POST",
                    signal: AbortSignal.timeout(30000),
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(
                      Object.fromEntries(new FormData(form)),
                    ),
                  });
                  if (r.status === 201) {
                    form.reset();
                    const { forwarded } = await r.json();
                    set(forwarded ? "Message received. Thank you!" : "Message saved. Email delivery wasn't confirmed. You can also use the email link in the footer.");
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
                  className="mt-[6px] mb-[18px] block w-full rounded-lg border border-[#555] bg-[#090909] p-3 max-md:text-base"
                  required
                  minLength={2}
                  maxLength={80}
                  name="name"
                />
              </label>
              <label>
                Email
                <input
                  className="mt-[6px] mb-[18px] block w-full rounded-lg border border-[#555] bg-[#090909] p-3 max-md:text-base"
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
                  className="mt-[6px] mb-[18px] block w-full rounded-lg border border-[#555] bg-[#090909] p-3 max-md:text-base"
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
