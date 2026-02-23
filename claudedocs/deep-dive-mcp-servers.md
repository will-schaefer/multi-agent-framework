# Deep Dive: modelcontextprotocol/servers

**Analysis Date:** February 17, 2026
**Methodology:** Multi-perspective consensus (3 independent analysts: Cataloger, Quality Analyst, Practitioner)
**Parent Analysis:** [Business Panel Top 30](business-panel-top30-analysis.md) — Tier S (95.5)

---

## Table of Contents

1. [Repo Overview](#1-repo-overview)
2. [Complete Resource Inventory](#2-complete-resource-inventory)
3. [Scoring Methodology](#3-scoring-methodology)
4. [The Consensus Ranking](#4-the-consensus-ranking)
5. [Category Breakdown](#5-category-breakdown)
6. [Notable Exclusions & Archived Servers](#6-notable-exclusions--archived-servers)
7. [Practitioner Recommendations](#7-practitioner-recommendations)
8. [Cross-Analyst Disagreements & Resolutions](#8-cross-analyst-disagreements--resolutions)
9. [Security Findings](#9-security-findings)

---

## 1. Repo Overview

### Purpose & Position

`modelcontextprotocol/servers` is the **official reference implementation repository** for the Model Context Protocol. It serves two functions:

1. **Reference Servers (7 active):** Production-quality MCP server implementations maintained by the MCP steering group. These define the patterns that the broader ecosystem follows.
2. **Third-Party Directory (~1,465 entries):** A legacy README catalog of community and vendor servers, being sunset in favor of the [MCP Registry](https://registry.modelcontextprotocol.io).

**The repo's real value is as a standard-setter, not just a collection of tools.** The reference implementations define what "good" looks like for the MCP ecosystem.

### Key Metrics

| Metric | Value |
|--------|-------|
| Stars | 78,832 |
| Forks | 9,544 |
| Contributors | 30+ |
| License | Custom multi-license (MIT for Python servers) |
| Created | 2024-11-19 |
| Last Commit | 2026-02-11 |
| Last Push | 2026-02-14 |
| Root Package | v0.6.2 |

### Architecture

**Monorepo** using npm workspaces with a two-language split:

- **TypeScript servers** (4): Everything, Filesystem, Memory, Sequential Thinking — built with vitest, shared tsconfig (ES2022/Node16)
- **Python servers** (3): Fetch, Git, Time — built with Hatchling, pytest, pyright, ruff
- **Shared SDK:** All depend on `@modelcontextprotocol/sdk` (TS) or `mcp` (Python)
- **All servers ship Dockerfiles** for containerized deployment
- **5 CI workflows:** TypeScript CI, Python CI, release automation, README validation, Claude integration

### Contributor Health

- Institutional backing (Anthropic/MCP steering group)
- Active Dependabot updates (uv bumps visible in recent commits)
- 333 open issues — mostly community server listing requests, not code bugs
- PR template and CONTRIBUTING.md enforce quality standards
- SECURITY.md present for responsible disclosure

---

## 2. Complete Resource Inventory

### Active Reference Servers (7)

| # | Server | Package | Category | Language | Runtime Deps | Tests | LoC Est. | Complexity |
|---|--------|---------|----------|----------|-------------|-------|----------|------------|
| 1 | **Everything** | `@modelcontextprotocol/server-everything` v2.0.0 | Test/Reference | TypeScript | 6 | 5 files | ~2,500 | Complex |
| 2 | **Fetch** | `mcp-server-fetch` v0.6.3 | Web/HTTP | Python | 7 | 1 file | ~350 | Medium |
| 3 | **Filesystem** | `@modelcontextprotocol/server-filesystem` v0.6.3 | Filesystem | TypeScript | 5 | 7 files (150+ tests) | ~1,500 | Complex |
| 4 | **Git** | `mcp-server-git` v0.6.2 | Dev Tools/VCS | Python | 4 | 1 file | ~550 | Medium |
| 5 | **Memory** | `@modelcontextprotocol/server-memory` v0.6.3 | AI/Memory | TypeScript | 1 | 2 files | ~500 | Medium |
| 6 | **Sequential Thinking** | `@modelcontextprotocol/server-sequential-thinking` v0.6.2 | AI/Reasoning | TypeScript | 3 | 1 file | ~250 | Simple |
| 7 | **Time** | `mcp-server-time` v0.6.2 | Utility | Python | 4 | 1 file | ~250 | Simple |

### Archived Reference Servers (13 — moved to `servers-archived` repo)

| # | Server | Category | Language | Reason Archived |
|---|--------|----------|----------|-----------------|
| 1 | AWS KB Retrieval | Cloud/AI | Python | Vendor owns maintenance |
| 2 | Brave Search | Search | TypeScript | Official Brave server exists |
| 3 | EverArt | AI/Creative | TypeScript | Niche, vendor-owned |
| 4 | GitHub | Dev Tools | TypeScript | Official GitHub MCP server |
| 5 | GitLab | Dev Tools | TypeScript | Official GitLab MCP server |
| 6 | Google Drive | Cloud/Storage | TypeScript | Google owns maintenance |
| 7 | Google Maps | Geolocation | TypeScript | Google owns maintenance |
| 8 | PostgreSQL | Database | Python | Community alternatives |
| 9 | Puppeteer | Automation | TypeScript | Replaced by Playwright MCP |
| 10 | Redis | Database | TypeScript | Official Redis MCP server |
| 11 | Sentry | Observability | TypeScript | Sentry owns maintenance |
| 12 | Slack | Communication | TypeScript | Replaced by Zencoder Slack MCP |
| 13 | SQLite | Database | Python | Community alternatives |

### Third-Party Directory (README)

| Section | Count |
|---------|-------|
| Official Integrations (vendor-maintained) | 504 |
| Community Servers | 890 |
| Resources (tutorials, tools) | 50 |
| **Total entries** | **~1,465** |

> **Note:** This directory is being sunset in favor of the MCP Registry. Signal-to-noise ratio is low — many entries are thin wrappers with minimal documentation.

---

## 3. Scoring Methodology

### Multi-Perspective Approach

Three independent analysts evaluated the repo simultaneously, each through a different lens:

| Analyst | Focus | Key Question |
|---------|-------|-------------|
| **Cataloger** | Completeness | "What exists? Is anything missing?" |
| **Quality Analyst** | Technical depth | "Is this well-built? Is it secure?" |
| **Practitioner** | Real-world value | "Would I actually use this?" |

### Scoring Criteria (per resource)

| Criterion | Weight | Source Analyst | Description |
|-----------|--------|---------------|-------------|
| **Utility** | 25% | Practitioner | How useful is this to a real developer? Daily driver potential? |
| **Implementation Quality** | 25% | Quality Analyst | Code quality, error handling, architecture, type safety |
| **Documentation** | 20% | Quality Analyst | README, examples, configuration guidance |
| **Uniqueness** | 15% | Practitioner | Only/best way to get this capability? Alternatives? |
| **Maintenance Signal** | 15% | Quality Analyst | Recent updates, CI health, issue responsiveness |

### Consensus Scoring Process

1. Each analyst provided independent scores for their criteria
2. Where analysts disagreed on qualitative assessments, the disagreement was resolved by examining the specific evidence cited
3. Final weighted score = (Utility × 0.25) + (Implementation × 0.25) + (Documentation × 0.20) + (Uniqueness × 0.15) + (Maintenance × 0.15)

### Scope Adjustment

The plan called for "Top 20" resources. This repo contains **7 active reference servers + 13 archived servers = 20 total.** We rank all 7 active servers with full consensus scores. Archived servers are discussed separately since they are no longer maintained in this repo.

---

## 4. The Consensus Ranking

### Active Reference Servers — Ranked

| Rank | Server | Utility | Impl Quality | Documentation | Uniqueness | Maintenance | **Weighted Score** | Verdict |
|------|--------|---------|-------------|---------------|------------|-------------|-------------------|---------|
| **1** | **Filesystem** | 92 | 88 | 82 | 85 | 90 | **87.7** | Gold standard |
| **2** | **Git** | 80 | 78 | 78 | 70 | 82 | **77.9** | Strong all-rounder |
| **3** | **Memory** | 72 | 68 | 76 | 75 | 75 | **72.7** | Hidden gem |
| **4** | **Fetch** | 78 | 75 | 70 | 55 | 80 | **72.5** | Useful but SSRF concern |
| **5** | **Everything** | 15¹ | 82 | 72 | 90 | 88 | **65.4** | Essential for MCP devs |
| **6** | **Sequential Thinking** | 65 | 65 | 62 | 60 | 72 | **64.7** | Underrated reasoning tool |
| **7** | **Time** | 35 | 74 | 80 | 20 | 78 | **58.0** | Over-engineered for a solved problem |

¹ Everything server utility is 15 for end-user practitioners but **~80 for MCP client developers**. Its uniqueness (90) reflects being the only comprehensive protocol test server.

### Rationale by Rank

#### #1 — Filesystem (87.7)

All three analysts agreed: this is the best server in the repo by a significant margin.

- **Quality Analyst:** Highest implementation score (88). 150+ tests including symlink attack prevention, TOCTOU mitigation, atomic writes. The only server with dedicated security testing.
- **Practitioner:** Highest utility (92). Universal need — every AI workflow that touches files benefits. 14 well-designed tools with configurable sandboxing. The `edit_file` tool with pattern matching and dry-run preview is "genuinely sophisticated."
- **Cataloger:** Most complex active server (~1,500 LoC across 5 source files). 7 test files — more than any other server.

**Consensus:** The filesystem server is what every reference implementation should aspire to. It's the proof that MCP servers can be both useful and secure.

#### #2 — Git (77.9)

Strong across all dimensions with no critical weaknesses.

- **Quality Analyst:** Strong injection prevention (rejects flags starting with "-"), path traversal protection, symlink escape tests. Score: 78.
- **Practitioner:** Essential for non-Claude-Code MCP clients. 12 well-chosen tools covering the practical git workflow. "Overshadowed by GitHub MCP but the LOCAL git operations are exactly what's needed."
- **Cataloger:** Medium complexity (~550 LoC). Clean GitPython abstractions.

**Consensus:** Reliable, well-scoped, and secure. The only critique is a monolithic dispatcher pattern, but the tool selection is thoughtful — no scope creep.

#### #3 — Memory (72.7)

The most contentious ranking — analysts disagreed, and the resolution favors the Practitioner's assessment.

- **Quality Analyst:** Lower implementation score (68) due to O(n) full-file rewrites, no transaction safety, and env var path injection. Valid concerns.
- **Practitioner:** Called it "criminally underappreciated." The knowledge graph approach (entities, relations, observations in JSONL) solves the "AI goldfish memory" problem without a vector DB. Uniqueness: 75.
- **Cataloger:** Minimal dependencies (just the SDK). Lean implementation.

**Consensus resolution:** The durability concerns are real but acceptable for a reference implementation. The concept and approach are more valuable than the implementation gaps suggest. Memory earns its #3 spot on the strength of its unique approach to a universal problem.

#### #4 — Fetch (72.5)

Useful but undermined by a security finding the Practitioner missed.

- **Quality Analyst:** Clean async architecture, Pydantic validation. BUT: **critical SSRF vulnerability** — no private IP range filtering, follows redirects to internal targets, `ignore_robots_txt` bypass. Score: 75 implementation, 55 security.
- **Practitioner:** Utility: 78. Somewhat redundant for Claude Code users (built-in WebFetch exists) but useful for other MCP clients. Uniqueness: 55 — many alternatives (Firecrawl, browser-based servers).
- **Cataloger:** Medium complexity (~350 LoC). 7 runtime dependencies — second-heaviest.

**Consensus resolution:** The SSRF vulnerability is a significant gap for a server designed to fetch arbitrary URLs. This drops it below Memory despite slightly higher raw utility. Practitioners should add private IP filtering before production use.

#### #5 — Everything (65.4)

A special case: low general utility but irreplaceable for its target audience.

- **Quality Analyst:** Well-modularized (19 tool files), AGENTS.md coding standards. Implementation: 82. The most complex server (~2,500 LoC).
- **Practitioner:** "Explicitly a test/reference server, not for production use." Utility: 15 for practitioners, but uniqueness: 90 — the only comprehensive MCP protocol test server.
- **Cataloger:** Exercises ALL MCP features: stdio, SSE, streamable HTTP, prompts, resources, tools, sampling, elicitation, logging.

**Consensus:** The weighted score (65.4) underrepresents its value to MCP client developers (~79.1 with audience-adjusted utility). It's the living spec of MCP.

#### #6 — Sequential Thinking (64.7)

Functional but the least polished active server.

- **Quality Analyst:** Lowest implementation score (65). Mixes presentation (chalk) with logic, no bounds checking, unbounded memory growth, no branch cycle detection. Minimal tests (1 file).
- **Practitioner:** Utility: 65. "For complex multi-step problems, having structured thought tracking is more useful than most realize." But extended thinking in Claude models partially supersedes this.
- **Cataloger:** Simplest active server (~250 LoC). 3 runtime dependencies.

**Consensus:** The concept is sound but the implementation doesn't match the ambition. The lack of memory bounds and cycle detection are concerning for long-running sessions. Still, it offers a unique structured reasoning capability that prompt-based approaches don't replicate.

#### #7 — Time (58.0)

Well-built but solves a problem that barely exists.

- **Quality Analyst:** Clean implementation (74), best documentation score (80), good timezone edge case testing. No major quality issues.
- **Practitioner:** "LLMs already handle timezone knowledge well. Two tools don't justify a running server process. A single system call would suffice." Utility: 35, Uniqueness: 20.
- **Cataloger:** Simple (~250 LoC), 4 runtime dependencies.

**Consensus:** The implementation quality is respectable — Nepal UTC+5:45, Lord Howe Island edge cases, DST testing — but the fundamental value proposition is weak. This is a demonstration of "how to build a Python MCP server" rather than a server anyone needs.

---

## 5. Category Breakdown

### By Domain

| Domain | Servers | Best Pick | Gap? |
|--------|---------|-----------|------|
| **Filesystem** | Filesystem | Filesystem (87.7) | No — comprehensive |
| **Dev Tools/VCS** | Git | Git (77.9) | No remote git operations (see GitHub MCP) |
| **AI/Memory** | Memory | Memory (72.7) | No vector/embedding support |
| **Web/HTTP** | Fetch | Fetch (72.5) | No authenticated API client (POST/PUT/DELETE) |
| **Test/Reference** | Everything | Everything (65.4) | No — comprehensive by design |
| **AI/Reasoning** | Sequential Thinking | Sequential Thinking (64.7) | Partially superseded by model-native extended thinking |
| **Utility** | Time | Time (58.0) | Redundant with LLM capabilities |

### By Language

| Language | Servers | Avg Quality |
|----------|---------|-------------|
| **TypeScript** | Everything, Filesystem, Memory, Sequential Thinking | 75.8 (impl avg) |
| **Python** | Fetch, Git, Time | 75.7 (impl avg) |

Quality is consistent across languages — no systematic language-based quality gap.

### By Complexity

| Level | Servers | Notes |
|-------|---------|-------|
| **Complex** (>1000 LoC) | Everything, Filesystem | Both justify complexity: Everything covers full protocol, Filesystem handles security edge cases |
| **Medium** (300-600 LoC) | Fetch, Git, Memory | Right-sized for their scope |
| **Simple** (<300 LoC) | Sequential Thinking, Time | Sequential Thinking may be too simple for its ambition |

---

## 6. Notable Exclusions & Archived Servers

### Why Only 7 Active Servers?

The MCP team is **deliberately pruning reference servers** to focus on SDK demonstrations, letting vendors and community own production implementations. The 13 archived servers confirm this strategy:

- **GitHub** → Archived because GitHub now maintains their own MCP server
- **Slack** → Archived in favor of Zencoder's Slack MCP
- **Puppeteer** → Archived in favor of Playwright MCP (official)
- **Redis** → Archived because Redis maintains their own MCP server
- **PostgreSQL, SQLite** → Archived; community alternatives proliferated

This is a healthy ecosystem pattern — the reference repo defines the standard, vendors own their integrations.

### Most-Missed Archived Servers

Based on practitioner analysis, these archived servers had the highest value:

| Server | Practitioner Utility | Status |
|--------|---------------------|--------|
| **GitHub** | 95 | Replaced by official GitHub MCP (maintained by GitHub) |
| **Puppeteer/Playwright** | 88 | Replaced by Playwright MCP (official) |
| **PostgreSQL** | 85 | No official replacement — community alternatives |
| **Slack** | 82 | Replaced by Zencoder Slack MCP |
| **SQLite** | 80 | No official replacement — community alternatives |
| **Sentry** | 75 | No official replacement — Sentry could adopt |

### Coverage Gaps (Missing Reference Implementations)

| Missing Category | Why Expected | Filled By Community? |
|-----------------|-------------|---------------------|
| Database (SQL) | Was archived; no active replacement | Yes (many) |
| Search/RAG | Common AI use case | Yes (Exa, Brave, Tavily) |
| Communication | Was archived (Slack) | Yes (many) |
| Cloud providers | Common infra need | Yes (AWS, Azure, GCP) |
| Code execution/sandbox | Common agent need | Yes (E2B, Riza) |
| HTTP/REST client | Fetch only does GET; no POST/PUT/DELETE with auth | Partial |
| Image/vision | No reference for image processing | Some community options |
| Process/shell execution | Security-sensitive but needed | Limited |

---

## 7. Practitioner Recommendations

### By Persona

#### Solo Developer
**Install these:** Filesystem, Git, Memory, Fetch
**Why:** These four cover 80% of solo dev MCP needs with minimal setup. Filesystem for file ops, Git for repo management, Memory for persistent context across sessions, Fetch for web research.

#### Team Lead
**Install these:** Filesystem, Git, Memory + GitHub MCP (archived/external), Slack MCP (external)
**Why:** The reference servers handle local work; pair with GitHub and Slack MCP for team coordination context.

#### Enterprise Developer
**Install these:** Filesystem (with strict path sandboxing), Git + PostgreSQL MCP (external)
**Why:** Enterprise needs read-only modes and permission controls. Filesystem does this well. Add database access through a properly audited PostgreSQL MCP.

#### MCP Client/Tool Developer
**Install these:** Everything (essential), Filesystem (reference quality), Git (good patterns)
**Why:** Everything is the protocol compliance test suite. Filesystem shows how to do security right. Git shows clean tool design.

### Quick-Start Priority

If you're new to MCP servers, install in this order:

1. **Filesystem** — Immediate value, production-adjacent quality
2. **Git** — If you work with repos (you do)
3. **Memory** — Once you want cross-session persistence
4. **Fetch** — When you need web content (but add SSRF protection first)

### What to Skip

- **Time** — LLMs already handle this. Save a process.
- **Everything** — Unless you're developing MCP clients/tools.
- **Sequential Thinking** — Try model-native extended thinking first. Only use this if you need explicit thought tracking.

---

## 8. Cross-Analyst Disagreements & Resolutions

### Disagreement 1: Memory Server Value

| Analyst | Position | Evidence |
|---------|----------|----------|
| **Quality Analyst** | Scored low (68 impl) | O(n) rewrites, no transaction safety, path injection risk |
| **Practitioner** | Called "hidden gem" (75 uniqueness) | Elegant knowledge graph concept, solves universal problem |

**Resolution:** Both are right. The implementation has real durability gaps, but the concept and approach are more valuable than the gaps suggest. The reference implementation successfully demonstrates the *pattern* even if it needs hardening for production. Memory earns #3 on concept strength + acceptable quality.

### Disagreement 2: Fetch Server Security Impact

| Analyst | Position | Evidence |
|---------|----------|----------|
| **Quality Analyst** | Flagged critical SSRF vulnerability | No private IP filtering, follows redirects to internal targets |
| **Practitioner** | Did not mention SSRF | Focused on utility and alternatives |

**Resolution:** The Quality Analyst's SSRF finding is a genuine security gap that the Practitioner missed. This lowers Fetch's consensus ranking below Memory. The vulnerability is especially concerning because fetch is designed to access arbitrary URLs — SSRF prevention should be table stakes.

### Disagreement 3: Everything Server Scoring

| Analyst | Position | Evidence |
|---------|----------|----------|
| **Quality Analyst** | Implementation: 82 (high) | Well-modularized, 19 tool files, AGENTS.md standards |
| **Practitioner** | Utility: 15 (very low) | "Not for production use" |

**Resolution:** Both are accurate for their lens. Everything is well-built but serves a narrow audience. The weighted score (65.4) is fair for a general ranking. We note the audience-adjusted score (79.1 for MCP developers) for context.

---

## 9. Security Findings

The Quality Analyst identified several security issues that practitioners should be aware of:

### Critical

| Finding | Server | Impact | Mitigation |
|---------|--------|--------|------------|
| **SSRF vulnerability** | Fetch | Can access internal network (127.0.0.1, 10.0.0.0/8, 192.168.0.0/16). `ignore_robots_txt` bypasses weak protection. Follows redirects to internal targets. | Add private IP range validation before production use |
| **Docker containers run as root** | All 7 servers | Violates container security best practices | Add `USER` directive to Dockerfiles |

### Moderate

| Finding | Server | Impact | Mitigation |
|---------|--------|--------|------------|
| **Env var path injection** | Memory | `MEMORY_FILE_PATH` accepts arbitrary paths without validation | Validate and restrict paths |
| **Environment exposure** | Everything | `get-env` tool exposes process environment variables | Disable in production contexts |
| **Unvalidated branch names** | Git | Branch names accept any input | Sanitize branch name inputs |

### Low / Architectural

| Finding | Server | Impact |
|---------|--------|--------|
| No rate limiting | All servers | Unlimited concurrent requests — DoS potential |
| No file size limits | Filesystem, Fetch | Large reads could exhaust memory |
| No request timeouts | All servers | Recursive trees, large logs, slow fetches can hang |
| No structured logging | All servers | Hinders observability and incident response |
| Unbounded state growth | Sequential Thinking | Long sessions exhaust memory, no cycle detection |
| No transaction safety | Memory | Data loss on crash during JSONL rewrite |

### Overall Security Posture: 65/100

The Filesystem server demonstrates that security CAN be done well in this repo (path validation, symlink resolution, atomic writes). The gap between Filesystem's security posture and the rest of the servers is the most notable finding. The repo would benefit from applying Filesystem's security rigor across all servers.

---

## Appendix: Analyst Source Reports

This analysis was synthesized from three independent reports:

| Analyst | Lens | Key Contribution |
|---------|------|-----------------|
| **Cataloger** | Completeness | Full inventory of 7 active + 13 archived servers, repo structure, CI/CD, dependency mapping, coverage gaps |
| **Quality Analyst** | Technical depth | Per-server quality scores (implementation, documentation, maintenance, security), code patterns, security findings |
| **Practitioner** | Real-world value | Per-server utility/uniqueness scores, persona recommendations, hidden gems, alternatives analysis |

---

*Generated as part of the [Deep-Dive Analysis Series](business-panel-top30-analysis.md) — Task 1 of 5*
