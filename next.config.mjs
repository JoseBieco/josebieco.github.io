/** @type {import('next').NextConfig} */
const nextConfig = {
  // Site estático no GitHub Pages (o workflow também injeta isso no deploy)
  output: "export",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
