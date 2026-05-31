<!--
Reusable Homepage Components (React + TypeScript)
Derived from HOME_SCREEN.md and frontend architecture assumptions.
Provides component API, props, state behavior, responsive rules, accessibility, and API dependencies.
-->
# HOME_COMPONENTS.md

Version: 1.0
Date: 2026-05-30

Introduction
- Target: React + TypeScript (component-driven architecture).
- Guidelines: small, focused, well-typed components; prefer composition over inheritance; stateless/presentational components accept data via props; stateful/container components manage data fetching and side effects.

Notation
- `Props` = TypeScript interface for props.
- `State` = local UI state (hooks or component state).

---

## Header

Purpose
- Global branding, primary navigation, auth & notifications entrypoint.

Props
- `logo: { src: string; alt: string; href?: string }`
- `links: Array<{ key:string; label:string; href:string; visible?: boolean }>`
- `user?: { id:string; name:string; avatarUrl?:string; role?:string } | null`
- `onLogin(): void`, `onRegister(): void`, `onNavigate(href:string): void`

State behavior
- Stateless for presentation; top-level App or `HeaderContainer` supplies `user` and handlers.
- Local state: mobile menu open boolean, searchIconActive boolean, notificationPopoverOpen boolean.

Responsive behavior
- Desktop: full nav; Tablet: reduced padding; Mobile: hamburger toggles slide-over.

Reusable rules
- Keep header stateless; implement `HeaderContainer` for data.
- Expose slots: `leftSlot`, `centerSlot`, `rightSlot` for custom content.

Accessibility rules
- Use `<header>` and `<nav>` landmarks.
- Hamburger button: `aria-controls`, `aria-expanded`.
- Ensure focus trap in slide-over menu; restore focus on close.

API dependencies
- `GET /api/notifications/unread-count` (async, in `HeaderContainer`).

Loading behavior
- Render minimal header immediately; show skeleton badge for unread count while fetching.

Example TS types
```ts
interface HeaderProps {
  logo: { src: string; alt: string; href?: string };
  links: { key: string; label: string; href: string; visible?: boolean }[];
  user?: { id: string; name: string; avatarUrl?: string } | null;
  onLogin: () => void;
  onRegister: () => void;
  onNavigate: (href: string) => void;
}
```

---

## Navbar

Purpose
- Primary navigation list; optional contextual quick actions row.

Props
- `items: Array<{key:string;label:string;href:string;badge?:number}>`
- `activeKey?: string`

State behavior
- Local: overflow menu open, moreMenuIndex.

Responsive behavior
- Horizontal list on desktop; slide-over or accordion on mobile.

Reusable rules
- Implement as headless component exposing render props for link rendering.

Accessibility rules
- Use `role="menubar"`, each item `role="menuitem"`.

API dependencies
- None.

Loading behavior
- Text-line skeletons for links if nav meta is loading.

---

## HeroBanner

Purpose
- Display value prop, primary search input, and main CTAs.

Props
- `title: string`, `subtitle?: string`, `illustration?: {src:string;alt:string}`, `onSearch(query, filters): void`, `ctaPrimary: {label:string;onClick():void}`, `ctaSecondary?: {label:string;onClick():void}`

State behavior
- Internal: search input value, suggestion list open, focusedSuggestionId.
- Controlled: allow parent to control search value via `value` prop if needed.

Responsive behavior
- Two-column layout on desktop; stacked on mobile with illustration optionally hidden.

Reusable rules
- Keep search logic in `SearchBar` component; `HeroBanner` composes `SearchBar`.

Accessibility rules
- Heading hierarchy: `h1` for title; search uses ARIA combobox semantics.

API dependencies
- `GET /api/taxonomy/subjects?q=` for autocomplete (debounced).

Loading behavior
- Show skeleton for search while initializing; use progressive reveal for illustration.

TS types
```ts
interface HeroBannerProps {
  title: string;
  subtitle?: string;
  illustration?: { src: string; alt: string };
  onSearch: (q: string, filters?: Record<string, any>) => void;
  ctaPrimary: { label: string; onClick: () => void };
  ctaSecondary?: { label: string; onClick: () => void };
}
```

---

## SearchBar

Purpose
- Centralized search input with autocomplete, filters shortcut, and submit behavior.

Props
- `value?: string`, `onChange?: (v:string)=>void`, `onSubmit: (q, filters)=>void`, `placeHolder?: string`, `filters?: Record<string,any>`

State behavior
- Local: inputValue, isLoadingSuggestions, suggestions[], highlightedIndex, isFiltersOpen.

Responsive behavior
- Full-width on mobile; inline with filters and actions on desktop.

Reusable rules
- Pure presentation + hooks: export `useSearchSuggestions` hook to encapsulate debounce and API calls.

Accessibility rules
- Implement ARIA combobox pattern: input `role="combobox"`, list `role="listbox"`, options `role="option"`.
- Announce suggestion count via `aria-live` polite region.

API dependencies
- `GET /api/taxonomy/subjects?q=` for suggestions.

Loading behavior
- Show spinner inside input when fetching suggestions; show skeleton dropdown placeholders.

TS hooks
```ts
function useSearchSuggestions(query: string) {
  // returns { suggestions, loading, error }
}
```

---

## TutorCard

Purpose
- Reusable card for tutor brief (used in Featured Tutors and lists).

Props
- `tutor: { id:string; name:string; avatarUrl?:string; rating?:number; subjects:string[]; price?:string; verified?:boolean }`
- `onViewProfile(id)`, `onBook(id)`, `onToggleFavorite(id)`

