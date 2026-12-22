---
order: 11
number: "11"
title: "Your Company in AI: A Knowledge Base with RAG"
hook: "A generic AI doesn't know your prices, your policies or your processes, and sometimes it makes them up."
summary: "RAG (Retrieval-Augmented Generation) fixes this: before answering, the AI searches your company's documents and replies with that information, citing where it came from. It's the technology behind a chatbot that answers correctly and an internal assistant that knows your processes."
audience: "Beginners for the concepts, and intermediate builders for the technical sections (Supabase, pgvector, n8n)."
track: "business"
level: "Beginner to intermediate."
topics: ["RAG", "Supabase", "pgvector", "citations", "evaluation"]
editions: ["en", "es"]
---

## Inside the guide

- How RAG works step by step (prepare documents, chunk, store, search and answer), with embeddings explained without the math.
- When you need RAG and when something simpler is enough, and grounding: answer only with what's written.
- Building a knowledge base with Supabase and pgvector, hybrid search, incremental updates, and RAG without coding in n8n.
- Evaluating answers (not just search), a query log, and keeping the base up to date.
- Guided projects: a base from Google Drive with n8n, and an onboarding assistant for the team.

## Key insight

Almost every RAG failure is one of three things: the document doesn't have the answer, the search doesn't find the right chunk, or the model answers badly with the right chunk. To diagnose, look first at which chunks were retrieved: if the right one isn't there, it's a search or document problem; if it is, it's a generation problem.
