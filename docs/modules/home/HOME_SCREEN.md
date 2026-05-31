<!--
Homepage UI Specification
Generated from HOME_SPEC.md, HOME_FLOW.md, and Screen Details.
Frontend-focused, responsive-first, production-level guidance.
-->
# Home Screen — UI Specification

Version: 1.0
Date: 2026-05-30

## Overview

This document defines the production-level UI specification for the Homepage (Home screen). It is frontend-focused and responsive-first: implementation details, component responsibilities, data contracts, interaction patterns, accessibility considerations, and visual/behavioral edge cases are included.

Design goals:
- Fast first paint and meaningful content above the fold.
- Progressive enhancement: render usable content for Guests and richer personalized content for Authenticated users.
- Accessibility (WCAG 2.1 AA) and keyboard-first interactions.

---

## Global UI Notes

- Breakpoints: mobile (≤ 640px), tablet (641–1024px), desktop (>1024px).
- Grid: 12-column flexible grid on desktop/tablet; single column stack on mobile.
- Spacing scale: 8px base; components use 8/16/24/32 spacing tokens.
- Typography tokens: display-lg, display-md, body-lg, body-md, caption.
- Colors & components: use the project's design system tokens (button-primary, text-input, card-elevated, link-color).
- Data fetching: use section-level fetches and skeleton loaders; prioritize the hero and search results for early hydration.

---

## Header

**UI purpose:** global branding, primary navigation, quick access to authentication and user menu.

**Components:**
- Logo (left) — clickable, navigates to Home.
- Global nav links (center/left on desktop): Home, Tutors, Courses, Job Board, About.
- Action area (right): Search icon (mobile), Notifications icon (authenticated), Login/Register buttons (guest) or Avatar menu (authenticated).
- Mobile hamburger that opens a slide-over navigation.

**Layout behavior:**
- Desktop: full-height header row with logo left, nav center, actions right; sticky at top when scrolling.
- Tablet: similar to desktop but reduced paddings.
- Mobile: compact header with logo, search icon, and hamburger; nav moved into slide-over.

**Responsive behavior:**
- Collapse center nav into hamburger at ≤ 768px.
- Avatar menu becomes an icon-only button when viewport < 900px.

**Loading states:** show compact skeletons for avatar and nav items; keep logo visible.

**Empty states:** N/A (header always renders minimal controls).

**API integration:** none for initial render; notifications icon queries `GET /api/notifications/unread-count` when authenticated.

**Interactions & button actions:**
- Logo click → navigate to `/` (replace state for same page).
- Login → navigate to `/auth/login`.
- Register → navigate to `/auth/register`.
- Avatar → open popover with Profile, Dashboard, Logout.
- Notifications → open notifications panel; click item navigates to related page.

**Navigation behavior:** keyboard focus order: Logo → Nav links → Search → Auth actions. Menu must support Arrow/Enter/Space and Escape to close.

**Accessibility:**
- Use semantic `<header>` and `<nav>` landmarks.
- Provide `aria-label` on the hamburger and search icons.
- Ensure color contrast for links and icon buttons meets WCAG AA.

---

## Navbar (Primary Navigation)

**UI purpose:** expose core product areas and surface role-specific quick links.

**Components:**
- Link list with active state indicator.
- Optional secondary row for contextual quick actions (e.g., View All Tutors, Bookings) when authenticated.

**Layout behavior:** horizontal list on desktop, collapsed vertical list in slide-over on mobile.

**Responsive behavior:**
- Desktop: 6–8 items shown; overflow into “More” menu if needed.
- Mobile: slide-over full-height with grouped links and account actions at bottom.

**Loading states:** text-line skeletons matching link heights.

**Empty states:** hide contextual quick actions if no auth data.

**API integration:** role check via client auth token; no API call required to render base nav.

**Interactions:** clicking a nav item routes to SPA route; SHIFT+Click opens new tab; keyboard accessible.

**Accessibility:** use `role="menu"` with `aria-current` for active link.

---

## Hero Section

**UI purpose:** primary value proposition, search entry point, and main CTAs to drive engagement.

**Components:**
- Background (image or gradient) with optional editorial overlay.
- Heading (display-lg), subheading (body-lg).
- Main search bar (text input + subject autocomplete + filters shortcut). 
- Primary CTA buttons: `Find a Tutor` (primary), `Register` (secondary for guests).
- Visual affordance (e.g., teacher illustration) on desktop.

**Layout behavior:**
- Desktop: hero splits into two columns — left: text + search; right: visual/illustration.
- Tablet: stacked but keep search prominent.
- Mobile: full-width stack: heading → search → CTAs → image (optional or hidden to save bandwidth).

**Responsive behavior:**
- Search input expands to full width on mobile; filters collapse into modal or chip row.
- Keep main CTA above-the-fold on mobile for primary goal conversion.

