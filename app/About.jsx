import { ArrowUpRight, BadgeCheck, Mail, GraduationCap, MapPin } from "lucide-react";
import { Skills } from "./Widgets.jsx";
import { contactEmail } from "../lib/contact.js";
import { about } from "../lib/content.js";

export default function About({ profile }) {
  const [first, ...last] = profile.name.split(" ");
  const linkedin = profile.socials.LinkedIn || about.linkedin;
  const facts = [
    { Icon: GraduationCap, title: about.school, detail: about.study },
    { Icon: BadgeCheck, title: about.credential, detail: about.issuer },
  ];
  return (
    <section
      id="about"
      aria-labelledby="about-name"
      className="mx-auto flex min-h-[calc(100svh_-_var(--header-height))] w-[min(87%,1240px)] flex-col justify-evenly py-[clamp(12px,2.6svh,36px)] max-md:w-[92%] max-md:py-[1.5svh] [@media(max-height:620px)]:py-1 short:w-[94%]"
    >
      <div className="flex items-center gap-5 max-md:[@media(max-height:710px)]:hidden short:hidden">
        <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
          About me
        </span>
        <span className="h-px flex-1 bg-white/15" />
        <span className="font-mono text-xs text-zinc-500" aria-hidden="true">
          01
        </span>
      </div>
      <div className="mt-[clamp(14px,calc(10svh-50px),48px)] grid grid-cols-[0.92fr_1.08fr] items-center gap-[6vw] max-md:mt-[2svh] max-md:grid-cols-1 max-md:gap-[clamp(12px,calc(12svh-64px),44px)] max-md:[@media(max-height:710px)]:mt-0 short:mt-0 short:grid-cols-[0.8fr_1.2fr] short:gap-[3vw]">
        <div className="w-full" data-reveal>
          <h2
            id="about-name"
            className="text-[clamp(38px,5.65vw,82px)] leading-[1.08] font-[720] tracking-[-0.065em] max-md:text-[clamp(30px,min(9vw,5svh),54px)] max-md:[@media(max-height:760px)]:text-[7.5vw] short:text-[4.8vw]!"
          >
            {first}{" "}
            <span className="block max-md:[@media(max-height:760px)]:inline short:block! bg-[linear-gradient(#f6f7fa_12%,#959ba5_95%)] bg-clip-text pb-[0.09em] text-transparent">
              {last.join(" ")}
            </span>
          </h2>
          <div className="mt-[3svh] flex items-center gap-2 text-[15px] max-md:mt-1 max-md:text-sm text-zinc-400">
            <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
            {about.city}, {profile.location}
          </div>
          <a href={"mailto:" + contactEmail} className="mt-2 max-md:mt-1 flex w-fit items-center gap-2 text-sm max-md:text-xs text-zinc-300 hover:text-white hover:underline underline-offset-4 short:text-[11px]">
            <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
            {contactEmail}
          </a>
          <div className="mt-[2.5svh] flex flex-wrap gap-3 max-md:mt-1 max-md:gap-2">
            {[["LinkedIn", linkedin], ["GitHub", about.github]].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 sm:gap-3 rounded-full border border-white/30 px-3 lg:px-5 py-3 max-md:py-2 text-sm font-medium hover:border-white hover:bg-white hover:text-black"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-4 fill-current"
                >
                  {label === "GitHub" ? (
                    <path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.41-4.04-1.41-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .3Z" />
                  ) : (
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V8.99h3.42v1.57h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46zM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.1 20.45H3.54V8.99H7.1zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
                  )}
                </svg>
                {label}
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  className="short:hidden transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ))}
          </div>
        </div>
        <div className="min-w-0" data-reveal>
          <p className="max-w-[32ch] text-[clamp(20px,min(2.25vw,4svh),34px)] leading-[1.32] font-medium tracking-[-0.04em] text-balance short:text-lg">
            I’m a full-stack developer and the co-founder of {about.company}.
          </p>
          <p className="mt-[3svh] max-w-[64ch] md:[@media(max-height:760px)]:text-base md:[@media(max-height:760px)]:leading-[1.6] max-md:mt-[1.8svh] max-md:text-[14px] max-md:leading-[1.55] short:text-sm short:leading-snug text-[clamp(16px,1.2vw,18px)] leading-[1.8] tracking-[-0.012em] text-zinc-400">
            {profile.bio}
          </p>
          <ul className="mt-[3.5svh] max-md:mt-[1.5svh] md:[@media(max-height:760px)]:mt-4 divide-y divide-white/10 border-y border-white/10">
            {facts.map(({ Icon, title, detail }) => (
              <li key={title} className="flex items-center gap-3 py-[clamp(10px,calc(7svh-35px),26px)] max-md:py-[clamp(6px,calc(6svh-32px),19px)] short:py-1!">
                <Icon
                  aria-hidden="true"
                  className="size-[22px] shrink-0 text-zinc-400"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="text-[15px] max-md:text-sm short:text-sm leading-snug font-medium tracking-tight text-zinc-100">
                    {title}
                  </h3>
                  <p className="mt-1 max-md:mt-0 short:mt-0 text-[13px] text-zinc-400">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Skills skills={profile.skills} />
    </section>
  );
}
