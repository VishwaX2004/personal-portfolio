const config = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
  turbopack: { root: process.cwd() },
  images: {
    maximumRedirects: 0,
    remotePatterns: [
      {
        protocol: "https",
        port: "",
        search: "",
        hostname: new URL(
          process.env.SUPABASE_URL ||
            "https://wepcbpxtsqjfxjqfmchl.supabase.co",
        ).hostname,
        pathname:
          "/storage/v1/object/public/" +
          (process.env.SUPABASE_BUCKET || "images") +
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
