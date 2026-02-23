# Deep Dive: Purpose-Built Orchestrators & Tmux Session Managers

Analysis of 34 repos across two categories that form the core "execution layer" of the Claude Code multi-agent ecosystem.

---

## Part 1: Purpose-Built Multi-Agent Orchestrators (22 repos)

### Comparative Matrix

| Repo | Stars | Coordination | Communication | Task Decomposition | Isolation | Maturity | Differentiator |
|------|-------|-------------|---------------|-------------------|-----------|----------|---------------|
| **steveyegge/gastown** | ~9,500 | Go CLI + tmux + Mayor AI coordinator dispatches Polecats | Git-backed Hooks, mailbox system, Beads ledger | Semi-auto: Mayor creates Convoys of Beads | Git worktrees per agent | v0.7.0, Go, Homebrew/npm. **Production-ready beta.** | Persistent agent identity survives session death. Git-backed crash recovery. |
| **automazeio/ccpm** | ~7,300 | Shell slash commands, GitHub Issues as coordination DB | GitHub Issues + PRs as single source of truth | Auto: PRD → Epic → Tasks → GitHub Issues | Git worktrees per issue | No release, Shell. **Production-ready workflow.** | "No Vibe Coding" — every line traces to a spec. GitHub as database. |
| **AndyMik90/Auto-Claude** | ~12,200 | Electron desktop + Python backend, up to 12 agent terminals | File-based specs + memory layer + GitHub/GitLab/Linear sync | Auto: describe goal, agents handle planning/impl/QA | Git worktrees, 3-layer security sandbox | v2.7.5, TypeScript/Python, cross-platform. **Most mature product.** | Full desktop app with Kanban, roadmap, AI merge conflict resolution. |
| **21st-dev/1code** | ~5,000 | Electron desktop wrapping Claude Code CLI | Native Claude Code mechanisms + built-in git client | Manual: users create tasks in isolated worktrees | Git worktrees per chat session | v0.0.63, TypeScript, YC-backed. **Beta.** | Cursor-like UI for Claude Code. Voice input, visual diffs. |
| **Dicklesworthstone/claude_code_agent_farm** | ~650 | Python + tmux, 20-50 simultaneous Claude processes | Lock files + `/coordination/` JSON registries | Semi-auto: generates from linter/type-checker output | Shared directory with file locks (no worktrees) | No release, Shell/Python. **Alpha, power-user.** | Coordination protocol lives entirely in prompts — LLM implements it. |
| **dlorenc/multiclaude** | ~480 | Go CLI + tmux, supervisor + merge-queue agent | Git-based: PRs and branches. CI is coordination. | Manual: create workers with task descriptions | Git worktrees per worker | No release, Go. **Alpha, self-building.** | "Brownian ratchet" — CI as one-way merge mechanism. MMORPG mental model. |
| **ruvnet/agentic-flow** | ~430 | npm hooks + MCP server + 66 self-learning agents | 213 MCP tools, QUIC transport, shared ReasoningBank | Auto: hook-based task routing to optimal agent | No isolation model | v2.3.6, TypeScript, npm. **Ambitious scope, alpha quality.** | SONA neural routing with 5 attention mechanisms. Most technically ambitious. |
| **nwiizo/ccswarm** | ~106 | Rust CLI, ProactiveMaster orchestrator, ratatui TUI | Message bus framework (designed, not wired) | Semi-auto: priority-based task assignment | Git worktrees (fully working) | v0.4.5, Rust, CI. **Early alpha, good architecture.** | Type-state pattern (compile-time state validation). Most honest README. |
| **ryanmac/code-conductor** | ~77 | Shell/Python + GitHub Actions | GitHub Issues + Actions. Agents claim via labels. | Manual: create Issues with `conductor:task` label | Git worktrees per agent | v0.1.3, Python/Shell. **Beta.** | Zero-config: `curl \| bash` installs everything. GitHub-native. |
| **bijutharakan/multi-agent-squad** | ~74 | Claude Code slash commands + conversational setup | 30+ tool integrations (Slack, Teams, Jira, Linear) | Semi-auto: 5-phase lifecycle via conversational setup | Optional worktrees via `worktree-manager.sh` | No release, Python. **Beta.** | Conversational setup — Claude asks what you need and configures itself. |
| **bobmatnyc/claude-mpm** | ~73 | Python CLI, 47+ agents, PM agent routes to specialists | MCP integration, event bus (60+ services), inbox system | Semi-auto: PM agent delegates; auto-configure analyzes project | Tmux sessions for multi-project | v5.8.0, Python, PyPI/Homebrew. **Most feature-complete CLI.** | Domain Authority System. 100+ CLI commands, 44+ skills, Google Workspace MCP. |
| **gtrusler/claude-code-heavy** | ~72 | Shell script, single Claude dispatches 2-8 research assistants | File-based: assistants write to `outputs/` dir | Auto: Claude decides assistant count and research questions | 8 pre-created git worktrees | No release, Shell (~100 lines). **Alpha, research-focused.** | Maximally simple. Research/analysis focus. Grok "heavy" mode inspired. |
| **dsifry/metaswarm** | ~48 | Slash commands + 18 agent personas, 9-phase workflow | Beads (git-native issue tracker) + JSONL knowledge base | Auto: 9-phase from Research → Plan → Gate → Execute → PR → Merge | Git worktrees per issue | v0.6.0, Shell/npm. **Most battle-tested workflow.** | Self-improving: learns from every session. Adversarial cross-model review. |
| **rocklambros/zerg** | ~19 | Python CLI, spec-driven, parallel Claude instances | Spec files as coordination (workers read specs, not chat) | Auto: Init → Brainstorm → Plan → Design → Rush (parallel) | Git worktrees + optional Docker dev containers | v0.3.2, Python, PyPI. **Beta.** | Context engineering: core/reference file splitting, scoped budgets, OWASP auto-fetch. |
| **frankbria/parallel-cc** | ~7 | TypeScript CLI, auto-detects parallel sessions | SQLite + file claims + MCP server + heartbeat | Manual: each parallel session is independent | Git worktrees + E2B cloud sandboxes | v2.1.0, TypeScript. **Beta.** | AST-based semantic conflict detection. E2B cloud sandbox (1hr autonomous). |
| **affaan-m/claude-swarm** | ~4 | Python, Claude Agent SDK (API, not CLI) | In-process via Agent SDK + file locks | Auto: Opus creates dependency graph, Haiku workers execute | File locks (no worktree isolation) | v0.2.0, Python, PyPI. **Hackathon prototype.** | Strategic model selection: Opus plans, Haiku executes (3x cheaper). |
| **stevegeek/claude-swarm** | ~1 | Ruby gem, YAML-defined topology, MCP tree hierarchy | MCP tool calls between instances (tree hierarchy) | Manual: YAML topology with roles and connections | Directory-based per instance | v0.1.17, Ruby gem. **Beta.** | Only tool using MCP as inter-agent protocol. Multi-level swarm. |
| **massgen/MassGen** | ~740 | Python TUI, multiple agents on same task simultaneously | Shared Collaboration Hub, real-time notifications | No decomposition — all agents work same task from different angles | No isolation (consensus, not parallel coding) | v0.1.52, Python, PyPI. **Beta.** | Multi-model consensus: Claude+GPT+Gemini+Grok collaborate. Novelty injection. |
| **Danau5tin/multi-agent-coding-system** | ~1,300 | Python: Orchestrator dispatches Explorer (read) + Coder (write) | Context Store: persistent knowledge items, selective injection | Auto: Orchestrator analyzes → subtasks → explore → code → verify | Docker containers, role-based tool permissions | v0.1, Python. **Research-grade, benchmark-proven.** | #13 on Stanford TerminalBench (above Claude Code). RL-trained variant. |
| **MakingJamie/claude-colony** | ~9 | TypeScript CLI + tmux, Manager + specialist panes | File-based MessageBroker + @mention protocol | Manual: preset teams (fullstack, frontend, api, mobile, docs) | Directory-based per agent | No release, TypeScript, npm. **Alpha.** | Built on Claude Code native `.claude/agents/`. Ready-made team presets. |
| **BayramAnnakov/agent-tower-plugin** | ~11 | Python plugin: Council, Debate, Deliberate modes | CLI subprocesses (Claude + Codex + Gemini), results collected | No decomposition — deliberation on single question | None (ephemeral analysis processes) | v0.2.0, Python. **Beta, deliberation-focused.** | Multi-model deliberation: council voting, adversarial debate, iterative review. |
| **boshu2/gastown-operator** | ~15 | K8s operator (Go) for Gas Town, agents as pods | Git-backed beads/hooks + K8s custom resources | Same as Gas Town (Mayor → Convoys → Beads → Polecats) | K8s pods with dedicated compute | v0.5.0, Go, Helm chart. **Beta, enterprise-focused.** | Only K8s-native orchestrator. FIPS-compliant. Scales to hundreds of pods. |

