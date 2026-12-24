import Playground from "./lab/Playground.jsx";
import Footer from "./Footer.jsx";
import { content } from "../lib/db.js";
import { media } from "../lib/content.js";
import Hero from "./Hero.jsx";
import Work from "./Work.jsx";
import About from "./About.jsx";
import Services from "./Services.jsx";
import { Gallery } from "./Widgets.jsx";
import Game from "./Game.jsx";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Home() {
  const { p, list, online } = await content();
  return (
    <main className="[&>section+section]:mt-[clamp(48px,9svh,96px)]">
      <Hero
        name={p.name}
        short={p.short}
        role={p.role}
        portrait={media(p.portrait)}
      />
      <About profile={p} />
      <Services rows={p.services} />
      <section
        id="project"
        className="mx-auto w-[min(87%,1360px)] py-[clamp(10px,5vw,5px)] mb-[clamp(80px,12vh,160px)]"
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
              Explore my full-stack projects, from the storefront to the systems behind checkout.
            </p>
            <Link
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px] bg-[#f2f1ec] text-[#101010] hover:bg-[#cec8bb]!"
              href="/projects"
            >
              All projects ↗
            </Link>
          </div>
        </div>
        <Work list={list} />
      </section>
      <Playground><Gallery names={p.components} /></Playground>
      <Game />
      <Footer profile={p} online={online} />
    </main>
  );
}
