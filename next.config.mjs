/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // TODO: Add real remote image hosts here if screenshots are served externally.
    remotePatterns: [],
  },
};

export default nextConfig;
