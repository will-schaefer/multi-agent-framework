# Custom Design Tokens Skill for Claude Code

> Research evaluation and ready-to-use template for encoding design decisions as a Claude Code skill.

---

## Why Build a Custom Skill

A design tokens skill solves a specific problem: **Claude Code has no memory of your design decisions between sessions**. Without explicit encoding, every code generation request risks:

- Inconsistent color values (hex vs. named, wrong palette)
- Wrong font stacks, sizes, or scale ratios
- Arbitrary spacing that doesn't follow your system
- Components that look "AI-generated" instead of brand-consistent

**What a skill gives you that alternatives don't:**

| Approach | Consistency | Context Cost | Maintenance |
|----------|-------------|--------------|-------------|
| Paste design specs each time | Low | High (repeated tokens) | Manual per-session |
| CLAUDE.md rules | Medium | Always loaded (~200 lines max) | Coupled to project config |
| **Custom Skill** | **High** | **Loaded on-demand** | **Standalone, versioned** |
| Tailwind config alone | Medium | Claude must read & parse | Requires framework knowledge |

The skill approach wins because it uses **progressive disclosure** (loaded only when triggered) and speaks Claude's native language (markdown instructions with embedded token data).

---

## Reference Implementation Analysis

### 1. brand-guidelines (Anthropic)

**Structure:** YAML frontmatter + flat markdown sections for color palette and typography.

**Key patterns:**
- Colors as named hex pairs: `Dark (#141413), Light (#faf9f5), Orange (#d97757)`
- Typography as role-based rules: "Headings use Poppins at 24pt+; Body uses Lora"
- Fallback logic: "Smart Font Application" — auto-switches fonts based on size, preserves fallbacks
- Platform-specific notes: "applied via python-pptx's RGBColor class"

**Takeaway:** Simple, flat, human-readable. No JSON, no token hierarchy. Works because the palette is small and the rules are few. Good model for minimal skills.

### 2. theme-factory (Anthropic)

**Structure:** SKILL.md as orchestrator + `themes/` directory with per-theme spec files.

**Key patterns:**
- 10 pre-built themes, each with: color palette (hex), font pairings, visual identity
- Workflow: show showcase PDF -> user selects -> apply
- Custom theme generation supported (analyze inputs -> generate -> review -> apply)
- Separation of concerns: SKILL.md has the workflow; `themes/` has the data

**Takeaway:** Best model for **multi-theme** or **variant-heavy** systems. The split between orchestration logic and theme data is the right pattern for larger design systems.

### 3. frontend-design (Anthropic)

**Structure:** Philosophy-first skill. No token data — pure design principles and anti-patterns.

**Key patterns:**
- Explicit anti-patterns: "Never use Inter, Roboto, Arial, Space Grotesk"
- Philosophy directives: "Dominant colors with sharp accents outperform timid, evenly-distributed palettes"
- Complexity matching: "Match implementation complexity to the aesthetic vision"
- Variation mandate: "No design should be the same"

**Takeaway:** This is a **philosophy skill**, not a tokens skill. It enforces *how to think* about design, not *what values to use*. Complementary to a tokens skill, not a replacement.

### 4. skill-creator (Anthropic)

**Structure:** Meta-skill documenting skill authoring best practices.

**Key patterns:**
- Required: `SKILL.md` with YAML frontmatter (`name`, `description`)
- Optional: `scripts/`, `references/`, `assets/` directories
- "The context window is a public good" — minimize token cost
- Progressive disclosure: metadata always loaded (~100 words), body on trigger (<5k words), resources as needed
- Keep under 500 lines
- Description is the trigger mechanism — put "when to use" there, not in the body

**Takeaway:** Critical constraints for our template. The skill must be concise, use progressive disclosure, and front-load the trigger description.

---

## Token Format Comparison

| Feature | Style Dictionary | W3C Design Tokens | Raw CSS Custom Properties | Inline Markdown |
|---------|-----------------|-------------------|--------------------------|-----------------|
| **Spec maturity** | Production (v4+) | Draft (evolving) | Stable | N/A |
| **Claude readability** | Medium (JSON) | Medium (JSON) | High (copy-paste ready) | Highest |
| **Multi-platform** | Yes (transforms) | Yes (by design) | Web only | Web only |
| **Token references** | `{size.font.medium}` | `{colors.blue}` | `var(--color-blue)` | Human language |
| **Composite types** | Manual | Native (typography, shadow) | Manual | Manual |
| **Tooling ecosystem** | Figma plugins, CI | Emerging | Universal | None |
| **Token cost** | Medium | Medium | Low | Lowest |

### Recommendation: Hybrid Approach

For a Claude Code skill, **inline markdown with embedded CSS custom properties** is the optimal format:

