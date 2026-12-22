---
title: Running a Digital Engineering Studio With an AI Agent Team
tags: [agency, operations]
minutes: 2
dateLabel: Oct 2026
dateLabelLong: October 2026
pubDate: 2026-10-01
lang: en
mem: 4
draft: false
fullText: true
---

I founded AlphaDev Studios in 2025 during my transition from telecommunications to software development and AI engineering, collaborating with people across fields like marketing, which naturally evolved into digital engineering. It delivers production full-stack web apps for local service businesses and clients in the US and Latin America. The work includes booking, store, and inventory platforms with authentication, admin dashboards, and PostgreSQL or Supabase databases secured with row-level security.

Alongside the projects, I run the studio with a team of AI agents. This post is about how that works in practice, and where I keep humans in the loop.

## Agents speed things up; they do not own the decisions

AI agents are good at producing a first version quickly: scaffolding, components, drafts, tests. What they should not do is decide on their own what gets delivered to a client or what gets published. In my workflow, risky or outward-facing actions wait for human approval. The same principle shows up in the multi-agent editorial workflow I designed at Miami Dade College: it automates keyword and SEO research and draft generation, with human approval before publishing.

## Separate roles make the work reviewable

My daily workflow with Claude Code and Cursor is split into four phases: Architect, Builder, Cleaner, and an independent QA phase. The Architect defines and freezes the spec. The Builder implements it. The Cleaner simplifies the code without changing behavior. QA reviews the pull request independently and leaves a `QA OK` or `QA NO OK` report. Without `QA OK`, no merge approval is requested.

For a studio, this matters because speed without review turns into rework. A clear division of roles makes each step checkable.

## Quality gates before review

Before a change reaches QA, it has to clear written gates on core logic: complexity limits, small functions, limited nesting, and full branch coverage of core business logic. Every pull request also gets a security checklist. The gates catch what can be measured, and QA looks at what cannot.

## Security is part of delivery

The platforms I deliver handle real users and real data: logins, admin panels, bookings, inventory. That is why databases are secured with row-level security, and why permissions and access rules are part of the build, not an afterthought. When agents are involved, the same logic applies: give each role only the access it needs.

## What stays human

Before software, I spent three years in telecommunications leading technical crews and supporting project management at Wiring Technologies Inc across theme parks, hotels, and hospitals. That work taught me to coordinate people, track progress, and make handoffs clear. Running a studio with agents uses the same discipline: clear scope, visible progress, and a clean handoff at every step, including the handoff between an agent and the person who approves its work.

Scoping, client communication, approvals, and the final decision to ship stay with me. Agents help with the work in between, inside clear boundaries. That is the model I want for the studio: agents do more of the execution, and people stay responsible for what goes out the door.