### Orchestrator Metadata

| Repo | Claude Code Specific? | API Key vs CLI | Production Readiness |
|------|----------------------|----------------|---------------------|
| gastown | Claude Code + Codex CLI | CLI directly | Beta (v0.7.0) |
| ccpm | Claude Code only | CLI directly | Production workflow |
| Auto-Claude | Claude Code only | CLI (Pro/Max subscription) | Production (v2.7.5) |
| 1code | Claude Code only | CLI (subscription or API key) | Beta (v0.0.63) |
| claude_code_agent_farm | Claude Code only | CLI (`--dangerously-skip-permissions`) | Alpha |
| multiclaude | Claude Code only | CLI directly | Alpha |
| agentic-flow | Claude Code + model-agnostic | CLI + API keys | Alpha |
| ccswarm | Claude Code (multi-provider planned) | CLI directly | Early alpha |
| code-conductor | Claude Code only | CLI directly | Beta (v0.1.3) |
| multi-agent-squad | Claude Code only | CLI directly | Beta |
| claude-mpm | Claude Code only | CLI directly | Beta (v5.8.0) |
| claude-code-heavy | Claude Code only | CLI directly | Alpha |
| metaswarm | Claude Code + Codex + Gemini CLIs | CLI directly (multi-model) | Production-tested |
| zerg | Claude Code only | CLI directly | Beta (v0.3.2) |
| parallel-cc | Claude Code only | CLI + E2B API key | Beta (v2.1.0) |
| affaan-m/claude-swarm | Agent SDK (not CLI) | API key | Hackathon prototype |
| stevegeek/claude-swarm | Claude Code only | CLI directly | Beta (v0.1.17) |
| MassGen | Model-agnostic | API keys per provider | Beta (v0.1.52) |
| multi-agent-coding-system | Model-agnostic (LiteLLM) | API keys | Research-grade |
| claude-colony | Claude Code only | CLI directly | Alpha |
| agent-tower-plugin | Multi-model CLIs | CLI directly | Beta (v0.2.0) |
| gastown-operator | Claude Code (Gas Town) | CLI in K8s pods | Beta (v0.5.0) |

