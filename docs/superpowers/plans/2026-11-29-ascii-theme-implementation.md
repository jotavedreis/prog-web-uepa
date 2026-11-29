# ASCII Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the UEPA Web Programming hub and all subpages to a cohesive black/purple ASCII art-inspired terminal/hacker aesthetic while maintaining all existing functionality.

**Architecture:** Incremental CSS token replacement followed by component restyling. We replace the design token system in `tokens.css` with the new purple/black palette, then update each component file to use the new tokens. HTML changes are minimal — only adding the ASCII campfire script and adjusting a few classes.

**Tech Stack:** Vanilla CSS (custom properties), HTML5, existing ASCII canvas animation, new ascii-magic.com campfire integration.

**Spec:** `docs/design/ascii-theme-design.md`

## Global Constraints

- All color values from spec must be used verbatim
- Existing HTML structure and class names preserved where possible
- IBM Plex font stack maintained for body; JetBrains Mono added for display
- Reduced motion respected on all animations
- WCAG AA contrast maintained
- All existing pages functional: hub, prog-web-1 (index, portfolio, experience, contact), Segunda-Parte

## Review Focus

1. **Purple text on dark backgrounds** — Verify all purple shades meet WCAG AA against --bg-base and --bg-elevated
2. **ASCII campfire visibility** — Ensure campfire animation renders and is visible on all screen sizes
3. **Navigation mobile breakpoint** — Hamburger menu works and panel slides correctly at 768px
4. **Form focus states** — Purple focus rings visible on dark inputs
5. **Existing blackhole canvas** — Still renders correctly with new color scheme

---

### Task 1: Update Design Tokens (tokens.css)

**Files:**
- Modify: `style/tokens.css` (full replacement of :root tokens and base styles)

**Interfaces:**
- Produces: All CSS custom properties consumed by every other stylesheet

- [ ] **Step 1: Backup current tokens.css**
```bash
cp style/tokens.css style/tokens.css.backup
```

- [ ] **Step 2: Replace :root token block with new purple/black palette**
Replace lines 5-107 with new token system from spec (colors, typography, spacing, radius, shadows, transitions, layout, z-index)

- [ ] **Step 3: Update base reset styles for dark theme**
- Body background: `var(--bg-base)`
- Body color: `var(--fg-primary)`
- Selection: purple accent
- Links: purple accent colors
- Code/pre: dark backgrounds with purple accents

- [ ] **Step 4: Update button base styles**
- Primary: purple gradient background
- Secondary: elevated bg with purple border
- Ghost: transparent with purple text
- Focus rings: purple

- [ ] **Step 5: Update card base styles**
- Background: `var(--bg-elevated)`
- Border: `var(--border-default)`
- Hover: border `var(--border-accent)` + glow shadow

- [ ] **Step 6: Update badge styles**
- Primary: purple background
- Secondary: elevated with purple text

- [ ] **Step 7: Verify token changes**
Open hub index.html in browser, verify no white backgrounds remain, purple accents visible

- [ ] **Step 8: Commit**
```bash
git add style/tokens.css
git commit -m "feat: replace design tokens with black/purple ASCII theme palette"
```

---

### Task 2: Update Navigation Component (nav.css)

**Files:**
- Modify: `style/nav.css`

**Interfaces:**
- Consumes: Updated tokens from Task 1
- Produces: Styled navigation used by all pages

- [ ] **Step 1: Update nav background and border**
- Background: `rgba(10, 10, 18, 0.95)` with backdrop blur
- Border bottom: `var(--border-accent)` (purple)

- [ ] **Step 2: Update brand/logo styling**
- Monospace font, purple accent color
- ASCII-style brackets: `< HUB >` or similar

- [ ] **Step 3: Update nav links**
- Font: monospace, `var(--fg-secondary)`
- Hover: `var(--purple-400)` with subtle glow
- Active: `var(--purple-300)` with purple background tint

- [ ] **Step 4: Update mobile toggle button**
- Dark background, purple icon color
- Panel: dark elevated background, purple border top

- [ ] **Step 5: Update breadcrumb component**
- Dark theme, purple separators

- [ ] **Step 6: Update page header component**
- Dark background, purple accent border

- [ ] **Step 7: Test navigation on all pages**
Verify hub, prog-web-1 index, portfolio, experience, contact, Segunda-Parte

- [ ] **Step 8: Commit**
```bash
git add style/nav.css
git commit -m "feat: restyle navigation with ASCII terminal aesthetic"
```

---

### Task 3: Update Shared Components (components.css)

**Files:**
- Modify: `style/components.css`

**Interfaces:**
- Consumes: Updated tokens from Task 1
- Produces: All shared components (hero, cards, forms, tables, etc.)

