# Stack Research

**Domain:** Hierarchical Meta-Agent Orchestrator with Unified Memory
**Researched:** 2026-02-19
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| **LangGraph** | ^0.2.x | Orchestration | The standard for stateful, cyclic multi-agent graphs; enables fine-grained control over hierarchical handoffs. |
| **Model Context Protocol (MCP)** | v1.2+ | Communication | The "USB-C for AI"; standardizes how orchestrators connect to sub-agents, tools, and shared data sources. |
| **LibSQL (SQLite)** | v0.4+ | Unified Memory | High-performance SQLite fork with native replication; ideal for structured agent session state and cross-agent memory. |
| **Qdrant** | v1.10+ | Semantic Memory | Recommended vector engine for 2026 due to advanced multi-tenant memory and fast re-indexing for agent learning. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **pty-mcp** | ^2.1.0 | PTY Management | Use when agents need persistent, stateful terminal sessions for interactive debugging or DevOps tasks. |
| **sqlite-vec** | ^0.1.x | Local Vector Search | When building lightweight "Unified Memory" entirely within SQLite without a separate vector DB. |
| **Pydantic AI** | ^0.5.x | Data Validation | Ensures structured outputs between meta-agents and sub-agents remain consistent with the hierarchy. |
| **Tauri** | v2.x | Desktop Upgrade | The standard path for wrapping a headless agent CLI into a lightweight, secure desktop application. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| **MCP Inspector** | Debugging | Essential for visualizing the protocol handshake and tool calls between hierarchical agents. |
| **LangSmith** | Observability | Industry standard for tracing hierarchical agent traces and evaluating unified memory retrieval accuracy. |
| **Textual** | TUI Framework | (Python) Best-in-class for building rich, interactive CLI interfaces for agent monitoring. |
| **Bubble Tea** | TUI Framework | (Go) Preferred for highly performant, concurrent agent CLIs with zero dependencies. |

## Installation

```bash
# Core Orchestration (Python example)
pip install langgraph crewai mcp-sdk pydantic-ai

# Unified Memory & Persistence
pip install libsql-client qdrant-client sqlite-vec

# CLI & TUI
pip install textual
# OR for Go: go get github.com/charmbracelet/bubbletea
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| **LangGraph** | **CrewAI** | Use CrewAI for role-based, process-driven workflows that don't require complex graph logic. |
| **LibSQL** | **PostgreSQL (pgvector)** | Use when the agent fleet requires a shared enterprise-grade relational database from day one. |
| **MCP** | **OpenAgent Protocol** | When working in specific community-driven niches that haven't fully transitioned to the MCP standard. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| **JSONL for Memory** | Lacks index-based retrieval; becomes a bottleneck as agent memory grows over long sessions. | **LibSQL** or **SQLite** |
| **node-pty (raw)** | Too low-level for AI; lacks the structured context capturing required for LLM observation. | **pty-mcp** or **pilotty** |
| **Chroma (for scale)** | Known performance issues with multi-tenancy in complex hierarchical agent fleets. | **Qdrant** or **Weaviate** |

## Stack Patterns by Variant

**If Local-First / Privacy-Centric:**
- Use **SQLite + sqlite-vec** for unified memory.
- Use **Tauri** for the UI path.
- Because it keeps the entire agent state on-disk without external API dependencies.

**If High-Scale Enterprise:**
- Use **LangGraph + Qdrant Cloud**.
- Use **MCP Over WebSockets** for inter-agent communication.
- Because it provides the observability and throughput needed for multi-user agent fleets.

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| langgraph@0.2.2 | mcp-sdk@1.1.0 | Requires specific adapter for graph-based tool calling. |
| sqlite-vec@0.1.1 | libsql@0.4.0 | Fully compatible; allows vector search directly within LibSQL tables. |

## Sources

- `/anthropic/mcp` — Model Context Protocol specifications.
- `https://langchain-ai.github.io/langgraph/` — Hierarchical orchestration patterns.
- `https://qdrant.tech/docs/` — Multi-tenant vector memory patterns.
- `https://github.com/davidwurtz/pty-mcp` — Advanced PTY implementations (Confidence: HIGH).

---
*Stack research for: Hierarchical Meta-Agent Orchestrator*
*Researched: 2026-02-19*
