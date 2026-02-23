# Deep-Dive Analysis: General-Purpose Agent Memory Frameworks

This document analyzes 12 leading general-purpose memory frameworks for AI agents, evaluating each on architecture, memory model, retrieval strategy, integrations, persistence, maturity, and unique differentiators.

---

## 1. mem0ai/mem0 (~47.5k stars)

**Repository:** https://github.com/mem0ai/mem0
**License:** Apache 2.0
**Language:** Python + TypeScript

### Architecture
Mem0 is a universal memory layer that combines vector-based semantic search with optional graph memory for entity relationships. It operates with a dual-storage approach: embeddings populate the vector database while nodes and edges flow into a Bolt-compatible graph backend. An LLM extracts entities, relationships, and timestamps from conversation payloads, storing them in both systems simultaneously.

The system supports multi-level memory scoping:
- **User-level memory:** Long-term preferences and history
- **Session-level memory:** Conversation-specific context
- **Agent-level state:** Task-specific information

### Memory Model
Primarily **semantic** (extracted facts and preferences) and **episodic** (interaction history). No explicit procedural or working memory abstractions, though session-level state serves a working memory role. Memory is organized by user_id, agent_id, and run_id for multi-tenant isolation.

### Retrieval Strategy
Hybrid vector + graph retrieval:
1. `memory.search` performs vector similarity (optionally reranked by configured reranker)
2. Graph Memory runs in parallel, adding related entities in a `relations` array
3. A Conflict Detector flags overlapping or contradictory nodes/edges during updates
4. An LLM-powered Update Resolver decides whether to add, merge, invalidate, or skip graph elements

Performance: +26% accuracy over OpenAI Memory on LOCOMO benchmark, 91% lower p95 latency, 90% lower token cost.

### Integrations
- **LLM Providers:** OpenAI (default GPT-4.1-nano), plus configurable alternatives
- **Frameworks:** LangGraph, CrewAI, Vercel AI SDK
- **Browser Extension:** ChatGPT, Perplexity, Claude support
- **SDKs:** Python (`pip install mem0ai`) and TypeScript/JavaScript (`npm install mem0ai`)

### Persistence
- **Vector Stores:** Multiple supported (configurable)
- **Graph Databases:** Neo4j, Memgraph, Amazon Neptune (Analytics + DB), Kuzu (embedded)
- **Managed Platform:** mem0.ai with analytics and enterprise security

### Maturity
- **Version:** v1.0.0 (API modernization milestone)
- **Commits:** 1,892 on main
- **Contributors:** 249
- **Forks:** 5.3k
- **Dependents:** 4.6k projects
- **Research:** Published paper (arXiv:2504.19413) with benchmark validation
- **Docs:** Comprehensive at docs.mem0.ai

### Unique Differentiator
The hybrid vector + graph architecture with LLM-powered conflict resolution during updates. Most frameworks offer either vector or graph — Mem0 runs both in parallel with automatic entity extraction and relationship tracking, enabling multi-hop reasoning that pure vector approaches cannot achieve. The scale of ecosystem adoption (249 contributors, 4.6k dependents) is unmatched.

---

## 2. letta-ai/letta (~21.1k stars)

**Repository:** https://github.com/letta-ai/letta
**License:** Apache 2.0
**Language:** Python

### Architecture
Letta implements the MemGPT architecture, which treats the LLM context window as a constrained memory resource analogous to an OS managing RAM vs. disk. The agent has function calls enabling it to autonomously manage memory, moving data between in-context "core memory" (RAM) and externally stored "archival/recall memory" (disk).

Three-tier memory hierarchy:
1. **Core Memory (In-Context):** Editable memory blocks pinned to the context window (human info, persona, objectives)
2. **Recall Memory (Conversation History):** Full interaction history saved to disk automatically, searchable when needed
3. **Archival Memory (External Storage):** Explicitly formulated knowledge in vector/graph databases

### Memory Model
- **Working Memory:** Core memory blocks in the active context window
- **Episodic Memory:** Recall memory preserving complete conversation history
- **Semantic Memory:** Archival memory containing processed, indexed knowledge
- **Procedural Memory:** Implicit — agents learn behavior patterns through self-editing core memory over time

The key innovation is **self-editing memory**: agents autonomously rewrite their own core memory blocks using tool calls, and specialized "sleep-time agents" can also modify memory blocks asynchronously.

