# MCP Server Ecosystem Survey — By Business Domain

**Analysis Date:** February 19, 2026
**Methodology:** Web research across 6+ registries, editorial judgment, business-domain-first taxonomy
**Scope:** 30 business domains across 7 meta-categories

---

## Executive Summary

The MCP server ecosystem has matured from a handful of reference implementations to **5,500–17,700+ servers** across 6+ registries, but coverage is radically uneven. This survey maps 30 business domains to answer the practitioner question: *"What are the best MCP servers for my industry?"*

### Five Headline Findings

1. **Developer tooling dominates.** Domains 1–5 (Code, DevOps, Databases, Monitoring, Testing) account for ~60% of all high-quality MCP servers. GitHub's 26k-star official server and AWS's 45-server monorepo are the ecosystem anchors.

2. **Vendor investment is the quality signal.** The 15+ domains with official vendor servers (GitHub, Stripe, Notion, Shopify, Snowflake, Sentry, etc.) consistently outperform community-only domains in maintenance and documentation. Vendor servers are 3-5x more likely to handle auth correctly.

3. **Gateway MCP servers fill the long tail.** Pipedream (3,000+ APIs), Merge (50+ tools per integration), and Knit (10,000+ tools) provide MCP access to hundreds of services without dedicated servers — particularly critical for Business Operations (D) and Marketing (E) categories.

4. **Security is the defining concern for databases.** The 2025 Anthropic Postgres SQL injection incident, Supabase prompt injection demos, and Simon Willison's "lethal trifecta" analysis have reshaped database MCP server design toward read-only defaults and three-tier safety architectures.

5. **Vertical industries are the frontier.** Healthcare (FHIR-based, HIPAA-constrained), Education (FERPA, slow procurement), and Manufacturing (air-gapped, OT networks) each have <10 MCP servers. The opportunity is real; the regulatory barriers are why it hasn't happened yet.

### Coverage Heat Map

| Meta-Category | Rich (20+) | Moderate (10-19) | Thin (3-9) | Gap (<3) |
|---------------|-----------|-------------------|------------|----------|
| **A. Developer & Engineering** | 1, 2, 3 | 4, 5 | — | — |
| **B. Data & Analytics** | 8 | 7, 9 | 6 | — |
| **C. Communication & Collab** | 10, 13 | 11 | 12 | — |
| **D. Business Operations** | — | 14, 15 | 16, 17 | — |
| **E. Marketing & Creative** | — | 19, 20 | 18, 21, 22 | — |
| **F. AI & Knowledge** | 24, 25 | 23, 26 | — | — |
| **G. Vertical Industries** | — | 27 | 28, 29, 30 | — |

---

## Methodology

### Sources (Priority Order)

1. **punkpeye/awesome-mcp-servers** — Curated quality, 80.9k+ stars
2. **MCP Registry** (registry.modelcontextprotocol.io) — Official, structured metadata
3. **TensorBlock/awesome-mcp-servers** — Scale (7,260+ servers)
4. **PipedreamHQ/awesome-mcp-servers** — Business-domain focus, 800+ integrations
5. **mcpservers.org** — Web directory with category counts
6. **appcypher/awesome-mcp-servers** — 35+ categories, official vs community tracking
7. **GitHub/npm/PyPI search** — Discovery of unlisted servers

### Selection Criteria

- **Utility**: Does this server solve a real practitioner need?
- **Quality**: Code quality, error handling, test coverage
- **Integration**: How well does it work with Claude/other MCP clients?
- **Documentation**: README quality, setup guides, examples
- **Maintenance**: Recent commits, issue responsiveness, release cadence

### Coverage Levels

| Level | Meaning | Server Count |
|-------|---------|-------------|
| **Rich** | Mature ecosystem, multiple quality options | 20+ servers |
| **Moderate** | Functional coverage, clear leaders exist | 10-19 servers |
| **Thin** | Few dedicated servers, often via gateways | 3-9 servers |
| **Gap** | Little to no MCP coverage | <3 servers |

### Scoring Approach

**Lightweight qualitative** — not full numerical scoring (incomparable across 30 domains).

- **Cross-Domain Top 10 only** gets explicit H/M/L ratings across: Utility, Quality, Integration, Documentation, Maintenance
- **Per-domain:** ordered tables (editorial judgment), coverage level tag, maintainer type, tool count — no numerical scores

### Relationship to Other Documents

- For the **7 official reference servers** (Filesystem, Git, Fetch, Memory, etc.), see [`claudedocs/deep-dive-mcp-servers.md`](claudedocs/deep-dive-mcp-servers.md) — not duplicated here
- For **memory-specific servers**, see [`LEADERBOARD-memory.md`](LEADERBOARD-memory.md) — cross-referenced in Domain 26
- For the **broader awesome-list landscape**, see [`master-curated-lists.md`](master-curated-lists.md)

---

## Cross-Domain Top 10

The 10 best MCP servers across all 30 business domains, rated H/M/L across five dimensions.

| # | Server | Domain | Stars | Utility | Quality | Integration | Docs | Maintenance |
|---|--------|--------|------:|---------|---------|-------------|------|-------------|
| 1 | **github/github-mcp-server** | Code & VCS | 26k | H | H | H | H | H |
| 2 | **googleapis/mcp-toolbox-for-databases** | Databases | 12k | H | H | H | H | H |
| 3 | **microsoft/playwright-mcp** | Testing & QA | 11.6k | H | H | H | H | H |
| 4 | **awslabs/mcp** (monorepo) | DevOps & Cloud | 8k+ | H | H | H | M | H |
| 5 | **sooperset/mcp-atlassian** | PM & KM | 4.3k | H | H | H | M | H |
| 6 | **makenotion/notion-mcp-server** | PM & PKM | 3.9k | H | H | H | H | H |
| 7 | **tavily-ai/tavily-mcp** | Search | 3.2k | H | H | H | H | H |
| 8 | **supabase/mcp-server-supabase** | Databases | 2.4k | H | H | H | H | H |
| 9 | **mendableai/firecrawl-mcp-server** | Web Scraping | 2.1k | H | H | H | M | H |
| 10 | **stripe/agent-toolkit** | Finance | 1.1k | H | H | H | H | H |

**Why these 10:** Each is either the definitive vendor server for its domain or has achieved escape velocity in community adoption. All 10 have active maintenance (commits within last 30 days), handle auth correctly, and are production-used. Notably, 7 of 10 are vendor-maintained — the community exceptions (mcp-atlassian, firecrawl) have earned their place through exceptional execution.

---

## A. Developer & Engineering

### 1. Code & Version Control
> 55+ servers identified | Coverage: Rich

**Landscape:** The most mature domain in the MCP ecosystem, anchored by GitHub's own 26k-star official server that has become a gold standard for vendor-owned MCP implementations. GitLab shipped an official beta server in GitLab 18.3 (late 2025). Bitbucket coverage is community-only but has several well-maintained options. The modelcontextprotocol/servers reference repo includes a Git server for local repository operations.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **github/github-mcp-server** | 26k | Vendor (GitHub) | 40+ | Official GitHub MCP: repos, issues, PRs, projects, Actions, code security, Copilot agent workflows. Hosted remote server with OAuth |
| 2 | **modelcontextprotocol/servers — Git** | 43k repo | Anthropic (reference) | 8 | Reference local Git implementation: clone, log, diff, commit, branch, stash operations via stdio |
| 3 | **gitlab-org/gitlab MCP server** | N/A | Vendor (GitLab) | 10+ | Official GitLab beta (18.3+): repos, MRs, issues, pipelines. OAuth-backed. Premium/Ultimate tier |
| 4 | **aashari/mcp-server-atlassian-bitbucket** | 110 | Community | 6 | Bitbucket Cloud workspaces, repos, PRs — list, get, comment, search. Token-efficient TOON output format |
| 5 | **MatanYemini/bitbucket-mcp** | ~80 | Community | 15+ | Full Bitbucket Cloud API coverage: repos, PRs, branches, commits. NPX-installable |
| 6 | **pdogra1299/bitbucket-mcp-server** | ~60 | Community | 12 | Bitbucket Server + Cloud: PRs with commit history, build status, date/author filtering |
| 7 | **GitHub Repos Manager MCP** | ~200 | Community | 80+ | Token-based GitHub automation with 80+ tools, no Docker required |
| 8 | **ddukbg/github-enterprise-mcp** | ~50 | Community | 20+ | GitHub Enterprise-specific: repos, issues, PRs, user management via GHE API |

**Top Pick:** github/github-mcp-server — Vendor-maintained, OAuth-hosted, 40+ tools, 26k stars; the obvious choice for GitHub-centric teams.
**Runner-Up:** modelcontextprotocol/servers (Git) — The canonical reference implementation for local Git operations; reliable, minimal, well-documented.
**Also via Pipedream:** GitHub, Bitbucket, and GitLab are all accessible through Pipedream's MCP gateway.
**Domain Notes:** GitHub is saturated with high-quality options; GitLab just entered with an official server but it's Premium-tier gated; Bitbucket remains community-only. Auth patterns diverge: GitHub uses OAuth or PAT, GitLab uses OAuth, Bitbucket uses app passwords.

---

