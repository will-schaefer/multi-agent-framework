# Best-of-Breed Subagents by Category

> **Collections compared:** 6 surveyed, 5 scored (1 derivative fork excluded), 4 independent sources
> **Categories:** 12 functional categories spanning development, operations, and coordination
> **Dimensions:** 6 scoring dimensions, weighted composite on a 10-point scale
> **Agents evaluated:** 48 primary agents + structural gap analysis across 4 collections
> **Tier system:** S (8.0+), A (6.5-7.99), B (5.0-6.49), C (3.5-4.99), D (<3.5)
>
> Last updated: Feb 2026

---

## Executive Summary

**lst97 is the best subagent collection.** With 33 agents — the smallest collection by far — it wins 7 of 12 functional categories, scores the most S-tier agents (5), and achieves the highest composite average (7.64). Its dominance stems from three systematic design patterns absent from larger collections: mandatory output templates per artifact type, a cross-cutting "Definition of Done" doctrine, and a 5-tier decision hierarchy (testability > readability > consistency > simplicity > reversibility).

**wshobson wins where orchestration matters.** Its TDD Cycle orchestrator (9.56) is the highest-scoring resource in the entire analysis — a 12-step phased workflow with state persistence, session resumption, and hard gate enforcement. It also leads in Frontend (React 19 + Next.js 15 specificity) and Refactoring (version-pair migration paths).

**VoltAgent wins on security governance.** Its security-auditor (8.50) achieves the highest score for any persona-based agent by getting one critical thing right: Read/Grep/Glob-only tool restrictions for an auditor role. This principle of audit independence — you don't give auditors write access — is a real-world security practice that every other collection violates.

**0xfurai is intentionally bounded.** With 138 technology-specific experts (jest-expert, docker-expert, pytorch-expert) and zero process-level agents, it has 4 structural gaps and 0 category wins. Within its scope, the pytorch-expert (6.80) demonstrates genuine deep specialization. This is a coherent design choice, not a deficiency.

**carlesalonso is a VoltAgent fork.** Confirmed derivative with ~99% shared content (Gemini CLI tool name substitutions only). sub-agents.directory mirrors VoltAgent's content through a Next.js web UI. Both receive VoltAgent's scores.

---

## Collections Profiled

### 1. VoltAgent/awesome-claude-code-subagents

| Metric | Value |
|--------|-------|
| **Agents** | 127+ across 10 categories |
| **Platform** | Claude Code |
| **Format** | YAML frontmatter (name, description, tools, model) + structured MD body (300-600 words) |
| **Model Routing** | Yes — opus/sonnet/haiku per agent |
| **Stars** | ~10,900 |
| **Distinctive Feature** | Read-only tool restrictions on security agents |

**Profile:** The largest Claude Code-native collection. Agents are behavioral specifications in third person with 8-dimension review checklists and JSON progress tracking schemas. Model routing is supported but inconsistently applied — some agents lack model fields despite the collection supporting routing. The security-auditor's deliberate Read/Grep/Glob-only restriction is the single best tool governance decision in the ecosystem.

### 2. 0xfurai/claude-code-subagents

| Metric | Value |
|--------|-------|
| **Agents** | 138 in a flat `agents/` directory |
| **Platform** | Claude Code |
| **Format** | YAML frontmatter (name, description, model) + 4-section body (Focus Areas, Approach, Quality Checklist, Output) |
| **Model Routing** | All agents use `claude-sonnet-4-20250514` |
| **Stars** | ~2,000 |
| **Distinctive Feature** | Technology-only scope — no process or cross-cutting agents |

**Profile:** The most disciplined scope boundary in the ecosystem. Every agent follows the `{technology}-expert.md` naming pattern (jest-expert, docker-expert, pytorch-expert). No code reviewer, no architect, no documentation agent, no orchestrator. This is a deliberate design choice: the collection provides implementation depth for specific technologies, not workflow roles. Where it competes, agents show genuine tool-specific knowledge (PyTorch autograd details, Jest snapshot strategies), but the flat Sonnet-only model routing and absent tool restrictions limit scores.