State behavior
- Local: isFavorited (optimistic), isBookingModalOpen.

Responsive behavior
- Grid card on desktop; swipeable carousel item on mobile.

Reusable rules
- Stateless visual subcomponent `TutorCardBody` for reuse inside lists and carousels.

Accessibility rules
- Card clickable region must be a button or link with descriptive label; favorite button has `aria-pressed`.

API dependencies
- `POST /api/tutors/{id}/favorite` (toggle), `GET /api/tutors/{id}` (prefetch on hover).

Loading behavior
- Show `TutorCardSkeleton` when data is loading.

TS props
```ts
interface TutorCardProps { tutor: Tutor; onViewProfile: (id:string)=>void; onBook: (id:string)=>void; }
```

---

## CourseCard

Purpose
- Present course summary (title, tutor, price) with CTA to view/purchase.

Props
- `course: { id:string; title:string; image?:string; tutorId?:string; price?:string; excerpt?:string }`
- `onViewCourse(id)`, `onAuthorClick(tutorId)`

State behavior
- Largely stateless; local: imageLoaded boolean.

Responsive behavior
- Multi-column grid on desktop; stacked on mobile with image above text.

Reusable rules
- Accept `renderFooter` prop to inject custom actions (e.g., Add to Cart, Enroll).

Accessibility rules
- Images have `alt`; buttons have descriptive labels.

API dependencies
- `GET /api/courses/{id}` on navigation.

Loading behavior
- `CourseCardSkeleton` shows image and text placeholders.

---

## CategoryCard

Purpose
- Small card representing a subject/category used in discovery and faceted navigation.

Props
- `category: { id:string; name:string; icon?:string; count?:number }`, `onSelect(id)`

State behavior
- Stateless; active state controlled by parent (selected categories list).

Responsive behavior
- Fixed-size pill/grid on desktop; full-width stack on mobile.

Reusable rules
- Support `size` prop: `sm | md | lg` for different contexts.

Accessibility rules
- Use `role="button"` if not a native button; include `aria-pressed` when toggleable.

API dependencies
- None (purely navigational), parent handles filtering API calls.

Loading behavior
- Show shimmer placeholder when categories are loading.

---

## CTASection

Purpose
- Reusable full-width or container-bound CTA band promoting conversion.

Props
- `title`, `subtitle?`, `primary: {label:string;onClick:()=>void}`, `secondary?: {label:string;onClick:()=>void}`, `variant?: 'full'|'container'`

State behavior
- Stateless; parent provides handlers and analytics hooks.

Responsive behavior
- Stack content vertically on mobile; horizontal layout on desktop.

Reusable rules
- Keep visual styles tokenized; support `theme` prop for inverse/primary styles.

Accessibility rules
- Primary button must be reachable and have visible focus state; content headings use proper semantics.

API dependencies
- Optional analytics `POST /api/marketing/cta-click` on click (handled by parent analytics layer).

Loading behavior
- Minimal; show text skeleton if required.

---

## Footer (component)

Purpose
- Reusable footer with columns, social links and newsletter.

Props
- `links: Record<string, {label:string;href:string}[]>`, `onSubscribe(email)`

State behavior
- Local: newsletterEmail, submitting boolean, success state.

Responsive behavior
- Multi-column desktop; accordions on mobile for each link group.

Reusable rules
- Footer should be implemented as a single component composed of smaller column subcomponents.

Accessibility rules
- Use `<footer>`; newsletter form must have label and proper validation messaging via `aria-live`.

API dependencies
- `POST /api/newsletter/subscribe`.

Loading behavior
- Inline loader for newsletter submit; links render immediately.

---

## SectionTitle

Purpose
- Small, reusable heading component for sections with optional action (View All).

Props
- `title: string`, `subtitle?: string`, `action?: {label:string;onClick:()=>void}`, `size?: 'md'|'lg'`

State behavior
- Stateless.

Responsive behavior
- Typography scales with breakpoints.

Reusable rules
- Always accept a `className` to allow contextual spacing control.

Accessibility rules
- Use appropriate heading level passed via `as` prop (e.g., `h2`), not hard-coded to preserve document outline.

API dependencies
- None.

Loading behavior
- Render text skeleton if needed.

---

## LoadingSkeleton

Purpose
- Collection of skeleton primitives for hero, cards, lists and small controls.

Props
- `variant: 'hero'|'tutorCard'|'courseCard'|'list'|'inline'`, `count?:number`

State behavior
- Stateless; presentational only.

Responsive behavior
- Adjusts shape/size based on breakpoint tokens.

Reusable rules
- Export atomic primitives (`SkeletonBlock`, `SkeletonCircle`, `SkeletonText`) and composite skeletons.

Accessibility rules
- Use `aria-hidden="true"` for skeletons; ensure screen readers announce loading status via separate `aria-live` region.

API dependencies
- None.

Loading behavior
- Instant render; visible during data fetch cycles.

---

## Implementation Patterns & Notes

- Composition: prefer composing smaller presentational components (e.g., `TutorCardBody`, `TutorCardActions`) so tests and variants are easier.
- Hooks: create hooks for cross-cutting concerns: `useAuth`, `useFetch`, `usePrefetchRoute`, `useDebouncedValue`.
- Error Handling: wrap data-fetching containers with `ErrorBoundary` and show per-section fallback UI with retry.
- Types: centralize domain types in `/src/types/domain.ts` (e.g., `Tutor`, `Course`, `Category`).

---

End of HOME_COMPONENTS.md
