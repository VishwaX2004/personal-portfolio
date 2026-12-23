import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: new URL(
          process.env.SUPABASE_URL ||
            "https://fokxogdanufsejjytfvz.supabase.co",
        ).hostname,
        pathname:
          "/storage/v1/object/public/" +
          (process.env.SUPABASE_BUCKET || "portfolio-images") +
          "/**",
      },
    ],
  },
};
export default config;
