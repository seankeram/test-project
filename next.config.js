/** @type {import('next').NextConfig} */
const nextConfig = {
  // RTL support
  i18n: {
    locales: ['fa'],
    defaultLocale: 'fa',
  },
  // Enable experimental features
  experimental: {
    // Remove appDir as it's now stable in Next.js 14
  },
};

module.exports = nextConfig;
