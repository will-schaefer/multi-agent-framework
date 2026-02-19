# External Integrations

## External APIs
- **Tavily AI API**: Powering the Tavily MCP server for web search, crawling, and deep research.
- **Model Context Protocol (MCP)**: Providing standardized access to external tools and services.

## Databases
- **File-based State**: The repository primarily uses the local filesystem and Markdown files for state and knowledge persistence.
- **Vector Storage (Analyzed)**: The knowledge base analyzes frameworks using SQLite and HNSW vectors (e.g., `claude-flow`), though the base repo does not implement them.

## Auth Providers
- **OAuth 2.0 / API Keys**: Managed via `.claude/settings.local.json` for MCP server authentication (e.g., Tavily, Sentry, HubSpot).

## MCP Servers (Primary Tooling)
- **Tavily MCP**: Web search and research extraction.
- **Sequential Thinking MCP**: Multi-step reasoning and problem solving.
- **Playwright MCP**: Browser automation, web scraping, and accessibility testing.

## Framework Integrations (Analyzed)
- **Oh-My-ClaudeCode (OMC)**: Persistence engine and agent taxonomy.
- **Atomic Agents**: Pydantic-based schema-first agent pipelines.
- **claude-flow**: Swarm orchestration and neural routing.
- **Gas Town**: Git-backed crash recovery and persistent agent identity.
