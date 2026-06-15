import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  async redirects() {
    return [
      // ── Legacy slug renames ──────────────────────────────────────────────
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

      // ── IA v2.3 route moves (2026-06-16) ────────────────────────────────
      // Explore: about-us → about
      {
        source: '/:locale/explore/about-us',
        destination: '/:locale/explore/about',
        permanent: true,
      },
      // Services: /directory → /services/directory
      {
        source: '/:locale/directory',
        destination: '/:locale/services/directory',
        permanent: true,
      },
      // Media Room children promoted from /whats-on/media/* to /whats-on/*
      {
        source: '/:locale/whats-on/media/news',
        destination: '/:locale/whats-on/news',
        permanent: true,
      },
      {
        source: '/:locale/whats-on/media/news/:path*',
        destination: '/:locale/whats-on/news/:path*',
        permanent: true,
      },
      {
        source: '/:locale/whats-on/media/reports',
        destination: '/:locale/whats-on/reports',
        permanent: true,
      },
      {
        source: '/:locale/whats-on/media/reports/:path*',
        destination: '/:locale/whats-on/reports/:path*',
        permanent: true,
      },
      {
        source: '/:locale/whats-on/media/resources',
        destination: '/:locale/whats-on/resources',
        permanent: true,
      },
      {
        source: '/:locale/whats-on/media/publications',
        destination: '/:locale/whats-on/publications',
        permanent: true,
      },
      {
        source: '/:locale/whats-on/media/publications/:path*',
        destination: '/:locale/whats-on/publications/:path*',
        permanent: true,
      },
      {
        source: '/:locale/whats-on/media/gallery',
        destination: '/:locale/whats-on/gallery',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
