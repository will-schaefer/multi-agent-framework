# Deep Dive: Agent Memory & State Management Systems

> Detailed analysis of 25+ top memory repos, extracted via WebFetch of GitHub READMEs and documentation. Organized into General-Purpose Frameworks, Coding Agent Memory Tools, and Knowledge Graph Approaches.

---

## Part A: General-Purpose Memory Frameworks

### 1. mem0 (mem0ai/mem0) — ~47.4k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Multi-level memory: User Memory (long-term preferences), Session Memory (conversation context), Agent State (operational data). Graph + Vector hybrid storage with dual-storage approach: embeddings populate the vector database while nodes and edges flow into a Bolt-compatible graph backend. v1.0 introduced improved vector store support. REST API + SDKs. |
| **Memory Model** | Adaptive personalization across user, session, and agent levels. Maintains consistency across conversation contexts. Supports discrete memories, summaries, preferences. Memory organized by user_id, agent_id, and run_id for multi-tenant isolation. |
| **Retrieval** | Hybrid vector + graph retrieval. Semantic search with configurable result limits. 91% faster responses than full-context approaches. 90% lower token usage. Conflict Detector flags overlapping or contradictory nodes/edges during updates. LLM-powered Update Resolver decides whether to add, merge, invalidate, or skip graph elements. |
| **Integrations** | LLM: GPT-4.1-nano (default), multi-provider. Frameworks: LangGraph, CrewAI, Vercel AI SDK. Browser extension for ChatGPT/Perplexity/Claude. SDKs: Python + TypeScript. |
| **Persistence** | Vector stores (configurable backends). Graph databases: Neo4j, Memgraph, Amazon Neptune (Analytics + DB), Kuzu (embedded). Hosted SaaS + self-hosted OSS deployment. |
| **Maturity** | v1.0.3 (Feb 2026). 47.4k stars. Apache 2.0. Production-grade. 1,892 commits, 249 contributors, 5.3k forks, 4.6k dependents. OpenMemory MCP server for coding agents. |
| **Unique Differentiator** | Market leader by adoption. +26% accuracy vs OpenAI Memory on LoCoMo. Broadest SDK coverage. Both hosted and self-hosted. The "safe default choice." Scale of ecosystem adoption (249 contributors, 4.6k dependents) is unmatched. |

### 2. letta (letta-ai/letta) — ~21.1k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Stateful agent platform implementing the MemGPT architecture. OS-inspired memory management with memory blocks — customizable labeled components (e.g., "human" for user context, "persona" for agent identity). Agents are persistent entities that learn and self-improve. Specialized sleep-time agents can modify memory blocks asynchronously. |
| **Memory Model** | Three-tier hierarchy: (1) Core Memory — in-context editable blocks pinned to the context window (human info, persona, objectives), (2) Recall Memory — full conversation history searchable on disk, (3) Archival Memory — explicitly formulated knowledge in vector/graph databases. Tiered swapping between in-context and archival. Self-editing: agents modify their own memory blocks via tool calls. |
| **Retrieval** | Model-managed: the agent decides what to page in/out of its memory blocks. Core memory always in context; Recall memory via search-based retrieval from conversation history; Archival memory via vector search. Supports web search and tool use for augmented retrieval. As of Feb 2026: Introducing Context Repositories with programmatic context management and git-based versioning. |
| **Integrations** | Model-agnostic: Opus 4.5, GPT-5.2 recommended. SDKs: Python (letta-client), TypeScript (@letta-ai/letta-client). Tools, skills, subagents. |
| **Persistence** | Letta API backend (cloud or Docker self-hosted). Recall Memory on SQLite/PostgreSQL. Archival Memory on vector databases (Chroma, pgvector) and graph databases. 7,043 commits, 158+ contributors. |
| **Maturity** | v0.16.4 (Jan 2026). 21.1k stars. Apache 2.0. 173 releases. Very active development. Original MemGPT paper (NeurIPS 2023) established the paradigm. |
| **Unique Differentiator** | The MemGPT paradigm: agents manage their own memory like an OS manages virtual memory. Self-editing memory is philosophically distinct — the agent is the memory manager, not the framework. Sleep-time agents add asynchronous memory curation. The upcoming git-based Context Repositories add versioning to memory state. |