### Architectural Pattern Analysis

**Dominant pattern: tmux + git worktrees.** 14 of 22 use tmux for process management, 13 use git worktrees for isolation. This is the de facto standard because both are universally available, zero-overhead, and merge-friendly.

**Two coordination paradigms:**
| Paradigm | Repos | Mechanism | Strengths |
|----------|-------|-----------|-----------|
| **Git-as-database** | gastown, ccpm, multiclaude, metaswarm | Branches, worktrees, beads/issues as coordination layer | Human-visible, team-compatible, crash-recoverable |
| **File-based IPC** | claude_code_agent_farm, claude-colony, claude-code-heavy | Lock files, JSON registries, output directories | Simpler, lower overhead, faster iteration |

**Emerging best-practice stack:**
1. Git worktrees for workspace isolation
2. Git-native artifacts (branches + PRs + issues) for coordination
3. tmux for process management (optionally with TUI dashboard)
4. Structured spec/issue system for task tracking
5. CI as the merge ratchet / quality gate
6. Knowledge persistence that survives sessions (context store, JSONL, git hooks)
7. Multi-phase workflow: Research → Plan → Review Gate → Implement → Validate → Merge

### Gaps and Opportunities

| Gap | Current State | Opportunity |
|-----|--------------|-------------|
| **Inter-agent communication** | Mostly file-based or none. stevegeek/claude-swarm's MCP approach is promising but has 1 star. | Standardized MCP-based agent-to-agent protocol |
| **Agent identity/state persistence** | Only Gas Town has persistent agent identity. Most agents are ephemeral. | Portable agent state protocol |
| **Cost management** | Only affaan-m/claude-swarm has budget enforcement. Running 20+ instances is expensive. | First-class cost tracking, model-tier optimization, budget alerts |
| **Conflict resolution** | Most rely on "separate worktrees, hope for clean merge." Only parallel-cc has AST-based detection. | Intelligent merge orchestration |
| **Configuration standard** | Each tool invents its own YAML/JSON config. | Shared "swarm topology" specification |
| **Enterprise features** | Only gastown-operator addresses K8s. No RBAC, audit logging, SSO. | Enterprise orchestration layer |
| **Benchmarking** | Only multi-agent-coding-system has standard evaluation (TerminalBench). | Standard metrics for orchestrator comparison |

