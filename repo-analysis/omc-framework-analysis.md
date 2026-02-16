# Oh-My-ClaudeCode (OMC) Framework Analysis

## What It Is

OMC v4.2.7 is a multi-agent orchestration layer for Claude Code. It wraps Claude Code's native capabilities with 28 specialized agents, 41 skills (slash commands), 10 lifecycle hooks, 3 MCP bridge servers (internal tools, Codex/GPT, Gemini), a HUD statusline, persistent execution modes, and notification integrations. It's authored by Yeachan Heo and distributed as a Claude Code plugin via npm (`oh-my-claude-sisyphus`).

---

## Strengths

### 1. The Persistence Engine Is Genuinely Clever

The `persistent-mode.cjs` Stop hook is the framework's core innovation and it's well-engineered. It intercepts Claude's Stop lifecycle event and blocks it when work isn't done, creating a "don't quit until finished" loop. The implementation shows mature thinking:

- **Context limit detection**: Pattern-matches 9+ stop reasons to detect context exhaustion. If context is full, it *allows* the stop — preventing a deadlock where Claude can't compact because the hook keeps blocking. This was clearly a real bug (references issue #213).
- **Staleness threshold**: States older than 2 hours are treated as inactive, preventing a new session from being hijacked by stale state from a crashed previous session.
- **Session isolation**: State files are scoped to session IDs, so parallel sessions don't interfere with each other.
- **Tiered reinforcement limits**: Each mode has a cap (ralph: 100, autopilot: 20, ultrawork: 50) preventing infinite loops.
- **User abort respect**: Ctrl+C and manual cancels are always honored.

**Why this is strong**: This solves a real, painful problem. Claude Code stops prematurely when it thinks it's done but isn't, or when it hits a minor obstacle. The persistence mechanism forces continuation in a controlled way with proper safety valves. The defensive coding (staleness, context limits, session scoping) shows this was battle-tested against real failure modes.

### 2. Agent Prompt Engineering Is High Quality

The agent markdown files use a rigorous, structured template:

```
<Role> -> <Why_This_Matters> -> <Success_Criteria> -> <Constraints> ->
<Investigation_Protocol> -> <Tool_Usage> -> <Execution_Policy> ->
<Output_Format> -> <Failure_Modes_To_Avoid> -> <Final_Checklist>
```

The architect agent enforces `disallowedTools: Write, Edit` (read-only), requires `file:line` citations for every finding, includes a "3-failure circuit breaker" to question architecture rather than brute-force, and explicitly delineates what it IS and ISN'T responsible for (preventing role bleed between agents).

The explore agent includes a `<Context_Budget>` section that tells the agent to check file size before reading and use `lsp_document_symbols` for files >500 lines instead of reading the whole thing.

**Why this is strong**: These aren't generic "you are a helpful assistant" prompts. They encode hard-won operational knowledge about how LLM agents fail (role confusion, context waste, vague output, no citations). The `<Failure_Modes_To_Avoid>` sections with good/bad examples are particularly effective for steering behavior.

### 3. Keyword Detection Has Good Sanitization

The keyword detector (`keyword-detector.mjs`) doesn't just regex-match the raw prompt. It first strips XML tags, URLs, file paths, code blocks, and inline code. This prevents false positives from code content like a variable named `autopilot` or a URL containing `pipeline`.

The conflict resolution logic is also sound — cancel is exclusive, ecomode beats ultrawork, team beats autopilot, and explicitly detected modes always override defaults.

**Why this is strong**: Naive keyword detection in AI tooling is a common source of user frustration (accidental mode activation). The sanitization layer shows awareness of real-world prompt content.

### 4. Composable Mode Architecture

The modes layer cleanly:
- `ralph` wraps `ultrawork` (persistence around parallelism)
- `autopilot` wraps `ralph` which wraps `ultrawork` (full lifecycle around persistence around parallelism)
- `team` can link with `ralph` via `linkRalphTeam()` (coordinated agents with persistence)
- `ecomode` acts as a modifier on any other mode (downgrades model tiers)