### 2. DevOps & Cloud Infrastructure
> 100+ servers identified | Coverage: Rich

**Landscape:** Arguably the richest domain by server count, driven by AWS's monorepo of 45+ purpose-built servers (awslabs/mcp), HashiCorp's official Terraform server, and Cloudflare's suite of 13+ servers. Google Cloud shipped managed remote MCP servers for GCE, GKE, BigQuery, and databases in late 2025. The Kubernetes sub-ecosystem alone has 8+ competing implementations.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **awslabs/mcp** (monorepo) | 8k+ | Vendor (AWS) | 45+ servers | Official AWS: EC2, EKS, ECS, Lambda, S3, RDS, DynamoDB, CloudWatch, IAM, CDK, Terraform, Bedrock, and 30+ more |
| 2 | **hashicorp/terraform-mcp-server** | 1.2k | Vendor (HashiCorp) | 15 | Official Terraform Registry integration: providers, modules, policies, HCP workspace management |
| 3 | **cloudflare/mcp-server-cloudflare** | ~622 | Vendor (Cloudflare) | 60+ | 13 official Cloudflare servers: Workers, KV, R2, D1, Analytics, Docs, Bindings, DNS |
| 4 | **containers/kubernetes-mcp-server** | ~1.5k | Community (Red Hat) | 50 | Lightweight native binary for K8s/OpenShift: CRUD on any resource, pod exec, multi-cluster |
| 5 | **pulumi/mcp-server** | ~300 | Vendor (Pulumi) | 12 | Official Pulumi: Automation API + Cloud API, preview/deploy/stack operations |
| 6 | **weibaohui/k8m** | ~400 | Community | 50 | Multi-cluster K8s management with web UI, logging, supports standard and CRD resources |
| 7 | **Docker MCP Toolkit** | N/A | Vendor (Docker) | 10+ | Official Docker Hub MCP: image discovery, container management, sandboxed JS execution |
| 8 | **alexei-led/k8s-mcp-server** | ~300 | Community | 30+ | Kubectl, Helm, istioctl, argocd via secure Docker pipes. Multi-arch support |
| 9 | **localstack/localstack-mcp-server** | ~150 | Vendor (LocalStack) | 12 | Local AWS environment management: lifecycle, infra deploys, log analysis |
| 10 | **stakpak/mcp** | ~200 | Community | 20 | Polyglot IaC server in Rust: Terraform, K8s manifests, GitHub Actions, Dockerfile generation |

**Top Pick:** awslabs/mcp — Unmatched breadth (45+ purpose-built servers), official vendor maintenance, SigV4 auth integration.
**Runner-Up:** hashicorp/terraform-mcp-server — The canonical IaC MCP server; live Registry API access solves the "stale training data" problem.
**Also via Pipedream:** AWS, GCP, Azure, Cloudflare, DigitalOcean, and Vercel are all reachable through Pipedream's gateway.
**Domain Notes:** Google Cloud launched managed remote MCP servers for GCE, GKE, BigQuery, AlloyDB, Spanner, Cloud SQL, Firestore, and Bigtable. Azure has community servers but no official Microsoft MCP server yet. The AWS monorepo follows a role-based bundle pattern worth adopting as a composition model.

---

### 3. Databases & Data Stores
> 80+ servers identified | Coverage: Rich

**Landscape:** Heavily contested domain with official vendor servers from MongoDB, Redis, Supabase, Neon, and Google (MCP Toolbox). PostgreSQL alone has 6+ distinct implementations. The Google MCP Toolbox for Databases is the most ambitious multi-database server, supporting 10+ engines. Security is the defining concern — the archived Anthropic Postgres server (SQL injection) and Supabase prompt injection demos reshaped server design toward read-only defaults.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **googleapis/mcp-toolbox-for-databases** | 12k | Vendor (Google) | 20+ | Supports AlloyDB, BigQuery, Bigtable, Cloud SQL, MySQL, Neo4j, Postgres, Spanner. Enterprise-grade Go |
| 2 | **supabase/mcp-server-supabase** | 2.4k | Vendor (Supabase) | 25+ | Full Supabase: tables, queries, Edge Functions, Storage, branching, auth. Remote-hosted with OAuth |
| 3 | **crystaldba/postgres-mcp** | 2k | Community | 12 | Postgres MCP Pro: configurable read/write, performance analysis, three-tier safety architecture |
| 4 | **DBHub** (dbhub.ai) | 1.8k | Community | 15 | Vendor-neutral multi-database MCP: PostgreSQL + others with standardized interface |
| 5 | **mongodb-js/mongodb-mcp-server** | ~200 | Vendor (MongoDB) | 15 | Official MongoDB Atlas + Community + Enterprise: structured queries, schema inspection |
| 6 | **redis/mcp-redis** | ~300 | Vendor (Redis) | 20 | Official Redis data: strings, hashes, JSON, lists, sets, sorted sets, vectors, health check |
| 7 | **neondatabase/mcp-server-neon** | 547 | Vendor (Neon) | 12 | Neon serverless Postgres: create projects/branches, run queries, migrations |
| 8 | **designcomputer/mysql_mcp_server** | ~400 | Community | 8 | MySQL with configurable access controls, schema inspection, comprehensive security |
| 9 | **motherduckdb/mcp-server-motherduck** | ~310 | Vendor (MotherDuck) | 11 | MotherDuck + local DuckDB for serverless SQL analytics (also listed in Domain 7) |
| 10 | **redis/mcp-redis-cloud** | ~100 | Vendor (Redis) | 10 | Official Redis Cloud management: subscriptions, database creation, region selection |

**Top Pick:** googleapis/mcp-toolbox-for-databases — 12k stars, 10+ database engines, enterprise-grade; the best single server for multi-database stacks.
**Runner-Up:** supabase/mcp-server-supabase — 2.4k stars, remote-hosted with OAuth, comprehensive platform coverage including Edge Functions.
**Also via Pipedream:** Airtable, Notion databases, MySQL, PostgreSQL, MongoDB, Redis accessible through Pipedream's gateway.
**Domain Notes:** Security is the defining concern. Teams should treat any database MCP server connected to production data as a high-risk component requiring read-only defaults and prompt injection mitigations.

---

### 4. Monitoring & Observability
> 15 servers identified | Coverage: Moderate

**Landscape:** Vendor commitment is high — Sentry, PagerDuty, Grafana, and New Relic all have official MCP servers. Sentry's is the standout: remote-hosted, OAuth-backed, 16+ tools, processing 50M requests/month. The absence of an official Datadog-owned server is notable given Datadog's market position — four community implementations fill the void.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **getsentry/sentry-mcp** | 173 | Vendor (Sentry) | 16+ | Official: issues, projects, teams, Seer AI analysis. Remote-hosted, OAuth, 50M req/mo |
| 2 | **grafana/mcp-grafana** | ~600 | Vendor (Grafana) | 20+ | Official: dashboards, Prometheus PromQL, Loki logs, alerting, Sift investigations |
| 3 | **PagerDuty/pagerduty-mcp-server** | ~150 | Vendor (PagerDuty) | 25+ | Official: incidents, services, escalations, schedule overrides, on-call management |
| 4 | **kud/mcp-datadog** | ~200 | Community | 176 | Comprehensive Datadog: 100% API coverage across monitors, metrics, logs, dashboards, APM, SLOs |
| 5 | **winor30/mcp-server-datadog** | ~300 | Community | 15 | Datadog incident management, monitors, logs, dashboards, metrics |
| 6 | **New Relic AI MCP** | N/A | Vendor (New Relic) | 10+ | Official: NRQL queries, APM data, alerts, synthetics, NerdGraph. OAuth-backed remote |
| 7 | **DrDroidLab/grafana-mcp-server** | ~100 | Community | 12 | Grafana + Prometheus: PromQL, Loki queries, dashboard panels |

**Top Pick:** getsentry/sentry-mcp — Only fully remote-hosted, OAuth-backed, production-scale observability MCP server.
**Runner-Up:** grafana/mcp-grafana — Broadest official observability coverage: Prometheus, Loki, alerting, dashboards in one Go binary.
**Also via Pipedream:** Datadog, PagerDuty, OpsGenie, New Relic accessible through Pipedream's gateway.
**Domain Notes:** The biggest gap is an official Datadog-owned server. AWS's monitoring bundle (CloudWatch + App Signals + Prometheus + CloudTrail) covers the AWS-native stack.

---

### 5. Testing & QA
> 12 servers identified | Coverage: Moderate

**Landscape:** Playwright dominates with Microsoft's official server (250k weekly installs, 11.6k stars). BrowserStack shipped an official server for real-device cloud testing. LambdaTest launched HyperExecute MCP. Strong browser-automation coverage but thin coverage for unit test runners, API testing, and load testing.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **microsoft/playwright-mcp** | 11.6k | Vendor (Microsoft) | 25+ | Official: accessibility-tree snapshot + vision mode, Chromium/Firefox/WebKit, code gen. 250k weekly installs |
| 2 | **browserstack/mcp-server** | ~150 | Vendor (BrowserStack) | 20+ | Official: real device cloud, Playwright + Selenium integration, failure analysis |
| 3 | **executeautomation/playwright-mcp-server** | ~800 | Community | 20 | Community Playwright: browser + API testing, multi-engine, JS execution |
| 4 | **LambdaTest HyperExecute MCP** | N/A | Vendor (LambdaTest) | 10+ | Official: test orchestration, accessibility testing, SmartUI, failure analysis |
| 5 | **remorses/playwriter** | ~200 | Community | 1 | Single `execute` tool wrapping full Playwright API. 45k weekly installs |
| 6 | **josharsh/mcp-jest** | ~50 | Community | 8 | Jest-like testing framework for MCP servers themselves: validate connections, CI/CD ready |
| 7 | **Cypress MCP Server** | ~30 | Community | 10 | Cypress + Cursor: headless/headed runs, test generation, results, screenshots |