- [ ] **Step 1: Update hero section**
- Background: `var(--bg-base)` with subtle pattern
- Title: Monospace, purple gradient text
- Eyebrow: Monospace, `var(--purple-400)`
- Description: `var(--fg-secondary)`

- [ ] **Step 2: Update section headers**
- Eyebrow: Monospace, `var(--purple-400)`
- Title: Monospace, `var(--fg-primary)`

- [ ] **Step 3: Update course/discipline cards**
- Primary: `var(--bg-elevated)` with purple top border (3px)
- Secondary: `var(--bg-elevated)` with subtle border
- Hover: lift + `var(--glow-purple)` shadow
- Number labels: monospace, purple
- Arrow: purple on hover

- [ ] **Step 4: Update content blocks**
- Background: `var(--bg-elevated)`
- Border: `var(--border-default)`
- Label: monospace, purple

- [ ] **Step 5: Update quick links / caminhos**
- Background: `var(--bg-elevated)`
- Links: dark with purple hover
- Numbers: monospace, purple

- [ ] **Step 6: Update profile header**
- Dark background, purple accent border
- Name: monospace
- Meta items: monospace, purple border

- [ ] **Step 7: Update welcome/boas-vindas section**
- Dark card with purple top border
- Title: monospace, large
- Buttons: purple primary, ghost secondary

- [ ] **Step 8: Update info grid cards**
- Dark elevated, purple label
- Hover: purple border accent

- [ ] **Step 9: Update QR code, tables, forms, alerts**
- All dark theme with purple accents
- Form inputs: dark bg, purple focus ring
- Tables: dark header, purple accent

- [ ] **Step 10: Update footer**
- Dark background, purple top border
- Monospace text, `var(--fg-muted)`

- [ ] **Step 11: Test all components across pages**

- [ ] **Step 12: Commit**
```bash
git add style/components.css
git commit -m "feat: restyle all shared components with ASCII theme"
```

---

### Task 4: Update Hub-Specific Styles (hub.css)

**Files:**
- Modify: `style/hub.css`

**Interfaces:**
- Consumes: Updated tokens from Task 1, components from Task 3
- Produces: Hub page specific layout

- [ ] **Step 1: Update header/top bar**
- Minimal, dark, purple border bottom
- Brand: ASCII-style `< PROG.WEB >`

- [ ] **Step 2: Update hero section for ASCII campfire**
- Position relative for canvas overlay
- Hero content z-index above campfire
- Campfire container positioned decoratively

- [ ] **Step 3: Update disciplinas section**
- Course cards use updated component styles
- Grid layout preserved

- [ ] **Step 4: Update footer**
- Minimal, matches new footer style

- [ ] **Step 5: Verify ASCII blackhole canvas still works**
- Canvas background transparent
- ASCII characters render in purple/white

- [ ] **Step 6: Commit**
```bash
git add style/hub.css
git commit -m "feat: update hub page styles for ASCII theme"
```

---

### Task 5: Update Prog Web 1 Main Styles (prog-web-1/style/main.css)

**Files:**
- Modify: `prog-web-1/style/main.css`

**Interfaces:**
- Consumes: Updated tokens, nav, components
- Produces: Prog Web 1 index page layout

- [ ] **Step 1: Update profile header (cabecalho-perfil)**
- Dark card with purple accent
- Avatar: purple border glow
- Name: monospace large
- Meta: monospace, purple labels

- [ ] **Step 2: Update boas-vindas/welcome section**
- Uses updated welcome component style
- Buttons styled with new button system

- [ ] **Step 3: Update informacoes-iniciais/info-grid**
- Uses updated info-card component style

- [ ] **Step 4: Update caminhos/quick-links**
- Uses updated quick-link component style
- Highlight link (JS exercises): purple primary button style

- [ ] **Step 5: Test prog-web-1 index page**

- [ ] **Step 6: Commit**
```bash
git add prog-web-1/style/main.css
git commit -m "feat: update prog-web-1 main page with ASCII theme"
```

---

### Task 6: Update Prog Web 1 Page Styles (prog-web-1/style/paginas.css, home.css)

**Files:**
- Modify: `prog-web-1/style/paginas.css`
- Modify: `prog-web-1/style/home.css` (if exists and used)

**Interfaces:**
- Consumes: Updated tokens, components
- Produces: Portfolio, experience, contact page layouts

- [ ] **Step 1: Update page headers (portifolio-header, experiencia-header, contato-header)**
- Dark background, purple bottom border
- Title: monospace, large, purple accent

- [ ] **Step 2: Update page content blocks**
- Use updated content-block component style
- Portfolio: profile card, music embed, videos table
- Experience: content blocks with lists
- Contact: contact list, form

- [ ] **Step 3: Update contact form specifically**
- Dark inputs with purple focus rings
- Labels: monospace, purple
- Submit: purple primary button

- [ ] **Step 4: Update tables (videos table)**
- Dark header with purple text
- Rows: dark elevated, hover purple border

