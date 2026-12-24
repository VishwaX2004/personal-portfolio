"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "About", "Service", "Project", "Components", "Contact"];

export default function Header({ name, projects = false }) {
  const [open, toggle] = useState(false);
  const [active, set] = useState(projects ? "Project" : "Home");
  function destination(label) {
    if (label === "Contact") return "#contact";
    if (projects && label === "Project") return "/projects";
    return (projects ? "/" : "") + "#" + label.toLowerCase();
  }
  useEffect(() => {
    function track() {
      if (projects) {
        const contact = document.getElementById("contact");
        set(contact && contact.getBoundingClientRect().top < innerHeight * 0.45 ? "Contact" : "Project");
        return;
      }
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
    let frame;
    function schedule() {
      frame ??= requestAnimationFrame(() => {
        frame = undefined;
        track();
      });
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", track);
    window.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", track);
      window.removeEventListener("keydown", key);
    };
  }, [projects]);

  return (
    <header className="chrome fixed top-0 z-50 flex h-[var(--header-height)] w-full items-center justify-between border-b border-[#ffffff18] bg-[#030404] px-[3.1vw] uppercase transition-colors duration-300 hover:border-[#ffffff2a] hover:bg-[#1a1a1c] compact:px-[5%]">
      <a
        className="text-[clamp(16px,1.4vw,24px)] font-[850] tracking-[-0.055em] transition-colors duration-300 hover:text-[#f2f1ec]"
        href={destination("Home")}
        onClick={() => toggle(false)}
      >
        {name}
      </a>
      <button
        className="hidden size-11 -mr-2 compact:grid compact:place-items-center transition-colors duration-300 hover:text-[#f2f1ec]"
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
            ? "compact:absolute compact:top-full compact:max-h-[calc(100dvh_-_var(--header-height))] compact:overflow-y-auto compact:left-0 compact:grid compact:w-full compact:gap-0 compact:bg-[#080808] compact:px-[6%] compact:py-3 compact:text-[13px]"
            : "compact:hidden")
        }
      >
        {links.map((l) => (
          <a
            className="relative text-[#c6c6c6] transition-colors duration-300 hover:text-white aria-[current=location]:text-white after:absolute after:-bottom-[7px] after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white motion-safe:after:transition-transform motion-safe:after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=location]:after:scale-x-100 compact:py-[14px] compact:after:bottom-[6px] compact:after:w-[22px]"
            key={l}
            href={destination(l)}
            aria-current={l === active ? "location" : undefined}
            onClick={() => toggle(false)}
          >
            {l}
          </a>
        ))}
      </nav>
    </header>
  );
}
