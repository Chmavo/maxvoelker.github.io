import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { person, seo } from '../content/profile.js';

export async function GET({ site }) {
  const posts = await getCollection('blog');
  return rss({
    title: person.name,
    description: seo.description,
    site,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/blog/${id}/`,
    })),
  });
}
