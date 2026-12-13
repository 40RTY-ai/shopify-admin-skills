---
title: "Sold-out products in collections: push them down, don't hide them (mostly)"
seoTitle: "Sold-Out Products in Shopify Collections: What to Do"
description: "Most merchants move sold-out products to the bottom of a collection, not hide them. How to do it, when to hide instead, and the cases that trip stores up."
answer: "If a product is coming back, keep it live and move it to the bottom of the collection, so it keeps search traffic and back-in-stock sign-ups. If it's never coming back, archive it and redirect its URL to a related collection. Check stock at the location that ships online orders, and watch for products missing only their best-selling sizes."
no: 6
task: "sort sold-out items"
pubDate: 2026-12-13
skills:
  - merchandising/shopify-admin-collection-reorganization
  - merchandising/shopify-admin-low-inventory-restock
  - merchandising/shopify-admin-variant-performance-report
  - merchandising/shopify-admin-product-lifecycle-manager
  - store-management/shopify-admin-url-redirect-audit
sources:
  - title: "Sold-out products in collections: do you hide them, push them down, or leave them?"
    url: "https://community.shopify.com/t/sold-out-products-in-collections-do-you-hide-them-push-them-down-or-leave-them/729749"
faq:
  - q: "Does hiding sold-out products hurt SEO?"
    a: "Hiding a product that will return removes a page that may rank and have links. Most members push it down instead and only hide items that are gone for good."
  - q: "Can I push sold-out products down in an automated collection?"
    a: "Not with the reorder skill, which works on manual collections only. In an automated collection you can hide sold-out items by adding the condition 'inventory stock is greater than 0'."
  - q: "What about Shopify search results?"
    a: "Members point to Search & Discovery > Settings > Out of stock products, which lets you show, hide or list them last in search."
---

## The question

A merchant asked the Shopify Community a simple question: on collection pages, do you hide sold-out products, push them to the bottom, or leave them where they are? More than 20 replies later, the answer was close to unanimous.

## What merchants do

- **Coming back: push it down.** The product page stays live, so it keeps its search traffic and its "notify me" sign-ups. One member said their back-in-stock email is one of their best converters, because it only goes to people who already wanted that product.
- **Gone for good: hide it, and redirect it.** Archive the product and send its URL to a related collection with a 301 redirect, so visitors from Google and old links land somewhere useful.
- **Small collections are the exception.** A few sold-out items can make a short collection look empty, so some hide them there.

## Step 1: Push sold-out products to the bottom

[Collection Reorganization](/skills/merchandising/shopify-admin-collection-reorganization/) reorders a manual collection by stock: in-stock products first, sold-out products last.

> "Preview reordering the 'Bestsellers' collection so out-of-stock products go to the bottom. Don't apply yet."

Two things to know before you apply:

- **It sorts by stock count.** Products with the most stock go first, so it replaces your custom order. Note your current order first if you want it back.
- **Run it again after restocks.** A sort is a snapshot. Members who do this with apps or Flow run it on a schedule.

## Step 2: Check the location that ships online orders

One member pointed out a case that catches stores out. If an item is at zero at the location that fulfills online orders, Shopify shows it as sold out online, even when a shop or warehouse that doesn't ship online still has stock. A sort by total stock can't see that.

[Low Inventory Restock](/skills/merchandising/shopify-admin-low-inventory-restock/) can look at a single location.

> "List every variant at 0 at our online fulfillment location, grouped by vendor."

Anything on that list looks sold out to online shoppers, whatever your other locations hold.

## Step 3: Find products that are only partly sold out

A product with S and L in stock counts as available, but a shopper who needs M only finds out on the product page. [Variant Performance Report](/skills/merchandising/shopify-admin-variant-performance-report/) ranks every variant by sales and puts current stock next to it, so you can see which top sellers are missing their best sizes.

> "Rank variants by revenue over the last 90 days and show the top sellers that are now at zero stock."

Those are the restocks worth doing first.

## Step 4: Retire products that aren't coming back

[Product Lifecycle Manager](/skills/merchandising/shopify-admin-product-lifecycle-manager/) archives products in bulk, and previews by default.

> "Preview archiving products tagged 'discontinued'."

Then add a 301 redirect for each archived URL on the **URL redirects** page of your Shopify admin (type "URL redirects" in the admin search). [URL Redirect Audit](/skills/store-management/shopify-admin-url-redirect-audit/) lists every redirect and flags chains (A to B to C), which tend to build up when old products redirect to other old products.

> "Audit my URL redirects and list any chains."
