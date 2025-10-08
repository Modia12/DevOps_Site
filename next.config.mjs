/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration pour Docker standalone
  output: 'standalone',
  
  // Optimisations
  poweredByHeader: false,
  compress: true,
  
  // ESLint
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // TypeScript
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // Images
  images: {
    remotePatterns: [],
    formats: ['image/avif', 'image/webp'],
    unoptimized: true,
  },
}

export default nextConfig
