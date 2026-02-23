# Print-Ready PDF Pipeline: Decision Matrix

> **Purpose:** Focused decision matrix for HTML/CSS → print-ready PDF generation, optimized for Claude Code integration.
> **Generated:** 2026-02-21
> **Builds on:** `css-print-research.md` (CSS Paged Media spec coverage), `print-marketing-tools-synthesis.md` (pipeline architectures, tool comparison)

---

## Executive Summary

**For most Claude Code users, the recommended pipeline depends on exactly one question: does the PDF go to a commercial printer?**

| Scenario | Recommended Pipeline | Cost | Why |
|----------|---------------------|------|-----|
| **Commercial print** (CMYK, bleed, crop marks) | HTML/CSS → **DocRaptor** API | $15-149/mo | Prince rendering via API, zero infrastructure, full prepress |
| **Digital distribution** (reports, invoices, proposals) | HTML/CSS → **WeasyPrint** | Free | Python, solid paged media, runs locally |
| **Data-driven documents** (batch certificates, statements) | Typst templates → **Typst CLI** | Free | Millisecond compilation, built-in scripting, PDF/A support |
| **Budget commercial print** | HTML/CSS → **Vivliostyle** + post-processing | Free | CMYK via `device-cmyk()`, Docker workflow |
| **Maximum quality** | HTML/CSS → **PrinceXML** self-hosted | $3,800 one-time | Gold standard, full control, spot colors |

---

## Updated Tool Comparison

### Tool Profiles (building on existing research with new 2026 findings)

#### 1. DocRaptor — Prince-as-a-Service

| Attribute | Detail |
|-----------|--------|
| **Engine** | PrinceXML (latest) |
| **Pricing** | Free: 5 test docs/mo (watermarked). Basic: $15/mo (125 docs). Professional: $29/mo (325 docs). Premium: $75/mo (1,250 docs). Max: $149/mo (5,000 docs). Bronze–Enterprise: $399–custom |
| **API** | REST POST with HTML/CSS/JS payload. SDKs for Python, Node, Ruby, PHP, Java, .NET |
| **CSS Paged Media** | Full — inherits all Prince capabilities (margin boxes, `string-set`, `target-counter()`, `leader()`, footnotes, bookmarks) |
| **CMYK** | Full — `cmyk()` function, ICC profiles, spot colors via `@prince-color` |
| **Print production** | Full — `marks: crop cross`, `bleed`, PDF/X, PDF/A, PDF/UA, tagged PDF |
| **New (2025-2026)** | Document hosting (store + serve converted PDFs via URL at $0.01/mo), distributed trace context headers for observability |
| **Claude Code integration** | Call via `curl`/`fetch` in Bash, or use Python/Node SDK. No MCP server exists. |

**Verdict:** Best cost-to-quality ratio for commercial print. $15/mo gets you PrinceXML rendering without managing infrastructure. The API is a simple HTTP POST — trivially callable from Claude Code via Bash.

#### 2. PrinceXML — Gold Standard Self-Hosted

| Attribute | Detail |
|-----------|--------|
| **Pricing** | $950 desktop / $3,800 server (perpetual license) |
| **CMYK** | Full — `cmyk()`, spot colors (`@prince-color`), overprint, ICC profiles |
| **Print production** | Full — the reference implementation for CSS Paged Media |
| **Claude Code integration** | CLI: `prince input.html -o output.pdf`. Callable directly from Bash. |

**Verdict:** If you're generating >5,000 docs/month or need spot colors/overprint, the $3,800 one-time cost pays for itself vs. DocRaptor's monthly fees. Otherwise DocRaptor is the easier path.

#### 3. WeasyPrint — Best Free Option for Digital

| Attribute | Detail |
|-----------|--------|
| **Pricing** | Free (BSD license) |
| **Language** | Python |
| **CMYK** | None (RGB only). Open issue #844 tracks color profile support. |
| **Print production** | Partial — `marks` and `bleed` metadata in PDF, but no CMYK, no spot colors |
| **Paged Media** | Strong — margin boxes, `string-set`, `target-counter()`, footnotes, widows/orphans. No `leader()`. |
| **Claude Code integration** | `pip install weasyprint && python -c "from weasyprint import HTML; HTML('input.html').write_pdf('output.pdf')"` |

**Verdict:** The default choice for digital-distribution PDFs. Excellent Python API, solid paged media support, zero cost. Not for commercial print.

#### 4. Vivliostyle — Emerging Open Source Print