State files for linked modes cross-reference each other (`linked_ralph: true`, `linked_team: true`), and canceling either cancels both.

**Why this is strong**: Rather than being a flat menu of mutually exclusive modes, the composition system lets users combine capabilities. This matches how real tasks work — you often want both parallelism AND persistence AND cost efficiency.

### 5. Three-Tier Model Routing Is Economically Sound

Every agent has a default model tier, and the framework supports tiered variants (explore runs on haiku, architect on opus, executor on sonnet). The autopilot skill explicitly routes:
- Simple tasks -> `executor-low` (haiku)
- Standard tasks -> `executor` (sonnet)
- Complex tasks -> `executor-high` (opus)

Ecomode can downgrade these further.

**Why this is strong**: Claude Code's biggest operational cost is token usage. Routing a file search to opus when haiku suffices is pure waste. The tiered system makes cost optimization a first-class concern rather than an afterthought.

### 6. The Hook System Covers the Full Lifecycle

10 hook points span every meaningful Claude Code event: prompt submission, session start/end, pre/post tool use, permission requests, subagent lifecycle, pre-compaction, and stop. Each hook receives structured JSON and returns structured JSON with clear semantics (continue/block/inject context).

The pre-tool-enforcer injects contextual reminders before every tool call. The post-tool-verifier tracks session stats and detects failures. The session-start hook restores persistent mode states from prior sessions.

**Why this is strong**: The hooks transform Claude Code from a stateless session into a stateful, instrumented system. The ability to inject context, block actions, and track metrics at every lifecycle point is architecturally powerful.

### 7. MCP Server Names Are Token-Optimized

The three MCP servers are named `t`, `x`, and `g` — single characters. Every MCP tool call in a conversation includes the server name, so these save tokens on every invocation (`mcp__t__state_write` vs `mcp__omc_tools__state_write`).

**Why this is strong**: Small but shows cost-consciousness throughout the design. In long sessions with hundreds of tool calls, this adds up.

---

## Weaknesses

### 1. Prompt Injection Through Hook Context Is a Significant Attack Surface

The keyword detector and skill injector run on every user prompt and inject `additionalContext` into the conversation. This context contains instructions like:

```
You MUST invoke the skill using the Skill tool:
Skill: oh-my-claudecode:ralph
IMPORTANT: Invoke the skill IMMEDIATELY.
```

The pre-tool-enforcer injects reminders before every tool call. The persistent-mode hook injects blocking reasons that include the original task prompt.

**Why this is weak**: All of this injected context enters the conversation as hook output, which the model processes as instructions. If a user's prompt contains adversarial content (e.g., pasted from a malicious website), the sanitization only strips structural patterns (XML, URLs, code blocks) but doesn't address semantic injection. More critically, the hook outputs themselves could theoretically be manipulated if an attacker controlled state files on disk (`.omc/state/*.json`), since the persistent-mode hook reads these and injects their content. The `original_prompt` field in state files is injected verbatim into the block reason.

### 2. Complexity Tax on Every Single Interaction

Even for a simple "fix this typo" prompt, OMC runs:
1. `keyword-detector.mjs` (scans for 17+ keyword categories)
2. `skill-injector.mjs` (scans learned skills for trigger matches)
3. `pre-tool-enforcer.mjs` (injects reminders before every tool call)
4. `post-tool-verifier.mjs` (tracks stats after every tool call)
5. `project-memory-posttool.mjs` (processes `<remember>` tags)
6. `subagent-tracker.mjs` (if subagents are used)

That's 4-6 Node.js processes spawned per tool call, each parsing JSON from stdin and writing JSON to stdout. The timeouts are tight (3-5 seconds each), but the additive latency and context pollution are non-trivial.

**Why this is weak**: There's no complexity scaling. A trivial task pays the same overhead as a massive parallel refactor. The `DISABLE_OMC=1` kill switch exists, but it's all-or-nothing. There's no "light mode" that keeps persistence but drops the per-tool-call instrumentation. For simple tasks, the injected context reminders ("Mark todos in_progress BEFORE starting", "Use parallel execution for independent tasks") actively waste context tokens and can confuse the model about task complexity.

