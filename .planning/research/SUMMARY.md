# Project Research Summary

**Project:** Meta-Agent Orchestrator (MAO)
**Domain:** Hierarchical AI Orchestration
**Researched:** 2026-02-19
**Confidence:** HIGH

## Executive Summary

The Meta-Agent Orchestrator (MAO) is a hierarchical master/worker framework designed to manage complex AI workflows across disparate agent runtimes. Research indicates that modern agentic systems are shifting toward a "Queen/Drone" architecture to maintain context integrity and prevent the "planning drift" common in monolithic agents. The recommended approach leverages **LangGraph** for stateful orchestration loops and the **Model Context Protocol (MCP)** as a universal "USB-C" interface for tool and agent communication.

Unified memory is the critical backbone of this system. By utilizing **LibSQL** for structured session state and **Qdrant** for multi-tenant semantic memory, MAO can maintain a consistent "global truth layer" across multiple agents. This solves the primary challenge of context fragmentation in long-running sessions.

Key risks include **context bloat** (leading to high costs and degraded reasoning) and **nested handoff latency**. These will be mitigated through tiered summarization patterns—where sub-agents return synthesized deltas rather than raw logs—and the use of high-speed router models to flatten hierarchy levels where performance is critical.

## Key Findings

### Recommended Stack
Research favors a local-first, high-performance stack that prioritizes standardized communication and durable state.

**Core technologies:**
- **LangGraph (^0.2.x):** Orchestration — The standard for stateful, cyclic multi-agent graphs; enables fine-grained control over hierarchical handoffs.
- **Model Context Protocol (MCP v1.2+):** Communication — Standardizes how orchestrators connect to sub-agents, tools, and shared data sources.
- **LibSQL (v0.4+):** Unified Memory — High-performance SQLite fork with native replication; ideal for structured agent session state.
- **Qdrant (v1.10+):** Semantic Memory — Multi-tenant vector engine optimized for agent learning and fast re-indexing.

### Expected Features
The framework must balance robust core functionality with advanced differentiators to manage multi-agent scale effectively.

**Must have (table stakes):**
- **Task Delegation** — Master distributing work to specialized workers.
- **Agent Handoffs** — Persistent persistence for long-running tasks.
- **State Sync** — Git-backed "Beads" ledger for consistent state across the fleet.
- **I/O Validation** — Pydantic/Instructor-based type-safe flows between agents.

**Should have (competitive):**
- **Adversarial Review** — Cross-framework validation (e.g., Agent A reviews Agent B) to mitigate bias.
- **Cost-Aware Routing** — Tiered model selection (Haiku for simple, Opus for complex) to optimize budget.
- **Persistent Identity** — Agents that survive session deaths via "Seance" mechanisms.

**Defer (v2+):**
- **Self-Optimizing Prompts** — Agents that refactor their own system instructions.
- **Cross-Cloud Orchestration** — Distributed worker scheduling across multiple providers.

### Architecture Approach
A hierarchical Master/Worker model with strictly orthogonal roles (Architect, Executor, Reviewer) and a unified "Truth Layer" for memory.

**Major components:**
1. **Meta-Orchestrator Layer** — Intent decomposition and cross-framework action graph routing.
2. **Hierarchical Control Hub (Queen/Master)** — Strategic planning and worker coordination.
3. **Unified Memory System** — Shared scratchpads and vector semantic stores to maintain a consistent worldview.

### Critical Pitfalls

1. **Context Bloat & Fragmentation** — Implement tiered summarization where workers return synthesized deltas rather than raw logs.
2. **Latency in Nested Handoffs** — Flatten hierarchy where possible and use fast router models for delegation logic.
3. **Protocol Mismatches (Schema Drift)** — Enforce strict Pydantic/JSON Schema contracts at every handoff point.
4. **Memory Inconsistency** — Implement a tiered memory architecture (Short-term, Episodic, Long-term) with explicit controllers.

## Implications for Roadmap

### Phase 1: Interface Design & Contracts
**Rationale:** Establishing the communication protocol (MCP) and validation layers (Pydantic) first prevents schema drift and brittle handoffs.
**Delivers:** Standardized agent interfaces and the core Meta-Orchestrator routing logic.
**Addresses:** Role Hierarchy and I/O Validation.
**Avoids:** Protocol Mismatches (Pitfall 3).

### Phase 2: Memory & Persistence System
**Rationale:** Durable state and unified memory are the most complex architectural components; they must be verified before scaling orchestration.
**Delivers:** LibSQL session ledger (Beads-style) and Qdrant semantic memory integration.
**Uses:** LibSQL, Qdrant, sqlite-vec.
**Implements:** Unified Memory System.

### Phase 3: Hierarchical Orchestration Hub
**Rationale:** With contracts and memory in place, the master/worker logic can be implemented to handle multi-stage task delegation.
**Delivers:** Master (Queen) and Worker (Drone) roles with LangGraph state management.
**Addresses:** Task Delegation and Agent Handoffs.
**Avoids:** Context Bloat (via tiered summarization logic).

### Phase 4: Optimization & Differentiators
**Rationale:** Once the core flow is stable, advanced features like cost routing and adversarial review add the "enterprise-grade" polish.
**Delivers:** Cost-aware routing, adversarial review loops, and persistent identity.
**Addresses:** Cost Control and Adversarial Review.

### Phase Ordering Rationale
- **Dependency:** Persistence (Git-backed) and Contracts (Pydantic) are foundations for reliable handoffs. Implementing them last leads to massive refactoring.
- **Grouping:** Memory and Architecture are grouped together in early phases to ensure the "Truth Layer" is robust before adding many worker roles.
- **Mitigation:** The ordering specifically addresses **Protocol Mismatch** first to ensure system stability during rapid development of subsequent phases.

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 2:** Needs deep-dive into LibSQL replication latency for high-frequency agent R/W patterns.
- **Phase 4:** Requires benchmark research on adversarial review effectiveness vs. token cost.

Phases with standard patterns (skip research-phase):
- **Phase 1:** Established MCP and Pydantic patterns are well-documented.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | MCP and LangGraph are the industry standard for 2026. |
| Features | HIGH | Based on analysis of OMC, Gas Town, and Atomic Agents. |
| Architecture | HIGH | Hierarchical Queen/Drone model is a proven pattern for scale. |
| Pitfalls | HIGH | Directly sourced from multi-agent post-mortems and research. |

**Overall confidence:** HIGH

### Gaps to Address
- **Multi-Runtime Sync:** Precise coordination between Claude Code and Gemini CLI needs empirical testing.
- **PTY Management:** The complexity of persistent terminal state via `pty-mcp` needs a dedicated prototype in Sandbox.

## Sources

### Primary (HIGH confidence)
- `/anthropic/mcp` — Model Context Protocol specifications.
- `https://langchain-ai.github.io/langgraph/` — Hierarchical orchestration patterns.
- `steveyegge/gastown` — Git-backed state (Beads) and role taxonomy research.

### Secondary (MEDIUM confidence)
- `Oh-My-ClaudeCode (OMC)` — Persistence and routing tier patterns.
- `Atomic Agents Framework` — Type-safe interface validation research.

---
*Research completed: 2026-02-19*
*Ready for roadmap: yes*