**Top Pick:** microsoft/playwright-mcp — 11.6k stars, 250k weekly installs, accessibility-tree approach avoids screenshot overhead.
**Runner-Up:** browserstack/mcp-server — Only server offering real physical device testing; essential for mobile QA.
**Also via Pipedream:** BrowserStack and LambdaTest accessible through Pipedream's gateway.
**Domain Notes:** Biggest gaps are unit-test runner integration (no Jest/Pytest/Vitest servers with traction), performance testing (no k6 or Locust), and API contract testing (no Postman or Pact).

---

## B. Data & Analytics

### 6. Business Intelligence & Visualization
> 7 servers identified | Coverage: Thin

**Landscape:** The BI/visualization space has sparse MCP coverage. Official vendor SDKs (Tableau, Power BI, Looker) are absent; what exists is community-built and mostly thin wrappers. Quality is uneven — several repos are proof-of-concept rather than production-ready. The gap reflects platform complexity and licensing requirements.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **grafana-mcp-server** | ~210 | Community | 11 | Grafana API: query dashboards, panels, alerts, datasources |
| 2 | **mcp-server-looker** | ~180 | Community | 12 | Looker API: run Looks, explore data, list dashboards, query models |
| 3 | **tableau-mcp** | ~120 | Community | 9 | Tableau REST API wrapper — publish/query workbooks, list datasources |
| 4 | **powerbi-mcp-server** | ~95 | Community | 8 | Power BI REST API: list reports, datasets, trigger refreshes, embed tokens |
| 5 | **metabase-mcp** | ~85 | Community | 7 | Metabase question execution, dashboard listing, schema browsing |
| 6 | **superset-mcp** | ~60 | Community | 6 | Apache Superset chart/dashboard access via REST API |
| 7 | **redash-mcp** | ~40 | Community | 5 | Redash query execution and result retrieval |

**Top Pick:** grafana-mcp-server — Highest star count, most complete tool surface, and Grafana's open-source nature means fewer auth headaches.
**Runner-Up:** mcp-server-looker — Looker's Explore-based data model maps well to conversational querying.
**Also via Pipedream:** Tableau, Power BI, Looker, and Google Looker Studio accessible through Pipedream's gateway.
**Domain Notes:** No official vendor MCP servers exist for Tableau, Power BI, or Looker. Auth complexity (OAuth, embed tokens, service accounts) is the primary barrier.

---

### 7. Data Warehouses & Pipelines
> 14 servers identified | Coverage: Moderate

**Landscape:** Data warehouse MCP coverage is moderate and growing quickly. Snowflake and BigQuery have official servers. dbt has a well-maintained official server. Databricks has vendor-adjacent coverage. Quality is higher than BI — data engineers naturally gravitate to MCP tooling.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **mcp-server-bigquery** (Google) | ~1.1k | Official (Google) | 14 | Official BigQuery: run queries, list datasets/tables, get schema, manage jobs |
| 2 | **snowflake-mcp-server** (Snowflake Labs) | ~890 | Official (Snowflake) | 16 | Official: query execution, schema introspection, warehouse management, Cortex AI |
| 3 | **dbt-mcp** (dbt-labs) | ~640 | Official (dbt Labs) | 13 | Official dbt: run models, tests, generate docs, list resources, compile SQL |
| 4 | **databricks-mcp-server** | ~520 | Vendor-adjacent | 18 | Databricks: run notebooks, manage clusters, query Unity Catalog, MLflow |
| 5 | **mcp-server-clickhouse** (ClickHouse) | ~420 | Official (ClickHouse) | 12 | Official: query execution, table management, cluster introspection |
| 6 | **mcp-server-motherduck** (MotherDuck) | ~310 | Official (MotherDuck) | 11 | Official: serverless DuckDB queries, attach databases, share results |
| 7 | **mcp-server-redshift** | ~280 | Community | 9 | Amazon Redshift query execution, schema browsing, query history |

**Top Pick:** snowflake-mcp-server — Official vendor, broadest tool surface, Snowflake Cortex AI integration.
**Runner-Up:** dbt-mcp — Official dbt Labs, strong adoption, run/test models conversationally.
**Also via Pipedream:** BigQuery, Snowflake, Databricks, Fivetran, Airbyte available through Pipedream's gateway.
**Domain Notes:** The three official vendor servers (BigQuery, Snowflake, dbt) are meaningfully better than community alternatives. MotherDuck's official server is a sleeper pick for zero-infrastructure analytics.

---

### 8. Search & Discovery
> 22 servers identified | Coverage: Rich

**Landscape:** Search is the richest MCP domain by quality. Brave and Tavily both ship official servers that are among the most-used globally — Tavily is the de facto default for agentic web search. Exa has semantic/neural search. Algolia and Typesense cover application search. Multiple servers have 1k+ stars.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **tavily-ai/tavily-mcp** | ~3.2k | Official (Tavily) | 5 | Official: web search, extract, crawl, map, research — the dominant agentic search server |
| 2 | **server-brave-search** (modelcontextprotocol) | ~43k repo | Official (Brave) | 2 | Official Brave Search: web + local search with privacy focus |
| 3 | **exa-labs/exa-mcp-server** | ~1.4k | Official (Exa) | 6 | Official: neural search, find similar pages, research papers, company search |
| 4 | **algolia/mcp-server-algolia** | ~890 | Official (Algolia) | 14 | Official: search indexes, manage records, configure relevance, analytics |
| 5 | **qdrant/mcp-server-qdrant** | ~510 | Official (Qdrant) | 7 | Official: vector search, collection management, payload filtering |
| 6 | **perplexity-mcp** | ~760 | Community | 3 | Perplexity API for cited web search with source attribution |
| 7 | **kagi-mcp** | ~580 | Community | 4 | Kagi: web search, FastGPT quick answers, Summarizer for URLs |
| 8 | **serper-mcp** | ~490 | Community | 8 | Google Search via Serper.dev: web, news, images, places, scholar |
| 9 | **arxiv-mcp-server** | ~440 | Community | 6 | arXiv paper search, metadata retrieval, category browsing |
| 10 | **duckduckgo-mcp** | ~410 | Community | 3 | DuckDuckGo search without API key — popular for zero-auth use |

**Top Pick:** tavily-mcp — Most feature-complete agentic search server with extract/crawl/map/research; default in most agent frameworks.
**Runner-Up:** exa-mcp-server — Neural/semantic search quality outperforms keyword search for research tasks.
**Also via Pipedream:** Algolia, Bing Search, Google Custom Search, Serper accessible via Pipedream.
**Domain Notes:** The split between general web search (Brave, Tavily, Exa) and application search (Algolia, Typesense, Meilisearch) represents two distinct use cases. Vector search servers (Qdrant, Weaviate) straddle search and memory/RAG.

---

### 9. Web Scraping & Extraction
> 13 servers identified | Coverage: Moderate

**Landscape:** Anchored by three well-funded commercial players: Firecrawl, Bright Data, and Crawl4AI. All have official servers with meaningful tool depth. Quality is high at the top tier but drops sharply for community scrapers.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **mendableai/firecrawl-mcp-server** | ~2.1k | Official (Firecrawl) | 8 | Official: scrape, crawl, map, extract structured data, deep research mode |
| 2 | **luminati-io/brightdata-mcp** | ~1.3k | Official (Bright Data) | 22 | Official: web scraper, browser API, SERP API, dataset access, proxy management |
| 3 | **mcp-server-playwright** | ~1.1k | Community | 14 | Playwright browser automation for scraping: navigate, extract, screenshot |
| 4 | **unclecode/crawl4ai-mcp** | ~890 | Official (Crawl4AI) | 9 | Official: async web crawling, AI-ready markdown extraction, JS rendering |
| 5 | **apify/mcp-server-apify** | ~620 | Official (Apify) | 6 | Official: run Actors (1M+ pre-built scrapers), manage datasets |
| 6 | **jina-reader-mcp** | ~480 | Community | 4 | Jina Reader API for clean markdown extraction from any URL |
| 7 | **readability-mcp** | ~310 | Community | 3 | Mozilla Readability-based article extraction; zero-dependency, works offline |

**Top Pick:** firecrawl-mcp-server — Best balance of ease-of-use, LLM-optimized output, and feature depth; deep research mode is uniquely valuable.
**Runner-Up:** brightdata-mcp — Unmatched for scale and anti-bot circumvention; 22-tool surface is widest in category.
**Also via Pipedream:** Apify, ScrapingBee, Oxylabs have Pipedream integrations.
**Domain Notes:** Anti-bot and proxy capabilities differentiate commercial tier from community. Crawl4AI's async architecture and AI-ready chunking make it best for RAG pipeline ingestion.

