import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import { person } from '../data/cv';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: person.name,
    description: person.tagline,
    site: context.site,
    items: posts.filter((p) => !p.data.draft).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      categories: p.data.tags,
      link: `/blog/${p.id}/`,
    })),
  });
}