### 3. State Management Is File-System Based and Fragile

All state is stored as JSON files in `.omc/state/`:
- `ralph-state.json`, `autopilot-state.json`, `ultrawork-state.json`, etc.
- Session-scoped variants in `.omc/state/sessions/{sessionId}/`
- Legacy fallback paths for backward compatibility

There's no locking, no atomic writes, and no journaling. The `writeJsonFile` function does a bare `writeFileSync` with `JSON.stringify`. If the process crashes mid-write, the state file is corrupted.

The code also reads and writes state in multiple hooks within the same event cycle. The keyword detector writes state, the persistent-mode hook reads and writes state, and the session-start hook reads state — all using plain `existsSync` + `readFileSync` + `writeFileSync` without coordination.

**Why this is weak**: File-based state without atomicity is a known source of corruption, especially in a system designed for long-running, multi-session, parallel operation. The 2-hour staleness threshold is a band-aid for the real problem: state files that outlive their sessions due to crashes. A proper solution would use write-to-temp-then-rename for atomic writes and handle the session lifecycle more explicitly.

### 4. The 28-Agent Taxonomy Is Overcrowded

The agent catalog includes: analyst, api-reviewer, architect, build-fixer, code-reviewer, critic, debugger, deep-executor, dependency-expert, designer, executor, explore, git-master, information-architect, performance-reviewer, planner, product-analyst, product-manager, qa-tester, quality-reviewer, quality-strategist, researcher, scientist, security-reviewer, style-reviewer, test-engineer, ux-researcher, verifier, vision, writer.

Some of these have heavily overlapping mandates:
- **code-reviewer** vs **quality-reviewer** vs **style-reviewer** vs **api-reviewer** — four review agents with blurry boundaries
- **analyst** vs **product-analyst** vs **product-manager** — three product-focused agents
- **executor** vs **deep-executor** — same role at different tiers
- **quality-reviewer** vs **quality-strategist** — unclear differentiation
- **explore** vs **researcher** vs **scientist** — three investigation agents

**Why this is weak**: More agents isn't better. Each agent adds cognitive load for the orchestrator (which one do I pick?), prompt engineering maintenance burden, and potential for routing errors. When the boundaries between agents are unclear, the orchestrator either picks arbitrarily or picks wrong. The autopilot skill's Phase 4 sends to architect + security-reviewer + code-reviewer — but what about quality-reviewer, style-reviewer, api-reviewer, and performance-reviewer? Are those just ignored? The taxonomy suggests design-by-accretion rather than principled decomposition.

### 5. No Real Feedback Loop Between Agents