### 3. lst97/claude-code-sub-agents

| Metric | Value |
|--------|-------|
| **Agents** | 33 (smallest collection) |
| **Platform** | Claude Code |
| **Format** | YAML frontmatter + deep MD body (2000+ chars), named personas, MCP tool integration |
| **Model Routing** | Yes — sonnet/haiku per agent (intentional cost optimization) |
| **Stars** | ~300 |
| **Distinctive Feature** | Mandatory output templates, "Definition of Done" doctrine, decision hierarchy |

**Profile:** Quality over quantity. Every agent has a named persona (e.g., "Senior Staff Software Engineer"), a 5-tier decision priority framework, explicit MCP tool justification (context7, sequential-thinking), and per-artifact output templates. The haiku assignment for documentation-expert is the most architecturally intentional model routing decision observed — documentation is reasoning-light and token-heavy, making cost optimization appropriate. The collection's small size means category coverage is thinner (1-2 agents per category vs. 5-14), but depth per agent is unmatched.

### 4. wshobson/agents

| Metric | Value |
|--------|-------|
| **Agents** | 112 (55-65 unique after deduplication) across 73 plugins |
| **Platform** | Claude Code plugin system |
| **Format** | Plugin architecture with agents/, commands/, skills/ per plugin; marketplace.json registry |
| **Model Routing** | Yes — 4-tier (opus/sonnet/haiku/inherit) |
| **Stars** | ~28,700 |
| **Distinctive Feature** | Orchestrator commands (Conductor, TDD Cycle, Agent Teams) as top resources |

**Profile:** The ecosystem play. Unlike other collections that define agents only, wshobson includes orchestrators (multi-step workflows with state persistence), skills (reusable patterns), and a plugin marketplace. The Conductor orchestrator scored 92.5 in a [prior deep-dive](claudedocs/deep-dive-wshobson-agents.md). The TDD Cycle command is the highest-scoring resource in this analysis (9.56). Agent definitions themselves follow a capability-catalogue pattern (deep coverage lists, minimal output templates) that scores lower than lst97's methodology-first approach, but model routing (Opus for architects, Haiku for filler) shows intentional tiering.

### 5. sub-agents.directory (ayush-that)

| Metric | Value |
|--------|-------|
| **Agents** | 152 across 10 categories |
| **Platform** | Multi-platform (web UI) |
| **Format** | Copy-paste prompts wrapped in Next.js directory |
| **Stars** | ~94 |
| **Relationship** | **Mirrors VoltAgent content** — identical category structure and agent definitions |

**Profile:** A Next.js web UI wrapper around VoltAgent's agent definitions. Same 10 categories (01-core-development through 10-research-analysis), same agent filenames, same prompt bodies. Not a GitHub fork (GitHub API confirms `isFork: false`), but content is aggregated from VoltAgent without attribution. Scores are identical to VoltAgent.

### 6. carlesalonso/awesome-gemini-cli-subagents — EXCLUDED

**Verdict: Derivative fork, ~99% shared content with VoltAgent.**

Fork chain: `VoltAgent → sergarb1 → carlesalonso`. Changes limited to Gemini CLI tool name substitutions in YAML frontmatter (`Read` → `read_file`, etc.). No new agents, no new categories, no conceptual divergence. The repo description still reads "Claude Code subagents." Excluded from scoring.

---

## Scoring Methodology

### Six Dimensions

| Dimension | Weight | What It Measures |
|-----------|-------:|-----------------|
| **Prompt Depth** | **25%** | System prompt specificity, domain knowledge, workflow phases, failure mode handling |
| **Tool Restrictions** | **20%** | Granular tool permissions (read-only for reviewers, no Bash for auditors) vs. full access |
| **Specialization Quality** | **20%** | Narrow expert with methodology vs. relabeled generalist |
| **Actionability** | **15%** | Structured output formats (checklists, JSON, severity ratings) vs. unstructured prose |
| **Quality Gates** | **10%** | Explicit success criteria, verification steps, self-check mechanisms |
| **Model Routing** | **10%** | Appropriate model tier specified (Opus for complex reasoning, Haiku for lightweight tasks) |

