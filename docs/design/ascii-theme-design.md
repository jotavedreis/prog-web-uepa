# ASCII Art Inspired Black/Purple Theme Design

## Intent & Why

Transform the existing UEPA Web Programming hub and its subpages into a cohesive, visually striking site with a black/purple color palette inspired by ASCII art aesthetics. The design should feel like a terminal/hacker aesthetic with modern polish — reminiscent of the reference portfolio's pixel/retro gaming vibe but with our own distinct identity.

## Goals

1. **Unified visual language** across hub (index.html), prog-web-1 (index.html, portfolio, experience, contact), and Segunda-Parte
2. **Black/purple color palette** with ASCII art decorative elements
3. **Terminal/hacker aesthetic** — monospace fonts, ASCII decorations, scanlines, glitch effects
4. **Interactive ASCII art elements** — campfire animation, potential blackhole/starfield
5. **Respect accessibility** — reduced motion, proper contrast, semantic HTML
6. **Maintain existing functionality** — navigation, forms, all current features work

## Non-Goals

- Complete rewrite of HTML structure (reuse existing semantic markup)
- Adding complex WebGL shaders (keep it CSS/Canvas-based ASCII)
- Changing the information architecture or content

## Anti-Goals

- Generic "dark mode" SaaS look
- Over-animated UI that feels sluggish
- Inaccessible color contrasts
- Breaking existing navigation or page structure

## Constraints

- Must work with existing HTML structure and class names where possible
- Must support all existing pages (hub, prog-web-1 pages, Segunda-Parte)
- Fonts: IBM Plex family currently used; consider adding pixel/retro font for display
- Existing ASCII blackhole canvas already in hub — enhance it
- Reference portfolio uses Press Start 2P, VT323, Pixelify Sans — we can draw inspiration

## Approaches Considered

### Approach 1: Full Retro/Pixel Aesthetic (Reference Portfolio Style)
- **Pros**: Matches reference closely, strong identity, fun
- **Cons**: May feel too "game-like" for academic portfolio, accessibility concerns with pixel fonts

### Approach 2: Terminal/Hacker ASCII Aesthetic (Recommended)
- **Pros**: Professional yet distinctive, monospace readability, ASCII art fits naturally, works well with code/tech content
- **Cons**: Can feel cold if not warmed up with purple accents

### Approach 3: Minimal Dark with Subtle ASCII Accents
- **Pros**: Safe, clean, professional
- **Cons**: Doesn't fully deliver on "ASCII art inspired" request

**Decision**: Approach 2 — Terminal/Hacker ASCII Aesthetic with purple accent system. This gives us the distinctive ASCII art identity requested while maintaining professional credibility for an academic portfolio.

## Design Tokens

### Color Palette

```css
:root {
  /* Base blacks */
  --bg-deep:       #050508;    /* Deepest background */
  --bg-base:       #0A0A12;    /* Main background */
  --bg-elevated:   #11111A;    /* Cards, panels */
  --bg-hover:      #1A1A2E;    /* Hover states */

  /* Purple accent system */
  --purple-900:    #1A0A2E;    /* Deep purple tint */
  --purple-700:    #2D1B4E;    /* Medium purple */
  --purple-500:    #7B3FE4;    /* Primary accent */
  --purple-400:    #9B6BFF;    /* Bright purple */
  --purple-300:    #C4A3FF;    /* Light purple */
  --purple-200:    #E8DBFF;    /* Very light purple */
  --purple-100:    #F3EDFF;    /* Tint */

  /* Functional */
  --fg-primary:    #E8E8F0;    /* Primary text */
  --fg-secondary:  #A0A0B8;    /* Secondary text */
  --fg-muted:      #6B6B8A;    /* Muted text */
  --fg-inverse:    #0A0A12;    /* On purple */

  /* Borders */
  --border-subtle: #1E1E2E;
  --border-default: #2A2A3E;
  --border-strong: #3A3A5E;
  --border-accent: #7B3FE4;

  /* Glow/shadow */
  --glow-purple:   rgba(123, 63, 228, 0.4);
  --glow-purple-strong: rgba(123, 63, 228, 0.6);
}
```

### Typography

- **Display/Headers**: `'JetBrains Mono', 'IBM Plex Mono', monospace` — technical, monospace, ASCII-friendly
- **UI/Body**: `'IBM Plex Sans', system-ui, sans-serif` — readable, pairs well with mono
- **ASCII Art/Decorative**: `'VT323', 'Press Start 2P', monospace` — for special ASCII elements

### Spacing & Layout

