---
title: "Before January 15: check what AI agents say about your shipping and returns"
seoTitle: "Check What AI Says About Your Shipping and Returns"
description: "Shopify's standalone Knowledge Base app ends January 15, 2027. Publish your store facts, line them up with your policies, and test what AI tells buyers."
answer: "Publish your shipping and returns facts in Shopify's Knowledge base, because facts scanned from your storefront stay invisible to AI agents until you do. Make them match your policies and shipping zones. Then ask an AI assistant one shipping, one returns and one variant question, and save each answer with the date. Two free skills check policies and shipping."
no: 8
task: "check AI answers"
stamp: "AUDIT"
pubDate: 2026-12-16
skills:
  - agentic/shopify-admin-agentic-policy-readability
  - fulfillment-ops/shopify-admin-shipping-rate-audit
sources:
  - title: "Before Jan 15: a 5-minute check of what AI agents know about your store"
    url: "https://community.shopify.com/t/before-jan-15-a-5-minute-check-of-what-ai-agents-know-about-your-store/728170"
  - title: "A 5-minute check: what does AI tell shoppers about your store's shipping, returns and payment?"
    url: "https://community.shopify.com/t/a-5-minute-check-what-does-ai-tell-shoppers-about-your-stores-shipping-returns-and-payment/725302"
  - title: "Knowledge base is now available in your admin (Shopify Changelog)"
    url: "https://changelog.shopify.com/posts/knowledge-base-is-now-available-in-your-admin"
  - title: "Knowledge base (Shopify Help Center)"
    url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/knowledge-base"
faq:
  - q: "What happens on January 15, 2027?"
    a: "Shopify's standalone Knowledge Base app stops being available. The same feature is now built into the admin, under Sales channels > Agentic > Knowledge base."
  - q: "Do I have to move my facts by hand?"
    a: "Only if you had more than 1,000 in the old app. Shopify says stores with 1,000 facts or fewer were moved and published automatically. If you never used the app, nothing is required."
  - q: "Will these skills change my policies?"
    a: "Not in this check. Shipping Rate Audit only reads. Agentic Policy Readability runs in audit mode by default; it can save policy text that you supply, but only if you switch it to apply mode."
---

## What changes on January 15

Shopify moved its Knowledge base into the admin, under **Sales channels > Agentic > Knowledge base**. The old standalone app goes away after January 15, 2027.

For most stores the move itself is done. Shopify says stores with 1,000 facts or fewer were moved and published automatically. If you had more, you need to add the rest by hand before that date.

The better reason to look now is what's inside. Shopify calls these facts the source of truth AI agents use for everything that isn't product information: shipping, returns, contact details and so on.

## What merchants found when they looked

Two Shopify Community threads walk through the check. The useful parts:

- **Scanned facts aren't live.** Facts Shopify finds on your storefront stay unpublished until you publish them.
- **Publish isn't the same as Save.** Members report that you need to click Save as well.
- **Read before you publish.** One merchant found scanned facts that were simply wrong.
- **Wrong AI answers often start with a disagreement.** The policy says one thing, the shipping zones say another, and the assistant picks one.

## 1. Check that your policies can be read

[Agentic Policy Readability](/skills/agentic/shopify-admin-agentic-policy-readability/) reads your store policies and flags any that are missing, empty, very short or only an image.

> "Run the policy readability audit for REFUND_POLICY and SHIPPING_POLICY. Audit only."

Fix gaps in **Settings > Policies**, in your own words.

## 2. Check that your shipping zones agree

[Shipping Rate Audit](/skills/fulfillment-ops/shopify-admin-shipping-rate-audit/) lists every shipping zone with its countries and rates, and flags zones with no rates.

> "Run the shipping rate audit and list every zone with its countries and rates."

Put that list next to your shipping policy. Then compare these lines across the policy, the Knowledge base and your product pages:

| Fact | What should match |
|---|---|
| Where you ship | Countries, plus any islands or postcodes you exclude |
| Shipping cost | Rates and the free-shipping threshold |
| Delivery time | Days, plus holiday cutoffs |
| Return window | The number of days, and when it starts |
| Return shipping | Who pays, and any restocking fee |

## 3. Publish the facts

Open the Knowledge base, read each fact, correct it, then publish and save. Details that don't fit in a policy, such as excluded postcodes and holiday cutoffs, can go in as additional facts.

## 4. Ask like a buyer

Ask an AI assistant three questions, using your store's name and a real product:

1. "Does [store] ship to [a place you serve], how much is it, and when would it arrive?"
2. "Can I return [product] to [store] if it doesn't fit, and who pays for the return?"
3. "Does [store] have [product] in [size or color]?"

Mark each answer **correct**, **not specified** or **wrong**. Save the answer, the source it names and the date. "Not specified" usually means a fact is missing. "Wrong" usually means two of your pages disagree.

Ask again a week later, and whenever your return window or holiday cutoff changes.

## What these checks don't cover

The two skills read your policies and shipping setup. They don't read the Knowledge base, and they don't compare the wording for you, so steps 3 and 4 are manual. AI answers also vary between assistants and from one day to the next, so treat one good answer as a sign, not proof.

Planning to let ChatGPT check out for shoppers too? Start with [four checks before you leave it on](/back-office/before-leaving-chatgpt-checkout-on/).
