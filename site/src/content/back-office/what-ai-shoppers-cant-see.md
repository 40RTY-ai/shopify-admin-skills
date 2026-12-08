---
title: "What AI shoppers can't see in your Shopify catalog (and how to fix it)"
seoTitle: "What AI Shoppers Can't See in Your Shopify Catalog"
description: "AI shopping assistants read your store's data, not your design. Check what they miss (prices, barcodes, structured data) and fix it with three free skills."
answer: "AI shopping assistants like ChatGPT read the data behind your store, not the page your customers see. If a price only appears after JavaScript runs, a product has no barcode, or the page has no structured data, the assistant may skip the product. You can check this yourself in five minutes, and fix most of it with three free skills."
no: 1
task: "fix what AI cannot see"
pubDate: 2026-12-07
skills:
  - agentic/shopify-admin-agentic-readiness-audit
  - agentic/shopify-admin-agentic-product-jsonld-backfill
  - merchandising/shopify-admin-product-data-completeness-score
  - agentic/shopify-admin-agentic-crawler-access
sources:
  - title: "Has anyone checked what an AI agent actually sees on your store?"
    url: "https://community.shopify.com/t/has-anyone-checked-what-an-ai-agent-actually-sees-on-your-store/717253"
  - title: "I checked 30 stores' public catalog data the way AI channels read it"
    url: "https://community.shopify.com/t/i-checked-30-stores-public-catalog-data-the-way-ai-channels-read-it-the-identifier-gap-is-total/714768"
faq:
  - q: "Do AI assistants read my product pages the way customers do?"
    a: "No. They read the page's code and structured data. If information only appears after scripts run or after login, they may miss it."
  - q: "Is /products.json enough to check my barcodes?"
    a: "No. It doesn't include the barcode field. Use the per-product .js file or your Shopify admin."
  - q: "Will these skills change my store without asking?"
    a: "The library tells the assistant to confirm bulk changes before running them, and every skill that changes data has a preview mode. To be safe, ask for a preview in your prompt: \"preview, don't apply yet\"."
---

## What merchants found when they looked

In the Shopify Community, a builder ran several stores through an "agent view" check, meaning they looked at each store the way an AI agent does. Three problems came up again and again:

- Prices that only exist after JavaScript runs.
- Captcha walls on catalog pages.
- No structured product data for the agent to read. Structured data (JSON-LD) is a hidden block of code that tells machines "this is a product, this is its price, this is its barcode".

Another builder checked 30 stores' public catalog data. Their first count said no store had barcodes at all. Another member pointed out that the file they read never includes barcodes, so the count was wrong. After rechecking the right source, the honest picture was: barcode coverage is thin and uneven, and you can't see it unless you check the right place.

That correction is the lesson. **Check your own store from the right source before you decide what's broken.**

## Check your store in five minutes

1. Open a product page with JavaScript turned off in your browser. Can you still see the price, the variants, and whether it's in stock?
2. View the page source and search for `"@type": "Product"`. If it's missing, assistants have less to go on.
3. Open `yourstore.com/products/<product-handle>.js` and look for `barcode` on each variant. The shorter `/products.json` file doesn't include barcodes, so don't use it for this check.
4. Open `yourstore.com/robots.txt` and make sure AI crawlers such as GPTBot, OAI-SearchBot, ClaudeBot, and PerplexityBot aren't blocked.

## Fix it with Shopify Admin Skills

Shopify Admin Skills are free, open-source instructions that let an AI assistant (Claude, Codex, Cursor, Gemini CLI) work in your Shopify admin. Every skill that changes data has a preview mode (`dry_run`), and the library tells the assistant to confirm bulk changes before running them. Ask for a preview in your prompt, as in the examples below.

### 1. Find the gaps

[Agentic Readiness Audit](/skills/agentic/shopify-admin-agentic-readiness-audit/) checks your store for the signals AI agents rely on and lists what's missing.

> "Run the agentic readiness audit on mystore.myshopify.com and list the five fixes with the biggest impact."

### 2. Fill in missing product data

[Agentic Product JSON-LD Backfill](/skills/agentic/shopify-admin-agentic-product-jsonld-backfill/) finds products and variants without a barcode (GTIN), SKU, vendor, or product type, and fills in what you approve.

> "Show me which variants are missing barcodes or SKUs. Preview the fixes for the first 20 products. Don't change anything yet."

### 3. Score your catalog

[Product Data Completeness Score](/skills/merchandising/shopify-admin-product-data-completeness-score/) gives each product a completeness score, so you fix the products that matter most first.

> "Score my catalog for data completeness and list the 20 best-selling products with the lowest scores."

### Optional: open the door for crawlers

[Agentic Crawler Access](/skills/agentic/shopify-admin-agentic-crawler-access/) adds explicit allow rules for AI crawlers to your theme's robots.txt. It edits the live theme, so it runs in preview mode by default. Duplicate your theme before applying it.

## Work in small batches

The merchants who report the best results don't let an assistant change hundreds of products at once. They fix 20–50 products, check the result in Shopify, then do the next batch. Preview first, then apply.