1. **Claude reads markdown natively** — no parsing overhead
2. **CSS custom properties are copy-paste ready** — Claude can drop them directly into generated code
3. **Include Style Dictionary JSON as a reference file** — for users who want to generate platform-specific outputs
4. **Follow W3C naming conventions** — future-proof the token names

The skill should NOT require Claude to parse JSON and transform it. The tokens should be in the format Claude will output them.

---

## Recommended Skill Architecture

```
design-tokens/
├── SKILL.md                    # Core skill (instructions + inline tokens)
├── references/
│   ├── tokens.json             # Optional: Style Dictionary format for tooling
│   └── component-patterns.md   # Optional: component-specific rules
└── assets/
    └── tailwind-preset.js      # Optional: pre-built Tailwind config
```

### Why This Structure

- **SKILL.md contains everything Claude needs** — palette, typography, spacing as readable markdown with CSS custom properties. Under 500 lines per skill-creator guidance.
- **references/tokens.json** — only loaded if user asks for Style Dictionary output or multi-platform generation. Keeps token cost low.
- **references/component-patterns.md** — only loaded for component-specific work (buttons, cards, forms). Progressive disclosure.
- **assets/tailwind-preset.js** — ready-made config Claude can reference or copy. Not loaded into context unless needed.

### Key Design Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Token format in SKILL.md | CSS custom properties + markdown tables | Highest Claude readability, copy-paste ready |
| Structured data format | Style Dictionary JSON in references/ | Industry standard, tooling ecosystem |
| Single file vs. split | Hybrid — core in SKILL.md, details in references/ | Progressive disclosure per skill-creator |
| Framework-specific output | Tailwind preset in assets/ | Most common target; others generated on demand |
| Color format | Hex in docs, oklch/hsl notes where useful | Hex is universally understood; oklch for perceptual uniformity |

---

## Template

The following is a complete, fill-in-the-blank SKILL.md template. Replace all `[BRACKETED]` values with your actual design decisions.

