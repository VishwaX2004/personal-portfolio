import { profile } from "../lib/content.js";

function Illustration({ index }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="w-full max-w-[min(10vw,19svh,160px)] max-md:max-w-11 max-md:max-h-[5svh] max-md:col-start-2 max-md:row-start-1 justify-self-end motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1"
    >
      {index === 0 &&
        [48, 24, 0].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M12 42 70 13 128 42 70 71Z" fill="var(--surface)" />
            <path d="M12 42v7l58 29 58-29v-7M70 71v7" />
            {!y && (
              <path
                d="m58 36-12 6 12 6m24-12 12 6-12 6M76 31 64 53"
                strokeWidth="2.5"
              />
            )}
          </g>
        ))}
      {index === 1 && (
        <>
          <path
            d="M12 109H128M12 31H128M30 16V124M110 16V124"
            strokeDasharray="3 5"
            opacity=".35"
          />
          <path d="M12 109C110 109 30 31 128 31" strokeWidth="3" />
          <path d="M12 109H110M30 31H128" />
          {[
            [12, 109],
            [128, 31],
            [70, 70],
          ].map(([x, y]) => (
            <rect
              key={x}
              x={x - 5}
              y={y - 5}
              width="10"
              height="10"
              fill="var(--surface)"
            />
          ))}
          <circle cx="30" cy="31" r="5" fill="currentColor" />
          <circle cx="110" cy="109" r="5" fill="currentColor" />
        </>
      )}
      {index === 2 &&
        [91, 59, 27].map((y) => (
          <g key={y} transform={`translate(70 ${y})`}>
            <path d="M-46 0v19a46 15 0 0 0 92 0V0" fill="var(--surface)" />
            <ellipse rx="46" ry="15" fill="var(--surface)" />
            <circle cx="30" cy="21" r="2" fill="currentColor" />
            <path d="M-32 17v5m5-3v5m5-2v4" />
          </g>
        ))}
      {index === 3 && (
        <g transform="rotate(14 70 70)">
          {[-18, -9, 0].map((x) => (
            <rect
              key={x}
              x={44 + x}
              y={14 - x / 3}
              width="70"
              height="108"
              rx="12"
              fill="var(--surface)"
              opacity={x === 0 ? 1 : 0.55}
            />
          ))}
          <path d="M71 22h16M68 114h22" strokeWidth="3" />
          <rect x="54" y="36" width="50" height="31" rx="5" />
          <path d="m59 59 12-9 8 5 18-13M54 79h49M54 88h33M54 97h40" />
        </g>
      )}
    </svg>
  );
}

export default function Services({ rows }) {
  // Keep the selected lineup even when a stored profile has the older six services.
  const descriptions = new Map(rows);
  return (
    <section
      id="service"
      aria-labelledby="services-heading"
      className="mx-auto flex min-h-[calc(100svh_-_72px)] w-[min(87%,1240px)] flex-col justify-center py-[clamp(12px,2.6svh,36px)] compact:-scroll-mt-3 compact:min-h-[calc(100svh_-_60px)] short:-scroll-mt-[26px] short:min-h-[calc(100svh_-_46px)] max-md:w-[92%] max-md:[@media(max-height:700px)]:py-2 max-md:[@media(max-height:700px)]:[&>div:first-child]:hidden"
    >
      <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
        Services <span className="h-px flex-1 bg-white/15" /> 02
      </div>
      <h2
        id="services-heading"
        className="my-[clamp(12px,2.3svh,36px)] max-md:[@media(max-height:700px)]:mt-0 max-md:[@media(max-height:700px)]:mb-2 text-[clamp(36px,min(5.5vw,9svh),80px)] font-[720] leading-none tracking-[-0.065em]"
      >
        What I build
      </h2>
      <div className="grid grow auto-rows-fr gap-[clamp(8px,1.5svh,16px)] md:grid-cols-2 md:gap-[clamp(12px,2.5svh,28px)]">
        {profile.services.map(([name, fallback], i) => (
          <article
            key={name}
            data-reveal
            className="group my-[5px] grid grid-cols-[minmax(0,1fr)_44px] md:grid-cols-[minmax(0,1fr)_min(24%,19svh)] items-center content-center gap-x-3 gap-y-[clamp(5px,1svh,12px)] rounded-2xl md:rounded-[22px] border border-white/15 bg-[var(--surface)] px-4 py-[clamp(3px,calc(6svh-40px),19px)] max-md:[@media(max-height:700px)]:grid-cols-[minmax(0,1fr)_24px] max-md:[@media(max-height:700px)]:px-3 text-white [--surface:#101010] md:px-[clamp(16px,2vw,36px)] md:py-[clamp(11px,calc(7svh-31px),45px)] hover:border-white/40"
          >
            <div className="max-md:contents">
              <span className="font-mono block text-xs tracking-widest opacity-65 max-md:hidden">
                0{i + 1} /
              </span>
              <h3 className="text-[clamp(18px,4.9vw,22px)] max-md:[@media(max-height:700px)]:text-[17px] md:mt-[clamp(12px,2.6svh,32px)] md:text-[clamp(20px,min(2.2vw,4.5svh),36px)] font-[650] leading-[1.16] tracking-[-0.05em] text-balance">
                {name}
              </h3>
              <p className="text-[clamp(14px,1.1vw,16px)] leading-snug text-white/75 max-md:col-span-full md:mt-[clamp(10px,2svh,22px)] md:max-w-[42ch] md:leading-[1.6]">
                {descriptions.get(name) || fallback}
              </p>
            </div>
            <Illustration index={i} />
          </article>
        ))}
      </div>
    </section>
  );
}