### Top 5 Implementations (Ranked)

| Rank | Repo | Why |
|------|------|-----|
| **1** | **steveyegge/gastown** | Most architecturally mature. Persistent agent identity, git-backed crash recovery, multi-runtime (Claude + Codex), K8s operator extension. The Mayor/Rig/Polecat abstraction is the most sophisticated coordination model. |
| **2** | **dsifry/metaswarm** | Most battle-tested workflow. 9-phase pipeline with adversarial cross-model review, self-improving knowledge base, parallel design review gates. Production-proven across hundreds of PRs. |
| **3** | **AndyMik90/Auto-Claude** | Most polished product. Full Electron desktop app, v2.7.5, Kanban/roadmap/ideation, cross-platform binaries, 3-layer security sandbox. Most accessible for non-terminal users. |
| **4** | **automazeio/ccpm** | Best pure workflow. PRD-to-PR traceability using GitHub as database. "No Vibe Coding." Zero dependencies beyond Claude Code and git. 7.3k stars = real adoption. |
| **5** | **Danau5tin/multi-agent-coding-system** | Most rigorous engineering. #13 on Stanford TerminalBench (above Claude Code). Context store pattern for selective knowledge injection. RL-trained variant. Model-agnostic. |

**Honorable mention:** bobmatnyc/claude-mpm — most feature-complete CLI (v5.8.0, 100+ commands, 47+ agents, Google Workspace MCP). "Batteries-included" but potentially overwhelming.

---

## Part 2: Tmux/Terminal Session Managers (12 repos)

### Comparative Matrix

