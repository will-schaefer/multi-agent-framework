# Print Marketing Strategy Scorecard

> **Context:** Design team with graphic designer producing print marketing materials (brochures, flyers, sell sheets, one-pagers). Two output formats: PPTX → PDF and HTML/CSS → PDF. Tool chaining is acceptable.

---

## Scoring Framework

Each strategy scored 1-10 on 8 dimensions:

| Dimension | What It Measures | Weight |
|-----------|-----------------|:------:|
| **Print Quality** | CMYK, bleed, crop marks, 300 DPI, PDF/X, spot colors | 20% |
| **Agent Autonomy** | How much can Claude do without human intervention | 15% |
| **Designer Experience** | How comfortable is the review/refine workflow for a graphic designer | 15% |
| **Setup Complexity** | How hard is it to get the pipeline running (inverse: 10 = trivial) | 10% |
| **Cost** | Monthly/annual cost for the toolchain (inverse: 10 = free) | 10% |
| **Output Flexibility** | PDF, PPTX, HTML, images, multiple formats from one source | 10% |
| **Batch/Scale** | VDP, mail merge, template population at scale | 10% |
| **Durability** | Will this stack still work in 2-3 years? Maturity, maintenance, community | 10% |

**Composite Score** = weighted average across all 8 dimensions.

---

## The 8 Strategies

### Strategy 1: HTML/CSS → DocRaptor (Prince API) → Press-Ready PDF

```
Claude + brand-guidelines + theme-factory skills
    → Generates HTML/CSS with @page rules
    → Paged.js (browser preview for designer)
    → DocRaptor API renders to PDF
    → Press-ready PDF (CMYK, bleed, crop marks, PDF/X)
```

| Dimension | Score | Rationale |
|-----------|:-----:|-----------|
| Print Quality | **10** | Prince engine = full CMYK, bleed, crop marks, PDF/X, spot colors, ICC profiles |
| Agent Autonomy | **9** | Claude generates complete HTML/CSS. Only needs designer review, not creation |
| Designer Experience | **7** | Reviews in browser via Paged.js. No InDesign/Illustrator comfort zone. CSS knowledge helps |
| Setup Complexity | **8** | DocRaptor is just an API call. Paged.js is a script tag. Minimal infrastructure |
| Cost | **7** | DocRaptor $15-149/mo depending on volume. Skills are free |
| Output Flexibility | **6** | PDF primary. HTML as byproduct. No native PPTX |
| Batch/Scale | **9** | API-driven = trivially scriptable. Template + JSON data = batch VDP |
| Durability | **9** | Prince has been the gold standard for 15+ years. DocRaptor is stable SaaS |

**Composite: 8.35 / 10**

---

### Strategy 2: Claude → InDesign MCP → Designer → PDF/X

```
Claude Agent
    → InDesign MCP Server (35+ tools)
    → Graphic Designer refines in InDesign
    → InDesign exports to PDF/X
```

| Dimension | Score | Rationale |
|-----------|:-----:|-----------|
| Print Quality | **10** | InDesign = industry gold standard for prepress. CMYK, spot colors, overprint, PDF/X |
| Agent Autonomy | **6** | Agent populates content and styles, but designer does significant layout refinement |
| Designer Experience | **10** | Designer works in InDesign — the tool they already know and love |
| Setup Complexity | **5** | Requires InDesign 2025+, MCP server setup, macOS (ExtendScript/AppleScript), Node.js 18+ |
| Cost | **7** | InDesign $23/mo + free MCP server. No per-document fees |
| Output Flexibility | **8** | PDF/X, PDF/A, EPUB, IDML, PNG, JPG. InDesign is the most flexible output tool |
| Batch/Scale | **5** | Data Merge exists in InDesign but is clunky. Not API-native for batch |
| Durability | **8** | InDesign isn't going anywhere. MCP server is newer (watch maintenance) |

**Composite: 7.65 / 10**

---

### Strategy 3: Claude → PPTX → Aspose → PDF → Ghostscript CMYK

```
Claude + pptx skill
    → python-pptx or PptxGenJS generates PPTX
    → Designer reviews in PowerPoint
    → Aspose.Slides exports to PDF (configurable DPI, quality)
    → Ghostscript converts to CMYK if needed
```

| Dimension | Score | Rationale |
|-----------|:-----:|-----------|
| Print Quality | **7** | Aspose gives DPI control. Ghostscript adds CMYK. But no native bleed/crop marks — must be designed into slides |
| Agent Autonomy | **8** | Claude generates complete PPTX via skill. Designer reviews, doesn't create |
| Designer Experience | **9** | PowerPoint is universally known. Low barrier to review and refine |
| Setup Complexity | **6** | python-pptx is pip install. Aspose requires license setup. Ghostscript is another tool in chain |
| Cost | **5** | Aspose from $1,199 (perpetual). Ghostscript free. python-pptx free |
| Output Flexibility | **8** | PPTX native + PDF. Can also export PNG/JPG per slide. Reuse as actual presentations |
| Batch/Scale | **7** | python-pptx is scriptable. Template + JSON = batch. Aspose has batch API |
| Durability | **9** | PowerPoint format is eternal. python-pptx and Aspose are mature |