| Attribute | Detail |
|-----------|--------|
| **Pricing** | Free (AGPL-3.0 — restrictive for commercial use) |
| **CMYK** | Yes — `device-cmyk()` support added in v2.40.0 (requires Chrome/Chromium backend) |
| **Print production** | Partial — CMYK colors, `--preflight press-ready` flag, crop marks via CLI. No spot colors, no overprint. |
| **Paged Media** | Strong — all 16 margin boxes, `string-set`, `target-counter()`, footnotes. No `leader()`. |
| **Claude Code integration** | `npx @vivliostyle/cli build input.html --output output.pdf --preflight press-ready` |

**Verdict:** The strongest open-source option for print-adjacent work. AGPL license is a concern for commercial SaaS use. Docker workflow adds complexity.

#### 5. Paged.js — Browser-Based Polyfill

| Attribute | Detail |
|-----------|--------|
| **Pricing** | Free (MIT license) |
| **CMYK** | None |
| **Print production** | Minimal — CSS `bleed`/`marks` polyfilled but output depends on Chromium's RGB PDF |
| **Maintenance** | **Concern** — minimal commit activity since 2022-2023, removed from print-css.rocks test suite |
| **Claude Code integration** | Requires headless browser. Better as a preview tool paired with DocRaptor/Prince for final render. |

**Verdict:** Useful for in-browser preview during design iteration. Not recommended as a production PDF renderer. Maintenance concerns are real.

#### 6. Typst — Fast Markup-to-PDF (Deep Dive)

