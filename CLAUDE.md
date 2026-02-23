# Multi-Agent Framework — Knowledge Base

This repository is a **research and analysis knowledge base** for multi-agent AI frameworks, MCP servers, and the broader AI agent ecosystem. It contains no source code, build system, or tests — only analysis documents and curated resource lists.

## Document Inventory

| File | What It Covers |
|------|----------------|
| `omc-framework-analysis.md` | Deep analysis of Oh-My-ClaudeCode (OMC) v4.2.7 — persistence engine, 28-agent taxonomy, hook system, mode composition, strengths/weaknesses |
| `oh-my-claudecode-customization.txt` | OMC v4.2.9 complete customization guide — configuration scopes, agent editing, hook customization, mode tuning, MCP server setup |
| `atomic-agents-framework-analysis` | Analysis of BrainBlend-AI/atomic-agents v2.3.0 — schema-first design, Pydantic type safety, MCP connector, competitive positioning (scored 7.2/10) |
| `ruvnet_claude-flow.md` | Deep analysis of ruvnet/claude-flow v3.1.0-alpha — swarm orchestration, Queen coordinator, SONA neural routing, 22-package monorepo, MCP-first architecture |
| `mcp-servers-research-quality-report.md` | Quality report on 1,401+ MCP servers across 10 categories — top picks per category, cross-category top 10, star counts, tool inventories |
| `master-curated-lists.md` | 115+ curated GitHub awesome-lists mapped to 20 agent framework component categories — frameworks, MCP, skills, subagents, memory, observability, security, RAG |
| `repo-analysis/gastown-framework-analysis.md` | Deep analysis of steveyegge/gastown v0.7.0 — git-backed crash recovery, persistent agent identity, 7-role coordination (Mayor/Polecat/Refinery), GUPP/MEOW/NDI innovations, K8s operator, strengths/weaknesses |
| `AI-analysis-framework.md` | Methodology guide for analyzing agentic systems — role decomposition, trace audits, agent-readability, tokenomics, refactoring for autonomy |
| `architecture-code-review-analysis.md` | Analysis of 13 architecture-aware code review tools across 3 tiers — structure vs. evolution analyzers, MCP integration patterns, comparison matrix, recommendations by use case |
| `best-of-breed-subagents.md` | Cross-collection comparison of 4 subagent collections (VoltAgent, 0xfurai, lst97, wshobson) across 12 functional categories — per-dimension scoring (6 dimensions), 48 agents evaluated, composite collection ranking. lst97 wins 7/12 categories |
| `subagent-performance-benchmark.md` | SubAgent Performance Benchmark (SPB) framework — 29 standardized tasks across 12 categories (3 tiers), 5-dimension runtime scoring rubric, execution protocol, scorecard templates with pre-filled definition scores, correlation methodology for testing whether definition quality predicts runtime performance |
| `repo-analysis/the-startup-framework-analysis.md` | Deep analysis of rsmdt/the-startup v3 — spec-driven 5-phase BUILD workflow, 8 roles with 20 agents, resume pattern, drift detection, constitution governance, 3 Cs validation, strengths/weaknesses |
| `cross-platform-universal-ecosystems-analysis.md` | Deep analysis of 7 repos + 4 directories in the cross-platform agent skills ecosystem — SKILL.md format convergence (85%+ adoption in 12 weeks), three-layer architecture (AGENTS.md/Skills/MCP), platform coverage matrix, ClawHub security incident (12% infection rate), market dynamics (Porter's Five Forces), quality scorecards (9.2 to 6.5 range), 18-month trajectory predictions |

## Frameworks Analyzed

- **OMC (Oh-My-ClaudeCode)** — Claude Code plugin with persistence engine, tiered model routing, composable execution modes, 28 specialized agents, and lifecycle hooks. Strong persistence design; concerns about complexity tax and agent taxonomy bloat.
- **Atomic Agents** — Lightweight Python framework using Instructor + Pydantic for schema-first agent pipelines. Excellent type safety and modularity; lacks built-in orchestration and has a thin tool ecosystem.
- **claude-flow** — TypeScript swarm orchestration framework with MCP-first design, Queen-based hierarchical coordination, multi-backend memory (SQLite + HNSW vectors), and SONA self-learning. Ambitious scope; alpha instability and complexity accretion concerns.
- **Gas Town** — Go-based multi-agent workspace manager with git-backed crash recovery via Beads ledger, persistent agent identity, 7-role coordination hierarchy (Mayor/Polecat/Witness/Refinery/Deacon/Dogs/Crew), GUPP propulsion, and multi-runtime support (6 CLIs). Tier S (#1, score 8.35); strongest architecture and differentiation in the space; concerns about cost ($100/hr), vibe-coded maturity, and onboarding complexity.
- **The Agentic Startup** — Claude Code skills/plugin framework enforcing spec-driven development through a 5-phase BUILD workflow (Specify → Validate → Implement → Test → Review), 8 specialist roles with 20 activity-based agents, and innovations including resume pattern, drift detection, and constitution governance. Tier B (score 6.65); strongest specification discipline in the space; concerns about Claude Code lock-in, experimental agent teams, and minimal adoption.

## Ecosystem Analyses

- **Cross-Platform / Universal Agent Ecosystems** — Analysis of how agent skills work across 10+ platforms (Claude Code, Codex, Gemini CLI, Cursor, Copilot, etc.). SKILL.md format achieved 85%+ adoption in 12 weeks via Anthropic's "build, open, dominate" strategy. Three-layer architecture identified: AGENTS.md (workflow rules), Skills (procedural knowledge), MCP Tools (API capabilities). Ecosystem is massive (53K+ indexed) but deceptive (~600-700 truly unique skills, 70-80% duplication). Best repos: sickn33/antigravity (9.2/10, quality leader), github/awesome-copilot (8.8/10, official authority). ClawHub security incident (341 malicious skills, 12% infection rate) is shaping governance. Distribution consolidating around skills.sh (Vercel), agentskill.sh, and GitHub marketplace.

## Cross-Cutting Themes

These topics appear across multiple documents:

- **MCP integration** — All three frameworks use or support Model Context Protocol; the MCP quality report covers the server ecosystem independently
- **Memory patterns** — File-based state (OMC), in-memory with no persistence (Atomic Agents), multi-backend SQLite+vector (claude-flow)
- **Agent hierarchies** — Flat taxonomy with keyword routing (OMC), no built-in orchestration (Atomic Agents), Queen-domain hierarchical mesh (claude-flow)
- **Cost optimization** — Tiered model routing appears in both OMC and claude-flow; tokenomics analysis covered in the methodology guide
- **Schema/type safety** — Pydantic schemas (Atomic Agents), Zod validation (claude-flow), structured prompt templates (OMC)
- **Skill portability** — SKILL.md format is universal across 10+ platforms; rulesync handles config translation; progressive disclosure manages token budgets; skill composition (dependencies/extends) is the key unresolved standardization question

## Configuration

MCP servers enabled via `.claude/settings.local.json`: Tavily (search), Sequential Thinking, Playwright (browser automation).
