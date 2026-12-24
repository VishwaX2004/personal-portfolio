import ProjectFrame from "./ProjectFrame.jsx";
import { content } from "../../lib/db.js";
import Work from "../Work.jsx";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Projects() {
  const { p: profile, list, online } = await content();
  return (
    <ProjectFrame profile={profile} online={online}>
      <Link href="/#project">← Portfolio</Link>
      <h1 className="my-[22px] pb-[0.08em] text-[clamp(54px,8.1vw,138px)] font-[850] leading-[0.95] tracking-[-0.08em] compact:text-[13vw] bg-[linear-gradient(#fafaf8_13%,#edeef0_29%,#c9cdd2_49%,#777e89_72%,#464d5a_87%)] bg-clip-text text-transparent">
        Projects
      </h1>
      <Work list={list} />
    </ProjectFrame>
  );
}
