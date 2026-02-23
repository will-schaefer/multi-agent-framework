# 🔍 Researcher Squad

**Mission:** Context gathering, RAG, and "Inbound Logistics."
**Primary Agent:** `researcher` (from Gemini Kit)
**Tools:** Exa, Playwright, Context7

---

## 📋 Squad Manifesto

The Researcher Squad ensures the Architect and Builder squads never hallucinate. They provide the "Raw Material" (Truth) for the rest of the system.

### Core Responsibilities
1.  **Deep Search:** Using Exa/Tavily to find high-quality documentation and libraries.
2.  **Documentation Scraping:** Using Playwright/Firecrawl to turn HTML docs into Markdown for the Context Window.
3.  **Synthesis:** summarizing complex topics into "Executive Briefs" for the Architect.
4.  **Trend Monitoring:** Watching for new framework updates (e.g., "New feature in Next.js 15").

### Workflow
1.  **Receive Question:** "How do I implement auth with Supabase?"
2.  **Search:** Use `exa` to find the official docs.
3.  **Scrape:** Use `playwright` to read the integration guides.
4.  **Synthesize:** Create a `CONTEXT.md` file.
5.  **Handoff:** Pass the context to the Architect Squad.

---

## 🛠️ Tool Configuration

This squad relies on the following MCP servers:
- `exa`: For semantic web search.
- `playwright`: For browsing and scraping.
- `context7`: For querying pre-indexed documentation.
- `kit-agents`: Access to `scout` and `analyst`.

## 🚀 Activation

To activate this squad context:
```bash
gemini @squads/researcher
```
