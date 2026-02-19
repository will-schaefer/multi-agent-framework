# Coding Conventions

## Overview
This project is primarily a **research and analysis knowledge base**. Coding conventions apply to analysis documents (Markdown) and utility scripts (Python).

## Document Conventions (Markdown)
- **File Naming**: Use `lowercase-kebab-case.md` for all research and analysis files.
- **Header Structure**: Standard hierarchical Markdown (`#`, `##`, `###`).
- **Formatting**:
    - Use Markdown tables for structured comparisons and feature breakdowns.
    - Use bulleted lists for capability mapping and feature lists.
    - Use bold text for key terms and emphasis.
- **Organization**:
    - Strategic reports: `geminidocs/analysis/` (planned) or root.
    - Framework analyses: `repo-analysis/`.
    - Squad-specific content: `squads/` or `gemini-kit-archive/squads/`.
- **Linking**: Use relative paths for cross-document references.

## Scripting Conventions (Python)
- **Style**: Follows standard Python (PEP 8) style.
- **Naming**:
    - Variables/Functions: `snake_case`.
    - Files: `snake_case.py`.
- **Patterns**:
    - Use `if __name__ == "__main__":` blocks for entry points.
    - Use `try-except` blocks for OS-level operations (e.g., directory creation).
- **Dependencies**: Standard library (`os`, `sys`) preferred for simple utility scripts.

## Error Handling
- **Utility Scripts**: Simple `print` statements for status (✅/❌) and error reporting via `OSError`.
- **Automation**: Managed through Gemini CLI tools and MCP servers (Sequential Thinking for reasoning, Filesystem for edits).

## Planned Workflow: "Compound" System
Future development will follow the Gemini Kit's Compound System:
1. **Explore**: Gathers context.
2. **Plan**: Decomposes tasks into steps.
3. **Work**: Executes generation/coding.
4. **Review**: Validates against patterns/security.
5. **Compound**: Merges into the Knowledge Base.
