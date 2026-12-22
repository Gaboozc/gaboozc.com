---
order: 7
number: "07"
title: "Complete Instagram-to-WhatsApp Funnel"
hook: "A comment on Instagram, a booking on WhatsApp, and the whole journey on one screen."
summary: "Each earlier guide solves one piece: the comment bot handles Instagram, the WhatsApp agent qualifies and books, and the ESP32 panel shows metrics. Connected, they form a complete sales funnel: someone comments, gets a reply within minutes, moves to WhatsApp, gets qualified and booked, and the owner sees the whole journey on the desk."
audience: "Intermediate builders, businesses and agencies that already run (or plan) the Instagram and WhatsApp bots."
track: "business"
level: "Intermediate. Builds on Guides 2, 3 and 4."
topics: ["funnel", "attribution", "event log", "ESP32 dashboard"]
editions: ["en", "es"]
---

## Inside the guide

- Both bots reading one shared knowledge table, so they never contradict each other.
- Attribution: knowing which WhatsApp conversations came from Instagram, including click-to-WhatsApp ads.
- A shared event log to measure the funnel end to end, plus funnel data quality.
- Turning the ESP32 panel into a funnel dashboard, with a Looker Studio alternative.
- Funnel economics, experiments with minimum statistics, and a four-week implementation plan.

## Key insight

If each bot keeps its own copy of prices, hours or shipping areas, sooner or later one will say something different from the other. That's why the funnel starts with a single source of truth that both bots read.
