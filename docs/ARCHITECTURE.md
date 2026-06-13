# Architecture — ADC Frontend

## Directory structure

```
frontend/
├── app/
│   └── [locale]/           All pages — locale-prefixed for next-intl routing
│       └── design-system/  Dev-only component showcase (404 in production)
│
├── components/
│   │   [root]              Atoms + shared cross-cutting components only
│   │                       Button, Card, Badge, Accordion, Breadcrumb, Carousel,
│   │                       Footer, IconArrow, ImagePlaceholder, InfoPill, Navbar,
│   │                       PersonCard, SectionHeader, StickySubNav, Tabs, TagPill, TextLink
│   │
│   ├── blocks/             Composite page-section components (compose 2+ atoms)
│   │                       CalendarGrid, CardGrid, CTABanner, EventsCarousel, FAQSection,
│   │                       ImageAccordion, KeyStrengthsSection, LeadershipGrid, LogoMarquee,
│   │                       NewsletterBlock, OfferingsTab, PageHero, PeopleGrid, ProgrammeStrip,
│   │                       SearchAndFilters, StatsBar, TimelineSection, VisionMissionPanel, VisionMissionTab
│   │
│   ├── primitives/         Layout + motion wrappers — no domain content
│   │                       Container, Grid, MotionBeam, Section, Spacer, Stack
│   │
│   ├── form/               Form inputs: Input, Textarea, Select, FieldLabel, FieldError
│   └── templates/          Full-page layouts: Detail, Listing, Hub, Form, Content
│
├── lib/
│   └── motion.ts           Framer Motion token source of truth
│
├── messages/               EN + AR translation JSON files
├── i18n/                   next-intl routing + request config
└── app/globals.css         CSS tokens (@theme, @utility, @keyframes)
```

## Decision rules — where does new code go?

| What you're building | Where it goes |
|---|---|
| Atom with no composition dependencies | `components/` root |
| Composes 2+ other components into a page section | `components/blocks/` |
| Layout or motion wrapper with no domain content | `components/primitives/` |
| Form input or field wrapper | `components/form/` |
| Full-page reusable shell | `components/templates/` |
| Shared JS logic, tokens, or constants (not a component) | `lib/` |
| Page | `app/[locale]/[path]/page.tsx` |

**If you find yourself reaching for raw Tailwind a lot in a page file:** that's a signal a block is missing — propose one rather than ship ad-hoc JSX.

## Motion

All Framer Motion transitions import from `@/lib/motion`. Never write inline durations, easing arrays, or spring configs in components. Full rules in `.claude/rules/animation.md`. Live demos at `/design-system/motion`.

## Import paths

Use `@/` alias (maps to `frontend/`) for all cross-directory imports. Within a directory, relative imports are fine. Examples:

```ts
import Button from '@/components/Button';
import { PageHero } from '@/components/blocks';
import { transitions } from '@/lib/motion';
```

## Layer constraint

Lower layers never import higher layers:

```
Templates → Blocks → Components → Primitives → Tokens
```

`lib/` is depended on by any layer (it has no UI). `app/` pages import templates and blocks.