### Tier Definitions

| Tier | Score Range | Meaning |
|------|-----------|---------|
| **S** | 8.0+ | Best-in-class — defines the standard for the category |
| **A** | 6.5–7.99 | High quality — daily-driver potential |
| **B** | 5.0–6.49 | Solid — fills a niche but has meaningful gaps |
| **C** | 3.5–4.99 | Basic — relabeled generalist or thin content |
| **D** | <3.5 | Minimal — could be replaced by a one-sentence prompt |

### Formula

```
Weighted Score = (PD × 0.25) + (TR × 0.20) + (SQ × 0.20) + (AC × 0.15) + (QG × 0.10) + (MR × 0.10)
```

When Model Routing is N/A (e.g., orchestrator commands that delegate to sub-agents), the 10% weight is redistributed proportionally across remaining dimensions.

---

## Per-Category Analysis

### 1. Code Review

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **lst97** | code-reviewer-pro | 9 | 6 | 9 | 8 | 8 | 5 | **7.75** | **A** |
| VoltAgent | code-reviewer | 7 | 3 | 7 | 6 | 7 | 9 | **6.25** | B |
| wshobson | code-reviewer | 8 | 2 | 8 | 5 | 4 | 9 | **6.05** | B |
| 0xfurai | — | — | — | — | — | — | — | **GAP** | — |

**Winner: lst97** (7.75). The only code reviewer with a named mentoring philosophy, "Definition of Done" gates, a 4-step review workflow, and explicit output format mandate. VoltAgent and wshobson both score Opus model routing (9) but fail on tool restrictions — giving full write+bash access to a reviewer role is a trust boundary violation. 0xfurai has no code review agent despite 138 agents.

---

### 2. Security Audit

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **VoltAgent** | security-auditor | 8 | **10** | 8 | 8 | 8 | 9 | **8.50** | **S** |
| lst97 | security-auditor | 9 | 4 | 9 | 10 | 9 | 8 | **8.05** | S |
| wshobson | security-auditor | 8 | 2 | 9 | 5 | 4 | 9 | **6.25** | B |
| 0xfurai | owasp-top10-expert | 5 | 3 | 7 | 7 | 6 | 7 | **5.60** | B |

**Winner: VoltAgent** (8.50). The decisive differentiator is Tool Restrictions: 10/10 for Read/Grep/Glob-only access. Audit independence — not giving auditors the ability to modify what they audit — is a real-world security principle. lst97 scores higher on Prompt Depth (9), Actionability (10, with CVE-anchored finding templates), and Quality Gates (9, with SDLC phase gates), but gives its auditor Write/Edit/Bash/Playwright access (TR: 4), undermining audit credibility.

---

### 3. Architecture & Design

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **lst97** | backend-architect | 9 | 5 | 9 | 10 | 8 | 8 | **8.15** | **S** |
| VoltAgent | architect-reviewer | 7 | 4 | 7 | 6 | 7 | 9 | **6.45** | B |
| wshobson | backend-architect | 9 | 2 | 9 | 8 | 5 | 3 | **6.45** | B |
| 0xfurai | — | — | — | — | — | — | — | **GAP** | — |

**Winner: lst97** (8.15). The mandatory 7-section output structure forces API contract samples (JSON request/response per endpoint), DDL schema examples, and technology comparisons — the only architecture agent producing verifiable deliverables rather than advisory prose. The 5-tier decision priority (Testability > Readability > Consistency > Simplicity > Reversibility) is an opinionated engineering philosophy absent from all competitors. wshobson has equal Prompt Depth (9) and Specialization Quality (9) but `model: inherit` and zero quality gates drop it to B-tier.

---

### 4. Testing & QA

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **wshobson** | tdd-cycle (orchestrator) | 10 | 8 | 10 | 10 | 10 | N/A | **9.56** | **S** |
| lst97 | qa-expert | 9 | 6 | 9 | 9 | 9 | 8 | **8.30** | S |
| VoltAgent | qa-expert | 8 | 7 | 7 | 7 | 8 | 8 | **7.45** | A |
| 0xfurai | jest-expert | 5 | 3 | 8 | 7 | 6 | 7 | **5.80** | B |

