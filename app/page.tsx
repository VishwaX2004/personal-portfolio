import { content } from "../lib/db";
import { media } from "../lib/content";
import Hero from "./Hero";
import Work from "./Work";
import { Skills, Services, Gallery, Contact } from "./Widgets";
import Game from "./Game";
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
      <section id="about" className="wrap">
        <div className="split">
          <div data-reveal>
            <small>About me</small>
            <h2 className="metal">Intro</h2>
          </div>
          <div className="panel bio">
            {p.bio.split(/(?<=\.) /).map((s, i) => (
              <span key={i} data-reveal>
                {s}{" "}
              </span>
            ))}
          </div>
        </div>
        <Skills skills={p.skills} />
      </section>
      <section id="service" className="wrap">
        <h2 data-reveal className="metal text-right">
          WHAT WE
          <br />
          CAN DO
        </h2>
        <Services rows={p.services} />
      </section>
      <section id="project" className="wrap">
        <div className="split">
          <h2 data-reveal>
            <span className="metal">SELECTED</span>
            <br />
            <em>work</em>
          </h2>
          <div>
            <p>Online stores, studio websites and a campus housing concept.</p>
            <Link className="pill light" href="/projects">
              Read more ↗
            </Link>
          </div>
        </div>
        <Work list={list} />
      </section>
      <Gallery names={p.components} />
      <Game />
      <section id="contact">
        <div className="wrap split">
          <div data-reveal>
            {p.available && <small>● Available for work</small>}
            <h2 className="metal">Get in touch</h2>
            <p>Have a project in mind? Tell me what you’re building.</p>
            <Contact online={online} />
          </div>
          <div className="panel">
            <small>Contact details</small>
            <h3>{p.name}</h3>
            <p>
              {p.role} · {p.location}
            </p>
            <div className="flex gap-3 flex-wrap">
              {p.email && (
                <a className="pill" href={"mailto:" + p.email}>
                  {p.email}
                </a>
              )}
              {p.phone && (
                <a className="pill" href={"tel:" + p.phone}>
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
        <footer>
          © {new Date().getFullYear()} {p.name}
          <a href="#project">Work</a>
          <a href="#home">Back to top ↑</a>
        </footer>
      </section>
    </main>
  );
}