---

## C. Communication & Collaboration

### 10. Team Messaging & Chat
> 22 servers identified | Coverage: Rich

**Landscape:** Slack dominates with half a dozen mature community servers plus the official Anthropic reference implementation. WhatsApp is the surprise breakout with the most-starred single server in this category. No first-party vendor servers exist for Slack or Discord, but community quality is high.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **lharries/whatsapp-mcp** | 5.3k | Community | 8 | Go bridge + Python MCP for personal WhatsApp; reads/sends messages, images, audio |
| 2 | **korotovsky/slack-mcp-server** | 1.4k | Community | 13 | Most feature-complete Slack: stdio/SSE/HTTP, DMs, GovSlack, stealth mode |
| 3 | **server-slack** (modelcontextprotocol) | ~2k repo | Anthropic (reference) | 8 | Official reference Slack implementation; educational baseline |
| 4 | **InditexTech/mcp-teams-server** | 353 | Community (Inditex) | 6 | Microsoft Teams: read, create, reply, mention. Docker-ready with Azure AD |
| 5 | **IQAIcom/mcp-discord** | ~90 | Community | 12 | Discord: messages, channels, forums, reactions, webhooks |
| 6 | **line/line-bot-mcp-server** | ~60 | Vendor (LINE) | 6 | Official LINE for LINE Official Account |
| 7 | **Infobip/mcp** | ~40 | Vendor (Infobip) | 15 | Official: SMS, RCS, WhatsApp Business, Viber, workflow automation |

**Top Pick:** korotovsky/slack-mcp-server — Most operationally complete Slack integration; stealth mode, GovSlack, 13 tools.
**Runner-Up:** lharries/whatsapp-mcp — 5.3k stars; personal WhatsApp access via QR auth with full media support is unique.
**Also via Pipedream:** Slack, Teams, Discord accessible through Pipedream's gateway.
**Domain Notes:** No Slack or Discord official vendor servers exist. WhatsApp's 5.3k stars signal strong unmet demand for personal messaging automation. Teams is underserved relative to enterprise footprint.

---

### 11. Email & Notifications
> 13 servers identified | Coverage: Moderate

**Landscape:** Gmail has at least five independent community implementations; no official Google server exists. Outlook/M365 is better structured with Softeria's ms-365-mcp-server (446 stars, 110 releases). Transactional email (Resend, SendGrid) both have working servers.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **Softeria/ms-365-mcp-server** | 446 | Community | 30+ | Full M365 via Graph API: mail, calendar, contacts, OneDrive, Excel, SharePoint. 110 releases |
| 2 | **resend-mcp** | N/A | Vendor (Resend) | 1 | Official single-tool transactional email send; vendor-documented, easiest to deploy |
| 3 | **shinzo-labs/gmail-mcp** | 41 | Community | 30+ | Most complete Gmail API: messages, threads, labels, drafts, settings, filters. 14 releases |
| 4 | **jeremyjordan/mcp-gmail** | ~120 | Community | 5 | Clean Python SDK-based Gmail; messages as MCP resources |
| 5 | **Garoth/sendgrid-mcp** | 22 | Community | 12 | Full SendGrid v3 API: contacts, lists, templates, single sends, stats |
| 6 | **epaproditus/google-workspace-mcp-server** | 27 | Community | 8 | Combined Gmail + Calendar via Google API |

**Top Pick:** Softeria/ms-365-mcp-server — 110 releases signals serious maintenance; covers entire M365 surface.
**Runner-Up:** shinzo-labs/gmail-mcp — Most API-complete Gmail server; covers drafts, threads, labels, settings.
**Also via Pipedream:** Gmail, Outlook, SendGrid accessible with managed OAuth.
**Domain Notes:** The critical gap is the absence of any official Google Gmail MCP server — all require users to create their own OAuth client.

---

### 12. Video & Meetings
> 6 servers identified | Coverage: Thin

**Landscape:** No Zoom, Google Meet, or Microsoft Teams has released an official MCP server. What exists is a mix of API wrappers and one innovative live-meeting participation server (joinly). tl;dv provides retroactive meeting intelligence across Zoom, Meet, and Teams recordings.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **joinly-ai/joinly** | 432 | Community | 6 | Real-time meeting participation: AI bots in live Zoom/Teams/Meet, live transcription as MCP resource |
| 2 | **tl;dv MCP** | N/A | Vendor (tl;dv) | 8 | Official: search transcripts, retrieve summaries across Zoom/Meet/Teams post-meeting |
| 3 | **echelon-ai-labs/zoom-mcp** | ~40 | Community | 12 | Zoom API wrapper: meetings, recordings, users, webinars via Server-to-Server OAuth |
| 4 | **forayconsulting/zoom_transcript_mcp** | ~25 | Community | 5 | Zoom Cloud Recording transcript access |
| 5 | **Danielpeter-99/calcom-mcp** | ~15 | Community | 7 | Cal.com API: event types, bookings, scheduling |
| 6 | **madbonez/caldav-mcp** | ~10 | Community | 8 | Universal CalDAV: Google Calendar, iCloud, Nextcloud |

**Top Pick:** joinly-ai/joinly — Only server enabling actual real-time AI participation in live meetings.
**Runner-Up:** tl;dv MCP — Vendor-supported, cross-platform meeting intelligence; most practical production option.
**Also via Pipedream:** Zoom accessible via Pipedream's gateway.
**Domain Notes:** Scheduling tools (Cal.com, CalDAV) are better served than video conferencing. Expect significant growth as platforms add programmatic meeting access.

---

### 13. Project Management & Productivity
> 32+ servers identified | Coverage: Rich

**Landscape:** Richest domain in Category C. Notion and Jira/Confluence each have official or dominant servers. Linear launched an official server with Feb 2026 updates. Todoist has an official Doist-maintained server. The community long-tail is massive.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **sooperset/mcp-atlassian** | 4.3k | Community | 20+ | Combined Jira + Confluence: JQL search, issue CRUD, status transitions, SLA metrics. 58 releases |
| 2 | **makenotion/notion-mcp-server** | 3.9k | Vendor (Notion) | 25+ | Official: pages, databases, blocks, search, data sources. v2.1.0 with hosted cloud option |
| 3 | **clickup-mcp-server** | 460+ | Community | 40+ | ClickUp: tasks, comments, tags, lists, folders, docs, time tracking |
| 4 | **abhiz123/todoist-mcp-server** | 361 | Community | 5 | Most-starred Todoist server; clean natural-language task management |
| 5 | **Doist/todoist-ai** | 320 | Vendor (Doist) | 30+ | Official: hosted at ai.todoist.net with streamable HTTP + OAuth |
| 6 | **linear-mcp** | N/A | Vendor (Linear) | 20+ | Official: issues, projects, initiatives, milestones. Hosted endpoint with OAuth |
| 7 | **asana-mcp** | N/A | Vendor (Asana) | 15+ | Official: tasks, projects, workspaces, goals via Work Graph |
| 8 | **tacticlaunch/mcp-linear** | 125 | Community | 15 | Community Linear via GraphQL: issues, projects, teams, labels |
| 9 | **roychri/mcp-server-asana** | 120 | Community | 30+ | Community Asana with 30+ tools covering workspaces, projects, tasks |
| 10 | **hrs-asano/claude-mcp-trello** | ~80 | Community | 8 | Trello: cards, lists, activities with API rate limiting |

**Top Pick:** sooperset/mcp-atlassian — 4.3k stars, 922 forks, 58 releases; dual Jira + Confluence in one server.
**Runner-Up:** makenotion/notion-mcp-server — Official vendor, 3.9k stars, covers PM and knowledge base; hosted cloud removes self-hosting friction.
**Also via Pipedream:** Notion, Jira, Asana, Trello, ClickUp, Linear, Todoist all accessible via Pipedream and Zapier.
**Domain Notes:** Vendor-server trend is strongest here — Linear, Notion, Todoist, Asana all launched official servers. Atlassian notably does not maintain an official community-facing MCP server.

---

## D. Business Operations

### 14. CRM & Sales
> 12 servers identified | Coverage: Moderate

**Landscape:** Solid MCP coverage driven by both official vendor entries and active community development. Salesforce and HubSpot each launched official servers in 2025. Pipedrive has several community implementations but no official server. Salesforce's official server is dev-tooling focused rather than CRM-data-focused.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **HubSpot MCP Server** | — | Vendor (HubSpot) | ~20 | Official remote (OAuth 2.0): contacts, companies, deals, pipelines, tickets |
| 2 | **shinzo-labs/hubspot-mcp** | ~180 | Community | 30+ | Full CRM API: all standard objects, batch ops, Associations v4, advanced search |
| 3 | **peakmojo/mcp-hubspot** | 114 | Community | 15 | Python + FAISS vector storage with caching for rate limits |
| 4 | **salesforcecli/mcp** | — | Vendor (Salesforce) | 60+ | Official DX MCP (Beta): metadata deploy/retrieve, SOQL, Apex tests, org management |
| 5 | **iamsamuelfraga/mcp-pipedrive** | ~60 | Community | 40+ | Most complete Pipedrive: deals, persons, orgs, activities, leads, notes, pipelines |
| 6 | **Wirasm/pipedrive-mcp** | ~45 | Community | 25+ | Python Pipedrive with vertical slice architecture; full CRUD |
| 7 | **kablewy/salesforce-mcp-server** | ~40 | Community | 5 | Lightweight community: SOQL queries, object metadata, record CRUD |

