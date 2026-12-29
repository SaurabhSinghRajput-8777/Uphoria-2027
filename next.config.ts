import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  redirects: async () => [{ source: '/accommodation', destination: '/stay', permanent: false }], // the menu calls it that
  images: { qualities: [75, 88] },
};

export default nextConfig;
