import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { about } from "../lib/content.js";
import { Contact } from "./Widgets.jsx";
import styles from "./Footer.module.css";

function Monogram() {
  return (
    <svg aria-hidden="true" className={styles.art} viewBox="0 0 410 410">
      <defs>
        <linearGradient id="vp-metal" x1="0" y1="0" x2="0.25" y2="1">
          <stop stopColor="#fafaf8" />
          <stop offset=".32" stopColor="#edeef0" />
          <stop offset=".64" stopColor="#a8abb4" />
          <stop offset="1" stopColor="#464d5a" />
        </linearGradient>
        <linearGradient id="vp-fold" x1="0" y1="0" x2=".35" y2=".8">
          <stop stopColor="#dadce1" />
          <stop offset=".55" stopColor="#787d87" />
          <stop offset="1" stopColor="#24252b" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#acafb9" opacity=".38">
        <path
          d="M12 105H398 M12 305H398 M28 82V328 M382 82V328 M244.28 82L155.72 328 M258.28 82L169.72 328"
          strokeDasharray="3 6"
        />
        <path
          d="M20 105h16m-8-8v16 M374 105h16m-8-8v16 M20 305h16m-8-8v16 M374 305h16m-8-8v16"
          strokeWidth="2"
        />
      </g>
      <g className={styles.initials} fill="url(#vp-metal)">
        <path d="M28 105H92L164 305H100Z" fill="url(#vp-fold)" />
        <path d="M100 305L172 105H236L164 305Z" />
        <path
          fillRule="evenodd"
          d="M250 105H324C370 105 391 134 378 176C365 219 335 248 279 248H262.5L242 305H178Z M297 152L279 202H294C307 202 320 194 325 178C331 161 323 152 311 152Z"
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
            {p.email && <a href={"mailto:" + p.email}>{p.email}</a>}
            {p.phone && <a href={"tel:" + p.phone}>{p.phone}</a>}
            {p.whatsapp && (
              <a href={"https://wa.me/" + p.whatsapp}>WhatsApp ↗</a>
            )}
          </div>
          <Monogram />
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
