import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  serverExternalPackages: ["pdf-lib"],
  outputFileTracingIncludes: {
    "/*": ["./resume/**/*"],
    "/resume": ["./resume/**/*"],
    "/api/resume": ["./resume/**/*"],
    "/api/resume-pdf": ["./resume/**/*"],
  },
};

export default nextConfig;
