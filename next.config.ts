import path from "path";
import type { NextConfig } from "next";
//not
const nextConfig: NextConfig = {
  ...(process.env.DOCKER_BUILD === "1" ? { output: "standalone" } : {}),
  outputFileTracingRoot: path.join(__dirname),
  serverExternalPackages: ["@libsql/client"],
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
