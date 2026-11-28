# Design System Specification
## Minimalist Dark Developer Portfolio — Shivam Verma

**Version:** 1.0  
**Phase:** Phase 0 (Planning & Architecture)  
**File Location:** `docs/DESIGN_SYSTEM.md`  

---

## 1. Visual Design Philosophy & Direction

The portfolio follows a **refined, technical dark-mode aesthetic** designed to convey engineering maturity, deliberate craftsmanship, and immediate clarity. 

It intentionally avoids the clichés of generic AI-generated developer sites:
- **No** chaotic purple/magenta neon radial blurs.
- **No** floating canvas particle animations that drain laptop batteries.
- **No** fake command-line terminals outputting pre-scripted typing animations.
- **No** arbitrary percentage proficiency meters (e.g., "React: 92%").
- **No** unverified counter animations (e.g., "10,000+ cups of coffee").

Instead, the UI relies on **crisp typography, generous whitespace, subtle layered surfaces, razor-sharp 1px borders, and purposeful micro-interactions**.

---

## 2. Color System & Design Tokens

The palette is strictly anchored on neutral darks with a single, highly legible cool accent blue (`#93B4FF`).

### 2.1 Core Palette Tokens

| Token Name | Hex Code | Tailwind Utility Class | Usage Description |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#101114` | `bg-bg-canvas` / `bg-[#101114]` | Primary page background; deep charcoal neutral with slight cool bias. |
| **Surface Secondary** | `#191B20` | `bg-surface-secondary` / `bg-[#191B20]` | Card background, navigation pill, modal base, code container blocks. |
| **Surface Elevated** | `#22252C` | `bg-surface-elevated` / `bg-[#22252C]` | Hover state for interactive cards, dropdown menus, active item state. |
| **Border Subtle** | `#262930` | `border-border-subtle` / `border-[#262930]` | 1px border lines dividing sections, cards, and navigation boundaries. |
| **Border Focus / Hover**| `#383D48` | `border-[#383D48]` | Subtle brightening of borders on cursor hover or focus. |
| **Text Primary** | `#F5F5F5` | `text-text-primary` / `text-[#F5F5F5]` | Headings, titles, active navigation links, emphasized metrics. |
| **Text Secondary** | `#A1A1AA` | `text-text-secondary` / `text-[#A1A1AA]` | Body text, descriptions, date metadata, supporting paragraphs. |
| **Text Muted** | `#71717A` | `text-text-muted` / `text-[#71717A]` | Footnotes, tag labels, disabled states, copyright notice. |
| **Accent Blue** | `#93B4FF` | `text-accent-blue` / `text-[#93B4FF]` | Primary call-to-action buttons, link hovers, active pill highlights. |
| **Accent Glow / Fill** | `rgba(147, 180, 255, 0.12)`| `bg-accent-blue/10` | Skill badge backgrounds, live status indicator tint, active tab fill. |
| **Focus Ring Accent** | `#93B4FF` | `ring-[#93B4FF]` | Keyboard accessible visible focus outline rings. |

---

## 3. Typography Scale & Hierarchy

The typography uses modern geometric/neo-grotesque sans-serif fonts: **Inter** or **Geist Sans**, with **JetBrains Mono** or standard monospace for code snippets and technical identifiers.

### 3.1 Type Scale

| Role | Size (Desktop / Mobile) | Weight | Line Height | Tracking | Tailwind Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Title (H1)** | 48px / 36px | Bold (700) | 1.15 | -0.025em | `text-4xl sm:text-5xl font-bold tracking-tight` |
| **Section Title (H2)**| 30px / 24px | Semibold (600) | 1.25 | -0.02em | `text-2xl sm:text-3xl font-semibold tracking-tight` |
| **Card Title (H3)** | 20px / 18px | Semibold (600) | 1.35 | -0.01em | `text-lg sm:text-xl font-semibold` |
| **Section Label** | 12px / 12px | Medium (500) | 1.0 | +0.05em | `text-xs uppercase tracking-wider font-mono text-[#93B4FF]` |
| **Lead Paragraph** | 18px / 16px | Normal (400) | 1.6 | normal | `text-base sm:text-lg text-[#A1A1AA] leading-relaxed` |
| **Body Standard** | 15px / 14px | Normal (400) | 1.6 | normal | `text-sm sm:text-base text-[#A1A1AA] leading-normal` |
| **Badge / Caption** | 13px / 12px | Medium (500) | 1.2 | normal | `text-xs font-medium` |
| **Code / Identifier**| 13px / 12px | Regular (400) | 1.4 | normal | `font-mono text-xs sm:text-sm` |

### 3.2 Typography Rules
- **Line Length Constraints:** Paragraph blocks are clamped to a maximum width of `65ch` to guarantee comfortable readability.
- **Restrained Uppercase:** Uppercase styling is strictly reserved for small category kickers (e.g., `// FEATURED PROJECTS`, `// AMDOX TECHNOLOGIES`) and never for full headings.

---

## 4. Spacing, Grid & Layout Foundation

