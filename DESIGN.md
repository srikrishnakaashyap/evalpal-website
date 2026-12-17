---
name: EvalPal
description: A drafting-sheet marketing page; every tuning change is a numbered, clouded, approved revision on an engineering drawing.
colors:
  sheet: "#F1F4F5"
  sheet-tint: "#E8EDEF"
  desk: "#DDE3E6"
  ink: "#1B2328"
  ink-2: "#3A464D"
  ink-3: "#556168"
  field: "#5F6B72"
  rule: "#8C979D"
  rule-soft: "#CDD5D9"
  markup: "#E0245E"
  markup-deep: "#B81B4A"
  plate: "#141C21"
  plate-2: "#1C262C"
  plate-rule: "#44525A"
typography:
  display:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.4rem, 4.15vw, 4.2rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.1vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Red Hat Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.07em"
  data:
    fontFamily: "Red Hat Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.75
rounded:
  hairline: "2px"
spacing:
  pad: "clamp(20px, 4.2vw, 64px)"
  gap: "clamp(20px, 2.4vw, 36px)"
  band-y: "clamp(44px, 5.5vw, 84px)"
components:
  button-primary:
    backgroundColor: "{colors.markup}"
    textColor: "#FFFFFF"
    rounded: "{rounded.hairline}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.markup-deep}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.hairline}"
    padding: "0 16px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  input:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
    rounded: "{rounded.hairline}"
    padding: "10px 14px"
    height: "48px"
  card:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "0px"
  plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.sheet}"
---

# Design System: EvalPal

## Overview

**Creative North Star: "The Revision Set"**

The page reads as a set of engineering drawings for the user's own system. A change an agent proposes is a numbered revision: marked in crimson, dimensioned with its allowed range, and signed for approval. Structure is drawn, not decorated: 1px graphite linework, ruled tables, boxed panels, a faint drafting grid behind the hero. Nothing is soft, rounded, or glowing.

The page is continuous, not a deck of boxed slides. Full-bleed bands stack on a graphite hairline; each band is a sheet in the same set. Density is moderate and reads like a spec: monospaced values sit inside plain grotesk copy, and every claim is shown as a drawn artifact (revision table, diff, improvement report, contract file) labelled as an example. The close inverts to a drenched graphite plate with white linework, where the one form lives.

**Key Characteristics:**
- Cool drafting-sheet white with graphite ink; one crimson markup colour reserved for change and action.
- Hairline 1px borders carry all structure; no shadows, no gradients except the drafting grid.
- Grotesk for titles and copy, mono only for values, dimensions, labels and the contract.
- Sharp corners (0 or 2px) everywhere; the only soft form is nothing.
- Motion is explanatory: values flip old to new, diagram strokes draw in, then stop.

## Colors

A cool, near-monochrome graphite-on-paper palette with a single revision-crimson accent.

### Primary
- **Revision Markup Crimson** ({colors.markup}): fills the primary action, the selection highlight, the focus ring, the final-step marker, the drawing's clouds and the holdout wall. Used for change and for the one conversion, nothing else.
- **Deep Markup** ({colors.markup-deep}): the text-safe crimson. Used for crimson text on light (error messages, cut and diagnosis marks in code, delta numbers, tags), the primary button hover, and invalid-input rings.

### Neutral
- **Drafting Sheet** ({colors.sheet}): the page surface, card and panel fill, and the form-field container.
- **Tinted Sheet** ({colors.sheet-tint}): alternate band (the "why" band) to separate sections without a new border style.
- **Desk** ({colors.desk}): the body background and scrollbar track, visible only at the page edges.
- **Graphite Ink** ({colors.ink}): body text, every structural 1px border, and the ghost button.
- **Ink 2 / Ink 3** ({colors.ink-2}, {colors.ink-3}): secondary copy and captions/mono labels respectively.
- **Field Graphite** ({colors.field}): input borders and diagram dimension strokes.
- **Rule / Rule Soft** ({colors.rule}, {colors.rule-soft}): light dividers inside lists and table rows where an ink rule would be too heavy.
- **Plate Graphite** ({colors.plate}, {colors.plate-2}, {colors.plate-rule}): the closing early-access plate, its form panel, and its white-on-graphite rules.

### Named Rules
**The One Markup Rule.** Crimson means "this changed" or "act here". It never fills a decorative surface, a heading, or a background wash larger than a tinted row (8% crimson).

**The Text-Safe Crimson Rule.** Crimson text on the light sheet uses Deep Markup; the brighter markup is for fills, strokes and large marks.

## Typography

**Display Font:** Hanken Grotesk (variable, 100-900, self-hosted; falls back to system-ui)
**Body Font:** Hanken Grotesk
**Label/Mono Font:** Red Hat Mono (variable, self-hosted), with zero and tabular numerals enabled

**Character:** A friendly-neutral grotesk set tight and heavy at the top, paired with a mono that reads as dimension text on a drawing. The pairing separates what a person says (grotesk) from what the system holds (mono).

### Hierarchy
- **Display** (600, clamp 2.4rem to 4.2rem, 1.04, -0.035em): the single h1.
- **Headline** (600, clamp 1.9rem to 3rem, 1.08, -0.028em, max 20ch): section h2s, balanced.
- **Title** (600, 1.25rem, 1.3, -0.015em): loop steps, guardrails, legend headings. Card and panel titles drop to 1.0625rem.
- **Body** (400, 1.0625rem, 1.6): copy; leads run clamp 1.0625rem to 1.25rem at 1.55 in Ink 2, capped 56ch; secondary notes 0.9375rem.
- **Label** (Red Hat Mono 500, 0.75rem, 0.07em, uppercase): table headers, title-block keys, form field labels, "Example" tags.
- **Data** (Red Hat Mono 400, 0.8125rem, 1.75): code blocks, the contract file, diffs, delta numbers.

