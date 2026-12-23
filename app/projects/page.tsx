import { content } from "../../lib/db";
import Work from "../Work";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Projects() {
  return (
    <main className="wrap">
      <Link href="/#project">← Portfolio</Link>
      <h1 className="metal">Projects</h1>
      <Work list={(await content()).list} />
    </main>
  );
}
