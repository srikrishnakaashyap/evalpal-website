# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Plain static HTML/CSS/JS, no build step. Deploy target: GitHub Pages (repo srikrishnakaashyap/evalpal-website). Waitlist posts to a hosted form endpoint (Web3Forms or Formspree, user to supply key/URL); no custom backend.

## Users
Engineers and engineering leads who own a system that must be tuned against measurable goals: AI/LLM application teams (RAG pipelines, agents, coding harnesses) first, and platform/infra teams (databases, JVM, Kubernetes, Spark, search/ranking) second. They currently tune by hand, by guesswork, or with numeric-only optimizers, and they distrust automation that touches production.

## Product Purpose
EvalPal is a decoupled, system-agnostic, offline evaluation and optimization harness driven by an external AI agent. The user plugs in any system under test (SUT) as a black/gray box, declares a contract (how to invoke it, the workload, the metrics, and the tunable space with types and hard bounds). EvalPal runs the workload, collects scores and qualitative artifacts (traces, logs, query plans, bad outputs), has an agent read failures to diagnose why, mutates the allowed tunables (numeric, categorical, text/structural), and iterates under multi-objective constraints. Success: a verified, measurable improvement a human approves.

## Positioning
"Semantic Optuna": the pluggable, stack-agnostic black-box architecture of a hyperparameter optimizer, combined with an agent that reads failure traces and reasons about root cause instead of seeing only a number. Distinguishing guardrails: the agent sees only a train split and is validated on a blind holdout split (anti eval-gaming); it never silently mutates production; output is a verified config diff (optionally a PR) with an improvement card of exact holdout metric deltas for human approval. Not a self-modifying AI.

## Operating Context
Loop: contract and ingestion, sandboxed/parallel execution, semantic diagnosis, mixed-type tuning, iteration under guardrails, safe output. Tunables are a fenced schema (name, type, bounds) finalized by the user up front; the baseline is the SUT's current config; the output is best values plus a diff against baseline and an improvement card. Output v1 is a result bundle (best config, git-applyable patch, report); PR delivery is an optional later adapter.

## Capabilities and Constraints
- Owner decision (user, 2026-12-17): the site presents EvalPal as an existing product, with no 'not released' or 'in development' wording, and an early-access request form (Formspree) as the single conversion. Never fabricate customers, benchmarks, testimonials, pricing or integration logos; example data stays labelled as an example/illustrative.
- No customers, benchmarks, testimonials, pricing, funding, security certifications, or integration logos exist. None may be fabricated. Any illustrative example (e.g., an improvement card) must be labelled illustrative.
- Open decisions: pricing, open-source licensing, supported SUT adapters at launch, first wedge system (leaning AI pipelines such as RAG).
- Terminology: SUT (system under test), tunables, tunable space, contract, train split, blind holdout, improvement card.

## Brand Commitments
Name: EvalPal. Tone: plain, precise, human; avoid slogans and generated-sounding cadence. Early-access request is the single conversion goal; a first-time visitor should understand the product in about 10 seconds. Site will be used as the Product Hunt "website" link.

## Evidence on Hand
Only the written product brief. No logos, screenshots, customer proof, or data. The waitlist form is the only first-party interaction.

## Product Principles
1. The agent diagnoses, the human decides: nothing reaches production without approval.
2. Trust is engineered: train/holdout separation and exact deltas, not promises.
3. Stack-agnostic by contract: any system with an invocation, a workload, metrics and bounded tunables.
4. Reasoning over guessing: read traces to learn why, then change things.
5. Honest about stage: say what exists and what does not.

## Accessibility & Inclusion
Target WCAG 2.2 AA: keyboard operable, visible focus, sufficient contrast, reduced-motion respected, form errors announced.
