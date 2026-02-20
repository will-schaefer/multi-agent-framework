# Requirements

## v1 Requirements

### Core Orchestration
- [ ] **REQ-ORCH-01**: Master agent can identify and spawn specialized worker agents (e.g., specific Gemini sub-agents).
- [ ] **REQ-ORCH-02**: Master agent can delegate tasks to workers via a structured handoff protocol.
- [ ] **REQ-ORCH-03**: System operates primarily through the Gemini CLI interface.

### Unified Memory
- [ ] **REQ-MEM-01**: A global state store (SQLite/JSON) accessible by all orchestrated agents.
- [ ] **REQ-MEM-02**: Mechanism for agents to read/write shared state during execution.

### Interface & Learning
- [ ] **REQ-UI-01**: Headless CLI commands for executing meta-workflows.
- [ ] **REQ-UI-02**: Trace audit logs showing delegation logic for user learning.

## v2 Requirements (Deferred)

### Advanced Orchestration
- [ ] **REQ-ORCH-04**: Task dependency graph execution.
- [ ] **REQ-ORCH-05**: Dynamic re-planning based on worker feedback.

### Advanced Memory
- [ ] **REQ-MEM-03**: Vector memory (RAG) for long-term institutional knowledge.
- [ ] **REQ-MEM-04**: Decision journal for deep retrospective analysis.

### Interface Upgrades
- [ ] **REQ-UI-03**: Inter-agent chat monitoring stream.
- [ ] **REQ-UI-04**: Basic TUI dashboard for real-time status.

## Out of Scope

- **Native GUI/Desktop UI** — Focus is on CLI logic and learning.
- **Production Multi-User Auth** — System is single-user/local-first.
- **Replacing Underlying Frameworks** — We orchestrate existing tools, not rebuild them.

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| REQ-ORCH-01 | - | Pending |
| REQ-ORCH-02 | - | Pending |
| REQ-ORCH-03 | - | Pending |
| REQ-MEM-01 | - | Pending |
| REQ-MEM-02 | - | Pending |
| REQ-UI-01 | - | Pending |
| REQ-UI-02 | - | Pending |
