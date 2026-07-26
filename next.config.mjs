/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: ".next-run",
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
