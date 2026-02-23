# Agent Memory & State Management — Master Repository List

> Exhaustive search conducted 2026-02-17 across GitHub keyword search, GitHub Topics, npm, PyPI, Cargo, Go packages, awesome-lists, blog posts, research papers, and community discussions.
>
> **Methodology**: 5 parallel search agents covering different discovery surfaces, consolidated and deduplicated. Known repos from `master-curated-lists.md` are marked with ⭐ (included for completeness but not counted as "new").

---

## Tier 1: 10,000+ Stars — Category Leaders

| # | Repo | Stars | Language | Description | Known? |
|---|------|-------|----------|-------------|--------|
| 1 | [mem0ai/mem0](https://github.com/mem0ai/mem0) | ~47.4k | Python | Universal memory layer for AI Agents. User/session/agent-level memory with graph + vector storage. 26% higher accuracy than OpenAI Memory, 91% lower latency. | ⭐ |
| 2 | [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | ~27k | TypeScript | Auto-captures Claude sessions, compresses with AI, injects context into future sessions. Now supports Cursor too. | NEW |
| 3 | [getzep/graphiti](https://github.com/getzep/graphiti) | ~22k | Python | Real-time temporal knowledge graphs for AI agents. Bi-temporal data model, hybrid retrieval (semantic + BM25 + graph). P95 latency 300ms. MCP server for Claude/Cursor. | ⭐ |
| 4 | [letta-ai/letta](https://github.com/letta-ai/letta) | ~20.3k | Python | Stateful agent platform (formerly MemGPT). OS-inspired memory management with tiered swapping. Core memory blocks in prompt window. #1 on Terminal-Bench. | ⭐ |
| 5 | [supermemoryai/supermemory](https://github.com/supermemoryai/supermemory) | 16,488 | TypeScript | Universal Memory API. Fast Memory API + Router. Claims new SOTA on agent memory benchmarks. | NEW |
| 6 | [steveyegge/beads](https://github.com/steveyegge/beads) | ~16.4k | Go | Graph-based git-backed memory for coding agents. Semantic memory decay, hash-based IDs, multi-agent support. | NEW |
| 7 | [topoteretes/cognee](https://github.com/topoteretes/cognee) | ~11.4k | Python | Knowledge engine for AI agent memory in 6 lines. ECL pipeline (Extract, Cognify, Load). Knowledge graph generation from documents. MCP server included. | NEW |

---

## Tier 2: 1,000–9,999 Stars — Established Projects

| # | Repo | Stars | Language | Description | Known? |
|---|------|-------|----------|-------------|--------|
| 8 | [NevaMind-AI/memU](https://github.com/NevaMind-AI/memU) | 9,343 | Python | Memory for 24/7 proactive agents. Download-and-use, reduces LLM token costs. | NEW |
| 9 | [mastra-ai/mastra](https://github.com/mastra-ai/mastra) | ~7.5k | TypeScript | AI framework from Gatsby team with built-in @mastra/memory package. Workflows, RAG, evals. YC-backed. | NEW |
| 10 | [MemTensor/MemOS](https://github.com/MemTensor/MemOS) | ~5.2k | Python | Memory Operating System for LLMs. v2.0 with KB management, multi-modal memory, tool memory, Redis Streams scheduling. | ⭐ |
| 11 | [MemMachine/MemMachine](https://github.com/MemMachine/MemMachine) | 4,569 | Python/TS | Universal memory layer. Working + Episodic + Profile memory types. Graph DB + SQL. Python/TS SDKs, MCP, REST. | NEW |
| 12 | [getzep/zep](https://github.com/getzep/zep) | 4,068 | Python | Memory layer for conversational AI. Long-term memory, automatic summarization, enrichment. Separate from graphiti. | NEW |
| 13 | [parcadei/Continuous-Claude-v3](https://github.com/parcadei/Continuous-Claude-v3) | ~3.5k | Python | Context management via hooks, ledgers, handoffs for Claude Code. "Compound, don't compact." | NEW |
| 14 | [aiming-lab/SimpleMem](https://github.com/aiming-lab/SimpleMem) | 2,924 | Python | Efficient lifelong memory via semantic lossless compression. 64% boost over Claude-Mem on LoCoMo. | ⭐ |
| 15 | [CaviraOSS/OpenMemory](https://github.com/CaviraOSS/OpenMemory) | ~2.9k | TypeScript | Local persistent memory store. Hierarchical memory decomposition, temporal graph. Cognitive 5-sector memory (episodic, semantic, procedural, emotional, spatial). | NEW |
| 16 | [memodb-io/memobase](https://github.com/memodb-io/memobase) | 2,566 | Python | User-profile-based long-term memory backend for personalization. | NEW |
| 17 | [kingjulio8238/Memary](https://github.com/kingjulio8238/Memary) | 2,566 | Python | Graph storage solution for persistent AI memory. | NEW |
| 18 | [vanzan01/cursor-memory-bank](https://github.com/vanzan01/cursor-memory-bank) | ~2.4k | Markdown/Config | Modular framework using Cursor custom modes (VAN, PLAN, CREATIVE, IMPLEMENT) with persistent memory. | NEW |
| 19 | [redis/agent-memory-server](https://github.com/redis/agent-memory-server) | ~1.5k | Python | Fast memory for agents using Redis. Official Redis-backed implementation. | NEW |
| 20 | [vectorize-io/hindsight](https://github.com/vectorize-io/hindsight) | 1,400 | Python | Agent memory that learns. SOTA on LongMemEval benchmark. | NEW |
| 21 | [langchain-ai/langmem](https://github.com/langchain-ai/langmem) | 1,291 | Python | LangChain's memory SDK. Extracts info from conversations, optimizes agent behavior through prompt updates. Integrates with LangGraph. | NEW |
| 22 | [doobidoo/mcp-memory-service](https://github.com/doobidoo/mcp-memory-service) | ~1.2k | Python | Automatic context memory with semantic search. 5ms retrieval. Works with 13+ AI tools. | NEW |
| 23 | [agiresearch/A-mem](https://github.com/agiresearch/A-mem) | ~1k+ | Python | A-MEM: Agentic Memory using Zettelkasten method. Dynamic self-organizing memory with indexing and linking. NeurIPS 2025. | NEW |
| 24 | [EvoAgentX/EvoAgentX](https://github.com/EvoAgentX/EvoAgentX) | ~1k+ | Python | Self-evolving ecosystem of AI agents with short-term and long-term memory modules. | NEW |
| 25 | [supermemoryai/claude-supermemory](https://github.com/supermemoryai/claude-supermemory) | ~1k+ | TypeScript | Persistent memory across Claude Code sessions using Supermemory cloud. | NEW |
| 26 | [letta-ai/letta-code](https://github.com/letta-ai/letta-code) | ~1k+ | TypeScript | Memory-first coding agent harness. #1 model-agnostic OSS on Terminal-Bench. | NEW |
| 27 | [caspianmoon/memoripy](https://github.com/caspianmoon/memoripy) | ~1k+ | Python | Short/long-term memory with semantic clustering and memory decay. | NEW |
| 28 | [Shichun-Liu/Agent-Memory-Paper-List](https://github.com/Shichun-Liu/Agent-Memory-Paper-List) | ~1k | Markdown | Paper list for "Memory in the Age of AI Agents: A Survey" (arxiv 2512.13564) | ⭐ |
| 29 | [letta-ai/agent-file](https://github.com/letta-ai/agent-file) | 1,000 | Python | Open agent file format specification by Letta team. | NEW |

---

## Tier 3: 100–999 Stars — Emerging & Specialized

| # | Repo | Stars | Language | Description | Known? |
|---|------|-------|----------|-------------|--------|
| 30 | [getmetal/motorhead](https://github.com/getmetal/motorhead) | 907 | Rust | Memory and information retrieval server for conversational AI. | NEW |
| 31 | [agentscope-ai/ReMe](https://github.com/agentscope-ai/ReMe) | ~882 | Python | Memory Management Kit — Remember Me, Refine Me. Pluggable, modular components. | NEW |
| 32 | [shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph) | 793 | TypeScript | MCP server for persistent memory via local knowledge graph. | NEW |
| 33 | [parcadei/Continuous-Claude-v2](https://github.com/parcadei/Continuous-Claude-v2) | ~650 | Python | Earlier version of Continuous-Claude. Hooks maintain state via ledgers and handoffs. | NEW |
| 34 | [coleam00/mcp-mem0](https://github.com/coleam00/mcp-mem0) | 645 | Python | MCP server for long-term agent memory with Mem0 backend. | NEW |
| 35 | [langchain-ai/memory-agent](https://github.com/langchain-ai/memory-agent) | ~500+ | Python | ReAct-style agent with memory save tool. | NEW |
| 36 | [wangyu-ustc/MemoryLLM](https://github.com/wangyu-ustc/MemoryLLM) | ~500+ | Python | ICML 2024 "Self-Updatable Large Language Models" + M+ extension for scalable long-term memory. | NEW |
| 37 | [IAAR-Shanghai/Awesome-AI-Memory](https://github.com/IAAR-Shanghai/Awesome-AI-Memory) | ~500+ | Markdown | Curated knowledge base on AI memory for LLMs and agents. 206 papers, 84 open-source projects indexed. | ⭐ |
| 38 | [ALucek/agentic-memory](https://github.com/ALucek/agentic-memory) | 485 | Python | Cognitive architecture for agentic LLM systems. | NEW |
| 39 | [nuster1128/LLM_Agent_Memory_Survey](https://github.com/nuster1128/LLM_Agent_Memory_Survey) | 472 | Markdown | Survey of LLM agent memory systems. | NEW |
| 40 | [maxritter/claude-pilot](https://github.com/maxritter/claude-pilot) | ~428 | Config/Markdown | Hooks preserve state across compaction. Persistent memory for development observations. | NEW |
| 41 | [samvallad33/vestige](https://github.com/samvallad33/vestige) | 367 | Rust | Cognitive memory MCP for Claude (FSRS-6, spreading activation). | NEW |
| 42 | [zmedelis/bosquet](https://github.com/zmedelis/bosquet) | 367 | Clojure | LLM apps with prompt templating + memory management. | NEW |
| 43 | [plastic-labs/honcho](https://github.com/plastic-labs/honcho) | 359 | Python | Memory as reasoning, entity-centric user representation. | NEW |
| 44 | [rlancemartin/claude-diary](https://github.com/rlancemartin/claude-diary) | ~300+ | Python | Long-term memory via diary entries + reflections. Auto-updates CLAUDE.md with patterns/preferences. | NEW |
| 45 | [topoteretes/awesome-ai-memory](https://github.com/topoteretes/awesome-ai-memory) | ~300+ | Markdown | A list of AI memory projects (by Cognee team). | NEW |
| 46 | [MemoriLabs/Memori](https://github.com/MemoriLabs/Memori) | ~300+ | Python/SQL | SQL Native Memory Layer for LLMs. Vectorized memories + semantic triples knowledge graph. | NEW |
| 47 | [context-hub/generator](https://github.com/context-hub/generator) | ~300+ | PHP/TS | CTX: organize codebase info into structured docs for AI context management. | NEW |
| 48 | [divagr18/memlayer](https://github.com/divagr18/memlayer) | 257 | Python | Plug-and-play memory layer in 3 lines of code. | NEW |
| 49 | [obra/episodic-memory](https://github.com/obra/episodic-memory) | 253 | TypeScript | Semantic search for Claude Code conversations. | NEW |
| 50 | [Dicklesworthstone/cass_memory_system](https://github.com/Dicklesworthstone/cass_memory_system) | 231 | Python | Cross-agent shared persistent memory system. | NEW |
| 51 | [elizaOS/agentmemory](https://github.com/elizaOS/agentmemory) | 231 | Python | Easy agent memory using chromadb + postgres. | NEW |
| 52 | [FareedKhan-dev/optimize-ai-agent-memory](https://github.com/FareedKhan-dev/optimize-ai-agent-memory) | 229 | Python | 9 strategies to optimize agent memory. | NEW |
| 53 | [HUST-AI-HYZ/MemoryAgentBench](https://github.com/HUST-AI-HYZ/MemoryAgentBench) | 225 | Python | ICLR 2026 benchmark for memory in agents. | NEW |
| 54 | [rohitg00/pro-workflow](https://github.com/rohitg00/pro-workflow) | ~200+ | Config/Markdown | Self-correcting memory, /replay for past learnings, SQLite-backed, drift detection. Claude Code, Cursor, Codex, Gemini CLI. | NEW |
| 55 | [Martian-Engineering/agent-memory](https://github.com/Martian-Engineering/agent-memory) | ~200+ | Bash | Three-layer persistent memory: knowledge graph + daily notes + tacit knowledge. Zero deps (bash + jq only). | NEW |
| 56 | [nemori-ai/nemori](https://github.com/nemori-ai/nemori) | ~200+ | Python | Minimalist self-organizing long-term memory substrate. Segments conversations into topic-consistent episodes, distils semantic knowledge. | NEW |
| 57 | [okooo5km/memory-mcp-server](https://github.com/okooo5km/memory-mcp-server) | ~200+ | Go/Swift | MCP server for knowledge graph management (entities, relations). | NEW |
| 58 | [mkreyman/mcp-memory-keeper](https://github.com/mkreyman/mcp-memory-keeper) | ~200+ | TypeScript | MCP server for persistent context in AI coding assistants. | NEW |
| 59 | [supermemoryai/supermemory-mcp](https://github.com/supermemoryai/supermemory-mcp) | ~200+ | TypeScript | Universal Memory MCP — makes memories available to all LLMs. | NEW |
| 60 | [eminorhan/llm-memory](https://github.com/eminorhan/llm-memory) | ~200+ | Python | Memory experiments with LLMs (research). | NEW |
| 61 | [christian-byrne/claude-code-vector-memory](https://github.com/christian-byrne/claude-code-vector-memory) | ~150+ | Python | Semantic memory via vector search of session summaries for Claude Code. | NEW |
| 62 | [shihanwan/memonto](https://github.com/shihanwan/memonto) | ~150+ | Python | Graph-based memory structure for AI systems using ontology. | NEW |
| 63 | [langchain-ai/lang-memgpt](https://github.com/langchain-ai/lang-memgpt) | 150 | Python | Bot with memory on LangGraph Cloud. | NEW |
| 64 | [petabridge/memorizer](https://github.com/petabridge/memorizer) | 138 | C# | Vector-search MCP server for persistent memory. | NEW |
| 65 | [hellangleZ/Agent-MemoryForge](https://github.com/hellangleZ/Agent-MemoryForge) | 136 | Python | 7-layer intelligent memory with multi-modal fusion. | NEW |
| 66 | [MemTensor/HaluMem](https://github.com/MemTensor/HaluMem) | 110 | Python | Hallucination evaluation framework for agent memory. | NEW |
| 67 | [Hexecu/mcp-neuralmemory](https://github.com/Hexecu/mcp-neuralmemory) | ~100+ | TypeScript | Persistent knowledge graph memory for coding agents via MCP. | NEW |
| 68 | [ipenywis/aimemory](https://github.com/ipenywis/aimemory) | ~100+ | TypeScript | VS Code extension for memory superpowers in Cursor workflow. Memory Bank + MCP. | NEW |
| 69 | [savantskie/persistent-ai-memory](https://github.com/savantskie/persistent-ai-memory) | ~100+ | TypeScript | Persistent local memory for VS Code AI/Copilot. | NEW |
| 70 | [neverinfamous/memory-journal-mcp](https://github.com/neverinfamous/memory-journal-mcp) | ~100+ | TypeScript | Project intelligence + GitHub integration + knowledge graphs via MCP. | NEW |
| 71 | [memodb-io/Acontext](https://github.com/memodb-io/Acontext) | ~100+ | Python | Context Data Platform for AI Agents. | NEW |
| 72 | [jerpint/context-llemur](https://github.com/jerpint/context-llemur) | ~100+ | Python | Context management tool with MCP server for version-controlled memory. | NEW |
| 73 | [QuixiAI/Hexis](https://github.com/QuixiAI/Hexis) | ~100+ | Python | Multi-layered memory: episodic, semantic, procedural, strategic. | NEW |
| 74 | [AIRI-Institute/AriGraph](https://github.com/AIRI-Institute/AriGraph) | ~100+ | Python | Semantic + episodic knowledge graph for RAG in text games. | NEW |
| 75 | [nuster1128/MemEngine](https://github.com/nuster1128/MemEngine) | ~100+ | Python | Unified modular library for developing advanced memory. Implements comprehensive research models. (arxiv 2505.02099) | NEW |
| 76 | [TsinghuaC3I/Awesome-Memory-for-Agents](https://github.com/TsinghuaC3I/Awesome-Memory-for-Agents) | ~100+ | Markdown | Tsinghua collection of papers about memory for language agents. | ⭐ |
| 77 | [TeleAI-UAGI/Awesome-Agent-Memory](https://github.com/TeleAI-UAGI/Awesome-Agent-Memory) | ~100+ | Markdown | Curated agent memory paper list. | ⭐ |

---

## Tier 4: Under 100 Stars — Early Stage, Niche, or New

| # | Repo | Stars | Language | Description | Known? |
|---|------|-------|----------|-------------|--------|
| 78 | [AgentMemory/Huaman-Agent-Memory](https://github.com/AgentMemory/Huaman-Agent-Memory) | 91 | Python | Human-Agent Memory framework. | NEW |
| 79 | [VectorSpaceLab/general-agentic-memory](https://github.com/VectorSpaceLab/general-agentic-memory) | New | Python | General memory system for agents powered by deep-research. Benchmarked on HotpotQA, NarrativeQA, LoCoMo, RULER. | NEW |
| 80 | [WujiangXu/A-mem](https://github.com/WujiangXu/A-mem) | New | Python | Original NeurIPS 2025 paper code for A-MEM using Zettelkasten method. | NEW |
| 81 | [amazon-science/MemInsight](https://github.com/amazon-science/MemInsight) | New | Python | Amazon Science. Autonomous memory augmentation for LLM agents. 14% persuasiveness boost, 34% better recall vs RAG baseline on LoCoMo. | NEW |
| 82 | [GMaN1911/claude-cognitive](https://github.com/GMaN1911/claude-cognitive) | <100 | Python | Working memory for Claude Code. Persistent context and multi-instance coordination. Attention-based file injection. | NEW |
| 83 | [russbeye/claude-memory-bank](https://github.com/russbeye/claude-memory-bank) | <100 | Markdown/Config | Structured memory banks for decisions, patterns, architecture, troubleshooting. | NEW |
| 84 | [arpitnath/super-claude-kit](https://github.com/arpitnath/super-claude-kit) | <100 | Config | Stateless to stateful. TOON format (52% token reduction). Memory graph tracks semantic connections. | NEW |
| 85 | [centminmod/my-claude-code-setup](https://github.com/centminmod/my-claude-code-setup) | <100 | Markdown | Starter template config and CLAUDE.md memory bank system. | NEW |
| 86 | [iannuttall/claude-sessions](https://github.com/iannuttall/claude-sessions) | <100 | Config | Custom slash commands for session tracking and documentation. | NEW |
| 87 | [anombyte93/claude-session-init](https://github.com/anombyte93/claude-session-init) | <100 | Config | Bootstraps session context, reconciles state on return. | NEW |
| 88 | [Davidcreador/claude-code-branch-memory-manager](https://github.com/Davidcreador/claude-code-branch-memory-manager) | <100 | Config | Branch-aware memory. Auto-saves/loads on git checkout. | NEW |
| 89 | [hudrazine/claude-code-memory-bank](https://github.com/hudrazine/claude-code-memory-bank) | <100 | Markdown | Structured memory management adapted from Cline Memory Bank. | NEW |
| 90 | [Intina47/context-sync](https://github.com/Intina47/context-sync) | <100 | TypeScript | Local persistent memory store across all dev tools. npm installable. | NEW |
| 91 | [contextstream/mcp-server](https://github.com/contextstream/mcp-server) | <100 | TypeScript | Cloud-based persistent memory + cross-session learning. Codebase indexing, knowledge graph. | NEW |
| 92 | [jakkaj/mcp-knowledge-graph-improved](https://github.com/jakkaj/mcp-knowledge-graph-improved) | <100 | TypeScript | MCP server for persistent memory via local knowledge graph for SE agents. | NEW |
| 93 | [evanmschultz/memcp](https://github.com/evanmschultz/memcp) | <100 | Python | Memory MCP for IDE AI agent context. Neo4j persistence. | NEW |
| 94 | [aiurda/cursor10x-mcp](https://github.com/aiurda/cursor10x-mcp) | ~75 | TypeScript | Multi-dimensional memory system with Turso DB, vector embeddings for Cursor. | NEW |
| 95 | [GreatScottyMac/cascade-memory-bank](https://github.com/GreatScottyMac/cascade-memory-bank) | <100 | Markdown/Config | Intelligent project memory for Windsurf IDE. Auto-documents decisions. | NEW |
| 96 | [Deltaidiots/memoripilot](https://github.com/Deltaidiots/memoripilot) | <100 | TypeScript | Persistent context management making Copilot aware of project decisions. | NEW |
| 97 | [NiclasOlofsson/remember-mcp-vscode](https://github.com/NiclasOlofsson/remember-mcp-vscode) | <100 | TypeScript | VS Code extension for persistent memory. Store preferences, facts, best practices. | NEW |
| 98 | [kayba-ai/agentic-context-engine](https://github.com/kayba-ai/agentic-context-engine) | <100 | Python | Make agents learn from experience. Skillbook auto-improves from execution feedback. | NEW |
| 99 | [andrefigueira/.context](https://github.com/andrefigueira/.context) | <100 | Markdown | Git-native, AI-optimized documentation system. Living knowledge base. | NEW |
| 100 | [gannonh/memento-mcp](https://github.com/gannonh/memento-mcp) | <100 | TypeScript | Knowledge Graph Memory System for LLMs. Semantic retrieval, contextual recall. | NEW |
| 101 | [JamesANZ/memory-mcp](https://github.com/JamesANZ/memory-mcp) | ~50 | TypeScript | Simple MCP server for multi-LLM memory. | NEW |
| 102 | [DEEP-PolyU/Awesome-GraphMemory](https://github.com/DEEP-PolyU/Awesome-GraphMemory) | ~46 | Markdown | Survey of graph-based agent memory. Curated list of papers, benchmarks, OSS projects. | NEW |
| 103 | [tristan-mcinnis/claude-code-agentic-semantic-memory-system-mcp](https://github.com/tristan-mcinnis/claude-code-agentic-semantic-memory-system-mcp) | <100 | TypeScript | Agentic Semantic Memory System for Claude agents via MCP. | NEW |
| 104 | [aexy-io/graphzep](https://github.com/aexy-io/graphzep) | <100 | TypeScript | TypeScript implementation of temporal knowledge graph memory based on Zep paper. | NEW |
| 105 | [ai-akashic/Memorose](https://github.com/ai-akashic/Memorose) | 10 | Python | Multimodal memory lake with auto-consolidation. | NEW |

---

## Package-Only Discoveries (No Standalone GitHub Repo)

### npm Packages
| Package | Description |
|---------|-------------|
| @modelcontextprotocol/server-memory | Official MCP memory server — knowledge graph (v2026.1.26) |
| @memory-bank/mcp | MCP interface for AI agents to interact with memory banks |
| @movibe/memory-bank-mcp | MCP server for memory bank management across sessions |
| @allpepper/memory-bank-mcp | Remote memory bank management inspired by Cline Memory Bank |
| @supermemory/tools | Supermemory integration tools for Claude and other LLMs |
| @presidio-dev/agent-memory | Agent memory package from Presidio |
| @maximem/maximem-memory | Cross-channel memory with agent-driven operations |
| @knowall-ai/mcp-neo4j-agent-memory | Neo4j-based MCP agent memory |
| agentdb | Vector DB for AI agents — 150x faster than cloud, works offline |

### PyPI Packages
| Package | Description |
|---------|-------------|
| memorisdk | Enterprise AI memory fabric — LLM/datastore agnostic |
| memory-ai-sdk | Official SDK for AI Memory API with temporal knowledge graphs |
| memoripy | Short/long-term memory with semantic clustering + decay |
| memu-py | Long-term memory to understand user intent proactively |
| easy-agent-sdk | Lightweight agent framework with SlidingWindow/SummaryMemory |

### Rust Crates
| Crate | Description |
|-------|-------------|
| llm-memory-graph | Persistent queryable graph DB for tracking LLM interactions + prompt lineage |
| tower-llm | Tower-based framework with MemoryLayer (InMemory + SQLite stores) |
| autoagents-core | Multi-agent framework with SlidingWindowMemory |

### Go Packages
| Package | Description |
|---------|-------------|
| google.golang.org/adk/agent | Google ADK with Memory interface (AddSession, Search) |
| natexcvi/go-llm | Agent framework with BufferMemory + SummarisedMemory |
| joakimcarlsson/ai/agent/memory | AutoDedup memory with LLM-based deduplication |

---

## Benchmarks & Evaluation

| Resource | Type | Description |
|----------|------|-------------|
| [LoCoMo](https://snap-research.github.io/locomo/) | Benchmark | 300-turn, 35-session long-term conversation benchmark. 1,986 questions. Standard evaluation. |
| [LoCoMo-Plus](https://arxiv.org/html/2602.10715) | Benchmark | Beyond-factual cognitive memory evaluation under cue-trigger semantic disconnect. |
| [MemoryBench](https://arxiv.org/html/2510.17281v1) | Benchmark | Comprehensive benchmark for memory and continual learning in LLM systems. |
| [LongMemEval](https://github.com/vectorize-io/hindsight) | Benchmark | Long-term memory evaluation (used by hindsight). |
| [ahstat/episodic-memory-benchmark](https://github.com/ahstat/episodic-memory-benchmark) | Benchmark | ICLR 2025. 11 synthetic episodic memory datasets. |
| [driaforall/mem-agent](https://huggingface.co/driaforall/mem-agent) | Model | 4B LLM trained with GSPO for memory operations. 0.75 overall score vs 0.39 base. |

---

## Commercial / Hosted (with Open-Source Components)

| Service | Open-Source Component | Description |
|---------|----------------------|-------------|
| [Graphlit](https://graphlit.com) | graphlit/graphlit | Cloud-native semantic memory platform. 30+ connectors, entity-aware search. |
| [Memobase](https://memobase.io) | memodb-io/memobase (2,566 stars) | User-profile-based long-term memory backend. |
| [MemMachine](https://github.com/MemMachine/MemMachine) | MemMachine/MemMachine (4,569 stars) | Universal memory layer. Working + Episodic + Profile memory types. Graph DB + SQL. Python/TS SDKs, MCP, REST. |
| [memories.sh](https://memories.sh) | N/A | Local-first state layer for coding agents. Generates configs for Cursor, Claude Code, Copilot, Windsurf, Cline, Roo, Gemini. |
| [Pieces for Developers](https://pieces.app) | Open-source SDKs | Commercial developer memory with MCP server. |
| [Supermemory](https://supermemory.ai) | supermemoryai/supermemory (16,488 stars) | Universal Memory API for AI apps. |
| [Zep](https://zep.ai) | getzep/zep (4,068 stars) | Memory layer for conversational AI with long-term memory and enrichment. |
| [mindverse/Second-Me](https://github.com/mindverse/Second-Me) | Second-Me | AI identity system with Hierarchical Memory Modeling (HMM). Fully private, locally trained. |

---

## Summary Statistics

| Category | Count |
|----------|-------|
| **Total unique GitHub repos** | 105 |
| **Known repos (from master-curated-lists.md)** | 9 |
| **New repos discovered** | 96 |
| **Package-only discoveries (npm/PyPI/Cargo/Go)** | 17+ |
| **Benchmarks** | 5 |
| **Commercial with OSS** | 8 |
| **Tier 1 (10k+ stars)** | 7 |
| **Tier 2 (1k-10k stars)** | 22 |
| **Tier 3 (100-999 stars)** | 48 |
| **Tier 4 (<100 stars)** | 28 |