```markdown
---
name: [project-name]-design-tokens
description: >
  Design system tokens for [Project Name]. Use when generating any UI code,
  CSS, Tailwind config, or styled components for this project. Enforces
  consistent typography, color palette, spacing, and component patterns.
---

# [Project Name] Design System

Apply these tokens to ALL generated UI code. Never invent colors, font sizes,
or spacing values outside this system.

## Color Palette

### Brand Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | [#hex] | Primary actions, links, focus states |
| `--color-primary-light` | [#hex] | Hover states, backgrounds |
| `--color-primary-dark` | [#hex] | Active states, text on light bg |
| `--color-secondary` | [#hex] | Secondary actions, accents |
| `--color-accent` | [#hex] | Highlights, badges, callouts |

### Neutrals

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg` | [#hex] | Page background |
| `--color-surface` | [#hex] | Card/panel backgrounds |
| `--color-border` | [#hex] | Borders, dividers |
| `--color-text` | [#hex] | Body text |
| `--color-text-muted` | [#hex] | Secondary text, captions |
| `--color-text-inverse` | [#hex] | Text on dark backgrounds |

### Semantic Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-success` | [#hex] | Success states, confirmations |
| `--color-warning` | [#hex] | Warning states, caution |
| `--color-error` | [#hex] | Error states, destructive actions |
| `--color-info` | [#hex] | Informational states |

### Dark Mode (if applicable)

When generating dark mode variants, invert these mappings:
- `--color-bg` -> [#hex]
- `--color-surface` -> [#hex]
- `--color-text` -> [#hex]
- `--color-text-muted` -> [#hex]
- `--color-border` -> [#hex]

## Typography

### Font Stack

| Role | Family | Fallback Stack |
|------|--------|----------------|
| Headings | [Font Name] | [fallback1], [fallback2], [generic] |
| Body | [Font Name] | [fallback1], [fallback2], [generic] |
| Mono | [Font Name] | [fallback1], monospace |

### Type Scale

Base size: [16px]. Scale ratio: [1.25 / 1.333 / 1.5 / custom].

| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `--text-xs` | [0.75rem] | [400] | [1.5] | Captions, fine print |
| `--text-sm` | [0.875rem] | [400] | [1.5] | Small body, labels |
| `--text-base` | [1rem] | [400] | [1.6] | Body text |
| `--text-lg` | [1.125rem] | [400] | [1.5] | Lead paragraphs |
| `--text-xl` | [1.25rem] | [600] | [1.3] | H4, section subheads |
| `--text-2xl` | [1.5rem] | [600] | [1.3] | H3 |
| `--text-3xl` | [1.875rem] | [700] | [1.2] | H2 |
| `--text-4xl` | [2.25rem] | [700] | [1.1] | H1 |
| `--text-5xl` | [3rem] | [700] | [1.0] | Display/hero |

### Typography Rules

- Headings always use [Heading Font] at weight [600-700]
- Body text always uses [Body Font] at weight [400]
- Maximum line length: [65ch] for body text
- Paragraph spacing: [1.5em] between paragraphs
- Letter spacing: [-0.02em] for headings, [normal] for body

## Spacing System

Base unit: [0.25rem / 4px].

| Token | Value | Usage |
|-------|-------|-------|
| `--space-0` | 0 | Reset |
| `--space-1` | [0.25rem] | Tight inline spacing |
| `--space-2` | [0.5rem] | Icon gaps, input padding-x |
| `--space-3` | [0.75rem] | Button padding-y |
| `--space-4` | [1rem] | Card padding, stack gaps |
| `--space-6` | [1.5rem] | Section padding |
| `--space-8` | [2rem] | Large section gaps |
| `--space-12` | [3rem] | Page section separation |
| `--space-16` | [4rem] | Hero/major section breaks |

## Border & Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | [0.25rem] | Inputs, small elements |
| `--radius-md` | [0.5rem] | Cards, buttons |
| `--radius-lg` | [1rem] | Modals, large containers |
| `--radius-full` | [9999px] | Avatars, pills |
| `--border-width` | [1px] | Default border |
| `--border-style` | [solid] | Default style |

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | [0 1px 2px rgba(0,0,0,0.05)] | Subtle lift |
| `--shadow-md` | [0 4px 6px rgba(0,0,0,0.1)] | Cards, dropdowns |
| `--shadow-lg` | [0 10px 25px rgba(0,0,0,0.15)] | Modals, popovers |

## Breakpoints

| Token | Value | Usage |
|-------|-------|-------|
| `--bp-sm` | [640px] | Mobile landscape |
| `--bp-md` | [768px] | Tablet |
| `--bp-lg` | [1024px] | Desktop |
| `--bp-xl` | [1280px] | Wide desktop |

## Component Rules

### Buttons
- Primary: `--color-primary` bg, `--color-text-inverse` text, `--radius-md`
- Padding: `--space-3` vertical, `--space-6` horizontal
- Font: [Body Font], `--text-sm`, weight [600]
- Hover: `--color-primary-dark` bg
- Never use box-shadow for button depth; use border or background shift

### Cards
- Background: `--color-surface`
- Border: `--border-width` `--color-border`
- Radius: `--radius-md`
- Padding: `--space-4` to `--space-6`
- Shadow: `--shadow-sm` default, `--shadow-md` on hover

### Form Inputs
- Border: `--border-width` `--color-border`, `--radius-sm`
- Padding: `--space-2` horizontal, `--space-3` vertical
- Focus: 2px ring in `--color-primary` with 2px offset
- Error: border changes to `--color-error`

## Generation Rules

When generating code using these tokens:

1. **Always use CSS custom properties** — output `var(--color-primary)`, never raw hex
2. **Always use the spacing scale** — never use arbitrary pixel values
3. **Always use the type scale** — never invent font sizes
4. **Tailwind users**: map tokens to Tailwind config `extend` values
5. **If a value isn't in the system**, ask before inventing one
6. **Prefer semantic tokens** over raw values (e.g., `--color-error` not `--color-red-500`)

## CSS Custom Properties Block

For quick copy-paste into a stylesheet:

```css
:root {
  /* Colors - Brand */
  --color-primary: [#hex];
  --color-primary-light: [#hex];
  --color-primary-dark: [#hex];
  --color-secondary: [#hex];
  --color-accent: [#hex];

  /* Colors - Neutral */
  --color-bg: [#hex];
  --color-surface: [#hex];
  --color-border: [#hex];
  --color-text: [#hex];
  --color-text-muted: [#hex];
  --color-text-inverse: [#hex];

  /* Colors - Semantic */
  --color-success: [#hex];
  --color-warning: [#hex];
  --color-error: [#hex];
  --color-info: [#hex];

  /* Typography */
  --font-heading: '[Heading Font]', [fallbacks];
  --font-body: '[Body Font]', [fallbacks];
  --font-mono: '[Mono Font]', [fallbacks];

  /* Type Scale */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-5xl: 3rem;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;

  /* Borders & Radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 1rem;
  --radius-full: 9999px;
  --border-width: 1px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 25px rgba(0,0,0,0.15);
}
```
```

---

## Integration Guide

### Installation

1. Create the skill directory in your project:
   ```bash
   mkdir -p .claude/skills/design-tokens
   ```

2. Save your filled-in SKILL.md to `.claude/skills/design-tokens/SKILL.md`

3. Claude Code auto-discovers skills in `.claude/skills/`. No registration needed.

### Testing the Skill

Trigger the skill in a Claude Code session:

```
> Generate a login form for [Project Name]
```

Claude should use your exact tokens. Verify by checking:
- Are CSS custom properties used instead of raw values?
- Do colors match your palette exactly?
- Does typography follow your scale?
- Is spacing from your system?

### Iteration Workflow

1. Generate a component using the skill
2. Review the output for token compliance
3. If Claude invents values outside the system, add explicit rules to the "Generation Rules" section
4. If a common component pattern is wrong, add it to "Component Rules"
5. Keep SKILL.md under 500 lines — move detailed component patterns to `references/component-patterns.md`

### Scope Options

| Scope | Location | Use When |
|-------|----------|----------|
| Project-level | `.claude/skills/design-tokens/` | One project, one design system |
| User-global | `~/.claude/skills/design-tokens/` | Personal design system across all projects |
| Team-shared | Committed to repo in `.claude/skills/` | Shared across team members |

---

## Advanced Patterns

### Page-Specific Overrides

Add a section to SKILL.md for pages that deviate from defaults:

```markdown
## Page Overrides

### Marketing/Landing Pages
- Hero sections may use `--text-5xl` and `--space-16` for dramatic spacing
- Full-bleed backgrounds allowed (override `--color-bg` locally)
- Animation: fade-in on scroll permitted

### Dashboard/Admin Pages
- Compact spacing: prefer `--space-2` to `--space-4` for data density
- Tables use `--text-sm` for body, `--text-xs` for headers
- Minimal shadows — flat design with borders
```

### Responsive Token Mapping

```markdown
## Responsive Rules

### Mobile (< --bp-md)
- `--text-4xl` -> `--text-3xl` (H1 shrinks)
- `--space-12` -> `--space-8` (section gaps compress)
- Cards stack vertically, full width
- Navigation collapses to hamburger

### Tablet (--bp-md to --bp-lg)
- 2-column grid for cards
- Side navigation visible

### Desktop (> --bp-lg)
- Full type scale applies
- 3-4 column grids
- Fixed sidebar navigation
```

### Dark Mode Tokens

For projects with dark mode, add a parallel token set:

```markdown
## Dark Mode

When `prefers-color-scheme: dark` or `.dark` class is present, override:

| Light Token | Dark Value |
|-------------|------------|
| `--color-bg` | [#1a1a1a] |
| `--color-surface` | [#2a2a2a] |
| `--color-border` | [#3a3a3a] |
| `--color-text` | [#e5e5e5] |
| `--color-text-muted` | [#a0a0a0] |
| `--shadow-sm` | 0 1px 2px rgba(0,0,0,0.3) |
| `--shadow-md` | 0 4px 6px rgba(0,0,0,0.4) |

All other tokens (primary, semantic colors) remain unchanged unless
contrast ratio drops below 4.5:1 WCAG AA — in that case, lighten
the color variant.
```

### Multi-Brand / White-Label

If you support multiple brands, use the theme-factory pattern:

```
design-tokens/
├── SKILL.md              # Orchestrator: "Which brand?"
├── references/
│   ├── brand-a.md        # Brand A tokens
│   ├── brand-b.md        # Brand B tokens
│   └── shared-tokens.md  # Shared spacing, breakpoints, etc.
```

SKILL.md loads the correct brand file based on user instruction.

### Tailwind Integration

Include a ready-made Tailwind config in `assets/`:

```javascript
// assets/tailwind-preset.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)',
          light: 'var(--color-primary-light)',
          dark: 'var(--color-primary-dark)',
        },
        // ... map all tokens
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
      },
      spacing: {
        // Map --space-* tokens to Tailwind scale
      },
    },
  },
};
```

Reference this in SKILL.md: "When generating Tailwind code, read `assets/tailwind-preset.js` and use those utility classes."

---

## Bottom Line

**Build the skill.** It's the right abstraction for this problem.

The optimal approach is:
1. **Single SKILL.md** with inline CSS custom properties and markdown tables (not JSON, not Style Dictionary format in the main file)
2. **Under 500 lines** — keep it tight per Anthropic's skill-creator guidance
3. **CSS custom properties as the canonical format** — Claude outputs them directly, no transformation needed
4. **Progressive disclosure** — component patterns and Tailwind presets in `references/` and `assets/`, loaded only when relevant
5. **Explicit generation rules** — tell Claude what to do AND what not to do (never invent values, always use `var()`, ask if something's missing)

The template above is ready to fill in. Start with colors and typography (your existing decisions), add spacing and component rules iteratively as you generate code and spot gaps. A 200-line SKILL.md covering palette + type scale + spacing + generation rules will catch 90% of consistency issues.