### 3. cognee (topoteretes/cognee) — ~12.4k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Three-stage ECL pipeline: Cognify (documents → knowledge graph), Memify (incrementally enhances the graph database, vector collections, and metastore — keeping knowledge graphs evolving rather than static), Search (query interconnected knowledge). 30+ data source ingestion (conversations, files, images, audio). |
| **Memory Model** | Multi-layer semantic connections. Documents become networked entities. Ontology-controlled graph structure — users define schemas. Entity typing with chunks and types as graph nodes. |
| **Retrieval** | Hybrid GraphRAG: vector similarity narrows semantic candidates, graph traversal traces relationships with provenance, time filters provide temporal context. Self-improving as relationships evolve. Superior to competitors on Human-like Correctness and DeepEval for multi-hop reasoning. |
| **Integrations** | LLM: OpenAI, Ollama. CLI + Python API. Local UI dashboard. Docker. Integrates Graphiti as temporal graph backend. LangGraph integration for persistent agent memory. |
| **Persistence** | Graph: Neo4j, FalkorDB, NetworkX. Vector: LanceDB and others. Docker compose. |
| **Maturity** | v0.5.2 (76 releases). 12.4k stars, 1.2k forks. Apache 2.0. Python (94.3%). |
| **Unique Differentiator** | ECL pipeline is clean and composable. Ontology control lets users define exactly what to store. Memify pipeline continuously refines the knowledge graph, making memory dynamic and self-improving. Multi-modal ingestion (30+ sources including images/audio). Best multi-hop reasoning in benchmarks. |

### 4. MemOS (MemTensor/MemOS) — ~5.2k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Three-layer Memory Operating System: (1) Interface Layer — parses natural language requests, identifies memory-related intents, invokes standardized Memory APIs, (2) Operation Layer — orchestrates MemScheduler (async task scheduling), MemLifecycle (lifecycle control), MemOperator (structural organization), (3) Infrastructure Layer — MemVault (storage), MemGovernance (access control), MemStore (persistence). Central abstraction: MemCube — a standardized memory unit enabling tracking, fusion, and migration of heterogeneous memory across tasks. |
| **Memory Model** | Three core types unified under MemCube: Parametric Memory (model weights and learned parameters), Activation Memory (runtime context and intermediate states), Plaintext Memory (conversation history, knowledge bases, tool traces). Also supports five practical categories: Conversation Memory, Knowledge Base Memory, Tool Memory, Image Memory, and Custom Tags. Tool memory captures and reuses learned tool-use patterns. |
| **Retrieval** | Context-aware retrieval that intelligently selects relevant memories rather than loading full chat history. Claims 72% lower token usage. Supports natural language feedback for memory correction and refinement. Redis Streams-based scheduling for memory operations. |
| **Integrations** | Agent Frameworks: OpenClaw (official MemOS Cloud plugin). Search: BochaAI Search Retriever. Protocol: MCP support. Multi-Agent: Memory sharing via user IDs. Python SDK. |
| **Persistence** | Graph: Neo4j, NebulaGraph. Vector: Qdrant. Task scheduling: Redis Streams with queue isolation. Deployment: Docker Compose or uvicorn. |
| **Maturity** | v2.0 "Stardust" (Dec 2025). 5.2k stars. Active development. Python. Published papers (arXiv:2505.22101, arXiv:2507.03724). |
| **Unique Differentiator** | The OS-level abstraction with MemCube as a standardized memory unit. Only framework that treats memory management as an operating system problem with three distinct layers (interface/operation/infrastructure), explicit lifecycle management, and the MemCube abstraction for heterogeneous memory types including parametric model memory — a category no other framework addresses. |

### 5. supermemory (supermemoryai/supermemory) — ~16.5k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Centralized HTTP API built with Hono, PostgreSQL + Drizzle ORM, hybrid vector + graph storage. Built on Cloudflare infrastructure: Workers (serverless compute), KV (edge storage), Pages (hosting), Durable Objects (custom vector engine). After embedding, memories are indexed into both a vector store and a graph database for precision retrieval. |
| **Memory Model** | Primarily semantic (saved content, notes, bookmarks) and episodic (conversation imports). Acts as both a personal knowledge management system and a programmatic agent memory layer. Users save URLs, PDFs, text, notes, and content from various services. |
| **Retrieval** | Sub-300ms recall using advanced embeddings for semantic understanding, graph-based enrichment identifying links between disparate information, and natural language chat interface for querying stored content. |
| **Integrations** | MCP Server: Supermemory MCP 4.0 for Claude, Cursor, and other AI tools. Browser extensions: Chrome/Edge (ChatGPT, Claude, Twitter/X importing). Platform connections: Notion, Google Drive, OneDrive. Raycast command-line access. TypeScript SDK (@supermemory/tools). |
| **Persistence** | PostgreSQL (Drizzle ORM). Custom vector engine on Cloudflare Durable Objects. Edge storage via Cloudflare KV. Self-hosting documented for enterprise. |
| **Maturity** | 16.5k stars. 1,419 commits, 65+ contributors. TypeScript (64.6%), MDX, Python. MIT. Commercial + OSS. |
| **Scale** | 50M tokens per user, 5B+ daily tokens for enterprises. |
| **Unique Differentiator** | Broadest consumer-facing integration surface — browser extensions, Raycast, MCP server, Notion/Drive/OneDrive connectors, and Twitter/X importing create a "universal memory" that captures content from everywhere a user works. Cloudflare-native architecture (Workers + Durable Objects + KV) provides edge-deployed performance at massive scale. |

