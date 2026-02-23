# Cross-Platform / Universal Agent Ecosystems — Deep Analysis Report

Date: February 23, 2026
Scope: 7 GitHub repos + 4 skill directories/marketplaces
Format standard: SKILL.md (universal) + AGENTS.md (Codex-native)
Timeline window: October 2025 → February 2026 (12-week convergence)

---

## Executive Summary

Cross-platform agent skills converged on a universal SKILL.md format in 12 weeks (October 2025 → February 2026), making it one of the fastest standard adoptions in developer tooling history. Anthropic's "build, open, dominate" strategy — the same playbook that established MCP — positioned them as ecosystem architect: they launched Agent Skills as a proprietary Claude Code feature in October 2025, donated the spec to the Agentic AI Foundation in December, published a 32-page implementation guide in January 2026, and achieved 10-platform adoption by February.

The ecosystem is massive but deceptive: 53,000+ skills are indexed across directories, 62 GitHub repos carry "awesome-claude-skills" or variations in their name, yet only ~600-700 truly unique skills exist. The rest is duplication — 70-80% content overlap between top repos. Three layers have emerged as the canonical abstraction: AGENTS.md defines how an agent should work (workflow rules), Skills (.md) define how to do specific tasks (procedural knowledge), and MCP Tools define what capabilities are available (API access). This layering is the key architectural insight — the three are complementary, not competitive.

Vercel's skills.sh emerged as the de facto distribution hub, hitting 20,000 installs in its first 6 hours. But the ClawHub security incident (341 malicious skills out of 2,857 audited — a 12% infection rate from a single coordinated attack) has reshaped the governance conversation. Security scanning is patchwork, no centralized vulnerability disclosure exists across GitHub repos, and the enterprise governance market ($500M+ addressable) remains wide open.

The central question — "is cross-platform agent interoperability real, or fragmented wishful thinking?" — has a clear answer: **format interoperability is real and achieved; distribution and governance remain fragmented.**

---

## Repos & Directories Analyzed

### GitHub Repositories (7)

| Repo | Stars | Skills | Score | Tier | Key Finding |
|------|-------|--------|-------|------|-------------|
| sickn33/antigravity-awesome-skills | 13.9k | 889 validated | 9.2/10 | A+ | Best curation quality; 5-point automated validation, risk classification, workflow bundles |
| github/awesome-copilot | 21.6k | 200+ curated | 8.8/10 | A | Official GitHub authority; modular agent/hook architecture (`.prompt.md`, `.agent.md`, `.instructions.md`) |
| awesome-opencode/awesome-opencode | 2.5k | 50+ real plugins | 7.5/10 | B+ | Emerging OpenCode ecosystem; GitHub Actions auto-regeneration of registry |
| heilcheng/awesome-agent-skills | 2.3k | 40+ documented | 7.0/10 | B | 8-language docs (EN, ZH-CN, ZH-TW, JA, KO, ES) but only 18 commits lifetime |
| skillcreatorai/Awesome-Agent-Skills | 117 | 50 installed | 6.8/10 | B- | Good npx UX (`npx ai-agent-skills install`), web-based skill generator, but 3.6k forks/117 stars signals mass abandonment |
| skillmatic-ai/awesome-agent-skills | 204 | 0 (links only) | 6.5/10 | B- | Meta-curation only; "44K skills" claim unverified; delivers no actual skills |
| Ischca/awesome-agents-md | ~400 | 15 templates | N/A | Template | Codex-focused; AGENTS.md convention reference with real-world examples |

### Skill Directories & Marketplaces (4)

| Directory | Provider | Scale | Security | Model |
|-----------|----------|-------|----------|-------|
| agentskill.sh | Yuki Capital (commercial) | 53,000+ indexed | Two-layer scanning; discovered ClawHub attack | Commercial marketplace with `/learn` installer |
| skills.sh | Vercel | 100+ curated, 17 platforms | Snyk security partnership | `npx skills add [skill]`; leaderboard ranking |
| awesome-skills.com | Community | 700+ curated | No formal scanning | Community-curated directory |
| agentskills.io | Anthropic (via Agentic AI Foundation) | Spec only (not a directory) | Implied governance | Apache 2.0 specification; canonical SKILL.md definition |