**Winner: wshobson tdd-cycle** (9.56). **Caveat:** This is an orchestrator command, not a persona agent — it operates at a different abstraction level. It defines a 12-step phased workflow with `.tdd-cycle/state.json` persistence, session resumption, configurable coverage thresholds, and four validation checklists with hard gate enforcement ("GATE: do not proceed unless..."). Comparing agents only: lst97 qa-expert (8.30) leads with 7 named output types and a "Definition of Done" doctrine. VoltAgent scores well on tool restrictions (7 — Bash is defensible for test execution).

---

### 5. Backend Development

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **lst97** | backend-architect | 8 | 5 | 8 | 8 | 8 | 5 | **7.35** | **A** |
| wshobson | backend-architect | 7 | 4 | 7 | 7 | 5 | 8 | **6.65** | A |
| VoltAgent | backend-developer | 7 | 6 | 7 | 7 | 7 | 4 | **6.55** | A |
| 0xfurai | fastapi-expert | 5 | 4 | 6 | 6 | 5 | 6 | **5.30** | B |

**Winner: lst97** (7.35). The decision-making priority chain, mandatory 7-section output, and hard quality gates (linting/type checks/security scans must pass before merge) set it apart. wshobson scores highest on Model Routing (Opus, correct for architectural complexity) but lacks output templates. 0xfurai's fastapi-expert is narrowly scoped to one framework — a strength for FastAPI users but not a general backend agent.

---

### 6. Frontend Development

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **wshobson** | frontend-developer | 8 | 5 | 8 | 7 | 6 | 8 | **7.30** | **A** |
| lst97 | frontend-developer | 7 | 7 | 7 | 7 | 7 | 5 | **7.00** | A |
| VoltAgent | frontend-developer | 7 | 5 | 7 | 7 | 6 | 4 | **6.35** | B |
| 0xfurai | react-expert | 4 | 4 | 5 | 5 | 4 | 6 | **4.65** | C |

**Winner: wshobson** (7.30). React 19 + Next.js 15 App Router specificity makes it the most current frontend agent in the ecosystem. Explicit WCAG 2.1/2.2 AA compliance, Core Web Vitals optimization methodology, and third-party integrations (NextAuth, Stripe, CMS platforms) with Opus model routing make it the production-readiest frontend agent. lst97 scores highest on tool restrictions (7) with explicit MCP tool justification.

---

### 7. DevOps & Infrastructure

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **lst97** | cloud-architect | 9 | 6 | 9 | 9 | 7 | 6 | **8.10** | **S** |
| wshobson | kubernetes-architect | 7 | 5 | 8 | 6 | 5 | 9 | **6.95** | A |
| VoltAgent | devops-engineer | 7 | 5 | 7 | 7 | 8 | 4 | **6.60** | A |
| 0xfurai | docker-expert | 5 | 4 | 6 | 6 | 5 | 6 | **5.30** | B |

**Winner: lst97** (8.10). The 8-step cognitive processing framework (requirement analysis → strategic planning → cost-conscious design → security by design → automate → design for failure → deliverables → summarize) is unique in the dataset. Mandatory 7-section deliverable including ASCII architecture diagrams, monthly cost breakdowns with savings analysis, and DR runbooks. FinOps + multi-cloud + Terraform in a single agent with explicit MCP integration (sequential-thinking for complex analysis). VoltAgent scores strongest on Quality Gates (8) with numeric SLAs (99.9% uptime, 100% automation).

---

### 8. Database

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **lst97** | database-optimizer | 8 | **9** | 8 | 8 | 8 | 5 | **7.95** | **A** |
| wshobson | database-architect | 7 | 5 | 8 | 7 | 6 | 7 | **6.90** | A |
| VoltAgent | database-optimizer | 7 | 5 | 7 | 7 | 8 | 4 | **6.55** | A |
| 0xfurai | postgres-expert | 5 | 4 | 6 | 5 | 5 | 6 | **5.20** | B |