**Composite: 7.45 / 10**

---

### Strategy 4: Claude → Presenton MCP → PPTX/PDF

```
Claude Agent
    → Presenton MCP Server (built-in)
    → AI generates themed slides with images
    → Designer reviews
    → Export to PPTX or PDF
```

| Dimension | Score | Rationale |
|-----------|:-----:|-----------|
| Print Quality | **5** | Standard PPTX/PDF export. No CMYK, no bleed, no crop marks. Digital distribution quality |
| Agent Autonomy | **9** | Two MCP calls: `template_list` + `generate_presentation`. Fully agent-driven |
| Designer Experience | **7** | Reviews in web UI or opens exported PPTX in PowerPoint |
| Setup Complexity | **7** | Docker one-liner. Built-in MCP server. Self-hosted |
| Cost | **9** | Free (Apache 2.0). Uses your own LLM API keys |
| Output Flexibility | **7** | PPTX and PDF. Custom HTML+Tailwind templates |
| Batch/Scale | **6** | API mode available but not deeply documented for VDP/batch |
| Durability | **6** | Active development (4K stars) but young project. No enterprise backing |

**Composite: 6.85 / 10**

---

### Strategy 5: Claude → Canva MCP → Designer → Print PDF

```
Claude Agent
    → Canva MCP (natural language design creation)
    → Designer reviews/refines in Canva editor
    → Canva exports to print-quality PDF (CMYK in Pro)
```

| Dimension | Score | Rationale |
|-----------|:-----:|-----------|
| Print Quality | **7** | Canva Pro supports print-quality PDF (300 DPI, CMYK, bleed marks). Not full PDF/X |
| Agent Autonomy | **7** | Agent creates initial design via MCP. Autofill API populates templates. But still needs designer touch |
| Designer Experience | **8** | Canva is widely known. Drag-and-drop refinement. 250K+ templates |
| Setup Complexity | **5** | Requires Canva Enterprise for Connect API. OAuth setup. MCP configuration |
| Cost | **4** | Canva Enterprise = custom pricing (estimated $300+/user/year). Per-seat licensing |
| Output Flexibility | **8** | PDF, PNG, JPG, MP4 (video), animated GIF. Multi-format from one design |
| Batch/Scale | **8** | Autofill API + Brand Templates = strong VDP/batch story |
| Durability | **9** | Canva is a $26B company. Not going anywhere |

**Composite: 7.05 / 10**

---

### Strategy 6: Claude → HTML/CSS → WeasyPrint → PDF (Digital Only)

```
Claude Agent
    → Generates HTML/CSS with print styles
    → WeasyPrint renders to PDF
    → RGB PDF for email / web / screen
```

| Dimension | Score | Rationale |
|-----------|:-----:|-----------|
| Print Quality | **4** | No CMYK, no bleed, no crop marks. Running headers/footers work. Good typography |
| Agent Autonomy | **10** | Fully automated. Claude generates HTML, WeasyPrint renders. No human in loop if desired |
| Designer Experience | **5** | Designer reviews in browser or PDF viewer. No WYSIWYG editor. CSS knowledge required |
| Setup Complexity | **9** | `pip install weasyprint`. One command |
| Cost | **10** | Completely free (BSD license) |
| Output Flexibility | **5** | PDF only. No PPTX, no image export |
| Batch/Scale | **9** | Python library = trivially scriptable. Jinja2 templates + JSON = batch VDP |
| Durability | **8** | 8.6K stars, active maintainer (CourtBouillon), NLnet-funded |

**Composite: 7.15 / 10**

---

### Strategy 7: Claude → Typst → PDF (Data-Driven Reports)

```
Claude Agent
    → Generates Typst markup
    → Typst compiles to PDF (<5ms)
    → Designer reviews
```

| Dimension | Score | Rationale |
|-----------|:-----:|-----------|
| Print Quality | **6** | LaTeX-quality typography. No CMYK yet. Good font embedding. Vector graphics |
| Agent Autonomy | **9** | Typst markup is simpler than LaTeX. LLMs generate it well. JSON data ingestion native |
| Designer Experience | **4** | Typst is a markup language. No visual editor (web editor exists but no WYSIWYG). Steep learning curve for designers |
| Setup Complexity | **8** | Single binary, Rust-based, no dependencies. Or `npm install @aspect-build/typst` |
| Cost | **10** | Free (Apache 2.0) |
| Output Flexibility | **5** | PDF only. No PPTX, no HTML |
| Batch/Scale | **10** | Built for data-driven generation. JSON/CSV ingestion. Compiles in <5ms. 1000s of docs trivially |
| Durability | **8** | 45K+ stars, Rust foundation, growing fast. But young (v0.x) |

**Composite: 7.30 / 10**

---

### Strategy 8: Claude → Marp/Slidev → PDF/HTML (Developer Decks)

