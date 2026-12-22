---
order: 3
number: "03"
title: "AI Bot for Instagram Comments"
hook: "Reply to every comment that matters, in your brand's voice, without acting like spam."
summary: "A system that reads new comments on your Instagram posts, decides which ones deserve a reply, drafts a unique AI-written response in your brand's voice, and publishes it through Meta's official API. Everything runs in n8n, with a log that prevents double replies and brakes that keep it from ever behaving like spam."
audience: "Beginner-to-intermediate builders and social media managers (no coding required, but reading JSON helps)."
track: "technical"
level: "Beginner-intermediate."
topics: ["n8n", "Meta Graph API", "classification", "brand voice"]
editions: ["en", "es"]
---

## Inside the guide

- An n8n workflow that checks comments every few minutes, or receives them instantly via webhook, with the trade-offs of polling vs. webhooks.
- A classifier that separates questions, praise, complaints, spam and trolls, using hybrid rules + AI.
- An AI writer that replies in 1–2 sentences, with no links or promises, plus a prompt library by industry.
- An escalation inbox for anything a person should handle, and an incident and crisis plan.
- Running a public-facing automation without putting the account at risk: moderation, privacy, responsible-use rules and metrics.

## Key insight

The bot handles repetitive, low-risk work; anything touching money, reputation or strong emotions goes through a person. It should never reply automatically to serious complaints, argue with trolls, or reply twice to the same comment.
