# Architecture: Knowledge Base & Research Ledger

## Pattern
The project follows a **Distributed Knowledge Repository** pattern, acting as a research ledger for the Model Context Protocol (MCP) and multi-agent systems ecosystem. It is designed for modularity, allowing individual framework analyses to be added without disrupting the overall synthesis.

## Layers

### 1. Governance & Meta Layer
Located primarily in `.planning/` and root configuration files (`CLAUDE.md`, `GEMINI.md`).
- **Purpose**: Defines the operational standards, naming conventions, and architectural principles for the repository.
- **Components**: `CONVENTIONS.md`, `STACK.md`, `ARCHITECTURE.md`.

### 2. Strategic Synthesis Layer
Located in the root directory.
- **Purpose**: Aggregates data from individual research artifacts into high-level strategic insights and indices.
- **Components**: `CLAUDE.md`, `LEADERBOARD.md`, `AI-analysis-framework.md`, `master-curated-lists.md`, `INTEGRATION_PLAN.md`.

### 3. Business & Analytical Operations Layer
Located in the root directory.
- **Purpose**: Contains specialized reports applying standard business and analytical frameworks to the AI agent ecosystem.
- **Components**: `Break_Even_Analysis_Report.md`, `Cost_Benefit_Analysis_Report.md`, `DFD_Analysis_Report.md`, `Gap_Analysis_Report.md`, `Pareto_Analysis_Report.md`, `Tokenomics_Analysis_Report.md`.

### 4. Deep Research Layer
Located in `claudedocs/` and `repo-analysis/`.
- **Purpose**: Contains atomic, detailed technical reviews and deep-dives into specific frameworks, memory systems, or MCP servers.
- **Components**: `repo-analysis/gastown-framework-analysis.md`, `claudedocs/deep-dive-mcp-servers.md`, `deep-dive-memory-systems.md`.

### 5. Evaluation & Benchmarking Layer
Located in `scorecards/` and `quality-rankings.md`.
- **Purpose**: Provides standardized metrics and comparative rankings for frameworks and agent capabilities.
- **Components**: `scorecards/get-shit-done.md`, `quality-rankings.md`, `top-20-agent-skills-consensus.md`.

### 6. Historical & Legacy Layer
Located in `gemini-kit-archive/`.
- **Purpose**: Preserves earlier organizational structures, overview documents, and squad-based development patterns.
- **Components**: `gemini-kit-archive/squads/`, `gemini-kit-archive/multi-agent-framework/`.

## Data Flow
The knowledge base operates through a continuous cycle of discovery and synthesis, optimized by the **Compound System**:
1. **Discovery (Explore)**: Raw data is gathered via research agents (Tavily, Playwright) and external framework documentation (Context7).
2. **Analysis (Plan & Work)**: Findings are documented as atomic reports, applying frameworks like DFD or FMEA.
3. **Verification (Review)**: Reports are validated against project conventions and architectural standards.
4. **Synthesis (Compound)**: Atomic insights are aggregated into strategic documents (Leaderboards, Master Lists) in the root directory.

## Abstractions
- **Scorecards**: Abstract evaluation frameworks for objective benchmarking.
- **Analysis Methodology**: Standardized approaches for role decomposition and trace audits (defined in `AI-analysis-framework.md`).
- **Squad Personas**: Reusable agent role definitions (found in `gemini-kit-archive/squads/`).
- **Compound Loop**: The core iterative workflow for knowledge accretion.

## Entry Points
- **CLAUDE.md**: The primary operational index and technical guide.
- **LEADERBOARD.md**: The "at-a-glance" summary of the most effective frameworks and tools.
- **ARCHITECTURE.md**: This document, defining the system structure.
- **.planning/codebase/STACK.md**: Definition of the project's technical foundation and dependencies.
