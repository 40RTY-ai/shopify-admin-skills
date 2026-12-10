/**
 * "Work Order" social images for The Back Office.
 *
 * Each note gets a 1200x630 PNG: a printed work order on a dark desk.
 * Everything on the ticket comes from the note's own frontmatter and the
 * SKILL.md files it links to, so new notes get an image with no design work.
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const ASSETS = path.resolve(process.cwd(), 'src/assets/og');
const SKILLS_ROOT = path.resolve(process.cwd(), '../skills');

const C = {
  desk: '#0A0A0A',
  paper: '#FAFAFA',
  ink: '#0A0A0A',
  amber: '#E8A838',
  muted: '#8A8A8A',
  line: '#2A2A2A',
};

const read = (p: string) => fs.readFileSync(path.join(ASSETS, p));
const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
const logo = (file: string, fill?: string) => {
  let svg = read(`logos/${file}`).toString('utf-8');
  if (fill) svg = svg.replace('<svg ', `<svg fill="${fill}" `);
  return svgUri(svg);
};

let fonts: { name: string; data: Buffer; weight: 400 | 500 | 700; style: 'normal' }[] | undefined;
function loadFonts() {
  fonts ??= [
    { name: 'Inter', data: read('fonts/Inter-Bold.ttf'), weight: 700, style: 'normal' },
    { name: 'Inter', data: read('fonts/Inter-Medium.ttf'), weight: 500, style: 'normal' },
    { name: 'Mono', data: read('fonts/JetBrainsMono-Regular.ttf'), weight: 400, style: 'normal' },
    { name: 'Mono', data: read('fonts/JetBrainsMono-Bold.ttf'), weight: 700, style: 'normal' },
  ];
  return fonts;
}

/** Minimal element helper so this file needs no JSX. */
type El = { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: unknown[]): El {
  const kids = children.flat().filter((c) => c !== null && c !== undefined && c !== false);
  return { type, props: { style: { display: 'flex', ...style }, children: kids.length === 1 ? kids[0] : kids } };
}
const img = (src: string, width: number, height: number, style: Record<string, unknown> = {}): El => ({
  type: 'img',
  props: { src, width, height, style },
});

export type Stamp = 'AUDIT' | 'REPORT' | 'PREVIEW → APPLY';

/** A skill writes to the store when its SKILL.md lists a GraphQL mutation. */
function skillWrites(ref: string): boolean {
  const file = path.join(SKILLS_ROOT, ref.split('/')[0], ref.split('/')[1], 'SKILL.md');
  if (!fs.existsSync(file)) return false;
  const { data } = matter(fs.readFileSync(file, 'utf-8'));
  const ops: string[] = Array.isArray(data.graphql_operations) ? data.graphql_operations : [];
  return ops.some((op) => String(op).endsWith(':mutation'));
}

export function stampFor(skills: string[]): Stamp {
  if (skills.some(skillWrites)) return 'PREVIEW → APPLY';
  const audits = skills.filter((s) => /audit|score|check|access/.test(s)).length;
  return audits > skills.length / 2 ? 'AUDIT' : 'REPORT';
}

export interface WorkOrder {
  no: number;
  title: string;
  task?: string;
  skills: string[];
  /** Overrides the stamp when the note only uses a writing skill in a read-only mode. */
  stamp?: Stamp;
}

/** Assistants shoppers arrive from. Names only where the brand does not license its mark. */
const ASSISTANTS: { name: string; icon?: string; color?: string; wordmark?: boolean }[] = [
  { name: 'ChatGPT' },
  { name: 'Gemini', icon: 'googlegemini.svg', color: '#8E75B2' },
  { name: 'Perplexity', icon: 'perplexity.svg', color: '#1FB8CD' },
  { name: 'Claude', icon: 'claude.svg', color: '#D97757' },
  { name: 'Copilot' },
  { name: 'Meta AI', icon: 'metaai.svg', color: '#9844FF' },
  // Shop's mark is a wordmark, so its chip shows the logo instead of a name.
  { name: 'Shop', icon: 'shop.svg', wordmark: true },
];

function chip(a: (typeof ASSISTANTS)[number]): El {
  if (a.wordmark && a.icon) {
    return h(
      'div',
      { alignItems: 'center', padding: '9px 16px', borderRadius: 999, background: '#5A31F4', border: '1.5px solid #5A31F4' },
      img(logo(a.icon), 52, 21),
    );
  }
  return h(
    'div',
    {
      alignItems: 'center',
      gap: 9,
      padding: '7px 13px',
      border: `1.5px solid ${C.line}`,
      borderRadius: 999,
      background: '#141414',
      color: '#E6E6E6',
      fontFamily: 'Inter',
      fontWeight: 500,
      fontSize: 19,
    },
    a.icon
      ? img(logo(a.icon, a.color), 20, 20)
      : h('div', { width: 8, height: 8, borderRadius: 999, background: C.muted }),
    a.name,
  );
}

