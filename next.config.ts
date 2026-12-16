import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/thezeromandate/privacy.html",
        destination: "/thezeromandate/privacy",
      },
      {
        source: "/thezeromandate/terms.html",
        destination: "/thezeromandate/terms",
      },
    ];
  },
};

export default nextConfig;