### 6. redis/agent-memory-server — ~1.5k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Two-tier: Working Memory (session-scoped messages + structured memories) → Long-term Memory (semantic search, topic modeling, entity recognition). Configurable extraction strategies move data between tiers. REST API + MCP server. |
| **Memory Model** | Discrete memories, summaries, preferences, custom types. Automatic topic extraction, entity recognition, conversation summarization. |
| **Retrieval** | Vector-based semantic search + metadata filtering. AI-driven analysis for automatic topic extraction, entity recognition, deduplication, and summarization. Pluggable vector store factory system. |
| **Integrations** | LLM: 100+ providers via LiteLLM (OpenAI, Anthropic, AWS Bedrock, Ollama, Azure, Gemini). LangChain native tooling (automatic tool wrapping). MCP server. Separate API + worker containers. |
| **Persistence** | Redis with vector embeddings (pluggable vector store factory system). Embedding providers: OpenAI, Ollama, AWS Bedrock. |
| **Maturity** | v0.13.2 (Feb 2026). 1.5k stars. Apache 2.0. Python. Production-oriented (API + worker architecture). 664 commits, 17 contributors. |
| **Unique Differentiator** | Official Redis project — backed by Redis Labs' infrastructure expertise. 100+ LLM provider support via LiteLLM is the broadest provider coverage. Pluggable vector store factory. Auto-extraction pipeline (topics, entities, summaries). Most ops-friendly deployment model. |

### 7. A-mem (agiresearch/A-mem) — ~1k+ stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Agentic Memory using Zettelkasten method. Dynamic self-organizing memory with indexing and linking. Notes connect to form an evolving knowledge network. |
| **Memory Model** | Zettelkasten-inspired: atomic notes with links, dynamic indexing, emergent structure. The memory organizes itself as connections grow. |
| **Retrieval** | Graph traversal through linked notes. Relevance-based retrieval across the knowledge network. |
| **Integrations** | Python. NeurIPS 2025 paper implementation. |
| **Persistence** | In-memory / file-based. |
| **Maturity** | 1k+ stars. NeurIPS 2025. Research-to-production. |
| **Unique Differentiator** | Zettelkasten method for AI — the first to apply this personal knowledge management paradigm to agent memory. Self-organizing structure emerges from note linking. |

### 8. memoripy (caspianmoon/memoripy) — ~1k+ stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Short-term and long-term memory with semantic clustering. Memory decay over time. Cluster-based organization. |
| **Memory Model** | Dual: short-term (recent, high-salience) and long-term (consolidated, decayed). Semantic clustering groups related memories. Configurable decay rates. |
| **Retrieval** | Semantic similarity within clusters. Decay-weighted relevance scoring. |
| **Integrations** | Python. General-purpose. |
| **Persistence** | Configurable (local storage). |
| **Maturity** | 1k+ stars. Python. Early-to-mid stage. |
| **Unique Differentiator** | Memory decay is a first-class feature, not an afterthought. Semantic clustering provides natural organization. Inspired by human memory consolidation. |

### 9. langmem (langchain-ai/langmem) — ~1,291 stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | LangChain's official memory SDK with dual operational modes: Hot Path (Memory Tools) — real-time, agent-controlled memory where the agent decides what to persist during conversations; Background Mode — automated knowledge extraction without interrupting agent flow. Integrates natively with LangGraph for stateful workflows. |
| **Memory Model** | Working Memory (active conversation context via real-time tool invocations), Episodic Memory (conversation history and interaction records), Semantic Memory (extracted knowledge facts and user preferences), Procedural Memory (agent behavior optimization through prompt refinement). |
| **Retrieval** | Vector-based semantic search with embedding support (default: openai:text-embedding-3-small, 1536 dimensions). Agents autonomously decide what to persist and when to search. Automatic deduplication and conflict resolution. |
| **Integrations** | LangChain, LangGraph, LangSmith. Multi-LLM via LangChain providers (Anthropic Claude, OpenAI, others). Storage via any system implementing LangGraph's BaseStore interface. 307 projects depend on LangMem. |
| **Persistence** | InMemoryStore (development/testing), AsyncPostgresStore (production-grade), LangGraph Long-term Memory Store (native platform integration). Storage agnostic via BaseStore. |
| **Maturity** | ~1,291 stars. Official LangChain project. Python. Created January 2025. 12 contributors. 307 dependents. |
| **Unique Differentiator** | Dual hot-path/background-mode architecture within the LangChain ecosystem. The only framework that gives agents real-time autonomy to decide what to remember (hot path) while also running background extraction without interrupting agent flow. Deep LangGraph integration makes it the natural choice for LangChain ecosystem users. |

