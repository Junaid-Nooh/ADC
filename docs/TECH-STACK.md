# Tech Stack — ADC (ADCCI Website Redesign)

## Decision date: 2026-05-24

---

## Frontend

| Layer | Technology | Version | Rationale |
|---|---|---|---|
| Framework | **Next.js** (App Router) | 14+ | File-based routing, SSR/SSG for SEO, built-in i18n middleware support, image optimisation |
| Language | **TypeScript** | 5+ | Type safety across API contracts, component props, and i18n key typing |
| Styling | **Tailwind CSS** | 3.4+ | Utility-first, logical-property support for RTL (`ms-*`, `ps-*`, `start-*`), configurable design tokens |
| i18n | **next-intl** | 3+ | App Router–native, message-based translations, locale middleware routing, RTL-aware |
| Font | **Inter** *(placeholder)* | — | Stand-in for Graphik Arabic; replace with Graphik Arabic self-hosted font before launch |

### Project root

```
frontend/           ← Next.js project
  app/
    [locale]/       ← EN / AR locale segment
      layout.tsx
      affiliates-hub/page.tsx
      network/
        arbitratead/page.tsx
  components/       ← Shared UI components
  messages/
    en.json         ← English strings
    ar.json         ← Arabic strings ([TRANSLATE] prefixed until translated)
  public/images/    ← Static image assets
  middleware.ts     ← Locale detection & redirect
```

---

## Backend / CMS

| Layer | Technology | Rationale |
|---|---|---|
| CMS | **Strapi** (v4/v5) | Headless CMS, REST + GraphQL APIs, content type builder for all ADCCI data types (events, news, affiliates, leadership, members) |
| API pattern | REST (`/api/v1/`) | Strapi REST with filters/pagination; GraphQL for complex nested queries if needed |
| Media | Strapi Media Library | Centralised asset management; CDN upload provider (Cloudflare R2 or AWS S3) |

### Strapi content types (planned)

| Content type | Fields |
|---|---|
| `Affiliate` | name, slug, description (EN/AR), logo, heroImage, services[], website |
| `Event` | title (EN/AR), date, location, type (conference/workshop/open-day), image, affiliate |
| `NewsItem` | title (EN/AR), date, category, image, body (EN/AR), affiliate |
| `LeadershipMember` | name, title (EN/AR), bio (EN/AR), portrait, affiliate |
| `ServiceOffering` | name (EN/AR), description (EN/AR), image, affiliate, order |

---

## Infrastructure (TBD — to confirm with client)

| Concern | Option A | Option B |
|---|---|---|
| Frontend hosting | Vercel (Next.js native) | AWS Amplify |
| CMS hosting | Railway / Render (Strapi) | AWS ECS |
| Media CDN | Cloudflare R2 | AWS S3 + CloudFront |
| DNS | Cloudflare | AWS Route 53 |

---

## Non-negotiables

- **RTL support**: All Tailwind classes must use logical properties. No `ml-*`, `pl-*`, `left-*` in source. RTL is activated by `<html dir="rtl" lang="ar">`.
- **i18n**: Every user-visible string goes through `t('key')`. No hardcoded text in JSX.
- **Images**: Use `next/image` (`<Image />`) for all images — automatic WebP, lazy load, and responsive `srcset`.
- **Strapi API calls**: Server Components only (never expose API tokens to the browser). Client components fetch via Next.js Route Handlers.
- **Environment variables**: `STRAPI_API_URL` and `STRAPI_API_TOKEN` in `.env.local`, never committed.

---

## Outstanding decisions (human action required)

- [ ] Confirm Graphik Arabic font licence and obtain font files
- [ ] Confirm hosting platform (Vercel vs AWS)
- [ ] Confirm Strapi version (v4 stable vs v5 beta)
- [ ] Confirm CDN / media storage provider
- [ ] Confirm Arabic numeral system (Western 1,234 vs Arabic-Indic ١٬٢٣٤)
