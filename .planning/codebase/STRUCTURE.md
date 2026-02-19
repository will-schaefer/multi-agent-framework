# Directory Structure: Multi-Agent Research Framework

## Overview
This project is organized as a **research and analysis knowledge base**. The structure reflects a documentation-first approach, separating meta-governance from raw analytical data.

## Directory Layout

### .planning/ (Governance)
- **codebase/**: Core architectural documentation (`ARCHITECTURE.md`, `STRUCTURE.md`, `STACK.md`).
- **conventions/**: Project-specific standards and guidelines (`CONVENTIONS.md`).
- **integrations/**: Mappings of external tool and API connections (`INTEGRATIONS.md`).

### claudedocs/ (Deep Dives)
- Contains comprehensive reports and technical deep-dives into major agentic components, skills, and MCP servers.

### repo-analysis/ (Framework Reviews)
- The primary repository for individual framework evaluations (OMC, Atomic Agents, claude-flow, Gastown).

### scorecards/ (Benchmarks)
- Standardized performance and quality evaluation files.

### gemini-kit-archive/ (Legacy)
- **multi-agent-framework/**: Earlier overview documents.
- **squads/**: Reusable agent role definitions organized by specialty (architect, builder, ops, researcher, security).

### .serena/ & .memsearch/ (Tooling)
- Internal directories for Serena's semantic tool state, memories, and indexing data.

### Root Directory (Synthesis, Operations & Series)
- **Synthesis**: `CLAUDE.md`, `LEADERBOARD.md`, `INTEGRATION_PLAN.md`.
- **Operational Reports**: `Break_Even_Analysis_Report.md`, `Cost_Benefit_Analysis_Report.md`, `Gap_Analysis_Report.md`, etc.
- **Series Analysis**: `agent-1-mcp-official.md` to `agent-6-multi-agent-b.md`.
- **Topic Deep Dives**: `deep-dive-memory-systems.md`, `orchestration-master-analysis.md`.

## Key Locations

| Location | Purpose |
| :--- | :--- |
| `CLAUDE.md` | Primary operational guide and index. |
| `LEADERBOARD.md` | Summary of top-performing tools and frameworks. |
| `INTEGRATION_PLAN.md` | Strategic roadmap for ecosystem integration. |
| `AI-analysis-framework.md` | Standard methodology for analyzing agentic systems. |
| `repo-analysis/` | Target location for new framework-specific research. |
| `claudedocs/` | Target location for deep-dives into ecosystem components. |

## Naming Conventions

### Research & Analysis Documents
- **Format**: `lowercase-kebab-case.md`
- **Example**: `mcp-ecosystem-survey.md`, `deep-dive-memory-systems.md`

### Specialized Reports
- **Format**: `Title_Case_Analysis_Report.md` (Note: existing files use this for business frameworks)
- **Example**: `Break_Even_Analysis_Report.md`

### Utility Scripts
- **Format**: `snake_case.py`
- **Example**: `squad_health_check.py`

### Directories
- **Format**: `lowercase-kebab-case` or `dot-prefixed` (for configuration folders).
- **Example**: `repo-analysis`, `.planning`.

### Memory Files
- **Format**: `snake_case.md`
- **Location**: `.serena/memories/`
- **Example**: `style_and_conventions.md`, `project_purpose.md`
