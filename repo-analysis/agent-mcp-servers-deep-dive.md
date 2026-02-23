# Agent-Focused MCP Servers: Deep-Dive Analysis

> Six MCP servers selected for agentic workflows — code execution, temporal memory, semantic search, web scraping, library docs, and cloud browser automation. Excludes common servers (GitHub, Playwright, Tavily, Sequential Thinking) already covered elsewhere.
>
> Analysis based on GitHub repos, official docs, and primary sources as of Feb 2026.

---

## At a Glance

| # | Server | Category | Stars | Core Differentiator |
|--:|--------|----------|------:|---------------------|
| 1 | [Graphiti](#1-graphiti--temporal-knowledge-graph) | Memory | ~20,000 | Only temporal knowledge graph — tracks *when* facts were valid, not just what they are |
| 2 | [Context7](#2-context7--library-documentation-injection) | Information | ~46,100 | Injects version-specific library docs into LLM context; eliminates hallucinated APIs |
| 3 | [Browserbase](#3-browserbase--cloud-browser-automation) | Interaction | ~3,100 (MCP); 21,000 (Stagehand) | Cloud browser with built-in stealth, session persistence, and CAPTCHA solving |
| 4 | [Exa](#4-exa--semantic-web-search) | Information | ~3,800 | Neural embedding search (not keyword); semantic `find_similar`, dedicated company/people indices |
| 5 | [Firecrawl](#5-firecrawl--llm-optimized-web-scraping) | Information | ~5,400 | LLM-ready markdown conversion + autonomous FIRE-1 Agent for multi-step web research |
| 6 | [E2B](#6-e2b--sandboxed-code-execution) | Execution | ~373 (MCP); 10,800 (platform) | Firecracker microVM sandboxed execution with session persistence and 200+ MCP tool catalog |

### Agentic Stack Coverage

```
┌──────────────────────────────────────────────────────────────┐
│  LAYER            │  SERVER           │  ROLE                │
├──────────────────────────────────────────────────────────────┤
│  Memory           │  Graphiti         │  Temporal graph      │
│  Information      │  Context7         │  Library docs        │
│  Information      │  Exa              │  Semantic search     │
│  Information      │  Firecrawl        │  Web ingestion       │
│  Interaction      │  Browserbase      │  Cloud browser       │
│  Execution        │  E2B              │  Code sandbox        │
└──────────────────────────────────────────────────────────────┘
```

---

## 1. Graphiti — Temporal Knowledge Graph

**Repo:** [getzep/graphiti](https://github.com/getzep/graphiti) · 20,000 stars · 2,300 forks · v0.28.1 · Python (99%)
**MCP Server:** v1.0 (production) · 48 contributors · 191 releases · hundreds of thousands of weekly MCP users
**Leaderboard:** #1 memory system (8.95/10) in the companion Memory Systems Leaderboard

### What It Does

Graphiti is a **temporal knowledge graph** that stores facts about entities and relationships with a four-timestamp model tracking *when facts were valid* in addition to *when they were recorded*. Unlike vector memory systems that store text chunks, Graphiti builds a structured graph of entities (nodes) connected by typed relationships (edges) — each edge carrying:

```
Edge(
  source: "Alice",  target: "Company X",  relationship: "works_at",
  t_created:  2025-01-15  # when extracted
  t_expired:  null        # when marked outdated (by Graphiti)
  t_valid:    2024-06-01  # when relationship actually began
  t_invalid:  null        # when relationship actually ended
)
```

When Alice later says she works at Company Y, Graphiti doesn't overwrite — it sets `t_invalid` on the old edge and creates a new one. The complete employment history is preserved and queryable.

### MCP Tools Exposed (9)

| Tool | Description |
|------|-------------|
| `add_episode` | Ingest text/JSON/messages; auto-extracts entities and relationships |
| `search_nodes` | Hybrid semantic + BM25 + graph search over entity nodes |
| `search_facts` | Hybrid search over edges (relationships between entities) |
| `get_episodes` | Retrieve recent episodes for a group |
| `get_entity_edge` | Retrieve a specific edge by UUID |
| `delete_entity_edge` | Remove a specific relationship |
| `delete_episode` | Remove an episode and cascade-delete associated data |
| `clear_graph` | Wipe and rebuild (dangerous) |
| `get_status` | Health check for server and DB connection |

### Why It's Valuable for Agents

**Problem solved:** All other memory systems lose temporal context. Vector DBs can't answer "what did the user *used to* prefer?" Mem0 overwrites facts. JSONL stores are append-only. Graphiti tracks change over time, enabling:

- **Preference evolution tracking:** "User changed budget from $2k to $5k on Feb 10 after seeing enterprise demo" — vector DB stores only current state; Graphiti stores the history and the trigger.
- **Multi-session continuity:** Enterprise CRM agents can track a 6-month sales cycle across hundreds of turns with full temporal reasoning.
- **Contradiction resolution:** When two statements conflict, Graphiti invalidates the old fact rather than discarding it — both exist for audit and learning.
- **Complex relationship queries:** "Find all customers who work at companies that are competitors of our existing clients" — requires graph traversal that flat memory cannot support.

**Performance benchmarks** (Zep academic paper):
- Single-session preference tasks: 53.3% vs baseline 30% (+77.7%)
- Temporal reasoning: 54.1% vs baseline 36.5% (+48.2%)

**Entity deduplication efficiency:** Entropy-gated fuzzy matching → MinHash/LSH → LLM fallback reduces token cost ~70% vs pure-LLM dedup. High-entropy names (e.g., "Alexandra Johannson-O'Brien") resolved deterministically via Jaccard similarity ≥ 0.9; low-entropy names ("Bob") skip heuristics entirely and go to LLM.

### Transport & Auth

- **stdio** (default): OS-level process isolation; for Claude Desktop, Cursor, local agents
- **HTTP** (optional): `http://localhost:8000/mcp/`; supports Bearer tokens, API keys, OAuth 2.1 (March 2025 spec)
- **Auth:** Environment-injected DB credentials; for production HTTP, layer behind Nginx/TLS + OAuth provider

### Graph Backends

| Backend | Default | Setup | Use Case |
|---------|---------|-------|----------|
| FalkorDB | Yes | Single Docker container | Dev, small-scale |
| Neo4j | Alt | Native graph DB | Production, 1M+ entities |
| Kuzu | Supported | Embedded | Lightweight, no server |
| Amazon Neptune | Supported | AWS managed | Enterprise cloud-native |

> **Known Issue:** Official Docker image (`zepai/graphiti:latest`) does not support FalkorDB despite docs claiming it does — only Neo4j works in the image. For FalkorDB, run the Python standalone server.

### Install

```bash
# Docker (Neo4j)
docker compose -f docker/docker-compose-neo4j.yml up -d

# Standalone Python server
cd mcp_server && uv sync && uv run graphiti_mcp_server.py

# Claude Desktop / Cursor config
{
  "mcpServers": {
    "graphiti": {
      "command": "uv",
      "args": ["run", "graphiti_mcp_server.py"],
      "env": {
        "OPENAI_API_KEY": "sk-...",
        "NEO4J_URI": "bolt://localhost:7687",
        "NEO4J_USER": "neo4j",
        "NEO4J_PASSWORD": "password"
      }
    }
  }
}
```

### Strengths & Weaknesses

**Strengths:**
- Only system with true bi-temporal data model
- Hybrid dedup cuts token costs ~70% vs pure-LLM approach
- MCP Server v1.0 production-ready, backed by Zep (Series A)
- 4 graph backends — scale from dev laptop to AWS Neptune
- Incremental updates; no batch recomputation
- LangGraph integration documented and tested

**Weaknesses:**
- Operational complexity: requires graph DB (Neo4j or FalkorDB) running alongside
- No native LangChain integration; requires custom wrapper
- LangGraph async conflicts require subprocess isolation pattern
- Initial graph construction burns tokens (entity extraction per episode)
- Single-instance; no horizontal scaling in v0.28
- FalkorDB broken in official Docker image

---

## 2. Context7 — Library Documentation Injection

**Repo:** [upstash/context7](https://github.com/upstash/context7) · 46,100 stars · 2,200 forks · `@upstash/context7-mcp` v2.1.1
**Maintainer:** Upstash · Latest release: Feb 18, 2026 · npm + remote HTTP endpoint

### What It Does

Context7 is a **documentation injection layer** that intercepts AI coding workflows to replace hallucinated API calls with real, version-specific library documentation. When a Claude agent is about to generate code using Next.js 15, it first calls Context7 to retrieve the actual current API — not the v13 patterns embedded in training data.

**5-stage processing pipeline:**
1. **Crawl** — Daily crawl of 9,000+ library docs sites
2. **Enrichment** — LLM-generated metadata: "what does this do", "when to use it", "why"
3. **Vectorization** — Upstash Vector with multi-model embeddings (UAE-Large-V1 at 1024d, BGE-M3 at 8192 sequence, MiniLM for speed)
4. **Ranking** — Proprietary algorithm beyond vector similarity; considers code quality, format, init guidance
5. **Caching** — Upstash Redis for sub-100ms cached retrieval

### MCP Tools Exposed (2)

| Tool | Parameters | Description |
|------|-----------|-------------|
| `resolve-library-id` | `libraryName`, `query` | Converts library name → Context7 ID (e.g., `/vercel/next.js/v15.0.0`) with trust scores |
| `get-library-docs` | `context7CompatibleLibraryID`, `topic?`, `tokens?` | Fetches ranked, relevant doc chunks for the exact library version |

**Workflow:** Agent calls `resolve-library-id` → receives library ID → calls `get-library-docs` → injects 5k tokens of relevant, ranked documentation into context → generates code using current APIs.

### Why It's Valuable for Agents

**Problem solved:** LLMs trained on outdated data hallucinate APIs that no longer exist. Context7 solves three compound problems simultaneously:

1. **Hallucinated APIs:** Methods that were renamed, removed, or changed between versions get caught before generation.
2. **Context window management:** Naive documentation search returns megabytes; Context7's proprietary ranker returns 5-10 most relevant snippets (5k tokens default). That's 60-70% fewer tokens than dumping raw docs.
3. **Version specificity:** Generic search returns mixed-version results. Context7 targets exact version — Next.js 15 routing vs. Next.js 14 routing are different APIs.

**ROI calculation:** 1 hallucinated API fix saves ~10 min debugging. At 5 preventions/day/developer × 250 workdays, Context7 ($10/month) has a 200x ROI.

**Update frequency:** 10-15 day auto-sync cycle. Libraries tracked by git commit hash (repos) or package version number (NPM, PyPI, Maven). Manual refresh available for urgent updates.

### Transport & Auth

| Mode | Endpoint | Latency | Auth |
|------|----------|---------|------|
| Remote HTTP | `https://mcp.context7.com/mcp` | 50–200ms | API key or OAuth |
| Local stdio | `npx -y @upstash/context7-mcp` | <50ms | API key via `--api-key` flag |

### Pricing

| Tier | Price | Requests/Month |
|------|-------|----------------|
| Free | $0 | 500 (down 92% from 6,000 in Jan 2026) |
| Pro | $10/mo | Higher (unlisted) |
| Pro Team | $7/mo per member | Higher |
| Enterprise | Custom | 5,000/seat + $10/1k overage |

> **Note:** The Jan 2026 free tier cut from 6,000 → 500 requests/month (92% reduction) effectively moved Context7 from "free for individuals" to "paid required for regular use."

### Install

```bash
# Local stdio
npx -y @upstash/context7-mcp --api-key YOUR_API_KEY

# Claude Code (remote)
claude mcp add --transport http context7 https://mcp.context7.com/mcp

# Claude Desktop config
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"],
      "env": { "CONTEXT7_API_KEY": "your_key_here" }
    }
  }
}
```

### Strengths & Weaknesses

**Strengths:**
- 46k stars — strongest adoption signal of any server in this analysis
- Sub-100ms cached retrieval; negligible latency cost
- Proprietary ranking returns only the most relevant snippets
- 9,000+ library index (JS/TS, Python, backend, cloud frameworks)
- Zero setup for remote mode — just add API key

**Weaknesses:**
- Free tier slashed 92% in Jan 2026 — now paid-required for meaningful use
- 10-15 day sync delay means newest APIs may not appear for 2 weeks
- Niche/private packages not indexed
- `resolve-library-id` occasionally mismatches similar names (e.g., "material" → wrong library)
- No offline/private-repo support

---

## 3. Browserbase — Cloud Browser Automation

**Repo:** [browserbase/mcp-server-browserbase](https://github.com/browserbase/mcp-server-browserbase) · 3,100 stars · 339 forks
**Underlying Framework:** [Stagehand](https://github.com/browserbase/stagehand) v3 · 21,000 stars · Apache 2.0
**Status:** Production-ready, actively maintained · Stagehand v3 released Feb 4, 2026

### What It Does

Browserbase is a **managed cloud browser** with an AI-native automation layer (Stagehand v3). Where local Playwright requires brittle CSS selectors and gets immediately blocked by bot-detection, Browserbase exposes natural language browser actions via MCP, runs in the cloud with residential proxies, solves CAPTCHAs automatically, and persists browser sessions (including auth state) across agent turns via its Contexts API.

**Stagehand v3 primitives:**
- `act(instruction)` — natural language browser actions ("click the login button")
- `extract(instruction, schema)` — Zod-validated structured data extraction from page
- `observe(instruction)` — identify actionable elements without executing
- `agent(config)` — multi-step autonomous browser orchestration

### MCP Tools Exposed (8)

| Tool | Description |
|------|-------------|
| `browserbase_session_create` | Create/reuse a cloud browser session |
| `browserbase_session_close` | Close session and cleanup |
| `browserbase_stagehand_navigate` | Navigate to a URL |
| `browserbase_stagehand_act` | Execute a natural language browser action |
| `browserbase_stagehand_extract` | Extract structured data from current page |
| `browserbase_stagehand_observe` | Find actionable elements on page |
| `browserbase_screenshot` | Capture PNG screenshot (Base64) |
| `browserbase_stagehand_get_url` | Get current URL |

### Why It's Valuable for Agents

**Problem solved:** Local Playwright (or the standard Playwright MCP) is brittle and blocked. Browserbase provides:

1. **Stealth that works:** Advanced Stealth mode (Scale plan) uses a custom Chromium build that mimics human signals. Browserbase Identity (beta) — official Cloudflare Signed Agents partnership — provides cryptographic proof of legitimate agent status to opt-in sites.

2. **Session persistence across turns:** The Contexts API stores cookies, session storage, cache, and auth tokens *indefinitely*. An agent can log into LinkedIn in turn 1 and return to that session 72 hours later without re-auth. Vector memory stores the *fact* of login; Browserbase stores the *session state*.

3. **Production scale:** 250+ concurrent sessions (Scale plan) vs. local machine limits. Session replay, performance metrics, and SOC2 compliance for enterprise.

### Browserbase vs. Local Playwright

| Aspect | Browserbase | Local Playwright MCP |
|--------|------------|----------------------|
| Bot detection | Advanced Stealth + residential proxies | Immediately detected |
| CAPTCHA | Auto-solved | Manual/3rd-party |
| Session persistence | Contexts API (indefinite) | Manual cache |
| Concurrency | 250+ (Scale) | Machine-limited |
| Observability | Session replay, logs, metrics | console.log |
| Cost | $20-99+/mo | Free |
| Best for | Production, bot-protected, persistent | Dev/test, open sites |

### Transport & Auth

| Transport | Method |
|-----------|--------|
| stdio (default) | `npx @browserbasehq/mcp-server-browserbase` in Claude config |
| Remote HTTP | Via Smithery.ai hosted endpoint |

**Required credentials:**
- `BROWSERBASE_API_KEY` — from browserbase.com dashboard (free signup)
- `BROWSERBASE_PROJECT_ID` — created in dashboard
- `GEMINI_API_KEY` — default LLM for Stagehand (free via Google AI Studio); or use `--modelName` / `--modelApiKey` for Claude/GPT

### Pricing

| Plan | Price | Browser Hours | Concurrency | Session Max | Notable |
|------|-------|---------------|-------------|-------------|---------|
| Free | $0 | 1/mo | 1 | 15 min | Basic stealth only |
| Developer | $20/mo | 100 | 25 | 6 hrs | Auto-CAPTCHA, 1GB proxy |
| Startup | $99/mo | 500 | 100 | 6 hrs | Priority support |
| Scale | Custom | Flexible | 250+ | 6+ hrs | Advanced Stealth, Browserbase Identity |

Overage: $0.10-0.12/browser-hour after plan allowance.

### Install

```bash
# NPM (simplest)
{
  "mcpServers": {
    "browserbase": {
      "command": "npx",
      "args": ["@browserbasehq/mcp-server-browserbase"],
      "env": {
        "BROWSERBASE_API_KEY": "<key>",
        "BROWSERBASE_PROJECT_ID": "<project>",
        "GEMINI_API_KEY": "<gemini-key>"
      }
    }
  }
}

# With stealth + proxies (Scale plan, local only)
"args": ["@browserbasehq/mcp-server-browserbase", "--proxies", "--advancedStealth"]

# Reuse existing session context
"args": ["@browserbasehq/mcp-server-browserbase", "--contextId", "<context-id>"]
```

### Strengths & Weaknesses

**Strengths:**
- Session persistence (Contexts API) is architecturally unique — no competitor offers auth state reuse across agent turns
- Stagehand v3 natural language actions eliminate selector brittleness
- Built-in CAPTCHA solving, residential proxies, stealth — no external services
- Session replay and observability built in
- 21k-star Stagehand ecosystem provides strong tooling
- No CC required for free tier

**Weaknesses:**
- Advanced Stealth gated to Scale plan (custom pricing) — not accessible to individuals or small teams
- Browserbase Identity (beta, Scale only) — limited to Cloudflare partner sites
- CLI flags (--proxies, --advancedStealth) work locally only; remote Smithery URL uses defaults
- Model inference costs separate (Claude/GPT not included in Browserbase pricing)
- Data retention only 7 days on Free/Developer plans

---

## 4. Exa — Semantic Web Search

**Repo:** [exa-labs/exa-mcp-server](https://github.com/exa-labs/exa-mcp-server) · 3,800 stars · 291 forks
**Language:** TypeScript · MIT License · 19 contributors · active (248 commits on main)

### What It Does

Exa is a **neural embedding search engine** that treats web search as a semantic similarity problem rather than a keyword matching problem. Where Google (and Tavily) build inverted keyword indices, Exa trains neural models to embed every indexed document into a high-dimensional vector — then finds documents semantically similar to what an LLM would want to read next.

**Core mechanism — "next-link prediction":** Instead of asking "which documents contain these keywords?", Exa asks "which documents would an LLM naturally link to from this context?" This allows semantic queries like "papers about efficient attention mechanisms" to find "FlashAttention: Fast Memory-Efficient Attention with IO-Awareness" without the words "efficient" or "attention" appearing together in the title.

**Benchmark performance:**
- WebWalker multi-hop accuracy: Exa 81% vs. Tavily 71%
- p95 latency: Exa 1.4–1.7s vs. Tavily 3.8–4.5s (2-3x faster)

### MCP Tools Exposed (8)

**Enabled by default (3):**

| Tool | Description |
|------|-------------|
| `web_search_exa` | General semantic web search |
| `get_code_context_exa` | Code-specific search across GitHub, Stack Overflow, technical docs |
| `company_research_exa` | Business intelligence: company profiles, news, competitive analysis |

**Optional tools (5) — enable via `tools` parameter:**

| Tool | Description |
|------|-------------|
| `web_search_advanced_exa` | Full-control search with domain filters, date ranges, categories (company/news/research paper/tweet/financial report/people) |
| `crawling_exa` | Full-page content extraction from a known URL |
| `people_search_exa` | Find people and professional profiles (1B+ LinkedIn profiles indexed) |
| `deep_researcher_start` | Spawn async multi-step research agent — decomposes query, parallel searches, synthesizes markdown report |
| `deep_researcher_check` | Poll research agent status and retrieve results |

### Why It's Valuable for Agents

**What Exa does that Tavily cannot:**

1. **`find_similar` (via SDK/advanced):** Feed it one relevant URL → get N semantically similar documents ranked by embedding distance. Critical for literature reviews, competitive landscape mapping, and content clustering. Tavily has no equivalent.

2. **Dedicated company index:** `company_research_exa` with `category: "company"` returns structured metadata — funding round, headcount, location, industry — not raw search results. LinkedIn-sourced with structured extraction.

3. **People search:** `people_search_exa` searches 1B+ LinkedIn profiles and professional pages. No other search MCP offers this.

4. **Research paper index:** `web_search_advanced_exa` with `category: "research paper"` hits arXiv, OpenReview, PubMed with date filtering and semantic ranking. Better coverage for niche academic queries than Tavily's general web search.

5. **Async deep research:** `deep_researcher_start` spawns an autonomous multi-step research agent — the semantic equivalent of having an analyst run a 20-source literature review. Returns a structured markdown report with citations.

**Exa vs. Tavily:**

| Aspect | Exa | Tavily |
|--------|-----|--------|
| Search technology | Neural embeddings (semantic) | Keyword + heuristics |
| Latency (p95) | 1.4–1.7s | 3.8–4.5s |
| Complex multi-hop accuracy | 81% (WebWalker) | 71% |
| Company structured data | Dedicated index + metadata | Generic web |
| People search | 1B+ LinkedIn profiles | None |
| Code search | GitHub + SO + docs | None |
| `find_similar` (URL → similar docs) | Yes | No |
| Async deep research | Yes | No |
| Content grounding | Moderate | Strong |
| Best for | Research, company/people intel, code discovery | Fact-checking, news, cited quick answers |

### Transport & Auth

| Mode | Endpoint | Notes |
|------|----------|-------|
| Remote HTTP (recommended) | `https://mcp.exa.ai/mcp` | Exa-hosted, always current |
| Local stdio | `npx exa-mcp-server` with `EXA_API_KEY` | Claude Desktop, offline use |

**Auth:** API key from [dashboard.exa.ai](https://dashboard.exa.ai/api-keys). Pass via `EXA_API_KEY` env var (stdio) or `?exaApiKey=YOUR_KEY` URL param (remote HTTP).

### Install

```bash
# Claude Code (remote — simplest)
claude mcp add --transport http exa https://mcp.exa.ai/mcp

# With API key and specific tools
claude mcp add --transport http exa \
  "https://mcp.exa.ai/mcp?exaApiKey=YOUR_KEY&tools=web_search_advanced_exa,deep_researcher_start,deep_researcher_check,get_code_context_exa"

# Claude Desktop (stdio)
{
  "mcpServers": {
    "exa": {
      "command": "npx",
      "args": ["-y", "exa-mcp-server"],
      "env": { "EXA_API_KEY": "your_key" }
    }
  }
}
```

### Pricing

| Tier | Cost | Note |
|------|------|------|
| Free | $0 | ~$10 initial credits |
| Pay-as-you-go | $5/1,000 calls ($0.005/call) | Production agents |
| WebSets Core | $49/mo | 8,000 credits |
| WebSets Pro | $449/mo | 100,000 credits |
| Enterprise | Custom | SLA + dedicated support |

**Agent cost example:** 10-step research task (deep_researcher + find_similar + crawl) ≈ $0.05–0.10.

### Strengths & Weaknesses

**Strengths:**
- Semantic search surfaces non-obvious connections that keyword search misses
- `find_similar` enables autonomous topic clustering without explicit queries
- 2-3x faster than Tavily on p95 latency
- Dedicated company and people indices — no other search MCP has these
- Async `deep_researcher` offloads multi-step synthesis to Exa's infrastructure
- Remote HTTP endpoint — zero local setup

**Weaknesses:**
- 24-48 hour indexing lag; live news requires Tavily
- Category-specific filter restrictions (company category disallows domain filters)
- Content extraction coverage 69% vs. Firecrawl's 77% (not designed for deep page extraction)
- `includeText`/`excludeText` accept only single-item arrays (known limitation)
- Free tier burns quickly on multi-call agent tasks

---

## 5. Firecrawl — LLM-Optimized Web Scraping

**Repo:** [mendableai/firecrawl-mcp-server](https://github.com/mendableai/firecrawl) · 5,400 stars
**Package:** `firecrawl-mcp` · Firecrawl v2 API · Active development

### What It Does

Firecrawl is a **web scraping API with LLM-optimized output** — it strips boilerplate, converts HTML to clean Markdown, renders JavaScript, bypasses basic bot detection, and extracts structured data via LLM-powered schema matching. Its FIRE-1 (Spark) Agent adds autonomous multi-step web research: give it a natural language prompt, it searches the web, navigates pages, extracts structured data, and returns results with source citations.

**Key differentiator from plain URL fetching:**
- Headless browser rendering (SPAs, dynamic content handled transparently)
- 60-70% fewer tokens than raw HTML for the same content
- Semantic JSON extraction via Pydantic schemas — no CSS selectors
- 48-hour cache (most scrapes complete in ~1s cached)
- Agent mode: no URL enumeration required

### MCP Tools Exposed (8+)

| Tool | Description |
|------|-------------|
| `firecrawl_scrape` | Scrape a URL → clean Markdown or JSON with schema extraction |
| `firecrawl_batch_scrape` | Scrape multiple URLs asynchronously |
| `firecrawl_map` | Discover all URLs in a domain |
| `firecrawl_crawl` | Async recursive crawl of a site |
| `firecrawl_search` | Web search + immediate scrape of results |
| `firecrawl_extract` | Multi-URL structured extraction (async, known URLs) |
| `firecrawl_check_batch_status` | Poll batch scrape job |
| `firecrawl_check_crawl_status` | Poll crawl job |
| FIRE-1 Agent | Autonomous research: search → navigate → extract → cite (exposed via `/agent` endpoint) |

### Why It's Valuable for Agents

**Problem solved:** AI agents need clean, structured data from the web. Raw HTML bloats context windows with irrelevant markup. CSS selectors break when page layouts change. JavaScript-heavy pages return empty responses. Firecrawl handles all three:

1. **LLM-ready markdown** — boilerplate stripped, structure preserved, 60-70% token reduction vs. raw HTML.
2. **JavaScript rendering** — SPAs, lazy-loaded content, pagination handled by headless Chromium transparently.
3. **Semantic schema extraction** — agent says "extract company name, price, and description" → Firecrawl returns `{company: "...", price: 99.99, description: "..."}` without selector engineering.
4. **Autonomous Agent mode** — agent provides only a natural language goal; FIRE-1 handles URL discovery, navigation, multi-step reasoning, and source attribution.

**Firecrawl vs. Exa for content extraction:**

| Task | Firecrawl | Exa |
|------|-----------|-----|
| Extract from a specific URL | Excellent (JSON schema) | Good (crawling_exa) |
| Search + scrape multiple pages | Yes (search tool) | Yes (web_search + crawling) |
| Autonomous research | Yes (FIRE-1 Agent) | Yes (deep_researcher) |
| URL enumeration not required | Yes (Agent mode) | Yes (deep_researcher) |
| Source citations | Yes (Agent mode) | Yes (all modes) |
| Extraction coverage | 77.2% | 69.2% |
| Token efficiency | Higher (markdown conversion) | Moderate |
| Best for | Structured extraction, RAG pipelines | Semantic discovery, research |

### Transport & Auth

| Mode | Command | Use Case |
|------|---------|----------|
| stdio | `env FIRECRAWL_API_KEY=fc-... npx -y firecrawl-mcp` | Claude Desktop, Cursor, Claude Code |
| Remote HTTP | `https://mcp.firecrawl.dev/{FIRECRAWL_API_KEY}/v2/mcp` | Hosted agents, n8n, Make |

**API key format:** `fc-YOUR_KEY` (starts with `fc-`). Get from [firecrawl.dev](https://firecrawl.dev). No CC required for free tier.

### Rate Limits by Plan

| Endpoint | Free | Hobby | Standard | Growth |
|----------|------|-------|----------|--------|
| `/scrape` | 10 req/min | 100 | 500 | 5,000 |
| `/crawl` | 1 req/min | 15 | 50 | 250 |
| `/search` | 5 req/min | 50 | 250 | 2,500 |
| `/agent` | 10 req/min | 100 | 500 | 1,000 |
| Agent free runs | 5/day | — | — | — |
| Free pages | 500 total | Credit-based | — | — |

### Install

```bash
# Claude Desktop / Cursor (stdio)
{
  "mcpServers": {
    "mcp-server-firecrawl": {
      "command": "npx",
      "args": ["-y", "firecrawl-mcp"],
      "env": {
        "FIRECRAWL_API_KEY": "fc-YOUR_API_KEY",
        "FIRECRAWL_RETRY_MAX_ATTEMPTS": "5",
        "FIRECRAWL_RETRY_INITIAL_DELAY": "2000",
        "FIRECRAWL_CREDIT_WARNING_THRESHOLD": "2000"
      }
    }
  }
}

# Claude Code (add via CLI)
claude mcp add firecrawl -e FIRECRAWL_API_KEY=fc-... -- npx -y firecrawl-mcp
```

### Strengths & Weaknesses

**Strengths:**
- Highest extraction coverage (77.2% vs. Exa's 69.2%)
- 60-70% token reduction vs. raw HTML — significant context window savings for RAG pipelines
- LLM-powered schema extraction requires no CSS selectors — resilient to layout changes
- FIRE-1 Agent handles autonomous multi-step research without URL enumeration
- 48-hour cache — repeated scrapes cost near-zero latency
- Self-hosted option available (full control)

**Weaknesses:**
- Agent mode (FIRE-1) uses dynamic credit billing — costs can escalate on complex research
- Less robust against premium anti-bot (Akamai, Imperva) vs. dedicated tools like Bright Data
- Subscription-based (not pure pay-as-you-go); unused credits don't roll over
- No session persistence or auth state reuse
- Async crawl/extract jobs require polling (30-60s for multi-page jobs)

---

## 6. E2B — Sandboxed Code Execution

**Repo:** [e2b-dev/mcp-server](https://github.com/e2b-dev/mcp-server) · 373 stars (MCP); [e2b-dev/E2B](https://github.com/e2b-dev/E2B) 10,800 stars (platform)
**Package:** `@e2b/mcp-server` v0.2.3 · Apache-2.0 · Company: FoundryLabs, Inc. (Series A, $21M)

### What It Does

E2B provides **Firecracker microVM-isolated code execution** for AI agents via MCP. Unlike running code on the host system (dangerous) or in containers (isolatable but escapable via kernel exploits), E2B uses AWS Firecracker technology — the same hypervisor that powers Lambda — giving each sandbox its own Linux kernel. Agents get a persistent, stateful environment they can write files to, install packages in, and return to across multiple turns.

**Differentiating design choice:** Sessions are stateful (Jupyter-style, not stateless function execution). An agent can execute Python in turn 1, install a library in turn 2, use it in turn 3, and read the output file in turn 4 — all within the same sandbox.

### MCP Tools Exposed (7 core + 200+ via Docker MCP Catalog)

| Tool | Description |
|------|-------------|
| `execute_python` | Execute Python code; returns stdout, stderr, results |
| `execute_javascript` | Execute JavaScript/Node.js code |
| `create_file` | Write files to sandbox filesystem |
| `read_file` | Read file contents from sandbox |
| `list_files` | List directory contents |
| `install_packages` | Install Python (pip) or JS (npm) packages |
| `get_sandbox_info` | Sandbox metadata: CPU/memory, session state, timeout |

**Docker MCP Catalog (200+ tools):** E2B sandboxes expose a unified gateway to tools including Browserbase, Exa, Stripe, GitHub, Notion, DuckDuckGo, LinkedIn, and Perplexity — all accessible as MCP tools from within the sandbox.

### Why It's Valuable for Agents

**Problem solved:** AI agents need to execute code safely. The spectrum of alternatives:

| Approach | Isolation | Risk |
|----------|-----------|------|
| Host machine | None | Agent can rm -rf /, exfiltrate data |
| Docker container | OS-level | Container escape via kernel exploit is possible |
| **E2B Firecracker** | **Hardware (separate kernel)** | **Kernel exploit = sandbox compromise, host safe** |

**Agent-specific design choices:**
1. **Session persistence:** Files and state persist across tool calls (unlike stateless Lambda-style execution)
2. **Long sessions:** Up to 24 hours on Pro (vs. typical 15-minute function timeout)
3. **Package installation:** Agents can install libraries mid-session without pre-built templates
4. **MCP gateway integration:** 200+ downstream MCP tools accessible from within the sandbox
5. **Concurrency:** 20-100 simultaneous sandboxes per tier for parallel agent workloads

**Known users:** Perplexity (data analysis in 1 week), Hugging Face (model evaluation at scale), Manus (research agents with persistent workspace), Genspark, Lindy, Groq.

**E2B vs. alternatives:**

| Feature | E2B | Daytona | Modal | Local |
|---------|-----|---------|-------|-------|
| Cold start | 150ms | 27ms | <1s | ~0ms |
| Isolation | Firecracker (hardware) | Containers | Containers | None |
| Persistence | Full filesystem | Full filesystem | Memory state | Disk |
| MCP integration | 200+ tools native | Via custom | Via custom | N/A |
| GPU support | No | No | Yes (H100/A100) | Local only |
| Session length | 1h (free), 24h (Pro) | Unlimited | Configurable | N/A |
| Free tier | $100 credits | Varies | $30/mo | Free |

**Choose Daytona** if open-source and fastest cold start matter. **Choose Modal** if GPU inference is needed. **Choose E2B** if agent workflow coherence (persistence, MCP catalog) is the priority.

### Transport & Auth

- **Transport:** HTTP (Streamable) — not stdio
- **Auth:** Bearer token (per-sandbox) generated from `E2B_API_KEY`
- **Flow:** Agent creates sandbox → sandbox issues MCP token → agent connects via `Authorization: Bearer {mcpToken}`

```javascript
// SDK connection pattern
const client = new Client({ name: 'agent', version: '1.0.0' })
const transport = new StreamableHTTPClientTransport(
  new URL(sandbox.getMcpUrl()),
  { requestInit: { headers: { 'Authorization': `Bearer ${await sandbox.getMcpToken()}` } } }
)
await client.connect(transport)
```

### Pricing

| Tier | Price | Concurrency | Session Max | Credits |
|------|-------|-------------|-------------|---------|
| Hobby | $0 | 20 | 1 hour | $100 one-time |
| Pro | $150/mo | 100 | 24 hours | Per-second usage |
| Enterprise | Custom | 1,100+ | Custom | Custom |

**Per-second billing:** 1 CPU / 512 MB RAM ≈ $0.00002/second; 1-hour session ≈ $0.07.

### Install

```bash
# Smithery (one-liner)
npx @smithery/cli install e2b --client claude

# Manual Claude Desktop config
{
  "mcpServers": {
    "e2b": {
      "command": "npx",
      "args": ["-y", "@e2b/mcp-server"],
      "env": { "E2B_API_KEY": "e2b_..." }
    }
  }
}

# Node.js SDK
npm install @e2b/code-interpreter

# Python SDK
pip install e2b-code-interpreter
```

### Strengths & Weaknesses

**Strengths:**
- Firecracker hardware isolation — no documented sandbox escapes
- Session persistence enables multi-turn stateful agent workflows
- 200+ MCP tools accessible from within sandbox (unique)
- Generous free tier: $100 credits, no CC required
- Enterprise credibility: 88% Fortune 100 usage
- Purpose-built for AI (Jupyter-style execution, not general dev)

**Weaknesses:**
- 373 MCP server stars (low) — platform has 10k+ but MCP-specific repo is less tested
- No GPU support — Modal or Beam for ML inference
- 150ms cold start (slower than containers; higher isolation cost)
- 1-hour session limit on free tier
- Concurrent limits (20-100 standard) — can become expensive at scale
- Vendor lock-in (proprietary infrastructure, though SDKs are open)

---

## Summary Comparison

### Quick Pick Guide

| Your situation | Server | Why |
|----------------|--------|-----|
| Multi-turn agents that need to remember changing facts | **Graphiti** | Bi-temporal model tracks fact history; contradiction resolution |
| Coding agents that hallucinate APIs | **Context7** | Injects current, version-specific docs into context |
| Agents interacting with bot-protected sites | **Browserbase** | Advanced Stealth, residential proxies, CAPTCHA solving |
| Research agents that discover non-obvious connections | **Exa** | `find_similar` + semantic embeddings + company/people indices |
| Agents that need structured data from specific pages | **Firecrawl** | Schema extraction, 77% coverage, LLM-optimized markdown |
| Agents that need to safely execute generated code | **E2B** | Firecracker isolation, session persistence, 200+ MCP tools |
| Agents doing competitive analysis | **Exa** | Dedicated company index with structured metadata |
| Agents building RAG knowledge bases | **Firecrawl** | 60-70% token reduction, crawl → markdown pipeline |
| Agents with long-running multi-session workflows | **Browserbase** | Contexts API preserves auth state across sessions |
| Agents that write artifacts (charts, reports, files) | **E2B** | Stateful filesystem, install packages mid-session |

### Dimension Comparison

| Dimension | Graphiti | Context7 | Browserbase | Exa | Firecrawl | E2B |
|-----------|---------|----------|-------------|-----|-----------|-----|
| Stars (GitHub) | 20k | 46k | 3.1k (MCP) / 21k | 3.8k | 5.4k | 373 (MCP) / 10.8k |
| Tools exposed | 9 | 2 | 8 | 8 | 8+ | 7 core + 200+ |
| Transport | stdio / HTTP | stdio / Remote HTTP | stdio / SHTTP | stdio / Remote HTTP | stdio / HTTP | HTTP |
| Auth | DB credentials | API key / OAuth | API key | API key | API key | Bearer (per sandbox) |
| Free tier | Open source | 500 req/mo | 1 hr/mo | ~$10 credits | 500 pages | $100 one-time |
| Operational complexity | High (graph DB required) | Low | Low | Low | Low | Medium |
| Maturity | v0.28.1, production | v2.1.1, production | v3.0, production | Active, 248 commits | v2, production | v0.2.3, production |
| Best agent category | Memory | Coding | Interaction | Research | Data ingestion | Execution |
| Primary weakness | Setup complexity | Free tier cut 92% | Stealth gated to Scale | 24-48h index lag | Anti-bot limits | No GPU, vendor lock-in |

### Layered Stack Recommendation

For a fully-capable autonomous coding + research agent:

```
Memory:      Graphiti   — temporal knowledge graph for preferences and facts
Docs:        Context7   — version-specific library docs to prevent hallucinations
Search:      Exa        — semantic search for research and competitive discovery
Scraping:    Firecrawl  — structured data extraction and RAG pipeline ingestion
Browser:     Browserbase — interaction with sites that require login or fight bots
Execution:   E2B        — safe code execution with persistent session state
```

This combination covers all six agent capability layers with no overlap and no gaps.

---

*Analysis based on GitHub repos, official documentation, and primary sources. Star counts and pricing accurate as of Feb 2026.*
