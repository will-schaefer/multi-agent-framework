# CSS for Print-Ready Documents: Comprehensive Research

## Table of Contents

1. [CSS Paged Media Module (W3C Spec)](#1-css-paged-media-module-w3c-spec)
2. [CSS for Print](#2-css-for-print)
3. [Bleed and Crop Marks](#3-bleed-and-crop-marks-in-css)
4. [CMYK Color in CSS](#4-cmyk-color-in-css)
5. [Font Embedding for PDF Output](#5-font-embedding-for-pdf-output)
6. [Image Resolution Handling](#6-image-resolution-handling)
7. [Multi-Column Layouts for Print](#7-multi-column-layouts-for-print)
8. [Page Numbering and Running Headers](#8-page-numbering-and-running-headers)
9. [Table of Contents Generation](#9-table-of-contents-generation-via-css)
10. [Widow and Orphan Control](#10-widow-and-orphan-control)
11. [CSS Fragmentation](#11-css-fragmentation)
12. [Print Color Management](#12-print-color-management)
13. [CSS-to-PDF Engine Comparison](#13-css-to-pdf-engine-comparison)
14. [Feature Comparison Matrix](#14-feature-comparison-matrix)

---

## 1. CSS Paged Media Module (W3C Spec)

The [CSS Paged Media Module Level 3](https://www.w3.org/TR/css-page-3/) is the W3C Working Draft that governs how content is presented in paged form -- printed pages, PDF output, and any other paginated rendering. It extends CSS with page-level layout controls that have no equivalent in continuous (screen) media.

### 1.1 The @page Rule

The `@page` rule is the primary mechanism for controlling page-level formatting. It defines properties that apply to the page box itself rather than to individual elements.

```css
@page {
  size: A4 portrait;
  margin: 25mm 20mm 30mm 20mm;
}
```

The **page box** is a rectangular region that contains two areas:
- **Page area**: where content is laid out (analogous to the content box of an element)
- **Margin area**: surrounds the page area, used for headers, footers, and page numbers

### 1.2 Page Selectors

The specification defines pseudo-class selectors for targeting specific pages:

| Selector | Targets |
|----------|---------|
| `@page :first` | The first page of the document |
| `@page :left` | All left-hand (verso) pages |
| `@page :right` | All right-hand (recto) pages |
| `@page :blank` | Blank pages inserted by forced page breaks |

**Named pages** allow different page styles for different content types:

```css
@page landscape-table {
  size: A4 landscape;
  margin: 15mm;
}

.wide-table {
  page: landscape-table;
}
```

When an element with `page: landscape-table` is encountered, the engine starts a new page using that named page style.

### 1.3 Page Size

The `size` property within `@page` accepts several value types:

```css
@page { size: A4; }                /* Named size, portrait by default */
@page { size: letter landscape; }  /* Named size with orientation */
@page { size: 210mm 297mm; }       /* Explicit width x height */
@page { size: 6in 9in; }           /* Custom dimensions */
@page { size: auto; }              /* Use target sheet size */
```

Standard named sizes: `A5`, `A4`, `A3`, `B5`, `B4`, `JIS-B5`, `JIS-B4`, `letter`, `legal`, `ledger`.

### 1.4 The 16 Margin Boxes

The spec defines **16 page-margin boxes** arranged around the page area. Each is an at-rule nested inside `@page`:

**Corner boxes (4):**
- `@top-left-corner`
- `@top-right-corner`
- `@bottom-left-corner`
- `@bottom-right-corner`

**Top edge (3):**
- `@top-left`
- `@top-center`
- `@top-right`

**Bottom edge (3):**
- `@bottom-left`
- `@bottom-center`
- `@bottom-right`

**Left edge (3):**
- `@left-top`
- `@left-middle`
- `@left-bottom`

**Right edge (3):**
- `@right-top`
- `@right-middle`
- `@right-bottom`

Usage example:

```css
@page {
  margin: 25mm;

  @top-center {
    content: "Document Title";
    font-size: 9pt;
    color: #666;
  }

  @bottom-center {
    content: counter(page);
    font-size: 9pt;
  }

  @bottom-right {
    content: counter(page) " / " counter(pages);
  }
}
```

Margin boxes support standard box model properties (`margin`, `padding`, `border`) and text alignment (`text-align`, `vertical-align`). Their dimensions are automatically calculated based on content and the remaining margin space.

### 1.5 Page Margins for Bound Documents

For books and bound documents, inside/outside margins matter:

```css
@page :left {
  margin-left: 30mm;   /* binding edge (inside) */
  margin-right: 20mm;  /* outside edge */
}

@page :right {
  margin-left: 20mm;   /* outside edge */
  margin-right: 30mm;  /* binding edge (inside) */
}
```

Prince extends this further with `margin-inside` and `margin-outside` properties.

### Sources
- [CSS Paged Media Module Level 3 (W3C)](https://www.w3.org/TR/css-page-3/)
- [MDN: @page](https://developer.mozilla.org/en-US/docs/Web/CSS/@page)
- [MDN: CSS Paged Media](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_paged_media)
- [Page Margin Boxes (PrintCSS)](https://printcss.net/articles/page-margin-boxes)
- [Chrome Blog: Print Margins](https://developer.chrome.com/blog/print-margins)

---

## 2. CSS for Print

### 2.1 Print Media Queries

Two approaches to applying print-specific styles:

**Inline media query:**
```css
@media print {
  nav, .sidebar, .ads, footer { display: none; }
  body { font-size: 12pt; line-height: 1.5; }
  a { color: black; text-decoration: none; }
  a[href]::after { content: " (" attr(href) ")"; font-size: 9pt; }
}
```

**Separate stylesheet:**
```html
<link rel="stylesheet" href="print.css" media="print">
```

### 2.2 Print-Specific Properties

| Property | Purpose | Values |
|----------|---------|--------|
| `break-before` | Force/avoid break before element | `page`, `avoid`, `left`, `right`, `recto`, `verso` |
| `break-after` | Force/avoid break after element | Same as above |
| `break-inside` | Prevent breaks within element | `avoid`, `avoid-page`, `avoid-column` |
| `orphans` | Min lines at bottom of page | Integer (default: 2) |
| `widows` | Min lines at top of page | Integer (default: 2) |
| `page` | Assign named page type | Identifier |
| `size` | Page dimensions (in @page) | Length pairs, named sizes |
| `marks` | Crop/registration marks | `crop`, `cross`, `crop cross` |
| `bleed` | Bleed area beyond trim | Length value |

### 2.3 Best Practices for Print Stylesheets

1. **Remove non-essential UI**: Set `display: none` on navigation, sidebars, advertisements, interactive elements, and cookie banners.

2. **Typography adjustments**: Use serif fonts for body text (improved print readability). Specify sizes in `pt` (points) rather than `px` or `em` for predictable physical sizing.

3. **Color management**: Convert colored text to black or near-black. Use `color-adjust: exact` or `-webkit-print-color-adjust: exact` to force background colors/images to print.

4. **Link handling**: Append URLs after link text so printed documents retain reference information:
   ```css
   @media print {
     a[href^="http"]::after {
       content: " (" attr(href) ")";
       font-size: 80%;
       color: #555;
     }
   }
   ```

5. **Image handling**: Ensure images have explicit dimensions, avoid background images for critical content, and use `break-inside: avoid` on figures.

6. **Units**: Use physical units (`mm`, `cm`, `in`, `pt`, `pc`) rather than screen-relative units (`px`, `vw`, `vh`).

### 2.4 Testing Print Styles

All modern browsers support print media emulation in DevTools:
- **Chrome**: Rendering panel > "Emulate CSS media type" > Print
- **Firefox**: Inspector > Toggle print media simulation button
- **Safari**: Elements panel > media icon > select "print"

### Sources
- [MDN: Printing](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Printing)
- [SitePoint: CSS Printer-Friendly Pages](https://www.sitepoint.com/css-printer-friendly-pages/)
- [618media: Designing for Print with CSS Tips](https://618media.com/en/blog/designing-for-print-with-css-tips/)
- [Smashing Magazine: Print Stylesheets in 2018](https://www.smashingmagazine.com/2018/05/print-stylesheets-in-2018/)

---

## 3. Bleed and Crop Marks in CSS

### 3.1 The `marks` Property

The `marks` descriptor within `@page` adds crop marks and/or registration marks outside the page box:

```css
@page {
  marks: crop cross;
}
```

| Value | Effect |
|-------|--------|
| `none` | No marks |
| `crop` | Crop marks at the corners indicating where to trim |
| `cross` | Registration marks (cross-hair) for sheet alignment |
| `crop cross` | Both crop and registration marks |

Crop marks indicate the exact trim line. Registration marks (typically cross-shaped) are placed outside each edge to align multiple printing plates during multi-color offset printing.

### 3.2 The `bleed` Property

The `bleed` descriptor specifies how far content extends beyond the trim (page box) boundary:

```css
@page {
  bleed: 3mm;
  marks: crop;
}
```

Key behaviors:
- **Default**: `auto` -- zero unless `marks` includes `crop`, in which case it defaults to `6pt` (~2.12mm)
- **Purpose**: Ensures that when paper is trimmed to final size, colors/images extend fully to the edge with no white gaps from misalignment
- **Industry standard**: 3mm bleed is typical for commercial printing; some printers request 5mm
- **Relationship to marks**: Marks sit outside the bleed area but inside the sheet trim area

### 3.3 How Bleed Works in Practice

The total sheet area follows this nesting (outermost to innermost):
1. **Sheet surface** (physical paper)
2. **Marks area** (registration and crop marks)
3. **Bleed area** (content extending beyond final trim)
4. **Page box** (the final trimmed page)
5. **Page area** (content within margins)

For professional printing, content that must reach the page edge must extend into the bleed area:

```css
@page {
  size: 210mm 297mm;    /* A4 */
  marks: crop cross;
  bleed: 3mm;
  margin: 20mm;
}

.full-bleed-image {
  /* Image positioned to extend into bleed area */
  margin: -3mm;
  width: calc(100% + 6mm);
}
```

### 3.4 Engine Support

- **Prince**: Full support for `marks` and `bleed`
- **WeasyPrint**: Supports `marks` and `bleed` (bleed box metadata in PDF)
- **Vivliostyle**: Limited support
- **Paged.js**: Limited support
- **Browsers (Puppeteer/Playwright)**: No support

### Sources
- [CSS-Tricks: bleed](https://css-tricks.com/almanac/properties/b/bleed/)
- [DocRaptor: Printer's Marks Tutorial](https://docraptor.com/documentation/tutorial/printers-marks)
- [Antenna House: Introduction to CSS for Paged Media](https://www.antennahouse.com/hubfs/uploads/CSS/CSS-Print-en-2019-02-15.pdf)
- [Prince Forum: Bleed and Spreads](https://www.princexml.com/forum/topic/437/bleed-and-spreads)

---

## 4. CMYK Color in CSS

### 4.1 The `device-cmyk()` Function

CSS Color Level 4 defines `device-cmyk()` for specifying colors in the CMYK color space:

```css
.element {
  color: device-cmyk(0 0.8 0.9 0.1);          /* C M Y K values 0-1 */
  color: device-cmyk(0% 80% 90% 10%);         /* Percentage notation */
  color: device-cmyk(0 0.8 0.9 0.1 / 0.5);    /* With alpha */
}
```

**Current browser support: None.** No browser has implemented `device-cmyk()`. This is purely for CSS-to-PDF engines.

### 4.2 The `@color-profile` Rule

The `@color-profile` at-rule allows referencing ICC profiles for device-specific color rendering:

```css
@color-profile --fogra39 {
  src: url("ISOcoated_v2_300_eci.icc");
}

.heading {
  color: color(--fogra39 0.2 0.8 0.9 0.1);
}
```

This provides a standards-track alternative to `device-cmyk()`:
- Allows attaching an actual ICC color profile to describe the output device
- Enables accurate color conversion from one space to another
- Provides automatic RGB fallback for non-print contexts

### 4.3 Rendering Intent

The `@color-profile` rule supports a `rendering-intent` descriptor:

| Intent | Use Case |
|--------|----------|
| `relative-colorimetric` | Most accurate conversion between similar-size gamuts (RGB to CMYK) |
| `perceptual` | Preserves visual relationships, good for photographs |
| `saturation` | Maximizes saturation, good for charts/graphs |
| `absolute-colorimetric` | Preserves exact color values, for proofing |

### 4.4 Engine-Specific CMYK Support

**Prince XML**: Full CMYK support via `cmyk()` function and ICC profile embedding. Supports `prince-color()` for spot colors.

```css
/* Prince-specific */
h1 { color: cmyk(1, 0, 0, 0); }  /* Cyan */
```

**WeasyPrint**: No native CMYK support. An open issue ([#844](https://github.com/Kozea/WeasyPrint/issues/844)) tracks color profile support. Some PDF/X output support exists.

**Vivliostyle**: Added `device-cmyk()` support in v2.40.0 (Vivliostyle CLI v10.3.0) with CMYK color PDF output capability when using Chrome/Chromium as the output browser.

**Paged.js / Browsers**: No CMYK support; all colors are in sRGB.

### 4.5 Workarounds

For engines without native CMYK support:
1. **Post-process PDFs**: Generate RGB PDF, then convert to CMYK in a tool like Ghostscript or Adobe Acrobat
2. **Embed ICC profiles**: Attach an output intent ICC profile to the PDF for color-managed workflows
3. **Use process-safe colors**: Design with CMYK-safe RGB values; avoid out-of-gamut neons

### Sources
- [MDN: device-cmyk()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/device-cmyk)
- [MDN: @color-profile](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@color-profile)
- [CSS-Tricks: @color-profile](https://css-tricks.com/almanac/rules/c/color-profile/)
- [BFO: CSS Color 4 in Print](https://bfo.com/misc/css-color4-presentation/)
- [W3C CSSWG Issue: device-cmyk restrictions](https://github.com/w3c/csswg-drafts/issues/2022)

---

## 5. Font Embedding for PDF Output

### 5.1 @font-face for Print

The `@font-face` rule works in print contexts, but with important caveats:

```css
@font-face {
  font-family: "Merriweather";
  src: url("fonts/Merriweather-Regular.woff2") format("woff2"),
       url("fonts/Merriweather-Regular.ttf") format("truetype");
  font-weight: normal;
  font-style: normal;
}

body {
  font-family: "Merriweather", Georgia, serif;
}
```

### 5.2 Format Considerations for PDF Engines

| Format | File Size | CSS-to-PDF Support | Notes |
|--------|-----------|---------------------|-------|
| **OTF/TTF** | Largest | Best across all engines | Most reliable for embedding |
| **WOFF** | ~40% smaller | Good (Prince, WeasyPrint) | Compressed OTF/TTF |
| **WOFF2** | ~30% smaller than WOFF | Good (most engines) | Brotli-compressed |
| **Variable fonts** | Single file | Partial | Prince 15+ supports; others vary |

### 5.3 Critical Considerations

1. **Always include all weight/style variants**: PDF engines need explicit font files for bold, italic, and bold-italic. Synthetic bolding/italicizing produces poor results in print:

   ```css
   @font-face {
     font-family: "Merriweather";
     src: url("fonts/Merriweather-Bold.woff2") format("woff2");
     font-weight: bold;
     font-style: normal;
   }

   @font-face {
     font-family: "Merriweather";
     src: url("fonts/Merriweather-Italic.woff2") format("woff2");
     font-weight: normal;
     font-style: italic;
   }
   ```

2. **Subsetting**: Most CSS-to-PDF engines automatically subset fonts (embed only the glyphs used) to reduce PDF file size. Prince and WeasyPrint both do this.

3. **Font licensing**: Embedding fonts in PDFs requires a license that permits embedding. Check the font's license terms (most open-source fonts like Google Fonts allow this; many commercial fonts do not).

4. **Print fallbacks**: Specify print-appropriate fallback stacks:
   ```css
   @media print {
     body {
       font-family: "Custom Font", Georgia, "Times New Roman", serif;
     }
   }
   ```

5. **Local font resolution**: Fonts installed on the machine generating the PDF can be referenced by name without `@font-face` in some engines (Prince, WeasyPrint).

### 5.4 Engine Behavior

- **Prince**: Embeds fonts automatically from `@font-face` or system fonts. Supports OTF, TTF, WOFF, WOFF2. Subsets by default.
- **WeasyPrint**: Embeds fonts from `@font-face` sources. Supports OTF, TTF, WOFF, WOFF2. Uses system fonts as fallback.
- **Vivliostyle**: Relies on browser font loading; inherits Chromium's font handling.
- **Paged.js**: Relies on browser font loading.
- **Puppeteer/Playwright**: Uses Chromium's font stack; custom fonts must be loaded before PDF generation (e.g., via `page.waitForFunction` checking font loading API).

### Sources
- [CustomJS: Print CSS Cheatsheet](https://www.customjs.space/blog/print-css-cheatsheet/)
- [CSS-Tricks: Using @font-face](https://css-tricks.com/snippets/css/using-font-face-in-css/)
- [Penpot: Embed Custom Fonts](https://penpot.app/blog/embed-custom-fonts-font-face-css/)

---

## 6. Image Resolution Handling

### 6.1 The `image-resolution` Property

The CSS `image-resolution` property specifies the intrinsic resolution of raster images, telling the layout engine how many image pixels map to one CSS inch:

```css
@media print {
  img {
    image-resolution: 300dpi;
  }
}
```

**Behavior**:
- At `96dpi` (default for screens), a 960px-wide image renders at 10 CSS inches
- At `300dpi`, that same 960px image renders at 3.2 CSS inches (much smaller on the page)
- The property does not resample the image; it changes the mapping from pixels to physical dimensions

**Browser support**: Experimental. No mainstream browser supports this as of early 2026. Supported by Prince (`prince-image-resolution`).

### 6.2 Ensuring 300 DPI for Print

Since the property is not widely supported, practical approaches include:

1. **Source high-resolution images**: Use images that are physically large enough at 300 DPI. For a 6-inch-wide print area, source images at least 1800px wide.

2. **Calculate required pixel dimensions**:
   ```
   Required pixels = desired print width (inches) x 300
   ```
   A full-width image on A4 (190mm usable width ~ 7.48 inches): 7.48 x 300 = 2244px minimum.

3. **Use explicit CSS dimensions**:
   ```css
   .print-image {
     width: 150mm;    /* Physical width on page */
     height: auto;
   }
   ```

4. **Prince-specific**: The `prince-image-resolution` property supports auto-detection with fallback:
   ```css
   img {
     prince-image-resolution: auto, 300dpi;
     /* Use embedded resolution metadata if present; fall back to 300dpi */
   }
   ```

5. **Use SVG for vector content**: SVG is resolution-independent and will render crisply at any DPI. Prefer SVG for logos, icons, charts, and diagrams.

### 6.3 Image Downsampling

Prince can also downsample images to reduce PDF file size:
```css
img {
  prince-image-resolution: auto, 300dpi;
}
```
When an image has resolution metadata exceeding the target (e.g., a 600dpi image), the engine can downsample it to the specified resolution.

### Sources
- [MDN: image-resolution](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-resolution)
- [MDN: resolution](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/resolution)
- [Prince Documentation: Images](https://www.princexml.com/doc/11/images/)
- [Prince Forum: image-resolution](https://www.princexml.com/forum/topic/1893/how-does-image-resolution-work)

---

## 7. Multi-Column Layouts for Print

### 7.1 CSS Multi-Column Layout

The CSS Multi-column Layout Module is particularly well-suited for print, as its fragmentation model closely mirrors page fragmentation:

```css
.article-body {
  column-count: 2;
  column-gap: 5mm;
  column-rule: 0.5pt solid #ccc;
}

/* Prevent headings from being separated from following content */
h2 {
  break-after: avoid-column;
  column-span: all;   /* Heading spans both columns */
}

figure {
  break-inside: avoid;
}
```

Key properties for print multi-column:

| Property | Purpose |
|----------|---------|
| `column-count` | Fixed number of columns |
| `column-width` | Minimum column width (engine calculates count) |
| `column-gap` | Space between columns |
| `column-rule` | Dividing line between columns |
| `column-span` | Allow element to span all columns |
| `column-fill` | `auto` (sequential) or `balance` (equal height) |

### 7.2 CSS Grid for Print

CSS Grid support in paged media is significantly more limited:

- **Prince**: Supports CSS Grid Layout Module Level 1
- **WeasyPrint**: Partial Grid support (basic grid-template works, but fragmentation across pages has bugs)
- **Vivliostyle**: Inherits Chromium's Grid support, but fragmentation across pages is unreliable
- **Paged.js**: Inherits browser Grid support
- **Puppeteer/Playwright**: Full browser Grid support, but fragmentation is Chromium's (limited)

**Key limitation**: Grid containers do not fragment reliably across page breaks in most engines. If a grid container overflows a page, the behavior is inconsistent. **Recommendation**: Use Grid for within-page layouts (headers, footers, single-page compositions) but not for content that flows across multiple pages.

### 7.3 Flexbox for Print

Similar situation to Grid:

- Layout works well within a single page
- Cross-page fragmentation is poorly supported
- WeasyPrint has known issues with page breaks inside flex containers
- Use for fixed-dimension components, not flowing content

### 7.4 Best Practice

For flowing multi-page content, **multi-column layout** is the most reliable choice. It was designed with fragmentation in mind and is well-supported across print engines. Reserve Grid and Flexbox for single-page compositions or page-level structure.

### Sources
- [Smashing Magazine: CSS Multi-Column Layout](https://www.smashingmagazine.com/2019/01/css-multiple-column-layout-multicol/)
- [MDN: CSS Multi-Column Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Multicol_layout)
- [MDN: Handling Content Breaks in Multicol](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Multicol_layout/Handling_content_breaks)
- [MDN: CSS Fragmentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fragmentation)

---

## 8. Page Numbering and Running Headers

### 8.1 Page Counters

CSS provides two predefined counters for paged media:

| Counter | Value |
|---------|-------|
| `page` | Current page number (auto-incremented per page) |
| `pages` | Total number of pages in the document |

```css
@page {
  @bottom-center {
    content: "Page " counter(page) " of " counter(pages);
  }
}
```

Counter styles can be customized:
```css
@page {
  @bottom-center {
    content: counter(page, lower-roman);  /* i, ii, iii, iv... */
  }
}
```

### 8.2 Named Strings (`string-set`)

The `string-set` property (from [CSS Generated Content for Paged Media Module](https://www.w3.org/TR/css-gcpm-3/)) captures text from document elements for reuse in margin boxes:

```css
h1 {
  string-set: chapter-title content();
}

h2 {
  string-set: section-title content();
}

@page {
  @top-left {
    content: string(chapter-title);
  }
  @top-right {
    content: string(section-title);
  }
}
```

The `string()` function accepts a second argument specifying which value to use when a new string is set mid-page:

| Value | Behavior |
|-------|----------|
| `first` | Value from the first assignment on the page |
| `start` | Value at the start of the page (from previous page if none set) |
| `last` | Value from the last assignment on the page |
| `first-except` | Empty on the page where the element appears; uses value on subsequent pages |

`first-except` is particularly useful for chapter titles that should not appear in the header on the same page as the chapter heading:

```css
h1 {
  string-set: chapter-title content();
}

@page {
  @top-center {
    content: string(chapter-title, first-except);
  }
}
```

### 8.3 Running Elements

Running elements move entire styled elements into margin boxes:

```css
.running-header {
  position: running(header);
}

@page {
  @top-center {
    content: element(header);
  }
}
```

This removes the element from the normal flow and places it (with its full styling and child elements) into the margin box.

### 8.4 Custom Counter Schemes

For front matter with Roman numerals and body with Arabic:

```css
@page front-matter {
  @bottom-center {
    content: counter(page, lower-roman);
  }
}

@page body {
  counter-reset: page 1;
  @bottom-center {
    content: counter(page);
  }
}

.front-matter { page: front-matter; }
.body-content { page: body; }
```

### Sources
- [W3C: CSS Generated Content for Paged Media Module](https://www.w3.org/TR/css-gcpm-3/)
- [css4.pub: Running Headers in Prince](https://css4.pub/2023/running-headers/)
- [Michael Perrin: HTML and CSS for Printing Books](https://www.michaelperrin.fr/blog/2019/11/printing-the-web-part-2-html-and-css-for-printing-books)
- [DocRaptor: Page Numbers](https://docraptor.com/documentation/article/1082618-page-numbers)

---

## 9. Table of Contents Generation via CSS

### 9.1 The `target-counter()` Function

`target-counter()` retrieves a counter value from a target element (identified by its ID), enabling automatic page number references:

```css
.toc a::after {
  content: target-counter(attr(href), page);
}
```

Given HTML like:
```html
<div class="toc">
  <a href="#chapter1">Introduction</a>
  <a href="#chapter2">Methods</a>
</div>
...
<h1 id="chapter1">Introduction</h1>
<h1 id="chapter2">Methods</h1>
```

This will display the page number where each chapter starts after the link text.

### 9.2 Dot Leaders

The `leader()` function creates visual connectors between TOC entries and page numbers:

```css
.toc a::after {
  content: leader(dotted) " " target-counter(attr(href), page);
}
```

Leader types: `dotted`, `solid`, `space`, or a custom string.

Complete TOC styling example:

```css
.toc li {
  list-style: none;
}

.toc a {
  text-decoration: none;
  color: black;
}

.toc a::after {
  content: leader(dotted) " " target-counter(attr(href url), page);
}

/* Indentation for sub-entries */
.toc li li a {
  padding-left: 2em;
}
```

### 9.3 PDF Bookmarks

CSS can generate PDF bookmarks (the navigational outline visible in PDF viewers):

```css
h1 {
  bookmark-level: 1;
  bookmark-label: content();
}

h2 {
  bookmark-level: 2;
  bookmark-label: content();
}

h3 {
  bookmark-level: 3;
  bookmark-label: content();
  bookmark-state: closed;  /* Collapsed by default */
}
```

Prince uses prefixed versions: `prince-bookmark-level`, `prince-bookmark-label`, `prince-bookmark-state`.

WeasyPrint automatically generates bookmarks from `<h1>` through `<h6>` in its user-agent stylesheet.

### 9.4 Engine Support

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle |
|---------|--------|------------|----------|-------------|
| `target-counter()` | Yes | Yes | Yes | Yes |
| `leader()` | Yes | No | Partial | Partial |
| `bookmark-level` | Yes (prefixed) | Auto from headings | No | No |
| `bookmark-label` | Yes (prefixed) | Auto from headings | No | No |
| `bookmark-state` | Yes (prefixed) | No | No | No |

### Sources
- [PrintCSS: Table of Contents](https://printcss.net/articles/table-of-contents)
- [CSS-Tricks: A Perfect Table of Contents](https://css-tricks.com/a-perfect-table-of-contents-with-html-css/)
- [css4.pub: Table of Contents in Prince](https://css4.pub/2024/toc/)
- [PrintCSS: Counter and Cross References](https://printcss.net/articles/counter-and-cross-references)

---

## 10. Widow and Orphan Control

### 10.1 Definitions

In CSS typographic terminology (which reverses the traditional typographic definitions):

- **`orphans`**: The minimum number of lines of a paragraph that must remain at the **bottom** of a page before a break. Prevents a paragraph from starting with too few lines before a page break.
- **`widows`**: The minimum number of lines of a paragraph that must appear at the **top** of a new page after a break. Prevents a paragraph from ending with too few lines on the next page.

```css
p {
  orphans: 3;  /* At least 3 lines before a break */
  widows: 3;   /* At least 3 lines after a break */
}
```

### 10.2 Default Values

Both properties default to `2` in the specification. The engine will try to honor these values but treats them as preferences, not absolute rules -- if the engine cannot satisfy both constraints simultaneously, it may relax one.

### 10.3 Interaction with Page Breaks

Widow/orphan values interact with `break-inside: avoid` and the available space on a page. If honoring both `orphans: 3` and `widows: 3` would leave excessive whitespace, the engine makes a judgment call.

### 10.4 Prince Extensions

Prince extends the standard with two additions:

```css
p {
  widows: 2 -prince-prefer 4;
  /* Hard requirement: 2 lines minimum. Preference: 4 lines if possible. */
}

p {
  widows: -prince-full 80%;
  /* Accept a single widow line if it's at least 80% of the available width */
}
```

### 10.5 Browser Support

| Browser | Support |
|---------|---------|
| Chrome/Edge | Yes |
| Safari | Yes |
| Firefox | No (open since 2002, [bug 137367](https://bugzilla.mozilla.org/show_bug.cgi?id=137367)) |
| Prince | Yes (with extensions) |
| WeasyPrint | Yes |
| Vivliostyle | Yes (via Chromium) |
| Paged.js | Yes (via browser) |

### Sources
- [MDN: orphans](https://developer.mozilla.org/en-US/docs/Web/CSS/orphans)
- [CSS-Tricks: widows](https://css-tricks.com/almanac/properties/w/widows/)
- [PrintCSS: Widows and Orphans](https://printcss.net/articles/widows-and-orphans)
- [Tosbourn: Orphans and Widows in CSS](https://tosbourn.com/orphans-widows-css/)

---

## 11. CSS Fragmentation

### 11.1 The CSS Fragmentation Module

[CSS Fragmentation Module Level 3](https://drafts.csswg.org/css-break/) (with Level 4 in development) defines how content breaks across pages, columns, and regions. It supersedes the older `page-break-*` properties from CSS 2.1.

### 11.2 Break Properties

**`break-before` / `break-after`** -- control breaks before/after an element:

| Value | Behavior |
|-------|----------|
| `auto` | Neither force nor forbid a break |
| `avoid` | Avoid breaking |
| `avoid-page` | Avoid a page break |
| `avoid-column` | Avoid a column break |
| `page` | Force a page break |
| `column` | Force a column break |
| `left` | Force breaks until a left page |
| `right` | Force breaks until a right page |
| `recto` | Force breaks until a recto (right-hand, odd) page |
| `verso` | Force breaks until a verso (left-hand, even) page |

**`break-inside`** -- control breaks within an element:

| Value | Behavior |
|-------|----------|
| `auto` | Allow breaks |
| `avoid` | Avoid breaking inside |
| `avoid-page` | Avoid page breaks inside |
| `avoid-column` | Avoid column breaks inside |

### 11.3 Break Resolution

When multiple break properties apply to the same point, resolution follows these rules:
1. A forced break value always wins over an avoid value
2. `break-before` on the next element takes precedence over `break-after` on the previous element
3. `break-inside` on the container is considered last

### 11.4 Practical Patterns

```css
/* Chapters start on right-hand pages */
h1 {
  break-before: right;
}

/* Never break between heading and its content */
h2, h3 {
  break-after: avoid;
}

/* Keep figures intact */
figure, table {
  break-inside: avoid;
}

/* Keep table headers with at least some rows */
thead {
  break-after: avoid;
}

/* Allow tables to break but repeat headers */
table {
  /* Engine-specific: Prince repeats thead automatically */
}
```

### 11.5 Legacy Properties

The older `page-break-*` properties still work but are deprecated:

| Legacy | Modern Equivalent |
|--------|-------------------|
| `page-break-before: always` | `break-before: page` |
| `page-break-after: always` | `break-after: page` |
| `page-break-inside: avoid` | `break-inside: avoid` |
| `page-break-before: left` | `break-before: left` |
| `page-break-before: right` | `break-before: right` |

### 11.6 Box Decoration Break

The `box-decoration-break` property controls how box decorations (borders, padding, backgrounds) render when a box is fragmented:

```css
.callout {
  box-decoration-break: clone;
  /* Each fragment gets full borders/padding/background */
}
```

| Value | Behavior |
|-------|----------|
| `slice` | Default. Box is sliced at the break, no closure/reopening of decorations |
| `clone` | Each fragment is independently wrapped with its full decorations |

### Sources
- [MDN: break-before](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-before)
- [MDN: break-after](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-after)
- [MDN: break-inside](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-inside)
- [Smashing Magazine: Breaking Boxes with CSS Fragmentation](https://www.smashingmagazine.com/2019/02/css-fragmentation/)
- [CSS Fragmentation Module Level 4 (W3C Draft)](https://drafts.csswg.org/css-break-4/)

---

## 12. Print Color Management

### 12.1 Spot Colors

Spot colors (also called "solid colors") are pre-mixed inks identified by a standardized numbering system (most commonly Pantone). They are used when:
- A color cannot be accurately reproduced by CMYK process printing (metallics, fluorescents, specific brand colors)
- Color consistency across print runs is critical
- Printing with fewer than 4 colors is more economical

**Prince supports spot colors** via the `@prince-color` rule:

```css
@prince-color PantoneBrandRed {
  alternate-color: cmyk(0, 0.95, 0.85, 0.05);
}

.brand-heading {
  color: prince-color(PantoneBrandRed);
}

/* With tint (percentage of full coverage) */
.brand-accent {
  color: prince-color(PantoneBrandRed, 50%);
}
```

No other CSS-to-PDF engine currently supports spot color definition through CSS.

### 12.2 Overprint

Overprint specifies that ink should print on top of underlying ink rather than knocking it out. This is critical for small text reversed out of a background and for deliberate color mixing.

Prince supports overprint through the `prince-overprint()` function:

```css
.overprint-text {
  color: prince-overprint(prince-color(Black));
}
```

Prince's overprint currently works only with named (spot) colors, not with arbitrary CMYK or RGB values.

### 12.3 Color Separation

In a color-separated workflow:
- The PDF contains separate "plates" for each process color (C, M, Y, K) and each spot color
- Each plate is a separate grayscale representation of coverage for that ink
- The print provider uses these plates to set up the press

Prince outputs PDF with proper color separation metadata. Spot colors defined with `@prince-color` appear as separate colorants in the PDF.

### 12.4 ICC Profile Embedding

For accurate color reproduction, an ICC profile describing the output device can be embedded in the PDF:

- **Prince**: Supports ICC profile embedding via the `--pdf-output-intent` command-line option
- **WeasyPrint**: Has PDF/X support which involves output intent ICC profiles
- **Others**: Require post-processing to embed profiles

### 12.5 PDF/X Compliance

PDF/X is a family of ISO standards for print-ready PDF files. Key subsets:

| Standard | Color Support | Use Case |
|----------|--------------|----------|
| PDF/X-1a | CMYK + Spot only | Traditional offset printing |
| PDF/X-3 | CMYK + Spot + ICC-managed RGB | Color-managed workflows |
| PDF/X-4 | CMYK + Spot + ICC + transparency | Modern commercial printing |

Prince can generate PDF/X-compliant files. WeasyPrint has some PDF/X output capabilities.

### Sources
- [Prince Documentation: Color](https://www.princexml.com/doc/11/color/)
- [Prince Documentation: Graphics](https://www.princexml.com/doc/graphics/)
- [Prince Forum: Spot Colors](https://www.princexml.com/forum/topic/2216/spot-colors-svg)
- [Prince Forum: Overprint](https://www.princexml.com/forum/topic/2651/add-overprint-attribute)

---

## 13. CSS-to-PDF Engine Comparison

### 13.1 Prince XML

**Type**: Commercial, native application
**License**: Per-server commercial license (~$3,800 for a single server)
**Technology**: Custom rendering engine purpose-built for CSS-to-PDF

**Strengths**:
- Gold standard for CSS Paged Media support -- most complete implementation
- Full CMYK, spot color, overprint, and ICC profile support
- PDF/A, PDF/X, PDF/UA (accessibility) output
- Excellent footnote, endnote, and cross-reference support
- PDF bookmarks, tagged PDF, PDF forms
- JavaScript processing for dynamic content
- Multi-pass rendering for accurate TOC page numbers
- `prince-image-resolution` for DPI control
- Active development since 2003 with responsive commercial support

**Limitations**:
- Proprietary and expensive
- Many advanced features use `-prince-` prefixed properties (vendor lock-in)
- Must build your own infrastructure

### 13.2 WeasyPrint

**Type**: Open source (BSD license), Python library
**Technology**: Custom layout engine (not browser-based)

**Strengths**:
- Free and open source
- Good CSS 2.1 + Paged Media Level 3 support
- Flexbox support (basic), Grid (partial)
- `string-set` and running headers/footers
- `target-counter()` for TOC page numbers
- Automatic PDF bookmarks from headings
- Python API for programmatic use
- Active community and development
- Footnotes support via `float: footnote`
- Widows/orphans support

**Limitations**:
- No JavaScript processing
- No `leader()` function
- No CMYK or spot color support (RGB only)
- Grid and Flexbox fragmentation across pages has bugs
- No PDF bookmarks beyond auto-generated from headings
- No `bookmark-state` control
- Simpler rendering for complex layouts compared to Prince
- No image resolution property

### 13.3 Paged.js

**Type**: Open source (MIT license), JavaScript polyfill
**Technology**: Browser-based (polyfills CSS Paged Media in the browser)

**Strengths**:
- Runs in the browser -- previewing in real time
- Polyfills margin boxes, named strings, running headers, page counters
- `target-counter()` support
- Extensible hook system for custom handlers
- Uses full browser rendering (including Grid, Flexbox, modern CSS)
- Free and open source

**Limitations**:
- Project maintenance concerns (minimal activity since 2022-2023, removed from print-css.rocks test suite)
- Combining `target-counter` and `string()` in the same `content` property fails
- No `leader()` support
- No CMYK, spot colors, or color management
- No PDF bookmarks
- Depends on browser's (Chromium's) limited paged media implementation
- Must use browser print-to-PDF or headless Chromium for final output
- Cannot run on a server without a browser

### 13.4 Vivliostyle

**Type**: Open source (AGPL), JavaScript/TypeScript
**Technology**: Browser-based (extends Chromium's layout)

**Strengths**:
- All 16 margin boxes supported
- `string-set` and running headers/footers
- `target-counter()`, `target-counters()`, `target-text()` support
- `device-cmyk()` support added in v2.40.0
- Footnotes support
- Page counters and named pages
- Active development with W3C engagement
- Browser-based preview (Vivliostyle Viewer)
- CLI tool for PDF generation
- Full Chromium CSS support (Grid, Flexbox, etc.)

**Limitations**:
- No spot color or overprint support
- No `leader()` function
- No PDF bookmarks via CSS
- CMYK output requires Chrome/Chromium backend
- Fragmentation behavior inherits Chromium's limitations
- Smaller community than Prince or WeasyPrint
- AGPL license may be restrictive for commercial use

### 13.5 Puppeteer / Playwright

**Type**: Open source browser automation libraries
**Technology**: Chromium's built-in print-to-PDF

**Strengths**:
- Full modern CSS support (Grid, Flexbox, animations, etc.)
- JavaScript execution
- Easy to set up and automate
- Free and widely used
- Good for simple document generation
- `@page` size declarations respected (with `preferCSSPageSize: true`)

**Limitations**:
- No CSS margin boxes (`@top-center`, etc.)
- No `string-set` or running elements
- No `target-counter()`
- No `leader()`
- No CMYK, spot colors, or color management
- No PDF bookmarks from CSS
- No `image-resolution` property
- Header/footer templates are separate HTML strings with severe CSS limitations
- Page numbers only available via header/footer template API (not CSS counters in margin boxes)
- Margin control conflicts between CSS `@page` and API options
- Chromium-only (Playwright PDF works only with Chromium, not Firefox/WebKit)
- No `bleed` or `marks` support

### Sources
- [print-css.rocks: Tools](https://print-css.rocks/)
- [DocRaptor: Prince Alternatives](https://docraptor.com/prince-alternatives)
- [Prince Documentation](https://www.princexml.com/doc/paged/)
- [WeasyPrint Documentation](https://doc.courtbouillon.org/weasyprint/stable/)
- [Paged.js GitHub](https://github.com/pagedjs/pagedjs)
- [Vivliostyle: Supported CSS Features](https://docs.vivliostyle.org/supported-css-features.html)
- [Puppeteer: page.pdf()](https://pptr.dev/api/puppeteer.page.pdf)
- [Playwright: page.pdf()](https://playwright.dev/docs/api/class-page)

---

## 14. Feature Comparison Matrix

### Legend
- **Full** = Complete or near-complete support
- **Partial** = Basic support with known gaps or bugs
- **Prefixed** = Supported via vendor-prefixed properties
- **None** = Not supported

### CSS Paged Media Features

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle | Puppeteer/Playwright |
|---------|--------|------------|----------|-------------|----------------------|
| **@page rule** | Full | Full | Full (polyfill) | Full | Partial (size/margin only) |
| **@page :first/:left/:right** | Full | Full | Full | Full | None |
| **@page :blank** | Full | Full | Full | Full | None |
| **Named pages** | Full | Full | Full | Full | None |
| **Page size** | Full | Full | Full | Full | Partial (via API) |
| **16 margin boxes** | Full | Full | Full (polyfill) | Full | None |

### Page Breaking & Fragmentation

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle | Puppeteer/Playwright |
|---------|--------|------------|----------|-------------|----------------------|
| **break-before/after (page)** | Full | Full | Full | Full | Partial |
| **break-before (left/right)** | Full | Full | Full | Full | None |
| **break-before (recto/verso)** | Full | Partial | Partial | Partial | None |
| **break-inside: avoid** | Full | Full | Full | Full | Partial |
| **widows** | Full (extended) | Full | Partial | Partial | Partial (Chromium) |
| **orphans** | Full (extended) | Full | Partial | Partial | Partial (Chromium) |
| **box-decoration-break** | Full | Partial | Partial | Partial | Partial (Chromium) |

### Generated Content for Paged Media

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle | Puppeteer/Playwright |
|---------|--------|------------|----------|-------------|----------------------|
| **counter(page)** | Full | Full | Full | Full | None (API only) |
| **counter(pages)** | Full | Full | Full | Full | None |
| **string-set / string()** | Full | Full | Full | Full | None |
| **Running elements** | Full | Partial | Partial | Partial | None |
| **target-counter()** | Full | Full | Partial | Full | None |
| **target-text()** | Full | Partial | Partial | Full | None |
| **leader()** | Full | None | None | None | None |
| **Footnotes** | Full | Full | Partial | Full | None |

### PDF Bookmarks

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle | Puppeteer/Playwright |
|---------|--------|------------|----------|-------------|----------------------|
| **bookmark-level** | Prefixed | Auto (h1-h6) | None | None | None |
| **bookmark-label** | Prefixed | Auto (h1-h6) | None | None | None |
| **bookmark-state** | Prefixed | None | None | None | None |

### Color Management

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle | Puppeteer/Playwright |
|---------|--------|------------|----------|-------------|----------------------|
| **CMYK colors** | Full | None | None | Full (v2.40+) | None |
| **Spot colors** | Full | None | None | None | None |
| **Overprint** | Full (spot only) | None | None | None | None |
| **ICC profiles** | Full | Partial | None | None | None |
| **@color-profile** | Full | None | None | None | None |
| **PDF/X output** | Full | Partial | None | None | None |

### Print Production

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle | Puppeteer/Playwright |
|---------|--------|------------|----------|-------------|----------------------|
| **marks (crop/cross)** | Full | Full | None | Partial | None |
| **bleed** | Full | Full | None | Partial | None |
| **image-resolution** | Prefixed | None | None | None | None |
| **PDF/A (archival)** | Full | None | None | None | None |
| **PDF/UA (accessible)** | Full | None | None | None | None |
| **Tagged PDF** | Full | Partial | None | None | None |

### Layout Models

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle | Puppeteer/Playwright |
|---------|--------|------------|----------|-------------|----------------------|
| **Multi-column** | Full | Full | Full (browser) | Full (browser) | Full (Chromium) |
| **Flexbox** | Full | Partial | Full (browser) | Full (browser) | Full (Chromium) |
| **CSS Grid** | Full | Partial | Full (browser) | Full (browser) | Full (Chromium) |
| **Grid/Flex fragmentation** | Partial | Partial (buggy) | Partial | Partial | Partial (Chromium) |
| **Columns in paged media** | Full | Full | Full | Full | Partial |

### Font Handling

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle | Puppeteer/Playwright |
|---------|--------|------------|----------|-------------|----------------------|
| **@font-face** | Full | Full | Full (browser) | Full (browser) | Full (Chromium) |
| **WOFF/WOFF2** | Full | Full | Full | Full | Full |
| **OTF/TTF** | Full | Full | Full | Full | Full |
| **Font subsetting** | Full | Full | N/A (browser) | N/A (browser) | N/A (browser) |
| **Variable fonts** | Full | Partial | Full (browser) | Full (browser) | Full (Chromium) |
| **System font access** | Full | Full | Full | Full | Full |

### Miscellaneous

| Feature | Prince | WeasyPrint | Paged.js | Vivliostyle | Puppeteer/Playwright |
|---------|--------|------------|----------|-------------|----------------------|
| **JavaScript** | Full | None | Full (browser) | Full (browser) | Full (Chromium) |
| **SVG** | Full | Full | Full (browser) | Full (browser) | Full (Chromium) |
| **MathML** | Full | None | Partial (browser) | Partial (browser) | Partial (Chromium) |
| **Multi-pass (for TOC)** | Full | Partial | Partial | Partial | None |
| **Repeating table headers** | Full | Full | Partial | Partial | Partial (Chromium) |

### Overall Assessment

| Engine | Best For | Avoid For |
|--------|----------|-----------|
| **Prince** | Professional publishing, books, complex layouts, CMYK/spot color work, accessible PDFs | Budget-constrained projects, simple documents |
| **WeasyPrint** | Server-side PDF generation in Python, invoices, reports, moderate-complexity documents | CMYK workflows, complex cross-references with leaders, JavaScript-dependent content |
| **Paged.js** | Browser-based preview, academic/self-publishing where browser preview matters | Production systems (maintenance concerns), professional print production |
| **Vivliostyle** | Japanese typesetting, web-standards-based publishing, projects needing browser preview + CLI output | Spot colors, professional prepress workflows, commercial use (AGPL) |
| **Puppeteer/Playwright** | Simple PDFs, screenshots, automated testing, web page archiving | Books, professional print, anything needing margin boxes, running headers, or TOC page numbers |

---

## Summary of Key Recommendations

1. **For professional print production** (books, magazines, commercial printing): Use **Prince XML**. It is the only engine with full CMYK, spot color, overprint, ICC profile, and PDF/X support.

2. **For server-side document generation** (invoices, reports, certificates): Use **WeasyPrint**. It provides excellent value as a free, Python-based engine with solid paged media support.

3. **For browser-based preview with print output**: Use **Vivliostyle** (actively maintained) over Paged.js (maintenance concerns). Both provide real-time browser preview of paginated content.

4. **For simple PDF generation** from web pages: Use **Puppeteer/Playwright**. They excel at capturing web content as-is, but lack print-specific CSS features.

5. **For color-critical work**: Only Prince supports the full color management pipeline (CMYK, spot colors, overprint, ICC profiles, PDF/X). All other engines are RGB-only or have minimal CMYK support.

6. **For accessible PDFs**: Prince is the only engine that supports PDF/UA and comprehensive tagged PDF output from CSS.

7. **For cross-page fragmentation**: CSS Multi-column is the most reliable layout model across all engines. Grid and Flexbox work well within single pages but fragment poorly.