- [ ] **Step 5: Test all three pages**

- [ ] **Step 6: Commit**
```bash
git add prog-web-1/style/paginas.css prog-web-1/style/home.css
git commit -m "feat: update prog-web-1 inner pages with ASCII theme"
```

---

### Task 7: Add ASCII Campfire Integration & HTML Updates

**Files:**
- Modify: `index.html` (hub)
- Modify: `prog-web-1/index.html`
- Modify: `prog-web-1/pages/*.html` (4 files)
- Create: `public/js/ascii-campfire.js` (wrapper for ascii-magic)

**Interfaces:**
- Consumes: ascii-magic.com script
- Produces: Animated ASCII campfire in hero sections

- [ ] **Step 1: Create ascii-campfire.js wrapper**
- Load ascii-magic script
- Initialize campfire in designated containers
- Handle reduced motion (pause animation)

- [ ] **Step 2: Update hub index.html**
- Add `<script type="module" src="https://www.ascii-magic.com/ascii/ascii.js"></script>` in head
- Add `<ascii-art piece="campfire-under-stars" look="ascii"></ascii-art>` in hero
- Add campfire container styling

- [ ] **Step 3: Update prog-web-1 index.html**
- Add same script and campfire in welcome/hero area

- [ ] **Step 4: Update inner pages (optional subtle campfire)**
- Small campfire in page headers or footer

- [ ] **Step 5: Enhance existing ASCII blackhole (public/js/ascii-blackhole.js)**
- Update color ramp to purple/white theme
- Ensure it works with new dark background

- [ ] **Step 6: Test campfire renders on all pages**
- Verify ascii-magic loads correctly
- Check mobile rendering

- [ ] **Step 7: Commit**
```bash
git add index.html prog-web-1/index.html prog-web-1/pages/*.html public/js/ascii-campfire.js public/js/ascii-blackhole.js
git commit -m "feat: integrate ASCII campfire animation and update blackhole colors"
```

---

### Task 8: Update Segunda-Parte Styles

**Files:**
- Modify: `prog-web-1/Segunda-Parte/css/style.css`
- Modify: `prog-web-1/Segunda-Parte/css/base.css`
- Modify: `prog-web-1/Segunda-Parte/pages/**/*.css`

**Interfaces:**
- Consumes: Updated tokens (if linked) or standalone
- Produces: Segunda-Parte exercise pages

- [ ] **Step 1: Audit Segunda-Parte CSS structure**
- Check if it imports main tokens or has own system

- [ ] **Step 2: Apply theme to base.css**
- Dark background, purple accents
- Monospace headers

- [ ] **Step 3: Apply theme to style.css and page CSS**
- Cards, forms, code blocks all dark with purple

- [ ] **Step 4: Test Segunda-Parte pages**

- [ ] **Step 5: Commit**
```bash
git add prog-web-1/Segunda-Parte/css/
git commit -m "feat: apply ASCII theme to Segunda-Parte exercises"
```

---

### Task 9: Polish, Accessibility & Cross-Page Verification

**Files:**
- Review all modified files

**Interfaces:**
- Consumes: All previous tasks
- Produces: Production-ready themed site

- [ ] **Step 1: Contrast verification**
- Test all text/background combinations with WCAG tool
- Adjust purple shades if needed

- [ ] **Step 2: Reduced motion testing**
- Enable prefers-reduced-motion
- Verify all animations become opacity-only
- Campfire pauses or becomes static

- [ ] **Step 3: Focus visible testing**
- Tab through all pages
- Verify purple focus rings on all interactive elements

- [ ] **Step 4: Mobile responsive testing**
- Test at 320px, 375px, 768px, 1024px, 1440px
- Navigation hamburger works
- Campfire scales appropriately
- Cards stack correctly

- [ ] **Step 5: Cross-browser spot check**
- Chrome, Firefox, Safari (if available)

- [ ] **Step 6: Performance check**
- Lighthouse audit
- Ensure ASCII animations don't tank performance

- [ ] **Step 7: Final commit**
```bash
git add -A
git commit -m "feat: final polish and accessibility verification for ASCII theme"
```

---

### Task 10: Cleanup

**Files:**
- Delete: `style/tokens.css.backup`

- [ ] **Step 1: Remove backup file**
```bash
rm style/tokens.css.backup
```

- [ ] **Step 2: Final git status check**
```bash
git status
```

- [ ] **Step 3: Commit cleanup**
```bash
git commit -m "chore: remove backup file"
```

---

## Execution Recommendation

**Recommend: Native execution** — The tasks are highly sequential (each depends on tokens from Task 1), share the same design language, and a single implementer can maintain consistency across all CSS files. A subagent approach would require careful context passing between tasks. The visual nature of this work also benefits from immediate browser feedback during implementation.