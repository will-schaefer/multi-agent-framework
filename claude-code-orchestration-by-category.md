# Claude Code Orchestration Repos — By Category

140 repos/packages from `claude-code-orchestration-repos.md`, reorganized by architectural function. Each repo appears in its **primary** category only (many span multiple).

---

## 1. Config/Collection Mega-Repos & Curated Lists (15 repos)

Large curated collections of agents, skills, plugins, and configurations. These aren't orchestrators themselves but contain orchestration-relevant agent definitions and workflow patterns.

| Repo | Stars | What it is |
|------|-------|------------|
| [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) | ~47,000 | The dominant config collection. Agents, skills, hooks, commands, rules, MCPs. Includes PM2-based multi-agent orchestration. |
| [wshobson/agents](https://github.com/wshobson/agents) | ~28,700 | 112 agents, 16 workflow orchestrators, 146 skills, 79 tools across 73 plugins. |
| [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates) | ~20,600 | CLI tool shipping 270+ agents, commands, settings, hooks, MCPs with interactive web interface. |
| [contains-studio/agents](https://github.com/contains-studio/agents) | ~12,200 | 40+ agents across 8 departments for a 6-day sprint workflow. |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) | ~10,600 | Curated 100+ specialized subagents. |
| [vijaythecoder/awesome-claude-agents](https://github.com/vijaythecoder/awesome-claude-agents) | ~3,800 | Orchestrated sub-agent dev team — agents collaborate on complete features. |
| [jeremylongshore/claude-code-plugins-plus-skills](https://github.com/jeremylongshore/claude-code-plugins-plus-skills) | ~1,400 | 270+ plugins, 739 skills, CCPI package manager. |
| [lst97/claude-code-sub-agents](https://github.com/lst97/claude-code-sub-agents) | ~1,400 | 33 specialized subagents for full-stack development. |
| [0xfurai/claude-code-subagents](https://github.com/0xfurai/claude-code-subagents) | ~710 | 100+ production-ready development subagents. |
| [vanzan01/claude-code-sub-agent-collective](https://github.com/vanzan01/claude-code-sub-agent-collective) | ~510 | Context engineering research: hub-and-spoke collective, not isolated agents. |
| [rahulvrane/awesome-claude-agents](https://github.com/rahulvrane/awesome-claude-agents) | ~280 | Curated subagents organized by development domain. |
| [avivl/claude-007-agents](https://github.com/avivl/claude-007-agents) | ~240 | Specialized agents across 14 categories with resilience engineering. |
| [maslennikov-ig/claude-code-orchestrator-kit](https://github.com/maslennikov-ig/claude-code-orchestrator-kit) | ~99 | 33+ agents, 19 slash commands, 6 MCP configs, quality gates. |
| [valllabh/claude-agents](https://github.com/valllabh/claude-agents) | ~12 | 8 SDLC roles (Analyst, Scrum Master, Dev, PM, Architect, QA, PO, UX). |
| [kks0488/vibe-claude](https://github.com/kks0488/vibe-claude) | ~22 | Self-evolving system that creates new agent prompts for novel tasks. |

---

## 2. Purpose-Built Multi-Agent Orchestrators (22 repos)

The core category. These tools exist to spawn, coordinate, and manage multiple Claude Code instances working in parallel. This is the primary value prop.

| Repo | Stars | Architecture |
|------|-------|-------------|
| [steveyegge/gastown](https://github.com/steveyegge/gastown) | ~9,500 | Go orchestrator managing 20-30 agents via tmux + Beads. "Kubernetes for AI agents." 7 specialized roles (Mayor, Polecats, Refinery, Witness, Deacon, Dogs, Crew). |
| [automazeio/ccpm](https://github.com/automazeio/ccpm) | ~7,300 | GitHub Issues + git worktrees for parallel execution. 5-phase spec-driven pipeline. |
| [AndyMik90/Auto-Claude](https://github.com/AndyMik90/Auto-Claude) | ~12,200 | Electron/React desktop UI. Spec/Planner/Coder/QA agents in isolated worktrees with parallel spawning. |
| [21st-dev/1code](https://github.com/21st-dev/1code) | ~5,000 | YC-backed. Cursor-like desktop UI with parallel agents, worktree isolation, diff previews, PR automation. |
| [Dicklesworthstone/claude_code_agent_farm](https://github.com/Dicklesworthstone/claude_code_agent_farm) | ~650 | 20+ agents in parallel. Automated bug fixing, best-practices sweeps, lock-based coordination, tmux monitoring. 34 tech stacks. |
| [dlorenc/multiclaude](https://github.com/dlorenc/multiclaude) | ~480 | Go-based. "Brownian ratchet" with CI as one-way mechanism. Single-player (auto-merge) + multiplayer modes. |
| [ruvnet/agentic-flow](https://github.com/ruvnet/agentic-flow) | ~430 | 66 self-learning agents, 213 MCP tools, mesh-based consensus coordination. |
| [nwiizo/ccswarm](https://github.com/nwiizo/ccswarm) | ~106 | Rust-native. ProactiveMaster controller, specialized agent pools (FE/BE/DevOps/QA), worktree isolation, OpenTelemetry. |
| [ryanmac/code-conductor](https://github.com/ryanmac/code-conductor) | ~77 | GitHub-native. Each subagent in its own worktree with auto conflict prevention + auto-merge. |
| [bijutharakan/multi-agent-squad](https://github.com/bijutharakan/multi-agent-squad) | ~74 | Production-ready orchestration with automated Git workflows and natural conversation. |
| [bobmatnyc/claude-mpm](https://github.com/bobmatnyc/claude-mpm) | ~73 | Multi-Agent Project Manager: 47+ agents, 44+ skills, MCP integration (GWorkspace, Notion, Slack). npm + PyPI. |
| [gtrusler/claude-code-heavy](https://github.com/gtrusler/claude-code-heavy) | ~72 | Research orchestration: deploys 2-8 parallel research agents, synthesizes findings. Grok "heavy" mode inspired. |
| [dsifry/metaswarm](https://github.com/dsifry/metaswarm) | ~48 | Self-improving orchestration. 18 agents, TDD, 9-phase workflow. By Dave Sifry (Technorati founder). |
| [rocklambros/zerg](https://github.com/rocklambros/zerg) | ~19 | ZERG: exclusive file ownership for 5-10 simultaneous instances. Crash-recoverable, spec-driven. PyPI: zerg-ai. |
| [frankbria/parallel-cc](https://github.com/frankbria/parallel-cc) | ~7 | Worktrees + autonomous coordination. Local, E2B sandbox, parallel sandbox modes. SQLite session tracking. |
| [affaan-m/claude-swarm](https://github.com/affaan-m/claude-swarm) | ~4 | Claude Agent SDK. Task dependency graphs, parallel agents, file conflict detection. Hackathon project. |
| [stevegeek/claude-swarm](https://github.com/stevegeek/claude-swarm) | ~1 | Ruby gem. YAML-defined swarm topology with MCP tree-like hierarchy communication. |
| [massgen/MassGen](https://github.com/massgen/MassGen) | ~740 | Multi-agent scaling system orchestrating frontier models. Agent broadcast communication. PyPI package. |
| [Danau5tin/multi-agent-coding-system](https://github.com/Danau5tin/multi-agent-coding-system) | ~1,300 | #13 on Stanford Terminal Bench. Orchestrator/explorer/coder with compound intelligence context sharing. |
| [MakingJamie/claude-colony](https://github.com/MakingJamie/claude-colony) | ~9 | Tmux + file-based IPC MessageBroker + @mention routing. npm-installable with preset team configs. |
| [BayramAnnakov/agent-tower-plugin](https://github.com/BayramAnnakov/agent-tower-plugin) | ~11 | Multi-agent deliberation: council (parallel), debate (pro/con), deliberation (iterative review). |
| [boshu2/gastown-operator](https://github.com/boshu2/gastown-operator) | — | K8s operator for Gas Town. Runs agents as pods. OpenShift-native, FIPS-compliant. |

---

## 3. Framework Plugins & Enhancement Layers (9 repos)

Extensions that plug into Claude Code to add orchestration capabilities, behavioral modes, and agent routing.

| Repo | Stars | What it adds |
|------|-------|-------------|
| [SuperClaude-Org/SuperClaude_Framework](https://github.com/SuperClaude-Org/SuperClaude_Framework) | ~20,800 | 21 slash commands, 13 agents, 6 behavioral modes, 6 MCP integrations. npm + PyPI. |
| [Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | ~6,400 | Teams-first orchestration. 32 agents, smart model routing, staged pipelines, Autopilot/Ultrawork/Ralph/Ecomode. |
| [parcadei/Continuous-Claude-v2](https://github.com/parcadei/Continuous-Claude-v2) | ~2,200 | Context management via hooks: ledgers, handoffs, isolated context windows, MCP execution without context pollution. |
| [GWUDCAP/cc-sessions](https://github.com/GWUDCAP/cc-sessions) | ~1,500 | Opinionated session extension: hooks, subagents, commands, task/git management with context persistence. |
| [GMaN1911/claude-cognitive](https://github.com/GMaN1911/claude-cognitive) | ~400 | Working memory with persistent context + multi-instance coordination. Attention-based file injection, cross-instance state. |
| [mbruhler/claude-orchestration](https://github.com/mbruhler/claude-orchestration) | ~200 | N8N-like workflow orchestration plugin. Claude Code marketplace installable. |
| [TechDufus/oh-my-claude](https://github.com/TechDufus/oh-my-claude) | ~79 | Lightweight wrapper — "add ultrawork to any prompt for maximum parallel execution." |
| [stefandevo/oh-my-claude](https://github.com/stefandevo/oh-my-claude) | ~6 | Port of oh-my-opencode's multi-agent orchestration to Claude Code native hooks. |
| [Z-M-Huang/claude-codex](https://github.com/Z-M-Huang/claude-codex) | ~20 | Multi-AI plugin with sequential reviews, Codex final gate, hook-based enforcement. |

---

## 4. Tmux/Terminal Session Managers (12 repos)

Tools whose primary job is managing Claude Code sessions via tmux (or iTerm2) panes. Lighter-weight than full orchestrators — they handle session lifecycle but not necessarily task decomposition or agent coordination.

| Repo | Stars | Key feature |
|------|-------|------------|
| [njbrake/agent-of-empires](https://github.com/njbrake/agent-of-empires) | ~660 | Rust. Multi-agent (Claude Code, OpenCode, Gemini CLI, Codex, Mistral Vibe) via tmux + worktrees. Optional Docker sandboxing. |
| [Dicklesworthstone/ntm](https://github.com/Dicklesworthstone/ntm) | ~145 | Named Tmux Manager. Go binary spawning/tiling multiple AI agents. TUI command palette + animated themes. |
| [nyanko3141592/tmuxcc](https://github.com/nyanko3141592/tmuxcc) | ~49 | TUI dashboard for managing AI coding agents in tmux panes. Centralized monitoring/control. |
| [0xkaz/claunch](https://github.com/0xkaz/claunch) | ~40 | Project-based session manager. Automatic tmux setup/persistence. Separate sessions per project. |
| [nielsgroen/claude-tmux](https://github.com/nielsgroen/claude-tmux) | ~25 | Tmux popup with session management, git worktree, PR support. |
| [seunggabi/claude-dashboard](https://github.com/seunggabi/claude-dashboard) | ~15 | k9s-style TUI for tmux sessions. Real-time CPU/memory/status/uptime monitoring. |
| [TerminalGravity/cld-tmux](https://github.com/TerminalGravity/cld-tmux) | ~8 | Simple CLI for persistent sessions via tmux. Designed for remote SSH dev. |
| [christophergyman/claude-quick](https://github.com/christophergyman/claude-quick) | ~8 | Go TUI for agents in devcontainers. Worktree integration for branch-isolated containers. Bubble Tea. |
| [victorarias/attn](https://github.com/victorarias/attn) | ~7 | Session orchestrator. Keeps focus in one place instead of jumping between sessions. |
| [danilotorrisi/claude-session-manager](https://github.com/danilotorrisi/claude-session-manager) | ~1 | CLI for sessions across local/remote machines via tmux + worktrees. Interactive TUI. |
| [eyalev/claude-code-manager](https://github.com/eyalev/claude-code-manager) | ~1 | Rust CLI managing sessions through tmux. Message sending + completion detection. |
| [Dicklesworthstone/agentic_coding_flywheel_setup](https://github.com/Dicklesworthstone/agentic_coding_flywheel_setup) | ~1,100 | Bootstraps Ubuntu VPS into complete multi-agent env in 30 min. 14 tools for session management, agent mail, tmux orchestration. |

---

## 5. Git Worktree Managers (5 repos)

Focused specifically on worktree isolation for parallel AI work. Lightweight — they don't orchestrate agents, just provide the isolation primitive.

| Repo | Stars | What it does |
|------|-------|-------------|
| [coderabbitai/git-worktree-runner](https://github.com/coderabbitai/git-worktree-runner) | ~1,300 | Bash-based. Automates per-branch worktree creation, config copying, dependency install, workspace setup. |
| [Xuanwo/xlaude](https://github.com/Xuanwo/xlaude) | ~170 | Rust CLI pairing each worktree with a dedicated AI session. Session awareness across conversation history. |
| [Wirasm/worktree-manager-skill](https://github.com/Wirasm/worktree-manager-skill) | ~120 | Claude Code skill. Global registry for cross-project worktree status and cleanup. |
| [mickn/claude-worktree](https://github.com/mickn/claude-worktree) | ~1 | Isolated worktrees with automatic server management and port allocation. |
| [AvivK5498/The-Claude-Protocol](https://github.com/AvivK5498/The-Claude-Protocol) | ~130 | 13 enforcement hooks + worktree isolation per task + automated Beads documentation. |

---

## 6. MCP Servers for Agent Orchestration (8 repos)

MCP servers that enable one Claude Code instance to coordinate others, or expose orchestration primitives to any MCP client.

| Repo | Stars | Approach |
|------|-------|---------|
| [steipete/claude-code-mcp](https://github.com/steipete/claude-code-mcp) | ~1,100 | Claude Code as a one-shot MCP server — "an agent in your agent." Any LLM can invoke Claude Code programmatically. |
| [cs50victor/claude-code-teams-mcp](https://github.com/cs50victor/claude-code-teams-mcp) | ~170 | Reimplements Claude Code's Agent Teams protocol as standalone MCP server. Works with any MCP client. |
| [systempromptio/systemprompt-code-orchestrator](https://github.com/systempromptio/systemprompt-code-orchestrator) | ~140 | MCP server for Claude Code CLI + Gemini CLI. Task management, process execution, Git integration. TypeScript + Docker. |
| [grahama1970/claude-code-mcp-enhanced](https://github.com/grahama1970/claude-code-mcp-enhanced) | ~102 | Enhanced fork of claude-code-mcp. "Boomerang pattern" for subtask decomposition, auto-retries. |
| [shinpr/sub-agents-mcp](https://github.com/shinpr/sub-agents-mcp) | ~65 | Define sub-agents in Markdown for any MCP-compatible tool. Portable across Claude Code, Cursor, Windsurf. npm. |
| [Martian-Engineering/claude-team](https://github.com/Martian-Engineering/claude-team) | ~19 | MCP server (Maniple). One session orchestrates a team via tmux/iTerm2 with worktree isolation. |
| [michael-abdo/tmux-claude-mcp-server](https://github.com/michael-abdo/tmux-claude-mcp-server) | ~14 | MCP for hierarchical Claude instances through tmux. Parent-child agent relationships. |
| [GGPrompts/conductor-mcp](https://github.com/GGPrompts/conductor-mcp) | ~1 | ~35 tools for pane management, inter-worker sync, TTS, monitoring, event hooks. |
| [gagarinyury/claude-iterm-orchestrator](https://github.com/gagarinyury/claude-iterm-orchestrator) | ~0 | 18 tools for worker lifecycle, inter-agent communication, 9 specialist roles. iTerm2-based. |
| [Nexus-Digital-Automations/Claude_Code_MCP_2](https://github.com/Nexus-Digital-Automations/Claude_Code_MCP_2) | — | FastMCP Python server. ADDER+ protocol, inter-agent coordination, audit logging. iTerm2. |

---

## 7. Cross-Model / Multi-Provider Bridges (6 repos)

Tools that coordinate Claude Code with other AI coding agents (Codex CLI, Gemini CLI, etc.) for parallel multi-model workflows.

| Repo | Stars | Models supported |
|------|-------|-----------------|
| [BeehiveInnovations/pal-mcp-server](https://github.com/BeehiveInnovations/pal-mcp-server) | ~11,100 | Provider Abstraction Layer unifying Claude Code, Gemini CLI, Codex CLI + OpenAI, Grok, Azure, Ollama, OpenRouter. |
| [cexll/myclaude](https://github.com/cexll/myclaude) | ~2,300 | Claude Code + Codex + Gemini + OpenCode. Go-based codeagent-wrapper for parallel execution with dependency topology. |
| [bfly123/claude_code_bridge](https://github.com/bfly123/claude_code_bridge) | ~1,200 | Real-time multi-AI collaboration (Claude + Codex + Gemini). Persistent context, split-pane terminal, chained execution. |
| [nyldn/claude-octopus](https://github.com/nyldn/claude-octopus) | ~660 | Codex CLI + Gemini CLI + Claude in parallel. 39+ commands with quality gates + namespace isolation. |
| [aannoo/hcom](https://github.com/aannoo/hcom) | ~80 | Hook Communications CLI. @-mention targeting across Claude Code, Gemini CLI, Codex terminals. Zero-dependency. |
| [poly-mcp/PolyMCP](https://github.com/poly-mcp/PolyMCP) | ~155 | Consistent tool exposure + MCP server connection + agent orchestration. Python + TypeScript. |

---

## 8. Workflow & Spec-Driven Development Pipelines (8 repos)

Structured development pipelines that define how agents work (Requirements → Design → Implementation), not just that they work in parallel.

| Repo | Stars | Pipeline model |
|------|-------|---------------|
| [Pimzino/claude-code-spec-workflow](https://github.com/Pimzino/claude-code-spec-workflow) | ~3,400 | Requirements → Design → Tasks → Implementation, plus streamlined bug fix workflow. |
| [OneRedOak/claude-code-workflows](https://github.com/OneRedOak/claude-code-workflows) | ~3,600 | Battle-tested workflows from an AI-native startup. |
| [catlog22/Claude-Code-Workflow](https://github.com/catlog22/Claude-Code-Workflow) | ~1,300 | JSON-driven. Dependency-aware parallelism + CodexLens semantic search. CLI orchestration (Gemini/Qwen/Codex). |
| [rohitg00/pro-workflow](https://github.com/rohitg00/pro-workflow) | ~870 | Self-correcting memory, parallel worktrees, wrap-up rituals, 80/20 AI coding ratio. |
| [rsmdt/the-startup](https://github.com/rsmdt/the-startup) | ~190 | BUILD pipeline with governance rules. Parallel agents via marketplace plugins. |
| [shinpr/claude-code-workflows](https://github.com/shinpr/claude-code-workflows) | ~140 | Production-ready workflows powered by specialized agents. |
| [Helmi/claude-simone](https://github.com/Helmi/claude-simone) | ~530 | PM framework. Structured documents, guidelines, processes, Mermaid diagrams. |
| [grahama1970/claude-task-runner](https://github.com/grahama1970/claude-task-runner) | ~60 | "Boomerang" approach: self-contained tasks with clean context windows. Real-time dashboard. |

---

## 9. Continuous / Autonomous Loop Runners (6 repos)

Run Claude Code in a continuous loop — submit work, wait for CI, merge, repeat — without human intervention between cycles.

| Repo | Stars | Loop model |
|------|-------|-----------|
| [AnandChowdhary/continuous-claude](https://github.com/AnandChowdhary/continuous-claude) | ~1,100 | Creates PRs → waits for CI → merges. Shared markdown for persistent context between iterations. |
| [DmitrySolana/ralph-claude-code](https://github.com/DmitrySolana/ralph-claude-code) | ~1,200 | Autonomous loop with intelligent exit detection, dual-condition gates, rate limiting, circuit breaker, CI/CD integration. |
| [disler/infinite-agentic-loop](https://github.com/disler/infinite-agentic-loop) | ~510 | Two-prompt system. Single, batch (5/20), or continuous modes. |
| [ArvorCo/Relentless](https://github.com/ArvorCo/Relentless) | ~81 | Universal agent orchestrator — runs any agent in an autonomous loop until complete. npm package. |
| [igtm/claude-code-manager](https://github.com/igtm/claude-code-manager) | ~2 | Runs from Markdown TODO list. Automated task execution + PR creation. |
| [ericvtheg/claude-code-runner](https://github.com/ericvtheg/claude-code-runner) | ~33 | Self-hosted runner. Clones repo, makes changes, opens PRs automatically. |

---

## 10. Monitoring, Dashboards & Observability (12 repos)

Tools for watching what your agents are doing — session status, token costs, lifecycle events, and real-time activity.

| Repo | Stars | Interface |
|------|-------|----------|
| [Maciek-roboblog/Claude-Code-Usage-Monitor](https://github.com/Maciek-roboblog/Claude-Code-Usage-Monitor) | ~6,600 | Real-time usage monitor. Token consumption, cost forecasting, predictions + warnings. |
| [disler/claude-code-hooks-multi-agent-observability](https://github.com/disler/claude-code-hooks-multi-agent-observability) | ~1,100 | Hook event tracking → SQLite → Vue.js dashboard with WebSocket live updates. Multi-agent team monitoring. |
| [Dicklesworthstone/coding_agent_session_search](https://github.com/Dicklesworthstone/coding_agent_session_search) | ~460 | `cass` TUI/CLI. Index + search session history across 11+ providers. SQLite + Tantivy, sub-60ms search. |
| [KyleAMathews/claude-code-ui](https://github.com/KyleAMathews/claude-code-ui) | ~360 | Session tracker. Real-time updates via Durable Streams. Approval queue + PR/CI status tracking. |
| [ColeMurray/claude-code-otel](https://github.com/ColeMurray/claude-code-otel) | ~270 | OpenTelemetry observability for Claude Code usage, performance, and costs. |
| [hallucinogen/agent-viewer](https://github.com/hallucinogen/agent-viewer) | ~240 | Kanban board web UI for tmux agents. Browser + mobile (via Tailscale). Two-file app. |
| [onikan27/claude-code-monitor](https://github.com/onikan27/claude-code-monitor) | ~180 | CLI + Mobile Web UI with QR code access. Terminal focus switching. macOS only. |
| [melonicecream/cc-enhanced](https://github.com/melonicecream/cc-enhanced) | ~18 | Terminal dashboard for usage analytics — tokens, costs, projects, todos. |
| [rookedsysc/kanvibe](https://github.com/rookedsysc/kanvibe) | ~13 | Self-hosted Kanban board. Hook-driven auto-tracking of agent task status. |
| [TechNickAI/claude_telemetry](https://github.com/TechNickAI/claude_telemetry) | ~13 | OpenTelemetry wrapper. Logs tool calls, tokens, costs to Logfire/Sentry/Honeycomb/Datadog. PyPI. |
| [FlorianBruniaux/ccboard](https://github.com/FlorianBruniaux/ccboard) | ~5 | Rust binary. TUI (9 tabs) + Web interface. Sessions, costs, hooks, agents, MCP servers. |
| [claudash/claudash](https://github.com/claudash/claudash) | ~2 | TUI dashboard — like `tig` for git, but for AI pair programming history. |

---

## 11. Desktop & Mobile UIs (6 repos)

GUI frontends that put Claude Code orchestration behind a visual interface — desktop apps, web dashboards, or mobile clients.

| Repo | Stars | Platform |
|------|-------|---------|
| [winfunc/opcode](https://github.com/winfunc/opcode) | ~20,600 | Desktop GUI app + toolkit. Custom agents, interactive sessions, secure background agent processes. |
| [The-Vibe-Company/companion](https://github.com/The-Vibe-Company/companion) | ~1,900 | Web + mobile. Launch sessions, stream responses, approve tools from browser/phone. Bun + React 19 + Tailwind v4. |
| [baryhuang/claude-code-by-agents](https://github.com/baryhuang/claude-code-by-agents) | ~775 | Desktop app + API. Coordinate agents through @mentions. Powers claudecode.run Agentrooms. |
| [ObservedObserver/async-code](https://github.com/ObservedObserver/async-code) | ~500 | Codex-style web UI. Submit multiple parallel coding tasks, compare results, create PRs. |
| [saadnvd1/agent-os](https://github.com/saadnvd1/agent-os) | ~79 | Mobile-first web UI. Multi-pane terminals for Claude Code, Codex, Aider, Gemini CLI, Amp. |
| [slopus/happy](https://github.com/slopus/happy) | — | Mobile + web. Spawn/control multiple instances from phone. End-to-end encryption. |
| [parruda/claude-swarm-ui](https://github.com/parruda/claude-swarm-ui) | ~27 | UI companion for parruda/swarm orchestrator. |

---

## 12. Task Management & Project Coordination (7 repos)

Task breakdown, dependency tracking, and project management tools that feed work to Claude Code agents.

| Repo | Stars | Approach |
|------|-------|---------|
| [eyaltoledano/claude-task-master](https://github.com/eyaltoledano/claude-task-master) | ~25,500 | MCP server + CLI. PRD → structured tasks with dependency tracking. Works with Claude Code, Cursor, Windsurf, Roo. |
| [pchalasani/claude-code-tools](https://github.com/pchalasani/claude-code-tools) | ~1,450 | Productivity tools. Session management + workflow utilities for Claude Code, Codex-CLI, similar agents. PyPI. |
| [iannuttall/claude-sessions](https://github.com/iannuttall/claude-sessions) | ~1,200 | Custom slash commands for session tracking and documentation. |
| [vibehat/claude-task-manager](https://github.com/vibehat/claude-task-manager) | ~13 | Personal AI project manager with Claude Code integration + persistent context. |
| [tylergraydev/claude-code-tool-manager](https://github.com/tylergraydev/claude-code-tool-manager) | ~120 | GUI to manage MCP servers. Toggle tools on/off per project from a single visual interface. |
| [mikekelly/claude-sneakpeek](https://github.com/mikekelly/claude-sneakpeek) | ~1,000 | Parallel build unlocking feature-flagged capabilities: swarm mode, delegate mode, team coordination. |
| [mjmirza/headless-claude](https://github.com/mjmirza/headless-claude) | ~5 | Production-ready headless patterns: CI/CD pipelines, automated reviews, distributed analysis. |

---

## 13. SDK / Infrastructure / Building Blocks (5 repos)

Lower-level primitives that other tools build on. Not orchestrators themselves, but foundational layers.

| Repo | Stars | Role |
|------|-------|------|
| [steveyegge/beads](https://github.com/steveyegge/beads) | ~16,400 | Git-native issue tracker (`bd` CLI). State layer for Gas Town's multi-agent coordination. |
| [langchain-ai/deepagents](https://github.com/langchain-ai/deepagents) | ~9,300 | LangChain/LangGraph planning tool with subagent spawning. CLI defaults to Claude. PyPI. |
| [parruda/swarm](https://github.com/parruda/swarm) | ~1,600 | Ruby gems (SwarmSDK/Memory/CLI). Single-process orchestration, persistent memory, semantic search, node workflows. |

---

## 14. Package Registry Tools (15 entries)

npm and PyPI packages with no (or minimal) separate GitHub presence.

### npm (9 packages)

| Package | Description |
|---------|-------------|
| [@lsendel/claude-agents](https://www.npmjs.com/package/@lsendel/claude-agents) | Sub-Agents Manager CLI. Discover, install, optimize agents. |
| [@zamaz/claude-agents](https://www.npmjs.com/package/@zamaz/claude-agents) | Sub-Agents Manager. Bulk ops, description optimization for auto-delegation. |
| [@adiontaegerron/claude-sub-agent-manager](https://www.npmjs.com/package/@adiontaegerron/claude-sub-agent-manager) | CLI + web interface for managing sub-agents. |
| [@webdevtoday/claude-agents](https://www.npmjs.com/package/@webdevtoday/claude-agents) | CLI enhancing Claude Code with specialized assistants. |
| [@jimmy2822/claude-code-sub-agents-mode](https://www.npmjs.com/package/@jimmy2822/claude-code-sub-agents-mode) | TypeScript multi-agent framework via Claude Code CLI. |
| [claude-code-manager](https://www.npmjs.com/package/claude-code-manager) | Workflow management with execution tracking, analytics, D3.js viz. |
| [@gonzui/claude-task-manager](https://www.npmjs.com/package/@gonzui/claude-task-manager) | Task management. Markdown-based tracking, AI task splitting, progress bars. |
| [@claude-collective/cli](https://www.npmjs.com/package/@claude-collective/cli) | Skills initialization wizard. Browse, pick, install. TypeScript + oclif + Ink. |
| [@rdmptv/claude-flow](https://www.npmjs.com/package/@rdmptv/claude-flow) | 76 agents, 150+ commands, swarm intelligence coordination. |

### PyPI (6 packages)

| Package | Description |
|---------|-------------|
| [claude-orchestrator](https://pypi.org/project/claude-orchestrator/) | Parallel Claude Code instances via git worktrees. Opus for planning, Sonnet for execution. |
| [claude-code-orchestrator](https://pypi.org/project/claude-code-orchestrator/) | Parallel agents with worktree isolation, auto git provider detection, MCP integration. |
| [claude-code-supervisor](https://pypi.org/project/claude-code-supervisor/) | Claude Agent SDK wrapper for automated problem-solving with session management. |
| [claude-agent-toolkit](https://pypi.org/project/claude-agent-toolkit/) | Python framework for building Claude Code agents with custom tools. |
| [claude-multiagent-pm](https://pypi.org/project/claude-multiagent-pm/) | Coordinates Documentation, QA, Security agents for project analysis. |
| [claude-code-tools](https://pypi.org/project/claude-code-tools/) | Tantivy full-text search across Claude/Codex sessions. Session resume + context management. |

---

## 15. Commercial / Non-GitHub Tools (2 entries)

| Tool | URL | Description |
|------|-----|-------------|
| Swarmify | [swarmify.co](https://swarmify.co) | VS Code extension. Claude Code + Codex + Gemini in parallel editor tabs. |
| DiffSwarm | [diffswarm.com](https://diffswarm.com) | Multi-agent PR review CLI. 10+ bug-finder agents in parallel, judge agent verification. Homebrew. |

---

## Category Summary

| Category | Count | Top repo (stars) |
|----------|-------|-----------------|
| Config/Collection Mega-Repos | 15 | everything-claude-code (~47k) |
| Purpose-Built Orchestrators | 22 | Auto-Claude (~12.2k) |
| Framework Plugins | 9 | SuperClaude (~20.8k) |
| Tmux/Terminal Session Managers | 12 | agent-of-empires (~660) |
| Git Worktree Managers | 5 | git-worktree-runner (~1.3k) |
| MCP Servers for Orchestration | 10 | claude-code-mcp (~1.1k) |
| Cross-Model Bridges | 6 | pal-mcp-server (~11.1k) |
| Workflow/Spec-Driven Pipelines | 8 | OneRedOak/workflows (~3.6k) |
| Continuous/Autonomous Loops | 6 | ralph-claude-code (~1.2k) |
| Monitoring & Observability | 12 | Usage-Monitor (~6.6k) |
| Desktop & Mobile UIs | 7 | opcode (~20.6k) |
| Task Management & PM | 7 | claude-task-master (~25.5k) |
| SDK / Infrastructure | 3 | beads (~16.4k) |
| Package Registry Tools | 15 | — |
| Commercial | 2 | — |
| **Total** | **139** | |
