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
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};
export default config;