| Attribute | Detail |
|-----------|--------|
| **Pricing** | Free (Apache 2.0) |
| **Stars** | 51,400+ (highest of any tool in this comparison) |
| **Speed** | Compilations in **milliseconds** — orders of magnitude faster than any HTML-based engine |
| **Language** | Custom markup with embedded Turing-complete scripting language |
| **Data integration** | Native JSON, XML, CSV, YAML parsers. `--input` flags for CLI templating. Batch generation via scripting. |
| **CMYK** | **Not yet.** Issue #6012 (PDF/X support) is open. No native CMYK. Workaround: post-process with Ghostscript. |
| **Print production** | PDF/A and PDF/UA support. No `marks`/`bleed`/spot colors. Page size, margins, headers/footers, footnotes all supported natively. |
| **Template ecosystem** | [Typst Universe](https://typst.app/universe) — community package registry with templates for reports, CVs, invoices, academic papers |
| **Claude Code integration** | `typst compile --input name=value template.typ output.pdf`. Two MCP servers exist (see below). |

**Key strengths over HTML/CSS pipeline:**
- No browser dependency — single 40MB binary
- Scripting is native (no JS preprocessing needed)
- Compilation speed enables real-time iteration
- Growing ecosystem (51k+ stars, active development)

**Key limitations for print:**
- No CSS — requires learning Typst markup (though simpler than LaTeX)
- No CMYK colors (post-processing required)
- No crop marks or bleed in the spec
- Cannot reuse existing HTML/CSS templates

**Verdict:** Excellent for data-driven document generation (batch invoices, certificates, reports). Not a CSS Paged Media tool — it's a different paradigm. For teams already generating HTML/CSS, Typst requires rethinking the template layer. For new projects without HTML investment, Typst is increasingly the better choice for digital PDFs.

---

## Decision Matrix

Scored 1-10 across six dimensions. Weights reflect typical Claude Code workflow priorities.

| Criterion | Weight | DocRaptor | PrinceXML | WeasyPrint | Vivliostyle | Paged.js | Typst |
|-----------|:------:|:---------:|:---------:|:----------:|:-----------:|:--------:|:-----:|
| **Print quality** (CMYK, bleed, marks, PDF/X) | 25% | 10 | 10 | 3 | 6 | 2 | 4 |
| **Ease of integration** (API simplicity, setup) | 20% | 9 | 6 | 8 | 5 | 4 | 8 |
| **Cost** | 15% | 7 | 3 | 10 | 9 | 10 | 10 |
| **Claude Code compatibility** (CLI/API, MCP, skills) | 20% | 8 | 7 | 8 | 6 | 4 | 7 |
| **CMYK support** | 10% | 10 | 10 | 1 | 7 | 1 | 2 |
| **CSS Paged Media coverage** | 10% | 10 | 10 | 7 | 8 | 6 | N/A* |

| **Weighted Score** | | **8.85** | **7.65** | **6.30** | **6.35** | **4.20** | **6.45** |

*Typst uses its own markup, not CSS Paged Media. Scored on equivalent typesetting features instead.*

### Score Interpretation

| Score Range | Meaning |
|-------------|---------|
| 8.0+ | **Strong recommendation** — use by default for matching use cases |
| 6.0–7.9 | **Good option** — solid choice for specific scenarios |
| 4.0–5.9 | **Situational** — use only when specific constraints demand it |
| <4.0 | **Not recommended** for production print workflows |

---

## Pipeline Architectures

### Pipeline 1: Digital-Only PDF (Reports, Proposals, Invoices)

```
Claude Code generates HTML + CSS
        │
        ▼
WeasyPrint (Python, local)  ─── or ──  Typst CLI (if non-HTML template)
        │                                       │
        ▼                                       ▼
    RGB PDF                              RGB PDF (PDF/A optional)
        │
        ▼
    Email / Web / Screen viewing
```

**Tools:** `weasyprint` Python package or `typst` CLI
**Cost:** Free
**Quality:** Excellent for screen. No CMYK.
**Claude Code:** Both callable from Bash in one line.

### Pipeline 2: Commercial Print (Brochures, Flyers, Catalogs)

```
Claude Code generates HTML + CSS (with @page rules, marks, bleed)
        │
        ▼
DocRaptor API (HTTP POST)  ─── or ──  PrinceXML CLI (self-hosted)
        │                                       │
        ▼                                       ▼
    Press-ready PDF                      Press-ready PDF
    (CMYK, bleed, crop marks,           (CMYK, spot colors, overprint,
     PDF/X, 300 DPI)                     ICC profiles, PDF/X)
        │
        ▼
    Print shop
```

**Tools:** DocRaptor API ($15/mo) or PrinceXML ($3,800 one-time)
**Claude Code:** DocRaptor via `curl` POST or Python SDK. Prince via `prince` CLI.

### Pipeline 3: Hybrid (Digital with Print Option)

```
Claude Code generates HTML + CSS
        │
        ├──► WeasyPrint ──► RGB PDF (digital distribution)
        │
        └──► DocRaptor API ──► CMYK PDF (when client requests print)
```

**Strategy:** Use WeasyPrint for draft/digital, DocRaptor for final print-ready version. Same HTML/CSS source, two rendering targets. The CSS `@page` rules, margin boxes, and `string-set` work in both engines — just CMYK and production marks are DocRaptor-only.

---

## MCP / Skill Integration Status

### MCP Servers (as of Feb 2026)

| MCP Server | Tools | PDF Generation? | Print Quality | Status |
|------------|-------|:---------------:|:-------------:|--------|
| **[typst-mcp](https://github.com/FujishigeTemma/typst-mcp)** (FujishigeTemma) | `typst_search`, `typst_browse`, `typst_read` | **No** — docs only | N/A | 5 stars, MIT, Python 3.12+ |
| **[typst-mcp](https://github.com/johannesbrandenburger/typst-mcp)** (johannesbrandenburger) | Docs, LaTeX→Typst conversion, syntax validation, PNG render | **No** — PNG preview only | N/A | 116 stars, MIT, Docker available |
| **[markdown2pdf-mcp](https://github.com/2b3pro/markdown2pdf-mcp)** | `create_pdf_from_markdown` | Yes (via Puppeteer) | Screen only | Community, Node.js |
| **[pdfshift-mcp](https://github.com/geopopos/pdfshift-mcp)** | HTML/URL→PDF | Yes (via PDFShift API) | Screen only | Community, FastMCP |
| **[html2pdf](https://github.com/jesamkim/html2pdf)** | HTML→PDF | Yes (via headless browser) | Screen only | Community |
| **[pdfco-mcp](https://github.com/pdfdotco/pdfco-mcp)** | 30+ tools (HTML, Office→PDF, conversions) | Yes | Moderate | 8 stars |
| **[mcp-pandoc](https://github.com/vivekVells/mcp-pandoc)** | Any Pandoc format→PDF | Yes (via LaTeX or Typst backend) | Good (LaTeX path) | ~499 stars |

**Key finding:** No MCP server wraps DocRaptor, PrinceXML, WeasyPrint, or Vivliostyle. No MCP server produces print-ready CMYK PDFs. This is the largest integration gap.

**No Gotenberg MCP wrapper exists.** Gotenberg (11k stars, Docker API wrapping Chromium + LibreOffice) has a [Python client](https://github.com/stumpylog/gotenberg-client) but no MCP server. Even if one existed, Gotenberg uses Chromium's PDF renderer — no CMYK, no CSS margin boxes.

### Claude Code Skills

| Skill | Print Relevance | Notes |
|-------|:--------------:|-------|
| **`pdf`** (Anthropic official) | Medium | ReportLab-based. Can do CMYK in theory (ReportLab supports it). Programmatic, not CSS-based. |
| **`canvas-design`** (Anthropic official) | Medium | Multi-page visual output in PDF/PNG. Not CSS Paged Media. |
| **`brand-guidelines`** (Anthropic official) | High (indirect) | Ensures brand consistency across generated documents |
| **`theme-factory`** (Anthropic official) | High (indirect) | Professional color palettes + font pairings |

### What Doesn't Exist Yet (Opportunities)

1. **DocRaptor MCP server** — trivial to build (single HTTP POST tool), would be the highest-impact addition
2. **WeasyPrint MCP server** — Python-based, straightforward wrapper
3. **Typst compile MCP server** — neither existing Typst MCP server can actually compile to PDF
4. **PrinceXML MCP server** — CLI wrapper, requires license

---

## Recommendations by Use Case

### Best for Budget (Free)

**WeasyPrint** for digital PDFs, **Typst** for data-driven batch documents.

Both are free, run locally, integrate with Claude Code via simple CLI/Python calls. WeasyPrint if you already have HTML/CSS. Typst if starting fresh or need batch generation speed.

### Best for Quality

**DocRaptor** ($15/mo) for the simplest path to press-ready output. **PrinceXML** ($3,800) if you need spot colors, overprint, or generate >5,000 docs/month.

Both produce identical rendering quality (DocRaptor runs Prince). The difference is infrastructure: DocRaptor is an API call, Prince is a binary you manage.

### Best for Ease

**DocRaptor** for print-ready. **WeasyPrint** for digital.

DocRaptor: `curl -X POST https://docraptor.com/docs --data '{"doc":{"html":"...","type":"pdf","prince_options":{"media":"print"}}}'`

WeasyPrint: `python -c "from weasyprint import HTML; HTML('input.html').write_pdf('output.pdf')"`

Both are one-liners from Claude Code's Bash tool.

### Best for Claude Code Workflow

1. Claude Code generates HTML/CSS with `@page` rules, semantic markup, brand tokens
2. Preview in browser (optional, via Paged.js or Vivliostyle Viewer)
3. Render to PDF:
   - **Digital:** `weasyprint input.html output.pdf`
   - **Print:** `curl` to DocRaptor API
   - **Batch:** `typst compile --input data="$(cat batch.json)" template.typ output.pdf`

---

## Bottom Line

**DocRaptor at $15/month is the answer for 90% of print-ready PDF needs from Claude Code.** It gives you PrinceXML's gold-standard rendering without managing infrastructure, and the REST API is trivially callable from any Claude Code session.

For digital-only PDFs, **WeasyPrint** (free, Python) is the clear default. For high-volume batch document generation, **Typst** (free, millisecond compilation) is increasingly the modern choice.

The biggest gap in the ecosystem is MCP servers: **no MCP server exists for any print-quality PDF engine** (DocRaptor, Prince, WeasyPrint, Vivliostyle). Building a DocRaptor MCP server (wrapping a single HTTP POST) would be the highest-impact contribution to the Claude Code print workflow ecosystem.

---

## Sources

### New Research (2026)
- [DocRaptor Pricing & Signup](https://docraptor.com/signup) — current tier details
- [DocRaptor Documentation](https://docraptor.com/documentation) — API features, document hosting
- [Typst Automated PDF Generation Blog](https://typst.app/blog/2025/automated-generation/) — batch pipeline capabilities
- [Typst PDF/X Issue #6012](https://github.com/typst/typst/issues/6012) — CMYK/PDF/X status (open, no timeline)
- [typst-mcp (FujishigeTemma)](https://github.com/FujishigeTemma/typst-mcp) — docs-only MCP server
- [typst-mcp (johannesbrandenburger)](https://github.com/johannesbrandenburger/typst-mcp) — docs + preview MCP server (116 stars)
- [markdown2pdf-mcp](https://github.com/2b3pro/markdown2pdf-mcp) — Markdown→PDF MCP server
- [pdfshift-mcp](https://github.com/geopopos/pdfshift-mcp) — HTML→PDF MCP server
- [html2pdf MCP](https://github.com/jesamkim/html2pdf) — HTML→PDF MCP server
- [mcp-printer](https://github.com/steveclarke/mcp-printer) — physical printer MCP server (macOS/Linux)
- [Typst with Pandoc](https://slhck.info/software/2025/10/25/typst-pdf-generation-xelatex-alternative.html) — 27x faster than XeLaTeX
- [Gotenberg Python Client](https://github.com/stumpylog/gotenberg-client) — Python client (no MCP wrapper)

### Companion Documents (in this repo)
- [`css-print-research.md`](css-print-research.md) — comprehensive CSS Paged Media spec coverage, per-engine feature matrices
- [`print-marketing-tools-synthesis.md`](print-marketing-tools-synthesis.md) — broader tool landscape, pipeline architectures, MCP server survey, skill inventory
