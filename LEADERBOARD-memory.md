# Agent Memory & State Management — Quality Leaderboard

> Scored on the same 7 dimensions used for the orchestrator leaderboard:
> - **Architecture** (20%): Storage design, retrieval strategy, memory model sophistication
> - **Maturity** (15%): Version stability, commit history, release cadence
> - **Documentation** (10%): README quality, API docs, guides, examples
> - **Adoption** (15%): Stars, forks, downloads, community size, ecosystem
> - **Unique Value** (15%): What does this do that others don't?
> - **Production Ready** (15%): Stability, error handling, deployment options, monitoring
> - **Active Development** (10%): Recent commits, issue responsiveness, roadmap clarity
>
> Scores: 1-10 per dimension. Weighted total out of 10.0.

---

## S Tier — Industry Leaders (8.0+)

| Rank | Repo | Arch | Maturity | Docs | Adoption | Unique | Prod | Active | **Weighted** |
|------|------|------|----------|------|----------|--------|------|--------|-------------|
| 1 | **graphiti** (getzep/graphiti) | 10 | 8 | 8 | 9 | 10 | 8 | 9 | **8.95** |
| 2 | **letta** (letta-ai/letta) | 9 | 9 | 8 | 9 | 9 | 8 | 9 | **8.80** |
| 3 | **mem0** (mem0ai/mem0) | 8 | 9 | 9 | 10 | 7 | 9 | 9 | **8.60** |

**graphiti** — Architecturally the most sophisticated: bi-temporal data model, 4 pluggable graph backends (Neo4j, FalkorDB, Kuzu, Neptune), temporal contradiction handling. The gold standard for temporal knowledge graphs. Slightly lower adoption than mem0 but architecturally superior. Best for production systems needing temporal reasoning.

**letta** — The MemGPT paradigm (agents manage their own memory like an OS manages virtual memory) is philosophically distinct and powerful. Self-editing memory blocks, model-agnostic, 21.1k stars. Backed by strong academic pedigree (MemGPT paper). Best for building autonomous agents that need true persistent identity.

**mem0** — The market leader by adoption (47.4k stars). +26% accuracy vs OpenAI Memory on LoCoMo. Broadest SDK coverage (Python, TypeScript, browser extension). Both hosted SaaS and self-hosted OSS. The "safe default choice" for any project. Loses points on architecture uniqueness — it's evolutionary, not revolutionary.

---

## A Tier — Strong Contenders (7.0–7.9)

| Rank | Repo | Arch | Maturity | Docs | Adoption | Unique | Prod | Active | **Weighted** |
|------|------|------|----------|------|----------|--------|------|--------|-------------|
| 4 | **claude-mem** (thedotmack/claude-mem) | 8 | 8 | 8 | 9 | 8 | 7 | 8 | **7.95** |
| 5 | **cognee** (topoteretes/cognee) | 9 | 7 | 7 | 8 | 9 | 7 | 8 | **7.95** |
| 6 | **beads** (steveyegge/beads) | 8 | 9 | 7 | 8 | 8 | 8 | 9 | **7.95** |
| 7 | **Memori** (MemoriLabs/Memori) | 8 | 8 | 7 | 8 | 9 | 8 | 7 | **7.85** |
| 8 | **mcp-memory-service** (doobidoo) | 8 | 9 | 7 | 7 | 8 | 8 | 9 | **7.85** |
| 9 | **hindsight** (vectorize-io) | 9 | 7 | 6 | 7 | 9 | 7 | 8 | **7.70** |
| 10 | **OpenMemory** (CaviraOSS) | 9 | 7 | 7 | 7 | 9 | 7 | 7 | **7.60** |
| 11 | **supermemory** (supermemoryai) | 8 | 7 | 6 | 9 | 7 | 7 | 7 | **7.40** |
| 12 | **redis/agent-memory-server** | 7 | 7 | 7 | 7 | 7 | 8 | 8 | **7.25** |
| 13 | **Continuous-Claude-v3** (parcadei) | 9 | 6 | 6 | 7 | 9 | 5 | 7 | **7.00** |

**claude-mem** — Most adopted Claude Code memory (28.8k stars). Progressive disclosure (3-layer filtering) is architecturally elegant. v6.5.0 with comprehensive docs. Web UI dashboard. The default choice for Claude Code users.

**cognee** — ECL pipeline is clean and powerful. Ontology control + 30+ data source ingestion. Superior multi-hop reasoning in benchmarks. FalkorDB, NetworkX, and Neo4j graph backends with LangGraph integration. Best for diverse knowledge management.

**beads** — Not a raw memory system but the best structured project memory via git-backed dependency graphs. Dolt cell-level merge for multi-agent workflows. 238+ contributors, 6,325 commits. Best for multi-agent task coordination.

