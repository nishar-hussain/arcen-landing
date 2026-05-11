/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  transpilePackages: ["@web3icons/react", "@web3icons/common"],
  turbopack: {
    root: '.'
  }
}

export default nextConfig
