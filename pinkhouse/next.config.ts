import type { NextConfig } from "next";

// A standalone static site, served at fredydesign.com/pinkhouse.
// `npm run export:portfolio` builds it and copies the output into ../public/pinkhouse.
// To give it its own domain later, remove basePath and deploy this folder on its own.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/pinkhouse",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};

export default nextConfig;