**Memori** — SQL-native KG is the most enterprise-friendly approach. Uses your existing database (PostgreSQL, MySQL, SQLite, Oracle, etc.) — no Neo4j required. Zero-latency async augmentation. Best for teams with existing SQL infrastructure.

**mcp-memory-service** — Broadest integration surface (13+ AI tools). v10.13.2 with 1,161 tests (100% pass rate). DeBERTa quality scoring. 5ms local retrieval. Best tool-agnostic choice for MCP ecosystems.

**hindsight** — Biomimetic 3-tier architecture with World Model, Experiences, and Mental Models. 4-way retrieval fusion with cross-encoder reranking. Unique Reflect operation distills experiences into persistent Mental Models. SOTA on LongMemEval (verified by Virginia Tech + Washington Post). Fortune 500 reported usage. Docker, Docker Compose, and Kubernetes Helm deployment. 1.4k stars, 480 commits, 171 forks. Best for agents that need to learn and abstract from experience.

**OpenMemory** — The most psychologically grounded approach (5-sector cognitive model: episodic, semantic, procedural, emotional, reflective). Adaptive per-sector decay. Explainable recall traces. Best for building cognitively-inspired agent systems.

**supermemory** — Cloudflare-native architecture (Workers, Durable Objects, KV) with hybrid vector+graph storage on PostgreSQL+Drizzle. 16.5k stars, 65+ contributors, 1,419 commits. Handles 50M tokens/user at enterprise scale (5B+ tokens/day). Browser extensions and Raycast integration. Best as a universal consumer-facing memory layer.

**redis/agent-memory-server** — Official Redis project with strong infrastructure backing. Two-tier working to long-term memory. Auto-extraction pipeline. Best for Redis-native infrastructure.

**Continuous-Claude-v3** — The most feature-rich Claude Code enhancement (109 skills, 32 agents, 5-layer AST abstraction with 95% token reduction). Technically impressive but heaviest setup requirements (PostgreSQL + FAISS). Best for power users willing to invest in infrastructure.

---

## B Tier — Specialized & Emerging (6.0–6.9)

| Rank | Repo | Arch | Maturity | Docs | Adoption | Unique | Prod | Active | **Weighted** |
|------|------|------|----------|------|----------|--------|------|--------|-------------|
| 14 | **mastra** (mastra-ai) | 7 | 7 | 7 | 7 | 6 | 7 | 7 | **6.80** |
| 15 | **MemOS** (MemTensor) | 7 | 6 | 6 | 7 | 8 | 6 | 7 | **6.70** |
| 16 | **A-mem** (agiresearch) | 8 | 5 | 6 | 6 | 9 | 5 | 6 | **6.50** |
| 17 | **letta-code** (letta-ai) | 7 | 6 | 6 | 6 | 7 | 6 | 7 | **6.45** |
| 18 | **ReMe** (agentscope-ai) | 8 | 5 | 5 | 5 | 8 | 5 | 7 | **6.25** |
| 19 | **MemMachine** | 7 | 5 | 5 | 7 | 7 | 6 | 6 | **6.25** |
| 20 | **langmem** (langchain-ai) | 6 | 6 | 7 | 7 | 6 | 6 | 6 | **6.25** |
| 21 | **claude-pilot** (maxritter) | 7 | 6 | 6 | 5 | 7 | 6 | 6 | **6.10** |
| 22 | **cursor-memory-bank** (vanzan01) | 5 | 6 | 7 | 7 | 6 | 6 | 6 | **6.05** |

**mastra** — Full agent framework (from Gatsby team) with built-in @mastra/memory. YC-backed. Best for TypeScript teams wanting memory as part of an integrated framework.

**A-mem** — Zettelkasten method for AI is genuinely novel (NeurIPS 2025). Self-organizing memory networks. Best for research-oriented applications.

**ReMe** — Most complete memory taxonomy with Task, Personal, Tool, and Working memory types. Tool Memory tracking performance and costs is a genuine unique differentiator. 679 commits, research papers, MCP support. Best for agents needing structured multi-type memory.

**MemMachine** — Universal memory layer with Working, Episodic, and Profile memory types. Graph DB + SQL backend. Python/TS SDKs, MCP, and REST API. 4,569 stars. Best for cross-platform agent memory standardization.

**langmem** — LangChain's dedicated memory module. 1,291 verified stars. Integrates natively with LangGraph. Best for LangChain/LangGraph ecosystem users.

**claude-pilot** — Quality enforcement via 15 hooks. Git worktree isolation. Smart model routing. Team Vault for shared knowledge. Best for professional Claude Code usage with quality standards.

