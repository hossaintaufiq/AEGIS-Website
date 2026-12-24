import type { NextConfig } from "next";
import { LOGIN_URL } from "./src/config/app";

const nextConfig: NextConfig = {
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  // Addresses used by earlier versions of the site.
  redirects: async () => [
    // The demo is part of the application, not this website.
    { source: "/demo", destination: LOGIN_URL, permanent: false },
    { source: "/docs/start", destination: "/docs/getting-started", permanent: true },
    { source: "/docs/how-it-works", destination: "/how-it-works", permanent: true },
    { source: "/docs/connect", destination: "/docs/overview", permanent: false },
    { source: "/docs/roles", destination: "/docs/approvals", permanent: true },
    { source: "/docs/data", destination: "/security", permanent: false },
  ],
};

export default nextConfig;