### Named Rules
**The Mono Is For Values Rule.** Mono carries numbers, setting names, code, captions and short uppercase labels. Never a paragraph, never a heading.

## Layout

A continuous column of full-bleed bands, each with a 1px graphite bottom rule, inside a 1280px max-width wrap with fluid side padding (20px to 64px) and fluid vertical padding (44px to 84px). Sections use a two-column split (headline left, lead right; or copy beside an artifact) with a 32px to 96px column gap, collapsing to one column at 1100px. The hero is a 0.84fr / 1.16fr grid: copy and title-block form left, the plan drawing and revision table right; the nav and hero strip align to the same edge. Lists are ruled rows (loop steps with a 72px numbered gutter, definition strips, FAQ details) rather than cards. At 720px, tables reflow to stacked rows and code wraps. Edge alignment uses one `--edge` value so nav, hero and strip share a left line.

## Elevation & Depth

Flat. There are no drop shadows. Depth comes from 1px ink borders, an 4.5% ink tint on header rows and key panels, and one inversion (the dark plate). The only box-shadow in the build is a 1px inset ring marking an invalid input.

### Named Rules
**The Flat Sheet Rule.** Surfaces are separated by a hairline or a tint step, never a shadow or blur.

## Shapes

Orthogonal and sharp. Controls take a 2px radius; panels, cards, tables and forms are square (0). Borders are 1px solid ink (structure) or Rule Soft (inner dividers). Recurring drawing geometry: dimension strings with arrowheads, a rotated 8px diamond bullet on the plate, a delta triangle marking changed diff lines, scalloped revision clouds in the hero drawing, and a crimson wall line marking the holdout boundary. Dashed crimson outline marks a proposed (cloud) change in the diff.

## Components

### Buttons
- **Shape:** 2px corners, 48px min height, 600 weight.
- **Primary:** crimson fill, white label, trailing arrow glyph in inline SVG; 22px side padding (26px and 52px tall on the plate).
- **Hover / Focus / Active:** hover (real pointers only) deepens to Deep Markup and nudges the arrow 3px; active scales to 0.97 over 160ms on a strong ease-out; focus is a 2px crimson outline offset 3px (white on the plate).
- **Ghost:** transparent, 1px ink border, 40px tall; hover inverts to ink fill with sheet text. Used for the nav action and replay (mono uppercase).

### Inputs / Fields
- **Style:** white fill, 1px Field Graphite border, 2px radius, 48px tall; mono uppercase labels above.
- **Focus:** 2px crimson outline, border goes to ink. **Error:** Deep Markup border plus 1px inset ring and a bold Deep Markup message in a polite live region. **Disabled/submitting:** button turns Ink 3 with progress cursor. On the plate, borders lighten to #7C8B93 and error text becomes a light pink.

### Cards / Containers (Panels, Improvement Report)
- **Corner style:** square. **Border:** 1px ink. **Background:** Drafting Sheet; headers carry the 4.5% ink tint with a bottom rule.
- **Internal padding:** 14px to 18px headers and notes; 20px to 24px for code.

### Revision Table (signature)
A ruled table inside a 1px ink frame: numbered change column in mono Deep Markup, plain-language cause, then the setting with a "from → to" value that flips character by character when it plays. The live row takes an 8% crimson tint; the final row is the tinted signed-off row.

### Title Block (signature)
A boxed form in the hero: tinted header strip with key/value mono labels, email field cell and action cell divided by an ink rule, message row beneath. Becomes a single stacked column on mobile. Collapses to a confirmation message on success.

### Code, Diff and Contract
White blocks with mono 0.8125rem. Comments in Ink 3, keys bold, cut marks and diagnoses in Deep Markup. Diff removals take a 7% crimson tint; additions a 7% ink tint with a delta-triangle line number.

### Navigation
Sticky-free top bar on the sheet with 1px ink bottom rule: square-in-triangle brand mark with a 700 wordmark, text links in Ink 2 with a 1px underline that grows on hover, and a ghost button right. Links hide below 1100px.

### FAQ
Native details/summary rows between ink rules; a drawn plus (1.5px strokes) rotates 45deg when open; answer fades up 4px over 220ms.

### Motion
Ease: cubic-bezier(.23, 1, .32, 1) for UI; hover transitions 160ms; stroke draw-in 1.1s to 1.4s on scroll entry; diagram markers 900ms. Reduced-motion collapses all durations to near zero and shows strokes complete.

## Do's and Don'ts

### Do:
- **Do** express structure with 1px ink rules and a 4.5% ink tint on header rows.
- **Do** reserve crimson for changes, deltas, the primary action and focus; use Deep Markup for crimson text.
- **Do** put values, setting names and dimensions in Red Hat Mono and everything else in Hanken Grotesk.
- **Do** label every illustrative artifact with an "Example" tag or an "illustrative" caption.
- **Do** keep corners at 0 or 2px and gate hover styles behind `(hover:hover) and (pointer:fine)`.
- **Do** keep content visible without JS and honor reduced motion.

### Don't:
- **Don't** add drop shadows, blurs, gradient fills, glow or glass; the only gradient is the drafting grid.
- **Don't** round panels or buttons beyond 2px, or turn bands back into boxed, slide-like cards.
- **Don't** fill a heading, section background or decorative element with crimson.
- **Don't** set body copy or headings in mono.
- **Don't** invent customers, benchmarks, logos or pricing in drawn artifacts.