### Retrieval Strategy
- Core memory: Always in context (no retrieval needed)
- Recall memory: Search-based retrieval from conversation history database
- Archival memory: Vector search querying against stored knowledge
- As of Feb 2026: Introducing "Context Repositories" with programmatic context management and git-based versioning

### Integrations
- **LLM Providers:** Fully model-agnostic; recommended models include Opus 4.5, GPT-5.2
- **Interfaces:** Letta Code (CLI), Letta API (Python + TypeScript SDKs)
- **Features:** Skills, Subagents, Web search, Webpage fetching
- **Model Leaderboard:** leaderboard.letta.com for performance rankings

### Persistence
- **Recall Memory:** Automatic disk persistence (SQLite/PostgreSQL)
- **Archival Memory:** Vector databases (Chroma, pgvector) and graph databases
- **Core Memory:** Persisted as part of agent state

### Maturity
- **Version:** v0.16.4 (173 releases as of Jan 2026)
- **Contributors:** 158+
- **Stars:** 21.1k
- **Research:** Original MemGPT paper (NeurIPS 2023) established the paradigm
- **Docs:** docs.letta.com with comprehensive guides

### Unique Differentiator
The OS-inspired virtual context management paradigm. Letta is the only framework where the agent itself manages what stays in and out of context, treating the context window as a scarce resource. Self-editing memory blocks + sleep-time agents create a system where memory is not just stored/retrieved but actively curated by the agent. The upcoming git-based Context Repositories add versioning to memory state.

---

## 3. topoteretes/cognee (~12.4k stars)

**Repository:** https://github.com/topoteretes/cognee
**License:** Apache 2.0
**Language:** Python

### Architecture
Cognee is a knowledge engine that transforms raw data into persistent AI memory through a three-stage pipeline:
1. **`cognee.add()`** — Data ingestion from 30+ sources
2. **`cognee.cognify()`** — Knowledge graph construction (Extract-Cognify-Load model)
3. **`cognee.memify()`** — Memory algorithm application for optimization

The system runs a vector store and graph database side-by-side by design. Vectors deliver high-recall semantic candidates while graphs provide structure for relationship tracing across entities and time.

### Memory Model
- **Semantic Memory:** Knowledge graphs with entity-relationship structures
- **Episodic Memory:** Interconnected conversation data, files, images, audio transcriptions
- No explicit working memory or procedural memory abstractions

The Memify post-processing pipeline is unique: it incrementally enhances the graph database, vector collections, and metastore — keeping knowledge graphs evolving rather than static.

### Retrieval Strategy
Hybrid GraphRAG approach:
1. Vector search narrows semantic candidates
2. Graph traversal traces relationships with clear paths and provenance
3. Time filters provide temporal context
4. Combined results return contextually relevant answers beyond simple semantic matching

`cognee.search()` queries the unified knowledge graph for relationship-aware results.

### Integrations
- **LLM Providers:** OpenAI (default), Ollama, 30+ data source connectors
- **Graph Backends:** NetworkX, FalkorDB, Neo4j
- **Vector Backends:** LanceDB and others
- **Frameworks:** LangGraph integration for persistent agent memory
- **CLI:** `cognee-cli` with add/cognify/search/delete operations
- **Dashboard:** Local UI for management

### Persistence
- **Graph Databases:** Neo4j, FalkorDB, NetworkX
- **Vector Databases:** LanceDB and configurable alternatives
- **Data Sources:** 30+ connectors (files, APIs, databases)

### Maturity
- **Version:** v0.5.2 (76 releases as of Feb 2026)
- **Stars:** 12.4k
- **Forks:** 1.2k
- **Language:** Python 3.10-3.13
- **Research:** Paper on optimizing knowledge graphs for LLM reasoning
- **Docs:** docs.cognee.ai

### Unique Differentiator
The three-stage pipeline (add/cognify/memify) that builds and evolves knowledge graphs incrementally. Unlike traditional RAG systems that create static retrieval indices, Cognee's Memify pipeline continuously refines the knowledge graph, making memory dynamic and self-improving. The 30+ data source connectors make it the most versatile ingestion framework in this list.

---

## 4. MemTensor/MemOS (~5.2k stars)

**Repository:** https://github.com/MemTensor/MemOS
**License:** Apache 2.0
**Language:** Python

### Architecture
MemOS is a three-layer memory operating system:
1. **Interface Layer:** Parses natural language requests, identifies memory-related intents, invokes standardized Memory APIs
2. **Operation Layer:** Orchestrates MemScheduler (async task scheduling), MemLifecycle (lifecycle control), and MemOperator (structural organization)
3. **Infrastructure Layer:** MemVault (storage), MemGovernance (access control), MemStore (persistence), cross-platform interoperability

