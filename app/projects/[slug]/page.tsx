import { content } from "../../../lib/db";
import Work from "../../Work";
import { notFound } from "next/navigation";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    p = (await content()).list.find((item) => item.slug === slug);
  if (!p) notFound();
  return (
    <main className="wrap">
      <Link href="/projects">← All projects</Link>
      <h1 className="sr-only">
        {p.title} {p.accent}
      </h1>
      <Work list={[p]} detail />
      <Link href="/#contact" className="pill light">
        Contact ↗
      </Link>
    </main>
  );
}
