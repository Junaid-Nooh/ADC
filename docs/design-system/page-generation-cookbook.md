# Page generation cookbook

How to build a finished, reference-grade Next.js page from a wireframe + content doc using the design system — autonomously and repeatably. This is the process to follow for **every** new or polished page, and the **Definition of Done** at the end is the checklist every page PR references.

If you only remember two things: **form a point of view before you compose, then compose from the system and verify with your eyes in both locales.** Reaching for raw Tailwind, shoehorning content into the nearest block without asking whether it deserves better, or shipping a page you've only checked with HTTP 200s — those are the failure modes.

---

## 0 · Read these first (they are the source of truth)

Before touching a page, load the governing docs — they encode decisions you must not re-litigate:

| Doc | What it gives you |
|---|---|
| This cookbook | The per-page process and the Definition of Done. |
| `DESIGN-LANGUAGE.md` | The *taste* — the visual language: type scale, surface and accent discipline, motion vocabulary, and what bold looks like here. The "why it feels premium." The fixed bar; new components must speak it. |
| `PATTERN-LEDGER.md` | Every canonical block/template/primitive, where it's used, and supersession flags. **Check here before inventing — the block you need may already exist.** |
| `TRIAGE.md` | Current status of every route (polished / half-baked / stub) and the section build order. Update the page's row when you finish. |
| `HUMAN-TASKS.md` | Outstanding real-content and real-asset tasks. You append to this whenever you ship a placeholder. |
| `.claude/rules/*` | Mechanical constraints: `design-system.md`, `animation.md`, `i18n.md`, `global-line-depth.md`, `working-principles.md`, `page-building-process.md`. |
| `docs/design-system/{blocks,components,templates,tokens}.md` | The block/component/token catalogs. |
| The wireframe | `docs/wireframes/v2.2/<page>.html` (fall back to `v2/`). Canonical for **information architecture and section order**, not visual finish — see the IA note in the loop. |
| The reference pages | Home (`app/[locale]/page.tsx`), arbitrateAD, About Us — the fixed bar for quality. Read-only. |

Browse the live system at `/design-system` in dev before reaching for raw Tailwind.

---

## The loop

