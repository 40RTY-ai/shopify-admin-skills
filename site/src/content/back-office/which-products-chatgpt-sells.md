---
title: "Which of your products does ChatGPT actually sell?"
seoTitle: "Which Products Does ChatGPT Sell for Your Store?"
description: "Find the product page each ChatGPT order landed on, compare it with what was bought, and fix the product pages that get AI visits but no orders."
answer: "To see which products ChatGPT sells, look at the page each ChatGPT order landed on, not just the order count. List those orders with their landing page and the items bought, then compare them with the product pages that get ChatGPT visits but no orders. Two free read-only skills find the orders and show which product details are missing."
no: 9
task: "find AI bestsellers"
pubDate: 2026-12-16
skills:
  - marketing/shopify-admin-referral-source-attribution
  - merchandising/shopify-admin-product-data-completeness-score
sources:
  - title: "Has anyone actually seen AI-referred orders (ChatGPT shopping) in their Shopify analytics yet?"
    url: "https://community.shopify.com/t/has-anyone-actually-seen-ai-referred-orders-chatgpt-shopping-in-their-shopify-analytics-yet/681884"
  - title: "I looked at 18,516 visits from ChatGPT and other AI assistants to Shopify stores"
    url: "https://community.shopify.com/t/i-looked-at-18-516-visits-from-chatgpt-and-other-ai-assistants-to-shopify-stores-71-landed-on-a-product-page-the-homepage-got-13/704695"
  - title: "Shopify already shows which sales came from ChatGPT. Here's where to find it"
    url: "https://community.shopify.com/t/shopify-already-shows-which-sales-came-from-chatgpt-heres-where-to-find-it/728980"
faq:
  - q: "Where does Shopify show ChatGPT sales?"
    a: "Open Sales channels > Agentic. Members report it shows sales, orders, sessions and conversion for each AI channel, and that each number opens a report you can edit."
  - q: "Why do some AI orders have no landing page?"
    a: "If the shopper paid inside the AI assistant, they never visited your store, so there is no page to record. Clicks that lose their source are a separate gap: they have a landing page but look like direct traffic."
  - q: "How many orders do I need before I change anything?"
    a: "There is no fixed number. With only a few orders, use the list to decide which product pages to read first, not to judge which products work."
---

## The total hides the useful part

A small belt store shared its numbers in the Shopify Community in mid-December. It counted 14 orders tagged chatgpt.com between November 29 and December 14. Every buyer landed straight on a product page. The $69 belts sold. A pricier belt got plenty of clicks and no orders.

That last line is the one you can act on, and an order count alone would never show it.

It fits a larger sample. Another member looked at 18,516 AI visits across 41 stores: 71% landed on a product page and 13% on the homepage. Both sets of numbers are self-reported, and the belt store's cover a holiday period, so don't use them as targets.

## 1. List the orders and where they landed

[Referral Source Attribution](/skills/marketing/shopify-admin-referral-source-attribution/) reads each order's first visit and labels the ones that came from ChatGPT and other AI assistants. Its summary groups orders by source, so ask for the landing pages too:

> "Run referral source attribution for the last 90 days. Then list every AI-referred order with its landing page and the products bought. Don't change anything."

The landing page is part of what the skill reads. The products bought are an extra lookup your assistant does after it.

## 2. Compare the page with the purchase

Sort the list into two groups:

- **Landed on it, bought it.** The assistant's answer and your page agreed. These are your AI bestsellers.
- **Landed on one product, bought another.** The first page brought them in, but something else fit better. Check whether the price, size or use is clear on the first one.

## 3. Find the pages with visits but no orders

Orders can't show you the visits that went nowhere. For those, use Shopify's own reports:

1. Open **Analytics > Reports > Sessions by landing page**.
2. Add the referrer to the report and look for chatgpt.com.
3. Note the product pages that get visits but don't appear in your list from step 1.

These pages are your shortlist.

## 4. Check what's missing on the shortlist

[Product Data Completeness Score](/skills/merchandising/shopify-admin-product-data-completeness-score/) gives each active product a score from 0 to 100, based on whether it has a description, image, search title and description, barcode, cost, weight and any extra fields you require. The lowest come first.

> "Run the product data completeness score on active products with custom.material as a required metafield. Show me the results for these products: [your shortlist]."

Swap `custom.material` for the field your shoppers ask about. If a product has no barcode because you make it yourself, leave it blank. Don't invent one.

Then read each page as someone who has never seen your store. Can you find the price, size, material, delivery time and return rule without leaving the page?

## 5. Change a few, then look again

Fix two or three products, write down the date, and run the same list a month later.

## What this can't tell you

- **The count is a minimum.** Many shoppers see a product in ChatGPT and come back later through Google or by typing your name. [Which AI visits become orders?](/back-office/which-ai-visits-become-orders/) explains the gap.
- **A complete product isn't a guaranteed sale.** The score checks whether details are filled in, not whether they are good. Price may be the real reason a product gets clicks and no orders.
- **Small numbers jump around.** One order can change the whole picture, so look for a pattern over a few months.
