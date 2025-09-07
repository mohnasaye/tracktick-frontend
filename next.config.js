/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  trailingSlash: false,
  generateEtags: false,

  // Add custom 404 page configuration
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [
        // This will handle any unmatched routes
        {
          source: '/:path*',
          destination: '/not-found',
        },
      ],
    };
  },

  // Add proper error handling
  async redirects() {
    return [];
  },
};

module.exports = nextConfig;