**Loading states:**
- Render heading immediately (client-side string constant).
- Use skeleton search input while search initialization completes.

**Empty states:**
- If featured content or hero image fails to load, show a neutral background and keep search fully functional.

**API integration:**
- Autocomplete/suggestions: `GET /api/taxonomy/subjects?q={query}` (debounced 250ms).
- Quick featured search triggers `GET /api/tutors?q={query}&featured=true` and navigates to `TutorList`.

**Interactions & button actions:**
- Typing in search shows suggestion list (Arrow keys to traverse, Enter to select).
- Pressing Enter in search navigates to `TutorList` with query params.
- `Find a Tutor` executes the search and navigates to `TutorList`.
- `Register` opens registration modal or navigates to `/auth/register` (configurable).

**Navigation behavior:** on selection, route to `/tutors?q=...` preserving filters in query string.

**Accessibility:**
- Search uses `<combobox>` pattern with ARIA attributes: `aria-autocomplete`, `aria-expanded`, `aria-activedescendant`.
- Inputs include `aria-label` and visible label.
- Keyboard: Tab into search → Arrow to choose suggestion → Enter to submit.

---

## Search Section (Inline / Advanced Search)

**UI purpose:** advanced discovery controls for tutor matching (subject, price range, availability, teaching method, location).

**Components:**
- Filter chips row, dropdowns, date range picker, price slider, location geosearch, `Search` and `Clear` buttons.

**Layout behavior:**
- Desktop: filters arranged inline in multi-column row; `Search` CTA fixed to right.
- Mobile: collapsed accordion; each filter opens full-screen modal or bottom sheet for selection.

**Responsive behavior:**
- Collapse multi-controls into a single `Filters` button that opens a modal on mobile.

**Loading states:**
- Individual filter controls show skeletons if awaiting options (e.g., subjects list).

**Empty states:**
- If no filter options are available, hide the control and show a tooltip: "Filter unavailable".

**API integration:**
- `GET /api/tutors` with query parameters for filtering and pagination.
- `GET /api/taxonomy/subjects`, `GET /api/locations/suggest?q=` for dynamic options.

**Interactions:**
- Applying filters updates query params and triggers navigation to `TutorList` (client-side) or updates inline previews (if present).
- Clear resets UI and query params.

**Accessibility:**
- Ensure each filter control has labels and keyboard operability; use ARIA roles for custom components.

---

## Featured Tutors Section

**UI purpose:** present curated tutors to encourage discovery and conversions.

**Components:**
- Card list (card-elevated) with tutor avatar, name, rating, subjects, short bio, price indicator, verification badge, `View Profile` and `Book Now` actions.
- Carousel on mobile (snap), grid on tablet/desktop.

**Layout behavior:**
- Desktop: 4-column grid (configurable), responsive gutter spacing.
- Tablet: 2-column grid.
- Mobile: horizontal swipe carousel or single-column stacked cards.

**Responsive behavior:**
- Use CSS grid with `auto-fill` and `minmax(220px, 1fr)` for fluid layouts; fallback to carousel for better UX on narrow devices.

**Loading states:**
- Section-level skeleton cards (avatar circle, lines for text) while fetching.

**Empty states:**
- If API returns empty list, present a friendly message: "No featured tutors available" and show CTA: `Search Tutors`.

**API integration:**
- `GET /api/tutors?featured=true&pageSize=4` (params: featured, pageSize, sort).

**Interactions & button actions:**
- `View Profile` → navigate to `/tutors/{id}`.
- `Book Now` → authenticated: open booking modal; guest: open login/register prompt and then return to booking.
- Card heart/favorite: toggles `POST /api/tutors/{id}/favorite` (requires auth) with inline optimistic UI.

**Navigation behavior:** clicking a card navigates to the tutor profile; ensure route prefetch for performance.

**Accessibility:**
- Cards must be reachable by keyboard and have meaningful `aria-label` describing tutor and primary action.

---

## Popular Courses Section

**UI purpose:** surface high-value courses to convert visitors and guide learning paths.

**Components:**
- Course cards with image, title, brief description, tutor/author, price, `View Course` button.

**Layout behavior:**
- Desktop: 3-column grid; Tablet: 2-column; Mobile: single-column cards.

**Responsive behavior:**
- Images use `srcset` and lazy-loading to save bandwidth on mobile.

**Loading states:**
- Skeleton tiles matching the grid while API is pending.

**Empty states:**
- Show placeholder panel: "No courses available" with CTA `Browse Tutors`.

**API integration:**
- `GET /api/courses?sort=popularity&pageSize=6`

**Interactions:**
- `View Course` navigates to `/courses/{id}`; clicking author navigates to tutor profile.

**Accessibility:**
- Images include `alt` text; card actions are buttons with descriptive labels.

