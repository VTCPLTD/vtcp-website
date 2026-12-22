/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.vtcp.vn' },
    ],
    // Use Next.js built-in image optimization
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Enable built-in font optimization
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Enable gzip/brotli compression headers
  compress: true,
  // Strict mode for catching bugs
  reactStrictMode: true,
  // Power header removal for security & tiny speed gain
  poweredByHeader: false,
  async headers() {
    // 'unsafe-eval' is only needed by the dev server
    const evalSrc = process.env.NODE_ENV === 'production' ? '' : " 'unsafe-eval'"
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${evalSrc} https://va.vercel-scripts.com`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://vitals.vercel-insights.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join('; ')
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'interest-cohort=(), geolocation=(), microphone=(), camera=()' },
          { key: 'Cache-Control', value: 'public, max-age=0, stale-while-revalidate=60' },
          { key: 'Content-Security-Policy', value: csp },
        ],
      },
    ]
  },
}

module.exports = nextConfig