### 4.1 Layout Container
- **Max Container Width:** Centered container clamped at `max-w-5xl` (1024px) or `max-w-6xl` (1152px) for optimal scanability without excessive horizontal eye travel.
- **Horizontal Padding:**
  - Mobile: `px-5` (20px)
  - Tablet / Desktop: `px-8` (32px) or `px-12` (48px)
- **Vertical Section Spacing:** Consistent rhythm of `py-16 sm:py-24` between major content sections.

### 4.2 Spacing System (8pt Grid with 4pt Half-Steps)
- `4px` (`space-1`): Micro-gaps between icons and badge text.
- `8px` (`space-2`): Tag padding, compact button padding.
- `12px` (`space-3`): Standard badge padding, input field padding.
- `16px` (`space-4`): Card internal padding on mobile, standard grid gap.
- `24px` (`space-6`): Card internal padding on desktop, section header margin.
- `32px` (`space-8`): Column gaps in multi-card grids.
- `64px` / `96px` (`space-16` / `space-24`): Inter-section separation.

---

## 5. Component Style Conventions

### 5.1 Buttons & Interactive Actions

```html
<!-- Primary Action Button (e.g., View Projects) -->
<button class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5F5F5] text-[#101114] font-medium text-sm hover:bg-white hover:shadow-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101114]">
  <span>View Projects</span>
  <ArrowDown class="w-4 h-4" />
</button>

<!-- Secondary Action Button (e.g., Download Resume, GitHub) -->
<a class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#191B20] text-[#F5F5F5] border border-[#262930] hover:border-[#383D48] hover:bg-[#22252C] font-medium text-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]">
  <FileText class="w-4 h-4 text-[#93B4FF]" />
  <span>Download Resume</span>
</a>

<!-- Text / Link Button -->
<a class="inline-flex items-center gap-1.5 text-sm font-medium text-[#93B4FF] hover:text-[#B6CDFF] transition-colors group">
  <span>Read Case Study</span>
  <ArrowRight class="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150" />
</a>
```

### 5.2 Cards (Projects, Experience, Achievements)
- **Base Style:** `bg-[#191B20] border border-[#262930] rounded-xl p-6 sm:p-7 relative transition-all duration-200`
- **Hover State:** `hover:border-[#383D48] hover:bg-[#1E2127] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20`
- **Focus State:** `focus-within:ring-2 focus-within:ring-[#93B4FF]`

### 5.3 Badges & Technology Tags
- **Base Style:** `inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#101114] text-[#A1A1AA] border border-[#262930]`
- **Accent Badge (e.g., "Internship", "Llama 3"):** `bg-[#93B4FF]/10 text-[#93B4FF] border border-[#93B4FF]/20`

### 5.4 Navigation Bar (Sticky Glassmorphic Header)
- **Background:** `bg-[#101114]/80 backdrop-blur-md border-b border-[#262930]`
- **Z-Index:** `z-50`
- **Height:** `h-16` (64px)

---

## 6. Animation & Motion Guidelines

Animations must be restrained, high-performance, and non-blocking:
1. **Timing & Curves:** Standard micro-interactions use `150ms` to `200ms` with ease-out curves (`cubic-bezier(0.16, 1, 0.3, 1)`).
2. **Page Load Transitions:** Gentle fade-in and upward slide (`y: 12px -> 0px`, `opacity: 0 -> 1`) across hero and section reveals.
3. **Respect Reduced Motion:** Strictly enforce `@media (prefers-reduced-motion: reduce)`:
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, ::before, ::after {
       animation-duration: 0.01ms !important;
       animation-iteration-count: 1 !important;
       transition-duration: 0.01ms !important;
       scroll-behavior: auto !important;
     }
   }
   ```
4. **No Layout Shifts:** Animations must animate `transform` and `opacity` only, preventing reflows and layout recalculations.

---

## 7. Responsive Breakpoints

| Breakpoint | Minimum Width | Typical Target Devices | Layout Adaptations |
| :--- | :--- | :--- | :--- |
| **`base` (Mobile)** | `0px` | Smart phones (iPhone, Android) | Single column layout, collapsed hamburger nav, stacked buttons. |
| **`sm`** | `640px` | Large phones, small tablets | 2-column skills grid, horizontal hero CTAs. |
| **`md`** | `768px` | Tablets portrait | Standard 2-column project cards, visible desktop navigation links. |
| **`lg`** | `1024px` | Laptops / Desktop | Full desktop layout, 3-column skill/achievement grids, case-study split view. |
| **`xl`** | `1280px` | Large desktop monitors | Max-width clamped container, generous side margins. |

---

## 8. Accessibility Requirements & Checkpoints

- **Color Contrast:** All body text (`#A1A1AA` on `#101114` and `#191B20`) achieves a contrast ratio >= 6.8:1, well above the WCAG AA minimum of 4.5:1. Primary text (`#F5F5F5`) achieves a contrast ratio of 16.5:1.
- **Visible Keyboard Focus:** Every interactive element provides a distinct 2px ring using `#93B4FF` with an offset to guarantee visibility in dark mode.
- **Semantic HTML:** Correct HTML5 tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<dialog>`) used instead of generic `<div>` soup.
- **Meaningful Alternative Text:** All project screenshots and diagrams contain descriptive `alt` text explaining what the visual portrays.
