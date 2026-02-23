# Print Marketing Design Team: Tools & Infrastructure Synthesis

> **5-source parallel search** across HTML-to-PDF engines, print CSS frameworks, MCP servers, AI design tools, and CSS Paged Media best practices.
> Generated: 2026-02-19
>
> **Context:** Building a document/PowerPoint design team (with graphic designer) that creates print marketing materials. Two output pipelines: PPTX → PDF and HTML/CSS → PDF.

---

## Executive Summary

The print marketing tool landscape has a critical divide: **commercial CSS Paged Media engines** (Prince, PDFreactor) produce genuinely press-ready PDFs with CMYK, bleed, and crop marks, while **open-source tools** (WeasyPrint, Paged.js, Vivliostyle) handle digital-distribution quality but fall short of commercial prepress requirements. No MCP server currently provides a complete prepress workflow end-to-end.

### The Three Winning Pipelines

| Pipeline | Best For | Key Tool | Print Rating |
|----------|----------|----------|:------------:|
| **HTML/CSS → Prince/DocRaptor → PDF** | Press-ready commercial print | PrinceXML or DocRaptor API | 10/10 |
| **HTML/CSS → WeasyPrint → PDF** | Digital distribution (email, web) | WeasyPrint (Python) | 5/10 |
| **PPTX → Aspose/PowerPoint → PDF** | Slide-based marketing decks | Aspose.Slides or native export | 7/10 |

### The Missing Piece

**No MCP server provides CMYK + bleed + crop marks + 300 DPI + PDF/X.** The closest options are Canva MCP (commercial, supports print-quality export in Pro tier) and ImageMagick MCP wrappers (can do CMYK conversion but require manual configuration). This is a significant gap for an AI agent-driven print team.

---

## Part 1: HTML/CSS to PDF Engines

### Tier 1: Commercial — Press-Ready (10/10)