---

## CTA Sections

**UI purpose:** multiple strategic CTAs to increase registrations, bookings, and tutor sign-ups.

**Components:**
- Full-width CTA banners (e.g., "Find your first tutor", "Become a Tutor") and in-line CTAs inside sections.

**Layout behavior:**
- CTAs can be full-width or container-aligned; on mobile stack CTAs vertically with generous touch targets (≥44px).

**Responsive behavior:**
- Use responsive typography and ensure buttons remain prominent on all sizes.

**Loading states:**
- CTAs are static; can show smaller skeleton text while theme tokens load.

**Empty states:** N/A

**API integration:**
- Tracking events: on click, send analytics event + optional `POST /api/marketing/cta-click`.

**Interactions:**
- Primary CTA: open relevant modal or navigate to target route.

**Accessibility:**
- Buttons have clear labels, focus rings, and are reachable via keyboard; ensure contrast.

---

## Footer

**UI purpose:** provide secondary navigation, legal links, contact information, and small-print.

**Components:**
- Columns: Links, Company, Resources, Social icons, Language selector, Newsletter signup.

**Layout behavior:**
- Desktop: multi-column layout; Mobile: stacked with accordions for each column.

**Responsive behavior:**
- Collapse columns into vertical list; language selector becomes a select control.

**Loading states:**
- Static content; but newsletter form shows inline loader on submit.

**Empty states:** hide non-critical sections if content is missing to avoid clutter.

**API integration:**
- Newsletter: `POST /api/newsletter/subscribe`.

**Interactions:**
- Links navigate to static pages; social links open external pages in new tabs.

**Accessibility:**
- Footer uses `<footer>` landmark, links contain descriptive text, and focus order includes footer links.

---

## Responsive Layout Notes (Site-wide)

- Prioritize hero and search above-the-fold on mobile; lazy-load below-the-fold list sections (Featured Tutors, Courses).
- Use `prefers-reduced-motion` to disable animations for users who opt out.
- Images: use `loading="lazy"` and `srcset` for responsive images; provide low-quality placeholders for LCP images.
- Touch targets: minimum 44x44px.

---

## Section-Level Loading & Empty States (Summary)

- Hero: immediate heading + skeleton for search.
- Search: input remains interactive; show inline spinner when fetching suggestions.
- Featured Tutors & Courses: skeleton card grid; if empty show friendly messaging + CTA.
- Personalized widgets: show placeholder card and a retry button when data fails.

---

## API Integration Summary

- `GET /api/tutors?featured=true&pageSize={n}` — Featured tutors.
- `GET /api/tutors?q={q}&filters...` — Search and TutorList.
- `GET /api/taxonomy/subjects?q=` — Autocomplete subjects.
- `POST /api/tutors/{id}/favorite` — Favorite toggle (auth).
- `GET /api/courses?sort=popularity&pageSize={n}` — Popular courses.
- `GET /api/notifications/unread-count` — Header badge (auth).

Error handling pattern: show per-section fallback UIs, surface toast alerts for global errors, and log non-fatal errors for diagnostics.

---

## Interactions & UX Patterns

- Optimistic UI for favorites and light interactions; reconcile on API failure.
- Debounced inputs (250–350ms) for autocomplete.
- Section-level retries with exponential backoff for user-initiated retries.

---

## Navigation & Routing

- Use SPA navigation (history.pushState) and preserve query strings for search/filter state.
- Prefetch routes for `TutorProfile` and `TutorList` on hover (desktop) and on viewport proximity for cards.

---

## Accessibility Checklist

- Landmarks: `header`, `main`, `nav`, `footer`.
- Keyboard navigation: all interactive elements reachable and operable.
- ARIA: combobox patterns for search suggestions, `aria-live` regions for toast messages.
- Contrast: meet WCAG AA for text and UI controls.
- Focus management: after navigation or modal open, set focus to logical element.
- Form labels: visible labels plus `aria-label` on icon-only buttons.

---

## Performance & Monitoring

- LCP target: hero heading and search within 2s on 3G/median.
- Use RUM metrics for First Contentful Paint, LCP, TTFB, and Time to Interactive; track API latencies for featured endpoints.

---

## Implementation Notes for Engineers

- Create modular React/Vue components: `HeroSearch`, `TutorCard`, `CourseCard`, `SectionSkeleton`.
- Use CSS-in-JS or design system tokens for consistent theming.
- Encapsulate API calls in a `homeService` with retry/timeout wrappers.

---

## Acceptance Criteria

- Hero and search render on first paint and function on mobile and desktop.
- Featured tutors and courses appear after API success; skeletons shown during load.
- All CTAs navigate to the correct routes and respect auth flows.
- Keyboard navigation and basic screen-reader semantics pass manual accessibility review.

---

End of spec.