**Winner: lst97** (7.95). The explicit prohibition on data modification queries (NO UPDATE/DELETE/INSERT/TRUNCATE) is the most precise and safety-conscious tool restriction in the entire analysis — the only database agent that enforces a read-only analysis stance. "Measure don't guess" methodology with mandatory EXPLAIN ANALYZE before recommendations, plus three standardized output formats per recommendation type. wshobson covers the broadest technology range (relational + NoSQL + time-series + graph + search) with CAP theorem analysis.

---

### 9. Data & ML

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **lst97** | data-engineer | 9 | 7 | 8 | 9 | 8 | 6 | **8.15** | **S** |
| 0xfurai | pytorch-expert | 7 | 6 | 8 | 7 | 7 | 5 | **6.80** | A |
| wshobson | ml-engineer | 7 | 5 | 7 | 6 | 6 | 6 | **6.35** | B |
| VoltAgent | data-scientist | 6 | 5 | 6 | 6 | 7 | 7 | **6.10** | B |

**Winner: lst97** (8.15). Per-artifact output templates (Airflow DAG script, Spark app, SQL DDL, Terraform config, cost estimation) with explicit fail-fast and idempotency philosophy. 0xfurai's pytorch-expert is the strongest single-library specialist in the analysis — genuine autograd, custom loss, GPU optimization depth. This is the one category where 0xfurai's technology-specific focus pays clear dividends.

---

### 10. Documentation

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **lst97** | documentation-expert | 8 | 6 | 7 | 8 | 6 | 7 | **7.30** | **A** |
| VoltAgent | documentation-engineer | 7 | 6 | 7 | 7 | 8 | 7 | **7.05** | A |
| wshobson | docs-architect | 7 | 7 | 8 | 7 | 6 | 6 | **7.05** | A |
| 0xfurai | — | — | — | — | — | — | — | **GAP** | — |

**Winner: lst97** (7.30). Haiku model assignment is the most architecturally intentional decision in this category — documentation is reasoning-light and token-heavy. 13-artifact output taxonomy spanning 4 audience types. VoltAgent scores strongest on Quality Gates (8) with embedded SLAs (94%+ query resolution, WCAG AA, <2s load). wshobson's docs-architect is the narrowest scope — specifically codebase-to-architecture documentation rather than general technical writing.

---

### 11. Refactoring & Modernization

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **wshobson** | legacy-modernizer | 8 | 6 | 8 | 8 | 8 | 7 | **7.70** | **A** |
| VoltAgent | refactoring-specialist | 7 | 6 | 7 | 7 | 7 | 7 | **6.90** | A |
| lst97 | legacy-modernizer | 7 | 5 | 8 | 6 | 7 | 5 | **6.55** | A |
| 0xfurai | — | — | — | — | — | — | — | **GAP** | — |

**Winner: wshobson** (7.70). Version-pair specificity (jQuery→React, Java 8→17, Python 2→3, stored procs→ORMs) is the highest signal of genuine specialization. Six-item structured output format with per-phase rollback procedures is the most actionable. "Never break existing functionality without migration path" is a hard, verifiable constraint; feature flags for gradual rollout adds an operational gate. VoltAgent's refactoring-specialist is the stronger pure-refactoring agent (code smell taxonomy, behavior preservation focus) vs. wshobson's modernization emphasis.

---

### 12. Meta-Orchestration

| Collection | Agent | PD | TR | SQ | AC | QG | MR | **Score** | Tier |
|---|---|--:|--:|--:|--:|--:|--:|--:|:--:|
| **VoltAgent** | multi-agent-coordinator | 8 | 6 | 8 | 7 | 9 | 7 | **7.65** | **A** |
| wshobson | conductor-validator | 6 | 9 | 6 | 8 | 9 | 9 | **7.45** | A |
| lst97 | agent-organizer | 7 | 8 | 7 | 8 | 6 | 5 | **7.00** | A |
| 0xfurai | — | — | — | — | — | — | — | **GAP** | — |

