import { z } from "zod";
import assets from "./assets.json" with { type: "json" };
const asset = z.object({
  path: z.string().regex(/^[\w/-]+\.(webp|png|jpe?g)$/),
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
  backend: link.optional(),
  order: z.number(),
  published: z.boolean(),
});
const metalGarage = {
  slug: "metal-garage",
  title: "Metal",
  accent: "Garage",
  summary: "I built an online store where Hot Wheels and die-cast collectors can hunt for rare models, save favorites and track their orders.",
  study: "My interest in cars shaped how I built the catalog. Collectors can search by model or series, then narrow the results by category and price. I used React for the storefront, Express.js and Node.js for the API, and MongoDB for products and orders.",
  stack: ["MongoDB", "Express.js", "React", "Node.js"],
  live: "https://metalgarage.company/",
  published: true,
  order: 0,
  device: "laptop",
  cover: {path: "projects/metal-garage/1-25cdbb313caf.png", width: 1897, height: 871, alt: "Metal Garage storefront featuring a gold Hot Wheels car"},
  gallery: [
    {path: "projects/metal-garage/2-cf8e876cb4ea.png", width: 1441, height: 871, alt: "Featured die-cast cars with stock counts and wishlist buttons"},
    {path: "projects/metal-garage/3-470110bec287.png", width: 1535, height: 867, alt: "Catalog search with category and price filters"},
    {path: "projects/metal-garage/4-bbf87ce13cbd.png", width: 1526, height: 871, alt: "Shopping cart with quantity controls and delivery costs"},
    {"path":"projects/metal-garage/5-ecdceffc8681.png","width":1497,"height":875,"alt":"Order history with payment status and purchased models"},
    {"path":"projects/metal-garage/6-691d6ba7d6a9.png","width":1896,"height":877,"alt":"Admin dashboard showing sales, top products and low stock alerts"},
    {"path":"projects/metal-garage/7-934f051b2cbe.png","width":1896,"height":872,"alt":"Order management panel with delivery and payment status controls"},
  ],
};
const kyroScreens = [
  [1, 588, "Kyro storefront with a featured perfume decant"],
  [2, 590, "Featured fragrances with scent notes and prices"],
  [3, 590, "Fragrance catalog with search and brand filters"],
  [4, 588, "Product page with concentration, notes and decant sizes"],
  [5, 590, "Customer order history and progress"],
  [6, 590, "Sign-in and registration with a Google sign-in option"],
  [7, 590, "Admin overview of customers, fragrances and orders"],
  [8, 589, "Admin order list with search and status filters"],
  [10, 588, "Order details with a delivery status control"],
].map(([number, height, alt]) => ({
  path: "projects/kyro-fragrance/k" + number + ".jpeg",
  width: 1280,
  height,
  alt,
}));

const kyro = {
  slug: "kyro-fragrance",
  title: "Kyro",
  accent: "Fragrance",
  summary: "I built a perfume store where shoppers can compare scent notes and try small decants before choosing a full bottle.",
  study: "I designed Kyro around a question shoppers face online. How do you choose a perfume you can?t smell? The catalog lets shoppers search by scent or filter by brand. Each product page brings the notes, concentration and available sizes together so they can choose a sample.",
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Supabase Storage", "Vercel"],
  live: "https://kyro-ochre.vercel.app/",
  github: "https://github.com/VishwaX2004/kyro-official-website",
  published: true,
  order: 1,
  device: "laptop",
  cover: kyroScreens[0],
  gallery: kyroScreens.slice(1),
};

const posScreens = [
  ["c", 1917, 872, "Smart POS retail management sign-in screen"],
  ["c1", 1917, 872, "Cashier dashboard showing daily sales, branch stock and the latest order"],
  ["c2", 1900, 876, "Checkout with product selection, discount and change calculation"],
  ["c3", 1900, 872, "Branch inventory with stock levels and low-stock indicators"],
  ["p3", 1900, 875, "User management with employee roles and assigned branches"],
  ["p4", 1897, 876, "Supplier directory and new supplier form"],
].map(([file, width, height, alt]) => ({
  path: "projects/smart-pos/" + file + ".png",
  width, height, alt,
}));

const smartPos = {
  slug: "smart-pos",
  title: "Smart",
  accent: "POS",
  summary: "My team and I built a point-of-sale system that updates inventory at checkout and helps managers move stock between branches.",
  study: "When one shop runs low and another has stock to spare, a manager can request a transfer and track it between branches. We built Smart POS as a web development mini-project to connect those transfers with everyday sales and inventory records.",
  stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  github: "https://github.com/VishwaX2004/Web-Dev-Group-Project/tree/develop",
  published: true,
  order: 2,
  device: "laptop",
  cover: posScreens[0],
  gallery: posScreens.slice(1),
};

const beautyScreens = [
  [586, "Crystal Beauty Clear storefront with a makeup collection"],
  [590, "Searchable catalog of skincare and cosmetics"],
  [588, "Order history with processing, pending, shipped and completed orders"],
  [586, "Account settings for editing a profile and password"],
  [582, "Customer sign-in and registration options"],
  [581, "Admin dashboard with orders, products and user activity"],
].map(([height, alt], i) => ({
  path: "projects/crystal-beauty-clear/p" + (i + 1) + ".jpg",
  width: 1280, height, alt,
}));

const crystalBeauty = {
  slug: "crystal-beauty-clear",
  title: "Crystal",
  accent: "Beauty Clear",
  summary: "For my first MERN project, I built a cosmetics and skincare store where shoppers can search the catalog, fill a cart and track each order.",
  study: "I built both sides of the store. The React storefront uses reusable product cards so shoppers can compare prices and categories on a phone or desktop. Behind the scenes, I designed REST endpoints with Node.js and Express to connect the storefront to MongoDB.",
  stack: ["React", "Tailwind CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
  github: "https://github.com/VishwaX2004/CBC-frontend",
  backend: "https://github.com/VishwaX2004/CBC-backend",
  published: true,
  order: 3,
  device: "laptop",
  cover: beautyScreens[0],
  gallery: beautyScreens.slice(1),
};

const drafts = [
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
  order: order + 4,
  published: false,
  device: (order + 1) % 2 ? "phone" : "laptop",
  stack: [],
  gallery: [],
}));
export const projects = [metalGarage, kyro, smartPos, crystalBeauty, ...drafts];
export function media(item, slug = "portrait") {
  if (item?.path.startsWith("/metal-garage/")) return item.path;
  return item
    ? (process.env.SUPABASE_URL || "https://wepcbpxtsqjfxjqfmchl.supabase.co") +
        "/storage/v1/object/public/" +
        (process.env.SUPABASE_BUCKET || "images") +
        "/" +
        item.path
    : assets[slug] || "/mergepoint.svg";
}
