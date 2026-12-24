import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { contactEmail } from "../lib/contact.js";
import { about } from "../lib/content.js";
import { Contact } from "./Widgets.jsx";
import styles from "./Footer.module.css";

function PaperPlane() {
  return (
    <svg aria-hidden="true" className={styles.art} viewBox="0 0 410 410">
      <defs>
        <linearGradient id="plane-wing" x1=".25" y1="0" x2=".65" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".58" stopColor="#e4e5e9" />
          <stop offset="1" stopColor="#9297a1" />
        </linearGradient>
        <linearGradient id="plane-fold" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#343842" />
          <stop offset=".4" stopColor="#858995" />
          <stop offset="1" stopColor="#f6f6f8" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#b8bac4" strokeWidth="2" strokeLinecap="round">
        <path
          className={styles.trail}
          strokeDasharray="5 8"
          d="M16 334C48 379 145 360 115 310C89 266 41 314 81 332C107 344 149 323 174 288"
        />
        <circle cx="16" cy="334" r="4" fill="#f7f7f5" stroke="none" />
      </g>
      <g className={styles.plane} strokeLinejoin="round" strokeWidth="1">
        <path
          d="M58 158L373 50L149 198Z"
          fill="url(#plane-wing)"
          stroke="#f5f5f6"
        />
        <path
          d="M149 198L373 50L185 274Z"
          fill="url(#plane-fold)"
          stroke="#9599a2"
        />
        <path d="M185 274L193 211L239 237Z" fill="#626773" stroke="#818692" />
        <path
          d="M193 211L373 50L307 293Z"
          fill="url(#plane-wing)"
          stroke="#e4e5ea"
        />
        <path
          d="M149 198L373 50L193 211L185 274"
          fill="none"
          stroke="#fff"
          strokeOpacity=".72"
        />
      </g>
    </svg>
  );
}
export default function Footer({ profile: p, online, projects = false }) {
  const links = new Map([
    ["linkedin", ["LinkedIn", about.linkedin]],
    ["github", ["GitHub", about.github]],
  ]);
  for (const [name, url] of Object.entries(p.socials)) {
    const key = name.toLowerCase();
    links.set(key, [links.get(key)?.[0] || name, url]);
  }
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={styles.section}
    >
      <div className={styles.inner}>
        <div className={styles.meta}>
          <span>{p.available ? "● Available for work" : "Get in touch"}</span>
          <span>
            <MapPin size={14} aria-hidden="true" /> {about.city}, Sri Lanka
          </span>
        </div>
        <div className={styles.hero}>
          <h2 id="contact-title">
            Let’s work <em>together.</em>
          </h2>
          <div className={styles.actions}>
            <Contact online={online} />
            <a href={"mailto:" + contactEmail}>{contactEmail}</a>
            {p.phone && <a href={"tel:" + p.phone}>{p.phone}</a>}
            {p.whatsapp && (
              <a href={"https://wa.me/" + p.whatsapp}>WhatsApp ↗</a>
            )}
          </div>
          <PaperPlane />
        </div>
        <div className={styles.rail}>
          <div>
            <h3>{p.name}</h3>
            <p>
              {p.role} · Co-founder at {about.company}
            </p>
          </div>
          <nav aria-label="Social profiles">
            {Array.from(links, ([key, [name, url]]) => (
              <a key={key} href={url} target="_blank" rel="noopener noreferrer">
                {name} <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <footer className={styles.meta}>
          <span>
            © {new Date().getFullYear()} {p.name}
          </span>
          <a href={projects ? "/#project" : "#project"}>Work</a>
          <a href={projects ? "#top" : "#home"}>
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  );
}
