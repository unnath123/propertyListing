/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      // Add your S3 bucket domain here
      'property-listings-media.s3.amazonaws.com',
      // Add other image domains as needed
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.s3.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: '**.s3.*.amazonaws.com',
      },
    ],
  },
  reactStrictMode: true,
};

module.exports = nextConfig;
