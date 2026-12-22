---
order: 2
number: "02"
title: "Physical Instagram Panel with ESP32"
hook: "Your Instagram analytics, on a screen on your desk, with no server in between."
summary: "Build a desktop panel for about $19 USD on an ESP32-S3 with a 2.8\" touchscreen. It queries Meta's Graph API directly and shows Instagram and Facebook analytics in near real time, with no middle server, no PC left running and no n8n."
audience: "Intermediate makers and developers (prior Arduino/ESP32 experience helps) who want a real hardware + API project."
track: "technical"
level: "Intermediate."
topics: ["ESP32-S3", "LVGL", "Meta Graph API", "dual-core firmware"]
editions: ["en", "es"]
---

## Inside the guide

- A standalone device that shows followers, reach, interactions, a reel ranking and 14-day growth across six swipeable screens.
- A touch interface built with LVGL, designed to be readable from a meter away, with optional voice announcements and battery operation.
- Authenticating with Meta's Graph API and handling long-lived tokens, and consuming HTTPS APIs from a microcontroller with little RAM.
- Dual-core firmware architecture: networking on one core, UI on the other.
- The critical hardware traps that cost days (inverted colors, mirrored touch, audio codec not detected, frozen screen), documented with their fixes.

## Key insight

The board connects to Wi-Fi, asks Meta for data every 15 minutes, and draws it itself. There's no backend to host, and the recurring cost is $0 because the Graph API doesn't charge for these queries.
