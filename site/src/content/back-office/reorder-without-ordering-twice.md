---
title: "Reorder without ordering twice: count what's already on the way"
seoTitle: "Shopify Reorder Points: Count Stock Already on Order"
description: "Reordering from shelf stock alone makes you order the same gap twice. Work out Shopify reorders by counting incoming stock and real supplier lead times."
answer: "Base the reorder on stock on the shelf plus stock still on its way, not the shelf alone. Get each SKU's sales rate, stockout date and order-by date from a read-only forecast, then subtract what's still incoming. Use each supplier's real lead time, not the quoted one, and count suppliers who often ship short at less than 100%."
no: 7
task: "reorder the right amount"
pubDate: 2026-12-13
skills:
  - merchandising/shopify-admin-demand-forecast-reorder
  - merchandising/shopify-admin-stock-velocity-report
  - merchandising/shopify-admin-low-inventory-restock
sources:
  - title: "When you reorder, do you count stock that's already on order?"
    url: "https://community.shopify.com/t/when-you-reorder-do-you-count-stock-thats-already-on-order/731043"
faq:
  - q: "Should I count stock that's on order when I reorder?"
    a: "Yes, but keep it separate from shelf stock. Shelf stock alone makes you order the same gap twice, and treating incoming stock as shelf stock hides the days when the shelf is empty before the delivery lands."
  - q: "Does the forecast skill subtract my open purchase orders?"
    a: "No. It works from available stock and sales history. Subtract what's still incoming yourself, or give the assistant your list of open orders and ask it to do the subtraction."
  - q: "What lead time should I use?"
    a: "The one your supplier actually delivers. Members work it out from recent deliveries, not from the quote, and run the forecast once per supplier."
---

## The question

A thread in the Shopify Community asked: when you reorder, do you count stock that's already on order but hasn't arrived? The store owners who answered all said yes, and most said "count it, but in its own column."

## The rule the thread agreed on

- **Look at your inventory position, not the shelf.** Inventory position is what's available now plus what's on its way. Ordering from shelf stock alone means ordering the same gap twice.
- **Only subtract what's still coming.** If half of a purchase order has already arrived, that half is already in your stock. Subtracting the whole order makes you under-order without noticing.
- **Watch the date, not just the total.** The total can look fine while the shelf empties days before the delivery lands. Compare the day you run out with the day the order is promised.
- **Use real lead times.** Members work lead time out from recent deliveries, not from the supplier's quote. One suggested counting a supplier who often ships short at, say, 75 of every 100 units ordered.

## Step 1: Get the numbers from your sales

[Demand Forecast & Reorder](/skills/merchandising/shopify-admin-demand-forecast-reorder/) reads your recent orders and stock, and gives each SKU a daily sales rate, a stockout date, an order-by date and a suggested reorder quantity. It only reads.

Run it once per supplier, with that supplier's real lead time:

> "Run the demand forecast for vendor 'Northwind Textiles' with a 21-day lead time and 7 days of safety stock. Only show items projected to run out in the next 30 days."

## Step 2: Take off what's already on its way

The forecast works from the stock you have available now. It doesn't see open purchase orders, so this step is yours. Give the assistant your open orders (only the units not yet received):

> "Here are our open purchase orders with units still to arrive. Subtract them from the suggested reorder quantities, and flag any SKU that runs out before its order's promised date."

The flagged SKUs are the ones that need a bridge order or a faster shipment, whatever the totals say.

## Step 3: Check days of supply across the range

[Stock Velocity Report](/skills/merchandising/shopify-admin-stock-velocity-report/) shows days of supply and sell-through for every SKU, and flags anything under a threshold you set. It's a quick weekly check between reorders.

> "Show days of supply for every SKU over the last 30 days, and flag anything under 14 days."

## Step 4: Build the order list

[Low Inventory Restock](/skills/merchandising/shopify-admin-low-inventory-restock/) lists every variant at or below a stock level, grouped by vendor, ready to turn into a purchase order.

> "List variants at or below 10 units, grouped by vendor."

## What to keep manual

The assistant can't know that a supplier just warned you about a delay. When you hear about one, update the expected date on that order and run Step 2 again. Members also suggest keeping the original promised date, so you can tell which suppliers are often late.
