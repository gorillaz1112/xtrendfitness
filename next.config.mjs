/** @type {import('next').NextConfig} */
const nextConfig = {
  // TypeScript configuration
  // Temporarily allowing build errors during development
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // Image optimization configuration
  // Vercel automatically optimizes images, but we keep unoptimized for static export compatibility
  images: {
    unoptimized: true,
  },
  
  // Production optimizations
  // React strict mode for better development experience
  reactStrictMode: true,
}

export default nextConfig
