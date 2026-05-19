/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@repo/ui", "@my-monorepo/utils"],
};

export default nextConfig;