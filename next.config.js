// The private design is opt-in locally and enabled only for the exact
// Vercel Preview branch, never from a production deployment.
const serviceCenterPreview = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_GIT_COMMIT_REF === 'feature/centru-service-preview'
  : process.env.NEXT_PUBLIC_CENTRU_SERVICE_PREVIEW === '1';

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_CENTRU_SERVICE_PREVIEW: serviceCenterPreview ? "1" : "0" },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'dydzfhyndsdbrhrwvgib.supabase.co' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options',    value: 'nosniff' },
          { key: 'X-Frame-Options',            value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection',           value: '1; mode=block' },
          { key: 'Referrer-Policy',             value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy',          value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // HTML pages: browser always revalidates; CDN cache is purged on each Vercel deploy
        source: '/((?!_next).*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/(.*)\\.(jpg|jpeg|png|webp|avif|svg|ico|woff|woff2|ttf|eot)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
