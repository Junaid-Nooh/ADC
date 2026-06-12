import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /[locale]/home was the old home route — now the root is home
      { source: '/:locale/home', destination: '/:locale', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
