// npm run new -- "My post title" [tag ...]
// Creates src/content/blog/YYYY-MM-DD-my-post-title.md as a draft.
import { writeFileSync, existsSync } from 'node:fs';
const [title, ...tags] = process.argv.slice(2);
if (!title) { console.error('Usage: npm run new -- "Post title" [tag ...]'); process.exit(1); }
const date = new Date().toISOString().slice(0, 10);
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `src/content/blog/${date}-${slug}.md`;
if (existsSync(file)) { console.error(`${file} already exists`); process.exit(1); }
writeFileSync(file, `---\ntitle: ${JSON.stringify(title)}\ndescription: ""\ndate: ${date}\ntags: [${tags.join(', ')}]\ndraft: true\n---\n\n`);
console.log(`Created ${file} (draft: set draft: false to publish)`);
