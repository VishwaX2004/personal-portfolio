"use client";
import { useEffect, useRef, useState } from "react";
const font = {
  H: [17, 17, 31, 17, 17],
  E: [31, 16, 30, 16, 31],
  L: [16, 16, 16, 16, 31],
  O: [14, 17, 17, 17, 14],
  W: [17, 17, 21, 21, 10],
  R: [30, 17, 30, 18, 17],
  D: [30, 17, 17, 17, 30],
};
export default function Game() {
  const ref = useRef(null),
    action = useRef((reset = false) => {
      void reset;
    });
  const [state, set] = useState("Play"),
    [lives, count] = useState(3);
  useEffect(() => {
    const c = ref.current,
      ctx = c.getContext("2d");
    let x = 450,
      y = 375,
      vx = 170,
      vy = -285,
      p = 450,
      life = 3,
      playing = false,
      id = 0,
      last = 0,
      dir = 0;
    let tiles = [];
    function draw() {
      ctx.clearRect(0, 0, 900, 480);
      ctx.fillStyle = "#f8f8f6";
      for (const [a, b] of tiles) ctx.fillRect(a, b, 21, 17);
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(p - 70, 440, 140, 9, 5);
      ctx.fill();
    }
    function setup() {
      tiles = [];
      life = 3;
      count(3);
      p = x = 450;
      y = 375;
      vx = 170;
      vy = -285;
      ["HELLO", "WORLD"].forEach((word, row) =>
        [...word].forEach((l, k) =>
          font[l].forEach((bits, j) => {
            for (let i = 0; i < 5; i++)
              if (bits & (16 >> i))
                tiles.push([103 + (k * 6 + i) * 24, 48 + row * 120 + j * 20]);
          }),
        ),
      );
      draw();
    }
    function pause(label = "Resume") {
      playing = false;
      cancelAnimationFrame(id);
      set(label);
    }
    const clamp = (v) => Math.min(830, Math.max(70, v));
    function frame(t) {
      const dt = Math.min((t - last) / 1000, 0.025);
      last = t;
      p = clamp(p + dir * dt * 510);
      for (let step = 0; step < 3 && playing; step++) {
        const prev = y;
        x += (vx * dt) / 3;
        y += (vy * dt) / 3;
        if (x < 8 || x > 892) {
          x = Math.max(8, Math.min(x, 892));
          vx = -vx;
        }
        if (y < 8) {
          y = 8;
          vy = Math.abs(vy);
        }
        if (vy > 0 && prev <= 432 && y >= 432 && Math.abs(x - p) < 77) {
          vy = -300;
          vx = (x - p) * 4;
        }
        const hit = tiles.findIndex(
          ([a, b]) => x > a - 8 && x < a + 29 && y > b - 8 && y < b + 25,
        );
        if (hit >= 0) {
          const [, b] = tiles.splice(hit, 1)[0];
          if (prev <= b - 8 || prev >= b + 25) vy = -vy;
          else vx = -vx;
          if (!tiles.length) pause("You won · Play again");
        }
        if (y > 490) {
          count(--life);
          if (!life) pause("Game over · Play again");
          else {
            x = p;
            y = 375;
            vy = -285;
            vx = 160;
          }
        }
      }
      draw();
      if (playing) id = requestAnimationFrame(frame);
    }
    action.current = (reset = false) => {
      if (reset) {
        pause("Play");
        setup();
        return;
      }
      if (playing) {
        pause();
        return;
      }
      if (!life || !tiles.length) setup();
      playing = true;
      set("Pause");
      last = performance.now();
      id = requestAnimationFrame(frame);
      c.focus({ preventScroll: true });
    };
    function key(e) {
      if (["ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
        if (e.key === " " && !e.repeat) action.current();
        else if (e.key !== " ") dir = e.key === "ArrowLeft" ? -1 : 1;
      }
    }
    function up() {
      dir = 0;
    }
    function pointer(e) {
      p = clamp(
        ((e.clientX - c.getBoundingClientRect().left) * 900) / c.clientWidth,
      );
      draw();
    }
    function hidden() {
      if (document.hidden && playing) pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && playing) pause();
    });
    observer.observe(c);
    document.addEventListener("visibilitychange", hidden);
    c.addEventListener("keydown", key);
    c.addEventListener("keyup", up);
    c.addEventListener("blur", up);
    c.addEventListener("pointermove", pointer);
    c.addEventListener("pointerdown", pointer);
    setup();
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
      document.removeEventListener("visibilitychange", hidden);
      c.removeEventListener("keydown", key);
      c.removeEventListener("keyup", up);
      c.removeEventListener("blur", up);
      c.removeEventListener("pointermove", pointer);
      c.removeEventListener("pointerdown", pointer);
    };
  }, []);
  return (
    <section className="mx-auto w-[min(87%,1360px)] py-[clamp(80px,10vw,165px)] max-md:w-[92%] max-md:py-6 short:py-2 max-w-[900px]">
      <div className="flex justify-between">
        <small
          className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]"
          aria-label={lives + " lives"}
        >
          {"● ".repeat(lives)}
          {"○ ".repeat(3 - lives)}
        </small>
        <a
          className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]"
          href="#contact"
        >
          Skip to contact ↓
        </a>
      </div>
      <canvas
        className="mx-auto my-[18px] w-full short:max-w-[max(220px,calc((100svh_-_160px)*1.875))] touch-pan-y"
        ref={ref}
        width="900"
        height="480"
        tabIndex={0}
        aria-label="Hello World brick breaker. Move with arrow keys or drag. Space pauses."
      />
      <div className="flex justify-center gap-4">
        <button
          className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px] bg-[#f2f1ec] text-[#101010] hover:bg-[#cec8bb]!"
          onClick={() => action.current()}
        >
          {state}
        </button>
        <button onClick={() => action.current(true)}>Restart</button>
      </div>
    </section>
  );
}