### 10. hindsight (vectorize-io/hindsight) — ~1.4k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Biomimetic data structures mimicking human memory organization. Three-tier memory structure: (1) World — environmental facts ("The stove gets hot"), (2) Experiences — agent's direct experiences ("I touched the stove and it hurt"), (3) Mental Models — learned understanding formed by reflecting on raw memories. Three core operations: Retain (store), Recall (retrieve), Reflect (form new connections between existing memories). |
| **Memory Model** | Semantic Memory (World facts and environmental knowledge), Episodic Memory (direct agent experiences with temporal awareness), Meta-Cognitive (Mental Models — learned abstractions from reflecting on memories, unique to Hindsight). |
| **Retrieval** | 4-way parallel retrieval merged via reciprocal rank fusion + cross-encoder reranking: (1) Semantic vector similarity, (2) BM25 keyword matching, (3) Graph entity/temporal link traversal, (4) Temporal time-range filtering. The most sophisticated retrieval pipeline in general-purpose memory frameworks. |
| **Integrations** | SDKs: Python (hindsight-client), TypeScript/Node.js (@vectorize-io/hindsight-client), REST API, CLI. LLM: OpenAI, Anthropic, Gemini, Groq, Ollama, LMStudio. IDE: Claude Code, Cursor skills. Deploy: Docker, Docker Compose, Kubernetes (Helm), Python embedded. |
| **Persistence** | PostgreSQL (internal or external). Docker standalone, Docker Compose (with PostgreSQL), Kubernetes deployment. |
| **Maturity** | ~1.4k stars. 480 commits, 171 forks. MIT. SOTA on LongMemEval (verified by Virginia Tech + Washington Post). Fortune 500 reported usage. |
| **Unique Differentiator** | The Reflect operation enables forming new Mental Models by analyzing connections between existing memories — no other framework supports this meta-cognitive capability. The three-tier World/Experiences/Mental Models structure mimics human cognitive architecture. 4-way retrieval fusion with cross-encoder reranking is the most sophisticated retrieval pipeline in this analysis. SOTA LongMemEval benchmark results add credibility. |

### 11. ReMe (agentscope-ai/ReMe) — ~980 stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Comprehensive memory taxonomy: Agent Memory = Long-Term Memory + Short-Term Memory = (Personal + Task + Tool) Memory + Working Memory. Each memory type has dedicated APIs for summarization and retrieval. Deployment: HTTP REST service, MCP Protocol (stdio transport for Claude), direct Python SDK import with async-first design. |
| **Memory Model** | The most complete memory taxonomy in general-purpose frameworks. Task Memory (execution trajectory lessons — success patterns, failure analysis, comparative patterns, validation mechanisms). Personal Memory (user-specific preferences, interaction styles, time-aware retrieval, progressive learning). Tool Memory (historical tool performance tracking with success rates and execution costs, LLM-as-Judge evaluation, parameter optimization — transforms static tool descriptions into "living, learned manuals"). Working Memory (message offload/reload for context overflow management, grep-style searching, on-demand content retrieval). |
| **Retrieval** | Context-aware semantic + temporal retrieval. Working memory uses intelligent offloading to handle long conversation histories within token constraints, with grep-style search for on-demand reload. |
| **Integrations** | Agent Frameworks: AgentScope runtime. Protocol: MCP (Claude-compatible). LLM Providers: Multiple via environment variable configuration. Deployment: HTTP REST API, MCP stdio, direct Python import. CLI: ReMeCli terminal interface with automatic conversation compaction. |
| **Persistence** | Elasticsearch (scalable distributed search), ChromaDB (vector database for semantic retrieval), local storage (development). Pluggable — custom implementations supported. |
| **Maturity** | ~980 stars. 679 commits. Apache 2.0. Python. pip install reme-ai (PyPI). Published research paper on arXiv (procedural memory). |
| **Unique Differentiator** | Tool Memory — no other framework tracks tool performance metrics (success rates, costs), evaluates tools via LLM-as-Judge, and generates optimized tool guidance from historical data. Most complete and psychologically-grounded memory taxonomy with clean separation of task/personal/tool/working memory types and dedicated APIs for each. |

