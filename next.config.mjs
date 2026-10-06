import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Re-enable image optimization for WebP/AVIF conversion and lazy loading
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: '**.arcenpay.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  // Compress text assets
  compress: true,
  // The contact page was replaced by /support. Keep old URLs working.
  async redirects() {
    return [
      { source: '/contact', destination: '/support', permanent: true },
      { source: '/api/contact', destination: '/api/support', permanent: true },
    ];
  },
  transpilePackages: ["@web3icons/react", "@web3icons/common"],
  turbopack: {
    root: __dirname
  },
  // Improve production bundle
  experimental: {
    optimizeCss: true,
  },
}

export default nextConfig
