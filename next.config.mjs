/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Dev and production builds share nothing — prevents .next corruption
  // when `next dev` and `next build` run at the same time.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.jsdelivr.net" },
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "*.cloudinary.com" },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  compress: true,
  poweredByHeader: false,

  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "recharts", "react-icons"],
  },

  async rewrites() {
    return process.env.NODE_ENV === "development"
      ? [
          {
            source: "/api/backend/:path*",
            destination: `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1"}/:path*`,
          },
        ]
      : []
  },
}

export default nextConfig
