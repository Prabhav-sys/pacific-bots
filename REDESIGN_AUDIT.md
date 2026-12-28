# Pacific Bots — Design Audit, Checklist & Premium Redesign Blueprint

## 1. Executive Summary

Pacific Bots has a strong conceptual foundation—a calm, research-driven robotics, automation, and applied intelligence lab with real 3D GLB assets (`robot.glb`, `robot-02.glb`, `robot-03.glb`), Supabase-backed content (blogs, tutorials, case studies), and an admin CMS. However, the current UI/UX suffers from critical visual bugs, fragmented layout structure, weak hierarchy, and missing production polish that make it feel dull and basic.

This document outlines:
1. **What is lacking** (defects, UX gaps, visual flaws, technical issues).
2. **How the app should be** (architecture, design language, page-by-page standard).
3. **Actionable implementation checklist** (tracked as we execute the redesign).

---

## 2. Current Issues & What Is Lacking

### Critical Bugs
- [x] **Broken Light Mode**: `src/app/globals.css` defines `[data-theme="light"] { --bg: #000000; }` with dark text `#0f172a`, rendering the entire page illegible in light mode.
- [x] **Broken Timeline Links**: `RecentTimeline.tsx` constructs URLs like `/${post.type}/${post.id}` (e.g., `/blog/<id>`) which 404 instead of routing to `/blogs/[slug]`, `/tutorials`, or `/case-studies`.
- [x] **Navbar Blank Flash**: `Navbar.tsx` returns `null` until client mount (`if (!mounted) return null;`), causing severe layout shift (CLS) and an invisible header on SSR.
- [x] **Missing Root Metadata**: `src/app/layout.tsx` has no Next.js `metadata` export (no title, description, or social/OG tags).
- [x] **Tailwind v3 Directives with v4**: `globals.css` uses `@tailwind base/components/utilities` while the project uses Tailwind CSS v4.

### Visual & Design Deficiencies
- [x] **Double-Stacked Hero**: `page.tsx` renders an aggressive 2.5s auto-sliding `HeroSlider` directly above `HomeSplitHero` and *another* `hero-grid`, creating three competing hero blocks with no clear value proposition or CTA.
- [x] **Weak Visual Hierarchy & Typography**: Headings lack tight tracking, scale contrast, and eyebrow/badge structure. Monospace technical metadata is underused.
- [x] **Flat, Generic Cards**: Cards lack subtle glass depth, hairline border luminance, hover elevation, and clear metadata badges.
- [x] **No Mobile Navigation**: `Navbar.tsx` has no responsive mobile drawer/hamburger menu for small screens.
- [x] **Minimalist Footer**: `Footer.tsx` only contains two plain text lines with no site links, brand summary, or contact channels.
- [x] **Placeholder Contact Info**: Contact page displays `Phone: xxxxxx` instead of a clean, professional layout.
- [x] **Missing Empty States**: Blogs and Case Studies pages show blank space if Supabase returns no records or is unreachable.

---

## 3. Target Standard — How Pacific Bots Should Be

### Brand Aesthetic: *Precision Robotics Lab*
- **Tone**: Calm, engineered, authoritative, high-trust (inspired by modern deep-tech labs like Boston Dynamics, Figure, Linear, and Vercel).
- **Color System**:
  - **Dark Mode (Default)**: Deep obsidian canvas (`#060913`), elevated slate surfaces (`#0d1323`), crisp hairline borders (`rgba(255,255,255,0.08)`), high-contrast off-white ink (`#f1f5f9`), muted steel (`#94a3b8`), electric cyan-blue primary accent (`#38bdf8`), refined cobalt secondary (`#6366f1`).
  - **Light Mode**: Clean architectural alabaster (`#f8fafc`), pure white elevated cards (`#ffffff`), subtle slate borders (`rgba(15,23,42,0.09)`), deep ink (`#0f172a`), crisp blue accent (`#0284c7`).