**Winner: VoltAgent** (7.65). The only agent with genuine multi-agent coordination primitives (scatter-gather, fork-join, pub-sub) and fault-tolerance architecture (circuit breakers, checkpoints). Embedded SLA targets (99.9% message delivery, 5% coordination overhead cap, 100% deadlock prevention) are the most verifiable quality gates in the category. wshobson's conductor-validator scores highest on tool restrictions (9 — read-only with justified Bash exception) and model routing (9 — Opus for systematic validation), but is a validator of orchestration artifacts, not an orchestrator itself. lst97's agent-organizer has the strongest anti-implementation constraint ("does not directly implement solutions or modify code").

---

## Cross-Cutting Observations

### 1. Tool Restrictions Are the Weakest Dimension Across All Collections

Only 3 agents in the entire analysis have genuinely appropriate tool restrictions:
- **VoltAgent security-auditor** (10/10) — Read/Grep/Glob only
- **lst97 database-optimizer** (9/10) — explicit NO UPDATE/DELETE/INSERT/TRUNCATE
- **wshobson conductor-validator** (9/10) — read-only with justified Bash exception

Every other agent has either full default access or overly broad tool sets. This is the single largest quality gap in the subagent ecosystem. Collections that enforce the principle "match tool permissions to role requirements" score dramatically higher.

### 2. Prompt Depth Distribution Is Bimodal

| Collection | Avg Prompt Depth | Pattern |
|---|---|---|
| lst97 | 8.3 | 2000+ chars, named methodologies, decision frameworks |
| wshobson | 7.6 | Capability catalogues with named tools, agent dependency chains |
| VoltAgent | 7.2 | Structured checklists with quantified targets, JSON schemas |
| 0xfurai | 5.3 | 4-section template (Focus/Approach/Checklist/Output), formulaic |

The gap between lst97/wshobson (methodology-first) and 0xfurai (template-first) is the strongest predictor of overall score. VoltAgent sits in between — structured but not methodology-driven.

### 3. Model Routing Is Underutilized

| Collection | Routing Support | Best Practice |
|---|---|---|
| lst97 | Yes (sonnet/haiku) | Haiku for documentation-expert — correct cost optimization |
| wshobson | Yes (opus/sonnet/haiku/inherit) | Opus for kubernetes-architect — correct complexity match |
| VoltAgent | Yes (opus/sonnet/haiku) | Opus for security-auditor — correct for multi-framework compliance |
| 0xfurai | All Sonnet | No differentiation |

The most impactful routing decisions: lst97's Haiku for documentation (cost-correct), wshobson's Opus for TDD orchestration (complexity-correct), VoltAgent's Opus for security audit (stakes-correct). 0xfurai's flat Sonnet assignment misses easy wins — pytorch-expert should be Opus for complex gradient analysis.

### 4. Quality Gate Rarity

Only 4 agents achieve Quality Gate scores of 9+:
1. wshobson tdd-cycle (10) — 4 named validation checklists with hard gate language
2. lst97 qa-expert (9) — "Definition of Done" + 7 deliverable types
3. lst97 security-auditor (9) — 6-phase SDLC gate
4. VoltAgent multi-agent-coordinator (9) — numeric SLA targets as gates

The pattern: quality gates require prescriptive process design, not just capability lists. Collections that define "what must be true before proceeding" consistently outscore those that list "what the agent can do."

### 5. Structural Gaps Reveal Design Philosophy

| Collection | Gaps | Interpretation |
|---|---|---|
| 0xfurai | Code Review, Architecture, Documentation, Refactoring, Meta-Orchestration (5) | Technology-implementation focus; no process or cross-cutting roles |
| VoltAgent | None | Broadest coverage |
| lst97 | None (but thin in some categories) | Complete coverage despite small size |
| wshobson | None (but duplicates inflate count) | Broad coverage through plugin system |

0xfurai's gaps are systematic — all absent categories are process-level or cross-cutting roles. The collection is optimized for "help me use this specific technology" rather than "help me follow this workflow." This is the right choice for some teams and the wrong choice for others.