Central abstraction: **MemCube** — a standardized memory unit enabling tracking, fusion, and migration of heterogeneous memory across tasks and contexts.

### Memory Model
Three core memory types unified under MemCube:
- **Parametric Memory:** Model weights and learned parameters
- **Activation Memory:** Runtime context and intermediate states
- **Plaintext Memory:** Conversation history, knowledge bases, tool traces

Supports five practical memory categories: Conversation Memory, Knowledge Base Memory, Tool Memory, Image Memory, and Custom Tags.

### Retrieval Strategy
Context-aware retrieval that intelligently selects relevant memories rather than loading full chat history. Claims 72% lower token usage. Supports natural language feedback for memory correction and refinement.

### Integrations
- **Agent Frameworks:** OpenClaw (official MemOS Cloud plugin)
- **Search:** BochaAI Search Retriever
- **Protocol:** Model Context Protocol (MCP) support
- **Multi-Agent:** Memory sharing via user IDs

### Persistence
- **Graph Database:** Neo4j
- **Vector Database:** Qdrant
- **Graph Alternative:** NebulaGraph
- **Task Scheduling:** Redis Streams with queue isolation
- **Deployment:** Docker Compose or uvicorn

### Maturity
- **Version:** v2.0 "Stardust" (released Dec 24, 2025)
- **Stars:** 5.2k
- **Research:** Published papers (arXiv:2505.22101, arXiv:2507.03724)
- **Docs:** Dashboard + documentation site

### Unique Differentiator
The OS-level abstraction with MemCube as a standardized memory unit. MemOS is the only framework that treats memory management as an operating system problem with three distinct layers (interface/operation/infrastructure), explicit lifecycle management, asynchronous scheduling via Redis Streams, and the MemCube abstraction for heterogeneous memory types including parametric model memory — a category no other framework in this list addresses.

---

## 5. supermemoryai/supermemory (~16.5k stars)

**Repository:** https://github.com/supermemoryai/supermemory
**License:** MIT
**Language:** TypeScript (64.6%), MDX, Python

### Architecture
Supermemory is a memory engine designed as "your AI second brain." It uses a centralized HTTP API built with Hono, PostgreSQL + Drizzle ORM, with a hybrid vector + graph storage approach. After embedding, memories are indexed into both a vector store and a graph database for precision retrieval.

The system is built on Cloudflare infrastructure: Workers (serverless compute), KV (edge storage), Pages (hosting), Durable Objects (custom vector engine).

### Memory Model
Primarily **semantic** (saved content, notes, bookmarks) and **episodic** (conversation imports). Acts more as a personal knowledge management system than a programmatic agent memory layer. Users save URLs, PDFs, text, notes, and content from various services.

### Retrieval Strategy
Sub-300ms recall using:
1. Advanced embeddings for semantic understanding
2. Graph-based enrichment identifying links between disparate information
3. Natural language chat interface for querying stored content

### Integrations
- **MCP Server:** Supermemory MCP 4.0 for Claude, Cursor, and other AI tools
- **Browser Extensions:** Chrome/Edge (ChatGPT, Claude, Twitter/X importing)
- **Platform Connections:** Notion, Google Drive, OneDrive
- **Raycast:** Command-line access
- **Scale:** 50M tokens per user, 5B+ tokens daily for enterprises

### Persistence
- **Database:** PostgreSQL (Drizzle ORM)
- **Vector Engine:** Custom on Cloudflare Durable Objects
- **Edge Storage:** Cloudflare KV
- **Self-Hosting:** Documented for enterprise

### Maturity
- **Commits:** 1,419 on main
- **Contributors:** 65+
- **Stars:** 16.5k
- **Stack:** TypeScript-first, Remix framework, Tailwind CSS

### Unique Differentiator
The broadest consumer-facing integration surface — browser extensions, Raycast, MCP server, Notion/Drive/OneDrive connectors, and Twitter/X importing create a "universal memory" that captures content from everywhere a user works. The Cloudflare-native architecture (Workers + Durable Objects + KV) provides edge-deployed performance at massive scale (5B+ daily tokens). More of a "second brain for AI" than a developer memory SDK.

---

## 6. caspianmoon/memoripy (~681 stars)

**Repository:** https://github.com/caspianmoon/memoripy
**License:** Apache 2.0
**Language:** Python

