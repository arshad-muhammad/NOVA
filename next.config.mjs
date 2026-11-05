import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/problem-statements",
        destination: "/problem-statement",
        permanent: true,
      },
      {
        source: "/ps",
        destination: "/problem-statement",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
