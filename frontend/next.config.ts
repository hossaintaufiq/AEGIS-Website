import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old docs page moved to the product page of the same name.
  redirects: async () => [{ source: "/docs/how-it-works", destination: "/how-it-works", permanent: true }],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
