import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Avoid picking a parent folder lockfile (e.g. user home) as the Turbopack root on Windows/macOS.
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
