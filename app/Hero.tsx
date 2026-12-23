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
export default function Hero({
  name,
  short,
  role,
  portrait,
}: {
  name: string;
  short: string;
  role: string;
  portrait: string;
}) {
  const root = useRef<HTMLElement>(null),
    timeline = useRef<gsap.core.Timeline | null>(null);
  const [open, toggle] = useState(false),
    [active, set] = useState("Home"),
    [src, change] = useState("/me.png");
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
    function key(e: KeyboardEvent) {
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
      const el = root.current!,
        q = gsap.utils.selector(el);
      const glyphs = q(".glyph") as HTMLElement[],
        title = q(".title")[0] as HTMLElement;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const params = new URLSearchParams(location.search);
      const debug =
        process.env.NODE_ENV === "development" && params.has("seek");
      let seen = false;
      try {
        seen = !!sessionStorage.getItem("seen");
      } catch {}
      const play =
        debug ||
        (process.env.NODE_ENV === "development" && params.has("replay")) ||
        (!reduced && !seen && !location.hash && scrollY < 5);
      const finish = () => {
        timeline.current?.progress(1).pause();
        if (timeline.current) el.classList.remove("waiting");
        try {
          sessionStorage.setItem("seen", "1");
        } catch {}
      };
      let disposed = false;
      function build(start: boolean) {
        const w = el.clientWidth,
          h = el.clientHeight,
          small = w <= 760 || h > w;
        const scale = Math.min(
          (w / 1440) * (small ? 1.28 : 1),
          (h / 810) * 1.22,
        );
        const cap = 143 * scale,
          cy = h * (small ? 0.337 : 0.456),
          base = h * 0.505;
        const pivot = w * 0.52,
          py = h * 0.647;
        const states = [
          short,
          ...Array.from(
            word,
            (_, i) => word.slice(0, i + 1) + short.slice(i + 1),
          ),
        ];
        const ctx = document.createElement("canvas").getContext("2d")!;
        ctx.font = '900 200px "Inter Variable", Arial';
        const width = (l: string) => ctx.measureText(l).width - 12;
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
        const tl = gsap.timeline({
          paused: true,
          onComplete: () => {
            try {
              sessionStorage.setItem("seen", "1");
            } catch {}
          },
        });
        timeline.current = tl;
        tl.addLabel("drop", 0)
          .set(".skip", { autoAlpha: 1 }, 0)
          .set(".chrome,.role,.actions,.portrait", { autoAlpha: 0 }, 0)
          .set(
            ".ball",
            {
              x: pivot,
              y: -60,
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
            { y: h * 0.55, duration: 0.27, ease: "power2.out" },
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
          .set(".skip", { autoAlpha: 0 }, 5.2);
        el.classList.remove("waiting");
        if (start && debug) tl.seek(Number(params.get("seek")) || 0);
        else if (start) tl.play(0);
        else finish();
      }
      let cancelled = false;
      function stop() {
        cancelled = true;
        finish();
      }
      function resize() {
        timeline.current?.kill();
        build(false);
      }
      function key(e: KeyboardEvent) {
        if (["Escape", "Tab", "PageDown", "ArrowDown", " "].includes(e.key))
          stop();
      }
      const events = ["wheel", "touchmove", "scroll"];
      events.forEach((s) =>
        window.addEventListener(s, stop, { passive: true, once: true }),
      );
      window.addEventListener("keydown", key);
      window.addEventListener("resize", resize);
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
        gsap.utils
          .toArray<HTMLElement>("[data-reveal]", document)
          .forEach((node) =>
            gsap.from(node, {
              scrollTrigger: { trigger: node, start: "top 94%", once: true },
              opacity: 0,
              y: 35,
              duration: 0.7,
            }),
          );
      return () => {
        disposed = true;
        timeline.current?.kill();
        events.forEach((s) => window.removeEventListener(s, stop));
        window.removeEventListener("keydown", key);
        window.removeEventListener("resize", resize);
      };
    },
    { scope: root },
  );
  const parts = role.split(" ");
  return (
    <section id="home" className="waiting" ref={root} suppressHydrationWarning>
      <header className="chrome">
        <a className="brand" href="#home" onClick={() => toggle(false)}>
          {name}
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""}>
          {links.map((l) => (
            <a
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
      <div aria-hidden className="ball" />
      <div aria-hidden className="pivot">
        <div className="stem" />
      </div>
      <div className="title" aria-hidden>
        {[...word].map((c, i) => (
          <span className="glyph metal" key={i}>
            {c}
          </span>
        ))}
      </div>
      <Image
        className="portrait"
        alt={src === "/me.png" ? "Illustrated silhouette" : name}
        src={src}
        onError={() => change("/me.png")}
        priority
        width={514}
        height={695}
      />
      <div className="role">
        <b>{parts.slice(0, -1).join(" ")}</b> <i>{parts.at(-1)}</i>
      </div>
      <div className="actions">
        <a className="circle" aria-label="About me" href="#about">
          <ArrowDownRight />
        </a>
        <a className="pill" href="#contact">
          Contact
        </a>
      </div>
      <button className="skip" onClick={() => timeline.current?.progress(1)}>
        Skip intro ↘
      </button>
    </section>
  );
}
