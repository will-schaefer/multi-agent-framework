# Testing Patterns

## Overview
The project currently functions as a **research and analysis knowledge base** and does not contain a formal source code build system or automated test suite.

## Testing Strategy
- **Manual Validation**: Analysis reports and curated lists are verified through manual review and cross-referencing.
- **Script Verification**: Utility scripts (e.g., `squad_health_check.py`) are tested manually in the execution environment using CLI flags (e.g., `--create`).
- **Research Accuracy**: Deep dives and reports (e.g., `mcp-servers-research-quality-report.md`) are validated against live documentation and external benchmarks.

## Frameworks & Tools
- **CLI Validation**: The Gemini CLI environment is used to run and verify utility operations.
- **MCP Integration**: Reasoning and search operations are validated through the outputs of Sequential Thinking and Tavily MCP servers.

## Mocking & Coverage
- **Mocking**: No formal mocking framework (e.g., `unittest.mock` or `pytest-mock`) is currently in use.
- **Coverage**: Coverage metrics are not applicable to the current Markdown-centric codebase.

## Future Testing Patterns (Planned Integration)
The "Integration Plan: SuperGemini + Gemini Kit" outlines the following for future implementation:
- **Security Squad**: `security-auditor` and `dependency-expert` will use tools like Semgrep and IvyCheck.
- **Review Phase**: A formal `/review` step in the Compound Loop will validate changes against critical patterns and security hooks.
- **Validation Gates**: The "Brain & Hands" model includes a "Verified Code" goal, implying the introduction of automated tests (e.g., `pytest` for Python components) as the framework matures.