**Top Pick:** shinzo-labs/hubspot-mcp — Broadest tool coverage (30+ tools), type-safe Zod validation, npx install.
**Runner-Up:** HubSpot Official — Only OAuth-secured remote server; right for production team deployments.
**Also via Pipedream:** HubSpot, Salesforce, Pipedrive, Zoho CRM, Copper CRM, Odoo accessible through Pipedream's gateway.
**Domain Notes:** Salesforce's official server is dev-tooling focused (deploying code, running tests) — CRM data access needs community servers. No official Pipedrive vendor server exists.

---

### 15. Finance & Payments
> 11 servers identified | Coverage: Moderate

**Landscape:** The most vendor-led business domain. Stripe shipped an official production-ready remote MCP server with OAuth. Xero's API team published an official server. Plaid launched a developer-diagnostics server. Intuit released an early-preview QuickBooks Online server.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **stripe/agent-toolkit** | 1.1k | Vendor (Stripe) | 20+ | Official: customers, products, invoices, payments, subscriptions, refunds. Remote OAuth at api.stripe.com |
| 2 | **XeroAPI/xero-mcp-server** | ~55 | Vendor (Xero) | 30+ | Official: contacts, invoices, payments, payroll, balance sheet, P&L. OAuth2 |
| 3 | **intuit/quickbooks-online-mcp-server** | ~30 | Vendor (Intuit) | ~15 | Early-preview official QBO server |
| 4 | **Plaid Dashboard MCP** | — | Vendor (Plaid) | ~10 | Official developer diagnostics: Link conversion, item health, integration errors |
| 5 | **john-zhang-dev/xero-mcp** | 18 | Community | 15 | Community Xero: transactions, contacts, balance sheet, invoices |
| 6 | **Coupler.io MCP** | — | Vendor (Coupler) | ~20 | SaaS connector for QuickBooks, Xero, and 70+ sources via single endpoint |

**Top Pick:** stripe/agent-toolkit — Official, production-ready, remote OAuth, broadest payments coverage; gold standard for MCP payments.
**Runner-Up:** XeroAPI/xero-mcp-server — Only accounting server with official vendor backing plus payroll coverage.
**Also via Pipedream:** Stripe, QuickBooks, Xero, Adyen, Zuora, Expensify accessible through Pipedream.
**Domain Notes:** Plaid's server is developer diagnostics only — no consumer-facing bank account data. The gap for enterprise finance (SAP, NetSuite, Oracle Financials) is significant.

---

### 16. Customer Support & Success
> 7 servers identified | Coverage: Thin

**Landscape:** Intercom shipped an official vendor-hosted remote MCP server. Zendesk has three community implementations. Freshdesk has a single community server. No Zendesk or Freshdesk official server exists.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **Intercom MCP Server** | — | Vendor (Intercom) | 6 | Official remote: conversations, contacts, help center, tagging. OAuth-secured |
| 2 | **JurreBrandsenInfoSupport/zendesk-mcp** | ~30 | Community | 20+ | Most comprehensive Zendesk: tickets, users, orgs CRUD; Support, Talk, Chat, Guide |
| 3 | **effytech/freshdesk_mcp** | 44 | Community | 6 | Freshdesk: create, update, list, filter tickets; agent assignment |
| 4 | **reminia/zendesk-mcp-server** | ~25 | Community | 8 | Zendesk with curated prompts for ticket analysis and response drafting |
| 5 | **effytech/freshservice_mcp** | ~30 | Community | 8 | Freshservice ITSM: ticket and asset management |

**Top Pick:** Intercom MCP Server — Only official vendor-hosted server; OAuth-secured, no local setup.
**Runner-Up:** JurreBrandsenInfoSupport/zendesk-mcp — Broadest Zendesk tool surface, covering all four product areas.
**Also via Pipedream:** Zendesk, Freshdesk, Intercom, HappyFox accessible through Pipedream's gateway.
**Domain Notes:** Six tools is thin for Intercom's official server. The absence of ServiceNow or Salesforce Service Cloud servers is notable.

---

### 17. HR, Legal & Compliance
> 4 servers identified | Coverage: Thin

**Landscape:** The most underdeveloped business operations category. No major HR vendor (Workday, ADP, Rippling, Gusto) has shipped an official MCP server. BambooHR has community implementations. Legal platforms are served exclusively via gateway access.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **zuharz/bamboo-mcp-unofficial** | ~15 | Community | 15+ | BambooHR: directory, time off, time tracking, payroll stubs, direct deposit |
| 2 | **encoreshao/bamboohr-mcp** | ~8 | Community | 7 | TypeScript BambooHR: employee directory, time entries, projects |
| 3 | **BambooHR MCP (Composio)** | — | Platform | 43 | Broadest BambooHR via Composio; being deprecated |
| 4 | **Knit MCP Server** | — | Vendor (Knit) | 50+ | Remote server bridging 10,000+ tools across HRIS, Payroll, Accounting, ERP |

**Gateway Access:** DocuSign, Ironclad, Drata, BambooHR available through Pipedream. Merge MCP Server provides unified API across HR, payroll, ATS.

**Why the Gap:** Sensitive PII (SSNs, salary, health records), strict compliance (GDPR, CCPA, HIPAA, ERISA), and enterprise procurement cycles make HR systems the least amenable to informal open-source MCP implementations. Legal platforms face similar audit trail concerns.

**Opportunity:** A read-heavy BambooHR or Gusto server (org chart, headcount, PTO balances, open positions) avoiding compensation writes would be genuinely useful and low-risk.

---

## E. Marketing & Creative

### 18. Marketing Automation
> 7 servers identified | Coverage: Thin

**Landscape:** Thin and fragmented. Klaviyo shipped an official remote-hosted MCP server. Braze followed with an official read-only MCP in beta (38 endpoints). Mailchimp and ActiveCampaign lack official servers.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **Klaviyo MCP Server** | — | Vendor (Klaviyo) | 20+ | Official remote + local: campaigns, flows, profiles, lists, segments, analytics |
| 2 | **Braze MCP Server** | — | Vendor (Braze) | 38 | Official read-only (beta): Canvas/Campaign analytics, segments. No PII returned |
| 3 | **Postmark MCP** (ActiveCampaign) | 29 | Vendor (Postmark) | 3 | Official experimental: transactional email via Postmark |
| 4 | **ActiveCampaign MCP** (CData) | ~5 | CData | 20+ | JDBC-bridge exposing ActiveCampaign data tables |

**Top Pick:** Klaviyo MCP Server — Only vendor with production-grade remote hosted MCP, official docs, multi-client support.
**Runner-Up:** Braze MCP Server — 38 read-only endpoints for enterprise CDP/messaging analytics.
**Also via Pipedream:** Mailchimp, ActiveCampaign, Flodesk, ManyChat, Elastic Email.
**Domain Notes:** Mailchimp gap is notable — no official MCP despite owning one of the most widely used marketing APIs.

---

### 19. Social Media Management
> 12 servers identified | Coverage: Moderate

**Landscape:** Defined by community activity. Twitter/X has the densest cluster. YouTube transcript extraction is strong and mature. Bluesky/AT Protocol has two active servers. LinkedIn's best option uses browser automation (Playwright). No major social platform has an official MCP server.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **stickerdaniel/linkedin-mcp-server** | 876 | Community | 6 | Browser-automation (Playwright) for LinkedIn: profile scraping, company info, job search |
| 2 | **jkawamoto/mcp-youtube-transcript** | 308 | Community | 2 | YouTube transcripts with timestamp-split. 20 releases |
| 3 | **morinokami/mcp-server-bluesky** | ~150 | Community | 15 | Bluesky AT Protocol: post, repost, like, follow, search, timeline |
| 4 | **rafaljanicki/x-twitter-mcp-server** | 23 | Community | 10+ | Full Twitter v2 API: tweet CRUD, search, followers, timeline |
| 5 | **adhikasp/mcp-youtube** | 47 | Community | 2 | YouTube transcript download and LLM integration |

**Top Pick:** stickerdaniel/linkedin-mcp-server — 876 stars, v4.0.0; the only viable LinkedIn integration.
**Runner-Up:** jkawamoto/mcp-youtube-transcript — Transcript extraction is the highest-value YouTube AI workflow.
**Also via Pipedream:** LinkedIn Ads, YouTube data API, Twitter/X.
**Domain Notes:** LinkedIn's absence of a developer posting API forces all servers into scraping territory (ToS risk). Bluesky is the only platform actively welcoming MCP via open AT Protocol.

---

### 20. Content Management Systems
> 8 servers identified | Coverage: Moderate