- Base unit: 4px (unchanged)
- Max width: 1080px (unchanged)
- Container padding: 24px mobile, 32px desktop

### Border Radius

- Subtle: 4px
- Default: 8px
- Cards: 12px
- Full: 9999px

### Shadows

- Subtle: `0 2px 8px rgba(0,0,0,0.3)`
- Default: `0 8px 24px rgba(0,0,0,0.4)`
- Elevated: `0 16px 48px rgba(0,0,0,0.5)`
- Glow: `0 0 32px var(--glow-purple)`

### Transitions

- Fast: 120ms ease-out
- Default: 180ms ease-out
- Slow: 300ms ease-out
- Spring: `cubic-bezier(0.34, 1.56, 0.64, 1)`

## Component Design

### 1. Navigation Bar
- Fixed/sticky, semi-transparent dark background with backdrop blur
- Purple accent border-bottom
- Logo: ASCII-style `< JOTAVE.WEB >` or similar
- Links: Monospace, subtle hover with purple glow
- Mobile: Hamburger with slide-down panel

### 2. Hero Section (Hub)
- Full viewport height (minus nav)
- ASCII campfire animation (from ascii-magic.com) as centerpiece
- Large monospace title with purple gradient
- Subtle scanline overlay
- Scroll indicator with ASCII arrow

### 3. Course Cards
- Dark elevated background
- Purple top border accent (3px)
- Hover: lift + purple glow shadow
- Number labels in monospace with purple
- Arrow icon on hover

### 4. Content Blocks / Cards
- Dark elevated background
- Subtle border
- Hover: border-color purple, subtle lift
- Section labels in monospace, purple

### 5. Forms
- Dark inputs with purple focus ring
- Labels in monospace
- Submit button: purple gradient, glow on hover

### 6. Footer
- Minimal, monospace
- Purple top border
- Copyright + links

### 7. ASCII Decorative Elements
- Campfire animation (hero)
- Corner brackets `╭────╮` on cards
- Scanline overlay (subtle)
- Glitch text effect on main title (subtle, reduced-motion respecting)

## Page-Specific Adaptations

### Hub (index.html)
- Hero with ASCII campfire
- Two course cards (Prog Web I active, Prog Web II coming soon)
- Minimal footer

### Prog Web I Index
- Profile header with avatar
- Welcome section
- Info grid (2 cards)
- Quick links navigation

### Portfolio Page
- Profile card with avatar
- Music embed section
- Videos table

### Experience Page
- About section
- Education list
- Professional experience list

### Contact Page
- Contact info list
- Mailto form

### Segunda-Parte
- Will adapt when we see structure

## Animation Strategy

Following the `animate` skill gates:

1. **Hero entrance**: Staggered fade/slide up (once per session) — *Delight tier*
2. **Card hover**: Lift + glow (180ms ease-out) — *Feedback tier*
3. **Button press**: Scale 0.97 (100ms) — *Feedback tier*
4. **ASCII campfire**: Continuous loop (CSS animation) — *Delight/Explanation*
5. **Scroll reveal**: Fade up on intersection (200ms) — *State indication*
6. **Nav mobile slide**: 250ms spring — *Spatial consistency*
7. **Form focus**: Border color transition (120ms) — *Feedback*

**Reduced motion**: All transform animations become opacity-only fades.

## Accessibility Checklist

- [ ] WCAG AA contrast on all text (purple on dark backgrounds verified)
- [ ] Focus visible on all interactive elements
- [ ] Reduced motion respected
- [ ] Semantic HTML maintained
- [ ] Skip links present
- [ ] ARIA labels on icon-only buttons
- [ ] Color not sole indicator of state

## Implementation Order

1. **tokens.css** — New color system, typography, base reset
2. **components.css** — Updated component styles with new theme
3. **hub.css** — Hub-specific hero, course cards
4. **nav.css** — Navigation updates
5. **prog-web-1/style/main.css** — Page-specific overrides
6. **prog-web-1/style/home.css** — Home page components
7. **prog-web-1/style/paginas.css** — Inner pages
8. **HTML updates** — Add ASCII campfire script, adjust classes where needed
9. **New ASCII animations** — Campfire, enhanced blackhole

## Risk Mitigation

- **Contrast issues**: Test all purple shades on dark backgrounds; adjust if needed
- **Font loading**: Use `font-display: swap` for Google Fonts
- **Performance**: ASCII canvas animations are lightweight; use `will-change` sparingly
- **Browser support**: CSS custom properties, backdrop-filter (graceful degradation)

---

*Design approved for implementation.*