import ProjectFrame from "../ProjectFrame.jsx";
import { content } from "../../../lib/db.js";
import Work from "../../Work.jsx";
import { notFound } from "next/navigation";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Project({ params }) {
  const { slug } = await params,
    { p: profile, list, online } = await content(),
    p = list.find((item) => item.slug === slug);
  if (!p) notFound();
  return (
    <ProjectFrame profile={profile} online={online}>
      <Link href="/projects">← All projects</Link>
      <h1 className="sr-only">
        {p.title} {p.accent}
      </h1>
      <Work list={[p]} detail />
    </ProjectFrame>
  );
}
