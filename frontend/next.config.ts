import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  async redirects() {
    return [
      {
        source: '/:locale/grow/innovate/chamber-boost',
        destination: '/:locale/grow/innovate/member-privileges',
        permanent: true,
      },
      {
        source: '/:locale/grow/connect/chamber-corridors',
        destination: '/:locale/grow/connect/trade-missions',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
