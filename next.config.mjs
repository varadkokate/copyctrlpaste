/** @type {import('next').NextConfig} */
import path from "path";

const nextConfig = {
  outputFileTracingRoot: path.resolve("."),
  webpack: (config) => {
    config.resolve.alias["@"] = path.resolve("./src");
    return config;
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  experimental: { serverActions: { bodySizeLimit: "2mb" } },
};

export default nextConfig;
