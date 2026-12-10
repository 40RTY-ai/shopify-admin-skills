import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderWorkOrder } from '../../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const notes = (await getCollection('back-office', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.pubDate.getTime() - b.data.pubDate.getTime(),
  );
  return notes.map((note, i) => ({
    params: { slug: note.id },
    props: { no: note.data.no ?? i + 1, title: note.data.title, task: note.data.task, skills: note.data.skills, stamp: note.data.stamp },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderWorkOrder(props as Parameters<typeof renderWorkOrder>[0]);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
