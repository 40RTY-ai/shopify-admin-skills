// Search titles for skill pages. The short name stays in the navigation; the
// <title>, H1 and headline say "Shopify" and use the words merchants search for.

const SMALL_WORDS = new Set(['and', 'by', 'on', 'vs', 'between']);

const SPELLING: Record<string, string> = {
  ab: 'A/B',
  b2b: 'B2B',
  cogs: 'COGS',
  jsonld: 'JSON-LD',
  mrr: 'MRR',
  rfm: 'RFM',
  roi: 'ROI',
  seo: 'SEO',
  sku: 'SKU',
  sla: 'SLA',
  url: 'URL',
  vip: 'VIP',
  wismo: 'WISMO',
};

// Pages where the skill name differs from the common search wording.
const OVERRIDES: Record<string, { title: string; description?: string }> = {
  'shopify-admin-promo-code-bulk-generator': {
    title: 'Shopify Bulk Discount Code Generator',
    description:
      'Generate up to 1,000 unique Shopify discount codes per run for campaigns, giveaways or partners. Single-use by default, with a preview first.',
  },
  'shopify-admin-product-tag-bulk-update': {
    title: 'Bulk Update Shopify Product Tags',
  },
  'shopify-admin-bulk-customer-tag-update': {
    title: 'Bulk Update Shopify Customer Tags',
  },
};

const TITLE_SUFFIX = ' — Free AI Agent Skill';
const MAX_TITLE = 60;

/** Page heading, e.g. "Shopify Sales by Channel Report". */
export function skillHeading(name: string): string {
  const override = OVERRIDES[name];
  if (override) return override.title;
  const words = name
    .replace(/^shopify-admin-/, '')
    .split('-')
    .map((w, i) => {
      if (SPELLING[w]) return SPELLING[w];
      if (i > 0 && SMALL_WORDS.has(w)) return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(' ')
    .replace('Llms Txt', 'llms.txt');
  return `Shopify ${words}`;
}

/** <title> text. The suffix is left out when it would be cut off in results. */
export function skillPageTitle(name: string): string {
  const heading = skillHeading(name);
  return heading.length + TITLE_SUFFIX.length <= MAX_TITLE ? heading + TITLE_SUFFIX : heading;
}

export function skillDescriptionOverride(name: string): string | undefined {
  return OVERRIDES[name]?.description;
}
