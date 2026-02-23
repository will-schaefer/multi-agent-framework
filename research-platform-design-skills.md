# platform-design-skills — Comprehensive Review

**Repository:** [ehmo/platform-design-skills](https://github.com/ehmo/platform-design-skills)
**Stars:** ~215 | **License:** MIT | **Maintainer:** ehmo
**Version:** 1.0.0 | **Last Updated:** February 2026

---

## Overview

platform-design-skills is a Claude Code skill pack that encodes official design guidelines from three authoritative sources — Apple Human Interface Guidelines (2025), Material Design 3, and WCAG 2.2 — into 300+ actionable rules across 8 platform-specific modules. It targets AI-assisted code generation and review, providing agents with structured rules they can apply during implementation.

The 8 platforms covered: **iOS**, **iPadOS**, **macOS**, **watchOS**, **visionOS**, **tvOS**, **Android**, and **Web**.

---

## Architecture

### File Structure

```
platform-design-skills/
├── skills/
│   ├── ios/
│   │   ├── SKILL.md          # Full rules (50+ rules, ~2000 lines)
│   │   ├── AGENTS.md         # Condensed agent context
│   │   ├── metadata.json     # Version, references, abstract
│   │   └── rules/
│   │       └── _sections.md  # Rule category index
│   ├── android/              # Same structure
│   ├── ipados/               # Same structure
│   ├── macos/                # Same structure
│   ├── watchos/              # Same structure
│   ├── visionos/             # Same structure
│   ├── tvos/                 # Same structure
│   └── web/                  # Same structure
├── AGENTS.md                 # Root agent context
├── CLAUDE.md                 # Symlink (Claude Code integration)
├── Apple_HIG.pdf             # Reference PDF
├── LICENSE
└── README.md
```

### Rule Format

Each SKILL.md follows a consistent structure:

1. **YAML-style frontmatter** — name, version, license, platforms, references
2. **Numbered rule categories** — each with severity tags (CRITICAL / HIGH / MEDIUM)
3. **Individual rules** — descriptive text with SwiftUI/UIKit/HTML/CSS code examples showing correct vs. incorrect implementations
4. **Anti-patterns table** — common mistakes with problems and corrections
5. **Evaluation checklist** — verification items per category

Rules use a **section-rule ID format** (e.g., `SL-01` for Spatial Layout rule 1, `EH-03` for Eye & Hand rule 3), though this is only consistently applied in the visionOS skill. Other platform skills use category names without structured IDs.

### Integration Points

- **metadata.json** per skill provides version, abstract, and source URLs
- **AGENTS.md** provides condensed context for token-efficient loading
- **_sections.md** in the rules/ directory provides a category index with impact ratings

---

## Rule Quality Assessment

### Apple HIG — iOS (50+ rules, 10 categories)

**Sample rules evaluated:**

| Rule | Content | Quality |
|------|---------|---------|
| 44pt minimum touch targets | Specific, measurable, correct per HIG | Excellent |
| Tab bars for 3-5 top-level sections, no hamburger menus | Opinionated and correct; matches Apple guidance | Excellent |
| `.ignoresSafeArea()` never on content | Specific SwiftUI API reference with rationale | Excellent |
| SF Pro as system font, semantic text styles | Correct; includes `.headline`, `.body`, `.caption` references | Good |
| 4.5:1 contrast ratios | WCAG-aligned, measurable | Excellent |
| Single accent color for interactive elements | Correct HIG guidance | Good |

**Assessment:** Rules are highly specific and actionable. They reference actual SwiftUI/UIKit APIs (`.borderedProminent`, `.insetGrouped`, `NavigationStack`), provide correct/incorrect code examples, and map directly to Apple documentation. The anti-patterns list (hamburger menus, splash screens, blocking spinners, hardcoded fonts) is valuable and accurately reflects HIG prohibitions.

**Score: 9/10** — The strongest skill in the collection.

### Apple HIG — visionOS (30+ rules, 7 categories)

**Sample rules evaluated:**

| Rule | Content | Quality |
|------|---------|---------|
| SL-01: ±30° vertical range | Specific angular measurement, ergonomically correct | Excellent |
| EH-02: 60pt minimum targets (larger than iOS 44pt) | Correct platform-specific adjustment | Excellent |
| WN-01: System glass material as default | Correct visionOS convention | Good |
| IS-01: Launch into Shared Space by default | Correct and important guidance | Good |
| "Never track gaze for content" | Critical privacy rule, correctly stated | Excellent |

**Assessment:** This is the most technically novel skill. Rules encode spatial computing constraints (viewing angles, arm's reach distances, immersion levels) that most developers wouldn't know. Structured rule IDs (SL-01, EH-02) are more consistent here than in other skills. The interaction reference table (look+pinch, two-hand pinch, direct touch) is practical.

**Score: 9/10** — Uniquely valuable for a niche platform.

### Apple HIG — macOS (40+ rules, 7 categories)

**Sample rules evaluated:**

| Rule | Content | Quality |
|------|---------|---------|
| Standard menu bar (App, File, Edit, View, Window, Help) | Correct, includes shortcut table | Excellent |
| Freely resizable windows with sensible minimums | Correct macOS expectation | Good |
| Every mouse action has keyboard equivalent | Correct power-user principle | Good |
| Modifier conventions (Cmd, Cmd+Shift, Cmd+Option, Cmd+Ctrl) | Accurate and well-structured | Excellent |

**Assessment:** Strong coverage of macOS-specific patterns that differ from iOS (sidebars instead of tab bars, menu bars, keyboard-first design). Anti-patterns correctly flag iOS-isms ported to macOS (hamburger menus, bottom tab bars, fixed windows).

**Score: 8/10**

### Material Design 3 — Android (40+ rules)

**Sample rules evaluated:**

| Rule | Content | Quality |
|------|---------|---------|
| R1.1: Fallback static scheme below Android 12 | Correct and practical | Excellent |
| R2.1: Navigation Bar for 3-5 destinations on compact | Correct M3 guidance | Good |
| R3.1: `WindowSizeClass` from `material3-window-size-class` | Correct API reference | Excellent |
| R6.5: 48x48dp minimum touch targets | Correct Material spec | Excellent |
| Edge-to-edge with `enableEdgeToEdge()` | Current API, not deprecated | Good |

**Assessment:** Solid Material Design 3 coverage with correct API references (`WindowSizeClass`, `enableEdgeToEdge()`). Includes responsive layout breakpoints (Compact <600dp, Medium 600-839dp, Expanded 840dp+). Less deep than the iOS skill but covers the essentials accurately. Predictive back gesture support is a good modern addition.

**Score: 7.5/10**

### WCAG 2.2 — Web (50+ rules, 10 categories)

**Sample rules evaluated:**

| Rule | Content | Quality |
|------|---------|---------|
| 4.5:1 contrast for normal text | Correct WCAG AA requirement | Excellent |
| 44x44px minimum touch targets | Correct WCAG 2.5.8 | Excellent |
| `rem`-based sizing, 1.5+ line height | Good typography guidance | Good |
| `prefers-reduced-motion` respect | Correct and important | Good |
| CSS logical properties over physical | Modern best practice | Good |
| Container queries | Current CSS spec | Good |
| `clamp()`/`min()`/`max()` for fluid layouts | Modern CSS approach | Good |

**Assessment:** Broadest scope of any skill — covers accessibility, responsive design, forms, typography, performance, animation, dark mode, navigation, touch, and i18n. Framework-agnostic (pure HTML/CSS/JS). The 40+ checkpoint evaluation checklist is comprehensive. Rules are less code-specific than the native platform skills but more universally applicable.

**Score: 8/10**

### Other Platforms (iPadOS, watchOS, tvOS)

| Platform | Rules | Standout Guidance | Score |
|----------|-------|-------------------|-------|
| **iPadOS** | 35+ | Multitasking (1/3, 1/2, 2/3 splits), Stage Manager, `NavigationSplitView`, Pencil/Scribble support, drag-and-drop | 8/10 |
| **watchOS** | 30+ | 2-second glanceability target, Digital Crown haptic detents, complication families, Always On display privacy | 8.5/10 |
| **tvOS** | 25+ | 10-foot UI (29pt minimum text), focus system parallax, Siri Remote constraints, Top Shelf deep-linking | 7.5/10 |

---

## Integration with Claude Code

### Installation

```bash
npx skills add ehmo/platform-design-skills
```

This installs all 8 platform skills into the user's Claude Code skills directory.

### Activation

Skills **auto-activate** when Claude detects platform-relevant development tasks. The AGENTS.md files provide condensed context that Claude can load without consuming excessive tokens. Users can also explicitly trigger review:

- *"Review this SwiftUI view for iOS HIG compliance"*
- *"Audit this web page for WCAG accessibility"*
- *"Check this Compose layout against Material Design 3"*

### What It Tells Claude to Do

When activated, the skill instructs Claude to:
1. Apply platform-specific rules during code generation
2. Flag anti-patterns in existing code
3. Reference correct API usage (SwiftUI, UIKit, Compose, HTML/CSS)
4. Enforce minimum standards (touch targets, contrast ratios, accessibility labels)
5. Use the evaluation checklist for systematic review

The dual SKILL.md/AGENTS.md structure is well-designed — full rules for thorough review, condensed context for inline guidance during coding.

---

## Strengths

1. **Authoritative sourcing** — Rules map directly to Apple HIG 2025, Material Design 3, and WCAG 2.2. References are cited in metadata.json. Not generic advice — actual spec compliance.

2. **Code-level specificity** — Rules reference real APIs: `.borderedProminent`, `NavigationStack`, `WindowSizeClass`, `enableEdgeToEdge()`, `prefers-reduced-motion`. This makes them directly actionable during code generation, not just design philosophy.

3. **Anti-pattern catalogs** — Every platform skill includes explicit "never do this" tables with explanations. These are arguably more valuable than the positive rules because they catch common mistakes.

4. **Platform-appropriate severity ratings** — Categories are tagged CRITICAL/HIGH/MEDIUM, which helps agents prioritize. Layout and accessibility are consistently CRITICAL; animation and theming are MEDIUM.

5. **Comprehensive Apple platform coverage** — Six Apple platforms including visionOS (rare) and tvOS (very rare). The visionOS rules encoding spatial computing constraints (viewing angles, arm's reach, gaze privacy) are uniquely valuable.

6. **Consistent structure** — Every skill follows the same format (SKILL.md, AGENTS.md, metadata.json, rules/), making the system predictable and extensible.

7. **Token-efficient design** — AGENTS.md provides condensed context when full rules aren't needed, reducing token consumption for routine coding tasks.

8. **Evaluation checklists** — Every platform includes a systematic checklist for auditing compliance, enabling structured code review workflows.

---

## Weaknesses

1. **Rule granularity inconsistency** — visionOS uses structured IDs (SL-01, EH-03) while iOS and others use category names without IDs. This makes cross-referencing rules difficult and reduces machine-searchability.

2. **Sparse rules/ directory** — Despite the README promising "individual rule files with examples," the actual rules/ directories contain only a single `_sections.md` file. The promised granular rule files don't exist — all rules live in SKILL.md monoliths.

3. **No versioning against source updates** — Rules claim to be based on "2025" guidelines, but there's no mechanism to track when Apple or Google update their guidelines and which rules might be stale. The metadata.json records a single version (1.0.0) with no changelog.

4. **Missing cross-platform consistency guidance** — If you're building an app for both iOS and macOS (or iOS and Android), there's no guidance on how to reconcile conflicting patterns (e.g., bottom tab bars on iOS vs. sidebars on macOS). Each platform is siloed.

5. **No design token integration** — Rules describe colors and typography conceptually ("use semantic system colors," "use SF Pro") but don't integrate with design token systems (Figma tokens, Style Dictionary, etc.). For teams with existing design systems, this creates a gap.

6. **Limited responsive web coverage** — The web skill covers responsive basics but doesn't address modern patterns like view transitions API, scroll-driven animations, or popover API. It's more 2023 than 2025 in its CSS coverage.

7. **Android depth gap** — The Android skill is noticeably thinner than the iOS skill (~40 rules vs. 50+). Missing areas: Wear OS integration, large screen guidance (foldables, tablets), Material Design adaptive layouts, and Compose-specific patterns.

8. **No automated enforcement** — Rules are advisory text, not linting rules. There's no integration with SwiftLint, ESLint, or accessibility testing tools. Compare to eslint-plugin-jsx-a11y which actually enforces WCAG rules.

---

## Fit Assessment

**For someone who already has typography and color palette decided, what value does this add?**

**High value.** Typography and color are only 2 of 10 categories in each skill. The remaining 80%+ of rules are about:

- **Layout patterns** — safe areas, touch targets, responsive breakpoints, multitasking splits
- **Navigation architecture** — tab bars vs. sidebars, NavigationStack depth, state preservation
- **Component behavior** — button styles, sheet dismissal, alert usage, search patterns
- **Accessibility** — VoiceOver labels, Dynamic Type scaling, Reduce Motion, Switch Control
- **Gestures and input** — standard gestures, keyboard shortcuts, pointer support, Digital Crown
- **System integration** — widgets, App Shortcuts, Spotlight, Live Activities, complications
- **Privacy** — permission request timing, Sign in with Apple, ATT handling
- **Platform-specific conventions** — visionOS spatial layout, watchOS glanceability, tvOS focus system

Even within the typography and color categories, the rules go beyond "which font" and "which colors" to address **behavior**: Dynamic Type scaling reflow, dark mode adaptation, contrast ratio enforcement, and color-as-sole-indicator prohibition.

**Bottom line:** If your design system covers fonts and palette, this skill pack covers everything else — layout, behavior, accessibility, and platform conventions. It complements rather than conflicts.

---

## Competitive Position

### vs. ui-ux-pro-max-skill

| Dimension | platform-design-skills | ui-ux-pro-max-skill |
|-----------|----------------------|---------------------|
| **Scope** | 8 platforms, 300+ rules | General UI/UX principles |
| **Specificity** | API-level (SwiftUI, Compose, CSS) | Conceptual guidelines |
| **Source authority** | Apple HIG, Material 3, WCAG 2.2 | Best practices compilation |
| **Platform depth** | Deep per-platform rules | Platform-agnostic |
| **Actionability** | Direct code compliance | Design philosophy |

**Verdict:** platform-design-skills wins on specificity and authority. ui-ux-pro-max-skill may offer broader design thinking (user research, information architecture) but lacks the code-level precision needed for automated compliance checking.

### vs. Anthropic Official Skills

Anthropic's official skill ecosystem doesn't include design guideline compliance skills. platform-design-skills fills an unoccupied niche — there's no direct competition from Anthropic.

### vs. Manual HIG/Material Docs Reading

The main alternative is agents reading Apple/Google documentation directly. platform-design-skills adds value by:
1. Pre-digesting 1000+ page guidelines into 40-60 actionable rules per platform
2. Structuring rules with severity ratings for prioritization
3. Providing anti-pattern catalogs for quick violation detection
4. Including evaluation checklists for systematic review

---

## Overall Rating

| Dimension | Score | Notes |
|-----------|-------|-------|
| **Rule accuracy** | 9/10 | Rules accurately reflect source guidelines |
| **Code specificity** | 8.5/10 | Real API references, correct/incorrect examples |
| **Platform coverage breadth** | 9/10 | 8 platforms including rare ones (visionOS, tvOS) |
| **Platform coverage depth** | 7.5/10 | iOS and visionOS deep; Android and tvOS thinner |
| **Structure & organization** | 8/10 | Consistent format; inconsistent rule IDs |
| **Integration quality** | 7.5/10 | Good SKILL.md/AGENTS.md split; sparse rules/ directory |
| **Maintenance & freshness** | 6.5/10 | v1.0.0 only; no update tracking mechanism |
| **Actionability** | 8.5/10 | Anti-patterns and checklists drive concrete improvements |
| **Complementarity** | 9/10 | Fills a clear gap; doesn't conflict with existing tools |

**Overall: 8.2 / 10**

---

## Bottom Line

platform-design-skills is the most comprehensive design guideline compliance skill pack available for Claude Code. Its 300+ rules are accurately sourced from Apple HIG, Material Design 3, and WCAG 2.2, with real API references that make them directly actionable during code generation. The visionOS and watchOS coverage is uniquely valuable. Main weaknesses are the thin Android coverage, the unfulfilled promise of granular rule files (everything lives in monolithic SKILL.md files), and the lack of a versioning/update strategy. For anyone building native apps across Apple platforms or doing web accessibility work, this is a clear install — it covers layout, navigation, accessibility, and platform conventions that go far beyond typography and color choices.