---

## Standards & Format Analysis

### SKILL.md — The Winner (85%+ Adoption)

SKILL.md emerged as the universal format, achieving 85%+ adoption across analyzed repos within 12 weeks of the Anthropic open-source donation. The format uses YAML frontmatter for machine-readable metadata followed by markdown instructions for the LLM:

```yaml
---
name: skill-identifier
description: When and why to use this skill
license: Apache-2.0
compatibility: "Claude Code, Cursor, Gemini CLI, Codex"
metadata:
  author: organization
  version: "1.0"
allowed-tools: "Bash(jq:*) Read"
---

[Markdown instructions — procedural knowledge for the agent]
```

**Adoption by repo:**

| Repo | SKILL.md Compliance | Extensions |
|------|-------------------|------------|
| skillmatic-ai/awesome-agent-skills | 99% | +metadata, risk-levels |
| sickn33/antigravity-awesome-skills | 100% | +risk-levels, source attribution, workflow bundles |
| heilcheng/awesome-agent-skills | 95% | +tutorial links |
| skillcreatorai/Awesome-Agent-Skills | 100% | +structured directories |
| awesome-opencode/awesome-opencode | 60% | Custom YAML (OpenCode-specific divergence) |
| Ischca/awesome-agents-md | 0% | AGENTS.md format (Codex-only) |

### AGENTS.md — The Codex Niche

AGENTS.md originated as OpenAI's project-level instruction format for Codex CLI. It uses free-form markdown without YAML frontmatter, with cascading scope rules (global → repo → directory overrides). Content areas include tests, environment configuration, and safety rules.

**Platform support for AGENTS.md (February 2026):**

| Platform | Support Level |
|----------|--------------|
| Codex CLI | Native (first-class) |
| Cursor | Native |
| OpenCode | Native |
| Roo Code | Native |
| GitHub Copilot | Via policy configuration |
| Gemini CLI | Via settings.json |
| Claude Code | Via symlink (not native) |

**Key distinction**: AGENTS.md is a project configuration file (how should the agent behave in this repo?), not a portable skill format (how do I perform this task anywhere?). The two serve different purposes and are complementary.

### The Three-Layer Architecture (Key Insight)

The most significant architectural finding is that three complementary layers have emerged, not one:

| Layer | Format | Purpose | Analogy |
|-------|--------|---------|---------|
| **AGENTS.md** | Free-form markdown | How the agent should work (workflow, rules, project context) | Recipe collection for a kitchen |
| **Skills (.md)** | SKILL.md with YAML frontmatter | How to do specific tasks (procedural knowledge, portable) | Individual recipe cards |
| **MCP Tools** | JSON-RPC protocol | What capabilities are available (API access, external services) | Raw ingredients and appliances |

This layering resolves the apparent tension between SKILL.md and AGENTS.md — they aren't competing standards. AGENTS.md configures agent behavior for a project. Skills teach agents how to perform tasks. MCP provides the tools to execute. A well-configured agent uses all three.

### rulesync — The Config Translation Layer

The `rulesync` tool solves the multi-platform configuration problem by maintaining a single `.rulesync/*.md` source of truth and generating platform-specific files:

- Input: `.rulesync/*.md` (one canonical set of rules)
- Outputs: `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, `.cursorrules`, `.cline/rules`, `.roo/rules`
- Commands: `npx rulesync init`, `npx rulesync generate --cursor --claudecode --geminicli`

**Why this matters**: No perfect unification is possible because platforms optimize for different behaviors — Claude Code accepts verbose instructions, Cursor prefers concise rules, Gemini CLI needs JSON+markdown. Translation, not unification, is the pragmatic solution.

---

## Platform Coverage Matrix

Platform coverage varies dramatically across the ecosystem. Claude Code is saturated; many platforms are underserved.

### Coverage Tiers

| Tier | Coverage | Platforms |
|------|----------|-----------|
| **S (Saturated)** | 15+ collections | Claude Code |
| **A (Well-served)** | 10+ each | GitHub Copilot, Cursor, Gemini CLI |
| **B (Moderate)** | 5-9 each | Codex, Goose, Kiro, Letta |
| **C (Minimal)** | 2-4 each | OpenCode, Roo, Windsurf, Amp, Droid, Trae |
| **D (Underserved)** | 0-1 each | Aider, Cline, Continue |

### Per-Repo Platform Support

| Repository | Claude | Gemini | Codex | Cursor | Copilot | Windsurf | Amp | Aider | OpenCode |
|-----------|--------|--------|-------|--------|---------|----------|-----|-------|----------|
| sickn33/antigravity | ✓ | ✓ | ✓ | ✓ | ✓ | ? | ✓ | ✓ | ✓ |
| github/awesome-copilot | — | — | — | — | ✓ | — | — | — | — |
| skillmatic-ai | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| heilcheng | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | — |
| skillcreatorai | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| awesome-opencode | — | — | — | — | — | — | — | — | ✓ |
| Ischca/agents-md | ✓* | — | ✓ | — | — | — | — | — | — |

*Via symlink, not native support.

The Antigravity collection (sickn33) has the broadest platform coverage, consistent with its position as the highest-quality multi-platform repo. GitHub's awesome-copilot is intentionally Copilot-focused. awesome-opencode is OpenCode-only by design.

---

## Architecture Patterns

### Progressive Disclosure

The most elegant pattern in the ecosystem is progressive disclosure — loading skill content in stages to manage token budgets:

1. **Metadata layer** (~100 tokens): YAML frontmatter loaded at startup for skill discovery and routing
2. **Instructions layer** (<5,000 tokens): Markdown body loaded on skill activation when the agent needs the procedural knowledge
3. **Resources layer** (variable): Scripts, references, and assets loaded on-demand during execution

This three-stage loading means an agent with 100 installed skills pays ~10,000 tokens for discovery metadata but only loads full instructions for the 1-3 skills actually used per task. Compare this to monolithic CLAUDE.md approaches where all instructions are loaded into every context window regardless of relevance.

### Skill Composition (Proposed, Not Yet Standardized)

RFC #11919 from the OpenClaw community proposes dependency and composition fields for SKILL.md:

```yaml
requires:
  skills: ["git-operations", "code-review-basics"]
  interfaces: ["file-system", "version-control"]
optionalSkills: ["eslint-integration"]
provides: ["automated-pr-review"]
extends: "code-review-basics"
mixins: ["logging-fragment", "error-handling-fragment"]
```

Resolution would use topological sort with cycle detection and a depth cap of 5 levels. This is the most important unresolved standardization question — without composition, skills remain isolated procedures rather than composable building blocks.

### Distribution Pathways (4 Models)

| Pathway | Mechanism | Pros | Cons |
|---------|-----------|------|------|
| **Git + Symlink** | Clone repo, symlink to agent config dir | Full version control, offline | Manual updates, scaling nightmare |
| **NPX Installer** | `npx skills add [skill]` or `npx ai-agent-skills install` | One-command, cross-platform | Requires Node.js |
| **Marketplace APIs** | agentskill.sh, skills.sh, skillsmp.com | Discovery, search, ratings | Vendor lock-in risk, security trust |
| **MCP Server** | Dynamic schema loading, skill catalog endpoint | Runtime discovery, OAuth | Complexity, latency |

### Platform-Specific Behavior (Backwards-Compatible)

For skills that need platform-specific sections, HTML comments provide backwards-compatible conditional blocks:

```markdown
<!-- claude-code-only -->
### Claude Code Specific
Use the Claude Code artifact system for output.
<!-- /claude-code-only -->

