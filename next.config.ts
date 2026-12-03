import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Keep legacy shared links usable in the development server too.
  ...(process.env.NODE_ENV === "development" ? {
    async rewrites() {
      return [
        { source: "/index.html", destination: "/" },
        { source: "/publication.html", destination: "/publication/" },
        { source: "/software.html", destination: "/software/" },
        { source: "/blog.html", destination: "/blog/" },
      ];
    },
  } : {}),
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