### Architecture
Memoripy is a lightweight library with three core components:
1. **MemoryManager:** Central orchestrator for interactions, retrieval, and response generation
2. **MemoryStore:** Organizes interactions into temporal and semantic categories with clustering
3. **Storage Backends:** Abstract layer supporting in-memory and JSON persistence

### Memory Model
- **Short-Term Memory:** Recent interactions held in active context
- **Long-Term Memory:** Older interactions promoted based on usage and relevance
- **Semantic Clustering:** Similar memories grouped via hierarchical clustering
- **Concept Graphs:** Associative networks built between memories using NetworkX

### Retrieval Strategy
Multi-faceted approach combining:
1. **Semantic Matching:** Cosine similarity on embeddings (FAISS)
2. **Hierarchical Clustering:** Groups similar memories into semantic clusters
3. **Graph-Based Activation:** Spreading activation for relevance-based retrieval (NetworkX)
4. **Temporal Decay:** Older memories weaken; frequently accessed memories strengthen/reinforce

This is the only framework in this list that implements biologically-inspired memory decay and reinforcement.

### Integrations
- **LLM Providers:** OpenAI, Azure OpenAI, OpenRouter, Ollama
- **Embedding Models:** OpenAI embeddings, Ollama (mxbai-embed-large)
- **Dependencies:** FAISS, NumPy, NetworkX, scikit-learn, LangChain

### Persistence
- **In-Memory:** For development/testing
- **JSON Files:** File-based persistence for production
- **Extensible:** Abstract BaseStorage for custom implementations

### Maturity
- **Commits:** 27
- **Stars:** 681
- **Contributors:** 6
- **Forks:** 59
- **Version:** No formal releases (master branch only)
- **Status:** Research/experimental — low commit count, small team

### Unique Differentiator
The biologically-inspired memory model with temporal decay, reinforcement, spreading activation, and hierarchical semantic clustering. While other frameworks focus on storage and retrieval infrastructure, Memoripy models how human memory actually works — memories fade, frequently accessed ones strengthen, and related concepts activate each other through associative networks. Ideal for research on cognitive memory architectures.

---

## 7. agentscope-ai/ReMe (~980 stars)

**Repository:** https://github.com/agentscope-ai/ReMe
**License:** Apache 2.0
**Language:** Python

### Architecture
ReMe implements a comprehensive memory taxonomy: `Agent Memory = Long-Term Memory + Short-Term Memory = (Personal + Task + Tool) Memory + (Working Memory)`. Each memory type has dedicated APIs for summarization and retrieval.

Deployment options include HTTP REST service, MCP Protocol (stdio transport for Claude), and direct Python SDK import with async-first design.

### Memory Model
The most complete memory taxonomy in this analysis:
- **Task Memory (Procedural):** Extracts lessons from execution trajectories — success patterns, failure analysis, comparative patterns, validation mechanisms
- **Personal Memory (Episodic + Semantic):** User-specific preferences, interaction styles, time-aware retrieval, progressive learning
- **Tool Memory (Optimization):** Historical tool performance (success rates, execution costs), LLM-as-Judge evaluation, parameter optimization — transforms static tool descriptions into "living, learned manuals"
- **Working Memory (Short-term):** Message offload/reload for context overflow management, grep-style searching, on-demand content retrieval

### Retrieval Strategy
Context-aware combining semantic similarity with temporal relevance. Working memory uses intelligent offloading to handle long conversation histories within token constraints, with grep-style search for on-demand reload.

### Integrations
- **Agent Frameworks:** AgentScope runtime
- **Protocol:** MCP (Claude-compatible)
- **LLM Providers:** Multiple via environment variable configuration
- **Deployment:** HTTP REST API, MCP stdio, direct Python import
- **CLI:** ReMeCli terminal interface with automatic conversation compaction

### Persistence
- **Local/Memory Storage:** In-process (development)
- **Elasticsearch:** Scalable distributed search
- **ChromaDB:** Vector database for semantic retrieval
- **Pluggable:** Custom implementations supported

### Maturity
- **Commits:** 679
- **Stars:** 980
- **Package:** `pip install reme-ai` on PyPI
- **Recent Activity:** Feb 2026 (ReMeCli), Dec 2025 (research paper), Oct 2025 (direct import)
- **Research:** Published on arXiv (procedural memory)

