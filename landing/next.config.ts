import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    // Set the Turbopack root to the landing project folder itself, 
    // to prevent it from resolving the parent workspace directories (and their middleware)
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
