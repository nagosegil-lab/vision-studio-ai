/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['cdn.stability.ai', 'images.unsplash.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.stability.ai',
      },
    ],
  },
};

module.exports = nextConfig;