| Repo | Stars | Session Model | Multi-Agent | Agent Compat | Persistence | Monitoring | Isolation | Built In | Maturity | Differentiator |
|------|-------|--------------|-------------|--------------|-------------|------------|-----------|----------|----------|----------------|
| **njbrake/agent-of-empires** | ~660 | tmux sessions; each agent gets own session + paired shell | Yes, unlimited parallel agents | Claude Code, OpenCode, Mistral Vibe, Codex CLI, Gemini CLI (auto-detected) | Full tmux persistence | TUI dashboard: status detection, diff view, toggle views | Worktrees + Docker + profiles | Rust; Homebrew, curl | v0.11.2, 271 commits, 8 contributors. **Production-ready.** | Native worktree + Docker sandbox with multi-agent auto-detection |
| **Dicklesworthstone/ntm** | ~145 | tmux session with named tiled panes | Yes, 10+ simultaneous; Agent Mail messaging + broadcast | Claude Code, Codex CLI, Gemini CLI | tmux native; survives SSH disconnect | Rich TUI: token velocity, animated status, F6 command palette, JSONL logging, notifications | Per-project with multi-label support | Go 1.25+; Homebrew, Scoop, Docker, curl | Pre-1.0, 2,237 commits. **Power-user ready.** | Agent Mail inter-agent messaging + broadcast orchestration + Catppuccin TUI |
| **nyanko3141592/tmuxcc** | ~49 | Monitors existing tmux hierarchy; read-only dashboard | Monitors 4+ agents; batch approve/reject | Claude Code, OpenCode, Codex CLI, Gemini CLI | No persistence; fresh detection per poll (500ms) | TUI: state classification (Idle/Processing/Awaiting/Error); live pane preview | None; pane-based monitoring | Rust (ratatui); cargo install | v0.1.5, 27 commits. **Solid utility.** | Batch approval/rejection across multiple agents |
| **0xkaz/claunch** | ~40 | tmux sessions (optional); default lightweight mode | No; single Claude per project | Claude Code only | Session ID files; tmux survives terminal close | Minimal: `claunch list` | Per-project directory | Shell; curl one-liner | v0.0.2, 9 commits. **Minimal viable.** | Zero-dependency default mode with optional tmux upgrade |
| **nielsgroen/claude-tmux** | ~25 | Detects tmux sessions running `claude` | Manages multiple sessions (not multi-agent) | Claude Code only | tmux native | TUI: status indicators, ANSI-color pane preview | tmux session-level; fuzzy filtering | Rust (ratatui, crossterm); cargo | No releases, 65 commits. **Solid utility.** | Clean focused TUI with ANSI color rendering |
| **seunggabi/claude-dashboard** | ~15 | tmux sessions with `cd-` prefix; BFS process tree scanning | No; individual session management | Claude Code only | Full tmux + conversation history from ~/.claude | TUI: auto-refresh, CPU/memory metrics, conversation viewer | Directory-based | Go 1.25+; Homebrew, curl | 31 commits, GoReleaser CI. **Solid utility.** | k9s-style TUI with process tree BFS + conversation history viewer |
| **TerminalGravity/cld-tmux** | ~8 | tmux sessions with multiple windows/panes | No; one Claude per session | Claude Code only | Full; survives SSH disconnect | Basic: `cld -l` lists sessions | Per-project named variants | Shell; curl one-liner | Single commit. **Weekend project.** | SSH-first design for remote server dev |
| **christophergyman/claude-quick** | ~8 | tmux inside devcontainers; one container per worktree | Multiple via separate devcontainers | Claude Code only | Devcontainer + claude-quick.yaml | TUI: devcontainer status | Per-project, per-branch, per-worktree | Go 1.25+; go install | No releases, 64 commits. **Early.** | Git worktree-first isolation with devcontainer wrapping |
| **victorarias/attn** | ~7 | NOT tmux — native desktop app with embedded terminals, Unix socket daemon | Yes; multiple agents in sidebar | Claude Code (deep hooks integration), Codex, Copilot CLI | Daemon-managed; `attn --resume` | Color-coded sidebar (green/yellow/gray); Cmd+K attention drawer | Git worktree integration (Cmd+Shift+N); PR dashboard | Go + Rust + TypeScript/React; Homebrew cask | v0.2.9, 672 commits. **Alpha, architecturally interesting.** | Native desktop app wrapping real CLIs — abandons tmux entirely |
| **danilotorrisi/claude-session-manager** | ~1 | Detached tmux sessions `csm-<name>`; each gets dedicated worktree | No; individual instances | Claude Code only | Full tmux + worktree persistence | WebSocket TUI + streaming output; HTTP API with SSE | Triple: worktree + tmux + configurable base dir | TypeScript (Bun); bun link | v1.3.0, 95 commits, CI. **Surprisingly solid.** | WebSocket TUI with interactive tool approval + REST API for external monitoring |
| **eyalev/claude-code-manager** | ~1 | tmux sessions with automatic logging via pipe-pane | No; single agent per session | Claude Code only | Full tmux + log files | Log-based: history, tail -f, export | Session-based with custom working dir | Rust; pre-built binaries | 12 commits, CI. **Minimal.** | Hybrid completion detection (hooks + heuristic) + auto session logging |
| **Dicklesworthstone/agentic_coding_flywheel_setup** | ~1,100 | tmux via acfs/tmux.conf; environment bootstrapper | Installs 3 agents + coordination tools (ntm, mcp_agent_mail) | Claude Code, Codex CLI, Gemini CLI | ~/.acfs/ state + configs; idempotent | `acfs doctor` health check | Not addressed | Bash from TypeScript+Zod manifest; curl | v0.6.0, 2,153 commits. **Production bootstrapper.** | Single command installs entire agentic dev environment (3 agents, shell, security verification) |

