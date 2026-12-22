---
title: swarm-clean-code
summary: agentic workflow · spec-driven · independent QA gate · quality gates
tele: SYS // 02 · SWARM-CLEAN-CODE
order: 2
lang: en
draft: false
---

swarm-clean-code is the agentic development workflow I use with Claude Code and Cursor. It splits work into four phases with separate responsibilities, so no agent approves its own work.

## Phases

1. **Architect** — freezes the spec before any code is written.
2. **Builder** — implements against the frozen spec and nothing else.
3. **Cleaner** — removes accidental complexity without changing behavior.
4. **Independent QA** — reviews the pull request on its own terms and leaves a `QA OK` or `QA NO OK` report. Without `QA OK`, no merge approval is requested.

## Quality gates before QA

- CRAP ≤ 5
- Cyclomatic complexity ≤ 6
- Under 20 lines per function
- Nesting ≤ 2
- 100% branch coverage of core business logic
- Security checklist on every pull request

The gates catch what is measurable; QA catches what is not, such as a spec that was technically met but solved the wrong problem.

Related post: [Why My Multi-Agent Workflow Needed an Independent QA Gate](/writing/why-my-multi-agent-workflow-needed-an-independent-qa-gate)