---

## Part B: Coding Agent Memory Tools

### 1. claude-mem (thedotmack/claude-mem) — ~28.8k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | 5 lifecycle hooks → worker service (HTTP API, port 37777, web UI) → SQLite with FTS5 + Chroma vector DB. 5 MCP tools in three-layer workflow. Bun-managed. |
| **Memory Model** | Episodic with semantic compression. Raw tool outputs (1,000-10,000 tokens) compressed to ~500-token observations via Claude Agent SDK. Beta "Endless Mode" with biomimetic memory. |
| **Retrieval** | Progressive disclosure in 3 layers: (1) compact index (~50-100 tokens/result), (2) chronological timeline, (3) full observation details. ~10x token savings. Hybrid semantic + keyword via Chroma. |
| **Integrations** | Claude Code (primary), Claude Desktop, OpenClaw Gateway (Telegram/Discord/Slack), MCP. |
| **Persistence** | SQLite + FTS5, Chroma vector DB. File-based observations. |
| **Maturity** | v6.5.0. 28.8k stars. AGPL-3.0. Comprehensive docs at docs.claude-mem.ai. |
| **Unique Differentiator** | Progressive disclosure (3-layer filtering) achieves massive token efficiency. Worker service with web UI dashboard. Privacy controls via `<private>` tags. Most adopted Claude Code memory system. |

### 2. beads (steveyegge/beads) — ~16.5k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Git-backed graph issue tracker on Dolt (version-controlled SQL with cell-level merge). JSONL for git portability. Hash-based IDs prevent merge collisions in multi-agent workflows. Nested task hierarchy. |
| **Memory Model** | Structured task/project memory. Dependency-aware graphs replace markdown plans. Semantic memory decay for closed tasks. Graph links: `relates_to`, `duplicates`, `supersedes`, `replies_to`. |
| **Retrieval** | Task-oriented: `bd ready`, `bd show`, `bd dep add`. Auto-ready detection. |
| **Integrations** | GitHub Copilot, MCP server, Claude plugin. npm, Homebrew, Go install. |
| **Persistence** | Dolt SQL + JSONL. Stealth mode (local-only). Contributor mode (separate repos). |
| **Maturity** | v0.52.0 (Feb 2026). 16.5k stars, 238+ contributors, 6,325 commits. Go. |
| **Unique Differentiator** | Not a raw memory system — structured project memory via git-backed dependency graphs. Dolt cell-level merge for multi-agent. Most mature for team/multi-agent task coordination. |

### 3. Continuous-Claude-v3 (parcadei/Continuous-Claude-v3) — ~3.5k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | 5 integrated layers: Skills (109), Agents (32 specialized), Hooks (30). PostgreSQL + pgvector + FAISS (BGE-large-en-v1.5). YAML handoffs for token-efficient session transfers. |
| **Memory Model** | TLDR Code Analysis — 5-layer AST abstraction reducing tokens 95%: L1 AST extraction, L2 call graphs, L3 control flow, L4 data flow, L5 program dependency graphs. "Compound, don't compact." |
| **Retrieval** | FAISS + pgvector semantic search. Session lifecycle with continuity ledgers, handoffs, skill activation by intent, file claims, daemon-extracted learnings. |
| **Integrations** | Claude Code, Perplexity (oracle agent), Docker PostgreSQL. Optional SymPy/Z3/Pint math. |
| **Persistence** | PostgreSQL + pgvector, FAISS, file system (ledgers, handoffs), YAML. |
| **Maturity** | 3.5k stars, 269 forks. MIT. Requires PostgreSQL + FAISS setup. |
| **Unique Differentiator** | 5-layer AST code abstraction (95% token reduction) is remarkable. "Compound, don't compact" philosophy. 109 skills + 32 agents. Heaviest-weight but most feature-rich Claude Code enhancement. |

