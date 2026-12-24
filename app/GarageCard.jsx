import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { media } from "../lib/content.js";
import StoreTour from "./StoreTour.jsx";

export default function GarageCard({ project, detail }) {
  const beauty = project.slug === "crystal-beauty-clear";
  const pos = project.slug === "smart-pos";
  const kyro = project.slug === "kyro-fragrance";
  const screens = [project.cover, ...project.gallery].filter(Boolean).map((item) => ({
    ...item, src: media(item),
  }));
  return (
    <article data-reveal style={{
      "--accent": pos ? "#a9c3ff" : kyro ? "#f3ddc8" : "#ffae42",
      "--matte": beauty ? "#f6f2e9" : pos ? "#0b122b" : kyro ? "#e2dad6" : "#080808",
    }} className="my-8 overflow-hidden rounded-[26px] border border-white/15 bg-[#101010]">
      <div className="grid items-center min-[850px]:grid-cols-[1.45fr_1fr] min-[850px]:max-lg:grid-cols-[1.15fr_1fr]">
        <StoreTour screens={screens} name={project.title + " " + project.accent} slug={project.slug} />
        <div className="min-w-0 p-5 max-[360px]:p-4 sm:p-8 min-[850px]:max-lg:p-5 xl:p-11">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            <span aria-hidden className="h-3 w-7 -skew-x-[22deg] bg-[repeating-linear-gradient(90deg,currentColor_0_5px,transparent_5px_9px)]" />
            {pos ? "Retail management" : "E-commerce"}
          </div>
          <h3 className="mt-5 text-[clamp(34px,4.4vw,68px)] leading-none font-bold tracking-[-0.065em]">
            {project.title} <em className="font-serif font-normal">{project.accent}</em>
          </h3>
          <p className="mt-4 max-w-[46ch] leading-relaxed text-zinc-300">{project.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map(name => <li key={name} className="rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-200">{name}</li>)}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 max-sm:gap-x-3 gap-y-2 text-sm font-semibold">
            {!detail && <Link href={"/projects/" + project.slug} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-black hover:bg-[var(--accent)]">View project <ArrowRight size={16} /></Link>}
            {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:text-[var(--accent)]">Visit store <ArrowUpRight size={17} /></a>}
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:text-[var(--accent)]">{project.backend ? "Frontend" : "GitHub"} <ArrowUpRight size={17} /></a>}
            {project.backend && <a href={project.backend} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:text-[var(--accent)]">Backend <ArrowUpRight size={17} /></a>}
          </div>
        </div>
      </div>
      {detail && <div className="grid gap-8 border-t border-white/15 p-6 max-sm:p-4 sm:p-10 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight">{beauty ? "From the catalog to order tracking" : pos ? "From checkout to stock levels" : kyro ? "Choosing a fragrance online" : "Building for collectors"}</h2>
          <p className="leading-7 text-zinc-300">{project.study}</p>
          <p className="mt-4 leading-7 text-zinc-300">{beauty ? "The most useful lesson was learning how to model products, user sessions and order states in MongoDB so each customer sees the right order history." : pos ? "I learned how a single checkout action connects the cashier interface to the database. When the cashier completes a sale, PHP records it and updates the stock count for that branch in MySQL." : kyro ? "I connected the storefront to MongoDB through Next.js APIs, stored product photography in Supabase Storage and deployed the site on Vercel." : "I also built a dashboard where the store team can check low stock, review sales and update delivery and payment status."}</p>
        </div>
        <dl className="divide-y divide-white/15">
          {(beauty ? [
            ["Customer accounts", "Shoppers can register, sign in and update their profile or password."],
            ["Product discovery", "I used HTML5, Tailwind CSS and modern JavaScript to build a responsive catalog with search, categories and product details."],
            ["Orders and administration", "Customers can follow an order from processing to delivery. The admin dashboard brings orders, products and users into one place."],
          ] : pos ? [
            ["Cashiers", "Check branch stock, process sales, apply discounts, calculate change and submit returns."],
            ["Branch managers", "Monitor inventory, request products from suppliers, track transfers and record damaged items."],
            ["Administrators", "Manage users, roles, branches, products and suppliers. Review sales, revenue, stock levels and damaged items across branches, then export the report as a CSV."],
          ] : kyro ? [
            ["Customer accounts", "Shoppers can register, sign in with Google and manage their profiles."],
            ["Cart and checkout", "Customers choose a decant size, check out and follow each purchase in their order history."],
            ["Store management", "The admin dashboard lets staff manage fragrances, customers and orders in one place."],
          ] : [
            ["Google Authentication", "Collectors sign in with Google to access their order history."],
            ["Supabase Storage", "I stored product photos in the cloud so shoppers can compare models in the catalog."],
            ["PayHere", "I integrated PayHere so customers can pay online at checkout."],
          ]).map(([name, text]) => <div className="py-4 first:pt-0" key={name}><dt className="font-semibold">{name}</dt><dd className="mt-1 text-zinc-300">{text}</dd></div>)}
        </dl>
      </div>}
    </article>
  );
}
