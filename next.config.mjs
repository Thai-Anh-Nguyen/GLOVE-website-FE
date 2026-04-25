/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.watchOptions = {
      ignored: ['**/node_modules/**', '**/.git/**', '**/.next/**'],
      ...(process.env.NEXT_DEV_USE_POLLING ? { poll: 1000 } : {}),
    };
    return config;
  },
};

export default nextConfig;