### 4. OpenMemory (CaviraOSS/OpenMemory) — ~3.3k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Hierarchical Memory Decomposition with temporal graph. 5 cognitive sectors: Episodic, Semantic, Procedural, Emotional, Reflective. Waypoint graph for associative traversal. Python SDK, Node SDK, HTTP API + dashboard + MCP, CLI. |
| **Memory Model** | 5-sector cognitive model with composite scoring (salience, recency, coactivation). Adaptive per-sector decay. Temporal KG with `valid_from`/`valid_to`. Explainable recall traces. |
| **Retrieval** | Multi-dimensional: vector search + waypoint graph traversal + composite scoring. Temporal reasoning. Multiple embedding providers (OpenAI/Gemini/Ollama/AWS/synthetic). |
| **Integrations** | LangChain, CrewAI, AutoGen, Streamlit. VS Code, Claude Desktop, Cursor, Windsurf (MCP). GitHub, Notion, Google Drive, OneDrive. Migration from Mem0/Zep/Supermemory. |
| **Persistence** | SQLite (local-first) or PostgreSQL (distributed). |
| **Maturity** | 3.3k stars, 384 forks. Apache 2.0. Multi-language SDKs. |
| **Unique Differentiator** | 5-sector cognitive model is the most psychologically grounded approach. Adaptive per-sector decay. Explainable recall traces. "Genuine cognitive memory, not vector databases with marketing." |

### 5. mcp-memory-service (doobidoo/mcp-memory-service) — ~1.3k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | MCP-compliant memory server. Graph-based knowledge representation with asymmetric + symmetric relationships. 75+ configurable memory types. SQLite / Cloudflare Workers + Vectorize / Hybrid (5ms local + cloud sync). |
| **Memory Model** | Knowledge graph with typed relationships. Episodic tracking + auto consolidation. Emotional metadata (valence, arousal). DeBERTa quality scoring. 78% memory compression via consolidation. |
| **Retrieval** | Hybrid BM25 + vector. Local MiniLM-L6-v2 ONNX embeddings. 5ms injection latency. Semantic deduplication. |
| **Integrations** | **13+ clients**: Claude Code, Desktop, Gemini Code Assist, Aider, GitHub Copilot CLI, Continue, Zed, Cody, VS Code, Cursor, Windsurf, Raycast, JetBrains, Sourcegraph, Qodo, ChatGPT Developer Mode. |
| **Persistence** | SQLite with integrity monitoring. Cloudflare Workers + Vectorize for cloud. Automated backups. |
| **Maturity** | v10.13.2. 1.3k stars. Apache 2.0. 2,063 commits, 1,161 tests (100% pass). |
| **Unique Differentiator** | Broadest integration ecosystem (13+ tools). DeBERTa quality scoring. D3.js graph visualization. SHODH API compliance. Most tool-agnostic solution. |

### 6. claude-pilot (maxritter/claude-pilot) — ~1.2k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | 15 lifecycle hooks enforcing quality. Quick mode + /spec mode (plan-verify-implement). Smart Opus/Sonnet routing. Git worktree isolation. Pilot Console for observations. |
| **Memory Model** | Observation-based persistent memory. Pre/post compaction hooks. Context scaling 0-100% with warnings. Skills auto-created via `/learn`. |
| **Retrieval** | Vexor semantic search. Memory loaded at SessionStart. Context monitoring. |
| **Persistence** | File system (.claude/rules, commands, skills, mcp). Git-based Team Vault. |
| **Maturity** | 1.2k stars. Python 3.12+. "Complexity is not a feature." |
| **Unique Differentiator** | Quality enforcement via 15 hooks. Git worktree isolation. Smart model routing. Team Vault for shared knowledge. Most ops-focused — professional production use. |

### 7. claude-diary (rlancemartin/claude-diary) — ~319 stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Three-tier inspired by Generative Agents paper: Observations → Reflections → Retrieval into CLAUDE.md. Two commands: `/diary` + `/reflect`. PreCompact hook at 200+ messages. |
| **Memory Model** | Episodic → Reflective pipeline. Diary: 8 structured sections. Reflections: 6 categories with weak (2+) vs strong (3+) pattern thresholds. Rule violation detection. |
| **Retrieval** | File-based. Reflections auto-update CLAUDE.md with one-line imperatives. `processed.log` prevents duplicates. |
| **Persistence** | File system: `~/.claude/memory/diary/`. Markdown only. |
| **Maturity** | 319 stars. MIT. 19 commits. Created Nov 2025. |
| **Unique Differentiator** | Inspired by Stanford's Generative Agents paper. Pattern recognition with strength thresholds. Automates what "some Anthropic employees do manually." Lightest-weight reflective memory. Elegant simplicity. |

---

## Part C: Knowledge Graph Memory Approaches

