---
order: 5
number: "05"
title: "Connecting n8n's Native MCP"
hook: "Describe the workflow you want. Let your AI assistant build it in n8n."
summary: "n8n ships with its own MCP server. Once it's on, assistants like Claude Desktop, Claude Code, Cursor and ChatGPT can search your workflows, run the ones you authorize and, since n8n 2.13, create and edit workflows from a plain-language description. Instead of dragging nodes for an hour, you describe what you want and review the result."
audience: "Intermediate n8n users, developers and agencies that build automations."
track: "technical"
level: "Intermediate."
topics: ["n8n MCP server", "Claude", "Cursor", "OAuth", "governance"]
editions: ["en", "es"]
---

## Inside the guide

- Turning on instance-level MCP in n8n Cloud or self-hosted, and connecting Claude Desktop, Claude Code or Cursor via OAuth or token.
- The 3 ways to use MCP in n8n (instance-level MCP, the MCP Server Trigger node, and the MCP client), and MCP vs. the n8n API vs. webhooks.
- Exposing only the workflows you want, with descriptions the AI understands.
- Asking the AI for complete workflows with specifications, and reviewing them before publishing, including the typical mistakes AI makes when creating workflows.
- Threat model, governance (who can do what), backups and change log, and a weekly operating routine.

## Key insight

Three non-negotiable rules: use a test instance for experimenting, the AI proposes and a person publishes, and nothing with external effects is exposed without human approval.