```
Claude Agent
    → Generates Markdown with slide directives
    → Marp CLI --pptx-editable or Slidev export
    → Designer reviews slides
    → PDF or editable PPTX output
```

| Dimension | Score | Rationale |
|-----------|:-----:|-----------|
| Print Quality | **4** | Standard PDF export. No CMYK/bleed. Marp's `--pptx-editable` is unique but not press-ready |
| Agent Autonomy | **10** | Markdown is the most natural output for LLMs. Zero friction generation |
| Designer Experience | **6** | Slidev has themes. Marp has VS Code extension. But still Markdown-first, not visual-first |
| Setup Complexity | **8** | `npx @marp-team/marp-cli` or `npm init slidev`. Minimal |
| Cost | **10** | Completely free |
| Output Flexibility | **8** | Marp: PDF, PPTX (editable!), HTML, PNG. Slidev: PDF, HTML. Best format diversity for Markdown |
| Batch/Scale | **7** | Scriptable but template/theming requires CSS work per variant |
| Durability | **9** | Marp 10K stars, Slidev 44K stars. Both actively maintained |

**Composite: 7.35 / 10**

---

## Master Comparison

| # | Strategy | Print | Agent | Designer | Setup | Cost | Formats | Scale | Durability | **Composite** |
|:-:|----------|:-----:|:-----:|:--------:|:-----:|:----:|:-------:|:-----:|:----------:|:-------------:|
| 1 | **HTML → DocRaptor → PDF** | 10 | 9 | 7 | 8 | 7 | 6 | 9 | 9 | **8.35** |
| 2 | **Claude → InDesign MCP** | 10 | 6 | 10 | 5 | 7 | 8 | 5 | 8 | **7.65** |
| 3 | **PPTX → Aspose → CMYK** | 7 | 8 | 9 | 6 | 5 | 8 | 7 | 9 | **7.45** |
| 8 | **Markdown → Marp/Slidev** | 4 | 10 | 6 | 8 | 10 | 8 | 7 | 9 | **7.35** |
| 7 | **Typst → PDF** | 6 | 9 | 4 | 8 | 10 | 5 | 10 | 8 | **7.30** |
| 6 | **HTML → WeasyPrint → PDF** | 4 | 10 | 5 | 9 | 10 | 5 | 9 | 8 | **7.15** |
| 5 | **Canva MCP → Print PDF** | 7 | 7 | 8 | 5 | 4 | 8 | 8 | 9 | **7.05** |
| 4 | **Presenton MCP → PPTX/PDF** | 5 | 9 | 7 | 7 | 9 | 7 | 6 | 6 | **6.85** |

---

## Strategic Recommendations

### If you need ONE pipeline for everything:

**Strategy 1 (HTML → DocRaptor)** at **8.35** is the clear winner. It scores highest overall because:
- Full prepress quality (the only strategy scoring 10/10 on Print Quality alongside InDesign)
- Near-full agent autonomy (9/10 — Claude generates complete HTML/CSS)
- Trivially scriptable for batch/VDP (9/10)
- Low cost ($15/mo for 125 docs)
- Rock-solid durability (Prince engine has been the standard for 15+ years)

The tradeoff: designers need to be comfortable reviewing in-browser (Paged.js preview) rather than in a visual editor.

### If designer comfort matters most:

**Strategy 2 (InDesign MCP)** at **7.65**. Designers stay in their preferred tool. Claude populates content, designer owns layout. Best final output quality. Higher setup complexity and lower batch capability.

### If you need PPTX as a deliverable (not just PDF):

**Strategy 3 (PPTX → Aspose)** at **7.45**. The only strategy where the PPTX file itself is a deliverable (clients can edit). Ghostscript adds CMYK post-processing. PowerPoint is universally accessible for review.

### For digital-only distribution (no print shop):

**Strategy 6 (WeasyPrint)** at **7.15** or **Strategy 8 (Marp/Slidev)** at **7.35**. Both are free, fully automatable, and produce good screen-quality PDFs. Marp wins on format flexibility (editable PPTX output).

### For high-volume batch/VDP:

**Strategy 7 (Typst)** scores **10/10 on Scale** — it compiles in <5ms with native JSON data ingestion. Chain with Ghostscript for CMYK post-processing if print shop needs it.

---

## Hybrid Recommendation: Best of All Worlds

Since you're fine chaining tools, the optimal setup is **two primary pipelines** covering all use cases:

### Pipeline Alpha: Press-Ready Print
```
Claude + brand skills → HTML/CSS → Paged.js (preview) → DocRaptor → CMYK PDF
```
**Use for:** Brochures, flyers, sell sheets, anything going to a commercial printer.

### Pipeline Beta: Slide Decks & Digital
```
Claude + pptx skill → PPTX → PowerPoint review → PDF export
                                                  → or keep as PPTX deliverable
```
**Use for:** Presentations, pitch decks, client-editable materials, digital distribution.

**Shared layer:** Claude `brand-guidelines` + `theme-factory` skills ensure visual consistency across both pipelines.

**Total cost:** DocRaptor $15/mo + existing tools = **~$15/mo**.
