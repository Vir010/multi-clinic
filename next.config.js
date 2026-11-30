/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: '/multi-clinic',
  images: {
    unoptimized: true
  },
  reactStrictMode: true
};

module.exports = nextConfig;
