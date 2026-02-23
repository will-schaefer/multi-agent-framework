# Suggested Commands

As this is a research-based documentation repository, the most common commands involve file manipulation, search, and document management.

## Document Creation & Management
- `touch new-analysis.md`: Create a new analysis file.
- `mv old-name.md new-name.md`: Rename a document (ensure `lowercase-kebab-case`).
- `rm obsolete-doc.md`: Remove an outdated analysis.

## Content Discovery
- `grep -r "keyword" .`: Search for specific topics across all reports.
- `ls -R`: List all research files and directories.
- `find . -name "*.md"`: Find all Markdown documents.

## Gemini CLI Integration
- `/mcp list`: Verify active MCP servers (Tavily, Sequential Thinking, etc.).
- `/mcp use <server> <tool>`: Invoke a specific research tool.

## Specialized Scripts
- `python squad_health_check.py`: Run the health check script for agent squads (if applicable).
