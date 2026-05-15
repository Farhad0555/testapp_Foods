/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: '/',
        destination: '/food',
        permanent: true, // This tells browsers to cache the redirect
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '***',
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