1. **Form a point of view first.** Read the real content and the wireframe and ask what this page *wants to be* before opening the block catalog. For anything load-bearing (a hub, a programme/affiliate centrepiece, a section that carries the page's meaning), do a quick design audit: look at how world-class editorial and institutional sites handle this page type, and at current UI/UX best practices for it. Form an intent, and use the **Reference & adaptation matrix** below to hunt references for the specific section pattern, then steal like an artist and reskin into our language. Note your references in the PR. This is the step that separates a designed page from an assembled one. Skipping it is how content gets shoehorned into whatever block is nearest.
2. **Identify the page type → pick the template.** Open the wireframe + `TRIAGE.md` row; choose from the template table below. The template is the starting structure, not a cage.
3. **Match wireframe sections to blocks, top-to-bottom — and decide reuse / refine / invent per section** using the rubric below. Find the closest canonical block in `PATTERN-LEDGER.md`, then make a deliberate call, not a reflexive reuse.
4. **Pull content into translations.** Add EN + AR keys to `frontend/messages/en.json` and `ar.json` *simultaneously*; `[TRANSLATE] english` for unready Arabic. Use visibly-fake placeholder for content that doesn't exist yet (see Content honesty).
5. **Wire it up.** Render the template with hero props + slotted blocks. One `getTranslations` per page.
6. **Codify anything new.** New/refined block/primitive/token → add to `/design-system` + `PATTERN-LEDGER.md` with a rationale and supersession flag, same PR.
7. **Hold up the mirror (self-critique).** Before any verification, run the Quality bar below. Fix what it surfaces.
8. **Verify — gates *and* eyes, in both locales.** Not optional, not satisfiable by HTTP checks alone (see Verification).

If you find yourself writing significant ad-hoc Tailwind/JSX for a section, **stop** — that section needs a block. Reuse, refine, or invent one; never ship the one-off.

### A note on wireframe IA

The wireframes are canonical for information architecture and section order, but they are admittedly rough. You may improve the IA — merge redundant sections, fix a weak order, drop a section that earns nothing — when the content clearly calls for it. When you do, say so in the PR with a one-line reason. Improving a bad wireframe is welcome; silently inventing a different page is not. Content scope (what's on the page) stays faithful; arrangement can be elevated.

---

## Reuse / refine / invent — the rubric

This is the "see below" the loop refers to. Make the call deliberately, per section.

- **Reuse** when an existing block carries this content without distortion, at reference quality. Default for utilitarian and repeated content: cards, lists, standard CTAs, form controls. Reuse is not a compromise here; it's correct.
- **Refine** when a block is close but the content strains it — it needs a new variant, size, or slot. **Extend the block, don't fork it.** A refinement flows back to every existing consumer and gets a supersession note in the ledger. If you're tempted to copy a block and tweak it, that's a refine, do it in place.
- **Invent** when no block expresses the content, *or* when the nearest block would only ever be "fine" and the content is important enough to deserve better — the hero moment, a signature section, the centrepiece of a programme or affiliate page. Invention is earned by the content's importance and grounded in the design audit from step 1, never by impatience.

Tie-breakers and guardrails:
- **One bold move per page (occasionally two), on a disciplined system.** Spend invention there; the supporting sections reuse and stay clean so the bold move lands. A page where every section competes has no focal point; that's noise, not boldness.
- **The two failure modes are symmetric.** Shoehorning meaningful content into a generic block is under-design. Inventing a bespoke component for content a block already handles well is over-design and duplication. Both are defects.
- **Invented ≠ off-language.** A new component is new *structure* in the existing visual language: same tokens, same discipline, same motion. It should look like it always belonged. If it looks like it came from a different, flashier site, it's wrong even if it's beautiful.
- Whatever you invent or refine gets codified the same PR (see Codify). The vocabulary grows; the language doesn't get reinterpreted per page.

---

## Reference & adaptation matrix — steal like an artist

When a section deserves more than the nearest block (any "refine" or "invent" call), don't design from a blank page. Go find where this exact pattern has already been done brilliantly, take the structure and the idea, and reskin it into our language. Stealing the *composition and the technique* is the job; copying someone's identity is not (see the bottom of this section).

The discipline in one line: **take the bones, leave the skin.** A lauded timeline's bones are its pacing, its scroll choreography, the way it weights dates against events. Its skin is its colors, fonts, and brand voice. We want the bones, rebuilt in our skin — the bold, minimal, editorial language in `DESIGN-LANGUAGE.md`. Minimal does not mean timid: minimalism is the discipline that makes a bold move land.

### The matrix

For each section pattern: where to hunt, and what to take. Pull 3–5 strong references per pattern, biased toward awarded/praised work that is bold *and* coherent (a clear art-directed point of view on a disciplined system), not trend-chasing showreels where the effect is the whole point and there's nothing underneath.

| Section pattern | Where to hunt | What to take (the bones) |
|---|---|---|
| Hero / page intro | Awwwards SOTD, studio & editorial sites (Pentagram, Cosmos), fund/institution sites | entrance choreography, type-stagger, how image and text share weight |
| Timeline / milestones (History) | Awwwards "timeline" collections, museum & anniversary microsites, Codrops scroll demos | scroll pacing, how a long span compresses, date-vs-event hierarchy, sticky/parallax progression |
| Leadership / people grid | editorial mastheads, consultancy "our people", fashion lookbooks | grid rhythm, hover reveal, portrait treatment, how a chair gets primacy without shouting |
| Stat / metrics band | fund & annual-report sites, Stripe/Linear marketing | numeral scale and treatment, number-vs-label hierarchy, spacing that lets figures breathe |
| Programme phases / process | product onboarding pages, accelerator sites, Mobbin flows | step sequencing, connective motion, how a journey reads at a glance |
| Editorial feature / case study | news & magazine features (Apple Newsroom, NYT specials), studio case pages | image/text interplay, pull-quote treatment, reading rhythm |
| Listing / index | Mobbin (real product listings), editorial archives | filter/sort ergonomics, card density, empty states, pagination feel |
| Logo / partner wall | brand & client-roster pages | per-row count, mono vs colour, hover, avoiding the "sea of logos" |
| Report / insight cards | research & think-tank sites, sector-report microsites | cover treatment, metadata hierarchy, carousel vs grid choice |
| Accordion / FAQ | docs & support sites, refined SaaS FAQs | open/close motion, density, keeping answers scannable |
| Services / offerings set | accelerator & product "what we offer", institutional service pages | how one shared visual anchors a set of items, image-vs-text weight, detail revealed on demand (→ `HubOfferingsSection`) |
| Differentiators / "why choose us" | premium B2B, law/finance, fund sites | how a small claim-led set earns one bold dark moment without shouting (→ `KeyStrengthsSection`, the earned dark band) |
| Closing CTA band | most strong marketing sites | how a final ask earns the loudest surface without reading as an ad |

General hunting grounds to keep open: Awwwards, Godly, SiteInspire, Land-book, Httpster (web design); Mobbin (real UI flows, best for forms/listings/search); Codrops (motion and interaction technique with adaptable demos); and written UX research/best-practice pieces for the *why*, not just the *what*. Search the precise pattern name plus terms like "awwwards", "best [pattern] web design", "[pattern] interaction".

### The procedure

1. **Name the pattern precisely.** "Vertical scroll timeline with sticky year markers", not "the history bit".
2. **Pull 3–5 references** from the matrix's grounds. Favour work that's both lauded and already in our register, so the reskin is short.
3. **Diagnose, don't admire.** For each, write one line on *why it works*: the structural move, the hierarchy, the motion, the pacing. If you can't say why, it's a screenshot, not a reference.
4. **Synthesize.** Take the strongest structural idea, or merge two. You're not cloning one site; you're assembling the best bones.
5. **Reskin into our language.** Rebuild with our tokens, type scale, surface rhythm, and motion curve. Strip the source's colour, font, and voice entirely. It should look born on our site, not transplanted.
6. **Purpose test.** Is the boldness in service of the content and coherent with the system, or is it decoration showing off? Bold, striking, and confident is the target. Gimmick that fights the content or burns the institution's credibility is not. Minimal-but-striking, never loud-for-its-own-sake.
7. **Build, codify, attribute.** Make it a real block, add to `/design-system` + `PATTERN-LEDGER.md`, and list the references you stole from in the PR so the reviewer can see the lineage and confirm the reskin.

### What "steal like an artist" does and doesn't mean

Take freely: layout, structure, grid, composition, pacing, interaction and motion *technique*, hierarchy decisions. This is how design has always worked.

Don't lift: another site's code verbatim, their image/video/icon assets, their copy, or unlicensed fonts; and don't reproduce a recognizable brand's distinctive look so closely that ours reads as a clone. The reskin step is what keeps you on the right side of that line. When you can't tell whether something is structure (fine) or identity (not), reskin harder.

---

## Composition — editorial by default (anti-SaaS)

The pages keep coming out as "nice SaaS": equal-weight bordered-box grids, tidy numbered-step grids, a three-up stat row, a form-with-sidebar dashboard, a generic dark CTA band. Even with real imagery and icons, those *compositions* are the generic SaaS vocabulary, so the result reads as competent and forgettable. Root cause is structural: the block library is SaaS-shaped, so the agent reaches for a grid every time. Adjectives don't fix this; **editorial compositions have to exist in the system as real blocks** before they can be the default reach. Same lesson as the image library.

**The principle.** The SaaS look comes from uniformity, symmetry, bordered boxes, and everything at equal weight. Editorial comes from hierarchy, asymmetry, scale contrast, typographic confidence, imagery woven *into* content (not quarantined in the hero), and motion. Every section makes one deliberate compositional move on a disciplined system.

**Bold and minimal, not timid.** Minimalism here is the discipline that makes a bold move land: few elements, big moves, dramatic negative space, confident scale and type. Be striking. The only things to avoid are gimmick that fights the content or the institution's credibility, and clutter/noise. Negative space, scale, and type are the power moves, not decoration piled on. Minimal but striking is the target, never quiet-and-forgettable and never loud-for-its-own-sake.

**Banned-as-default → editorial alternatives.** Each default SaaS form is banned as the *first reach*; use the named block or justify the grid if it's genuinely best. The alternatives in the right column are **real, shipped blocks now** — reach for them, don't rebuild them.

| Default (banned first reach) | Editorial alternative (the block to reach for) |
|---|---|
| Feature/benefit grid (N equal bordered boxes, icon+title+text) | **`EditorialIndex`** — full-width numbered rows, big type, internal hairline rules. `FeatureGrid` survives only for genuine grids and no-image numbered flows; even then it lifts via surface+shadow, never a hairline box. |
| Numbered "how it works" step grid (01–04 boxes) | **`ProcessStepsSection`** — the single "how it works" block: a horizontal numbered carousel (ordinal → dot-line divider → optional image → title → body). `image` is **optional** — text-only steps render the *same* card minus the media, so a flow looks identical whether or not assets exist (the old `ProcessFlow` + image-only rule are retired). For a guided in-form sequence, `ReceiptPanel`'s connected vertical "what to expect" list. The move is a sequence with connective motion, not four equal boxes. |
| Two "routes from here" / programme spotlights | **`AffiliateSpotlightSection`** `variant="light-editorial"` — image card + eyebrow/title/subtitle/body + tag pills in the image corner (direction-aware) + Learn-More button. Stack several in one container with `embedded` (no per-item section padding). Reusable beyond the affiliates hub. |
| Curated card carousel (reports, opportunities, programmes) | **`SectorReportsSection`** — glass-icon cards on a framing `CarouselRail`, active card click-through. Reusable beyond home via props: `icon` (a Lucide/`Icon*` node), `ctaArrow`, `hideCustomLine`, and an optional `reportTag` (omit to hide the per-card badge). |
| Stat row (3 stats + dividers) | **`StatsBar layout="centered"`** — oversized display numerals with a scroll-triggered count-up; or `layout="editorial"` for label/value/desc rows. The grid+dividers layout is for global/campaign bands only. |
| 3-up pricing / tier cards (the SaaS plans grid) | **`MembershipComparison`** — an editorial feature-rows × tier-columns matrix; the recommended tier reads through a quiet brand-tinted column + badge, never a heavier bordered box, and pricing is stated once in the header. |
| Form + right sidebar (dashboard onboarding) | the **multi-step guided form** pattern (`useMultiStepForm` + `Stepper` + `FormField`), one field-group at a time in a generous single column; the "your selection" side panel is **`ReceiptPanel`** (an elegant receipt/ticket), never a card-in-a-card. Reassuring inline microcopy — premium concierge, not SaaS signup. |
| Testimonial / quote cards | **`TestimonialSpotlight`** (type-led rotating featured quote with a `CarouselRail`) for a signature moment, or **`TestimonialGrid`** for a quieter set. Attribution is an honest `<Monogram>`, never a stock face. |
| Generic dark CTA band (text-left, buttons-right) | **`ClosingCTASection`** — the established image-collage closing treatment, site-wide. The flat-black `CTABanner` `dark` variant is retired for closing CTAs (`brand`/`light` survive as deliberate colored accent bands only). |

**Picking the editorial treatment for a set of items.** "Don't use a box grid" now has more than one answer, so pick by *what the set is* and *how much each item carries* — not by habit:

| The set is… | Reach for | Why |
|---|---|---|
| A flat list of benefits/points, no per-item imagery | **`EditorialIndex`** | Full-width numbered rows, big type, internal hairlines. The lightest editorial list; stays on a light surface. |
| A set of **services/offerings**, each with its own image + a few feature bullets + a CTA | **`HubOfferingsSection`** (wraps `ImageAccordion`) | One shared visual crossfades as you open each item; scannable titles, detail on demand. The hub "ways we help" pattern. |
| **Differentiators / "why choose us"** — a small claim-led set that deserves a signature moment | **`KeyStrengthsSection`** | The earned dark glass-accordion band. Use **at most one earned dark interior section per page** (see Surface alternation) — it's a moment, not a default. |

Don't stack two of these back-to-back if both are heavy (e.g. `KeyStrengthsSection` then a dark/brand band) — put a light section between. When the same `SectionHeader` + block composition is wanted on a second page, build it as a **props-driven block**, never a copy hardcoded to one page's i18n namespace (that's the `OfferingsTab`→`HubOfferingsSection` / `KeyStrengthsTab`→`KeyStrengthsSection` lesson — see "Codify anything new", step 5).

**The root fix held.** The editorial alternatives above now exist as real, token-composed, previewable blocks (`EditorialIndex`, `HubOfferingsSection`, `MembershipComparison`, `ReceiptPanel`, `TestimonialSpotlight`, `ClosingCTASection`, `StatsBar` `centered`, the guided multi-step form) — exactly because, as predicted, every section reverts to the grid when the grid is all that exists. Keep this honest: when a new editorial composition is earned, build it as a block and register it the same PR, so the *next* page's first reach is editorial, not SaaS. The lesson is structural, not exhortative — adjectives don't fix the drift, blocks do.

**The programme-detail composition (single-programme / accelerator / credential leaf).** When a leaf page presents *one* programme, accelerator, or credential (e.g. Grow → Innovate's Member Privileges, Sustainability Label), don't reach for a default template stamp — compose this named sequence on **`DetailPageTemplate`** (it's the PATTERN-LEDGER "Programme-detail composition" entry, born in sub-run 3c):

1. **Hero** — title-only, real atmospheric `imageSrc`, one CTA.
2. **Promise / who-it's-for** — **`EditorialAboutSection`** (the two-image editorial about): club "what it is" + "who can apply" into its two columns, with fact tags. A *single-item* `ProgrammeStrip` reads sparse here (big empty column) — don't use it for the opener.
3. **What you get / why** — **`KeyStrengthsSection`** (the image-bearing glass accordion) for category or "why choose us" differentiator sets; honest empty states ride each item's `tag` (e.g. "Coming Soon"). A bare **`EditorialIndex`** numbered list reads as unfinished for image-worthy sets — reserve `EditorialIndex` for genuinely flat, image-less point lists.
4. **How to apply** — **`ProcessStepsSection`** (horizontal sequence, text-only steps fine), never a numbered card grid.
5. **A varied close** — a content-specific moment (an audience pivot, a **`LogoMarquee`** certified-network strip, …) then **`ClosingCTASection`**. Vary it; never a reflexive dark CTA band.

This is a *composition*, not a new block — the library already covers every role, so codifying the sequence (not inventing a near-duplicate) is the fix. It supersedes the wireframe Innovate leaves; reuse it for the next single-programme page.

**Process.** Run the steal-like-an-artist matrix per section, pick an editorial composition, reskin into the language, run the Purpose test, build it as a reusable block, codify it. The matrix supplies *what good looks like*; this section supplies *what to stop doing*.

---

## Visual refinement bar

The finish layer. A page can have the right composition and still read as a wireframe if these are wrong. Use the repo's actual tokens; values are the standard to hit, not one-offs to hardcode.

- **Surface hierarchy over hairline borders.** No 1px hairline on cards, inputs, or panels. Separate with surface (warm off-white page, white cards, slightly warmer elevated/featured) and soft elevation. The eye fills the edge; lines read as enterprise-SaaS. (See Surface alternation rhythm.)
- **One system icon per feature/benefit card,** from the single icon set. Never an empty icon slot, never mixed families. (See Imagery & iconography.)
- **No colour slabs.** Demote metadata and pricing (e.g. "fee to be confirmed") to a quiet caption, not a filled box. Accent appears in only a couple of moments per screen.
- **Type does the hierarchy.** Tight tracking on large type (≈ -0.02 to -0.03em above 32px); a felt weight/size gap between headline and body.
- **Solid primary buttons,** real contrast; no ghost buttons that vanish on their background.
- **CTA pairs are one primary `<Button>` + one secondary `<TextLink>`,** never two equal-weight buttons (that flattens the hierarchy and is a wireframe tell). The text link is tone-aware (`tone="light"` on dark/colored backgrounds). Closing CTAs use `size="sm"`, hero CTAs `size="lg"`. Button groups use `gap-4`.
- **Heroes are composed,** with a real image and intent, never a text column beside a void. (See Heroes.)
- **Spacing is a rhythm,** not arbitrary voids; generous ≠ undifferentiated. Layout spacing is strictly on the 8pt grid (`gap-5`/`mb-5` = 20px and `mb-3` = 12px are off-grid for structural use). The recurring rhythm: `SectionHeader` carries `mb-12`; a kicker/eyebrow sits tight to its title (`mb-3`, matching `SectionHeader`); a title/heading sits `mb-4` above its body.
- **Cards lift one way.** The canonical card hover is shadow-only — `transition-shadow hover:shadow-card-hover` on `bg-surface shadow-card`. Don't invent a bespoke `hover:-translate-y-1` + `duration-200` lift on one card while the rest use the shadow pattern; consistency of the lift *is* the finish.

---

## Choosing a template

| Template | Use when | Notes |
|---|---|---|
| `HubPageTemplate` | Multi-section hub with optional sticky anchor nav (Membership overview, Grow, Affiliates hub) | `anchors` → sticky sub-nav; `closingCta` → `ClosingCTASection`. `heroSize` `md` (default) or `full`. |
| `DetailPageTemplate` | Single-focus inner page with optional closing CTA (programme/affiliate/news detail) | Hero + children + `closingCta` → `ClosingCTASection`. Hero `md`. |
| `ListingPageTemplate` | Filter + cards + pagination (Events, News, Directory) | Hero `md`. |
| `FormPageTemplate` | Form + optional side panel + full-width sections below (Contact, Membership Application) | `heroSize` `md`/`full`; `formSlot` + optional `sidePanelSlot` (the live-summary receipt) + full-width `children` (FAQ, closing CTA) below the grid. The Stepper renders *inside* the form component, not a template slot. |
| `ContentPageTemplate` | Minimal hero + prose children (About, Vision) | Hero `md`. |
| None (direct composition) | Reference-grade pages that compose sections directly (Home, affiliate deep-dives) | You own the `relative z-[20] bg-surface` post-hero wrapper per `global-line-depth.md`. Template-based pages don't carry the global line track, so they don't need it. |

Templates render Navbar + `PageHero` + children + Footer for you. **No breadcrumbs** — do not pass a `breadcrumb` prop.

Hero treatment (size, whether it's a full Ken Burns photo or a lighter `sm` band) is part of your point-of-view call, within the language. Not every page wants the same hero weight; a form or FAQ earns a quieter one than a programme hub.

---

## Heroes — imagery is mandatory

`PageHero` paints **white text over a dark background image with a gradient vignette** (Ken Burns zoom, word-stagger title). It is built to sit on a *photo*.

**The trap:** pass only `imageLabel` and `PageHero` falls back to the grey diagonal-stripe `ImagePlaceholder`. White text on light grey is illegible — the page reads as a **wireframe**. This passes every HTTP/DOM check and only a screenshot catches it.

**Rule:** always pass a real `imageSrc`. If page-specific art isn't ready, use a **neutral on-brand placeholder hero** (not another page's specific art — reusing About's skyline on a programme page reads as a mistake in review) and log a HUMAN-TASK for the real asset:

```tsx
hero={{
  title: t('hero.title'),                             // one confident descriptive line — fold the standfirst in
  cta: { label: t('hero.cta'), href: `/${locale}/membership/join` },
  imageSrc: '/images/placeholders/hero-neutral.png',  // shared neutral placeholder — real art is a HUMAN-TASK
  imageLabel: 'Page Name',                            // alt/label fallback only
}}
```

- **Hero copy is the title alone** (per `design-system.md`). A `PageHero` of any size carries one descriptive title + the CTA(s) — **no `eyebrow`, no `body`.** Whatever you'd have put in the standfirst gets folded into the title so a single confident line does the work. Eyebrow + body still belong on in-page `<SectionHeader>`s. The one exception is the glass-panel variant (`panel` prop / `<AffiliateHeroSection>`), whose card carries an eyebrow by spec.
- `imageSrc` must point at a **non-empty** file. `next/image` fails silently on 0-byte files (`placeholder-hero.png` is 0 bytes — do **not** use it). Verify with `ls -la`.
- `imageSrc` must be allowed by every template's `HeroProps` — thread it through if you add a new template.
- `dark` defaults to `true` (the vignette); keep it for any photo hero.
- Contrast: the vignette exists so white title/body clear WCAG AA over the photo. If a particular image is light, deepen the vignette rather than darkening the text. Verify the title and body against the actual image, not against the gradient in isolation.

---

## Imagery & iconography

Grey/black placeholder blocks are the single biggest "this is a wireframe" tell — the hero trap is just the worst case of it. But the fix is not "fake everything real": a realistic stock headshot standing in for a named board member is a lie that can ship. Resolve it by splitting imagery by what it *asserts*, and by the principle that **an honest placeholder can still be art-directed.** A placeholder should look intentional, never broken.

### Two kinds of imagery

- **Atmospheric / editorial** — heroes, section backdrops, mood, generic context (a skyline, a meeting, a texture). Asserts no specific fact. → Use a real, high-quality, on-brand stand-in *now*. It can look final because it claims nothing false. This is what makes a page read as designed.
- **Identity / content** — a specific named person, a specific event/place, a real partner logo, a figure rendered as an image. Asserts a fact. → Never fake-realistic. Use a *designed* honest placeholder (below) and log the real asset as a HUMAN-TASK.

### Honest placeholders that still look polished

The difference between "visibly placeholder" and "looks broken":
- **Person you don't have a photo of** → the **`<Monogram>`** primitive (`components/primitives/Monogram.tsx`) — a styled initials avatar (tone/size aware) — or a tasteful neutral silhouette in the system's treatment. Honest and intentional. **Not** a stock face (implies a real person), **not** a grey diagonal-stripe box (reads as broken).
- **Thing/place you don't have** → a branded placeholder card in the imagery treatment, not a raw grey block.
- **Figures** → `000+` text, as in Content honesty.
- The grey `ImagePlaceholder` is now reserved for genuine dev scaffolding only — never on a finished page.

### Sourcing rules

- **License first.** Only imagery you're allowed to use, even as a placeholder: properly-licensed stock (Unsplash/Pexels-style free licenses) or imagery generated in-house. Never pull copyrighted images off the open web. Same line as steal-like-an-artist: composition is free, assets are not.
- **Region and register.** Match the reference pages — Abu Dhabi / Gulf business context, sleek and editorial. Obviously-wrong Western stock looks worse than an honest placeholder.
- **No fabricated people-as-people.** Never generate or stock-source a face to stand in for a *named* individual (staff, board, members). Atmospheric crowds and meetings are fine; specific identities are not.
- **One art-directed set, not a ransom note.** All placeholder imagery shares a consistent treatment (grade, mood, subject matter) so stand-ins cohere. The imagery direction lives in `DESIGN-LANGUAGE.md`; pull from a shared placeholder library, don't source ad hoc per page.
- **AI-generated is a legitimate path** for atmospheric imagery (the current site already uses it) — clean rights, consistent style, generated to the recorded direction. It does **not** extend to faking identities, and final photography may replace it (HUMAN-TASK).

### Iconography

**`lucide-react` is the project icon library** (added 2026-06-15) — the default source for UI / feature / content glyphs. Use `currentColor` (the parent sets colour via `text-*`) and control size with `[&>svg]:w-* [&>svg]:h-*` or the `size` prop; keep them `aria-hidden` when decorative. Two narrow exceptions stay **hand-rolled** as single-glyph `Icon*` components (`{ size?, className? }`, `viewBox`-based, `currentColor`, `aria-hidden`): (1) **brand-specific marks** that no library carries (`IconArrow`, `IconStar`, the crosshair/star motif), and (2) glyphs that must match a bespoke set still pending from design — logged in `HUMAN-TASKS.md`. The international-opportunities cards use Lucide (`Cpu`/`Factory`/`Truck`/…) as the interim set until the bespoke **isometric** line-icons land.

- **Need an icon? Reach for Lucide first**; only add an `Icon*` component for a brand mark Lucide can't supply. Never inline a raw `<svg>` inside a block — if a glyph appears in 2+ places, extract it (e.g. the brand bullet star → `IconStar`, shared by `ImageAccordion` features and the form aside).
- Never leave an empty box where an icon belongs; **don't mix Lucide with another general icon library** — Lucide is the one general set, hand-rolled `Icon*` are brand marks only.
- **No `success` / green token exists** — positive affordances (valid-field tick, success state, list bullets) use `text-brand`. Don't invent a green hex; Figma owns colour.

### Tracking

Every placeholder image and icon stand-in is logged in `HUMAN-TASKS.md` with what the final asset should be. "Looks polished" must never mean "forgotten" — the manifest is what lets a page read production-ready while staying honestly unfinished.

**Swapping a text-list block for an image-bearing one multiplies the manifest.** Moving from a text list (`EditorialIndex`, a navigable link rail) to an image block (`ImageAccordion`/`HubOfferingsSection`, `KeyStrengthsSection`) means *every item* now needs an image (and `KeyStrengthsSection` also needs a background) — assets the old data never carried. Budget the placeholders and the `HUMAN-TASKS.md` entry up front as part of the swap; never ship empty or 0-byte image paths (`<Image>` fails silently).

---

## Surface alternation rhythm

Sections alternate light ↔ subtle tint so rhythm comes from contrast, never from divider lines.

- Default: `bg-surface` (white).
- Alternate: `bg-scrim-5` (5% black). Wrap the block: `<div className="bg-scrim-5">…</div>` (most blocks render their own `section-y-*` padding, so the wrapper just supplies the tint).
- Dark (`bg-section-dark`) and brand (`bg-brand`) are **earned** — VisionMission/KeyStrengths panels, and the closing CTA band only.
- **Most surfaces are light.** A page carries **at most one earned dark interior section** (the hero is already a dark photo — don't add a second heavy zone lightly). Two heavy surfaces (dark + dark, or dark + brand) must never be adjacent — put a light/scrim-5 section between them. If a swap leaves a heavy band with nothing light after it before the CTA, that's a regression.
- **Never** `border-t` / `border-b` on a `<section>` or wrapper to separate sections.

A typical hub cadence: hero(dark photo) → section(white) → KeyStrengths(dark, the one earned interior band) → section(scrim-5) → CTA(light `ClosingCTASection`). Keep adjacent sections from doubling up on the same surface — two whites in a row is flat (tint one `bg-scrim-5`); two heavies in a row is loud (separate them). Note the standard `ClosingCTASection` is **light** (`bg-surface`), not a dark/brand band — so it does not count as the page's earned dark moment.

---

## Content honesty & placeholders

Per `.claude/rules/working-principles.md`: **never invent real people, figures, imagery, or copy.** A fabricated member name or unverified stat that looks real is a defect.

When content doesn't exist yet, fill with **visibly fake** placeholder so the design is reviewable, and log it:
- Body copy → `lorem ipsum …`
- Names/roles → `Lorem Ipsum`, `Placeholder Role` (never a realistic fake name)
- Figures → `000+`, `00+` (never a realistic fake number like `150K+`)
- Imagery → see **Imagery & iconography**. Short version: atmospheric imagery uses a real, licensed, on-brand stand-in; identity imagery uses a *designed* honest placeholder (monogram / silhouette / branded card), never a grey block on a finished page and never a fake-real face or logo.
- Add an entry to `HUMAN-TASKS.md` describing exactly which keys/sections are placeholder and who supplies the real content.

This mirrors the `[TRANSLATE]` convention: obviously-broken-on-purpose, tracked, never silently shipped.

---

## Accessibility baseline (every page)

Non-negotiable for an institutional site. Most is inherited from templates/blocks; verify it survived your composition.

- **Landmarks and headings.** One `<h1>` (the hero title). Headings descend in order — no jumping h2 → h4 for visual size; size comes from tokens, not heading level. Sections are real `<section>` landmarks.
- **Sticky anchor nav** (HubPageTemplate `anchors`) is a labelled nav with current-section indication, keyboard-operable, and does not trap focus.
- **Images** carry meaningful `alt` (from `imageLabel`/content), or empty `alt=""` if purely decorative. No alt that just says "image."
- **Contrast** meets WCAG AA: hero text over photo (see Heroes), and any text on `bg-scrim-5` / `bg-brand` / `bg-section-dark`.
- **Text-colour token floor.** `foreground-placeholder` (`#6E6E6E`, 4.9:1) is the lightest token valid for *text* — hints, placeholders, captions. `foreground-subtle` (`#A0A0A0`, 2.6:1) is **decorative-only** (icon washes, hairline-adjacent), **never a text colour** — it fails AA and the failure hides in light-grey helper copy.
- **Targets** are ≥44px (the whole label is the target on checkboxes/cards).
- **Focus** is always visible (rings), distinct from hover and from any active-underline state.
- **Motion** is gated by `useReducedMotion()` / `prefers-reduced-motion` — Ken Burns, scroll reveals, hover transitions all collapse.
- **Skip link** to main content works and is reachable by keyboard.
- `/rtl-check` covers direction; this baseline covers the rest. When in doubt, tab through the page.

---

## Performance baseline (every page)

- **Hero image:** `priority`, correct `sizes`, served at sensible dimensions. It's the LCP element; don't ship a 4MB PNG.
- **Below-the-fold imagery:** default lazy; never `priority`.
- **No CLS from motion.** Ken Burns and reveals animate `transform`/`opacity` only, never layout properties. Reserve space for images (`next/image` with width/height or fill + aspect box) so nothing reflows on load.
- **Fonts** use the project's existing strategy; don't introduce a new web font for one page.
- **Placeholders are real files but small.** A neutral placeholder hero shouldn't itself be a perf regression.

---

## Forms

Two patterns. A long, gated application → **the multi-step flow**. A short embedded lead/inquiry/"request" form → **the in-page two-panel form**. Both are dependency-free and share the `components/form/` primitives.

### The multi-step flow

The flagship form pattern (Membership Application; Contact will reuse it) is **dependency-free** (no react-hook-form/zod) and lives at `frontend/components/membership/MembershipApplicationForm.tsx`, demoed at `/design-system/templates/membership-application`.

Building blocks (all in `components/form/` unless noted; see `PATTERN-LEDGER.md` → Form components):
- `useMultiStepForm` — the generic config-driven state machine (step index, values, per-field errors as i18n keys, touched, submitted). `next()` validates only the current step and gates advance; `back()`/`goTo()` move among visited steps. Domain-agnostic — pass a step/field/validator config. This is the engine; the membership form is just config + field set on top of it.
- `FormField` — label + control + error/hint wrapper, `${htmlFor}-error` id convention, render-prop that wires `id`/`aria-invalid`/`aria-describedby` onto any control. **Use this; don't hand-compose label+control+error.**
- `Input` / `Select` / `Textarea` — set `invalid`; `FormField` supplies the aria wiring. Focus is a soft `ring-brand/30` + `border-brand` (the deliberate input treatment — not the offset button ring).
- `Stepper` (`components/form/Stepper.tsx`) — multi-step indicator with an animated `layoutId` fill. It renders **inside the form component** (top of the form), not a template slot.
- `lib/form-validation.ts` — pure validators returning an i18n key (`validation.*`) or `null`; resolve with `t(key)`.
- Consent checkbox and file-upload dropzone are composed inline inside the form (whole label is the 44px target; the dashed dropzone is one of the legitimate hairline exceptions). There is no `Checkbox`/`FileUpload` component to import — keep them as inline field patterns unless a second use earns extraction.

Pattern shape: `useMultiStepForm` model → per-step validation on Continue/Submit gates advance → inline `FieldError` ("what went wrong + how to fix") → live selection summary side panel rendered as a **`ReceiptPanel`** (`MembershipSummaryPanel` is the data wrapper) → in-page **success state** (no backend yet; submit just flips to success — flag the real endpoint as a HUMAN-TASK). Errors and labels are RTL-safe via logical properties. Guard motion with `useReducedMotion()`.

### In-page lead / inquiry form — the two-panel pattern

For a short embedded form (request a match, register interest, tender alerts), use **`RequestInterestForm`** (`components/blocks/`) — all four Grow → Connect leaves share it. It is a **two-panel split, not a centred shadowed card**: a value/trust **aside** (eyebrow/title/body + `IconStar` benefit bullets + an assurance line) beside a single-column form card. The aside is what turns a form into a conversion moment — the "why" sits next to the "do". Omit `aside` and it falls back to a centred column (design-system demo).

These rules are baked into the component — match them in **any** new form, and never regress them when editing one:

- **Single column.** Never pair independent fields side by side — an orphaned half-row is the tell. Short *related* sub-fields (city / postcode) are the only exception.
- **Labels: sentence-case, full-contrast** (`FieldLabel`). Never UPPERCASE + letter-spacing — it reads ~10% slower, and Arabic has no caps, so the EN/AR labels diverge.
- **Mark optional, not required.** `FormField markRequired={false} optional={!required}` puts an "(optional)" tag on the few optional fields instead of asterisks down every required one (`required` still drives `aria-required`).
- **Guidance is persistent `hint` text** (below the label), never a vanishing placeholder. Placeholders are minimal examples only.
- **Validate on blur**, reward-early / punish-late (clear the error live the moment a flagged field is fixed); show a positive tick on valid fields; render a **focusable error summary** on failed submit.
- **Autofill + RTL:** pass `autoComplete` (`organization` / `email`), `type="email"`, and `dir="auto"` on email/free-text so addresses and numbers stay LTR inside an Arabic layout.
- **Constrained answers are a `Select`** (it renders its own chevron), not a free-text box.
- **End well (peak-end):** the success state confirms receipt, sets a response-time expectation, and offers a next-step link. No backend yet — flag the endpoint as a HUMAN-TASK.

Hint/placeholder text uses `foreground-placeholder`, never `foreground-subtle` (see **Accessibility baseline** → text-colour token floor).

---

## Translations

- One namespace per page, mirrored in `en.json` **and** `ar.json`.
- One `getTranslations` per page: `const t = await getTranslations({ locale, namespace: '<slug>' })` (locale from `params` or `getLocale()`).
- Unready Arabic → `"[TRANSLATE] english text"`. `/i18n-check` lists outstanding ones and enforces EN↔AR key parity (no orphans either direction).
- Interpolate, don't concatenate. Use `t.rich('key', { tag: (c) => <…>{c}</…> })` for inline links — keep the `<tag>` intact in both locales.
- **No arrows in button-label strings.** `→ ← ↗` are JSX `<IconArrow>` children, never baked into the translation value (they don't flip for RTL and they break the label).
- Numbers and dates render through the locale (Arabic-Indic digits and Arabic date formatting where the locale calls for it); don't hardcode Western numerals into AR strings.

---

## Codify anything new

If you invent or refine a component:
1. Add it to the relevant `/design-system` route (`components`, `blocks`, or a `templates/*` demo) with placeholder/sample props. Interactive demos that need handlers go in a small `'use client'` showcase rendered by the server page.
2. Register it in `PATTERN-LEDGER.md` (correct section: Blocks / Templates / Primitives / Form components / Composition rules) with a one-line rationale and a **supersession flag** if it improves on an older pattern. Export it from the relevant barrel (`components/blocks/index.ts`, `components/form/index.ts`). When something is *superseded* (e.g. `TierCard` → `MembershipComparison`), delete it and flip the ledger row — don't leave a dead component and a stale "canonical" line.
3. New design values become tokens in `globals.css @theme` — no one-off colors or magic numbers.
4. **Motion is codified too.** Durations, easings, and transitions live in `lib/motion.ts` — never inline in a component, even bespoke cinematic values. If a signature section needs a 0.9s slide or a 1.6s line-draw that exceeds the base scale, add a named token (`transitions.slideIn`, `transitions.draw`, `DURATION.count`) rather than a magic number. Orchestration `delay`s may stay inline; the duration/easing may not.
5. **Extract on the second use.** The moment the same helper, inline SVG, or sub-structure appears twice, lift it: a shared `lib/*` util (e.g. `lib/initials.ts`), a single-purpose icon following the `IconArrow` convention (e.g. `IconCheck`), or a primitive (e.g. `Monogram`). Two copies is the signal; don't wait for three. **A block hardcoded to one page's i18n namespace is the same smell** — when the composition is wanted on a second page, generalise it into a props-driven block and let the original delegate to it (the `OfferingsTab`→`HubOfferingsSection` and `KeyStrengthsTab`→`KeyStrengthsSection` precedents), rather than copying the JSX under a new namespace.

   **Second consumer needs it to differ? Add a prop, never fork.** When an existing shared block (or primitive) must look or behave differently on a new page, extend it with a prop whose **default preserves every current consumer** — never copy it into a page-specific variant. Booleans/enums that gate a deviation are the pattern: `SectorReportsSection` gained `ctaArrow`, `hideCustomLine`, optional `reportTag`, and an `icon` slot; `AffiliateSpotlightSection` gained `embedded` (bare grid for tight stacking) and direction-aware image-corner pills; `ProcessStepsSection` absorbed the text-only case as `image?`. The home page and affiliates hub stayed byte-identical because each default was the old behaviour. If a change would alter an existing consumer, it's a prop with the wrong default — fix the default, don't fork.

---

## Quality bar — hold up the mirror before you verify

Verification checks correctness. This checks whether the page is *good*. Run it against `DESIGN-LANGUAGE.md` and the reference pages before the mechanical gates:

- **Sibling test.** Does this read like Home and arbitrateAD gained a sibling page? Or like it came from a different site? If the latter, it's off-language — even if it's attractive.
- **Wireframe test.** Any section that reads as undercooked: grey/illegible hero, sections separated by lines instead of surface, type with no hierarchy, a wall of equal-weight links, default focus boxes used as styling. Kill these.
- **Purpose test.** Is the boldness serving the content, or just showing off? Decoration that fights the content or the institution's credibility is the over-design failure. Striking, confident, and minimal is the target; gimmicky-for-its-own-sake is not. A bold section is good; a busy or trend-chasing one is not.
- **Discipline test.** Could a section be removed with no loss? Is every element earning its place? Discipline lives in the *number* of elements and the coherence of the system, not in the timidity of the moves. A bold section built from three intentional elements passes; a cluttered one with ten does not. Accent still appears in only a couple of moments per screen.
- **Boring test.** The opposite failure, and the one we keep hitting: is this just a clean grid of equal boxes, a tidy stat row, a default form-with-sidebar? Competent and forgettable is a fail. If a section makes no deliberate compositional move, it's not done (see Composition — editorial by default).
- **Coherence test.** Does the surface alternation read as rhythm, with no two adjacent sections on the same tint and no doubled CTAs?

If a section fails, fix it here, not after a human flags it. This is the backstop against all three drifts: the wireframe (undercooked), the showreel (loud gimmick), and the boring (clean but forgettable SaaS).

---

## Normalize pass — the finishing sweep

The Quality bar judges whether the page is *good*; this sweep makes the code *clean and on-system*. Run it once the page composes, before (or alongside) verification — and run it again whenever you've built a cluster of new blocks, because that's exactly when hand-rolled drift accumulates. It's "the kind of thing I do to polish these pages," made mechanical.

**The sweep, in order:**
1. **Tokens, not raw values.** No hex, named Tailwind colors, arbitrary `[...px]` utilities, or `style={{}}` for anything a token covers. (`/ds-check` greps this.)
2. **Logical properties only.** No `ml/mr/pl/pr/left/right/text-left/...`. (`/rtl-check`.)
3. **On the 8pt grid.** Layout spacing is `gap-4/6/8/...` and `mb-4/8/12/...`; `gap-5`/`mb-5` (20px) and structural `mb-3`/`gap-3` (12px) are off-grid. Kicker→title stays `mb-3` (the canonical `SectionHeader` exception); title→body is `mb-4`.
4. **Highest layer that fits.** A hand-built CTA pair → `ClosingCTASection`; ad-hoc card JSX → `Card`/`FeatureGrid`; an inline section header → `SectionHeader`; a bespoke quote → `TestimonialGrid`/`TestimonialSpotlight`. If you wrote significant ad-hoc JSX, a block is missing — build it (see *When the system isn't enough*).
5. **Motion codified.** No inline `duration:`/`ease:` in components; named tokens from `lib/motion.ts` (see Codify). No bespoke one-off card hover when the canonical shadow lift exists.
6. **Extract duplication.** Same helper / inline SVG / sub-structure twice → lift to `lib/*` / a shared icon / a primitive (see Codify step 5).

**Verify each finding against the actual rule before you "fix" it.** A normalize sweep (yours or an agent's) over-flags; churning false positives is its own defect. The ones that bit us, all *correct as written*:
- **The global-line `z-[20] bg-surface` wrapper** is only needed on pages that render `GlobalLineTrack` (home + direct-composition). Template-based pages don't carry it — adding the wrapper there is a wrong, site-wide change.
- **Form input focus rings** are a deliberate soft `ring-brand/30` + `border-brand`, *not* the offset button ring. Don't "fix" them to match buttons.
- **Internal row rules** (`border-t`/`border-b` between list rows, e.g. `EditorialIndex`) and the **dashed file-upload dropzone** are allowed — the no-hairline rule is about *card edges* and *section dividers*, not these.
- A `SectionHeader`'s built-in `whileInView` already reveals a server-component section's children — it isn't "missing an entrance animation."

And **scope to what this change introduced.** When a stub page only had `CTABanner` swapped for `ClosingCTASection`, its pre-existing `bg-white`/`border-b` body is not yours to rewrite in this pass. Distinguish branch-introduced drift from pre-existing debt; note the latter, don't silently churn it.

---

## Verification (gates **and** eyes)

Run, in order, from `frontend/`:

```bash
node_modules/.bin/tsc --noEmit
npm run lint                 # 0 errors (pre-existing warnings elsewhere are fine)
```
Then the check skills on the diff: `/ds-check`, `/i18n-check`, `/rtl-check` (+ `/layer-audit` if a field crosses layers).

**Then look at it.** HTTP 200 and DOM string checks are necessary but **not sufficient** — they cannot see a grey hero, a contrast failure, broken spacing, or an RTL mirror bug. Visually verify the rendered page:
- `/en/<route>` — does the layout match the wireframe's IA (or your justified improvement)? Does the hero read as designed (not grey)? Is every section on the right surface in the alternation?
- `/ar/<route>` — RTL: margins/padding mirror, arrows flip, gradients and sticky nav correct, Arabic line-heights breathe, digits/dates localized.
- Compare against `/design-system/blocks` to isolate whether a block or the page is at fault.
- Walk the Accessibility and Performance baselines above.
- Capture before/after screenshots, desktop + mobile, EN + AR.

A headless agent cannot complete this step alone — surface screenshots to a human reviewer and treat their visual feedback as the backstop. Finish by updating the page's row in `TRIAGE.md`.

---

## Definition of done — the PR checklist

Every page PR description includes this, checked off, each item linking back to its section above. This is the jumping-off point a reviewer reads first.

```md
### Page: <route>  ·  Template: <template>

**Point of view**
- [ ] For load-bearing sections: 3–5 references hunted via the Reference & adaptation matrix, listed with one line each on why they work
- [ ] Borrowed bones reskinned into our language (source colour/font/voice stripped); result reads as born here, not transplanted
- [ ] Reuse / refine / invent call recorded per non-trivial section, with rationale
- [ ] IA follows the wireframe, or improvements are noted with reasons

**Build**
- [ ] Composed from system blocks; no significant ad-hoc Tailwind/JSX
- [ ] No default SaaS composition shipped without justification (feature grid / step grid / stat row / form-with-sidebar / generic CTA band); editorial alternative used or the grid justified
- [ ] Anything new/refined is codified in /design-system + PATTERN-LEDGER + the barrel (this PR), with supersession flags; superseded components deleted, not left dead
- [ ] Hero is title-only (no eyebrow/body, except the glass-panel variant) with a real, non-empty imageSrc (not grey, not 0-byte, not another page's art) and a composed layout
- [ ] Refinement bar met: surface hierarchy not hairline borders; one icon per feature card; no colour slabs; tight large-type tracking; solid (not ghost) primary buttons; CTA pairs are one Button + one TextLink (never two equal buttons)
- [ ] Surface alternation correct; no border-line section separators
- [ ] Normalize sweep done: on the 8pt grid, logical props only, motion codified in lib/motion.ts, duplication extracted; findings verified against the actual rule (no churned false positives or pre-existing debt)
- [ ] One bold move, supported by clean sections so it lands

**Content**
- [ ] No invented people/figures/imagery/copy; placeholders are visibly fake and logged in HUMAN-TASKS
- [ ] Atmospheric imagery is a real, licensed, on-brand stand-in (no grey blocks on finished sections); identity imagery uses designed honest placeholders, never fake-real faces/logos
- [ ] Icons come from the one system set; no empty icon slots, no mixed families
- [ ] EN + AR keys added together; unready AR marked [TRANSLATE]; no arrows in strings

**Quality bar**
- [ ] Sibling / wireframe / purpose / discipline / boring / coherence tests passed

**A11y + perf**
- [ ] Heading order, landmarks, alt text, AA contrast, 44px targets, visible focus, skip link
- [ ] Reduced-motion collapses all motion
- [ ] Hero is priority + sized; below-fold lazy; no CLS from motion

**Verification**
- [ ] tsc, lint, /ds-check, /i18n-check, /rtl-check (+ /layer-audit if needed) pass
- [ ] Looked at /en and /ar; screenshots attached (desktop + mobile, both locales)
- [ ] TRIAGE.md row updated
```

---

## Worked example — `chamber-boost.html`

### Step 0 — Point of view

`chamber-boost.html` is a programme detail page. Before composing: this is a centrepiece, so audit how strong institutions present an accelerator/programme (clear value proposition up top, a credible phases/journey treatment, low-friction eligibility, a confident application path). Intent: let the programme phases be the bold move; keep the supporting sections clean and reused so it lands.

### Step 1 — Page type and template

Hero, intro/about, programme phases, eligibility, application steps, related programmes, closing CTA → **`DetailPageTemplate`**.

### Step 2 — Match sections to blocks (with the call)

| Wireframe section | Block / pattern | Call |
|---|---|---|
| Top hero | `PageHero` (built into template) — real `imageSrc` | reuse |
| "About the programme" intro | `SectionHeader` | reuse |
| Programme phases | `CardGrid` today; if phases carry the page, this is the candidate **signature** — audit and refine toward a phase/journey treatment if warranted | refine candidate |
| Eligibility checklist | none yet → propose `Checklist` block if it reappears | invent (if reused) |
| Application steps | `ProgrammeStrip` | reuse |
| Related programmes | `CardGrid` (variant=`affiliate`, columns=3) | reuse |
| Closing CTA | `ClosingCTASection` (via `closingCta` prop) | reuse |

### Step 3 — Translations

Add keys to both `en.json` and `ar.json` under one namespace (`chamberBoost`): `hero.{title,cta}` (title only — no eyebrow/body on the hero), `about.{eyebrow,title,body}`, `phases.{title,body}`, `phase{0..3}.{title,body}`, `step{0..2}.{eyebrow,title,body,feat0,feat1,cta}`, `related.{title,item0..2.{title,body,href}}`, `closing.{title,applyCta,contactCta}`. AR values get `[TRANSLATE]` until ready.

### Step 4 — Page file

```tsx
import { getTranslations } from 'next-intl/server';
import { DetailPageTemplate } from '@/components/templates';
import SectionHeader from '@/components/SectionHeader';
import { CardGrid, ProgrammeStrip } from '@/components/blocks';

export default async function ChamberBoostPage({
  params,
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'chamberBoost' });

  return (
    <DetailPageTemplate
      hero={{
        title: t('hero.title'),                            // title only — fold the standfirst in
        cta: { label: t('hero.cta'), href: `/${locale}/membership/join` },
        imageSrc: '/images/placeholders/hero-neutral.png', // real art → HUMAN-TASK
      }}
      closingCta={{
        title: t('closing.title'),
        primaryCta: { label: t('closing.applyCta'), href: `/${locale}/membership/join` },
        secondaryCta: { label: t('closing.contactCta'), href: `/${locale}/contact` },
        // no `variant` — ClosingCTASection is image-collage; pass `images` to override the default trio
      }}
    >
      <section className="page-x section-y-md">
        <SectionHeader title={t('about.title')} body={t('about.body')} className="mb-12" />
      </section>

      <div className="bg-scrim-5">
        <CardGrid
          header={{ title: t('phases.title'), body: t('phases.body') }}
          variant="service"
          columns={3}
          items={[0, 1, 2, 3].map((i) => ({
            id: String(i),
            title: t(`phase${i}.title`),
            body: t(`phase${i}.body`),
            badge: t(`phase${i}.badge`),
          }))}
        />
      </div>

      <ProgrammeStrip
        items={[0, 1, 2].map((i) => ({
          id: `step${i}`,
          eyebrow: t(`step${i}.eyebrow`),
          title: t(`step${i}.title`),
          body: t(`step${i}.body`),
          features: [t(`step${i}.feat0`), t(`step${i}.feat1`)],
          cta: { label: t(`step${i}.cta`), href: '#' },
        }))}
      />

      <div className="bg-scrim-5">
        <CardGrid
          header={{ title: t('related.title') }}
          variant="affiliate"
          columns={3}
          items={[0, 1, 2].map((i) => ({
            id: String(i),
            title: t(`related.item${i}.title`),
            body: t(`related.item${i}.body`),
            href: t(`related.item${i}.href`),
          }))}
        />
      </div>
    </DetailPageTemplate>
  );
}
```

Roughly 70 lines. The blocks handle layout, spacing, typography, RTL, color, and motion. Note the alternating `bg-scrim-5` wrappers and the real `imageSrc`.

### Step 5 — Mirror, then verify

Run the Quality bar (is the phases section a real signature or just three cards? does it read as a sibling of arbitrateAD?), then `tsc`, `lint`, `/ds-check`, `/i18n-check`, `/rtl-check` — then **look at `/en/grow/chamber-boost` and `/ar/grow/chamber-boost`** against the wireframe, walk the a11y/perf baselines, capture screenshots, and update the `TRIAGE.md` row. Tick the Definition-of-done checklist in the PR.

---

## When the system isn't enough

Significant ad-hoc JSX after the loop is **signal, not failure**:
- A block is **missing** → build it in `blocks/` (or a component in `components/`), codify it.
- A token is **missing** → add it to `globals.css @theme`.
- The wireframe has a section nothing covers, or the content deserves better than the nearest block → a new or refined block is warranted (this is how `MembershipComparison`, `EditorialIndex`, `TestimonialSpotlight`, `ReceiptPanel`, and the multi-step form pattern were born — each replacing a SaaS default with an editorial composition).

Inventing better components is encouraged — but the new thing must speak the visual language, be token-only and RTL-aware, and land in `PATTERN-LEDGER.md` the same PR. The vocabulary grows; the language doesn't get reinterpreted per page.
