/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Permite usar next/image con archivos locales de /public
    // sin necesidad de configurar dominios remotos
    unoptimized: true,
  },
}

export default nextConfig
