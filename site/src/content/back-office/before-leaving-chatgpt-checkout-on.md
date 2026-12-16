---
title: "Before you leave ChatGPT checkout on: 4 checks in your Shopify admin"
seoTitle: "Before You Leave ChatGPT Checkout On in Shopify"
description: "ChatGPT can now check out for shoppers, on by default for many stores. Check products, policies and shipping zones first, with four free read-only skills."
answer: "ChatGPT can now buy your products for a shopper through your Shopify checkout, and it is on by default for many stores. Before you leave it on, check four things in your admin: which products are published, which have no image, whether your policies are filled in, and whether your shipping zones match your shipping policy. Four free read-only skills do each check."
no: 4
task: "check AI checkout"
stamp: "AUDIT"
pubDate: 2026-12-10
skills:
  - store-management/shopify-admin-publication-channel-audit
  - merchandising/shopify-admin-product-image-audit
  - agentic/shopify-admin-agentic-policy-readability
  - fulfillment-ops/shopify-admin-shipping-rate-audit
  - finance/shopify-admin-sales-by-channel-report
sources:
  - title: "ChatGPT can now check out your products for shoppers, and it's on by default for many stores"
    url: "https://community.shopify.com/t/chatgpt-can-now-check-out-your-products-for-shoppers-and-its-on-by-default-for-many-stores/722140"
  - title: "Manage agentic checkout for ChatGPT (Shopify Changelog)"
    url: "https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt"
faq:
  - q: "Is ChatGPT checkout on for my store?"
    a: "It may be. According to Shopify's changelog, it is on by default for eligible stores that have Manage for me or Automatically enable new channels switched on. You can turn it off in your ChatGPT settings under Agentic Storefronts."
  - q: "Do my theme and cart rules apply to these orders?"
    a: "Not reliably. Merchants in the thread report that rules that live only in the theme or cart drawer, such as age checkboxes, postcode checkers, fees and minimum quantities, can be skipped when an agent builds the checkout. Rules set in your admin, like shipping zones and prices, still apply."
  - q: "Will these skills change anything in my store?"
    a: "No. All four checks are read-only. Agentic Policy Readability can also save policy text that you supply, but it only reports gaps unless you switch it to apply mode, and it previews first by default."
---

## What merchants raised in the thread

When Shopify turned on agentic checkout for ChatGPT, a merchant asked the Community whether people would leave it on. The replies turned into a checklist. The main points:

- **It may already be on.** According to Shopify's changelog, it is on by default for eligible stores with Manage for me or Automatically enable new channels switched on.
- **Not every product makes it in.** Sales channels > Agentic shows how many products are listed, not which ones were left out. One member listed what keeps a product out: no image, a price of 0, not published to the Online Store, status Unlisted, hidden from search engines, or a category Shopify excludes.
- **Policies decide eligibility.** Terms of service, privacy and refund policies must be filled in, or the store isn't eligible at all.
- **Checkout follows your shipping zones, not your policy page.** One member found zones left over from an old setup that shipped overseas, while the policy said no overseas shipping. An agent order would go through anyway.
- **Theme-only rules can be skipped.** Age checkboxes, postcode checkers and cart fees live in the theme, and an agent checkout may never load it.

The thread's advice: check your setup before you decide, then watch the first real orders.

## Run the four checks

Shopify Admin Skills are free, open-source instructions that let an AI assistant (Claude Code, Cursor, Gemini CLI) work in your Shopify admin. The four skills below only read your store.

### 1. Which products are published

[Publication Channel Audit](/skills/store-management/shopify-admin-publication-channel-audit/) lists every active product with the sales channels it is published to, and flags active products missing from the channels you name.

> "Run the publication channel audit with required channels Online Store. List active products that aren't published there."

Products that aren't on the Online Store are the ones the thread says never reach the agentic listings.

### 2. Which products have no image

[Product Image Audit](/skills/merchandising/shopify-admin-product-image-audit/) flags products with fewer images than you set (one by default), and variants with no image of their own.

> "Run the product image audit on active products and list every product with no image."

A title and at least one image are required, so these products are left out.

### 3. Whether your policies are filled in

[Agentic Policy Readability](/skills/agentic/shopify-admin-agentic-policy-readability/) checks that each store policy exists and is readable as plain text. In audit mode it only reports.

> "Run the policy readability audit for REFUND_POLICY, SHIPPING_POLICY, PRIVACY_POLICY and TERMS_OF_SERVICE. Audit only."

If one is missing, write it in Settings > Policies, or give the skill your own text and preview it before anything is saved. It never writes legal text for you.

### 4. Whether your shipping zones match your policy

[Shipping Rate Audit](/skills/fulfillment-ops/shopify-admin-shipping-rate-audit/) walks every delivery profile and zone, lists the countries in each one, and flags zones with no rates.

> "Run the shipping rate audit and list every zone with its countries and rates."

Put that list next to your shipping policy. Any country that has a rate but that your policy says you don't serve is a place an agent order can ship to. Fix the zone or the policy, so both say the same thing.

## After you turn it on

Orders from ChatGPT checkout land in your admin like any other order. [Sales by Channel Report](/skills/finance/shopify-admin-sales-by-channel-report/) breaks orders down by sales channel, so new agentic orders show up as their own row, with revenue, units and average order value.

> "Run the sales by channel report for the last 30 days."

Check the first few of these orders by hand. Members suggest a saved order filter or a Shopify Flow tag for the agentic channel, so you can catch anything a theme rule would normally have stopped.

## What these checks don't cover

Theme-only rules, like age checks, cart fees and postcode limits, aren't something a read-only admin check can confirm. For those, the thread's advice is to place one test order through ChatGPT, or to leave restricted products out of the AI channels until you have.