### Unique Differentiator
**Tool Memory** — no other framework in this list tracks tool performance metrics (success rates, costs), evaluates tools via LLM-as-Judge, and generates optimized tool guidance from historical data. ReMe's memory taxonomy is the most psychologically-grounded, with clean separation of task/personal/tool/working memory types and dedicated APIs for each.

---

## 8. langchain-ai/langmem (~500+ stars)

**Repository:** https://github.com/langchain-ai/langmem
**License:** MIT
**Language:** Python

### Architecture
LangMem provides functional primitives for memory management with native LangGraph integration. Two operational modes:
1. **Hot Path (Memory Tools):** Real-time, agent-controlled memory during conversations — the agent decides what to persist using `create_manage_memory_tool()` and searches with `create_search_memory_tool()`
2. **Background Mode:** Automated knowledge extraction without interrupting agent flow

### Memory Model
- **Working Memory:** Active conversation context via real-time tool invocations
- **Episodic Memory:** Conversation history and interaction records
- **Semantic Memory:** Extracted knowledge facts and user preferences
- **Procedural Memory:** Agent behavior optimization through prompt refinement

### Retrieval Strategy
Vector-based semantic search with embedding support (default: `openai:text-embedding-3-small`, 1536 dimensions). Agents autonomously decide what to persist and when to search, maintaining memory consistency through automatic deduplication and conflict resolution.

### Integrations
- **Primary:** Deep LangGraph integration (native to the LangGraph platform)
- **LLM Providers:** Anthropic Claude, OpenAI, and others
- **Storage:** Any system implementing LangGraph's BaseStore interface
- **Dependents:** 307 projects depend on LangMem

### Persistence
- **InMemoryStore:** Process-memory only (development/testing)
- **AsyncPostgresStore:** Production-grade persistence across restarts
- **LangGraph Long-term Memory Store:** Native platform integration
- **Storage Agnostic:** Works with any BaseStore implementation

### Maturity
- **Created:** January 2025
- **Contributors:** 12
- **Stars:** 500+
- **Dependents:** 307 projects
- **Status:** Young but backed by LangChain's ecosystem

### Unique Differentiator
The dual hot-path/background-mode architecture within the LangChain ecosystem. LangMem is the only framework that gives agents real-time autonomy to decide what to remember (hot path) while also running background extraction without interrupting the agent flow. Deep LangGraph integration makes it the natural choice for teams already in the LangChain ecosystem, though this tight coupling is also a limitation for non-LangChain users.

---

## 9. vectorize-io/hindsight (~1.4k stars)

**Repository:** https://github.com/vectorize-io/hindsight
**License:** MIT
**Language:** Python + TypeScript

### Architecture
Hindsight organizes memories using "biomimetic data structures" mimicking human memory organization. Three-tier memory structure:
1. **World:** Facts about the environment ("The stove gets hot")
2. **Experiences:** Agent's direct experiences ("I touched the stove and it hurt")
3. **Mental Models:** Learned understanding formed by reflecting on raw memories

Three core operations: **Retain** (store), **Recall** (retrieve), **Reflect** (form new connections between existing memories).

### Memory Model
- **Semantic Memory:** World facts and environmental knowledge
- **Episodic Memory:** Direct agent experiences with temporal awareness
- **Meta-Cognitive:** Mental Models — learned abstractions from reflecting on memories (unique to Hindsight)

### Retrieval Strategy
Four parallel strategies merged via reciprocal rank fusion + cross-encoder reranking:
1. **Semantic:** Vector similarity search
2. **Keyword:** BM25 matching
3. **Graph:** Entity and temporal link traversal
4. **Temporal:** Time-range filtering

The Reflect operation enables deeper analysis — forming new connections between existing memories for use cases like risk mitigation or opportunity identification.

### Integrations
- **LLM Providers:** OpenAI, Anthropic, Gemini, Groq, Ollama, LMStudio
- **SDKs:** Python (`hindsight-client`), Node.js/TypeScript (`@vectorize-io/hindsight-client`), REST API, CLI
- **IDE Support:** Claude Code, Cursor skills
- **Deployment:** Docker, Docker Compose, Kubernetes (Helm), Python embedded

### Persistence
- **Database:** PostgreSQL (internal or external)
- **Deployment:** Docker standalone, Docker Compose (with PostgreSQL), Kubernetes

### Maturity
- **Commits:** 480
- **Stars:** 1.4k
- **Forks:** 171
- **Benchmark:** State-of-the-art on LongMemEval (verified by Virginia Tech + Washington Post)
- **Production:** Reported Fortune 500 usage
- **Community:** Slack channel