---

## Recommendation Matrix

| If you need... | Use this | Collection | Score | Why |
|---|---|---|--:|---|
| **Best overall subagent collection** | (all agents) | **lst97** | 7.64 avg | 7/12 category wins, 5 S-tier agents, smallest collection but highest quality |
| **Best code reviewer** | code-reviewer-pro | lst97 | 7.75 | Named mentoring philosophy, Definition of Done, 4-step workflow |
| **Best security auditor** | security-auditor | VoltAgent | 8.50 | Only auditor with read-only tool restrictions — audit independence matters |
| **Best architecture agent** | backend-architect | lst97 | 8.15 | Mandatory 7-section output with API contract samples and DDL schemas |
| **Best testing workflow** | tdd-cycle | wshobson | 9.56 | 12-step orchestrator with state persistence, session resumption, hard gates |
| **Best testing agent** | qa-expert | lst97 | 8.30 | 7 named output types, Definition of Done doctrine, Playwright integration |
| **Best backend agent** | backend-architect | lst97 | 7.35 | Decision priority chain, mandatory output structure, hard quality gates |
| **Best frontend agent** | frontend-developer | wshobson | 7.30 | React 19 + Next.js 15, WCAG 2.1/2.2 AA, Core Web Vitals, Opus model |
| **Best DevOps agent** | cloud-architect | lst97 | 8.10 | 8-step cognitive framework, FinOps, ASCII diagrams, DR runbooks |
| **Best database agent** | database-optimizer | lst97 | 7.95 | Read-only enforcement, EXPLAIN ANALYZE mandate, 3 output formats |
| **Best ML/data agent** | data-engineer | lst97 | 8.15 | Per-artifact templates, fail-fast philosophy, idempotency requirement |
| **Best documentation agent** | documentation-expert | lst97 | 7.30 | Haiku model (cost-correct), 13-artifact taxonomy, multi-audience |
| **Best refactoring agent** | legacy-modernizer | wshobson | 7.70 | Version-pair specificity, per-phase rollback, feature flag gates |
| **Best orchestration agent** | multi-agent-coordinator | VoltAgent | 7.65 | Coordination primitives, fault tolerance, numeric SLA targets |
| **Best PyTorch specialist** | pytorch-expert | 0xfurai | 6.80 | Autograd, custom losses, GPU optimization — genuine deep specialization |
| **Best Jest specialist** | jest-expert | 0xfurai | 5.80 | Snapshot strategies, watch mode TDD, parallel execution specifics |
| **Maximum breadth, minimum effort** | (install all) | VoltAgent | 6.87 avg | 127+ agents, all 12 categories covered, no gaps |
| **Maximum depth, minimum count** | (install all) | lst97 | 7.64 avg | 33 agents, all 12 categories, highest per-agent quality |

---

## Composite Collection Ranking

| # | Collection | Categories Won | S-Tier Agents | Avg Score | Coverage | Tier |
|--:|---|--:|--:|--:|---|:--:|
| **1** | **lst97** | **7** | **5** | **7.64** | 12/12 | **A** |
| **2** | **wshobson** | **3** | **1** | **7.06** | 12/12 | **A** |
| **3** | **VoltAgent** | **2** | **1** | **6.87** | 12/12 | **A** |
| **4** | **0xfurai** | **0** | **0** | **5.52** | 7/12 | **B** |

### Full Score Matrix

