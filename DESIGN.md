# TechVault — Premium Electronics E-Commerce Design System

## Visual Direction
Luxury tech minimalism: surgical precision with refined restraint. Deep charcoal foundation, crisp white breathing room, vibrant blue decisive CTAs. Zero visual noise, maximum intentionality.

## Tone & Purpose
Premium e-commerce experience for discerning tech buyers. Confidence without pretense. Functional elegance.

## Color Palette

| Token | OKLCH | Usage |
|-------|-------|-------|
| Background | `0.11 0 0` | Deep charcoal page base |
| Card | `0.16 0 0` | Elevated surfaces, product containers |
| Foreground | `0.98 0 0` | Primary text, icons on dark |
| Primary (CTA) | `0.52 0.22 260` | Blue buttons, active states, links |
| Muted | `0.22 0 0` | Secondary surfaces, dividers |
| Badge: New Arrival | `0.60 0.15 190` | Teal, fresh indicator |
| Badge: Best Seller | `0.70 0.18 80` | Gold, prestige |
| Badge: Low Stock | `0.62 0.18 45` | Orange, alert warmth |
| Destructive | `0.65 0.19 22` | Error states |

## Typography

| Layer | Font | Usage | Scale |
|-------|------|-------|-------|
| Display | General Sans | Headlines, hero, badges | 32–64px |
| Body | DM Sans | Product descriptions, body copy | 14–18px |
| Mono | Geist Mono | Product specs, prices, code | 12–14px |

**Hierarchy:** H1 (32px, 600wt) → H2 (24px, 500wt) → Body (16px, 400wt) → Caption (14px, 400wt, muted)

## Elevation & Depth

| Zone | Surface | Border | Shadow |
|------|---------|--------|--------|
| Header | Card (`0.16 0 0`) | `border-b border-border` | None |
| Hero | Background (`0.11 0 0`) | None | None |
| Product Cards | Card + `shadow-subtle` | Subtle border | `shadow-subtle` |
| Modals/Popovers | Popover (`0.14 0 0`) | `border-border` | `shadow-elevated` |
| Hover Interactive | Card + `shadow-card-hover` | Primary ring | Blue glow effect |
| Footer | Card | `border-t border-border` | None |

## Structural Zones

| Zone | Background | Purpose |
|------|-----------|---------|
| Navigation Header | Card | Brand, search, cart, user menu |
| Hero Section | Background | Hero image, "Shop Now" CTA, value prop |
| Product Grid | Background with card containers | Responsive layout: 1 col (mobile), 2 col (tablet), 3–4 col (desktop) |
| Filters & Sidebar | Muted | Advanced filtering, category nav |
| Product Detail | Card | Specs tabs, reviews, shipping info, related carousel |
| Footer | Card | Links, support, legal, newsletter signup |

## Component Patterns

- **Buttons:** Primary (blue `oklch(0.52 0.22 260)`), Secondary (muted), Ghost (transparent)
- **Inputs:** Dark border (`0.22 0 0`), focus ring blue, no shadow
- **Badges:** Tinted background (10% opacity) + matching text color (teal/gold/orange)
- **Cards:** Subtle shadow on hover, blue ring on focus, smooth transitions
- **Mini-cart:** Slide-in from right, overlay dark background with 60% opacity

## Spacing & Rhythm

- **Base unit:** 4px grid
- **Padding:** 8px (xs), 16px (sm), 24px (md), 32px (lg), 48px (xl)
- **Gap:** 16px (grid), 24px (section spacing)
- **Line height:** 1.5 (body), 1.3 (headlines)

## Motion & Transitions

- **Default transition:** `cubic-bezier(0.4, 0, 0.2, 1)` over 0.3s
- **Entrance animations:** Fade-in (0.4s), Slide-up (0.4s)
- **Hover feedback:** Shadow lift + ring on primary interactive elements
- **Loading state:** Pulse animation on skeleton screens

## Signature Detail

**Surgical badge system:** Each inventory state (New Arrival, Best Seller, Low Stock) has a distinct OKLCH chroma + hue, rendering at low opacity backgrounds with matching text. Badges are never loud, always contextual. They elevate product cards without competing for attention.

## Anti-Patterns (Banned)

- No rounded corners >12px on product cards (minimalist, not playful)
- No full-page gradients (depth via layering, not gradient wash)
- No generic blue (#3B82F6 Tailwind default) — uses OKLCH `0.52 0.22 260` exclusively
- No inconsistent shadow hierarchy (always chart values or none)
- No animation on every element (discipline required)

## Constraints

- **Mobile-first breakpoints:** sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1400px)
- **Type scale tied to contrast:** Dark mode enforces OKLCH lightness >0.50 for text
- **Color contrast:** All foreground-on-background pairs meet WCAG AAA (>0.70 lightness delta)
- **Max container width:** 1400px (2xl breakpoint)

---
**Design System Version:** 1.0 | **Last Updated:** Apr 10 2026