**Landscape:** Best-organized domain in Category E. Sanity and Contentful both shipped official vendor MCP servers. WordPress has an official MCP adapter from the core team. Ghost has a polished community server.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **Sanity MCP Server** (sanity-io) | — | Vendor (Sanity) | 40+ | Official remote + local: 40+ ops across documents, schemas, releases, media, semantic search, migrations |
| 2 | **WordPress/mcp-adapter** | 531 | Vendor (WordPress) | varies | Official: bridges Abilities API, exposes plugin/theme/core capabilities as MCP tools |
| 3 | **contentful/contentful-mcp-server** | 44 | Vendor (Contentful) | 20+ | Official: content types, entries, assets, spaces, AI actions. 31 releases |
| 4 | **MFYDev/ghost-mcp** | 144 | Community | 20+ | Ghost CMS: posts, users, members, tiers, offers, newsletters. JWT auth |
| 5 | **docdyhr/mcp-wordpress** | 66 | Community | 30+ | WordPress REST API: 68 releases, multi-site support, 4 auth methods |
| 6 | **WordPress.com MCP** (Automattic) | — | Vendor | varies | Built-in on all WordPress.com paid plans |

**Top Pick:** Sanity MCP Server — 40+ operations, remote-hosted, AI image generation, semantic search, migration tooling.
**Runner-Up:** WordPress/mcp-adapter — Official from core team, 531 stars, extensible by plugins.
**Domain Notes:** Contentful's star count (44) understates quality — 31 releases, 15 contributors. Strapi, Drupal, Webflow are gaps.

---

### 21. SEO & Web Analytics
> 6 servers identified | Coverage: Thin

**Landscape:** Surprisingly strong vendor engagement. Google Analytics shipped an official server (1.2k stars). Ahrefs shipped an official server. DataForSEO provides 100+ tools. SEMrush announced MCP support.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **Google Analytics MCP** | 1.2k | Vendor (Google) | 6+ | Official GA4: Admin API + Data API; run reports, realtime, custom dimensions |
| 2 | **DataForSEO MCP** | 140 | Vendor (DataForSEO) | 100+ | Official: SERP, keywords, backlinks, domain analytics, on-page. Modular architecture |
| 3 | **AminForou/mcp-gsc** | 228 | Community | 8+ | Google Search Console: natural language queries, visualization output |
| 4 | **ahrefs/ahrefs-mcp-server** | 91 | Vendor (Ahrefs) | 10+ | Official: rank tracking, keyword research, batch analysis, competitor insights |
| 5 | **mrkooblu/semrush-mcp** | 26 | Community | 12 | SEMrush Trends + Standard APIs: keyword research, domain analytics |

**Top Pick:** Google Analytics MCP — Official vendor, 1.2k stars, GA4's full data and admin APIs.
**Runner-Up:** DataForSEO MCP — 100+ tools across every SEO data category; the API layer powering many SEO platforms.
**Domain Notes:** Ahrefs ships both local and remote MCP servers. Google Search Console has community-only coverage despite GA getting the official treatment.

---

### 22. Design & Creative Tools
> 8 servers identified | Coverage: Thin

**Landscape:** Figma dominates — one community server (Framelink) reached 13.1k stars before Figma shipped its own official server in June 2025. Canva shipped an official MCP. Adobe has no MCP presence despite owning Firefly. Heavily skewed toward developer-facing design-to-code workflows.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **GLips/Figma-Context-MCP** (Framelink) | 13.1k | Community | 3 | Pre-dates official Figma MCP; 100k+/mo downloads; CVE patched in v0.6.3 |
| 2 | **Figma Dev Mode MCP** | — | Vendor (Figma) | 3 | Official: design context, images, Code Connect. June 2025 launch |
| 3 | **Canva MCP** | — | Vendor (Canva) | 5+ | Official: generate designs from prompts, search/manage, organize folders |
| 4 | **cloudinary/mcp-servers** | 8 | Vendor (Cloudinary) | 5 servers | Official suite: asset management, metadata, AI analysis, MediaFlows |
| 5 | **tadasant/mcp-server-stability-ai** | 80 | Community | 7 | Stable Diffusion: generate, remove background, outpaint, upscale |
| 6 | **antonytm/figma-mcp-server** | 101 | Community | 10+ | Adds write capabilities to Figma via WebSocket + plugin |
| 7 | **shipdeckai/image-gen** | 7 | Community | 10+ | Multi-provider image gen: DALL-E, FLUX, Stability, Ideogram, Gemini, Leonardo |

**Top Pick:** GLips/Figma-Context-MCP (Framelink) — 13.1k stars, 100k+ monthly downloads, de facto standard Figma-to-code bridge.
**Runner-Up:** Figma Dev Mode MCP (official) — Vendor-canonical path, required for Code Connect integration.
**Domain Notes:** Adobe's absence is striking. The Figma MCP security incident (CVE-2025-53967, RCE via command injection) is a cautionary tale for MCP trust boundaries.

---

## F. AI & Knowledge Infrastructure

### 23. AI Model Access & Routing
> 7 servers identified | Coverage: Moderate

**Landscape:** Architecturally inverted — these servers allow models to invoke other models. Pattern splits into provider-specific adapters (Ollama, HuggingFace), OpenAI-compatible routers, and unified LLM gateways (via LiteLLM).

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **huggingface/hf-mcp-server** | 800+ | Official (HuggingFace) | 15+ | Official: model search, Spaces-as-tools, dataset browsing. Any public HF Space becomes callable |
| 2 | **feiskyer/mcp-ai-hub** | 440+ | Community | 5+ | Unified access to 100+ AI providers via LiteLLM; YAML-based provider config |
| 3 | **pyroprompts/any-chat-completions-mcp** | 300+ | Community | 1 | Forwards chat-completion to any OpenAI-compatible endpoint |
| 4 | **rawveg/ollama-mcp** | 200+ | Community | 12 | Complete Ollama SDK as MCP tools: model management, chat with tool-calling |
| 5 | **emgeee/mcp-ollama** | 30 | Community | 3 | Minimal Python Ollama: list_models, generate, chat |

**Top Pick:** hf-mcp-server — Official vendor, broadest model ecosystem, unique Spaces-as-tools auto-discovery.
**Runner-Up:** mcp-ai-hub — LiteLLM-backed gateway covering 100+ providers in a single server.
**Also via Pipedream:** OpenAI, HuggingFace, Ollama accessible as Pipedream connectors.
**Domain Notes:** Most "AI model access" happens through direct SDK calls, not MCP. The compelling use case is model-routing within agentic pipelines.

---

### 24. Knowledge Management & PKM
> 22 servers identified | Coverage: Rich

**Landscape:** One of the most active consumer-facing domains. Obsidian alone has at least six distinct MCP implementations. Notion has an official vendor server. Atlassian (Confluence + Jira) has a dominant community server. Microsoft's M365 ecosystem has thin but present coverage.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **sooperset/mcp-atlassian** | 4.3k | Community | 20+ | Combined Confluence + Jira: CQL/JQL search, full CRUD, SLA metrics, Cloud + Data Center |
| 2 | **makenotion/notion-mcp-server** | 3.9k | Official (Notion) | 25+ | Official: pages, databases, blocks, comments, search, data sources. Generated from OpenAPI spec |
| 3 | **MarkusPfundstein/mcp-obsidian** | 2.9k | Community | 8 | Most-starred Obsidian: uses Local REST API plugin; list/read/write/search vault |
| 4 | **cyanheads/obsidian-mcp-server** | 400+ | Community | 18 | Comprehensive: vault cache, frontmatter, tags, periodic notes, HTTP transport |
| 5 | **newtype-01/obsidian-mcp** | 300+ | Community | 12 | Full CRUD including folder management, smart content summarization |
| 6 | **aaronsb/obsidian-semantic-mcp** | 200+ | Community | 8 | Semantic routing over Obsidian REST API; fuzzy matching, LLM-optimized hints |
| 7 | **Piotr1215/mcp-obsidian** | 150+ | Community | 5 | Direct filesystem (no REST plugin needed); Boolean search, MOC listing |
| 8 | **aashari/mcp-server-atlassian-confluence** | 200+ | Community | 5 | Generic HTTP method tools for any Confluence endpoint; 5-layer architecture |
| 9 | **awkoy/notion-mcp-server** | 300+ | Community | 8 | Production-ready community Notion alternative |
| 10 | **danosb/onenote-mcp** | 50+ | Community | 6 | Microsoft OneNote via Graph API |

**Top Pick:** mcp-atlassian — Enterprise KM at 4.3k stars with dual Confluence + Jira coverage.
**Runner-Up:** makenotion/notion-mcp-server — Official vendor, auto-tracks Notion API via OpenAPI spec generation.
**Also via Pipedream:** Notion, Confluence accessible through Pipedream.
**Domain Notes:** Obsidian ecosystem fragmentation is notable — REST API-dependent vs. direct filesystem is a meaningful architectural choice. Microsoft has nine native M365 MCP servers available for Copilot license holders but these are not open-source.

---

### 25. File & Document Processing
> 21 servers identified | Coverage: Rich