### Platform & Install Summary

| Repo | Platform | Install | Worktree Support |
|------|----------|---------|-----------------|
| agent-of-empires | macOS, Linux | Homebrew/curl | Yes — native, `-w` flag |
| ntm | macOS, Linux, Windows (WSL/Scoop) | Homebrew/curl/Scoop | No explicit support |
| tmuxcc | macOS, Linux, Windows | cargo install | No |
| claunch | macOS, Debian Linux | curl one-liner | No |
| claude-tmux | Cross-platform (Rust) | cargo install | Mentioned, undocumented |
| claude-dashboard | macOS, Linux | Homebrew | No |
| cld-tmux | macOS, Linux (zsh required) | curl one-liner | No |
| claude-quick | macOS, Linux (Docker required) | go install + wizard | Yes — core feature |
| attn | macOS Apple Silicon ONLY | Homebrew cask | Yes — deep integration |
| claude-session-manager | macOS, Linux | bun install | Yes — core feature |
| claude-code-manager | macOS, Linux, Windows | Binary download/cargo | No |
| agentic_coding_flywheel_setup | Ubuntu 25.10 ONLY | curl one-liner | No |

### Synthesis: tmux Managers vs. Full Orchestrators

**Why tmux managers are compelling:**

| Advantage | Explanation |
|-----------|-------------|
| **Simplicity** | tmux is decades-old and battle-tested. No abstraction layer to debug. `tmux attach` shows exactly what happened. |
| **Zero lock-in** | Wraps native CLI. Full compatibility with every flag, update, and feature without waiting for wrapper updates. |
| **Composability** | Slots into existing workflows alongside worktrees, SSH, Docker, CI/CD. |
| **Graceful failure** | If the manager breaks, agents are still running in tmux sessions you can attach to. If an orchestrator breaks, everything collapses. |

**When tmux managers fall short:**

| Limitation | When it matters |
|------------|----------------|
| No task decomposition | When you need automatic PRD → task → agent assignment |
| No inter-agent coordination | When agents need to share knowledge or negotiate conflicts |
| No dependency graphs | When task B depends on task A completing first |
| Manual coordination | Doesn't scale past 5-8 agents without human overhead |

**The convergence thesis:** tmux managers are adding orchestration upward (agent-of-empires added profiles, hooks, Docker; ntm added Agent Mail). Orchestrators are building on tmux downward (claude-flow, gastown use tmux under the hood). They are meeting in the middle.

