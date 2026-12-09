import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Psicoterapia retirada temporalmente: redirección 307, no permanente.
  async redirects() {
    return [{ source: "/terapias/psicoterapia", destination: "/terapias/", permanent: false }];
  },
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
