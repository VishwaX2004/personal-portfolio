import GarageCard from "./GarageCard.jsx";
import { media } from "../lib/content.js";
import Link from "next/link";
import Image from "next/image";
export default function Work({ list, detail = false }) {
  return list.length ? (
    list.map((p) => ["metal-garage", "kyro-fragrance", "smart-pos", "crystal-beauty-clear"].includes(p.slug) ? (
      <GarageCard key={p.slug} project={p} detail={detail} />
    ) : (
      <article
        className="group/work mt-[9vw] grid items-center grid-cols-[1.35fr_1fr] gap-[6vw] [&:nth-of-type(even)]:grid-cols-[1fr_1.35fr] compact:grid-cols-1! compact:gap-[34px] compact:mt-20"
        key={p.slug}
        data-reveal
      >
        <div className="grid aspect-[1.35] place-items-center overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_45%_75%,#52525455,transparent_55%),linear-gradient(150deg,#202023,#090909_60%,#161617)] group-[:nth-of-type(even)]/work:order-1 compact:order-none!">
          <div
            className={
              "relative border-2 border-[#777] p-[1.4%] shadow-[0_28px_25px_-12px_black] " +
              (p.device === "phone"
                ? "grid w-[30%] aspect-[0.51] rotate-[9deg] items-center [border-radius:12%/6%] bg-[#171719] before:absolute before:top-[4%] before:left-[33%] before:h-[4%] before:w-[34%] before:rounded-full before:bg-black"
                : "w-[74%] rounded-xl bg-[#0b0b0c] [transform:perspective(960px)_rotateY(9deg)_rotateX(3deg)] after:absolute after:-bottom-[5%] after:-left-[8%] after:h-[5%] after:w-[116%] after:rounded-b-[30px] after:bg-linear-to-b after:from-[#bbb] after:to-[#393939]")
            }
          >
            <Image
              alt={p.cover?.alt || p.title + " concept artwork"}
              width={1200}
              height={760}
              src={media(p.cover, p.slug)}
            />
          </div>
        </div>
        <div>
          <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
            0{p.order + 1} / {p.published ? "Project" : "Draft preview"}
          </small>
          <h3 className="my-[18px] text-[clamp(40px,5vw,86px)] font-[750] leading-none tracking-[-0.065em]">
            {p.title}
            <br />
            <em className="[font-family:Georgia,serif] font-normal tracking-[-0.055em]">
              {p.accent}
            </em>
          </h3>
          <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
            {p.summary}
          </p>
          {detail && (
            <>
              <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
                {p.study}
              </p>
              <small className="font-mono text-[11px] leading-normal font-medium uppercase tracking-[0.13em] text-[#b8b9bf]">
                {p.stack.join(" · ")}
              </small>
            </>
          )}
          <div className="flex gap-3 flex-wrap">
            {!detail && (
              <Link
                className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px]"
                href={"/projects/" + p.slug}
              >
                View project ↗
              </Link>
            )}
            {p.live && (
              <a
                className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px]"
                href={p.live}
              >
                Live demo ↗
              </a>
            )}
            {p.github && (
              <a
                className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px]"
                href={p.github}
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
        {detail &&
          p.gallery.map((a) => (
            <Image
              key={a.path}
              alt={a.alt}
              width={a.width}
              height={a.height}
              src={media(a)}
            />
          ))}
      </article>
    ))
  ) : (
    <p className="mt-[18px] mb-7 max-w-[40ch] text-[clamp(16px,1.3vw,22px)] leading-[1.6] text-[#b7b7bc]">
      Projects are being prepared for publication.
    </p>
  );
}