**cursor-memory-bank** — Simplest possible approach: markdown files, zero dependencies. Best for Cursor users wanting low-friction memory with no database overhead.

---

## C Tier — Niche & Early Stage (5.0–5.9)

| Rank | Repo | Arch | Maturity | Docs | Adoption | Unique | Prod | Active | **Weighted** |
|------|------|------|----------|------|----------|--------|------|--------|-------------|
| 23 | **memobase** | 6 | 5 | 5 | 6 | 6 | 6 | 6 | **5.75** |
| 24 | **memU** (NevaMind-AI) | 6 | 5 | 4 | 8 | 6 | 5 | 5 | **5.70** |
| 25 | **memoripy** (caspianmoon) | 6 | 5 | 5 | 6 | 7 | 5 | 5 | **5.60** |
| 26 | **Memary** | 6 | 5 | 5 | 6 | 6 | 5 | 5 | **5.50** |
| 27 | **vestige** | 7 | 4 | 4 | 4 | 8 | 4 | 5 | **5.30** |
| 28 | **claude-diary** (rlancemartin) | 5 | 4 | 6 | 4 | 8 | 5 | 5 | **5.25** |
| 29 | **motorhead** | 6 | 5 | 5 | 5 | 6 | 5 | 4 | **5.25** |
| 30 | **nemori** (nemori-ai) | 7 | 4 | 4 | 3 | 7 | 4 | 5 | **4.90** |
| 31 | **memlayer** | 5 | 4 | 5 | 4 | 6 | 4 | 5 | **4.70** |
| 32 | **memonto** (shihanwan) | 7 | 4 | 5 | 3 | 8 | 3 | 3 | **4.70** |
| 33 | **Martian-Engineering/agent-memory** | 6 | 3 | 4 | 2 | 8 | 3 | 4 | **4.20** |
| 34 | **graphzep** (aexy-io) | 7 | 3 | 4 | 2 | 6 | 3 | 4 | **4.10** |

**memobase** — User-profile-based long-term memory backend for personalization. 2,566 stars. Best for applications focused on user modeling and personalized agent behavior.

**memU** — 9,343 verified stars. Lightweight memory utility. Best for projects needing a simple, high-adoption memory layer without heavy infrastructure.

**Memary** — Graph storage solution for persistent AI memory. 2,566 stars. Best for graph-centric memory with a lightweight footprint.

**vestige** — Cognitive memory MCP server for Claude with FSRS-6 spaced repetition and spreading activation. Written in Rust. Best for Claude users wanting psychologically grounded memory with forgetting curves.

**claude-diary** — Generative Agents-inspired elegance. Lightest-weight reflective memory (just `/diary` and `/reflect`). Best for individual developers wanting minimal friction.

**motorhead** — Memory and information retrieval server written in Rust. 907 stars. Best for Rust-native infrastructure needing a lightweight memory server.

**memlayer** — Plug-and-play memory in 3 lines. 257 stars. Best for rapid prototyping with minimal integration effort.

**memonto** — True semantic web foundations (RDF, SPARQL, OWL). Best for structured domain knowledge where schema control matters.

**agent-memory** — Pure bash KG with zero dependencies. Proof that memory doesn't require infrastructure. Best for constrained environments or educational use.

---

## Quick-Pick Guide

### By Use Case

| Use Case | Pick | Why |
|----------|------|-----|
| **General-purpose agent memory** | mem0 | Market leader, broadest integrations, safe default |
| **Temporal knowledge graphs** | graphiti | Bi-temporal model, 4 graph backends, industry standard |
| **Autonomous persistent agents** | letta | Self-editing memory, agent-as-OS paradigm |
| **Claude Code — maximum features** | claude-mem | 28.8k stars, progressive disclosure, web UI |
| **Claude Code — lightweight** | claude-diary | 2 commands, markdown files, Generative Agents-inspired |
| **Claude Code — quality enforcement** | claude-pilot | 15 hooks, git worktrees, Team Vault |
| **Claude Code — max power** | Continuous-Claude-v3 | 95% token reduction, 109 skills, 32 agents |
| **Agent memory that learns** | hindsight | Reflect operation, SOTA LongMemEval benchmarks, Mental Models |
| **Universal consumer memory** | supermemory | Browser extensions, Raycast, 50M tokens/user, 16.5k stars |
| **Cognitive MCP for Claude** | vestige | FSRS-6 spaced repetition, spreading activation, Rust |
| **Cursor memory** | cursor-memory-bank | Purpose-built, zero dependencies |
| **Tool-agnostic (MCP-native)** | mcp-memory-service | 13+ tool support, 5ms retrieval |
| **Enterprise SQL infrastructure** | Memori | Uses existing PostgreSQL/MySQL, no Neo4j needed |
| **Multi-agent task coordination** | beads | Git-backed dependency graphs, cell-level merge |
| **Knowledge engine** | cognee | ECL pipeline, ontology control, 30+ data sources |
| **Cognitively-inspired** | OpenMemory | 5-sector cognitive model, adaptive decay |
| **Redis infrastructure** | redis/agent-memory-server | Official Redis project, auto-extraction |
| **TypeScript agent framework** | mastra | Full framework with built-in memory |
| **Research / Zettelkasten** | A-mem | NeurIPS 2025, self-organizing memory networks |
| **Minimal / educational** | agent-memory | Pure bash, zero deps, functional KG |
| **RDF / semantic web** | memonto | Full RDF/SPARQL/OWL support |

