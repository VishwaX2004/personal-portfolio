import { content } from "../../../lib/db.js";
import Work from "../../Work.jsx";
import { notFound } from "next/navigation";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Project({ params }) {
  const { slug } = await params,
    p = (await content()).list.find((item) => item.slug === slug);
  if (!p) notFound();
  return (
    <main className="mx-auto w-[min(87%,1360px)] py-[clamp(80px,10vw,165px)]">
      <Link href="/projects">← All projects</Link>
      <h1 className="sr-only">
        {p.title} {p.accent}
      </h1>
      <Work list={[p]} detail />
      <Link
        href="/#contact"
        className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#aaaaac] min-h-[43px] text-sm tracking-[-0.02em] hover:bg-[#f2f1ec] hover:text-[#101010] px-[25px] bg-[#f2f1ec] text-[#101010] hover:bg-[#cec8bb]!"
      >
        Contact ↗
      </Link>
    </main>
  );
}
