---
title: "Why My Multi-Agent Workflow Needed an Independent QA Gate"
tags: [agents, swarm-clean-code]
minutes: 9
dateLabel: Dec 2026
dateLabelLong: December 2026
pubDate: 2026-12-01
lang: en
mem: 1
draft: false
fullText: true
---

When several agents share one task, the agent that wrote the code is the worst judge of whether it is done. It knows what it meant to build, and it reads its own output with that intent in mind. So I split the work into four phases with separate responsibilities: Architect, Builder, Cleaner, and an independent QA phase.

The Architect freezes the spec before anyone writes code. The Builder implements against that frozen spec and nothing else. The Cleaner removes accidental complexity without changing behavior. QA then reviews the pull request on its own terms and leaves a `QA OK` or `QA NO OK` report. Without `QA OK`, no merge approval is requested.

> “An agent reviewing its own work isn’t a review. Independence is the feature.”

## Gates before QA

Before a change even reaches QA, it has to clear numeric gates: CRAP ≤ 5, complexity ≤ 6, under 20 lines per function, and nesting ≤ 2. Core business logic needs 100% branch coverage. The numbers make the handoff between agents checkable instead of a matter of opinion.

```yaml
# quality gates, checked before the independent QA phase
phases: [architect, builder, cleaner, qa]
gates:
  crap_max: 5
  complexity_max: 6
  lines_per_function_max: 20
  nesting_max: 2
  core_branch_coverage: 100%
merge_requires: qa_ok
```

The gates catch what is measurable. QA catches what is not: a spec that was technically met but solved the wrong problem, or a test that passes for the wrong reason. Keeping those two layers separate is what made the workflow trustworthy.
