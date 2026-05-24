# Figma References — ADChamber Website Redesign

Token → Figma internal ID traceability. Use these IDs to locate exact instances in the Figma file for any token that needs verification.

**File key:** `0kMUsKS9F6YKwpOa5gOa7a`
**Source pages:** Home (`node 1:2`), About Us (`node 68:820`)

---

## Color Fills

| Token | Figma fill ID | Source page |
|---|---|---|
| `color-white` | `fill_5ZTC32` | About Us |
| `color-black` | `fill_1UTCH0` | About Us |
| `color-blue-primary` | `fill_B3NLWD` | About Us |
| `color-blue-accent` | `fill_ESN60O` | About Us |
| `color-gray-100` | `fill_XER42L` | About Us |
| `color-gray-200` | `fill_ZDW8F0` | About Us |
| `color-gray-300` | `fill_26T1IT` | About Us |
| `color-gray-400` | `fill_RJXL9D` | About Us |
| `color-gray-600` | `fill_CSV20Y` | About Us |
| `overlay-black-20` | `fill_GG76XD` | About Us |
| `overlay-black-40` | `fill_KC0MNW` | About Us |
| `overlay-white-35` | `fill_AKCR1O` | About Us |
| `overlay-white-36` | `fill_RZY3PT` | About Us |
| `overlay-white-60` | `fill_LORQVK` | About Us |
| `overlay-gray-35` | `fill_1VA6P8` | About Us |
| `gradient-fade-v` | `fill_ZM2A9R` | About Us (named "gradiant" — typo in Figma) |
| `gradient-fade-h` | `fill_WZ37AB` | About Us |

---

## Text Styles

| Token | Figma style ID | Raw size | Weight | Source page |
|---|---|---|---|---|
| `text-display-1` | `style_0BAEMN` | 61px / LH 65px | 500 Medium | About Us |
| `text-display-2` | `style_J61MMA` | 52px | 500 Medium | Home |
| `text-body-lg` (Light) | `style_E2729Q` | 28px | 300 Light | Both |
| `text-body-md` (Regular) | `style_MXAXPQ` | 29px | 400 Regular | Both |
| `text-body-md` (Medium) | `style_63G1C0` | 28px | 500 Medium | About Us |
| `text-body-lg` (Medium) | `style_LNV9PT` | 29px | 500 Medium | About Us |
| `text-ui-md` | `style_OHIXLU` | 20px | 400 Regular | Both |
| `text-ui-sm` | — | 18px | 300 Light | Home |
| `text-body-sm` | `style_DPRPXN` | 26.1px | 400 Regular | Both |
| `text-body-sm` (Medium) | `style_UZIBQS` | 26.1px | 500 Medium | About Us |
| `text-heading-1` (sub) | `style_NM3OAG` | 21px | 400 Regular | About Us |

---

## Blur / Effect Styles

| Token | Figma effect ID | Raw value | Source page |
|---|---|---|---|
| `blur-subtle` | `effect_GM2X1P` | blur(4px) | Both |
| `blur-section` | `effect_M402NR` | blur(45.5px) | About Us |

> `blur-badge` (17.5px), `blur-overlay` (57px), and `blur-heavy` (102.6px) were identified in Home page geometry data but do not have named effect IDs in the extraction. Locate them in Figma via the Home page sections: What's On (event badges), Supports (pillar cards), and About Us (heavy overlay panels).

---

## Section / Frame IDs (About Us)

| Section | Figma node ID |
|---|---|
| Hero | `138:126` |
| Chairman message | `138:127` |
| Vision | `138:128` |
| History / Journey | `138:129` |
| Leadership / Board | `138:131` |
| Affiliations | `138:132` |
| Footer | `138:133` |

> Home page section IDs were not surfaced in the extraction with the same specificity. Use the Figma file directly with layer search for Home sections (Landing, About Us strip, Services, What's On, Supports, Stories, Affiliations, Pillars, Footer).