**Practical guidance:**
- **1-3 devs, 2-5 agents, isolated tasks** → tmux manager (agent-of-empires)
- **10+ agents, complex dependencies, shared state** → full orchestrator (gastown, metaswarm)
- **Solo dev, research/analysis** → claude-code-heavy (simplest possible)

### Top 3 Tmux Managers

| Rank | Repo | Why |
|------|------|-----|
| **1** | **agent-of-empires** | Most complete. Multi-agent auto-detection, worktree integration, Docker sandboxing, profiles, polished Rust TUI, Homebrew install. The clear default choice. |
| **2** | **ntm** | Most feature-rich. Agent Mail inter-agent messaging, broadcast commands, token velocity monitoring, command palette. 2,237 commits of investment. Best for power users. |
| **3** | **attn** | Most architecturally interesting. Abandons tmux for native macOS desktop with embedded terminals. Color-coded attention model (green/yellow/gray) is the most intuitive multi-agent monitoring UX. macOS-only limits audience. |

**Sleeper pick:** claude-session-manager — WebSocket TUI + REST API + worktree-per-session. Only 1 star but surprisingly sophisticated engineering.

---

## Cross-Category Architecture Map

How the tmux managers and orchestrators relate:

```
                    ┌─────────────────────────────────┐
                    │     FULL ORCHESTRATORS           │
                    │  (Task decomposition + routing)  │
                    │                                  │
                    │  gastown ←── gastown-operator     │
                    │  metaswarm     Auto-Claude        │
                    │  ccpm          1code              │
                    │  agentic-flow  multiclaude        │
                    ├──────────────┬───────────────────┤
                    │   Use tmux   │   Use Electron    │
                    │   under the  │   / desktop UI    │
                    │   hood       │                   │
                    ├──────────────┴───────────────────┤
          ┌─────── │       CONVERGENCE ZONE            │ ───────┐
          │        │  ntm (Agent Mail, broadcast)      │        │
          │        │  agent-of-empires (profiles,      │        │
          │        │    hooks, Docker sandbox)          │        │
          │        ├──────────────────────────────────┤        │
          │        │     TMUX SESSION MANAGERS          │        │
          │        │  (Session lifecycle + monitoring)  │        │
          │        │                                    │        │
          │        │  tmuxcc    claude-tmux             │        │
          │        │  claunch   claude-dashboard        │        │
          │        │  cld-tmux  claude-session-manager  │        │
          │        └──────────────────────────────────┘        │
          │                                                      │
          │  ┌────────────────┐          ┌───────────────────┐  │
          └──│ GIT WORKTREES  │──────────│ MCP PROTOCOL      │──┘
             │ (Isolation)    │          │ (Communication)   │
             │ worktree-runner│          │ claude-code-mcp   │
             │ xlaude         │          │ claude-swarm(ruby)│
             └────────────────┘          └───────────────────┘
```

### Key Insight: The "Stack" Is Crystallizing

The emerging standard architecture for multi-agent Claude Code work:

| Layer | Best-of-breed | Role |
|-------|--------------|------|
| **Process management** | tmux (via agent-of-empires or ntm) | Session lifecycle, monitoring, persistence |
| **Workspace isolation** | Git worktrees | Per-agent branch checkout, conflict-free parallel work |
| **Task coordination** | GitHub Issues (ccpm) or Beads (gastown/metaswarm) | Work tracking, dependency management |
| **Quality gates** | CI/CD as merge ratchet | Automated validation before merge |
| **Knowledge persistence** | Context store / JSONL / git-backed hooks | Cross-session learning |
| **Inter-agent comms** | MCP (emerging) or file-based IPC (current) | Agent-to-agent coordination |

The tools that combine the most layers from this stack (gastown, metaswarm, agent-of-empires + ntm) are the ones gaining the most traction.
