import { content } from "../lib/db.js";
import { media } from "../lib/content.js";
import Hero from "./Hero.jsx";
import Work from "./Work.jsx";
import { Skills, Services, Gallery, Contact } from "./Widgets.jsx";
import Game from "./Game.jsx";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Home() {
  const { p, list, online } = await content();
  return (
    <main>
      <Hero
        name={p.name}
        short={p.short}
        role={p.role}
        portrait={media(p.portrait)}
      />
      <section
        id="about"
        className="mx-auto w-[min(87%,1360px)] py-[clamp(80px,10vw,165px)]"
      >
        <div className="grid items-center gap-[6vw] compact:grid-cols-1 compact:gap-[34px] grid-cols-2">
          <div data-reveal>
            <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
              About me
            </small>
            <h2 className="my-[22px] pb-[0.08em] text-[clamp(54px,8.1vw,138px)] font-[850] leading-[0.95] tracking-[-0.08em] compact:text-[13vw] bg-[linear-gradient(#fafaf8_13%,#edeef0_29%,#c9cdd2_49%,#777e89_72%,#464d5a_87%)] bg-clip-text text-transparent">
              Intro
            </h2>
          </div>
          <div className="rounded-[20px] border border-[#ffffff19] p-[clamp(25px,3.6vw,60px)] bg-[#191a1bbb] text-[clamp(20px,2vw,35px)] leading-[1.4] tracking-[-0.045em] text-[#aaa] [&_span]:block [&_span]:mb-[0.4em] [&_span:first-child]:text-white">
            {p.bio.split(/(?<=\.) /).map((s, i) => (
              <span key={i} data-reveal>
                {s}{" "}
              </span>
            ))}
          </div>
        </div>
        <Skills skills={p.skills} />
      </section>
      <section
        id="service"
        className="mx-auto w-[min(87%,1360px)] py-[clamp(80px,10vw,165px)]"
      >
        <h2
          data-reveal
          className="my-[22px] pb-[0.08em] text-[clamp(54px,8.1vw,138px)] font-[850] leading-[0.95] tracking-[-0.08em] compact:text-[13vw] bg-[linear-gradient(#fafaf8_13%,#edeef0_29%,#c9cdd2_49%,#777e89_72%,#464d5a_87%)] bg-clip-text text-transparent text-right"
        >
          WHAT WE
          <br />
          CAN DO
        </h2>
        <Services rows={p.services} />
      </section>
      <section
        id="project"
        className="mx-auto w-[min(87%,1360px)] py-[clamp(80px,10vw,165px)]"
      >
        <div className="grid items-center gap-[6vw] compact:grid-cols-1 compact:gap-[34px] grid-cols-2">
          <h2
            className="my-[22px] pb-[0.08em] text-[clamp(54px,8.1vw,138px)] font-[850] leading-[0.95] tracking-[-0.08em] compact:text-[13vw]"
            data-reveal
          >
            <span className="bg-[linear-gradient(#fafaf8_13%,#edeef0_29%,#c9cdd2_49%,#777e89_72%,#464d5a_87%)] bg-clip-text text-transparent">
              SELECTED
            </span>
            <br />
            <em className="[font-family:Georgia,serif] font-normal tracking-[-0.055em]">
              work
            </em>
          </h2>
          <div>
            <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
              Online stores, studio websites and a campus housing concept.
            </p>
            <Link
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px] bg-[#f2f1ec] text-[#101010] hover:bg-[#cec8bb]!"
              href="/projects"
            >
              Read more ↗
            </Link>
          </div>
        </div>
        <Work list={list} />
      </section>
      <Gallery names={p.components} />
      <Game />
      <section
        className="flex min-h-[80svh] flex-col bg-[repeating-linear-gradient(117deg,#050506_0%,#111113_9%,#1e1e20_12%,#080809_15%,#040405_25%)] [&_h2]:text-[clamp(48px,6.5vw,104px)] [&_h3]:text-[clamp(26px,3.1vw,60px)]"
        id="contact"
      >
        <div className="mx-auto w-[min(87%,1360px)] py-[clamp(80px,10vw,165px)] grid items-center gap-[6vw] compact:grid-cols-1 compact:gap-[34px] grid-cols-2">
          <div data-reveal>
            {p.available && (
              <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
                ● Available for work
              </small>
            )}
            <h2 className="my-[22px] pb-[0.08em] text-[clamp(54px,8.1vw,138px)] font-[850] leading-[0.95] tracking-[-0.08em] compact:text-[13vw] bg-[linear-gradient(#fafaf8_13%,#edeef0_29%,#c9cdd2_49%,#777e89_72%,#464d5a_87%)] bg-clip-text text-transparent">
              Get in touch
            </h2>
            <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
              Have a project in mind? Tell me what you’re building.
            </p>
            <Contact online={online} />
          </div>
          <div className="rounded-[20px] border border-[#ffffff19] p-[clamp(25px,3.6vw,60px)] bg-[#191a1bbb]">
            <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
              Contact details
            </small>
            <h3 className="my-[18px] text-[clamp(40px,5vw,86px)] font-[750] leading-none tracking-[-0.065em]">
              {p.name}
            </h3>
            <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
              {p.role} · {p.location}
            </p>
            <div className="flex gap-3 flex-wrap">
              {p.email && (
                <a
                  className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px]"
                  href={"mailto:" + p.email}
                >
                  {p.email}
                </a>
              )}
              {p.phone && (
                <a
                  className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px]"
                  href={"tel:" + p.phone}
                >
                  {p.phone}
                </a>
              )}
              {p.whatsapp && (
                <a href={"https://wa.me/" + p.whatsapp}>WhatsApp</a>
              )}
              {Object.entries(p.socials).map(([k, v]) => (
                <a key={k} href={v}>
                  {k} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
        <footer className="flex items-center gap-[30px] border-t border-[#333] px-[6%] py-[30px] [&_a:first-child]:ml-auto compact:gap-[14px] compact:text-[9px] compact:tracking-[0.04em] font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
          © {new Date().getFullYear()} {p.name}
          <a href="#project">Work</a>
          <a href="#home">Back to top ↑</a>
        </footer>
      </section>
    </main>
  );
}
