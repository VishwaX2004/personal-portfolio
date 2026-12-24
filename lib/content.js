import { z } from "zod";
import assets from "./assets.json" with { type: "json" };
const asset = z.object({
  path: z.string().regex(/^[\w/-]+\.(webp|png|jpeg)$/),
  width: z.number(),
  height: z.number(),
  alt: z.string(),
});
const link = z.url({ protocol: /^https$/ });
export const profileSchema = z.object({
  name: z.string(),
  short: z.string().length(6),
  role: z.string(),
  bio: z.string(),
  location: z.string(),
  email: z.email().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().regex(/^\d+$/).optional(),
  available: z.boolean().optional(),
  socials: z.record(z.string(), link),
  portrait: asset.optional(),
  skills: z.array(z.string()),
  services: z.array(z.tuple([z.string(), z.string()])),
  components: z.array(z.string()).length(6),
});
export const originalBio =
  "I’m Vishwa Pramuditha, an ICT student at the University of Ruhuna in Sri Lanka. I build web apps with React, Next.js and Node.js. My recent work includes online stores, product catalogs and tools for managing orders.";
export const about = {
  github: "https://github.com/VishwaX2004",
  linkedin: "https://www.linkedin.com/in/vishwa-pramuditha/",
  city: "Colombo",
  company: "Ektazept",
  school: "University of Ruhuna",
  study: "Information and Communication Technology · 2025–present",
  credential: "Full-Stack Web Development (MERN)",
  issuer: "SKYREK · Issued Oct 2025 · Expired Jan 2026",
};
export const profile = {
  name: "Vishwa Pramuditha",
  short: "VISHWA",
  role: "Full Stack Developer",
  location: "Sri Lanka",
  socials: {},
  bio: "I’m an ICT undergraduate at the University of Ruhuna with a passion for full-stack development and user-centered design. I’m fascinated by how people interact with technology and what makes digital experiences feel intuitive and effortless. I strive to combine technical expertise, creativity, and problem-solving to build meaningful digital solutions that make a real difference.",
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "GSAP",
    "MongoDB",
    "Supabase",
    "Zod",
    "JavaScript",
    "CSS",
    "HTML",
  ],
  services: [
    [
      "Full-stack development",
      "I build web apps from the interface people use to the APIs and databases behind it.",
    ],
    [
      "Responsive UI & motion",
      "I design layouts that adapt to any screen, with transitions that guide each interaction.",
    ],
    [
      "Database design",
      "I structure data around the way your app reads and updates it, from inventory to orders.",
    ],
    [
      "Mobile app development",
      "I build mobile apps with touch-friendly controls, clear navigation and connected data.",
    ],
  ],
  components: [
    "Variant picker",
    "Cart drawer",
    "Search overlay",
    "Inventory meter",
    "Image gallery",
    "Order tracker",
  ],
};
export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  accent: z.string(),
  summary: z.string(),
  study: z.string(),
  stack: z.array(z.string()),
  device: z.string(),
  cover: asset.optional(),
  gallery: z.array(asset),
  live: link.optional(),
  github: link.optional(),
  order: z.number(),
  published: z.boolean(),
});
export const projects = [
  [
    "metal-garage",
    "Metal",
    "Garage",
    "A die-cast store for collectors.",
    "The catalog connects each model to stock on hand. The checkout collects delivery details for cash-on-delivery orders.",
  ],
  [
    "visco",
    "VISCO",
    "Store",
    "A clothing shop with size and color options.",
    "The product page pairs color swatches with size choices so shoppers can check the exact variant before adding it to their bag.",
  ],
  [
    "mergepoint",
    "MERGE",
    "POINT",
    "A website for a software studio.",
    "The concept connects service descriptions with selected work and a short project inquiry form.",
  ],
  [
    "fot-boarding",
    "FOT",
    "Boarding",
    "A campus housing search concept.",
    "Students can compare accommodation by distance from campus and monthly cost before opening a listing.",
  ],
].map(([slug, title, accent, summary, study], order) => ({
  slug,
  title,
  accent,
  summary,
  study,
  order,
  published: false,
  device: order % 2 ? "phone" : "laptop",
  stack: [],
  gallery: [],
}));
export function media(item, slug = "portrait") {
  return item
    ? (process.env.SUPABASE_URL || "https://wepcbpxtsqjfxjqfmchl.supabase.co") +
        "/storage/v1/object/public/" +
        (process.env.SUPABASE_BUCKET || "images") +
        "/" +
        item.path
    : assets[slug] || "/mergepoint.svg";
}
