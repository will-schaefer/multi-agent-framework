# Roadmap

## Phase 1: Foundation & Gemini CLI Integration
Establish the primary Gemini CLI integration via Slash Commands (e.g., `/mao:*`) and the basic command structure for meta-agent interactions. This Phase focuses on **Scriptable Commands** within the Gemini environment.

### Success Criteria
- User can invoke `/mao:*` commands directly in the Gemini CLI and receive a valid version/status response.
- System successfully parses a CLI intent into a structured internal task object.
- The environment initializes a `.mao/` configuration directory automatically upon first run.
- **Automation Support**: Scriptable commands can be executed within the Gemini environment without user input.

### Requirements
- **REQ-ORCH-03**: System operates primarily through the Gemini CLI interface via Slash Commands.
- **REQ-UI-01**: Scriptable commands within the Gemini environment for executing meta-workflows.

---

## Phase 2: Unified Memory & Persistence
Implement a shared state store that allows disparate agents to maintain context across handoffs.

### Success Criteria
- Session data persists across multiple independent CLI invocations via a local SQLite or JSON store.
- An orchestrated agent can retrieve specific keys written by a previous agent in the same session.
- User can inspect the current global state via a `/mao:state` command.

### Requirements
- **REQ-MEM-01**: A global state store (SQLite/JSON) accessible by all orchestrated agents.
- **REQ-MEM-02**: Mechanism for agents to read/write shared state during execution.

---

## Phase 3: Hierarchical Orchestration Hub
Develop the "Master" agent logic to spawn workers, delegate tasks, and provide a trace of the logic.

### Success Criteria
- Master agent successfully spawns a specialized sub-agent (e.g., `gsd-executor`) to execute a specific sub-task.
- Master agent recovers from a worker failure by re-delegating or reporting the specific failure point.
- Trace logs clearly show the delegation chain: intent -> master -> worker selection -> handoff -> result.

### Requirements
- **REQ-ORCH-01**: Master agent can identify and spawn specialized worker agents.
- **REQ-ORCH-02**: Master agent can delegate tasks to workers via a structured handoff protocol.
- **REQ-UI-02**: Trace audit logs showing delegation logic for user learning.

---

## Future Phases (v2+)
- **Phase 4: Advanced Orchestration**: Dependency graphs and dynamic re-planning.
- **Phase 5: Cognitive Memory**: Vector RAG and decision journals.
- **Phase 6: Visual Observability**: TUI dashboards and chat monitoring streams.
