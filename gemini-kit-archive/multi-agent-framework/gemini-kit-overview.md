# Gemini-Kit: AI Engineering Team Overview

Gemini-Kit is a comprehensive extension that transforms the Gemini CLI into a "Super Engineer Team" by integrating specialized AI agents, skill modules, and automated workflows.

## 🤖 AI Agents
Specialized personas defined in `agents/` for different phases of the software development lifecycle:

| Agent | Focus Area |
| :--- | :--- |
| **Planner** | Creates detailed implementation plans and architectural designs. |
| **Scout** | Explores and maps out the codebase to understand existing patterns. |
| **Coder** | Writes clean, efficient, and idiomatic code following project standards. |
| **Tester** | Develops and executes test suites (unit, integration, E2E). |
| **Reviewer** | Performs multi-perspective code reviews (security, performance, style). |
| **Debugger** | Analyzes stack traces and identifies root causes for bugs. |
| **Fullstack Developer** | Bridges frontend and backend implementation tasks. |
| **Security Auditor** | Scans for vulnerabilities and ensures compliance with security best practices. |
| **DevOps Engineer** | Manages CI/CD pipelines, infrastructure, and deployment processes. |
| **Database Admin** | Handles schema design, migrations, and query optimization. |
| **Orchestrator** | Coordinates multi-step tasks between different sub-agents. |
| **Product Owner** | Manages requirements, specifications, and project scope. |
| **UI/UX Designer** | Focuses on accessibility, performance, and modern interface design. |
| **Mobile Developer** | Specialized in Flutter, React Native, or native mobile development. |

## 🛠️ Skill Modules
Modular units of expertise in `skills/` that provide agents with specific "how-to" knowledge:

- **session-resume**: Restores context and state from previous sessions.
- **file-todos**: Manages task tracking directly within the filesystem.
- **compound-docs**: Handles the "Compound Loop" logic for documenting solved problems.
- **testing**: Provides unified patterns for Vitest, Jest, and Playwright.
- **code-review**: Includes checklists for architecture, performance, and security passes.
- **debug**: Provides structured reproduction and root cause analysis workflows.
- **api-design**: Standards for REST/GraphQL interface development.
- **Framework-specific**: (React, Next.js, Tailwind, Docker, Supabase) Specialized patterns and best practices.

## ⚓ Lifecycle Hooks
Automated actions in `hooks/` triggered during CLI operations:

- **session-start / session-end**: Manages state persistence, checkpointing, and cleanup.
- **before-tool / after-tool**: Intercepts tool calls for validation, logging, or security scanning (e.g., secret detection).
- **scout-block**: Prevents agents from accessing restricted or irrelevant directories during exploration.
- **Notifications**: Integration hooks for Discord/Telegram for remote status updates.

## 📜 Primary Commands
User-facing commands in `commands/` to orchestrate the team:

- **/plan**: Initiate the planning phase for a new feature or fix.
- **/work**: Execute the implementation based on the current plan.
- **/scout**: Perform a deep dive into the project structure and patterns.
- **/review**: Submit changes for an automated multi-perspective code review.
- **/compound**: Document the solution and save it to the persistent knowledge base.
- **/cook**: Execute a complete "recipe" (end-to-end workflow) for a specific task.
- **/status**: View the current health dashboard and team progress.
- **/kit-setup**: Configure project-specific kit settings and agents.

## 🧬 The "Compound Loop"
The core philosophy of Gemini-Kit is that **each unit of work should make the next one easier**. By storing "solutions," "patterns," and "decisions" in a structured directory (`docs/`), the agents automatically reference past successes and failures to accelerate future development.
