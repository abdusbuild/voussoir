import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // voussoir.in is canonical; send www traffic there, keeping the path.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.voussoir.in" }],
        destination: "https://voussoir.in/:path*",
        permanent: true,
      },
      { source: "/process", destination: "/practice#process", permanent: true },
      { source: "/team", destination: "/studio#team", permanent: true },
      { source: "/values", destination: "/studio#values", permanent: true },
    ];
  },
};

export default nextConfig;