### Unique Differentiator
The **Reflect** operation — no other framework enables agents to form new mental models by analyzing connections between existing memories. The three-tier World/Experiences/Mental Models structure mimics human cognitive architecture. The four-way retrieval fusion (semantic + keyword + graph + temporal) with cross-encoder reranking is the most sophisticated retrieval pipeline in this analysis. State-of-the-art LongMemEval benchmark results add credibility.

---

## 10. redis/agent-memory-server (~1.5k stars)

**Repository:** https://github.com/redis/agent-memory-server
**License:** Apache 2.0
**Language:** Python

### Architecture
Two-tier memory model:
1. **Working Memory (Session-scoped):** Messages, structured memories, conversation summaries, metadata
2. **Long-term Memory (Persistent):** Semantic search, topic modeling, entity recognition, deduplication

Dual interface: REST API + MCP server. Configurable memory extraction strategies (discrete items, summaries, preferences, custom formats).

### Memory Model
- **Working Memory:** Session-scoped temporary storage
- **Episodic Memory:** Discrete interaction records
- **Semantic Memory:** Entity-based and topic-extracted knowledge
- **Preference Memory:** User preference tracking
- Automatic topic extraction, entity recognition, and summarization

### Retrieval Strategy
Vector-based similarity search with metadata filtering. AI-driven analysis for automatic topic extraction, entity recognition, deduplication, and summarization. Configurable extraction strategies rather than one-size-fits-all defaults.

### Integrations
- **LLM Providers:** 100+ via LiteLLM (OpenAI, Anthropic, AWS Bedrock, Ollama, Azure, Gemini)
- **Frameworks:** LangChain (automatic tool wrapping), MCP-compatible applications
- **Python SDK:** Direct client with LangChain tool conversion
- **Examples:** Cursor and Claude Desktop environments

### Persistence
- **Primary:** Redis (vector store with pluggable factory system)
- **Embedding Providers:** OpenAI, Ollama, AWS Bedrock
- **Task Backend:** Asyncio (development) or Docker workers (production)

### Maturity
- **Version:** v0.13.2 (Feb 5, 2026; 16 releases)
- **Commits:** 664
- **Contributors:** 17
- **Status:** Actively maintained by Redis (the company)
- **Docs:** Comprehensive deployment guides

### Unique Differentiator
**Redis-native performance** with corporate backing from Redis Inc. The 100+ LLM provider support via LiteLLM is the broadest provider coverage in this list. Configurable memory extraction strategies (not just "save everything") and the dual REST/MCP interface make it the most deployment-flexible option. Being backed by Redis ensures long-term maintenance and production-grade reliability.

---

## 11. agiresearch/A-mem (~838 stars)

**Repository:** https://github.com/agiresearch/A-mem
**License:** MIT
**Language:** Python

### Architecture
A-MEM implements a Zettelkasten-inspired memory system where memories are organized as interconnected notes rather than isolated entries. The architecture has four layers:
1. Memory ingestion and processing
2. Semantic embedding and indexing (ChromaDB)
3. Relationship detection and linking
4. Evolution and metadata updating

Upon memory addition, the system analyzes historical entries for semantic relationships and establishes meaningful connections automatically.

### Memory Model
- **Semantic Memory:** Content, tags, categories, keywords, and generated context descriptions
- **Associative Memory:** Interconnected knowledge networks (Zettelkasten method)
- **Evolving Memory:** Automatic semantic analysis and metadata refinement over time

Each memory entry contains: content, tags, category, timestamp, extracted keywords, and generated context descriptions.

### Retrieval Strategy
Zettelkasten-inspired approach:
1. ChromaDB vector similarity for initial candidate retrieval
2. Semantic relationship analysis across stored entries
3. Automatic connection establishment between related concepts
4. Continuous memory refinement — metadata evolves as new memories are added

### Integrations
- **LLM Providers:** OpenAI (GPT-4, GPT-3.5-Turbo), Ollama (local deployment)
- **Embedding Models:** all-MiniLM-L6-v2 (default), configurable alternatives
- **Package:** PyPI installable

### Persistence
- **Vector Database:** ChromaDB (primary)
- **Note Structure:** Content + tags + category + timestamp + keywords + context

### Maturity
- **Stars:** 838
- **Forks:** 92
- **Research:** Published paper (arXiv:2502.12110)
- **Status:** Research project from AGI Research group