function ticket(o: WorkOrder, stamp: Stamp): El {
  const rule = h('div', { borderTop: '2px dashed #B5B5B5', margin: '14px 0' });
  const row = (k: string, v: string) =>
    h('div', { gap: 14 }, h('div', { color: C.muted, width: 58 }, k), h('div', { flex: 1 }, v));
  const mode = stamp === 'PREVIEW → APPLY' ? 'preview, then apply' : 'read-only';
  return h(
    'div',
    {
      position: 'absolute',
      right: 62,
      top: 70,
      width: 366,
      height: 470,
      flexDirection: 'column',
      background: C.paper,
      color: C.ink,
      padding: '26px 26px',
      fontFamily: 'Mono',
      fontSize: 16,
      lineHeight: 1.55,
      transform: 'rotate(3deg)',
      boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
    },
    h(
      'div',
      { justifyContent: 'space-between', fontWeight: 700, fontSize: 20, letterSpacing: 1 },
      h('div', {}, 'WORK ORDER'),
      h('div', {}, `NO.${String(o.no).padStart(3, '0')}`),
    ),
    rule,
    o.task ? row('TASK', o.task) : null,
    row('STORE', 'yourstore'),
    rule,
    h(
      'div',
      { flexDirection: 'column' },
      o.skills.slice(0, 4).map((s) => h('div', {}, `✓ ${s.split('/')[1].replace(/^shopify-admin-/, '')}`)),
    ),
    rule,
    row('MODE', mode),
    h(
      'div',
      {
        position: 'absolute',
        right: 24,
        bottom: 34,
        border: `4px solid ${C.amber}`,
        borderRadius: 6,
        color: C.amber,
        padding: '4px 14px',
        fontWeight: 700,
        fontSize: stamp === 'PREVIEW → APPLY' ? 22 : 28,
        letterSpacing: 2,
        transform: 'rotate(-11deg)',
      },
      stamp,
    ),
  );
}

export async function renderWorkOrder(o: WorkOrder): Promise<Buffer> {
  const stamp = o.stamp ?? stampFor(o.skills);
  const tree = h(
    'div',
    { width: 1200, height: 630, background: C.desk, position: 'relative', fontFamily: 'Inter' },
    // Left column: brand, title, where shoppers come from.
    h(
      'div',
      { position: 'absolute', left: 64, top: 58, width: 610, flexDirection: 'column' },
      h(
        'div',
        { alignItems: 'center', gap: 14 },
        img(`data:image/png;base64,${read('logos/40rty-white.png').toString('base64')}`, 34, 31),
        h('div', { color: C.amber, fontFamily: 'Mono', fontWeight: 700, fontSize: 20, letterSpacing: 4 }, 'THE BACK OFFICE'),
      ),
      h(
        'div',
        { marginTop: 30, color: C.paper, fontWeight: 700, fontSize: 50, lineHeight: 1.12, letterSpacing: -1 },
        o.title,
      ),
      h(
        'div',
        { marginTop: 34, color: C.muted, fontFamily: 'Mono', fontSize: 15, letterSpacing: 2 },
        'WHERE SHOPPERS ASK',
      ),
      h('div', { marginTop: 12, flexWrap: 'wrap', gap: 10, width: 600 }, ASSISTANTS.map(chip)),
    ),
    // Footer: Shopify and the Built for Shopify badge.
    h(
      'div',
      { position: 'absolute', left: 64, bottom: 46, alignItems: 'center', gap: 22 },
      img(logo('shopify.svg', '#95BF47'), 34, 34),
      img(logo('built-for-shopify-light.svg'), 198, 40),
      h('div', { color: C.muted, fontFamily: 'Mono', fontSize: 16, marginLeft: 10 }, 'skills.40rty.ai'),
    ),
    ticket(o, stamp),
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: loadFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

export function workOrderAlt(o: WorkOrder): string {
  const names = o.skills.map((s) => s.split('/')[1].replace(/^shopify-admin-/, '').replace(/-/g, ' '));
  return `Work order No. ${String(o.no).padStart(3, '0')}: ${o.title}, using ${names.join(', ')}`;
}