| Engine | Stars/Type | CMYK | Bleed | Crop Marks | PDF/X | 300 DPI | Price |
|--------|-----------|:----:|:-----:|:----------:|:-----:|:-------:|-------|
| **[PrinceXML](https://princexml.com)** | Commercial | Full | Full | Full | Full | Full | $950 desktop / $3,800 server |
| **[PDFreactor](https://pdfreactor.com)** | Commercial | Full | Full | Full | Full | Full | From $2,950 perpetual |
| **[DocRaptor](https://docraptor.com)** | Prince-as-API | Full | Full | Full | Full | Full | $15-149/mo |
| **[Antenna House](https://antennahouse.com)** | Commercial | Full + PANTONE | Full | Full | Full | Full | From $6,860 |

**Verdict:** For materials going to a commercial printer, **PrinceXML** (self-hosted) or **DocRaptor** (API) are the only tools that produce genuinely press-ready output. An AI agent generates HTML/CSS, Prince/DocRaptor renders to PDF with full prepress features. Designer reviews in Acrobat.

### Tier 2: Open Source — Digital Distribution (4-7/10)

| Engine | Stars | CMYK | Bleed | Crop Marks | Print Rating |
|--------|------:|:----:|:-----:|:----------:|:------------:|
| **[WeasyPrint](https://github.com/Kozea/WeasyPrint)** | 8,649 | Limited | No | No | 5/10 |
| **[Vivliostyle](https://github.com/vivliostyle/vivliostyle.js)** + press-ready | 727 | Via Docker | CLI flags | CLI flags | 7/10 |
| **[Paged.js](https://github.com/pagedjs/pagedjs)** | 1,213 | No | CSS only | CSS only | 4/10 |

**Verdict:** Vivliostyle with `--preflight press-ready` is the strongest open-source option but requires Docker. WeasyPrint is the easiest Python integration. Paged.js is excellent for in-browser preview but relies on Chromium's RGB-only PDF output.

### Tier 3: Headless Browsers — Screen Quality (2-3/10)

| Engine | Stars | Print Rating | Limitation |
|--------|------:|:------------:|-----------|
| **[Puppeteer](https://github.com/puppeteer/puppeteer)** | 93,596 | 3/10 | No CMYK, no bleed, 96 DPI default |
| **[Playwright](https://github.com/microsoft/playwright)** | 82,776 | 3/10 | Same as Puppeteer |
| **[Gotenberg](https://github.com/gotenberg/gotenberg)** | 11,288 | 3/10 | Docker API wrapping Chromium |

**Verdict:** Fine for screen-quality PDFs and prototyping. Not for print production.

---

## Part 2: CSS Print Frameworks

| Framework | Stars | Purpose | Bleed/Marks |
|-----------|------:|---------|:-----------:|
| **[Paper CSS](https://github.com/cognitom/paper-css)** | 2,600 | Page-size scaffolding (A3-A5, Letter, Legal) | No |
| **[Gutenberg CSS](https://github.com/BafS/Gutenberg)** | 4,900 | Print stylesheet base with page-break helpers | No |
| **[Hartija](https://github.com/vladocar/Hartija---CSS-Print-Framework)** | 532 | Print typography normalization | No |

**Verdict:** These are CSS helpers, not layout engines. Paper CSS is useful for previewing exact physical dimensions in-browser. Pair with Paged.js for full pagination.

---

## Part 3: InDesign Alternatives (HTML/CSS for Print)

For truly professional print collateral, these tools position themselves as InDesign alternatives using web technologies:

| Tool | Stars | Type | CMYK | Bleed | Best For |
|------|------:|------|:----:|:-----:|----------|
| **[Paged.js](https://github.com/pagedjs/pagedjs)** | 1,213 | JS polyfill | No | CSS | Browser-based InDesign alternative |
| **[Vivliostyle](https://github.com/vivliostyle/vivliostyle.js)** | 727 | JS engine | Via Docker | CLI | Book/catalog typesetting |
| **PrinceXML** | Commercial | Renderer | Full | Full | Professional print production |
| **PDFreactor** | Commercial | Renderer | Full | Full | Enterprise catalogs |

**Key CSS for these tools:**

```css
@page {
  size: 8.5in 11in;
  margin: 0.5in;
  marks: crop cross;
  bleed: 3mm;

  @top-center { content: "Company Name"; }
  @bottom-right { content: counter(page) " of " counter(pages); }
}

@page :first { margin-top: 0; }  /* full-bleed cover */
```

---

## Part 4: MCP Servers for Document Generation

### Critical Finding: No Complete Prepress MCP Server Exists

| Approach | CMYK | 300 DPI | Bleeds | Crop Marks | How |
|----------|:----:|:-------:|:------:|:----------:|-----|
| **Canva MCP** (commercial) | Pro tier | Yes | Yes | Yes | Canva's native export |
| **ImageMagick MCP** | Yes | Yes | Manual | Manual | CLI passthrough |
| **mcp-pandoc** (via LaTeX) | Possible | Yes | Possible | Possible | LaTeX backend |
| **ReportLab** (via pdf skill) | Possible | Yes | Manual | Manual | Python library |
| All Puppeteer-based | No | Partial | No | No | Chromium limitation |
| All Sharp-based | No | No | No | No | sRGB only |

### PDF Generation MCP Servers

| Server | Stars | Input | Output | Print Quality |
|--------|------:|-------|--------|:------------:|
| **[pdfdotco/pdfco-mcp](https://github.com/pdfdotco/pdfco-mcp)** | 8 | HTML, Office, images | PDF + conversions | Moderate |
| **[mcp-pandoc](https://github.com/vivekVells/mcp-pandoc)** | ~499 | Any Pandoc format | PDF via LaTeX | Good (LaTeX path) |
| **[mcp-ms-office-documents](https://github.com/dvejsada/mcp-ms-office-documents)** | 13 | Markdown | PPTX, DOCX, XLSX | Standard |
| **[FabianGenell/pdf-mcp-server](https://github.com/FabianGenell/pdf-mcp-server)** | 3 | Markdown | PDF | Screen quality |
| **[pdfme/mcp-server-pdfme](https://github.com/pdfme/mcp-server-pdfme)** | 1 | JSON templates | PDF | Template-dependent |

### Image Manipulation MCP Servers

| Server | Stars | Key Capability | CMYK |
|--------|------:|---------------|:----:|
| **[aroglahcim/magick-mcp](https://github.com/aroglahcim/magick-mcp)** | 2 | ImageMagick wrapper — CMYK capable | Yes |
| **[AeyeOps/mcp-imagemagick](https://github.com/AeyeOps/mcp-imagemagick)** | - | ImageMagick + darktable | Yes |
| **[greatSumini/sharp-mcp](https://github.com/greatSumini/sharp-mcp)** | 11 | Background removal, color extraction | No |
| **[piephai/mcp-image-optimizer](https://github.com/piephai/mcp-image-optimizer)** | 8 | Batch optimize, smart crop, watermark | No |

---

## Part 5: Claude Skills for Document Design

### Official Anthropic Skills (Most Relevant for Print Team)

| Skill | Capability | Print Relevance |
|-------|-----------|:--------------:|
| **[canvas-design](https://github.com/anthropics/skills/blob/main/skills/canvas-design/SKILL.md)** | Museum-quality visual art in PNG/PDF. Multi-page output. | High — closest to print design |
| **[pdf](https://github.com/anthropics/skills/blob/main/skills/pdf/SKILL.md)** | PDF creation (ReportLab), manipulation, OCR, forms | High — ReportLab supports CMYK |
| **[pptx](https://github.com/anthropics/skills/tree/main/skills/pptx)** | PowerPoint creation and editing | High — core to PPTX pipeline |
| **[docx](https://github.com/anthropics/skills/blob/main/skills/docx/SKILL.md)** | Word document creation and editing | Medium |
| **[brand-guidelines](https://github.com/anthropics/skills/blob/main/skills/brand-guidelines/SKILL.md)** | Brand identity application (colors, fonts, standards) | High — brand consistency |
| **[theme-factory](https://github.com/anthropics/skills/blob/main/skills/theme-factory/SKILL.md)** | 10 professional themes with palettes and font pairings | High — design system |
| **[frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)** | Production-grade HTML/CSS with anti-AI-slop philosophy | Medium — web-oriented |

### Community Design Skills

| Skill | Stars | Capability |
|-------|------:|-----------|
| **[ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** | 32,588 | 97 palettes, 57 font pairings, design system generator |
| **[stitch-skills](https://github.com/google-labs-code/stitch-skills)** | 1,778 | Google Labs: design-md, enhance-prompt, remotion video |
| **[platform-design-skills](https://github.com/ehmo/platform-design-skills)** | 211 | 300+ design rules from HIG, Material Design 3, WCAG 2.2 |

---

## Part 6: AI Design Platforms for Print Marketing

### Agent-Controllable (API/MCP Available)

| Platform | Stars/Type | Agent Integration | Print Quality | Price |
|----------|-----------|------------------|:------------:|-------|
| **[InDesign MCP Server](https://github.com/lucdesign/indesign-mcp-server)** | 35+ tools | Claude controls InDesign directly | 10/10 (full prepress) | Free + InDesign ($23/mo) |
| **[Presenton](https://github.com/presenton/presenton)** | 4,037 | Built-in MCP server | PPTX/PDF export | Free (Apache 2.0) |
| **[Canva Connect API](https://www.canva.dev/docs/connect/)** | Commercial | REST API, Autofill API | PDF export, CMYK in Pro | Enterprise tier |
| **[Typst](https://github.com/typst/typst)** | 45,000+ | CLI, Node.js, JSON data | LaTeX-quality typography | Free (Apache 2.0) |
| **[Lovart.ai](https://lovart.ai)** | Commercial | IS the AI agent | Good (not prepress) | Pro plans |

### Template-Based Generators with APIs

| Platform | API | Template Library | Print Focus | Price |
|----------|:---:|:----------------:|:-----------:|-------|
| **[APITemplate.io](https://apitemplate.io)** | REST | WYSIWYG editor + library | Standard PDF | $29/mo+ |
| **[Placid.app](https://placid.app)** | REST | Marketing templates | PDF/image | $19/mo+ |
| **[Carbone](https://carbone.io)** | REST + SDKs | Any DOCX/PPTX as template | LibreOffice quality | $29/mo+ |
| **[PDFMe](https://github.com/pdfme/pdfme)** | JS library | JSON templates + designer | Standard PDF | Free (MIT) |

---

## Part 7: PPTX-to-PDF Conversion for Print

| Tool | Fidelity | DPI Control | CMYK | Price |
|------|:--------:|:-----------:|:----:|-------|
| **[Aspose.Slides](https://products.aspose.com/slides/)** | Highest | Full (configurable) | Post-process | From $1,199 |
| **Native PowerPoint export** | Highest | Via settings | No | Office license |
| **[CloudConvert](https://cloudconvert.com)** | High | Limited | No | 25 free/day, $8/500 |
| **[ConvertAPI](https://convertapi.com)** | High | Some | No | 1,500s free, $15/mo+ |
| **LibreOffice headless** | Good | Limited | No | Free |

### Best Practices for Print-Ready PPTX → PDF
1. **Design at 300 DPI** from the start — set slide dimensions to final print size
2. **Embed all fonts** in the PPTX before conversion
3. **Use Aspose.Slides** for maximum quality control (DPI, JPEG quality, compression)
4. **Post-process with Ghostscript** for CMYK: `gs -dNOPAUSE -dBATCH -sDEVICE=pdfwrite -sColorConversionStrategy=CMYK -sOutputFile=output.pdf input.pdf`
5. **Consider the PPTX → InDesign path** for high-end print: extract content via python-pptx, populate InDesign template via MCP server

---

## Part 8: CSS Engine Feature Comparison Matrix

| Feature | Prince | PDFreactor | WeasyPrint | Paged.js | Vivliostyle | Puppeteer |
|---------|:------:|:----------:|:----------:|:--------:|:-----------:|:---------:|
| `@page size` | Full | Full | Full | Full | Full | Partial |
| `marks: crop` | Full | Full | No | Polyfilled | CLI flag | No |
| `bleed` | Full | Full | No | Polyfilled | CLI flag | No |
| CMYK colors | Full | Full | Limited | No | Via Docker | No |
| PDF/X output | Full | Full | No | No | Via Docker | No |
| Spot colors | Full | Full | No | No | No | No |
| Page floats | Full | Full | No | No | Partial | No |
| Footnotes | Full | Full | Partial | Partial | Basic | No |
| Running headers | Full | Full | Full | Full | Full | No |
| Multi-column | Full | Full | Full | Full | Full | Full |
| CSS Grid | Partial | Full | Partial | Full | Full | Full |
| Flexbox | Partial | Full | Full | Full | Full | Full |
| Font embedding | Full | Full | Full | Full | Full | Full |
| `target-counter()` | Full | Full | No | Full | Partial | No |
| Leaders | Full | Full | No | Full | Partial | No |
| Widow/orphan | Full | Full | Full | Full | Full | Chrome only |
| OpenType features | Full | Full | Full | Full | Full | Full |

---

## Part 9: Recommended Architecture for Your Design Team

### Pipeline A: Professional Print (Brochures, Flyers, Sell Sheets)

```
Claude Agent
    |
    v
Generates HTML/CSS with @page rules, brand tokens
    |
    v
Graphic Designer reviews in browser (Paged.js preview)
    |
    v
PrinceXML or DocRaptor API renders to PDF
    |
    v
Press-ready PDF (CMYK, bleed, crop marks, PDF/X)
```

**Tools:** Claude + brand-guidelines skill + theme-factory skill → HTML/CSS → Paged.js (preview) → DocRaptor API ($15/mo) → Print shop

### Pipeline B: InDesign-Centric (Maximum Quality)

```
Claude Agent
    |
    v
InDesign MCP Server (35+ tools)
    |
    v
Graphic Designer refines in InDesign
    |
    v
InDesign exports to PDF/X (CMYK, spot colors, bleeds)
```

**Tools:** Claude + InDesign MCP → Designer reviews → InDesign PDF/X export

### Pipeline C: PPTX-Based (Slide Decks to Print)

```
Claude Agent
    |
    v
python-pptx or PptxGenJS generates PPTX
    |
    v
Graphic Designer reviews in PowerPoint
    |
    v
Aspose.Slides or PowerPoint exports to PDF
    |
    v
Ghostscript converts to CMYK if needed
```

**Tools:** Claude + pptx skill → PowerPoint → Aspose.Slides → Ghostscript CMYK

### Pipeline D: Digital Distribution Only (No Print Shop)

```
Claude Agent
    |
    v
Generates HTML/CSS or Markdown
    |
    v
WeasyPrint (Python) or Marp CLI renders to PDF
    |
    v
RGB PDF for email / web / screen viewing
```

**Tools:** Claude → HTML/CSS → WeasyPrint → PDF (or Marp for Markdown → PDF)

---

## Part 10: Top 10 Tools for Your Design Team

### Immediate Priorities

1. **DocRaptor** ($15/mo) — Prince-quality HTML→PDF via API. CMYK, bleed, crop marks, PDF/X. Easiest path to press-ready output.
2. **InDesign MCP Server** (free + $23/mo InDesign) — Claude directly controls InDesign. 35+ tools. The strongest agent-to-print-design integration.
3. **Claude `canvas-design` skill** — Museum-quality visual output in PDF. Multi-page. Closest official skill to print design.
4. **Claude `brand-guidelines` + `theme-factory` skills** — Brand consistency and professional themes for all output.
5. **Aspose.Slides** — Highest-fidelity PPTX→PDF conversion with DPI and quality controls.

### Infrastructure

6. **Paged.js** (free) — In-browser paginated preview. Pair with DocRaptor for final render.
7. **WeasyPrint** (free) — Python HTML→PDF for digital distribution quality.
8. **ui-ux-pro-max-skill** — 97 palettes, 57 font pairings. Design system intelligence.
9. **Typst** (free) — Lightning-fast markup-to-PDF for data-driven reports and documents.
10. **Canva MCP** (Enterprise) — Full design platform with print-quality PDF export in Pro tier.

---

## Companion Document

Detailed CSS Paged Media specification coverage, feature matrices, and per-engine comparisons are in the standalone research file:

**→ [`css-print-research.md`](css-print-research.md)**

Covers: `@page` rules, 16 margin boxes, `marks`/`bleed`, `device-cmyk()`, font embedding, image resolution, multi-column, page numbering, running headers, TOC generation, widow/orphan control, CSS Fragmentation, spot colors, overprint, and PDF/X compliance.

---

## Sources

### Agent 1: HTML/CSS to PDF Engines
- [PrinceXML](https://princexml.com) | [PDFreactor](https://pdfreactor.com) | [DocRaptor](https://docraptor.com)
- [WeasyPrint](https://github.com/Kozea/WeasyPrint) (8,649 stars)
- [Puppeteer](https://github.com/puppeteer/puppeteer) (93,596 stars)
- [Playwright](https://github.com/microsoft/playwright) (82,776 stars)
- [Gotenberg](https://github.com/gotenberg/gotenberg) (11,288 stars)
- [Vivliostyle](https://github.com/vivliostyle/vivliostyle.js) (727 stars)
- [print-css.rocks](https://print-css.rocks)

### Agent 2: Print Marketing Design Frameworks
- [Paged.js](https://github.com/pagedjs/pagedjs) (1,213 stars)
- [Paper CSS](https://github.com/cognitom/paper-css) (2,600 stars)
- [Gutenberg CSS](https://github.com/BafS/Gutenberg) (4,900 stars)
- [@react-pdf/renderer](https://github.com/diegomura/react-pdf) (16,400 stars)
- [react-print-pdf](https://github.com/OnedocLabs/react-print-pdf) (2,500 stars)
- [dompdf](https://github.com/dompdf/dompdf) (10,900 stars)
- [Typst](https://github.com/typst/typst) (51,400 stars)
- [PrintCSS.live](https://printcss.live)

### Agent 3: MCP Servers for Documents
- [pdfco-mcp](https://github.com/pdfdotco/pdfco-mcp) (8 stars, 30+ tools)
- [mcp-pandoc](https://github.com/vivekVells/mcp-pandoc) (~499 stars)
- [Canva MCP](https://www.canva.com/help/mcp-agent-setup/)
- [magick-mcp](https://github.com/aroglahcim/magick-mcp) (ImageMagick)
- [Anthropic Skills: canvas-design, pdf, pptx, docx, brand-guidelines, theme-factory](https://github.com/anthropics/skills)

### Agent 4: AI Print Marketing Tools
- [InDesign MCP Server](https://github.com/lucdesign/indesign-mcp-server) (35+ tools)
- [Canva Connect API](https://www.canva.dev/docs/connect/)
- [Carbone](https://github.com/carboneio/carbone)
- [PDFMe](https://github.com/pdfme/pdfme) (3,900 stars)
- [APITemplate.io](https://apitemplate.io) | [Placid.app](https://placid.app)
- [Aspose.Slides](https://products.aspose.com/slides/)
- [ScribusGenerator](https://github.com/berteh/ScribusGenerator)

### Agent 5: CSS Print Best Practices
- Full research at [`css-print-research.md`](css-print-research.md)
- [W3C CSS Paged Media Module](https://www.w3.org/TR/css-page-3/)
- [Smashing Magazine: Designing for Print with CSS](https://www.smashingmagazine.com/2015/01/designing-for-print-with-css/)