### Unique Differentiator
The **Zettelkasten knowledge management paradigm** applied to AI memory. Rather than treating memories as isolated vector entries, A-MEM creates interconnected note networks where each memory links to semantically related entries, and the network evolves continuously as new memories are added. This is the only framework directly inspired by a proven human knowledge management methodology.

---

## 12. nemori-ai/nemori (~200+ stars)

**Repository:** https://github.com/nemori-ai/nemori
**License:** MIT
**Language:** Python 3.10+

### Architecture
Nemori is a self-organizing long-term memory substrate that aligns AI memory with human episodic memory granularity through Event Segmentation Theory. Two-step alignment process:
1. **Boundary Alignment:** LLM-powered boundary detection segments conversations into semantically coherent episodes
2. **Representation Alignment:** Episode generators convert segments into rich narratives with temporal anchors and source attribution

A Predict-Calibrate learning loop:
- **Predict:** Hypothesize new episodes from existing semantic knowledge to identify gaps
- **Calibrate:** Extract high-value facts from discrepancies and integrate into semantic knowledge

### Memory Model
- **Episodic Memory:** Conversation segments with temporal anchors and source attribution
- **Semantic Memory:** Distilled durable knowledge extracted from episodes
- Dual storage: `episodes/` and `semantic/` directories

### Retrieval Strategy
Four integrated search modes:
1. **BM25 Search:** Keyword-based retrieval (spaCy tokenization)
2. **Vector Search:** Semantic similarity via embeddings (ChromaDB)
3. **Hybrid Search:** Combined keyword + semantic
4. **Original Text Search:** Direct conversation fragment retrieval

### Integrations
- **LLM Providers:** OpenAI API (configurable models)
- **Vector Database:** ChromaDB
- **Tokenization:** spaCy (English + Chinese)
- **Testing:** pytest, mypy, ruff

### Persistence
- **Format:** JSONL-based persistence
- **Vector Store:** ChromaDB
- **Structure:** `memories/episodes/` + `memories/semantic/`

### Maturity
- **Contributors:** 2
- **Stars:** ~200
- **Release:** Sep 26, 2025 (initial open-source)
- **Latest Update:** Oct 28, 2025
- **Status:** Early-stage research project

### Unique Differentiator
The **Event Segmentation Theory alignment** with Predictive Processing. Nemori is the only framework grounded in cognitive science research on how humans segment continuous experience into discrete episodes. The Predict-Calibrate loop (hypothesize gaps from semantic knowledge, then calibrate with new facts) is a novel approach not seen in other frameworks. Benchmark results show competitive performance using only 3,000 context tokens.

---

## Comparison Table

| Framework | Stars | Architecture | Memory Types | Retrieval | Storage Backends | LLM Providers | Maturity |
|-----------|-------|-------------|-------------|-----------|-----------------|---------------|----------|
| **mem0** | 47.5k | Vector + Graph hybrid | Semantic, Episodic | Hybrid vector+graph, conflict resolution | Neo4j, Memgraph, Neptune, Kuzu, vector DBs | OpenAI + configurable | Production (v1.0, 249 contributors) |
| **letta** | 21.1k | OS-inspired virtual context (MemGPT) | Working, Episodic, Semantic, Procedural | Core (in-context), recall (search), archival (vector) | SQLite, PostgreSQL, pgvector, Chroma | Model-agnostic (all major) | Mature (v0.16.4, 158 contributors) |
| **cognee** | 12.4k | Graph + Vector pipeline | Semantic, Episodic | GraphRAG hybrid, time filters | Neo4j, FalkorDB, NetworkX, LanceDB | OpenAI, Ollama | Growing (v0.5.2, 76 releases) |
| **supermemory** | 16.5k | Centralized API, Cloudflare-native | Semantic, Episodic | Vector + graph enrichment | PostgreSQL, Cloudflare Durable Objects | Via MCP (Claude, Cursor) | Active (1,419 commits, 65 contributors) |
| **MemOS** | 5.2k | Three-layer OS (Interface/Operation/Infra) | Parametric, Activation, Plaintext | Context-aware, 72% token savings | Neo4j, Qdrant, NebulaGraph, Redis Streams | Via OpenClaw | Active (v2.0, papers published) |
| **memoripy** | 681 | Lightweight lib (Manager/Store/Backend) | Short-term, Long-term, Semantic clusters | Decay + reinforcement + spreading activation | In-memory, JSON files | OpenAI, Azure, Ollama | Early (27 commits, 6 contributors) |
| **ReMe** | 980 | Modular taxonomy (Task/Personal/Tool/Working) | Procedural, Episodic, Semantic, Working | Semantic + temporal, offload/reload | Elasticsearch, ChromaDB, local | Multiple via env vars | Active (679 commits, research papers) |
| **langmem** | 500+ | Hot-path + Background modes | Working, Episodic, Semantic, Procedural | Vector search, agent-autonomous | InMemoryStore, AsyncPostgres, LangGraph | Anthropic, OpenAI, others | Young (Jan 2025, 12 contributors) |
| **hindsight** | 1.4k | Biomimetic (World/Experiences/Mental Models) | Semantic, Episodic, Meta-cognitive | 4-way fusion + cross-encoder reranking | PostgreSQL | OpenAI, Anthropic, Gemini, Groq, Ollama | Active (480 commits, SOTA benchmarks) |
| **redis-memory** | 1.5k | Two-tier (Working + Long-term) | Working, Episodic, Semantic, Preference | Vector similarity + metadata filtering | Redis | 100+ via LiteLLM | Active (v0.13.2, Redis-backed) |
| **A-mem** | 838 | Zettelkasten note network | Semantic, Associative, Evolving | ChromaDB vector + relationship linking | ChromaDB | OpenAI, Ollama | Research (paper published) |
| **nemori** | 200+ | Event Segmentation Theory | Episodic, Semantic | BM25 + vector + hybrid + original text | JSONL, ChromaDB | OpenAI | Early (2 contributors) |

