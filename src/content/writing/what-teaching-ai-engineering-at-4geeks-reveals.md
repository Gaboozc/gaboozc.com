---
title: What Teaching AI Engineering at 4Geeks Reveals About How Developers Actually Learn
tags: [education, 4geeks]
minutes: 2
dateLabel: Nov 2026
dateLabelLong: November 2026
pubDate: 2026-11-01
lang: en
mem: 3
draft: false
fullText: true
---

I have been a Teaching Assistant at 4Geeks Academy since May 2025, and I now teach and mentor AI Engineering for US cohorts — students across the United States. My days there are mostly two things: mentoring sessions with students, and reviewing their code and project submissions.

Reviewing a lot of projects gives you a particular view of learning. You see the same patterns repeat across different students and different topics, and you start to notice where people actually get stuck.

## Getting it to run is not the same as understanding it

A project can run and still be fragile. With AI coding tools, it is easier than ever to produce something that works on the happy path. The review is where the difference shows: what happens with bad input, what happens when a step fails, whether the student can explain why a piece of code is there.

That is why I care less about whether a submission runs once and more about whether the student can walk me through it. If they can explain each part, they own it. If they cannot, the next bug will stop them.

## The fundamentals still carry the advanced topics

The AI Engineering curriculum covers a lot: LangGraph agents and MCP servers and clients, RAG with Qdrant, Spec-Driven Development and context engineering. It also covers full-stack and platform topics such as FastAPI, PostgreSQL and Supabase, SSE and WebSockets, Prefect pipelines, Redis and Celery queues, Docker Compose, and OWASP LLM security.

What I see in reviews is that problems in the advanced topics often come from the basics underneath: an API contract that is not clear, a data model that does not match the problem, an endpoint without proper authentication. When a student fixes the foundation, the AI layer on top usually gets easier too.

## Specs help students think before they prompt

Spec-Driven Development is part of the curriculum, and it matches what I do in my own work. Writing down what a feature should do, and how you will know it is done, forces decisions that otherwise get made by accident. It also gives the student something concrete to review against.

For students working with AI agents, a clear spec is also a better instruction. An agent that receives a vague request fills in the blanks. An agent that receives a clear spec has less room to guess.

## Security belongs in the first version

OWASP LLM security is part of what I cover with students, and it is easy to treat as an advanced topic for later. I think it belongs early. If an agent can call tools, someone has to decide which tools, with which permissions, and which actions need a human to approve them. Those are design decisions, not finishing touches.

## What I take from teaching

Mentoring keeps me honest about my own work. Explaining why independent QA matters, or why a spec should be frozen before building, makes me check whether I actually follow those rules. Teaching is not separate from engineering for me. It is one of the ways I keep my own standards clear.
