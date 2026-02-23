# Claude Code Multi-Agent Leaderboard

> 35 orchestrators and session managers ranked by overall quality.
> Scored across 9 dimensions with quality-first, cost-aware weights: Architecture (20%), Differentiation (20%), Token Usage (10%), Simplicity (10%), Production Readiness (10%), Documentation (10%), Active Dev (5%), Maturity (5%), Adoption (5%).
> Weighted composite on a 10-point scale.
>
> Last updated: Feb 2026

---

## The Board

| # | Tier | Repository | Score | Stars | Category | One-Line Summary |
|--:|:----:|-----------|------:|------:|----------|-----------------:|
| 1 | **A** | [automazeio/ccpm](https://github.com/automazeio/ccpm) | **7.90** | ~7,300 | Orchestrator | GitHub Issues as coordination DB. PRD-to-PR traceability. Zero framework token overhead |
| 2 | **A** | [steveyegge/gastown](https://github.com/steveyegge/gastown) | **7.70** | ~9,500 | Orchestrator | Best architecture (10/10), persistent agents, crash recovery. But $100/hr, no cost controls |
| 3 | **A** | [Danau5tin/multi-agent-coding-system](https://github.com/Danau5tin/multi-agent-coding-system) | **7.45** | ~1,300 | Orchestrator | #13 on Stanford TerminalBench. Context Store pattern. RL-trained variant |
| 4 | **A** | [dsifry/metaswarm](https://github.com/dsifry/metaswarm) | **7.25** | ~48 | Orchestrator | 9-phase pipeline with adversarial cross-model review and self-improving knowledge base |
| 5 | **A** | [glittercowboy/get-shit-done](https://github.com/glittercowboy/get-shit-done) | **7.15** | — | Framework Plugin | Context budget architecture, model-tier routing, goal-backward verification. Best token efficiency |
| 6 | **A** | [AndyMik90/Auto-Claude](https://github.com/AndyMik90/Auto-Claude) | **7.10** | ~12,200 | Orchestrator | Electron desktop app with Kanban board, up to 12 parallel agents, AI merge conflict resolution |
| 7 | **A** | [njbrake/agent-of-empires](https://github.com/njbrake/agent-of-empires) | **6.95** | ~660 | Tmux Manager | Multi-CLI auto-detection, worktree + Docker isolation, profiles, polished Rust TUI |
| 7 | **A** | [Dicklesworthstone/ntm](https://github.com/Dicklesworthstone/ntm) | **6.95** | ~145 | Tmux Manager | Agent Mail inter-agent messaging, broadcast orchestration, token velocity monitoring |
| 9 | **A** | [rocklambros/zerg](https://github.com/rocklambros/zerg) | **6.90** | ~19 | Orchestrator | Context engineering: core/reference file splitting, scoped budgets, OWASP auto-fetch |
| 10 | **A** | [21st-dev/1code](https://github.com/21st-dev/1code) | **6.65** | ~5,000 | Orchestrator | YC-backed Cursor-like desktop UI for Claude Code. Voice input, visual diffs |
| 11 | **A** | [Dicklesworthstone/agentic_coding_flywheel_setup](https://github.com/Dicklesworthstone/agentic_coding_flywheel_setup) | **6.55** | ~1,100 | Bootstrapper | One curl installs entire 3-agent environment (Claude + Codex + Gemini + tools) |
| 12 | **A** | [dlorenc/multiclaude](https://github.com/dlorenc/multiclaude) | **6.50** | ~480 | Orchestrator | "Brownian ratchet" — CI as one-way merge mechanism. Go libraries. Self-building |
| 13 | **B** | [massgen/MassGen](https://github.com/massgen/MassGen) | **6.25** | ~740 | Orchestrator | Multi-model consensus: Claude+GPT+Gemini+Grok collaborate. High token cost (4x) |
| 14 | **B** | [stevegeek/claude-swarm](https://github.com/stevegeek/claude-swarm) | **6.15** | ~1 | Orchestrator | Only MCP-as-inter-agent-protocol. YAML-defined swarm topology. Ruby gem |
| 15 | **B** | [nwiizo/ccswarm](https://github.com/nwiizo/ccswarm) | **6.10** | ~106 | Orchestrator | Rust-native, type-state pattern, most honest README about actual vs. planned features |
| 15 | **B** | [bobmatnyc/claude-mpm](https://github.com/bobmatnyc/claude-mpm) | **6.10** | ~73 | Orchestrator | 100+ CLI commands, 47+ agents, Domain Authority System, Google Workspace MCP |
| 17 | **B** | [boshu2/gastown-operator](https://github.com/boshu2/gastown-operator) | **5.95** | ~15 | Orchestrator | Only K8s-native orchestrator. Agents as pods. FIPS-compliant. Token Usage 2. |
| 18 | **B** | [Dicklesworthstone/claude_code_agent_farm](https://github.com/Dicklesworthstone/claude_code_agent_farm) | **5.85** | ~650 | Orchestrator | 20-50 parallel agents. "Prompt is the protocol" — LLM implements coordination autonomously |
| 18 | **B** | [frankbria/parallel-cc](https://github.com/frankbria/parallel-cc) | **5.85** | ~7 | Orchestrator | AST-based semantic conflict detection. E2B cloud sandbox (1hr autonomous execution) |
| 20 | **B** | [victorarias/attn](https://github.com/victorarias/attn) | **5.80** | ~7 | Desktop App | Native macOS desktop app (no tmux). Color-coded attention model. Deep hooks integration |
| 21 | **B** | [ryanmac/code-conductor](https://github.com/ryanmac/code-conductor) | **5.70** | ~77 | Orchestrator | Zero-config GitHub-native orchestration. `curl \| bash` installs everything |
| 21 | **B** | [gtrusler/claude-code-heavy](https://github.com/gtrusler/claude-code-heavy) | **5.70** | ~72 | Orchestrator | ~100 lines of shell. Dispatches 2-8 research assistants. Maximally simple |
| 23 | **B** | [nyanko3141592/tmuxcc](https://github.com/nyanko3141592/tmuxcc) | **5.65** | ~49 | Tmux Manager | Read-only monitoring dashboard with batch approval/rejection across multiple agents |
| 24 | **B** | [affaan-m/claude-swarm](https://github.com/affaan-m/claude-swarm) | **5.35** | ~4 | Orchestrator | Claude Agent SDK. Opus plans / Haiku executes (3x cheaper). Budget enforcement |
| 25 | **B** | [seunggabi/claude-dashboard](https://github.com/seunggabi/claude-dashboard) | **5.30** | ~15 | Tmux Manager | k9s-style TUI with process tree BFS discovery + conversation history viewer |
| 25 | **B** | [bijutharakan/multi-agent-squad](https://github.com/bijutharakan/multi-agent-squad) | **5.30** | ~74 | Orchestrator | Conversational setup — Claude asks what you need and configures itself. 30+ integrations |
| 25 | **B** | [danilotorrisi/claude-session-manager](https://github.com/danilotorrisi/claude-session-manager) | **5.30** | ~1 | Tmux Manager | WebSocket TUI + REST API with SSE. Triple isolation (worktree + tmux + base dir) |
| 28 | **C** | [BayramAnnakov/agent-tower-plugin](https://github.com/BayramAnnakov/agent-tower-plugin) | **4.80** | ~11 | Orchestrator | Multi-model deliberation: council voting, adversarial debate, iterative review |
| 29 | **C** | [christophergyman/claude-quick](https://github.com/christophergyman/claude-quick) | **4.60** | ~8 | Tmux Manager | Worktree-first isolation with devcontainer wrapping. Go TUI |
| 30 | **C** | [nielsgroen/claude-tmux](https://github.com/nielsgroen/claude-tmux) | **4.55** | ~25 | Tmux Manager | Clean focused TUI for session overview with ANSI color pane preview |
| 31 | **C** | [MakingJamie/claude-colony](https://github.com/MakingJamie/claude-colony) | **4.50** | ~9 | Orchestrator | File-based @mention MessageBroker. Ready-made team presets (fullstack, api, etc.) |
| 32 | **C** | [ruvnet/agentic-flow](https://github.com/ruvnet/agentic-flow) | **4.45** | ~430 | Orchestrator | 66 self-learning agents, SONA neural routing. Ambitious vision, alpha reality |
| 33 | **C** | [0xkaz/claunch](https://github.com/0xkaz/claunch) | **4.30** | ~40 | Tmux Manager | Zero-dependency lightweight mode with optional tmux upgrade. curl one-liner |
| 34 | **C** | [TerminalGravity/cld-tmux](https://github.com/TerminalGravity/cld-tmux) | **3.70** | ~8 | Tmux Manager | SSH-first session persistence for remote server development |
| 35 | **C** | [eyalev/claude-code-manager](https://github.com/eyalev/claude-code-manager) | **3.65** | ~1 | Tmux Manager | Hybrid completion detection (hooks + heuristic) + automatic session logging |

---

## Scoring Breakdown

Nine dimensions, quality-first with cost-awareness:

| Dimension | Weight | What it measures |
|-----------|-------:|-----------------:|
| Architecture | **20%** | Design soundness, patterns, separation of concerns, scalability. Best-in-class execution scores high even for common patterns. |
| Differentiation | **20%** | Novel contribution OR exceptional execution quality. Solves a problem others don't, or does it better than everyone else. |
| Token Usage | **10%** | Token consumption efficiency for completing tasks. Coordination overhead, model-tier routing, budget controls, context management, cost profile. |
| Simplicity | **10%** | Minimal dependencies, low setup friction, easy mental model, small surface area relative to capability |
| Production Ready | **10%** | Usable today for real work. Install friction, stability, edge cases |
| Documentation | **10%** | README quality, guides, examples, honesty about limitations |
| Active Dev | **5%** | Recent commits, issue responsiveness, improving trajectory |
| Maturity | **5%** | Version stability, commits, contributors, CI/CD, tests, releases |
| Adoption | **5%** | Stars, forks, real-world usage signals, community activity |

**Philosophy:** Architecture + Differentiation = 40% of score. Token Usage (10%) penalizes expensive orchestration without cost controls — running 30 agents at $100/hr with no budget enforcement is a quality issue. Simplicity ensures complexity carries a cost. Hidden gems welcome.

---

## Quick Pick Guide

| Your situation | Start here | Why |
|----------------|-----------|-----|
| "I want the best orchestrator" | [ccpm](https://github.com/automazeio/ccpm) | Zero framework overhead, GitHub Issues as DB. Simplicity 8, Token Usage 8. |
| "I want the best architecture" | [gastown](https://github.com/steveyegge/gastown) | Deepest architecture (10/10), persistent agents, crash recovery. Budget for $100/hr. |
| "I want max token efficiency" | [get-shit-done](https://github.com/glittercowboy/get-shit-done) | Context budgets, model-tier routing (Opus/Sonnet/Haiku). Token Usage 9. |
| "I want max workflow discipline" | [metaswarm](https://github.com/dsifry/metaswarm) | 9-phase pipeline, adversarial review, self-improving |
| "I'm not a terminal person" | [Auto-Claude](https://github.com/AndyMik90/Auto-Claude) | Full desktop app with Kanban board |
| "I just want parallel agents in tmux" | [agent-of-empires](https://github.com/njbrake/agent-of-empires) | Best tmux manager. Auto-detects 5 different CLIs |
| "I want inter-agent messaging" | [ntm](https://github.com/Dicklesworthstone/ntm) | Agent Mail + broadcast + token velocity monitoring |
| "I want benchmark-proven results" | [multi-agent-coding](https://github.com/Danau5tin/multi-agent-coding-system) | #13 on Stanford TerminalBench |
| "I want context engineering" | [zerg](https://github.com/rocklambros/zerg) | Core/reference splitting, scoped budgets. Token Usage 8. |
| "I need Kubernetes scale" | [gastown-operator](https://github.com/boshu2/gastown-operator) | Only K8s-native. Agents as pods. FIPS-compliant. Budget for Token Usage 2. |
| "I want multi-model consensus" | [MassGen](https://github.com/massgen/MassGen) | Claude+GPT+Gemini+Grok deliberate together. 4x token cost. |
| "I want Cursor UX for Claude Code" | [1code](https://github.com/21st-dev/1code) | YC-backed. Voice input, visual diffs, daily releases |
| "I'm starting from scratch" | [flywheel-setup](https://github.com/Dicklesworthstone/agentic_coding_flywheel_setup) | One curl installs Claude + Codex + Gemini + tools |
| "I want the future (MCP comms)" | [claude-swarm](https://github.com/stevegeek/claude-swarm) | Only MCP-as-inter-agent-protocol. Ahead of its time |
| "I need the simplest possible thing" | [claude-code-heavy](https://github.com/gtrusler/claude-code-heavy) | ~100 lines of shell. Simplicity 10. Just works. |

---

## Methodology Notes

- Scores reflect analysis of GitHub repos (README, code structure, releases, commit history, issue activity) as of Feb 2026
- Star counts are approximate and shift daily
- **Weights are quality-first, cost-aware:** Architecture (20%) + Differentiation (20%) = 40%. Token Usage (10%) penalizes expensive orchestration without controls. Simplicity (10%) ensures complexity carries a cost. Adoption + Maturity = 10%.
- **Token Usage** measures: coordination overhead, model-tier routing, budget controls, context management, and cost profile. Frameworks that burn $100/hr with no budget enforcement score 2-3. Frameworks with context budgets and model-tier routing score 8-9.
- "Differentiation" rewards both novel contributions AND best-in-class execution of common patterns
- "Production Readiness" penalizes tools requiring `--dangerously-skip-permissions` or single-platform lock-in
- Architecture scores reward sound design even if implementation is incomplete (ccswarm, claude-swarm)
- Repos from the same author (Dicklesworthstone: ntm, agent_farm, flywheel-setup) are scored independently
