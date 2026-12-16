import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/portal", destination: "/review-meeting", permanent: true },
      { source: "/portal/events", destination: "/review-meeting/research", permanent: true },
      { source: "/portal/:path*", destination: "/review-meeting/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