## Architectural Insights

### Storage Pattern Distribution
- **Vector-only:** memoripy, langmem, A-mem
- **Vector + Graph hybrid:** mem0, cognee, supermemory, MemOS, hindsight
- **Specialized:** letta (OS-managed), redis-memory (Redis-native), nemori (JSONL + ChromaDB), ReMe (Elasticsearch + ChromaDB)

### Memory Model Sophistication (ranked)
1. **ReMe** — Most complete taxonomy (Task/Personal/Tool/Working with dedicated APIs)
2. **letta** — Full cognitive model (Working/Episodic/Semantic/Procedural) with self-editing
3. **hindsight** — Unique meta-cognitive layer (Mental Models from reflection)
4. **MemOS** — Novel parametric memory type (model weights as memory)
5. **mem0** — Practical user/session/agent scoping with graph relationships
6. **memoripy** — Biologically-inspired decay and reinforcement
7. **cognee** — Evolving knowledge graphs via Memify pipeline
8. **langmem** — Four types but tightly coupled to LangGraph
9. **redis-memory** — Practical working + long-term split
10. **nemori** — Rigorous episodic/semantic grounded in cognitive science
11. **A-mem** — Zettelkasten-specific associative model
12. **supermemory** — More personal knowledge management than agent memory

### Retrieval Sophistication (ranked)
1. **hindsight** — 4-way fusion (semantic + keyword + graph + temporal) with cross-encoder reranking
2. **mem0** — Hybrid vector + graph with LLM-powered conflict resolution
3. **cognee** — GraphRAG with time filters and provenance tracking
4. **memoripy** — Biologically-inspired decay + spreading activation + clustering
5. **nemori** — 4 search modes (BM25 + vector + hybrid + original)
6. **redis-memory** — Vector similarity + metadata filtering + AI analysis
7. **ReMe** — Semantic + temporal with working memory offload/reload
8. **letta** — OS-managed context + archival vector search
9. **langmem** — Agent-autonomous vector search
10. **A-mem** — Vector + Zettelkasten relationship linking
11. **MemOS** — Context-aware (details sparse)
12. **supermemory** — Vector + graph enrichment (details sparse)

### Production Readiness (ranked)
1. **mem0** — v1.0, 249 contributors, 4.6k dependents, published benchmarks
2. **letta** — v0.16.4, 158 contributors, NeurIPS paper, corporate backing
3. **redis-memory** — v0.13.2, Redis Inc. backing, 100+ LLM providers
4. **supermemory** — 16.5k stars, 65 contributors, enterprise scale (5B+ tokens/day)
5. **cognee** — v0.5.2, 76 releases, growing ecosystem
6. **hindsight** — SOTA benchmarks, Fortune 500 reported usage, Kubernetes support
7. **MemOS** — v2.0, research papers, Docker deployment
8. **ReMe** — 679 commits, PyPI package, MCP support
9. **langmem** — LangChain backing, 307 dependents, but young
10. **A-mem** — Research project with published paper
11. **memoripy** — 27 commits, experimental
12. **nemori** — 2 contributors, early research