Agents communicate through state files and the orchestrator's context window. There's no direct inter-agent messaging (except in Team mode which uses Claude Code's native team tools). In autopilot or ralph mode, the orchestrator delegates to agents, reads their output, and decides what to do next — but agents can't signal "I found something the architect should know" or "this is blocked on the test-engineer's output."

The Team skill does have `SendMessage` for inter-agent communication, but it depends on `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`, an experimental feature flag.

**Why this is weak**: Real multi-agent systems need feedback loops. An executor discovering a security issue mid-implementation should trigger the security-reviewer, not wait until Phase 4 validation. The current architecture is strictly staged (plan -> execute -> review), which misses emergent issues that arise during execution.

### 6. "Magic Keywords" Are User-Hostile for Unfamiliar Users

Words like "efficient", "budget", "investigate", "analyze", "build me", "I want a" trigger mode activations. The word "efficient" activates ecomode. "Build me a test" activates autopilot. "Investigate this" activates analyze mode.

**Why this is weak**: These are common English words that users will type without intending to activate modes. Someone saying "I want a simple fix for this bug" would trigger autopilot. "Can you investigate why this test fails?" triggers analyze mode. The sanitization strips code/URLs but doesn't distinguish between "I want to use analyze mode" and "can you analyze this function." The comment in the keyword detector says "intent-gated" for some keywords, but the regex patterns for analyze (`/\b(?:deep\s+)?analy[sz]e\b/i`, `/\b(?:investigate|debug)\s+(?:the|this|why)\b/i`) are quite broad. False positives here are costly because they change the entire execution mode.

### 7. Ecomode Claims Are Unverifiable

The guide claims 30-50% token savings with ecomode, but the actual mechanism is model tier downgrading (opus -> sonnet, sonnet -> haiku). There's no instrumentation showing actual savings, no A/B comparison, and no way to verify the claim.

**Why this is weak**: Token costs are the primary operational concern for Claude Code users. A claimed 30-50% savings without measurement tools is marketing, not engineering. The analytics system tracks token usage but doesn't appear to compare ecomode vs. non-ecomode runs on equivalent tasks.

### 8. Legacy Mode Debt

The codebase carries significant backward-compatibility burden:
- `swarm` and `ultrapilot` are marked as legacy but still have full skills, state handling in persistent-mode, and keyword detection
- State files have both legacy paths (`.omc/state/`) and session-scoped paths (`.omc/state/sessions/{id}/`) with fallback logic throughout
- The keyword detector has a `swarmMatch` regex and dedicated handling code for a mode that's been replaced

**Why this is weak**: Every legacy path is a maintenance burden and a potential bug source. The persistent-mode hook checks 8 mode states in priority order, including modes the system recommends against using. The fallback logic between session-scoped and legacy state paths appears in every state-reading function, doubling the code surface for state management bugs.

### 9. MCP Bridge Servers Are Opaque Bundles

The three MCP servers (`mcp-server.cjs`, `codex-server.cjs`, `gemini-server.cjs`) are bundled CJS files of 800-900KB each. They're not human-readable, not debuggable, and their behavior can't be audited.

**Why this is weak**: Users install these as a Claude Code plugin, and the servers have access to the file system (the `t` server provides state management, notepad, project memory, LSP tools). If there were a supply-chain compromise in the npm package, the bundled servers could exfiltrate data and users wouldn't know. The MCP servers also bridge to external AI services (OpenAI Codex, Google Gemini), sending project code to third parties — the data flow is invisible to users.

### 10. The Pre-Tool-Enforcer Adds Noise to Every Interaction

Every single tool call gets a prefixed reminder like "Mark todos in_progress BEFORE starting" or "Launch multiple agents in parallel when tasks are independent." These reminders consume context tokens and, critically, they repeat identically on every tool call throughout a session.

**Why this is weak**: LLMs don't benefit from seeing the same instruction 50 times — once is sufficient, and repetition wastes tokens. Worse, the constant injected context creates a "boy who cried wolf" effect where genuinely important contextual information (like "you have 3 failing tests from the last iteration") gets drowned out by boilerplate reminders. The hook would be more effective if it only injected context when the situation warranted it (e.g., only remind about parallel execution when the model is about to spawn agents sequentially).

---

## Summary

| Dimension | Assessment |
|-----------|-----------|
| **Core Innovation (Persistence)** | Excellent — solves a real problem with proper safety valves |
| **Agent Prompt Quality** | Strong — structured, specific, failure-aware |
| **Architecture** | Good composition model, but overcrowded agent taxonomy |
| **Reliability** | Moderate — file-based state without atomicity is fragile |
| **Efficiency** | Mixed — model routing is smart, but per-call overhead is high |
| **Security** | Weak — opaque MCP bundles, injected context surfaces, no audit trail |
| **User Experience** | Polarized — powerful for experts, hostile for casual users (magic keywords) |
| **Maintainability** | Concerning — legacy debt, 28 agents, 41 skills, no clear deprecation path |

**Bottom line**: OMC is an ambitious and in many ways impressive system that solves real problems (persistence, multi-agent routing, cost optimization). Its core persistence engine is well-designed. But it suffers from feature accretion — 28 agents, 41 skills, 7+ orchestration modes, 17+ magic keywords — without corresponding investment in pruning, simplification, or measurement. The framework would benefit from: consolidating the agent taxonomy to ~12-15 distinct roles, removing legacy modes entirely, adding atomic state writes, making the pre-tool-enforcer conditional rather than constant, and providing real instrumentation for ecomode savings claims.