- **Typography**: `Space Grotesk` (display/headings, tight negative tracking), `Inter` (clean body copy), `IBM Plex Mono` (technical eyebrows, dates, indices, specs).
- **Motion & Depth**: Smooth `framer-motion` entrances, subtle ambient radial gradients, glassmorphic sticky header with backdrop blur, micro-interactions on cards and buttons.

### Page-by-Page Blueprint
1. **Homepage (`/`)**
   - **Unified Hero**: Single commanding split hero with status badge (`LAB ONLINE · RESEARCH & SYSTEMS`), bold headline, concise positioning, dual CTAs (`Explore Research` + `Start a Conversation`), key lab metrics strip, and the live interactive 3D `LabScene` robot stage.
   - **Core Pillars / Capabilities**: 3-column architectural grid showcasing Autonomous Systems, Applied AI Workflows, and Robotics Education.
   - **Interactive Platform Preview**: Showcase section pairing the secondary 3D robot stage (`robot-02.glb`) with Pacific Bots' engineering methodology and technical stack tags.
   - **Visual Lab Gallery**: Curated asymmetric photography strip using existing `/tech-01.jpg`–`/tech-06.jpg` assets with subtle captions.
   - **Recent Updates Timeline**: Fixed, cleanly designed vertical/alternating timeline pulling live Supabase posts with proper routing and graceful fallback cards when empty.
   - **Closing CTA Band**: High-contrast invitation to explore tutorials, read research, or contact the lab.
2. **Navbar & Footer**
   - Sticky glassmorphic navbar with instant SSR render, active pill indicator, theme toggle, auth action, and responsive mobile drawer.
   - Structured 4-column footer with brand bio, Navigation, Resources, and Connect links.
3. **Blogs (`/blogs`)**
   - Clean editorial header, responsive 3-column card grid with category/date metadata, reading cue, and polished empty state.
4. **Tutorials (`/tutorials`)**
   - Video-first theater layout with 16:9 rounded frames, clear titles, descriptions, and empty state.
5. **Case Studies (`/case-studies`)**
   - Showcase cards with cover images, subtle hover zoom, summary, and external document CTA + empty state.
6. **About (`/about`)**
   - Editorial lab story, alternating philosophy/build sections with framed imagery, full-width visual strip, and elevated Core Values cards.
7. **Contact (`/contact`)**
   - Clean two-column layout with verified channels (Email, Instagram, Lab Status—removing `xxxxxx` placeholder), crisp glass form card, inline error/success states (replacing `alert()`).
8. **Auth (`/auth`)**
   - Refined glass card with brand mark, mode switcher, clear inputs, and accessible feedback.

---

## 4. Implementation Checklist

- [x] Audit repository structure, styles, routes, and bugs
- [x] Write `REDESIGN_AUDIT.md` blueprint and checklist
- [ ] Upgrade `src/app/layout.tsx` with SEO metadata and smooth scroll
- [ ] Rebuild `src/app/globals.css` with unified design tokens, fixed light mode, and clean base rules
- [ ] Upgrade `src/styles/site.css` & `src/styles/components.css` for the complete modern design system
- [ ] Redesign `Navbar.tsx` (SSR-safe, glassmorphic, mobile menu) and `Footer.tsx` (multi-column)
- [ ] Redesign Homepage (`page.tsx`, `HomeSplitHero.tsx`, `RecentTimeline.tsx`) with unified premium hero, pillars, gallery, fixed timeline, and CTA
- [ ] Upgrade `about/page.tsx` & `src/styles/about.css`
- [ ] Upgrade `contact/page.tsx` & `src/styles/contact.css` (remove placeholder phone, inline feedback)
- [ ] Upgrade `blogs/page.tsx`, `case-studies/page.tsx`, and `tutorials/page.tsx` with polished cards and empty states
- [ ] Verify production build (`npm run build`) with zero TypeScript/lint errors