### 1. graphiti (getzep/graphiti) — ~22.9k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Pluggable driver architecture — backend-agnostic with 11 abstract operations across Node ops, Edge ops, Search, Graph Maintenance. Bi-temporal data model (event time + ingestion time). |
| **Memory Model** | Triplets: entities (nodes) + relationships (edges). Episodic data, semantic entities, communities. Temporal contradiction handling via edge invalidation. Custom entity definitions via Pydantic. |
| **Retrieval** | Hybrid: semantic embeddings + BM25 keyword + graph traversal. Sub-second latency without LLM summarization. Real-time incremental updates (no batch recomputation). |
| **Integrations** | LLM: OpenAI, Anthropic, Groq, Gemini. MCP server. FastAPI REST API. |
| **Persistence** | Neo4j 5.26, FalkorDB 1.1.2, Kuzu 0.11.2, Amazon Neptune + OpenSearch Serverless. 4 pluggable backends. |
| **Maturity** | 22.9k stars, 2.3k forks. Apache 2.0. 762 commits. |
| **Unique Differentiator** | Bi-temporal model (event time + ingestion time) enables true point-in-time queries. Temporal contradiction handling. 4 pluggable graph backends. Industry standard for temporal KG in agents. |

### 2. Memori (MemoriLabs/Memori) — ~12.1k stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | SQL-native memory layer with 3NF schema + semantic triples for knowledge graph. Three-level hierarchy: Entity → Process → Session. Asynchronous background augmentation (8 categories) with zero latency to primary operations. |
| **Memory Model** | Hybrid SQL + semantic triples. Tables for conversations, entity facts, process attributes, knowledge graph. Vectorized memories with in-memory semantic search. Background extraction: attributes, events, facts, people, preferences, relationships, rules, skills. |
| **Retrieval** | Vectorized memories + in-memory semantic search. Zero-latency primary ops (augmentation is async). SQL queries + semantic search hybrid. |
| **Integrations** | LLMs: Anthropic, Bedrock, Gemini, Grok, OpenAI. Frameworks: LangChain, Agno. DBs: PostgreSQL, MySQL, MongoDB, SQLite, Oracle, CockroachDB, Neon, Supabase. |
| **Persistence** | Any SQL via PEP 249 drivers or ORMs (Django, SQLAlchemy). Auto-migrations. Broadest DB support. |
| **Maturity** | v3.1.6 (Jan 2026). 12.1k stars, 1k forks, 27 contributors. Apache 2.0. 388 commits. |
| **Unique Differentiator** | SQL-native — uses your existing database (no Neo4j required). KG within SQL via semantic triples. Zero-latency async augmentation. Single-line initialization. Most enterprise-friendly approach. |

### 3. Martian-Engineering/agent-memory — ~9 stars

| Dimension | Details |
|-----------|---------|
| **Architecture** | Pure bash (4.0+) with `jq`. Three layers: Knowledge Graph (atomic JSON facts), Daily Notes (raw timeline), Tacit Knowledge (MEMORY.md behavioral patterns). Entity-specific folders. |
| **Memory Model** | Entity-centric with immutable fact records. Historical preservation (superseded facts marked, not deleted). Contradiction detection. Deduplication via Jaccard similarity (>70%). |
| **Retrieval** | Cascading 4-stage: entity matching → summary loading → fact search → daily notes fallback. Exponential time-decay: `score = e^(-lambda * days_old)`. |
| **Persistence** | File system only. JSON + Markdown. Zero databases. |
| **Maturity** | 9 stars. MIT. Pure bash. Zero external dependencies. |
| **Unique Differentiator** | Pure bash — proof that a functional KG doesn't require Neo4j. Contradiction detection with history. Exponential decay. The most philosophically minimal approach. |

---

## Cross-Cutting Comparison Table

