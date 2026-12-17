---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: EvalPal pre-launch landing page (index.html)

Scope and mode: Persuade. Single static page, GitHub Pages, also the Product Hunt website link.

Audience, job, action: engineering leads and AI/platform engineers evaluating whether an agent can safely tune their system. Single action: request early access (Formspree endpoint https://formspree.io/f/maejbkjq, fetch + progressive-enhancement POST fallback). Proof: only the written mechanism and clearly labelled illustrative examples; no customers, benchmarks, logos, pricing or integrations may be claimed. Owner decision: present the product as existing (no 'not released' wording); still never invent customers, benchmarks, pricing or logos.

Constraints: no build step, self-hosted fonts (Hanken Grotesk, Geist Mono), WCAG 2.2 AA, reduced motion respected, content visible without JS.

Unresolved: pricing, licence, first supported systems, final domain.

## Direction contract

THESIS: Every tuning iteration is a numbered revision on an engineering drawing of your system: the change is clouded, dimensioned and signed for approval. Refuses the dark-gradient AI-tool page with a screenshot hero.

OWN-WORLD: Cool drafting-sheet white (#F1F4F5) with graphite ink (#1B2328), mid-graphite rules (#8C979D), and one revision-markup crimson (#E0245E) reserved for clouds, deltas and the primary action; the close is a drenched graphite plate with white linework. Hairline 1px linework, dimension strings with arrowheads and extension lines, revision clouds as scalloped paths, delta triangles, a ruled revision table, a boxed title block. Hanken Grotesk for titles and copy, Geist Mono only for dimensions, values and the contract.

STORY: A visitor understands that an agent reads why a system underperformed, changes only the dimensions you fenced, proves it on a holdout it never saw, and hands back a diff you approve. They believe it because the guardrails are drawn, not claimed. They join the waitlist.

FIRST VIEWPORT: Full-bleed drawing sheet with a faint drafting grid and sheet border. Top-left, the sheet title (the headline) at display scale; below it two lines of deck copy. The pipeline drawn in plan fills the right and lower field, with dimension strings for tunables (chunk_size, top_k, temperature, model) and hard limits; revision clouds draw on in sequence with delta markers and the revision table fills beside them, values cascading old to new. The title block, lower right, is the live email form and primary action.

FORM: Revision Set, assigned candidate 7 of my own grounded list; seed:5f9ab370a9a155e2. Raise from Split-Flap Concourse: changed values flip character by character in the revision table.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
