import { media, type Project } from "../lib/content";
import Link from "next/link";
import Image from "next/image";
export default function Work({
  list,
  detail = false,
}: {
  list: Project[];
  detail?: boolean;
}) {
  return list.length ? (
    list.map((p) => (
      <article key={p.slug} data-reveal>
        <div className="studio">
          <div className={p.device}>
            <Image
              alt={p.cover?.alt || p.title + " concept artwork"}
              width={1200}
              height={760}
              src={media(p.cover, p.slug)}
            />
          </div>
        </div>
        <div>
          <small>
            0{p.order + 1} / {p.published ? "Project" : "Draft preview"}
          </small>
          <h3>
            {p.title}
            <br />
            <em>{p.accent}</em>
          </h3>
          <p>{p.summary}</p>
          {detail && (
            <>
              <p>{p.study}</p>
              <small>{p.stack.join(" · ")}</small>
            </>
          )}
          <div className="flex gap-3 flex-wrap">
            {!detail && (
              <Link className="pill" href={"/projects/" + p.slug}>
                View project ↗
              </Link>
            )}
            {p.live && (
              <a className="pill" href={p.live}>
                Live demo ↗
              </a>
            )}
            {p.github && (
              <a className="pill" href={p.github}>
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
    <p>Projects are being prepared for publication.</p>
  );
}
