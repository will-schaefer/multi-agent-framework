# Deep Dive: wshobson/agents

**Analysis Date:** February 17, 2026
**Methodology:** Multi-perspective consensus (3 independent analysts: Cataloger, Quality Analyst, Practitioner)
**Parent Analysis:** [Business Panel Top 30](business-panel-top30-analysis.md) — Tier S (85.0)

---

## Table of Contents

1. [Repo Overview](#1-repo-overview)
2. [Complete Resource Inventory](#2-complete-resource-inventory)
3. [Scoring Methodology](#3-scoring-methodology)
4. [The Consensus Top 20](#4-the-consensus-top-20)
5. [Category Breakdown](#5-category-breakdown)
6. [Notable Exclusions](#6-notable-exclusions)
7. [Practitioner Recommendations](#7-practitioner-recommendations)
8. [Cross-Analyst Disagreements & Resolutions](#8-cross-analyst-disagreements--resolutions)
9. [The Inflation Problem](#9-the-inflation-problem)

---

## 1. Repo Overview

### Purpose & Position

`wshobson/agents` is the **largest single-repo collection** of Claude Code agents, skills, orchestrators, and tools in the ecosystem. It positions itself as a comprehensive plugin marketplace with 73 domain-specific plugins.

**However, our analysis reveals a critical finding: the headline resource counts are inflated by 40-50% through cross-plugin duplication.** The same agent files (e.g., `code-reviewer.md`) appear byte-for-byte identical across 5-7 different plugins. The actual unique resource count is significantly lower than advertised.

### Key Metrics

| Metric | Value |
|--------|-------|
| Stars | 28,728 |
| Forks | 3,100 |
| Language | Markdown (agents/skills), Python (1 tool) |
| Created | ~2025 |
| Last Push | Recent (active) |
| License | Not specified |
| Structure | Plugin-based monorepo with marketplace.json |

### Claimed vs. Verified Resource Counts

| Category | Claimed | Cataloger Verified | After Deduplication (est.) |
|----------|---------|--------------------|---------------------------|
| Plugins | 73 | 67-73 | 67-73 (no duplication at plugin level) |
| Agents | 112 | ~112 | **55-65 unique** |
| Skills | 146 | 115 documented | ~100-115 unique |
| Tools | 79 | **1** (yt-design-extractor.py) | **1** |
| **Total** | **~350+** | ~300 | **~220-250 unique** |

The "79 tools" claim is the most egregious inflation — the `tools/` directory contains exactly **1 Python script** (`yt-design-extractor.py`) and a `requirements.txt`.

### Architecture

**Plugin-based monorepo** organized under `plugins/` with 67-73 domain-specific directories. Each plugin contains:
- `marketplace.json` — plugin metadata
- `agents/` — agent definition markdown files
- `commands/` — orchestrator/command definitions
- `skills/` — skill definition markdown files

A top-level `docs/` directory contains comprehensive documentation:
- `agents.md` (28KB) — agent catalog
- `agent-skills.md` (25KB) — skills catalog
- `plugins.md` (20KB) — plugin catalog
- `architecture.md` (13KB) — architectural overview
- `usage.md` (16KB) — usage guide

A `marketplace.json` (34KB) at root registers all plugins for the Claude Code plugin system.

---

## 2. Complete Resource Inventory

### Plugin Categories (67-73 plugins)

| Domain | Plugin Count | Notable Plugins |
|--------|-------------|-----------------|
| **Development** | 5 | debugging-toolkit, backend-development, frontend-mobile-development |
| **Documentation** | 3 | code-documentation, c4-architecture |
| **Workflows** | 4 | **conductor**, git-pr-workflows, full-stack-orchestration, tdd-workflows |
| **Testing & Quality** | 5 | unit-testing, code-review-ai, comprehensive-review, performance-testing-review |
| **Utilities** | 4 | code-refactoring, dependency-management, error-debugging, team-collaboration |
| **AI & ML** | 4 | llm-application-dev, agent-orchestration, context-management, machine-learning-ops |
| **Data** | 4 | data-engineering, data-validation-suite, database-design, database-migrations |
| **Operations** | 4 | incident-response, error-diagnostics, distributed-debugging, observability-monitoring |
| **Infrastructure** | 7 | deployment-strategies, kubernetes-operations, cloud-infrastructure, cicd-automation |
| **Security** | 4 | security-scanning, security-compliance, backend-api-security, frontend-mobile-security |
| **Modernization** | 2 | framework-migration, codebase-cleanup |
| **API** | 2 | api-scaffolding, api-testing-observability |
| **Marketing/SEO** | 4 | seo-content-creation, seo-technical-optimization, content-marketing |
| **Business** | 3 | business-analytics, hr-legal-compliance, customer-sales-automation |
| **Languages** | 7 | python-development, javascript-typescript, systems-programming, jvm-languages, functional-programming |
| **Specialized** | 5 | blockchain-web3, quantitative-trading, payment-processing, game-development, accessibility-compliance |

### Skills Inventory (115 verified)

Skills are distributed across 27 domain categories. Largest categories:

| Category | Count | Standout Skills |
|----------|-------|----------------|
| Developer Essentials | 11 | git-advanced-workflows, auth-implementation-patterns, monorepo-management |
| Backend Development | 9 | architecture-patterns, saga-orchestration, cqrs-implementation |
| UI Design | 9 | design-system-patterns, responsive-design, interaction-design |
| LLM Application Dev | 8 | rag-implementation, prompt-engineering-patterns, embedding-strategies |
| Cloud Infrastructure | 8 | terraform-module-library, cost-optimization, istio-traffic-management |
| Python Development | 5 | async-python-patterns, uv-package-manager |
| Security Scanning | 5 | stride-analysis-patterns, attack-tree-construction |
| Payment Processing | 4 | stripe-integration, pci-compliance |
| CI/CD Automation | 4 | github-actions-templates, secrets-management |
| Kubernetes Operations | 4 | k8s-manifest-generator, gitops-workflow |

### Tools Inventory (1 actual tool)

| Tool | Description | Size |
|------|-------------|------|
| **yt-design-extractor.py** | YouTube design pattern extractor | 28KB |

### Orchestrators/Commands

Orchestrators are embedded within plugins as `commands/` directories. The most significant:

| Orchestrator | Plugin | Description |
|-------------|--------|-------------|
| **Conductor** | conductor | Context-driven development with persistent project artifacts, track-based task management, resumable state |
| **Full-Stack Feature** | full-stack-orchestration | End-to-end feature orchestration from DB to frontend |
| **Agent Teams** | team-collaboration | Parallel multi-agent workflows with 7 team presets and file ownership |
| **TDD Cycle** | tdd-workflows | 12-step red-green-refactor with phase checkpoints and persistent state |
| **Team Debug (ACH)** | debugging-toolkit | Analysis of Competing Hypotheses methodology for debugging |
| **C4 Architecture** | c4-architecture | Architectural documentation with code analysis and diagram generation |

---

## 3. Scoring Methodology

### Multi-Perspective Approach

| Analyst | Focus | Key Question |
|---------|-------|-------------|
| **Cataloger** | Completeness | "What's actually in here? Are the numbers real?" |
| **Quality Analyst** | Technical depth | "Quality collection or quantity play?" |
| **Practitioner** | Real-world value | "Of 350+ resources, which 20 matter?" |

### Weighted Consensus Formula

| Criterion | Weight | Description |
|-----------|--------|-------------|
| **Utility** | 25% | Real-world usefulness to practitioners |
| **Implementation Quality** | 25% | Prompt craft, depth, edge case handling |
| **Documentation** | 20% | Clarity of purpose and usage |
| **Uniqueness** | 15% | Can't easily get this elsewhere |
| **Maintenance Signal** | 15% | Active development, responsiveness |

### Quality Distribution (from Quality Analyst sampling)

The Quality Analyst sampled 36 resources across all categories and found a **30/50/20 split:**

| Tier | % of Resources | Description |
|------|---------------|-------------|
| **Genuinely excellent** | 30% | Real domain expertise, non-obvious insights, production-ready patterns |
| **Competent but formulaic** | 50% | Follow identical structural template, comprehensive but generic capability lists |
| **Thin/filler** | 20% | Could be replaced by a single-sentence prompt |

**Overall repo quality: 65/100**

---

## 4. The Consensus Top 20

Ranked by weighted consensus across all three analyst perspectives.

| Rank | Resource | Type | Utility | Quality | Uniqueness | **Score** | Verdict |
|------|----------|------|---------|---------|------------|-----------|---------|
| **1** | **Conductor** | Orchestrator | 95 | 90 | 92 | **92.5** | Crown jewel of the repo |
| **2** | **Agent Teams** | Orchestrator | 88 | 85 | 85 | **86.2** | Best multi-agent workflow |
| **3** | **TDD Cycle** | Orchestrator | 85 | 88 | 80 | **84.8** | Rigorous 12-step process |
| **4** | **Full-Stack Feature** | Orchestrator | 82 | 85 | 78 | **82.2** | End-to-end orchestration |
| **5** | **reverse-engineer** | Agent | 80 | 88 | 85 | **83.8** | Real domain expertise |
| **6** | **backtesting-frameworks** | Skill | 78 | 90 | 82 | **83.0** | 400+ lines of production Python |
| **7** | **Team Debug (ACH)** | Orchestrator | 80 | 82 | 80 | **80.8** | ACH methodology for debugging |
| **8** | **kubernetes-architect** | Agent | 78 | 85 | 72 | **79.0** | Deep K8s expertise |
| **9** | **bash-pro** | Agent | 82 | 82 | 70 | **79.2** | Genuine shell expertise |
| **10** | **security-auditor** | Agent | 78 | 80 | 72 | **77.4** | Real security knowledge |
| **11** | **postmortem-writing** | Skill | 75 | 82 | 78 | **78.0** | Blameless postmortem structure |
| **12** | **C4 Architecture** | Orchestrator | 75 | 80 | 75 | **77.0** | Architectural documentation |
| **13** | **minecraft-bukkit-pro** | Agent | 70 | 85 | 90 | **79.5** | Niche but deeply expert |
| **14** | **rag-implementation** | Skill | 75 | 78 | 65 | **74.0** | Practical RAG patterns |
| **15** | **terraform-module-library** | Skill | 72 | 75 | 62 | **71.0** | Reusable IaC modules |
| **16** | **context-driven-development** | Skill | 70 | 78 | 72 | **72.8** | Conductor's methodology |
| **17** | **architecture-patterns** | Skill | 72 | 75 | 58 | **69.8** | Clean/Hex/DDD patterns |
| **18** | **git-advanced-workflows** | Skill | 70 | 72 | 55 | **67.0** | Beyond basic git |
| **19** | **auth-implementation-patterns** | Skill | 72 | 70 | 55 | **67.0** | JWT/OAuth2/RBAC guide |
| **20** | **stride-analysis-patterns** | Skill | 68 | 75 | 70 | **70.5** | Threat modeling methodology |

### Rationale for Top 5

#### #1 — Conductor (92.5)

Both analysts independently identified this as the "crown jewel." It's a full context-driven development system with:
- Persistent project artifacts (product context, active context, progress tracking)
- Track-based task management (features, bugs, chores, refactors)
- Resumable state across sessions
- Phased implementation workflow

This isn't a prompt — it's a development methodology encoded as an orchestrator. **All three analysts ranked it #1.**

#### #2 — Agent Teams (86.2)

Parallel multi-agent workflows with 7 team presets (full-stack, frontend, backend, data, DevOps, security, mobile) and file ownership management. Solves the real problem of coordinating multiple agents without conflicts.

#### #3 — TDD Cycle (84.8)

A rigorous 12-step red-green-refactor workflow with phase checkpoints, persistent state, and verification gates. Not just "write tests first" — it enforces a disciplined process that even experienced TDD practitioners would find valuable.

#### #4 — Full-Stack Feature (82.2)

End-to-end feature orchestration from database migrations through API endpoints to frontend components. Coordinates the full stack rather than working on layers independently.

#### #5 — reverse-engineer (83.8)

One of the few agents with genuine domain expertise. The Quality Analyst specifically flagged this as showing real knowledge of binary analysis, disassembly patterns, and reverse engineering workflows — not just a capability list.

---

## 5. Category Breakdown

### By Resource Type (Quality Analyst scores)

| Category | Avg Quality | Count Sampled | Verdict |
|----------|------------|---------------|---------|
| **Orchestrators/Commands** | 82/100 | 7 | **Best category** — real workflow value |
| **Skills with runnable code** | 80/100 | 3 | Strong where code is included |
| **Domain-expert agents** | 85/100 | 5 | Excellent in niche domains |
| **Formulaic agents** | 55/100 | 10+ | Template-generated feel |
| **Thin/filler agents** | 35/100 | 5+ | Could be a one-sentence prompt |
| **Tools** | N/A | 1 | Category essentially empty |

### Model Assignment as Quality Signal

The Quality Analyst discovered a revealing pattern: the repo's marketplace.json assigns Claude model tiers to each agent, which serves as an **internal quality ranking:**

| Model Tier | Meaning | Example Agents |
|-----------|---------|----------------|
| **opus** | Genuinely valued — complex reasoning needed | reverse-engineer, security-auditor, kubernetes-architect |
| **sonnet** | Mid-tier — competent but not critical | most domain agents |
| **haiku** | Low-priority filler — simple enough for smallest model | debugger, content-marketer, seo agents |

**This is a useful heuristic for practitioners:** if the repo's own author assigned haiku to an agent, it's probably not worth installing.

### Domain Strength Map

| Domain | Strength | Why |
|--------|----------|-----|
| **DevOps/Infrastructure** | Strong | K8s, Terraform, CI/CD skills show real expertise |
| **Security** | Strong | STRIDE, attack trees, threat modeling — genuine methodology |
| **Backend Architecture** | Strong | CQRS, saga, event sourcing patterns are well-done |
| **Quantitative Finance** | Strong | backtesting-frameworks has 400+ lines of production Python |
| **Reverse Engineering** | Strong | Deep binary analysis knowledge |
| **Frontend/UI** | Moderate | Competent but formulaic, follows template |
| **ML/AI** | Moderate | Three nearly identical ML agents (ml-engineer, data-scientist, mlops-engineer) |
| **Marketing/SEO** | Weak | Generic advice, no real domain expertise |
| **Business** | Weak | Template-level content |
| **HR/Legal** | Weak | Surface-level, not legally reliable |

---

## 6. Notable Exclusions

### Why Resources Didn't Make the Top 20

**Template-generated agents (excluded ~50% of agents):**
The Quality Analyst found that 80%+ of agents follow an identical structural template:
1. Purpose section
2. Capabilities (8-12 categories with 6-10 bullets each)
3. Behavioral Traits
4. Knowledge Base
5. Response Approach
6. Example Interactions

This templated structure reads like a technology catalog rather than actionable expertise. Examples: `ml-engineer`, `data-scientist`, `mlops-engineer` (three nearly identical agents), `blockchain-engineer`, `content-marketer`, `seo-analyst`.

**Thin/filler agents (excluded ~20% of agents):**
Could be replaced by a single-sentence prompt. Examples: `debugger` ("help me debug this"), `dx-optimizer`, basic SEO agents.

**The "tools" category:**
Despite claims of 79 tools, only 1 actual tool exists (`yt-design-extractor.py`). The "tools" label appears to be applied to skills in some contexts, inflating the count.

### Duplicate Agents Across Plugins

The Practitioner identified byte-for-byte identical agent files across multiple plugins:

| Agent | Appearances | Identical? |
|-------|------------|-----------|
| `code-reviewer.md` | 7 plugins | Yes — byte-for-byte |
| `backend-architect.md` | 6 plugins | Yes |
| `debugger.md` | 5 plugins | Yes |

This duplication inflates the "112 agents" headline to ~55-65 actual unique agents.

---

## 7. Practitioner Recommendations

### The Essential Install

**Install the Conductor plugin.** It's the single highest-value resource in the repo and one of the best development workflow orchestrators in the entire Claude Code ecosystem. Everything else is cherry-picking.

### By Persona

#### Solo Developer
1. **Conductor** — Development workflow management
2. **TDD Cycle** — Disciplined testing workflow
3. **git-advanced-workflows** — Beyond basic git
4. **auth-implementation-patterns** — JWT/OAuth2/RBAC
5. **python-development** or **javascript-typescript** plugin — Language-specific help

#### Team Lead
1. **Conductor** — Project management and track coordination
2. **Agent Teams** — Multi-agent parallel workflows
3. **Full-Stack Feature** — End-to-end feature orchestration
4. **postmortem-writing** — Incident response documentation
5. **C4 Architecture** — Architectural documentation

#### DevOps/Infrastructure
1. **kubernetes-operations** plugin — K8s manifests, Helm, GitOps
2. **cloud-infrastructure** plugin — Terraform, multi-cloud
3. **cicd-automation** plugin — Pipeline configuration
4. **observability-monitoring** plugin — Prometheus, Grafana, tracing
5. **incident-response** plugin — Runbooks and on-call patterns

#### Security
1. **security-scanning** plugin — SAST, STRIDE, attack trees
2. **security-compliance** plugin — SOC2/HIPAA/GDPR
3. **security-auditor** agent — Vulnerability assessment
4. **backend-api-security** plugin — API hardening

### What to Skip

- **All SEO/marketing plugins** — Generic advice, no real expertise
- **Business/HR/legal plugins** — Surface-level, not reliable for real use
- **Any agent assigned to haiku model tier** — The author's own quality signal
- **Duplicate plugins** (error-debugging ≈ error-diagnostics ≈ distributed-debugging) — Pick one

---

## 8. Cross-Analyst Disagreements & Resolutions

### Disagreement 1: Is This a Quality Repo?

| Analyst | Position | Evidence |
|---------|----------|----------|
| **Quality Analyst** | "Quantity-first with surprisingly high quality floor" (65/100) | 30/50/20 split; formulaic template across 80% of agents |
| **Practitioner** | "Primarily a quantity play with genuine gems" | 20-25 excellent, 280+ padding; "install Conductor and cherry-pick" |

**Resolution:** Both agree on the core assessment — the repo over-indexes on quantity but contains genuine gems. The QA is slightly more generous (65/100) because the floor is decent; the Practitioner is harsher because the discovery problem is real. **Consensus: 65/100 overall, with top 20 resources scoring 75-92.**

### Disagreement 2: How Severe Is the Inflation?

| Analyst | Position | Evidence |
|---------|----------|----------|
| **Cataloger** | 115 skills (vs. 146 claimed), 1 tool (vs. 79 claimed) | Enumerated every documented skill; only 1 file in tools/ |
| **Practitioner** | 55-65 unique agents (vs. 112 claimed) | Byte-for-byte duplicate agent files across plugins |

**Resolution:** Both findings are valid and complementary. The inflation operates at multiple levels: skill count inflation (~25%), agent duplication (~45%), and tools count fabrication (~99%). The "350+ resources" headline should be understood as ~220-250 unique resources, with ~60-80 genuinely worth using.

### Disagreement 3: Orchestrators vs. Agents as Primary Value

| Analyst | Position |
|---------|----------|
| **Quality Analyst** | Orchestrators/commands are the crown jewels (82/100 avg) |
| **Practitioner** | Conductor is crown jewel; also highlights domain-expert agents |

**Resolution:** Both agree orchestrators are the strongest category. The Practitioner adds nuance that specific domain-expert agents (reverse-engineer, bash-pro, kubernetes-architect) are nearly as strong. **Consensus: Orchestrators > domain-expert agents >> formulaic agents >> filler.**

---

## 9. The Inflation Problem

This section documents the systematic count inflation discovered by our analysis, as it's the most important finding for practitioners evaluating this repo.

### Agent Duplication

The same `.md` agent files appear identically across multiple plugins. The repo counts each appearance as a separate "agent," inflating 55-65 unique agents to 112.

| Duplicated Agent | Plugin Appearances | Impact |
|-----------------|--------------------|--------|
| code-reviewer.md | 7 | +6 phantom agents |
| backend-architect.md | 6 | +5 phantom agents |
| debugger.md | 5 | +4 phantom agents |
| (pattern continues) | ... | ~47-57 phantom agents total |

### Skills Count

The docs reference "129 specialized skills" and "107 skills" in different places, but actual enumeration yields 115 documented skills. The discrepancy suggests count instability.

### Tools Fabrication

The most extreme case: "79 tools" claimed, 1 tool exists. The `tools/` directory contains:
- `yt-design-extractor.py` (28KB)
- `requirements.txt` (613B)

It appears the "tools" label may have been applied to skills or commands in some counting methodology, but the dedicated tools directory is essentially empty.

### Template-Driven Generation

80%+ of agents follow an identical structural template (Purpose → Capabilities → Behavioral Traits → Knowledge Base → Response Approach → Example Interactions). This suggests batch generation rather than hand-crafted expertise, which explains both the high quantity and the formulaic quality of the middle 50%.

### What This Means for Practitioners

**Don't be impressed by the numbers.** Instead:
1. Install **Conductor** — the single best resource
2. Browse by **model tier** (opus agents are the best)
3. Cherry-pick **3-5 domain-specific plugins** for your stack
4. Ignore the totals; evaluate individual resources on merit

---

## Appendix: Quality Statistics

| Metric | Value |
|--------|-------|
| Overall Repo Quality | 65/100 |
| Best Category (Orchestrators) | 82/100 avg |
| Best Individual Resource | Conductor (92.5) |
| Worst Category (Marketing/SEO) | ~40/100 avg |
| Unique Agents (estimated) | 55-65 |
| Verified Skills | 115 |
| Verified Tools | 1 |
| Genuinely Excellent Resources | ~20-25 (30% of unique) |
| Formulaic/Mediocre Resources | ~100-125 (50% of unique) |
| Thin/Filler Resources | ~40-50 (20% of unique) |

---

*Generated as part of the [Deep-Dive Analysis Series](business-panel-top30-analysis.md) — Task 3 of 5*