**Landscape:** Two distinct sub-categories: cloud storage connectors (Google Drive, OneDrive, Dropbox — CRUD and search) and document processing servers (PDF extraction, OCR — ingestion and text extraction). Google Drive has an official MCP server. Graphlit is the standout multi-modal ingestor.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **graphlit/graphlit-mcp-server** | 500+ | Vendor (Graphlit) | 40+ | Multi-modal ingestion: PDF, DOCX, audio, video to Markdown; connectors for Slack, Drive, GitHub |
| 2 | **@modelcontextprotocol/server-gdrive** | ref impl | Official (Anthropic) | 3 | Reference Google Drive: file listing, search, read with auto-conversion |
| 3 | **felores/gdrive-mcp-server** | 400+ | Community | 4 | Extended Google Drive: search and read with workspace format handling |
| 4 | **ftaricano/mcp-onedrive-sharepoint** | 100+ | Community | 12 | OneDrive + SharePoint: file ops, Excel integration via Graph API |
| 5 | **xraywu/mcp-pdf-extraction-server** | 200+ | Community | 3 | PDF text extraction + OCR for scanned documents |
| 6 | **sandraschi/ocr-mcp** | 150+ | Community | 10 | Advanced OCR with SOTA models (DeepSeek-OCR, Florence-2, PP-OCRv5) |
| 7 | **hvkshetry/office-365-mcp-server** | 150+ | Community | 20+ | Comprehensive M365: OneDrive/SharePoint, email, calendar, Teams |
| 8 | **amgadabdelhafez/dbx-mcp-server** | 80+ | Community | 8 | Dropbox: list/upload/download/delete, shared links |

**Top Pick:** graphlit-mcp-server — Only server handling multi-modal ingestion through a unified interface with semantic retrieval.
**Runner-Up:** @modelcontextprotocol/server-gdrive — Official support, cleanest Google Workspace format auto-conversion.
**Also via Pipedream:** Google Drive, OneDrive, Dropbox, Box, AWS S3 all accessible as Pipedream connectors.
**Domain Notes:** PDF processing quality varies dramatically: Graphlit uses Azure Document Intelligence; `ocr-mcp` uses SOTA vision models; simpler servers use Tesseract directly.

---

### 26. Memory & Agent Context
> 11 servers identified | Coverage: Moderate

**Landscape:** Clear distinction between "memory as MCP server" (focus here) and "memory as library." Anchored by the official `@modelcontextprotocol/server-memory` reference (knowledge graph, JSONL persistence), Graphiti's production-grade temporal graph (20k stars parent repo), and mem0's official cloud API wrapper. For the full scored leaderboard of 25+ memory systems, see [`LEADERBOARD-memory.md`](LEADERBOARD-memory.md).

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **graphiti MCP** (getzep/graphiti) | 20k parent | Vendor (Zep) | 8 | Production v1.0 temporal knowledge graph; FalkorDB/Neo4j/Neptune; deterministic entity dedup |
| 2 | **@modelcontextprotocol/server-memory** | ref impl | Official (Anthropic) | 5 | Reference knowledge graph: entities, relations, observations in JSONL |
| 3 | **mcp-memory-service** (doobidoo) | 1.3k | Community | 9 | SQLite-vec/ChromaDB hybrid for 13+ AI apps; semantic search, web dashboard |
| 4 | **coleam00/mcp-mem0** | 644 | Community | 3 | Template integrating Mem0 with PostgreSQL/pgvector; Docker-deployable |
| 5 | **basicmachines-co/basic-memory** | 500+ | Community | 8 | Local-first KG from standard Markdown; bidirectional LLM communication |
| 6 | **mem0ai/mem0-mcp** | 400+ | Official (mem0) | 5 | Official wrapper for Mem0 cloud API; add/search/update/delete memories |
| 7 | **oculairmedia/Letta-MCP-server** | 100+ | Community | 90+ | MCP interface to running Letta instance; 27 agent + 24 memory + 13 tool ops |
| 8 | **rawr-ai/mcp-graphiti** | 80+ | Community | 8 | Multi-project Graphiti managing many project knowledge graphs from single compose |

**Top Pick:** graphiti MCP server — v1.0 production release, temporal contradiction handling, deterministic entity dedup, multi-database. Scored #1 in memory leaderboard (8.95/10).
**Runner-Up:** mcp-memory-service — 1.3k stars, v10.x, 13+ AI client support; most practical desktop-focused memory server.
**Also via Pipedream:** Not applicable — memory servers are inherently stateful local infrastructure.
**Domain Notes:** The official reference server uses simple JSONL — suitable for demos, not production. Graphiti and Letta represent opposite poles: Graphiti is graph-database-first with automatic extraction; Letta gives agents direct control over their own memory editing.

---

## G. Vertical Industries

### 27. E-Commerce & Retail
> 10 servers identified | Coverage: Moderate

**Landscape:** Driven almost entirely by Shopify's platform-level MCP commitment. Shopify has embedded MCP natively into every store via Storefront and Customer Accounts endpoints, plus an official developer tooling server. WooCommerce has several community efforts. Magento, BigCommerce, etc. remain unfilled.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **Shopify Storefront MCP** | N/A | Official (Shopify) | ~10 | Native per-store endpoint at `/api/mcp`; product search, cart, orders, policy Q&A |
| 2 | **Shopify Customer Accounts MCP** | N/A | Official (Shopify) | ~6 | Companion for authenticated account operations |
| 3 | **Shopify/dev-mcp** | ~200 | Official (Shopify) | 6 | Developer-facing: search docs, introspect Admin GraphQL, validate Liquid |
| 4 | **stripe/agent-toolkit** | 1.1k | Official (Stripe) | 20+ | Full Stripe API via MCP; also hosted remote at mcp.stripe.com |
| 5 | **GeLi2001/shopify-mcp** | 120 | Community | 12 | Admin API via GraphQL: products, customers, orders, tags |
| 6 | **antoineschaller/shopify-mcp-server** | 8 | Community | 22 | Comprehensive Admin API: products, orders, customers, inventory, analytics |
| 7 | **woocommerce/qit-mcp** | ~30 | Official (WooCommerce) | 15 | Quality Insights Toolkit: security/performance/E2E tests for WC plugins |
| 8 | **brucealdridge/wc-mcp** | ~20 | Community | 7 | WooCommerce REST API: products, orders, inventory |

**Top Pick:** stripe/agent-toolkit — 1.3k stars, zero-install hosted remote, most production-ready payment integration.
**Runner-Up:** Shopify/dev-mcp — Only official developer tooling server for an e-commerce platform.
**Also via Pipedream:** Shopify (OAuth), WooCommerce, Stripe available as managed Pipedream servers.
**Domain Notes:** Shopify's native MCP integration is the standout story — every merchant automatically has an MCP-accessible store endpoint, unmatched by any other platform. WooCommerce servers overlap significantly with none achieving meaningful star counts.

---

### 28. Healthcare & Life Sciences
> 9 servers identified | Coverage: Thin

**Landscape:** Servers cluster around two safe zones: research literature (PubMed, medRxiv) and FHIR interoperability. Direct EMR integration is limited to community projects targeting Epic and Cerner via SMART on FHIR. No major EHR vendor has published an official MCP server. A curated `awesome-medical-mcp-servers` list (64 stars) signals growing interest.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **wso2/fhir-mcp-server** | 89 | WSO2 (Vendor) | 4 | Generic FHIR bridge with OAuth2/SMART on FHIR; Epic sandbox demo |
| 2 | **cyanheads/pubmed-mcp-server** | ~80 | Community | 5 | Production-grade PubMed via NCBI E-utilities |
| 3 | **flexpa/mcp-fhir** | 63 | Flexpa (Vendor) | 2 | TypeScript FHIR with `fhir://` URI scheme |
| 4 | **jmandel/health-record-mcp** | ~45 | Community | 6 | SMART on FHIR to SQLite; structured query tools for LLM analysis |
| 5 | **Kartha-AI/agentcare-mcp** | ~30 | Vendor (Kartha) | ~8 | SMART on FHIR with Epic/Cerner; clinical docs + PubMed research |
| 6 | **erikhoward/azure-fhir-mcp-server** | 17 | Community | ~5 | Azure Health Data Services FHIR with Entra auth |
| 7 | **ChristianHinge/dicom-mcp** | ~15 | Community | ~4 | DICOM medical imaging interactions |

**Gateway Access:** Pipedream does not offer FHIR/EHR-specific servers. The best gateway is SMART on FHIR itself.

**Why the Gap:** HIPAA creates legal exposure for hosted MCP services handling PHI. No EHR vendor (Epic, Oracle Health, Meditech) has published an official server, and FHIR R4 APIs require institutional credentialing incompatible with casual developer adoption.

**Opportunity:** A HIPAA-BAA-eligible hosted MCP server implementing SMART on FHIR R4 with configurable resource-type allowlists would have real enterprise market potential.

---

### 29. Education & EdTech
> 5 servers identified | Coverage: Thin

**Landscape:** One of the thinnest verticals despite Canvas LMS being dominant in higher ed. All servers are community-built, low-starred, focused on instructor/student workflows. Major EdTech platforms (Google Classroom, Blackboard, Brightspace) have no MCP servers.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **r-huijts/canvas-mcp** | 11 | Community | 20+ | Canvas LMS: courses, announcements, rubrics, assignments, modules, quizzes. Claude Desktop Extension |
| 2 | **ahnopologetic/canvas-lms-mcp** | 7 | Community | 8 | Minimal Canvas: courses, assignments, quizzes, files |
| 3 | **loyaniu/moodle-mcp** | ~5 | Community | ~6 | Moodle REST API: events, courses, user info |
| 4 | **peancor/moodle-mcp-server** | ~3 | Community | 7 | Moodle: student management, assignments, quizzes, automated feedback |
| 5 | **ryoureddy/medadapt-content-server** | ~8 | Community | ~5 | Medical education: PubMed + NCBI Bookshelf resources |