<!-- cursor-only -->
### Cursor Specific
Use inline completions for suggestions.
<!-- /cursor-only -->
```

Platforms that don't recognize these comments simply render them as invisible HTML comments — the skill degrades gracefully rather than breaking.

---

## Market Dynamics

### Timeline: 12-Week Standard Convergence

| Date | Event | Significance |
|------|-------|-------------|
| Oct 2025 | Agent Skills launches as proprietary Anthropic feature | Claude Code exclusive |
| Dec 9, 2025 | Anthropic donates MCP to Agentic AI Foundation | Open standard precedent |
| Dec 18, 2025 | Agent Skills spec opened at agentskills.io (Apache 2.0) | Same playbook as MCP |
| Jan 29, 2026 | Anthropic publishes 32-page skill building guide | Ecosystem seeding |
| Feb 2026 (early) | skills.sh launches — 20K installs in 6 hours | Distribution hub emerges |
| Feb 2026 (mid) | 10 major platforms support SKILL.md | Universal adoption achieved |
| Feb 2026 (late) | ClawHub attack discovered — 341 malicious skills (12%) | Security crisis |

This is the Anthropic playbook: build it proprietary, prove it works, open-source it, become the ecosystem architect while competitors adopt your standard. MCP followed the same arc. The speed of adoption (Microsoft and OpenAI both adopted within 48 hours of the spec opening) suggests the industry was waiting for someone to define the standard rather than wanting to fight over it.

### Vendor Strategic Positions

**Anthropic — Ecosystem Architect**
- "Build, Open, Dominate" playbook executed twice (MCP, then Skills)
- 10 enterprise software partners at launch
- Controls the spec definition through the Agentic AI Foundation
- Strategic advantage: sets the standard others implement

**Microsoft — Platform Integrator**
- Integrated SKILL.md into VS Code (50M monthly developers), GitHub Copilot, Copilot CLI
- Adopted Anthropic's standard within 48 hours — no resistance, no proprietary counter-proposal
- Leverages GitHub + VS Code distribution gravity
- Strategic advantage: largest developer surface area

**Vercel — Distribution Leader**
- skills.sh achieved 20K installs in 6 hours at launch
- Snyk security partnership for skill scanning
- `npx skills` CLI for cross-platform installation
- Strategic advantage: developer trust, distribution momentum

**Google — Late Follower**
- Gemini CLI supports SKILL.md through Antigravity IDE integration
- 6+ months behind Microsoft/OpenAI in platform maturity
- Strategic advantage: Gemini model quality, Google Cloud enterprise reach

**OpenAI — Challenged**
- Adopted SKILL.md for ChatGPT and Codex CLI within 48 hours
- ClawHub marketplace compromised (341 malicious skills, 12% infection rate)
- Trust undermined at a critical moment in ecosystem formation
- Strategic advantage: ChatGPT user base, but developer trust damaged

### Porter's Five Forces

| Force | Assessment | Rationale |
|-------|-----------|-----------|
| **Threat of new entrants** | LOW | Format is trivial to adopt; distribution is consolidating around 3 hubs |
| **Supplier power** (skill creators) | MODERATE | Skills are commodities; no creator cartel; low switching cost to publish elsewhere |
| **Buyer power** (developers) | HIGH | Full portability via SKILL.md; zero switching cost between platforms |
| **Substitute threat** | MODERATE | MCP is complementary (tools layer), not a substitute for skills (knowledge layer) |
| **Competitive intensity** | HIGH but consolidating | 62+ repos competing; predicted to consolidate to ~3 major directories by Q3 2026 |

### Competitive Moat Shift

The convergence on SKILL.md has fundamentally changed where competitive advantage lives:

- **Before (Oct 2025)**: Platforms competed on exclusive skills — Claude Code had skills others didn't
- **After (Feb 2026)**: Skills are commodities; platforms now compete on reasoning quality, integration UX, execution reliability, and governance/security

This means the value has moved upstream from "what skills does the platform have?" to "how well does the platform execute skills?" — a shift that favors platforms with better models and better tooling integration.

---

## Overlap & Duplication Analysis

The ecosystem suffers from extreme duplication:

- **62 GitHub repos** named "awesome-claude-skills" or close variations
- **100+ total repos** across all "awesome-agent-skills" variants
- **70-80% content overlap** between the top repos
- **~600-700 truly unique skills** across all 7 analyzed repos combined
- **5 independent collections** confirmed; 2 are derivatives/aggregates (skillmatic-ai aggregates; skillcreatorai forked from ComposioHQ)

The 53,000+ number from agentskill.sh reflects indexing across multiple sources with massive deduplication needed. The 889 validated skills from sickn33/antigravity likely represents the most accurate count of genuinely distinct, quality-vetted skills in the ecosystem.

**Predicted consolidation**: ~3 major directories by Q3 2026, as network effects and security requirements favor concentration. The current fragmentation is a natural early-ecosystem pattern that won't sustain — developers will gravitate toward directories with security scanning, quality signals, and easy installation.

---

## Quality Red Flags

### Repos with Concerns

| Repo | Red Flag | Evidence |
|------|----------|----------|
| heilcheng/awesome-agent-skills | **Maintenance abandoned** | 18 commits lifetime; no updates despite ecosystem changes |
| skillmatic-ai/awesome-agent-skills | **Unverified claims** | "44K skills" headline; delivers zero actual skills (meta-links only) |
| skillcreatorai/Awesome-Agent-Skills | **Mass abandonment signal** | 3.6k forks but only 117 stars; forked from ComposioHQ; 3.7k npm downloads (niche) |
| Ischca/awesome-agents-md | **Narrow scope** | Codex-only; template collection, not a skill repository |

### Security Concerns

| Concern | Status | Impact |
|---------|--------|--------|
| **ClawHub attack** | 341 malicious skills (12% of 2,857 audited) | Single C&C at 91.92.242.30; targeted crypto/SSH credentials via social engineering |
| **No centralized CVE process** | No cross-repo vulnerability disclosure | GitHub repos have no coordinated security response |
| **agentskill.sh "44K" unaudited** | Two-layer scanning exists but coverage unknown | Scale makes comprehensive auditing impractical |
| **Community skills minimally vetted** | Even Antigravity's automated validation doesn't deep-review logic | Validation checks structure (YAML, sections) not behavior (what the skill actually does) |

The ClawHub incident is the ecosystem's wake-up call. A 12% infection rate in a major marketplace demonstrates that skill supply chain attacks are not theoretical — they're active. The Snyk partnership with skills.sh and agentskill.sh's discovery of the attack are positive signals, but the ecosystem lacks a coordinated security infrastructure comparable to what npm, PyPI, or Docker Hub have built over years.

---

## Strengths / Weaknesses / Opportunities / Threats

### Strengths

1. **Format convergence achieved** — SKILL.md is universal across 10+ platforms in 12 weeks, an adoption speed that suggests the format genuinely solves a real problem rather than being imposed by vendor lock-in.

2. **Progressive disclosure pattern is elegant** — The three-stage token loading (metadata → instructions → resources) is a genuine architectural innovation that solves the context window budget problem. No other convention in the agent ecosystem handles token economics this thoughtfully.

3. **Multiple distribution channels prevent single point of failure** — Git repos, npx installers, marketplace APIs, and MCP server distribution coexist. If one channel is compromised (as ClawHub was), others continue functioning.

4. **Three-layer architecture is principled** — The AGENTS.md / Skills / MCP separation follows clean abstraction boundaries (workflow rules / procedural knowledge / API capabilities). Each layer serves a distinct purpose without overlapping.

5. **Installation DX has matured rapidly** — From manual git clone to `npx skills add [name]` in months. The Vercel and Antigravity CLIs make skill installation comparable to package manager UX.

### Weaknesses

1. **Massive duplication across repos** — 62+ repos with 70-80% content overlap wastes developer discovery time and fragments community attention. No mechanism exists to redirect or consolidate.

2. **No standardized skill composition system** — RFC #11919 proposes `requires`, `provides`, `extends`, `mixins` but nothing is standardized. Skills remain isolated procedures that can't declare dependencies or compose into workflows.

3. **Security scanning is patchwork** — agentskill.sh has two-layer scanning, skills.sh has Snyk, but GitHub repos have no scanning at all. No centralized vulnerability disclosure or coordinated security response.

4. **Structural validation ≠ behavioral verification** — Even Antigravity's 5-point validation only checks YAML structure, required sections, and metadata — not what the skill actually instructs the agent to do. A malicious skill with perfect structure passes all validators.

5. **Platform-specific behavior is fragile** — HTML comment conditionals work but are invisible to most linters and formatters. No testing framework validates that platform-specific sections are correct for their target platforms.

### Opportunities

1. **Enterprise skill governance** — $500M+ addressable market for skill auditing, compliance, access control, and usage analytics. No established player yet. This is the obvious business opportunity the ecosystem is generating.

2. **Specialized domain collections** — Healthcare, finance, legal, and compliance-focused skill collections with domain-specific validation. Current repos are overwhelmingly general-purpose software development.

3. **Skill testing/CI/CD pipeline tooling** — Automated testing of skills across target platforms (does this skill produce correct behavior on Claude Code AND Cursor AND Gemini?). The combinatorial testing problem is unsolved.

4. **Behavioral security scanning** — Beyond structural validation: actually running skills in sandboxed environments and analyzing what they instruct agents to do. The ClawHub attack succeeded because validation checked format, not intent.

5. **Skill composition standardization** — Whoever standardizes the `requires`/`provides`/`extends` system in SKILL.md will shape how complex agent workflows are built. This is the most impactful open standardization question.

### Threats

1. **Supply chain attacks at scale** — The ClawHub precedent (12% infection rate) will attract more sophisticated attackers. Skills that pass structural validation but contain subtly malicious instructions are difficult to detect at scale.

2. **Vendor lock-in at the extension layer** — While SKILL.md is open, enterprise platforms may add proprietary extensions (custom metadata, DRM, usage tracking) that fragment the standard. Microsoft and OpenAI both have incentives to differentiate at the governance layer.

3. **Skill bloat and discoverability crisis** — 53,000+ indexed skills with ~600-700 unique means a 98.7% duplication rate. As the count grows, finding the right skill becomes harder than writing one from scratch. This is the npm/PyPI "too many packages" problem.

4. **Skill atrophy** — Organizations worry that heavy skill adoption erodes developer understanding of the underlying tools. If developers stop learning how to configure CI/CD because a skill handles it, the skill becomes a critical dependency they can't debug.

5. **Community curator burnout** — Individual maintainers (sickn33, heilcheng) bear disproportionate curation burden. heilcheng's 18-commit history suggests burnout has already occurred. If sickn33 stops maintaining Antigravity, the highest-quality collection degrades.

---

## Trajectory Predictions (18-Month)

### High Confidence (>80%)

1. **SKILL.md remains the universal standard** — No credible challenger exists. The format is simple enough that there's no reason to replace it, and Anthropic's stewardship through the Agentic AI Foundation provides governance continuity. Prediction: still dominant in August 2027.

2. **Distribution consolidates to ~3 hubs** — Network effects and security requirements favor concentration. Predicted survivors: Anthropic's official ecosystem (agentskills.io + anthropics/skills), Vercel's skills.sh (distribution + security), and GitHub's marketplace integration. Most standalone repos become feeders into these three.

3. **Enterprise governance tooling emerges as a new market** — Skill auditing, compliance, access control, and usage analytics. At least 3 funded startups will enter this space by Q4 2026. The $500M+ addressable market estimate is conservative given enterprise AI adoption trajectories.

### Medium Confidence (50-80%)

4. **Skill composition (dependencies/extends) gets standardized by Q3 2026** — The RFC exists, the need is clear, and Anthropic has the convening power to push it through. However, composition introduces complexity that may slow adoption — the current simplicity of SKILL.md is a feature.

5. **Community curators remain valuable for quality signal** — Despite consolidation, curated collections like sickn33/antigravity will serve as quality filters that marketplaces can't replace algorithmically. The "889 validated" signal is more useful than "53,000 indexed."

6. **Behavioral security scanning becomes table stakes** — Post-ClawHub, at least one major marketplace will implement sandboxed skill execution testing. Structural validation alone will be seen as insufficient by enterprise buyers.

### Lower Confidence (30-50%)

7. **AGENTS.md and SKILL.md formally merge or cross-reference** — A standardized way to declare "this AGENTS.md requires these skills" would unify the two formats. This requires OpenAI and Anthropic to collaborate on the spec.

8. **Skill atrophy becomes a documented organizational risk** — CTO-level concern about developer deskilling from over-reliance on skills. May drive demand for "educational mode" skills that explain what they're doing.

---

## Recommendations

### For Framework Builders

1. **Adopt SKILL.md unconditionally** — There is no reason to invent a proprietary skill format. The standard is open (Apache 2.0), well-documented, and supported by all 10 major platforms. Proprietary formats create friction with zero benefit.

2. **Use rulesync for multi-platform support** — If your tool needs to generate configs for multiple platforms, don't write platform-specific generators. rulesync already handles CLAUDE.md, AGENTS.md, GEMINI.md, .cursorrules, and .cline/rules from a single source.

3. **Implement progressive disclosure** — Load metadata at startup (~100 tokens/skill), instructions on activation (<5,000 tokens), and resources on-demand. This is the difference between a system that scales to 100+ installed skills and one that blows the context window at 10.

4. **Plan for skill composition** — Even though the RFC isn't standardized yet, structure your skills so that `requires` and `provides` fields can be added later. Skills that declare their dependencies will compose better when the standard lands.

### For This Knowledge Base

**Best-in-class repos to track:**
- **sickn33/antigravity-awesome-skills** (quality leader — 889 validated, 5-point validation, risk classification, workflow bundles)
- **github/awesome-copilot** (official authority — GitHub-backed, modular architecture, active maintenance)

**Repos to deprioritize:**
- **skillmatic-ai/awesome-agent-skills** (delivers zero actual skills despite "44K" headline)
- **heilcheng/awesome-agent-skills** (18 commits lifetime; abandoned)
- **skillcreatorai/Awesome-Agent-Skills** (forked repo with mass abandonment signal)

**Monitor for ecosystem shifts:**
- **skills.sh** (Vercel) — Distribution dominance trajectory; 20K-in-6-hours launch is the strongest growth signal in the ecosystem
- **Skill composition RFC** — When `requires`/`provides`/`extends` lands in the official spec, it changes how complex workflows are built
- **Enterprise governance startups** — First mover in skill auditing/compliance will likely define the category

### Cross-References to Existing Analyses

- **MCP server ecosystem** → `mcp-servers-research-quality-report.md` covers the tools layer that skills sit atop
- **Memory patterns** → `deep-dive-memory-systems.md` — skill state persistence overlaps with memory system design
- **Agent hierarchies** → `repo-analysis/gastown-framework-analysis.md` — Gas Town's multi-runtime support (6 CLIs) demonstrates the orchestration layer above skills
- **Subagent collections** → `best-of-breed-subagents.md` — subagents consume skills; quality of subagent definitions correlates with skill ecosystem maturity
