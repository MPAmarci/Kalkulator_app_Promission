# Gyártási Árkalkulátor – Design Ideas

<response>
<text>
## Idea 1: Industrial Precision

**Design Movement:** Bauhaus-inspired industrial minimalism with technical precision cues

**Core Principles:**
- Grid-based data density with generous breathing room between sections
- Monochromatic base with a single vivid accent (amber/orange) for interactive elements
- Typography-first hierarchy: numbers are the hero, labels are subordinate
- Tactile card surfaces with subtle inner shadows suggesting physical panels

**Color Philosophy:**
Charcoal (#1A1A2E) background, off-white (#F5F5F0) cards, amber (#F59E0B) accent. Evokes precision instruments and workshop tools — serious, trustworthy, efficient.

**Layout Paradigm:**
Vertical stacked blocks on mobile, each block a distinct "panel" with a colored left-border accent. Results panel pinned at the bottom on mobile as a sticky drawer.

**Signature Elements:**
- Thick left-border accent lines on each section card
- Monospace font for all numeric outputs
- Subtle dot-grid texture on the background

**Interaction Philosophy:**
Instant calculation on every keystroke. Numeric fields with large tap targets. Results animate with a count-up effect.

**Animation:**
- Section cards slide in from left on load (staggered 80ms)
- Result numbers count up when values change
- Excel table rows fade in on upload

**Typography System:**
- Display/Labels: "Space Grotesk" (bold 700) — geometric, technical
- Numbers/Output: "JetBrains Mono" — monospace precision
- Body: "Space Grotesk" (400)
</text>
<probability>0.08</probability>
</response>

<response>
<text>
## Idea 2: Clean Professional Tool

**Design Movement:** Swiss International Typographic Style — clean, functional, structured

**Core Principles:**
- White space as structure: sections breathe, nothing is crowded
- Strict typographic hierarchy with size and weight alone (no decorative elements)
- Neutral palette with one blue accent for primary actions
- Form follows function: every element earns its place

**Color Philosophy:**
Pure white background (#FFFFFF), slate-50 section cards, deep navy (#1E3A5F) for headings, electric blue (#2563EB) for interactive elements. Professional, clean, instantly readable.

**Layout Paradigm:**
Single-column mobile-first layout. Each block is a white card with a subtle shadow. Input fields are full-width with clear labels above. Results block uses a two-column grid for key metrics.

**Signature Elements:**
- Thin horizontal rules between sections
- Blue pill badges on section headers (e.g., "1. Anyag", "2. Nyomtatás")
- Result values in large bold navy type

**Interaction Philosophy:**
Calculate button triggers computation. Smooth scroll to results. Error states with red border and inline message.

**Animation:**
- Cards fade in sequentially on load
- Results section slides up when calculation runs
- Number transitions with spring physics

**Typography System:**
- Headings: "DM Sans" (700) — modern, approachable
- Body/Labels: "DM Sans" (400/500)
- Numbers: "DM Mono" — clean monospace
</text>
<probability>0.07</probability>
</response>

<response>
<text>
## Idea 3: Warm Workshop

**Design Movement:** Warm modernism — craft meets digital, inspired by print studio aesthetics

**Core Principles:**
- Warm off-white background with paper-like texture
- Earthy tones (terracotta, warm brown) with a teal accent
- Rounded but not bubbly — 8px radius, not 24px
- Dense information display with visual grouping via background tints

**Color Philosophy:**
Warm cream (#FAF7F2) background, warm white cards, terracotta (#C4622D) for section headers and accents, deep brown (#2C1810) for text. Feels like a well-designed print studio invoice tool.

**Layout Paradigm:**
Asymmetric two-column on desktop (inputs left 60%, results right 40% sticky). Full-width stacked on mobile. Section headers use full-width colored bands.

**Signature Elements:**
- Terracotta section header bands with white text
- Dotted separator lines between result rows
- Small icon badges next to each input label

**Interaction Philosophy:**
Live calculation as user types. Results panel always visible on desktop. Mobile: floating "Számítás" button that scrolls to results.

**Animation:**
- Input focus: gentle scale(1.01) on card
- Results: staggered fade-in of each result row
- Excel table: row highlight on hover with smooth transition

**Typography System:**
- Headings: "Fraunces" (700) — warm serif display
- Body: "Plus Jakarta Sans" (400/500) — clean humanist sans
- Numbers: "Plus Jakarta Sans" (600) — bold weight for emphasis
</text>
<probability>0.06</probability>
</response>