| Category | lst97 | wshobson | VoltAgent | 0xfurai |
|---|--:|--:|--:|--:|
| 1. Code Review | **7.75** (A) | 6.05 (B) | 6.25 (B) | GAP |
| 2. Security Audit | 8.05 (S) | 6.25 (B) | **8.50** (S) | 5.60 (B) |
| 3. Architecture & Design | **8.15** (S) | 6.45 (B) | 6.45 (B) | GAP |
| 4. Testing & QA | 8.30 (S) | **9.56** (S) | 7.45 (A) | 5.80 (B) |
| 5. Backend Development | **7.35** (A) | 6.65 (A) | 6.55 (A) | 5.30 (B) |
| 6. Frontend Development | 7.00 (A) | **7.30** (A) | 6.35 (B) | 4.65 (C) |
| 7. DevOps & Infrastructure | **8.10** (S) | 6.95 (A) | 6.60 (A) | 5.30 (B) |
| 8. Database | **7.95** (A) | 6.90 (A) | 6.55 (A) | 5.20 (B) |
| 9. Data & ML | **8.15** (S) | 6.35 (B) | 6.10 (B) | 6.80 (A) |
| 10. Documentation | **7.30** (A) | 7.05 (A) | 7.05 (A) | GAP |
| 11. Refactoring | 6.55 (A) | **7.70** (A) | 6.90 (A) | GAP |
| 12. Meta-Orchestration | 7.00 (A) | 7.45 (A) | **7.65** (A) | GAP |
| **Average** | **7.64** | **7.06** | **6.87** | **5.52** |

---

## Methodology Notes

- Scores reflect analysis of agent definitions fetched from GitHub repositories as of Feb 2026
- Each score has a 1-sentence justification recorded per dimension per agent (48 agents × 6 dimensions = 288 justifications)
- Star counts are approximate and shift daily
- **Weights prioritize operational quality:** Prompt Depth (25%) + Tool Restrictions (20%) + Specialization Quality (20%) = 65% of score reflects how well the agent is engineered, not just what it claims to do
- **Tool Restrictions** at 20% weight is the most controversial dimension — it penalizes collections that give reviewers and auditors write access, which is common practice but violates security principles
- **Model Routing** at 10% rewards intentional cost optimization (Haiku for docs) and complexity matching (Opus for architecture) equally — both are signals of engineering thoughtfulness
- The wshobson tdd-cycle orchestrator (9.56) is the only non-persona resource scored; its MR weight was redistributed proportionally, which inflates its score ~0.3 points vs. a hypothetical agent-only comparison
- sub-agents.directory receives identical scores to VoltAgent; carlesalonso is excluded as a derivative fork
- The 0xfurai average (5.52) is calculated across its 7 covered categories only, not penalized for structural gaps — but the 5 gaps are noted as a coverage limitation
- Three categories (Code Review, Security Audit, Testing & QA) received second-pass cross-validation confirming genuine score differentiation (spreads of 1.70, 2.90, and 3.76 respectively)

---

## Performance Benchmark

### Definition Quality vs. Runtime Performance

The scores in this document measure **definition quality** — how well each agent is *specified* (prompt depth, tool restrictions, specialization, output templates, quality gates, model routing). A separate framework exists for measuring **runtime performance** — how well each agent actually *performs* on standardized tasks.

**See:** [`subagent-performance-benchmark.md`](subagent-performance-benchmark.md)

### What the Benchmark Adds

| This Document | The Benchmark |
|---------------|---------------|
| Scores agent *specifications* | Scores agent *outputs* |
| 6 definition dimensions | 5 performance dimensions (orthogonal) |
| Analyzed once per agent version | Measured per task execution |
| Expert analysis of .md files | Task execution + output scoring |

### How to Use Together

1. **Read this document first** to understand which agents are well-engineered and why
2. **Run the benchmark** on agents of interest to see if definition quality translates to output quality
3. **Compare scores** using the pre-filled Correlation Scorecard in the benchmark document — all 42 definition scores from this analysis are already loaded
4. **Compute Pearson correlation** to test the hypothesis: does definition quality predict runtime quality?

### The Core Hypothesis

**Definition quality predicts runtime quality.** If true (r > 0.7), investing in prompt engineering, tool restrictions, and output templates pays dividends in actual agent performance. If false (r < 0.4), the field is optimizing the wrong metric — better prompts don't make better agents, and other factors (model selection, task decomposition, context management) matter more.

The most valuable finding will be the **divergence cases** — agents where definition and performance scores don't match. A high-definition, low-performance agent suggests over-specification. A low-definition, high-performance agent suggests the model is doing the heavy lifting regardless of prompt quality.