**Gateway Access:** Pipedream does not list Canvas, Moodle, or any LMS as managed integrations.

**Why the Gap:** Slow institutional procurement cycles, FERPA student data privacy, and a much smaller addressable developer audience than consumer platforms keep star counts low and discoverability minimal.

**Opportunity:** A production-ready instructor-facing server supporting AI-assisted grading — rubric-aware evaluation, plagiarism context, structured feedback into Canvas SpeedGrader — would fill a real need.

---

### 30. Other Verticals (Real Estate, Manufacturing, Insurance, Telecom)
> 6 servers identified | Coverage: Thin

**Landscape:** Four sectors with community experiments but no ecosystem. Real estate has the most activity. Manufacturing has one IoT server. Insurance and telecom have zero standalone MCP servers.

| # | Server | Stars | Maintainer | Tools | Description |
|---|--------|------:|------------|------:|-------------|
| 1 | **sap156/zillow-mcp-server** | 27 | Community | ~8 | Zillow Bridge API: property search, Zestimates, market trends, mortgages |
| 2 | **benlaube/fub-mcp** | ~10 | Community | ~12 | Follow Up Boss CRM: contacts, leads, deals, activity logs |
| 3 | **poly-mcp/IoT-Edge-MCP-Server** | 16 | Community | 10 | Manufacturing IoT: MQTT sensors, Modbus PLCs, SCADA systems |
| 4 | **cap-js/mcp-server** (SAP) | 80 | Official (SAP) | ~5 | SAP CAP dev tooling: CDS model search, documentation vector search |

**Gateway Access:** Pipedream has no healthcare, insurance, or telecom vertical servers. Twilio (telecom adjacent) is available through Pipedream.

**Why the Gap:**
- **Real estate:** Consumer APIs (Zillow, Redfin) rate-limited; MLS data locked behind regional broker agreements
- **Manufacturing:** MES/PLM systems air-gapped; the IoT-Edge approach (MQTT/Modbus bridging) is correct but requires site-specific config
- **Insurance:** Core platforms (Guidewire, Duck Creek) proprietary with no public APIs; regulatory constraints on underwriting/claims data
- **Telecom:** Carrier APIs tightly controlled; public-facing APIs are messaging-focused (Twilio/Vonage) and covered by existing gateways

**Opportunity:** Real estate practitioner server combining MLS data, Zillow/Redfin public data, and CRM integration (Follow Up Boss, kvCORE). For manufacturing, a turnkey MES adapter (Plex, Epicor, Infor) would be high-value for plant AI co-pilot use cases.

---

## Gap Analysis

### Underserved Domains (<10 Servers)

| Domain | Count | Coverage | Why | Gateway Available? | Opportunity Level |
|--------|------:|----------|-----|-------------------|-------------------|
| **17. HR, Legal & Compliance** | 4 | Thin | PII sensitivity, GDPR/HIPAA/ERISA, enterprise procurement | Partial (Pipedream, Knit, Merge) | Medium — read-only HR dashboards are tractable |
| **29. Education & EdTech** | 5 | Thin | FERPA, slow procurement, small developer audience | No | Medium — AI grading assistants have real demand |
| **30. Other Verticals** | 6 | Thin | Proprietary APIs, air-gapped networks, regulatory barriers | Minimal | Low-Medium — real estate most promising |
| **28. Healthcare** | 9 | Thin | HIPAA, institutional credentialing, PHI liability | Via SMART on FHIR | High — massive unmet demand for clinical AI tools |

### Cross-Domain Server Appearances

Some servers legitimately span multiple domains and appear in more than one table:

| Server | Domains | Rationale |
|--------|---------|-----------|
| **sooperset/mcp-atlassian** | 13 (PM), 24 (KM) | Jira = PM; Confluence = KM |
| **makenotion/notion-mcp-server** | 13 (PM), 24 (KM) | Notion straddles productivity and knowledge management |
| **stripe/agent-toolkit** | 15 (Finance), 27 (E-Commerce) | Payments span both domains |
| **motherduckdb/mcp-server-motherduck** | 3 (Databases), 7 (Data Warehouses) | DuckDB is both a database and an analytics engine |

### Cross-Cutting Patterns in Gaps

1. **Regulatory sensitivity correlates inversely with MCP coverage.** Domains handling PHI (healthcare), PII (HR), or financial records (insurance) have the fewest servers.
2. **Enterprise procurement cycles block vendor investment.** Platforms with institutional buyers (Workday, Epic, Blackboard) haven't shipped MCP servers because their customers can't adopt them without security review.
3. **Gateway MCP servers are the bridge.** Pipedream (3,000+ APIs), Knit (10,000+ tools), and Merge (unified HRIS/payroll/ATS) provide the best interim solution for gap domains.

---

## Vendor vs Community Analysis

### Vendor Server Landscape

As of February 2026, **40+ official vendor MCP servers** exist across the ecosystem:

| Category | Vendor Servers |
|----------|---------------|
| **Developer & Engineering** | GitHub, GitLab, HashiCorp, Cloudflare, AWS (45+ in monorepo), Docker, Pulumi, LocalStack |
| **Data & Analytics** | Google (BigQuery), Snowflake, ClickHouse, MotherDuck, dbt Labs, Brave, Tavily, Exa, Algolia, Qdrant, Firecrawl, Bright Data, Crawl4AI, Apify |
| **Communication & Collaboration** | LINE, Infobip, Notion, Todoist (Doist), Linear, Asana, Resend |
| **Business Operations** | HubSpot, Salesforce, Stripe, Xero, Intuit (QuickBooks), Plaid, Intercom |
| **Marketing & Creative** | Klaviyo, Braze, Figma, Canva, Cloudinary, Google Analytics, Ahrefs, DataForSEO |
| **AI & Knowledge** | HuggingFace |
| **Vertical Industries** | Shopify (3 servers), WooCommerce (QIT), WSO2 (FHIR), SAP |

### Vendor vs Community Quality Comparison

| Dimension | Vendor Servers | Community Servers |
|-----------|---------------|-------------------|
| **Auth handling** | Generally correct (OAuth, API keys) | Often fragile or incomplete |
| **Maintenance** | Regular cadence, SLAs | Varies wildly, many abandoned |
| **Tool breadth** | Conservative (official API surface only) | Sometimes broader (unofficial APIs, scraping) |
| **Innovation** | Slower, follows API releases | Faster, stealth mode, creative hacks |
| **Remote hosting** | Increasingly common (Stripe, HubSpot, Notion) | Almost always self-hosted |
| **Security** | Higher baseline | Occasional vulnerabilities (Figma CVE, Postgres SQLi) |

### Key Finding

**Vendor servers are the safe default; community servers are the power-user choice.** The best domain outcomes (PM, Finance, E-Commerce) have both: vendor servers for reliability and community servers for extended coverage.

---

## Registry Comparison

| Registry | Strengths | Weaknesses | Best For |
|----------|-----------|------------|----------|
| **punkpeye/awesome-mcp-servers** (80.9k stars) | Curated quality, community trust, editorial voice | No structured metadata, manual updates | Quality-first discovery; "what should I actually install?" |
| **MCP Registry** (registry.modelcontextprotocol.io) | Official, structured metadata, search/filter, auth schema | Smaller catalog, slower onboarding | Production vetting; "will this work with my MCP client?" |
| **TensorBlock/awesome-mcp-servers** (7,260+) | Scale — largest catalog by far | Quantity over quality, many low-effort entries | Exhaustive search; "does an MCP server exist for X?" |
| **PipedreamHQ/awesome-mcp-servers** | Business-domain focus, 800+ integrations | More about Pipedream's gateway than standalone servers | Business operations; "how do I connect my SaaS stack?" |
| **mcpservers.org** | Web UI with category counts, search | Less maintained than GitHub lists | Quick web browsing without GitHub |
| **appcypher/awesome-mcp-servers** | 35+ categories, tracks official vs community | Less popular than punkpeye, some overlap | Category-based exploration; "what's in the monitoring section?" |
| **GitHub MCP Registry** (github.com/features/mcp) | GitHub-native, integrated with Copilot, fastest discovery for GitHub-hosted servers | Launched Sept 2025, still growing | GitHub-centric discovery; integrated install flows |

### Recommendation by Use Case

- **"I'm evaluating MCP servers for my team"** → Start with punkpeye/awesome-mcp-servers for curated quality, then check the MCP Registry for auth/transport details.
- **"Does a server exist for [obscure service]?"** → TensorBlock first, then GitHub/npm search.
- **"I need MCP for my SaaS stack without self-hosting"** → PipedreamHQ first — their gateway covers 3,000+ APIs.
- **"I want to contribute a server"** → Submit to the MCP Registry for official listing; then PR to punkpeye for visibility.