### By Language

| Language | Top Pick | Runner-Up |
|----------|----------|-----------|
| **Python** | mem0 | graphiti |
| **TypeScript** | claude-mem | mastra |
| **Go** | beads | — |
| **Rust** | vestige | motorhead |
| **Bash** | agent-memory | — |
| **Any (via MCP)** | mcp-memory-service | graphiti MCP server |

### By Infrastructure Requirements

| Tier | Tools | What You Need |
|------|-------|--------------|
| **Zero deps** | cursor-memory-bank, claude-diary, agent-memory | File system only |
| **SQLite only** | mcp-memory-service, OpenMemory (local mode) | SQLite |
| **Managed API** | mem0 (hosted), supermemory, letta (cloud) | API key |
| **PostgreSQL** | Memori, Continuous-Claude-v3, OpenMemory | PostgreSQL |
| **Redis** | redis/agent-memory-server, MemOS | Redis |
| **Neo4j** | graphiti, cognee, memcp | Neo4j |
| **Cloudflare** | supermemory | Workers + Durable Objects + KV |
| **Full stack** | Continuous-Claude-v3 | PostgreSQL + pgvector + FAISS |

---

## Scoring Methodology Notes

- **Architecture (20%)**: Evaluated storage design (hybrid > single-backend), retrieval strategy (multi-signal > single), memory model sophistication (multi-type > flat), and scalability design.
- **Maturity (15%)**: Version number, total commits, release cadence, test coverage, backward compatibility history.
- **Documentation (10%)**: README quality, API reference completeness, quickstart guides, example code, architecture diagrams.
- **Adoption (15%)**: GitHub stars (primary signal), forks, npm/PyPI downloads, community contributions, third-party integrations.
- **Unique Value (15%)**: Novel approach not found elsewhere. Penalized commodity approaches that don't differentiate. Rewarded genuine innovation (bi-temporal, progressive disclosure, Zettelkasten, 5-sector cognitive, pure bash KG).
- **Production Ready (15%)**: Error handling, deployment options, monitoring/observability, migration support, security considerations, documented failure modes.
- **Active Development (10%)**: Commits in last 90 days, issue response time, feature roadmap, breaking change management.

## Market Landscape Summary

The agent memory space in early 2026 is dominated by three clear leaders (**mem0**, **graphiti**, **letta**) with distinct philosophies:
- **mem0**: Universal memory layer — works with everything, easiest to adopt
- **graphiti**: Temporal knowledge graph — most architecturally sophisticated
- **letta**: Agent-centric memory — most philosophically distinct

**supermemory** has emerged as a strong contender with 16.5k stars and a Cloudflare-native architecture, bridging consumer-facing memory (browser extensions, Raycast) with enterprise scale (5B+ tokens/day). **hindsight** has demonstrated SOTA benchmark performance on LongMemEval (verified by Virginia Tech and Washington Post) and reports Fortune 500 adoption, making its biomimetic 3-tier architecture with Mental Models a serious A Tier player.

The coding-agent memory space has **claude-mem** as the runaway leader, with **beads** emerging as the multi-agent coordination standard. **Cursor** has its own ecosystem (cursor-memory-bank), while **MCP** is becoming the universal integration layer that makes any memory system work with any agent.

Key trends:
1. **Knowledge graphs overtaking pure vector search** — 15+ graph-based repos vs 6 pure vector
2. **MCP as universal memory bus** — decouples memory from agent
3. **Temporal awareness becoming baseline** — tools without it feel incomplete
4. **Token efficiency as central design constraint** — every tool has a compression story
5. **Session memory to Agent memory paradigm shift** — the agent, not the session, should be persistent
6. **Learning-from-experience emerging** — hindsight's Reflect operation and Mental Models point toward agents that abstract and generalize from past interactions, not just recall them
7. **Consumer-facing memory gaining traction** — supermemory's browser extensions and Raycast integration show memory moving beyond developer tools into end-user products
