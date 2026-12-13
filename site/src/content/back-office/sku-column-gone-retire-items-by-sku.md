---
title: "The SKU column is gone from the product page. Here's how to work by SKU again"
seoTitle: "Shopify SKU Column Gone? Work by SKU Again"
description: "Shopify's new product page hides variant SKUs. Get a full SKU list per product, check every SKU is unique, and retire one-off items by SKU with a preview."
answer: "Ask an AI assistant connected to your store for each product's variants with their SKUs and stock. It reads them straight from Shopify, so the list is complete. Then check that every SKU is filled in and unique, set retired SKUs to zero stock with a preview first, and archive products that have nothing left to sell."
no: 5
task: "work by SKU again"
pubDate: 2026-12-13
skills:
  - merchandising/shopify-admin-duplicate-sku-barcode-detector
  - merchandising/shopify-admin-inventory-adjustment
  - merchandising/shopify-admin-product-lifecycle-manager
sources:
  - title: "SKU removed from Shopify admin product pages - WTF!"
    url: "https://community.shopify.com/t/sku-removed-from-shopify-admin-product-pages-wtf/733071"
  - title: "New shopify product & variant redesign is not user-friendly"
    url: "https://community.shopify.com/t/new-shopify-product-variant-redesign-is-not-user-friendly/733067"
faq:
  - q: "Where can I still see SKUs in the Shopify admin?"
    a: "Members point to Products > Inventory, the inventory and product CSV exports, and the mobile app's Inventory > Edit view on a product. An AI assistant connected to your store can also list them for any product you name."
  - q: "Can the assistant delete variants for me?"
    a: "None of the skills here delete variants, because a deleted variant can't be restored. Set retired SKUs to zero stock so they can't be bought, and delete them later in batches, by hand or with Shopify Flow."
  - q: "Will setting stock to zero hide the variant?"
    a: "It stops the variant from selling if the product doesn't continue selling when out of stock. The variant still shows as sold out on the product page until you delete it."
---

## A small column that ran a whole workflow

When Shopify rolled out its new product and variant page, merchants noticed the SKU column was gone from the variant list. In the Shopify Community thread "SKU removed from Shopify admin product pages", one merchant explained why that hurts: they sell one-off items, about 2,800 SKUs spread across 40 product pages. Each SKU carries a sell-by date, and their routine was to open a product, scan the SKU column, tick the expired variants and delete them.

Without the column, every variant has to be opened one at a time. The workarounds people suggested (search, CSV round trips, the Inventory list, tags) each fix part of the job, but none of them gives you back a plain list for one product.

## Why an assistant fits this job

An AI assistant connected to your store reads variants straight from Shopify, so it isn't limited to what the new page shows. You can ask for exactly the view you lost:

> "For the product 'Vintage Prints, Batch 12', list every variant with its SKU, stock and status, sorted by SKU."

That's a plain read, so no skill is needed. The skills below handle the steps around it.

## Step 1: Make sure every SKU is unique and filled in

If the SKU is how you tell items apart, a blank or repeated SKU is the most likely source of mistakes. [Duplicate SKU & Barcode Detector](/skills/merchandising/shopify-admin-duplicate-sku-barcode-detector/) reads every variant in the store and reports SKUs or barcodes that appear on more than one variant. It only reads.

> "Find duplicate SKUs across the store, and include variants with a blank SKU."

Fix what it finds before you retire anything by SKU.

## Step 2: Retire SKUs from your own list, with a preview

Most merchants already keep the list of expired items in a spreadsheet. [Inventory Adjustment](/skills/merchandising/shopify-admin-inventory-adjustment/) takes a list of SKUs, looks each one up, and changes its stock at a location. It shows the current quantity next to the new one, and stops if any SKU on your list isn't found.

> "Here are 30 SKUs that expired this week. Preview setting each one to 0 at our main location, reason 'correction'. Show current and new stock. Don't apply yet."

Read the preview, then say "apply". As long as the product doesn't keep selling when out of stock, those variants can't be bought anymore. If you stock items at more than one location, ask for every location that holds them.

## Step 3: Archive products with nothing left

When every variant on a product page has gone, the page itself can go. [Product Lifecycle Manager](/skills/merchandising/shopify-admin-product-lifecycle-manager/) moves products between draft, active and archived, and previews by default.

> "Preview archiving every active product tagged 'one-off' that has no stock left. Show the list first."

Archived products disappear from your sales channels but keep their order history.

## What to keep manual

Deleting a variant can't be undone. Thread members suggest backing up a product CSV before any bulk delete, and a few use a Shopify Flow workflow that deletes a variant when its stock hits zero. Whatever you choose, check the zeroed SKUs against your spreadsheet before anything is deleted.
