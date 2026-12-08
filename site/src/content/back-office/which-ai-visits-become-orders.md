---
title: "Which AI visits become orders? Find ChatGPT and Perplexity sales in Shopify"
seoTitle: "Find AI-Referred Orders in Your Shopify Store"
description: "See how many orders ChatGPT, Perplexity, Gemini, Copilot and Claude send your Shopify store, why the number is a floor, and how to track the trend."
answer: "Shopify records where each order's first visit came from. Orders whose first visit came from chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai, meta.ai or you.com are AI-referred. Count them monthly with a free skill. Treat the number as a floor: clicks from AI apps often lose their source and show up as direct."
no: 3
task: "count AI orders"
pubDate: 2026-12-07
skills:
  - marketing/shopify-admin-referral-source-attribution
  - order-intelligence/shopify-admin-order-attribution-report
  - agentic/shopify-admin-agentic-readiness-audit
sources:
  - title: "Has anyone actually seen AI-referred orders (ChatGPT shopping) in their Shopify analytics yet?"
    url: "https://community.shopify.com/t/has-anyone-actually-seen-ai-referred-orders-chatgpt-shopping-in-their-shopify-analytics-yet/681884"
  - title: "Has anyone checked what an AI agent actually sees on your store?"
    url: "https://community.shopify.com/t/has-anyone-checked-what-an-ai-agent-actually-sees-on-your-store/717253"
faq:
  - q: "Why does Shopify show so few AI-referred orders?"
    a: "Many clicks from AI apps arrive without a referrer, so Shopify records them as direct. The AI count you see is the minimum, not the total."
  - q: "Which AI sources should I look for?"
    a: "chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, bing.com/chat, claude.ai, meta.ai and you.com, plus utm_source=chatgpt.com on ChatGPT search links."
  - q: "Can I see Google AI Mode separately?"
    a: "Not by referrer. Visits from Google AI Mode look like Google Search, so they stay in organic search."
---

## The question merchants keep asking

"Has anyone actually seen AI-referred orders in their Shopify analytics yet?" is one of the busiest threads in the Shopify Community's AI channel. The answers agree on two things: AI assistants do send shoppers, and Shopify's reports undercount them.

## Why the number is a floor

ChatGPT search links usually arrive tagged `utm_source=chatgpt.com`. Perplexity and Copilot usually show up as plain referrers. But merchants in the thread report that clicks from the ChatGPT apps often lose the tag: on Android they can arrive as `android-app://com.openai.chatgpt`, and on iPhone they usually look like direct traffic. Links that shoppers copy into a new tab also land as direct.

So whatever number you find, the real number is at least that. **Track the trend, not the total.**

## Check it in Shopify (5 minutes)

1. In Shopify admin, open **Analytics > Reports** and group sessions and orders by referrer.
2. Look for chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai, meta.ai and you.com.
3. Write down today's date and the numbers, so you have a starting point.

## Get the full breakdown with one skill

[Referral Source Attribution](/skills/marketing/shopify-admin-referral-source-attribution/) reads each order's first visit and groups orders, revenue and average order value by source. AI assistants get their own rows: `ai-chatgpt`, `ai-perplexity`, `ai-gemini`, `ai-copilot`, `ai-claude`, `ai-meta`, `ai-you`, plus an AI total and its share of revenue. It only reads; it changes nothing.

> "Run referral source attribution for the last 90 days and show me the AI assistant rows and their share of revenue."

Run it once a month with the same window, and compare.

## Make the trend go up

If AI assistants can't read your catalog, they won't send shoppers. Run [Agentic Readiness Audit](/skills/agentic/shopify-admin-agentic-readiness-audit/) to find what they miss, fix the top items, and watch next month's AI rows.

