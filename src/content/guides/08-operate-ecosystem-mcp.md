---
order: 8
number: "08"
title: "Operate Your Ecosystem from Claude with MCP"
hook: "Building the bots is half the work. Operating them every day is the other half."
summary: "Checking that the bots work, handling escalated cases, updating prices, adjusting a prompt, preparing the client report: this guide turns Claude into your control center. Connected via MCP to n8n (where the bots live) and to the business data, daily operations become a conversation instead of ten open tabs."
audience: "Intermediate-to-advanced operators, developers and agencies running automations for clients."
track: "technical"
level: "Intermediate-advanced. Builds on Guides 5 and 6."
topics: ["Claude", "MCP", "runbooks", "heartbeats", "incident response"]
editions: ["en", "es"]
---

## Inside the guide

- A control center with three connections: n8n via MCP, a business MCP server, and work tools.
- Ready-made routines as prompts: daily check, weekly report and incident response, plus runbooks and drills.
- A read-only MCP server for metrics and orders, with a "proposals" flow that requires approval.
- Observability (heartbeats, external monitoring), alert design, backups and disaster recovery.
- Governance rules and a setup for agencies running several clients without mixing data.

## Key insight

Every action gets a permission level. Querying metrics or drafting is free, changes are proposals a person approves, only a person publishes workflows, and messaging customers, charging, deleting data or touching credentials is forbidden for the AI.
