"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ArrowDownRight, Menu, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);
const links = ["Home", "About", "Service", "Project", "Components", "Contact"];
const word = "PORTFOLIO";
export default function Hero({ name, short, role, portrait }) {
  const root = useRef(null),
    timeline = useRef(null);
  const [open, toggle] = useState(false),
    [active, set] = useState("Home"),
    [src, change] = useState(portrait && portrait !== "/portrait.svg" ? portrait : "/me.png");
  useEffect(() => {
    function track() {
      set(
        links
          .filter(
            (s) =>
              (document.getElementById(s.toLowerCase())?.getBoundingClientRect()
                .top ?? Infinity) <
              innerHeight * 0.45,
          )
          .pop() || "Home",
      );
    }
    function key(e) {
      if (e.key === "Escape") toggle(false);
    }
    track();
    window.addEventListener("scroll", track);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useGSAP(
    () => {
      const el = root.current,
        q = gsap.utils.selector(el);
      const glyphs = q(".glyph"),
        title = q(".title")[0];
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const params = new URLSearchParams(location.search);
      const debug =
        process.env.NODE_ENV === "development" && params.has("seek");
      const play =
        debug ||
        (process.env.NODE_ENV === "development" && params.has("replay")) ||
        (!reduced &&
          (!location.hash || location.hash === "#home") &&
          scrollY < 5);
      const finish = () => timeline.current?.progress(1).pause();
      let disposed = false;
      let lastWidth, lastHeight;
      function build(start, resumeAt = 0) {
        const w = el.clientWidth,
          h = el.clientHeight,
          portraitLayout = h >= w;
        lastWidth = w;
        lastHeight = h;
        // Keep the swing, bounce and letter arcs in one scaled coordinate system.
        const scale = Math.min(
          w / (portraitLayout ? 1125 : 1440),
          (h / 810) * 1.22,
        );
        const cap = 143 * scale,
          base = h * 0.505,
          pivot = w * 0.52,
          py = base + 115 * scale,
          cy = h * 0.456;
        const states = [
          short,
          ...Array.from(
            word,
            (_, i) => word.slice(0, i + 1) + short.slice(i + 1),
          ),
        ];
        const ctx = document.createElement("canvas").getContext("2d");
        ctx.font = '900 200px "Inter Variable", Arial';
        const width = (l) => ctx.measureText(l).width - 12;
        const unit =
          (1030 * scale) / [...word].reduce((sum, l) => sum + width(l), 0);
        title.style.fontSize = 200 * unit + "px";
        const layouts = states.map((s) => {
          let x = (w - [...s].reduce((a, l) => a + width(l) * unit, 0)) / 2;
          return [...s].map((l) => {
            const left = x;
            x += width(l) * unit;
            return left - 6 * unit;
          });
        });
        const tl = gsap.timeline({ paused: true });
        timeline.current = tl;
        tl.addLabel("drop", 0)
          .set(".skip", { autoAlpha: 1 }, 0)
          .set(".chrome,.role,.actions,.portrait", { autoAlpha: 0 }, 0)
          .set(
            ".ball",
            {
              x: pivot,
              y: -60 * scale,
              width: 47 * scale,
              height: 47 * scale,
              xPercent: -50,
              yPercent: -50,
              opacity: 1,
            },
            0,
          )
          .to(".ball", { y: py, duration: 0.35, ease: "power2.in" }, 0)
          .to(
            ".ball",
            {
              scaleX: 1.4,
              scaleY: 0.55,
              boxShadow: "0 0 45px #ffffff88",
              duration: 0.05,
            },
            0.3,
          )
          .to(".ball", { scaleX: 0.85, scaleY: 1.22, duration: 0.08 }, 0.35)
          .to(
            ".ball",
            { scale: 1, boxShadow: "0 0 0px transparent", duration: 0.15 },
            0.44,
          )
          .to(
            ".ball",
            { y: py - 79 * scale, duration: 0.27, ease: "power2.out" },
            0.35,
          )
          .to(".ball", { y: py, duration: 0.33, ease: "power2.in" }, 0.62)
          .addLabel("stem", 0.95)
          .set(".pivot", { x: pivot, y: py, rotation: 0 }, 0)
          .set(
            ".stem",
            {
              width: 38 * scale,
              height: 142 * scale,
              bottom: 40 * scale,
              xPercent: -50,
              y: -h,
              opacity: 1,
            },
            0,
          )
          .to(".stem", { y: 0, duration: 0.29, ease: "power3.in" }, 0.95)
          .to(
            ".stem",
            { scaleY: 0.92, yoyo: true, repeat: 1, duration: 0.04 },
            1.24,
          )
          .addLabel("swing", 1.27)
          .to(
            ".pivot",
            { rotation: -65, duration: 0.48, ease: "power2.inOut" },
            1.27,
          )
          .to(
            ".pivot",
            { rotation: 65, duration: 0.49, ease: "power2.inOut" },
            1.77,
          )
          .to(
            ".pivot",
            {
              rotation: 0,
              x: layouts[0][3] + 33 * unit,
              y: base + cap * 0.5 + 40 * scale,
              duration: 0.27,
            },
            2.26,
          )
          .to(".ball,.stem", { scale: 0, duration: 0.16 }, 2.4)
          .set(".title", { y: base - 100 * unit }, 0);
        glyphs.forEach((g, i) => {
          tl.set(
            g,
            { textContent: short[i] || "", opacity: 0, rotation: 0, y: 0 },
            0,
          );
          if (i > 5) return;
          const side = i < 3 ? -1 : 1,
            j = i < 3 ? 2 - i : i - 3,
            t = (i < 3 ? 1.4 : 1.96) + 0.073 * j;
          const target = layouts[0][i],
            from =
              pivot +
              side * (65 + j * 39) * scale -
              (width(short[i]) * unit) / 2;
          tl.set(
            g,
            {
              x: from,
              y: py - base - cap * 0.84,
              rotation: side * (25 + j * 20),
              opacity: 1,
            },
            t,
          )
            .to(
              g,
              { x: target, duration: 0.37 + j * 0.05, ease: "power1.out" },
              t,
            )
            .to(
              g,
              {
                y: -cap * (0.57 + j * 0.18),
                duration: 0.16 + j * 0.02,
                ease: "power2.out",
              },
              t,
            )
            .to(
              g,
              { y: 0, duration: 0.21 + j * 0.03, ease: "power2.in" },
              t + 0.16 + j * 0.02,
            )
            .to(g, { rotation: -side * 3, duration: 0.31 + j * 0.05 }, t)
            .to(g, { rotation: 0, duration: 0.07 }, t + 0.31 + j * 0.05);
        });
        tl.addLabel("replace", 2.8);
        states.slice(1).forEach((s, i) => {
          const t = 2.8 + i * 0.105;
          tl.set(
            glyphs[i],
            {
              textContent: s[i],
              opacity: 1,
              ...(i >= 6 ? { x: layouts[i + 1][i] } : {}),
            },
            t,
          );
          s.split("").forEach((_, k) =>
            tl.to(
              glyphs[k],
              { x: layouts[i + 1][k], duration: 0.1, ease: "power1.inOut" },
              t,
            ),
          );
        });
        tl.addLabel("reveal", 3.95)
          .to(".title", { y: cy - 100 * unit, duration: 0.43 }, 3.95)
          .fromTo(
            ".role,.actions",
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, stagger: 0.09, duration: 0.34 },
            3.97,
          )
          .fromTo(
            ".portrait",
            { yPercent: 101, autoAlpha: 1 },
            {
              yPercent: 0,
              duration: 1.2,
              ease: "power2.out",
              immediateRender: false,
            },
            4.07,
          )
          .fromTo(
            ".chrome",
            { y: -16, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.32 },
            4.88,
          )
          .set(".skip", { autoAlpha: 0 }, 3.97);
        el.classList.remove("waiting");
        if (start && debug) tl.seek(Number(params.get("seek")) || 0);
        else if (start) tl.play(resumeAt);
        else finish();
      }
      let cancelled = false;
      function stop() {
        cancelled = true;
        finish();
      }
      function resize() {
        const previous = timeline.current;
        if (
          !previous ||
          disposed ||
          (lastWidth === el.clientWidth && lastHeight === el.clientHeight)
        )
          return;
        const time = previous.time();
        const running = !previous.paused() && previous.progress() < 1;
        previous.revert();
        build(running || debug, time);
      }
      function key(e) {
        if (["Escape", "Tab", "PageDown", "ArrowDown", " "].includes(e.key))
          stop();
      }
      const events = ["wheel", "touchmove"];
      function onScroll() {
        if (scrollY > 4) stop();
      }
      events.forEach((s) =>
        window.addEventListener(s, stop, { passive: true, once: true }),
      );
      window.addEventListener("keydown", key);
      const observer = new ResizeObserver(resize);
      observer.observe(el);
      window.addEventListener("scroll", onScroll, { passive: true });
      Promise.race([
        document.fonts.load('900 200px "Inter Variable"'),
        new Promise((r) => setTimeout(r, 900)),
      ])
        .catch(() => {})
        .then(() => {
          if (disposed) return;
          try {
            build(play && !cancelled);
          } catch {
            el.classList.remove("waiting");
            el.classList.add("fallback");
          }
        });
      if (!reduced)
        gsap.utils.toArray("[data-reveal]", document).forEach((node) =>
          gsap.from(node, {
            scrollTrigger: { trigger: node, start: "top 94%", once: true },
            opacity: 0,
            y: 35,
            duration: 0.7,
          }),
        );
      return () => {
        disposed = true;
        timeline.current?.revert();
        timeline.current = null;
        events.forEach((s) => window.removeEventListener(s, stop));
        window.removeEventListener("keydown", key);
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      };
    },
    { scope: root },
  );
  const parts = role.split(" ");
  return (
    <section
      id="home"
      className="waiting group relative h-svh overflow-clip bg-[radial-gradient(ellipse_at_50%_56%,#161819,transparent_65%)] [&.waiting>*]:invisible [&.waiting>*]:animate-[recover_10ms_2s_forwards] motion-reduce:[&.waiting>*]:[animation-delay:0s] compact:after:absolute compact:after:inset-x-0 compact:after:bottom-0 compact:after:h-[22%] compact:after:bg-linear-to-b compact:after:from-transparent compact:after:to-[#030404] compact:after:pointer-events-none"
      ref={root}
    >
      <header className="chrome fixed top-0 z-50 flex h-[72px] w-full items-center justify-between border-b border-[#ffffff18] bg-[#030404] px-[3.1vw] uppercase transition-all duration-300 hover:border-[#ffffff2a] hover:bg-[#1a1a1c] compact:h-[60px] compact:px-[5%] short:h-[46px]">
        <a
          className="text-[clamp(16px,1.4vw,24px)] font-[850] tracking-[-0.055em] transition-colors duration-300 hover:text-[#f2f1ec]"
          href="#home"
          onClick={() => toggle(false)}
        >
          {name}
        </a>
        <button
          className="hidden compact:block transition-colors duration-300 hover:text-[#f2f1ec]"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={
            "flex items-center gap-[2.3vw] text-[11px] font-[550] tracking-[0.09em] max-[901px]:gap-[1.5vw] max-[901px]:text-[10px] " +
            (open
              ? "compact:absolute compact:top-full compact:left-0 compact:grid compact:w-full compact:gap-0 compact:bg-[#080808] compact:px-[6%] compact:py-3 compact:text-[13px]"
              : "compact:hidden")
          }
        >
          {links.map((l) => (
            <a
              className="relative text-[#c6c6c6] transition-colors duration-300 hover:text-white aria-[current=location]:text-white aria-[current=location]:after:absolute aria-[current=location]:after:-bottom-[7px] aria-[current=location]:after:left-0 aria-[current=location]:after:h-px aria-[current=location]:after:w-full aria-[current=location]:after:bg-white aria-[current=location]:after:transition-all aria-[current=location]:after:duration-500 aria-[current=location]:after:ease-out compact:py-[14px] compact:aria-[current=location]:after:bottom-[6px] compact:aria-[current=location]:after:w-[22px]"
              key={l}
              href={"#" + l.toLowerCase()}
              aria-current={l === active ? "location" : undefined}
              onClick={() => toggle(false)}
            >
              {l}
            </a>
          ))}
        </nav>
      </header>
      <h1 className="sr-only">
        {name} — {role} portfolio
      </h1>
      <div
        aria-hidden
        className="ball absolute top-0 left-0 rounded-full bg-white opacity-0"
      />
      <div aria-hidden className="pivot absolute top-0 left-0">
        <div className="stem absolute origin-bottom opacity-0 bg-[linear-gradient(#fafaf8_13%,#edeef0_29%,#c9cdd2_49%,#777e89_72%,#464d5a_87%)]" />
      </div>
      <div
        className="title pointer-events-none absolute top-0 left-0 w-full leading-none font-black tracking-[-0.06em] group-[.waiting]:top-[45%] group-[.waiting]:-translate-y-1/2 group-[.waiting]:text-[12vw] group-[.waiting]:text-center group-[.fallback]:top-[45%] group-[.fallback]:text-[12vw] group-[.fallback]:text-center"
        aria-hidden
      >
        {[...word].map((c, i) => (
          <span
            className="glyph absolute top-0 left-0 block pr-[0.04em] tracking-normal group-[.waiting]:static group-[.waiting]:inline group-[.fallback]:static group-[.fallback]:inline bg-[linear-gradient(#fafaf8_13%,#edeef0_29%,#c9cdd2_49%,#777e89_72%,#464d5a_87%)] bg-clip-text text-transparent"
            key={i}
          >
            {c}
          </span>
        ))}
      </div>
      <div className="portrait pointer-events-none absolute inset-x-0 bottom-0 flex h-[80.4%] justify-center">
        <Image
          className="aspect-square h-full w-auto max-w-none shrink-0 object-contain object-bottom"
          alt={name}
          src={src}
          onError={() => change("/me.png")}
          priority
          width={1254}
          height={1254}
        />
      </div>
      <div className="contents [@media(max-width:1024px),(orientation:portrait),(max-height:500px)]:flex absolute inset-x-0 bottom-0 z-[2] items-center justify-between gap-14 bg-linear-to-t from-black/90 via-black/55 to-transparent px-[6%] pt-[8svh] pb-[max(4svh,env(safe-area-inset-bottom))] max-[480px]:flex-col max-[480px]:justify-center short:pb-3 short:pt-6">
        <div className="role text-[clamp(17px,2.6vw,23px)] leading-tight tracking-[-0.04em] max-[480px]:text-xl [@media(min-width:1025px)_and_(orientation:landscape)_and_(min-height:501px)]:absolute top-[60.6%] left-[15.7%] [@media(min-width:1025px)_and_(orientation:landscape)_and_(min-height:501px)]:-translate-y-1/2 [@media(min-width:1025px)_and_(orientation:landscape)_and_(min-height:501px)]:text-[min(1.74vw,3.1svh)]">
          <b>{parts.slice(0, -1).join(" ")}</b>{" "}
          <i className="font-[350] text-[#d7d8db]">{parts.at(-1)}</i>
        </div>
        <div className="actions flex items-center gap-2.5 [@media(min-width:1025px)_and_(orientation:landscape)_and_(min-height:501px)]:absolute top-[60.6%] left-[69.8%] [@media(min-width:1025px)_and_(orientation:landscape)_and_(min-height:501px)]:-translate-y-1/2 [&_a]:inline-flex [&_a]:h-11 [&_a]:items-center [&_a]:justify-center [&_a]:rounded-full [&_a]:border [&_a]:border-[#aaaaac] [&_a]:text-sm [&_a]:tracking-[-0.02em] [&_a:hover]:bg-[#f2f1ec] [&_a:hover]:text-[#101010]">
          <a className="w-11" aria-label="About me" href="#about">
            <ArrowDownRight size={20} />
          </a>
          <a className="min-w-28 px-5 max-[480px]:min-w-36" href="#contact">
            Contact
          </a>
        </div>
      </div>
      <button
        className="skip absolute right-[4vw] bottom-[25px] invisible opacity-0 compact:z-[3] font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]"
        onClick={() => timeline.current?.progress(1)}
      >
        Skip intro ↘
      </button>
    </section>
  );
}
