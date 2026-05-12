import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps Turbopack rooted to this app when other lockfiles exist on the machine.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