| Repo | Stars | Storage | Memory Types | Retrieval | Token Efficiency | Setup | Target |
|------|-------|---------|-------------|-----------|-----------------|-------|--------|
| mem0 | 47.4k | Graph + Vector | User/Session/Agent | Hybrid vector+graph, conflict resolution | 90% lower usage | Low (SDK) | Universal |
| claude-mem | 28.8k | SQLite + Chroma | Episodic compressed | Progressive 3-layer | ~10x savings | Medium | Claude Code |
| graphiti | 22.9k | Neo4j/FalkorDB/Kuzu/Neptune | Entities + relationships | Hybrid (embed+BM25+graph) | Sub-second | Medium | Any agent |
| letta | 21.1k | Letta API + PG/Chroma | Core/Recall/Archival (self-editing) | Agent-managed + Context Repos | OS-like paging | Low (API) | Universal |
| beads | 16.5k | Dolt SQL + JSONL | Task graphs | Task-oriented | Memory decay | Low (binary) | Multi-agent |
| supermemory | 16.5k | PG + Cloudflare DO/KV | Semantic + Episodic | Vector + graph enrichment | Sub-300ms | Low (API) | Any agent |
| cognee | 12.4k | Neo4j/FalkorDB/NetworkX + LanceDB | Multi-layer semantic | GraphRAG hybrid | N/A | Medium | Any agent |
| Memori | 12.1k | Any SQL | SQL + semantic triples | Vectorized + SQL | Zero-latency async | Very Low | Enterprise |
| MemOS | 5.2k | Neo4j/Qdrant/Redis | Parametric/Activation/Plaintext (MemCube) | Context-aware | 72% lower usage | Medium | Any agent |
| Continuous-Claude-v3 | 3.5k | PG + FAISS | AST-based + semantic | FAISS + pgvector | 95% reduction | High | Claude Code |
| OpenMemory | 3.3k | SQLite/PG | 5-sector cognitive | Vector + waypoint + composite | Adaptive decay | Medium | Multi-agent |
| cursor-memory-bank | 3.0k | File system | File-based state | Hierarchical rules | 70% less initial | Very Low | Cursor |
| redis/agent-memory | 1.5k | Redis + vectors | Working + Long-term | Semantic + metadata | N/A | Medium | Any agent |
| hindsight | 1.4k | PostgreSQL | World/Experiences/Mental Models | 4-way fusion + reranking | N/A | Medium | Any agent |
| langmem | 1,291 | InMemory/PG/LangGraph | Working/Episodic/Semantic/Procedural | Agent-autonomous vector | N/A | Low (SDK) | LangChain |
| mcp-memory-service | 1.3k | SQLite/Cloudflare | Knowledge graph | BM25 + vector hybrid | 5ms injection | Medium | 13+ tools |
| ReMe | 980 | ES/ChromaDB/local | Task/Personal/Tool/Working | Semantic + temporal | Offload/reload | Low (SDK) | Any agent |

---

## Architectural Insights

### 1. Session Memory vs. Agent Memory: Two Paradigms

**Session-centric** (claude-mem, Continuous-Claude-v3, claude-diary): The session is the unit of capture. Memory records what happened and makes it available later. Simpler but stateless between sessions unless explicitly persisted.

**Agent-centric** (letta, letta-code, OpenMemory): The agent itself is the persistent entity. Memory belongs to the agent, not the session. More aligned with human cognition but requires a persistent identity layer.

### 2. Token Efficiency: The Universal Design Constraint

Every tool attacks context window limits differently:
- **Progressive disclosure** (claude-mem): Filter before fetching — 10x savings
- **AST abstraction** (Continuous-Claude-v3): Structural compression — 95% reduction
- **Rule loading** (cursor-memory-bank): Load only relevant rules — 70% less
- **Memory decay** (beads, agent-memory, memoripy): Forget stale info naturally
- **Quality scoring** (mcp-memory-service): Keep only high-quality memories
- **Self-editing** (letta): Agent decides what stays in context

### 3. Knowledge Graphs: Graph DB vs. SQL-Native

- **Graph DB camp** (Graphiti, Cognee, GraphZep): Neo4j/FalkorDB. Rich traversal and temporal modeling. Higher infrastructure cost.
- **SQL-native camp** (Memori, agent-memory): Existing databases or files. Lower cost but simpler graph ops. Memori proves semantic triples work in PostgreSQL.

### 4. The MCP Protocol as Universal Memory Bus

15+ MCP memory servers exist. Major frameworks (mem0, cognee, graphiti) now offer MCP endpoints. This decouples memory from agent — any MCP-compliant agent can use any MCP-compliant memory.

### 5. Retrieval Convergence: Hybrid is Standard

Pure vector search is insufficient. Mature tools combine:
- Vector similarity + BM25 keyword + graph traversal (graphiti)
- Waypoint traversal + composite scoring (OpenMemory)
- Quality scoring + emotional metadata (mcp-memory-service)
- Exponential decay + cascading stages (agent-memory)
- Progressive disclosure layers (claude-mem)

### 6. The Elegance Spectrum (Minimal → Maximal)

1. claude-diary — 2 commands, markdown files, Generative Agents-inspired
2. agent-memory — pure bash, JSON, zero dependencies
3. cursor-memory-bank — markdown, no databases
4. claude-pilot — 15 hooks, git worktrees, Vexor
5. claude-mem — SQLite + Chroma, worker service, web UI
6. mcp-memory-service — SQLite + Cloudflare, 13+ integrations, dashboard
7. OpenMemory — 5-sector cognitive model, temporal KG, multi-SDK
8. Memori — SQL + semantic triples, 8 async augmentation categories
9. Graphiti — bi-temporal, 4 graph backends, pluggable drivers
10. Cognee — ECL pipeline, 30+ data sources, ontology control
11. Continuous-Claude-v3 — PostgreSQL + FAISS, 109 skills, 32 agents, 30 hooks
