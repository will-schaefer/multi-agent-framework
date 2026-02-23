# Agent Memory & State Management — By Category

> Repos from `memory-state-management-repos.md` organized by architectural function.
> Some repos appear in multiple categories where they span concerns.

---

## 1. General-Purpose Memory Frameworks

Full-featured memory layers designed to work with any LLM agent. These provide the core primitives (store, retrieve, forget) as a reusable library.

| Repo | Stars | Architecture | Key Feature |
|------|-------|-------------|-------------|
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | ~47.4k | Graph + Vector hybrid | User/session/agent-level memory; 26% higher accuracy than OpenAI Memory |
| [letta-ai/letta](https://github.com/letta-ai/letta) | ~20.3k | OS-inspired tiered swapping | Self-editing memory blocks in prompt window; MemGPT lineage |
| [supermemoryai/supermemory](https://github.com/supermemoryai/supermemory) | 16,488 | Fast Memory API + Router | Universal Memory API; SOTA on agent memory benchmarks |
| [NevaMind-AI/memU](https://github.com/NevaMind-AI/memU) | 9,343 | Proactive agent memory | 24/7 agent memory; reduces token costs |
| [MemTensor/MemOS](https://github.com/MemTensor/MemOS) | ~5.2k | Memory OS abstraction | Multi-modal memory, tool memory, Redis Streams scheduling |
| [MemMachine/MemMachine](https://github.com/MemMachine/MemMachine) | 4,569 | Working + Episodic + Profile | Graph DB for episodic, SQL for profiles; MCP + REST |
| [memodb-io/memobase](https://github.com/memodb-io/memobase) | 2,566 | User-profile-based | Structured profiles for personalization; open-source backend |
| [vectorize-io/hindsight](https://github.com/vectorize-io/hindsight) | 1,400 | Learning-based | Memory that learns; SOTA on LongMemEval |
| [langchain-ai/langmem](https://github.com/langchain-ai/langmem) | 1,291 | LangGraph integrated | Extracts info, optimizes behavior through prompt updates |
| [letta-ai/agent-file](https://github.com/letta-ai/agent-file) | 1,000 | Agent file format | Open agent file format specification for portable agent state |
| [caspianmoon/memoripy](https://github.com/caspianmoon/memoripy) | ~1k+ | Semantic clustering | Short/long-term memory with memory decay |
| [agentscope-ai/ReMe](https://github.com/agentscope-ai/ReMe) | ~882 | Modular/pluggable | Memory Management Kit — Remember Me, Refine Me |
| [ALucek/agentic-memory](https://github.com/ALucek/agentic-memory) | 485 | Cognitive architecture | Cognitive architecture for agentic LLM systems |
| [plastic-labs/honcho](https://github.com/plastic-labs/honcho) | 359 | Memory-as-reasoning | Custom reasoning models generate conclusions; 4 storage primitives |
| [divagr18/memlayer](https://github.com/divagr18/memlayer) | 257 | Plug-and-play | Memory layer in 3 lines of code |
| [elizaOS/agentmemory](https://github.com/elizaOS/agentmemory) | 231 | chromadb + postgres | Easy agent memory for any agent |
| [nemori-ai/nemori](https://github.com/nemori-ai/nemori) | ~200+ | Episode segmentation | Self-organizing long-term memory substrate |
| [hellangleZ/Agent-MemoryForge](https://github.com/hellangleZ/Agent-MemoryForge) | 136 | 7-layer architecture | Multi-modal fusion memory |
| [QuixiAI/Hexis](https://github.com/QuixiAI/Hexis) | ~100+ | Multi-layered | Episodic, semantic, procedural, strategic memory types |
| [ai-akashic/Memorose](https://github.com/ai-akashic/Memorose) | 10 | Memory lake | Multimodal memory with auto-consolidation |

---

## 2. Knowledge Graph / Entity Memory

Memory systems that organize information as entities, relationships, and temporal graphs rather than flat vectors.

| Repo | Stars | Graph Type | Key Feature |
|------|-------|-----------|-------------|
| [getzep/graphiti](https://github.com/getzep/graphiti) | ~22k | Temporal knowledge graph | Bi-temporal data model, hybrid retrieval (semantic + BM25 + graph) |
| [getzep/zep](https://github.com/getzep/zep) | 4,068 | Conversational memory | Long-term memory for conversational AI; auto-summarization, enrichment |
| [topoteretes/cognee](https://github.com/topoteretes/cognee) | ~11.4k | Knowledge graph + vectors | ECL pipeline; memory in 6 lines of code |
| [CaviraOSS/OpenMemory](https://github.com/CaviraOSS/OpenMemory) | ~2.9k | Hierarchical temporal graph | 5-sector cognitive memory (episodic, semantic, procedural, emotional, spatial) |
| [kingjulio8238/Memary](https://github.com/kingjulio8238/Memary) | 2,566 | Graph storage | Persistent AI memory via graph |
| [MemoriLabs/Memori](https://github.com/MemoriLabs/Memori) | ~300+ | Semantic triples + vectors | SQL Native Memory Layer |
| [okooo5km/memory-mcp-server](https://github.com/okooo5km/memory-mcp-server) | ~200+ | Knowledge graph | Go/Swift MCP server for entity/relation management |
| [Martian-Engineering/agent-memory](https://github.com/Martian-Engineering/agent-memory) | ~200+ | 3-layer KG | Knowledge graph + daily notes + tacit knowledge (bash-only!) |
| [shihanwan/memonto](https://github.com/shihanwan/memonto) | ~150+ | Ontology-based graph | Graph-based memory using ontological structure |
| [Hexecu/mcp-neuralmemory](https://github.com/Hexecu/mcp-neuralmemory) | ~100+ | Knowledge graph via MCP | Goals, strategies, preferences for coding agents |
| [AIRI-Institute/AriGraph](https://github.com/AIRI-Institute/AriGraph) | ~100+ | Semantic + episodic KG | Knowledge graph for RAG in text games |
| [shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph) | 793 | Local knowledge graph | Entities, relations, observations via MCP |
| [gannonh/memento-mcp](https://github.com/gannonh/memento-mcp) | <100 | Knowledge graph MCP | Semantic retrieval, contextual recall, temporal awareness |
| [jakkaj/mcp-knowledge-graph-improved](https://github.com/jakkaj/mcp-knowledge-graph-improved) | <100 | Local knowledge graph | MCP server for SE agent memory |
| [aexy-io/graphzep](https://github.com/aexy-io/graphzep) | <100 | Temporal KG (TS port) | TypeScript implementation of Zep's temporal KG |
| [evanmschultz/memcp](https://github.com/evanmschultz/memcp) | <100 | Neo4j graph | Memory MCP for IDE AI agent context |

---

## 3. Claude Code-Specific Memory Tools

Tools specifically designed for or primarily targeting Claude Code's memory and context management.

| Repo | Stars | Approach | Key Feature |
|------|-------|---------|-------------|
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | ~27k | Session capture + compression | Auto-captures sessions, injects context into future sessions |
| [parcadei/Continuous-Claude-v3](https://github.com/parcadei/Continuous-Claude-v3) | ~3.5k | Hooks + ledgers | "Compound, don't compact" — context management via hooks |
| [supermemoryai/claude-supermemory](https://github.com/supermemoryai/claude-supermemory) | ~1k+ | Cloud-backed | Persistent memory using Supermemory cloud |
| [parcadei/Continuous-Claude-v2](https://github.com/parcadei/Continuous-Claude-v2) | ~650 | Hooks + ledgers | Earlier version of Continuous-Claude |
| [maxritter/claude-pilot](https://github.com/maxritter/claude-pilot) | ~428 | Hooks + files | State preservation across compaction |
| [samvallad33/vestige](https://github.com/samvallad33/vestige) | 367 | Cognitive MCP | FSRS-6 + spreading activation for Claude |
| [rlancemartin/claude-diary](https://github.com/rlancemartin/claude-diary) | ~300+ | Diary + reflections | Auto-updates CLAUDE.md with patterns/preferences |
| [obra/episodic-memory](https://github.com/obra/episodic-memory) | 253 | Semantic search | Semantic search for Claude Code conversations |
| [christian-byrne/claude-code-vector-memory](https://github.com/christian-byrne/claude-code-vector-memory) | ~150+ | Vector search | Semantic search of session summaries |
| [GMaN1911/claude-cognitive](https://github.com/GMaN1911/claude-cognitive) | <100 | Working memory | Multi-instance coordination, attention-based file injection |
| [russbeye/claude-memory-bank](https://github.com/russbeye/claude-memory-bank) | <100 | Structured markdown | Memory banks for decisions, patterns, architecture |
| [arpitnath/super-claude-kit](https://github.com/arpitnath/super-claude-kit) | <100 | TOON format | 52% token reduction; memory graph tracks semantic connections |
| [centminmod/my-claude-code-setup](https://github.com/centminmod/my-claude-code-setup) | <100 | Template config | Starter CLAUDE.md memory bank system |
| [iannuttall/claude-sessions](https://github.com/iannuttall/claude-sessions) | <100 | Slash commands | Session tracking and documentation |
| [anombyte93/claude-session-init](https://github.com/anombyte93/claude-session-init) | <100 | Bootstrap config | Session context reconciliation on return |
| [Davidcreador/claude-code-branch-memory-manager](https://github.com/Davidcreador/claude-code-branch-memory-manager) | <100 | Branch-aware | Auto-saves/loads memory on git checkout |
| [hudrazine/claude-code-memory-bank](https://github.com/hudrazine/claude-code-memory-bank) | <100 | Cline-adapted | Structured memory from Cline Memory Bank |
| [tristan-mcinnis/claude-code-agentic-semantic-memory-system-mcp](https://github.com/tristan-mcinnis/claude-code-agentic-semantic-memory-system-mcp) | <100 | Semantic MCP | Agentic semantic memory for Claude via MCP |

---

## 4. Other Coding Agent Memory Tools (Cursor, Copilot, Windsurf, etc.)

| Repo | Stars | Target Agent | Key Feature |
|------|-------|-------------|-------------|
| [steveyegge/beads](https://github.com/steveyegge/beads) | ~16.4k | Any coding agent | Graph-based git-backed memory; semantic decay |
| [vanzan01/cursor-memory-bank](https://github.com/vanzan01/cursor-memory-bank) | ~2.4k | Cursor | VAN/PLAN/CREATIVE/IMPLEMENT modes |
| [doobidoo/mcp-memory-service](https://github.com/doobidoo/mcp-memory-service) | ~1.2k | 13+ AI tools | Auto context memory, 5ms retrieval |
| [letta-ai/letta-code](https://github.com/letta-ai/letta-code) | ~1k+ | Model-agnostic | Memory-first coding agent harness |
| [rohitg00/pro-workflow](https://github.com/rohitg00/pro-workflow) | ~200+ | Claude/Cursor/Codex/Gemini | Self-correcting memory, drift detection |
| [ipenywis/aimemory](https://github.com/ipenywis/aimemory) | ~100+ | Cursor | VS Code extension, Memory Bank + MCP |
| [savantskie/persistent-ai-memory](https://github.com/savantskie/persistent-ai-memory) | ~100+ | VS Code/Copilot | Persistent local memory |
| [aiurda/cursor10x-mcp](https://github.com/aiurda/cursor10x-mcp) | ~75 | Cursor | Turso DB + vector embeddings |
| [GreatScottyMac/cascade-memory-bank](https://github.com/GreatScottyMac/cascade-memory-bank) | <100 | Windsurf | Auto-documents decisions and architecture |
| [Deltaidiots/memoripilot](https://github.com/Deltaidiots/memoripilot) | <100 | GitHub Copilot | Makes Copilot aware of project decisions |
| [NiclasOlofsson/remember-mcp-vscode](https://github.com/NiclasOlofsson/remember-mcp-vscode) | <100 | VS Code AI | Store preferences, facts, best practices |
| [memories.sh](https://memories.sh) | N/A | All (Cursor, Claude, Copilot, Windsurf, Cline, Roo, Gemini) | Local-first state layer, generates native configs |
| [Intina47/context-sync](https://github.com/Intina47/context-sync) | <100 | All dev tools | Local persistent memory store, npm installable |

---

## 5. Working Memory / Scratchpad

Short-term structured state during agent execution (task context, reasoning chains, intermediate results).

| Repo | Stars | Approach | Key Feature |
|------|-------|---------|-------------|
| [mastra-ai/mastra](https://github.com/mastra-ai/mastra) | ~7.5k | Thread-based persistence | Built-in @mastra/memory for conversation threads + semantic recall |
| [redis/agent-memory-server](https://github.com/redis/agent-memory-server) | ~1.5k | Redis-backed | Fast in-memory + persistent; session working memory |
| [langchain-ai/memory-agent](https://github.com/langchain-ai/memory-agent) | ~500+ | ReAct + save tool | ReAct-style agent that actively saves to memory |
| [context-hub/generator](https://github.com/context-hub/generator) | ~300+ | Structured docs | CTX: organize codebase info into structured AI context |
| [Dicklesworthstone/cass_memory_system](https://github.com/Dicklesworthstone/cass_memory_system) | 231 | Cross-agent | Procedural cross-agent persistent memory |
| [memodb-io/Acontext](https://github.com/memodb-io/Acontext) | ~100+ | Context data platform | Structured context for agent execution |
| [jerpint/context-llemur](https://github.com/jerpint/context-llemur) | ~100+ | Version-controlled | MCP server for version-controlled working memory |
| [kayba-ai/agentic-context-engine](https://github.com/kayba-ai/agentic-context-engine) | <100 | Skillbook | Agents learn from execution feedback |
| [andrefigueira/.context](https://github.com/andrefigueira/.context) | <100 | Git-native docs | AI-optimized documentation as living knowledge base |
| [contextstream/mcp-server](https://github.com/contextstream/mcp-server) | <100 | Cloud context | Cross-session learning + codebase indexing |

---

## 6. Research Implementations (Papers with Code)

Academic memory systems with released code, primarily for benchmarking and advancing the field.

| Repo | Stars | Paper | Key Contribution |
|------|-------|-------|-----------------|
| [agiresearch/A-mem](https://github.com/agiresearch/A-mem) | ~1k+ | NeurIPS 2025 | Zettelkasten-based agentic memory with dynamic indexing |
| [EvoAgentX/EvoAgentX](https://github.com/EvoAgentX/EvoAgentX) | ~1k+ | 2025 | Self-evolving agents with memory modules |
| [wangyu-ustc/MemoryLLM](https://github.com/wangyu-ustc/MemoryLLM) | ~500+ | ICML 2024 | Self-updatable LLMs with M+ scalable extension |
| [HUST-AI-HYZ/MemoryAgentBench](https://github.com/HUST-AI-HYZ/MemoryAgentBench) | 225 | ICLR 2026 | Comprehensive benchmark for memory in agents |
| [MemTensor/HaluMem](https://github.com/MemTensor/HaluMem) | 110 | Evaluation | Hallucination evaluation for agent memory |
| [nuster1128/MemEngine](https://github.com/nuster1128/MemEngine) | ~100+ | arxiv 2505.02099 | Unified modular library implementing comprehensive research models |
| [AgentMemory/Huaman-Agent-Memory](https://github.com/AgentMemory/Huaman-Agent-Memory) | 91 | Framework | Human-Agent Memory framework |
| [WujiangXu/A-mem](https://github.com/WujiangXu/A-mem) | New | NeurIPS 2025 | Original paper code for A-MEM |
| [aiming-lab/SimpleMem](https://github.com/aiming-lab/SimpleMem) | 2,924 | 2025 | Semantic lossless compression; 64% boost on LoCoMo |
| [amazon-science/MemInsight](https://github.com/amazon-science/MemInsight) | New | 2025 | Autonomous memory augmentation; 34% better recall vs RAG |
| [VectorSpaceLab/general-agentic-memory](https://github.com/VectorSpaceLab/general-agentic-memory) | New | 2025 | General memory system powered by deep-research |
| [mindverse/Second-Me](https://github.com/mindverse/Second-Me) | TBD | arxiv 2503.08102 | Hierarchical Memory Modeling for AI identity / digital twins |
| [driaforall/mem-agent](https://huggingface.co/driaforall/mem-agent) | N/A | HuggingFace | 4B LLM trained for memory operations via GSPO |

---

## 7. Memory Benchmarks & Evaluation

Tools for measuring and comparing memory system performance.

| Resource | Type | Key Metric |
|----------|------|-----------|
| [LoCoMo](https://snap-research.github.io/locomo/) | Benchmark | 300-turn, 35-session, 1,986 questions — standard eval |
| [LoCoMo-Plus](https://arxiv.org/html/2602.10715) | Benchmark | Beyond-factual cognitive memory under semantic disconnect |
| [MemoryBench](https://arxiv.org/html/2510.17281v1) | Benchmark | Comprehensive memory + continual learning evaluation |
| [HUST-AI-HYZ/MemoryAgentBench](https://github.com/HUST-AI-HYZ/MemoryAgentBench) | Benchmark | ICLR 2026 comprehensive benchmark for memory in agents |
| [MemTensor/HaluMem](https://github.com/MemTensor/HaluMem) | Evaluation | Hallucination evaluation framework for agent memory |
| [ahstat/episodic-memory-benchmark](https://github.com/ahstat/episodic-memory-benchmark) | Benchmark | ICLR 2025. 11 synthetic episodic memory datasets |
| [LongMemEval](https://github.com/vectorize-io/hindsight) | Benchmark | Long-term memory evaluation (used by hindsight) |

---

## 8. Memory-as-a-Service / Hosted Solutions

Cloud or hosted memory services with varying degrees of open-source.

| Service | Stars | Open Component | Key Feature |
|---------|-------|---------------|-------------|
| [Supermemory](https://supermemory.ai) | 16,488 | supermemoryai/supermemory | Universal Memory API; SOTA benchmarks |
| [MemMachine](https://github.com/MemMachine/MemMachine) | 4,569 | MemMachine/MemMachine | Graph DB + SQL; MCP + REST API |
| [Memobase](https://github.com/memodb-io/memobase) | 2,566 | memodb-io/memobase | User-profile-based long-term memory |
| [Graphlit](https://graphlit.com) | N/A | graphlit/graphlit | 30+ connectors, multimodal ingestion |
| [Pieces for Developers](https://pieces.app) | N/A | Open SDKs | Developer memory with MCP server |
| [memories.sh](https://memories.sh) | N/A | N/A | Local-first state layer for coding agents |

---

## 9. MCP Memory Servers (Protocol-Native)

Memory systems built specifically as Model Context Protocol servers.

| Repo | Stars | Storage Backend | Key Feature |
|------|-------|----------------|-------------|
| [doobidoo/mcp-memory-service](https://github.com/doobidoo/mcp-memory-service) | ~1.2k | Semantic vectors | 5ms retrieval, 13+ tool support |
| [getmetal/motorhead](https://github.com/getmetal/motorhead) | 907 | Rust backend | Memory and information retrieval server |
| [shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph) | 793 | Local KG | Entities, relations, observations |
| [coleam00/mcp-mem0](https://github.com/coleam00/mcp-mem0) | 645 | Mem0 backend | Long-term agent memory |
| [samvallad33/vestige](https://github.com/samvallad33/vestige) | 367 | FSRS-6 + Rust | Cognitive memory MCP for Claude |
| [supermemoryai/supermemory-mcp](https://github.com/supermemoryai/supermemory-mcp) | ~200+ | Supermemory cloud | Universal Memory MCP |
| [mkreyman/mcp-memory-keeper](https://github.com/mkreyman/mcp-memory-keeper) | ~200+ | Local file | Persistent context for coding assistants |
| [okooo5km/memory-mcp-server](https://github.com/okooo5km/memory-mcp-server) | ~200+ | Knowledge graph | Entity/relation management |
| [petabridge/memorizer](https://github.com/petabridge/memorizer) | 138 | Vector-search | MCP server for persistent memory (C#) |
| [neverinfamous/memory-journal-mcp](https://github.com/neverinfamous/memory-journal-mcp) | ~100+ | File + GitHub | Project intelligence + knowledge graphs |
| [Hexecu/mcp-neuralmemory](https://github.com/Hexecu/mcp-neuralmemory) | ~100+ | Knowledge graph | Goals, strategies, preferences for coding agents |
| [gannonh/memento-mcp](https://github.com/gannonh/memento-mcp) | <100 | Knowledge graph | Semantic retrieval, temporal awareness |
| [jakkaj/mcp-knowledge-graph-improved](https://github.com/jakkaj/mcp-knowledge-graph-improved) | <100 | Local KG | Persistent memory for SE agents |
| @modelcontextprotocol/server-memory | N/A (npm) | Local knowledge graph | Official reference implementation |
| [JamesANZ/memory-mcp](https://github.com/JamesANZ/memory-mcp) | ~50 | TBD | Simple multi-LLM memory |
| [evanmschultz/memcp](https://github.com/evanmschultz/memcp) | <100 | Neo4j | IDE AI agent context |
| [tristan-mcinnis/claude-code-agentic-semantic-memory-system-mcp](https://github.com/tristan-mcinnis/claude-code-agentic-semantic-memory-system-mcp) | <100 | Semantic | Agentic semantic memory for Claude |
| [contextstream/mcp-server](https://github.com/contextstream/mcp-server) | <100 | Cloud | Cross-session learning + codebase indexing |

---

## 10. Curated Lists & Surveys

| Repo | Stars | Scope |
|------|-------|-------|
| [Shichun-Liu/Agent-Memory-Paper-List](https://github.com/Shichun-Liu/Agent-Memory-Paper-List) | ~1k | "Memory in the Age of AI Agents" survey |
| [IAAR-Shanghai/Awesome-AI-Memory](https://github.com/IAAR-Shanghai/Awesome-AI-Memory) | ~500+ | 206 papers, 84 projects, comprehensive taxonomy |
| [nuster1128/LLM_Agent_Memory_Survey](https://github.com/nuster1128/LLM_Agent_Memory_Survey) | 472 | LLM agent memory survey |
| [topoteretes/awesome-ai-memory](https://github.com/topoteretes/awesome-ai-memory) | ~300+ | AI memory projects list (by Cognee team) |
| [FareedKhan-dev/optimize-ai-agent-memory](https://github.com/FareedKhan-dev/optimize-ai-agent-memory) | 229 | 9 optimization strategies guide |
| [TsinghuaC3I/Awesome-Memory-for-Agents](https://github.com/TsinghuaC3I/Awesome-Memory-for-Agents) | ~100+ | Tsinghua papers on agent memory |
| [TeleAI-UAGI/Awesome-Agent-Memory](https://github.com/TeleAI-UAGI/Awesome-Agent-Memory) | ~100+ | Agent memory paper curation |
| [DEEP-PolyU/Awesome-GraphMemory](https://github.com/DEEP-PolyU/Awesome-GraphMemory) | ~46 | Graph-based agent memory survey |
| [letta-ai/awesome-letta](https://github.com/letta-ai/awesome-letta) | TBD | Letta/MemGPT ecosystem projects |

---

## Cross-Category Patterns

1. **MCP is the universal integration layer** — 18+ dedicated MCP memory servers, and most major frameworks (mem0, cognee, graphiti) now offer MCP interfaces
2. **Knowledge graphs are ascendant** — 15 repos use graph-based memory vs 6 that are pure vector; temporal graphs (graphiti) lead the trend
3. **Claude Code dominates coding agent memory** — 18 repos target Claude Code specifically vs 5 for Cursor, 2 for Copilot, 1 for Windsurf
4. **Two paradigms**: structured markdown files (memory banks) vs database-backed semantic search — the former is simpler but doesn't scale
5. **Memory-as-reasoning** (honcho) vs **memory-as-retrieval** (mem0) represents an emerging philosophical split
6. **Research -> production pipeline is fast** — NeurIPS 2025 papers (A-MEM) already have production-oriented forks; ICLR 2026 benchmarks (MemoryAgentBench) are driving standardization
7. **Agent file formats emerging** — letta-ai/agent-file proposes an open specification for portable agent state, signaling a move toward interoperable agent memory
