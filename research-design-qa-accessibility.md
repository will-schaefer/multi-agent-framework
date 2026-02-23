# Design QA & Accessibility Auditing: Landscape Survey

**Date:** February 21, 2026
**Purpose:** Map the existing MCP server and Claude skill landscape for automated design QA and accessibility auditing. Verify or refute the business panel's claim that this niche is "unoccupied."

---

## Table of Contents

1. [Landscape Overview](#1-landscape-overview)
2. [Accessibility MCP Servers](#2-accessibility-mcp-servers)
3. [Accessibility Claude Skills](#3-accessibility-claude-skills)
4. [Lighthouse & Multi-Category Audit MCPs](#4-lighthouse--multi-category-audit-mcps)
5. [Design QA Tools (Visual Regression, Brand Consistency)](#5-design-qa-tools-visual-regression-brand-consistency)
6. [Gap Analysis](#6-gap-analysis)
7. [Build Recommendations](#7-build-recommendations)
8. [Priority Ranking](#8-priority-ranking)
9. [Bottom Line](#9-bottom-line)

---

## 1. Landscape Overview

**The business panel's claim is partially wrong.** Accessibility auditing via MCP is not an unoccupied niche — it's an active and growing space with at least 7 MCP servers and several Claude skills. However, the broader "design QA" niche (brand compliance, visual regression, design consistency checking) remains genuinely unoccupied.

### Current State Summary

| Category | MCP Servers | Claude Skills | Gap? |
|----------|:-----------:|:------------:|:----:|
| **WCAG Accessibility Testing** | 7+ | 3+ | No — well-covered |
| **Lighthouse Multi-Audit** | 3+ | 0 | No — covered |
| **Color Contrast Checking** | 3+ | 2+ | No — covered |
| **Visual Regression Testing** | 0 | 0 | **Yes — completely empty** |
| **Brand Compliance Auditing** | 0 | 0 | **Yes — completely empty** |
| **Design System Consistency** | 0 (partial via Storybook MCP) | 1 (partial) | **Mostly empty** |
| **ARIA/Semantic HTML Linting** | 2+ | 1+ | Partially covered |

---

## 2. Accessibility MCP Servers

### Tier 1: Official / Enterprise

#### Deque axe MCP Server (Official)
- **Repo:** [dequelabs/axe-mcp-server-public](https://github.com/dequelabs/axe-mcp-server-public)
- **Engine:** axe DevTools Browser Extension (enterprise-grade)
- **Tools:** `analyze` (scan pages), `remediate` (AI-powered fix guidance)
- **Pricing:** **Paid** — requires Axe DevTools for Web subscription + API key
- **Platform:** Docker-based, works with Claude Code, Copilot, Cursor
- **Strength:** Only MCP server that provides AI-powered remediation guidance, not just detection. Tests in a real browser with the full axe extension. Enterprise data privacy guarantees.
- **Weakness:** Paid subscription wall. Requires Docker.

### Tier 2: Community Open-Source

#### A11y MCP by ronantakizawa
- **Repo:** [ronantakizawa/a11ymcp](https://github.com/ronantakizawa/a11ymcp) (74 stars, 5000+ downloads)
- **Engine:** axe-core + Puppeteer
- **Tools:** `test_accessibility`, `test_html_string`, `get_rules`, `check_color_contrast`, `check_aria_validation`, `check_orientation_lock` (6 tools)
- **WCAG Coverage:** 2.0, 2.1, 2.2 (A, AA, AAA)
- **Pricing:** Free / open-source
- **Strength:** Most feature-rich community option. ProductHunt #20. Desktop and mobile viewport support.
- **Weakness:** Not official Deque product — may lag behind axe-core updates.

#### A11y MCP by priyankark
- **Repo:** [priyankark/a11y-mcp](https://github.com/priyankark/a11y-mcp) (36 stars)
- **Engine:** axe-core + Puppeteer
- **Tools:** `audit_webpage`, `get_summary` (2 tools)
- **Pricing:** Free / open-source
- **Strength:** Simpler API, good for basic audits. Same author also maintains a Lighthouse MCP.
- **Weakness:** Fewer tools than ronantakizawa's version.

#### Accessibility Scanner by JustasMonkev
- **Repo:** [JustasMonkev/mcp-accessibility-scanner](https://github.com/JustasMonkev/mcp-accessibility-scanner)
- **Engine:** axe-core + Playwright
- **Tools:** Accessibility scanning with annotated screenshot generation
- **Pricing:** Free / open-source
- **Strength:** Uses Playwright instead of Puppeteer. Generates annotated screenshots highlighting violations.
- **Weakness:** Smaller community.

#### Web A11y MCP by bilhasry-deriv
- **Repo:** [bilhasry-deriv/mcp-web-a11y](https://github.com/bilhasry-deriv/mcp-web-a11y)
- **Engine:** axe-core + Puppeteer
- **Tools:** URL accessibility analysis, color blindness simulation (protanopia, deuteranopia, tritanopia)
- **Pricing:** Free / open-source
- **Strength:** Unique color blindness simulation feature — simulates how pages appear to users with various types of color vision deficiency.
- **Weakness:** Niche tool focused on color perception.

#### Accessibility Testing MCP by joe-watkins
- **Repo:** [joe-watkins/accessibility-testing-mcp](https://github.com/joe-watkins/accessibility-testing-mcp)
- **Engine:** **Dual-engine** — axe-core AND IBM Equal Access (configurable via `A11Y_ENGINE` env var)
- **Tools:** Accessibility testing with configurable engine, WCAG level, viewport sizes
- **Pricing:** Free / open-source
- **Strength:** **Only MCP server offering IBM Equal Access as an alternative engine.** Lets you cross-validate findings between two different rule sets. Also maintains a separate [WCAG MCP](https://github.com/joe-watkins/wcag-mcp) that provides full WCAG 2.2 guideline text as context.
- **Weakness:** Less adoption than ronantakizawa's.

### Tools NOT Wrapped as MCP Servers

| Tool | Status | Notes |
|------|--------|-------|
| **pa11y** | **No MCP wrapper found** | CLI tool; no community MCP server detected. All existing MCPs use axe-core instead. |
| **WAVE (WebAIM)** | **No MCP wrapper found** | Browser extension and API; no MCP server exists. |
| **IBM Equal Access** | **Partial** — available via joe-watkins' dual-engine MCP | Not a dedicated IBM Equal Access MCP, but accessible as an engine option. |
| **HTML_CodeSniffer** | **No MCP wrapper** | Older tool; superseded by axe-core in the MCP ecosystem. |

---

## 3. Accessibility Claude Skills

### AccessLint Accessibility Plugin
- **Source:** [AccessLint/claude-marketplace](https://github.com/AccessLint/claude-marketplace)
- **Components:**
  - **Accessibility Code Reviewer** — Multi-step agent that scans codebases for WCAG 2.1 Level A/AA issues, generates prioritized reports with file locations
  - **Contrast Checker** — Calculates WCAG contrast ratios, suggests accessible alternatives
  - **Use of Color Checker** — Detects when color is the sole means of conveying information
  - **Refactoring Specialist** — Auto-fixes: adds missing alt text, ARIA labels, semantic HTML
- **MCP Tools:** `Calculate Contrast Ratio`, `Analyze Color Pair`, `Suggest Accessible Color`
- **Assessment:** Most comprehensive accessibility skill suite. Covers static code analysis (not live page testing).

### Web Design Guidelines Auditor
- **Source:** [mcpmarket.com](https://mcpmarket.com/tools/skills/web-design-guidelines-review)
- **Based on:** Vercel's Web Interface Guidelines
- **Capabilities:** Audits frontend code for layout shifts, missing ARIA labels, animation issues, UX anti-patterns
- **Assessment:** Design-focused audit rather than strict WCAG compliance. Good for general UI quality but not a replacement for axe-core testing.

### Accessibility & Inclusive Design Skill
- **Source:** [mcpmarket.com](https://mcpmarket.com/tools/skills/accessibility-inclusive-design)
- **Capabilities:** Guides inclusive design practices within Claude Code sessions
- **Assessment:** Advisory/educational rather than automated scanning.

---

## 4. Lighthouse & Multi-Category Audit MCPs

### Lighthouse MCP Server by danielsogl
- **Repo:** [danielsogl/lighthouse-mcp-server](https://github.com/danielsogl/lighthouse-mcp-server) (42 stars)
- **Tools (13+):**
  - **Audit:** `run_audit`, `get_accessibility_score`, `get_seo_analysis`, `check_pwa_readiness`
  - **Performance:** `get_performance_score`, `get_core_web_vitals`, `compare_mobile_desktop`, `check_performance_budget`, `get_lcp_opportunities`
  - **Analysis:** `find_unused_javascript`, `analyze_resources`
  - **Security:** `get_security_audit`
- **Assessment:** The most full-featured web audit MCP. Covers accessibility as one category among many. Includes built-in WCAG guideline references. Good for teams wanting one MCP to cover performance + a11y + SEO + security.

### Lighthouse MCP by priyankark
- **Repo:** [priyankark/lighthouse-mcp](https://github.com/priyankark/lighthouse-mcp)
- **Tools:** Lighthouse audit with configurable device emulation and throttling
- **Assessment:** Simpler alternative to danielsogl's. Good for quick Lighthouse audits.

### PageSpeed Insights MCP by adamsilverstein
- **Source:** [PulseMCP listing](https://www.pulsemcp.com/servers/adamsilverstein-lighthouse-pagespeed-insights)
- **Engine:** Google PageSpeed Insights API (cloud-based Lighthouse)
- **Assessment:** Uses Google's hosted API rather than local Lighthouse. No Docker/browser dependency.

---

## 5. Design QA Tools (Visual Regression, Brand Consistency)

### Visual Regression Testing

**Status: No MCP servers or Claude skills exist.**

| Platform | MCP Server? | Notes |
|----------|:-----------:|-------|
| **Percy (BrowserStack)** | No | SaaS visual testing platform. Has CI/CD integrations but no MCP server. Recently shipped "Visual Review Agent" (AI-powered diff analysis) — but this is Percy's own AI, not MCP-exposed. |
| **Chromatic** | No | Storybook-focused visual testing. No MCP server. Tight Storybook integration but closed ecosystem. |
| **Applitools Eyes** | No | AI-powered visual testing with "Visual AI." Most technically advanced. No MCP server. |
| **BackstopJS** | No | Open-source visual regression. CLI-based. No MCP wrapper. |
| **Playwright Screenshots** | Partial | Playwright MCP can take screenshots but has no built-in visual comparison/diffing. |

### Brand Compliance / Design Consistency

**Status: No MCP servers or Claude skills exist.**

The brand compliance space is served by enterprise SaaS platforms (Frontify, Siteimprove, Adobe GenStudio, Sprinklr, Artworkflow) that use AI internally but expose no MCP interfaces. None of these tools are accessible to Claude Code agents.

### Storybook MCP (Partial Coverage)

- **Package:** [@storybook/addon-mcp](https://storybook.js.org/addons/@storybook/addon-mcp)
- **Capabilities:** Exposes component metadata, stories, and screenshots to AI agents. Includes an autonomous correction loop that runs interaction tests and accessibility tests.
- **Accessibility:** The Storybook a11y addon (which uses axe-core) can be triggered via the MCP's test-running capability, but it's not a first-class accessibility audit tool.
- **Status:** Experimental — requires Storybook 9.1.16+.
- **Gap:** Does not do visual regression testing (that's Chromatic's domain). Does not check brand consistency.

---

## 6. Gap Analysis

### What the Business Panel Got Right

The panel identified "design QA/audit" as a single unoccupied niche. This is **partially correct** — but the niche breaks into two distinct sub-niches with very different coverage:

### Sub-Niche 1: Accessibility Auditing — OCCUPIED

This space is **well-served and actively growing:**

- 7+ MCP servers (1 official from Deque, 6+ community)
- 3+ Claude skills (AccessLint being the strongest)
- 2+ Lighthouse MCP servers that include accessibility as a category
- Multiple WCAG compliance levels supported (A through AAA, WCAG 2.0-2.2)
- Two engine options: axe-core (dominant) and IBM Equal Access
- Both URL-based testing and static code analysis available

**Remaining gaps in accessibility:**
- No pa11y or WAVE MCP servers (axe-core has captured the entire MCP ecosystem)
- No WCAG conformance *report generation* (PDF reports for compliance documentation)
- No automated VPAT (Voluntary Product Accessibility Template) generation
- No cognitive accessibility testing beyond WCAG rules
- No screen reader simulation MCP

### Sub-Niche 2: Design QA (Visual Regression, Brand Compliance) — TRULY UNOCCUPIED

This space has **zero MCP servers and zero Claude skills:**

- No visual regression testing MCP (Percy, Chromatic, Applitools have no MCP exposure)
- No brand compliance checking MCP
- No design token validation MCP (check code against design system tokens)
- No visual consistency MCP (e.g., verify spacing, typography, color usage matches a spec)
- No layout validation MCP (verify responsive behavior across breakpoints)

---

## 7. Build Recommendations

### Don't Build: Accessibility Auditing MCP

The space is well-covered. Unless you can offer something fundamentally different (e.g., cognitive accessibility, VPAT generation), there's no gap to fill.

### Build Opportunity 1: Visual Regression MCP (wrapping BackstopJS or Playwright)

**Difficulty:** Medium
**Architecture:**
```
Visual Regression MCP Server
├── Tool: capture_baseline(url, viewports, selectors)
│   └── Takes screenshots via Playwright, stores as baseline
├── Tool: compare_against_baseline(url, baseline_id)
│   └── Takes new screenshots, pixel-diffs against baseline
├── Tool: get_visual_diff_report(comparison_id)
│   └── Returns diff images, changed regions, similarity scores
└── Tool: approve_changes(comparison_id)
    └── Updates baseline to accept current state
```
**Wrapping candidates:**
- **Playwright** (already has MCP) + **pixelmatch** (npm diffing library) — easiest path, minimal dependencies
- **BackstopJS** — more opinionated but handles viewport/selector configs well
- Do NOT wrap Percy/Chromatic/Applitools — these are SaaS platforms requiring paid accounts

### Build Opportunity 2: Design Token Validator MCP

**Difficulty:** Low-Medium
**Architecture:**
```
Design Token Validator MCP Server
├── Tool: load_tokens(token_file_path)
│   └── Parses design tokens (Style Dictionary, Figma Tokens, CSS custom properties)
├── Tool: validate_code_against_tokens(file_path)
│   └── Checks that hardcoded colors/spacing/fonts match defined tokens
├── Tool: find_token_violations(directory)
│   └── Scans codebase for magic numbers that should be tokens
└── Tool: suggest_token_replacements(file_path)
    └── Maps hardcoded values to nearest matching token
```
**Why this is high-value:** Design system drift is a universal problem. Every team with a design system has hardcoded values creeping in. An MCP that catches these would have immediate product-market fit.

### Build Opportunity 3: Brand Audit Skill (Claude Code Skill, not MCP)

**Difficulty:** Low
**Concept:** A Claude skill that, given a brand guidelines document (colors, fonts, spacing rules, logo usage), audits a codebase or live page for violations. This is better as a skill than an MCP because it's primarily LLM reasoning over structured brand rules, not tool execution.

**Skill structure:**
```
brand-audit.md
├── Accepts: brand_config.json (colors, fonts, spacing, etc.)
├── Scans: CSS/HTML/JSX files for violations
├── Reports: Violations with file:line references
└── Suggests: Fixes using correct brand tokens
```

---

## 8. Priority Ranking

| Rank | What to Build | Why | Effort | Impact |
|:----:|---------------|-----|:------:|:------:|
| 1 | **Design Token Validator MCP** | Universal problem, no competition, easy to build on top of Style Dictionary ecosystem | Low-Med | High |
| 2 | **Visual Regression MCP** (Playwright + pixelmatch) | Completely unoccupied niche, leverages existing Playwright MCP | Medium | High |
| 3 | **Brand Audit Skill** | Low effort, immediate value for teams with brand guidelines | Low | Medium |
| 4 | **WCAG Conformance Report Generator** | Niche gap in an otherwise covered space — generates PDF reports for compliance teams | Medium | Medium |
| 5 | **Layout Validation MCP** | Tests responsive breakpoints against design specs | Medium-High | Medium |

### What NOT to Build

- **Another axe-core accessibility MCP** — 7+ exist already
- **A Lighthouse wrapper** — 3+ exist already
- **Percy/Chromatic/Applitools MCP wrappers** — SaaS lock-in, API key complexity, limited audience

---

## 9. Bottom Line

The business panel was **half right**. Accessibility auditing is well-covered by MCP servers — the real unoccupied niche is **design QA beyond accessibility**: visual regression testing, brand compliance, design token validation, and design system consistency checking. These areas have zero MCP servers and zero Claude skills despite being universal pain points for frontend teams.

The highest-impact, lowest-effort build is a **Design Token Validator MCP** that catches design system drift by comparing code against defined tokens. The second priority is a **Visual Regression MCP** wrapping Playwright + pixelmatch for screenshot-based diff testing.

---

## Sources

### MCP Servers (Accessibility)
- [Deque axe MCP Server (Official)](https://github.com/dequelabs/axe-mcp-server-public) — [Docs](https://docs.deque.com/devtools-server/4.0.0/en/axe-mcp-server/)
- [A11y MCP by ronantakizawa](https://github.com/ronantakizawa/a11ymcp) — [Medium writeup](https://medium.com/@ronantech/a11y-mcp-an-mcp-server-for-web-accessibility-testing-e5aeeb322af3)
- [A11y MCP by priyankark](https://github.com/priyankark/a11y-mcp)
- [Accessibility Scanner by JustasMonkev](https://github.com/JustasMonkev/mcp-accessibility-scanner)
- [Web A11y MCP by bilhasry-deriv](https://github.com/bilhasry-deriv/mcp-web-a11y)
- [Accessibility Testing MCP by joe-watkins](https://glama.ai/mcp/servers/@joe-watkins/accessibility-testing-mcp) — [WCAG MCP](https://github.com/joe-watkins/wcag-mcp)

### MCP Servers (Lighthouse)
- [Lighthouse MCP Server by danielsogl](https://github.com/danielsogl/lighthouse-mcp-server)
- [Lighthouse MCP by priyankark](https://github.com/priyankark/lighthouse-mcp)
- [PageSpeed Insights MCP](https://www.pulsemcp.com/servers/adamsilverstein-lighthouse-pagespeed-insights)

### Claude Skills
- [AccessLint Claude Marketplace](https://github.com/AccessLint/claude-marketplace)
- [Web Design Guidelines Auditor](https://mcpmarket.com/tools/skills/web-design-guidelines-review)
- [Accessibility & Inclusive Design Skill](https://mcpmarket.com/tools/skills/accessibility-inclusive-design)

### Design QA Tools (No MCP Wrappers)
- [Percy Visual Testing](https://percy.io/)
- [Chromatic](https://www.chromatic.com/)
- [Applitools Eyes](https://applitools.com/)
- [Storybook MCP Addon](https://storybook.js.org/addons/@storybook/addon-mcp)

### MCP Directories Consulted
- [mcpservers.org](https://mcpservers.org)
- [PulseMCP](https://www.pulsemcp.com)
- [mcpmarket.com](https://mcpmarket.com)
- [playbooks.com/mcp](https://playbooks.com/mcp)
- [MCP Server Finder](https://www.mcpserverfinder.com)
