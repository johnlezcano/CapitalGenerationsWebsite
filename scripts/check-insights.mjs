import { readFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../site.config.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const posts = JSON.parse(await readFile(path.join(root, 'src/insights/posts.json'), 'utf8')).posts;
const errors = [];
const expect = (condition, message) => { if (!condition) errors.push(message); };
const fileFor = (url) => path.join(dist, url === '/' ? 'index.html' : `${url.replace(/^\//, '')}/index.html`);
const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>');
const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
const locs = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => decode(match[1])));
const llms = await readFile(path.join(dist, 'llms.txt'), 'utf8');
const index = await readFile(fileFor('/insights'), 'utf8');
const uniqueDescriptions = new Set();
const expectedSlugs = new Set(posts.map((post) => post.slug));

expect((index.match(/class="insights-card"/g) || []).length === Math.min(9, posts.length), 'Insights must initially render nine or fewer real cards.');
expect(!index.includes('api.linkedin.com') && !index.includes('platform.linkedin.com'), 'Insights must not depend on the LinkedIn API or an embed widget.');

// Follow ordinary anchor links only, with no JavaScript, to catch orphan articles.
const discovered = new Set(['/insights']);
const queue = ['/insights'];
while (queue.length) {
  const url = queue.shift();
  const html = await readFile(fileFor(url), 'utf8');
  for (const match of html.matchAll(/href="(\/insights(?:\/[a-z0-9/-]+)?)"/g)) {
    const target = match[1];
    if (!discovered.has(target)) { discovered.add(target); queue.push(target); }
  }
}

const publishedOrder = [...posts].sort((a, b) => b.datePublished.localeCompare(a.datePublished) || a.slug.localeCompare(b.slug));
const archiveCount = Math.ceil(posts.length / 9);
for (let number = 1; number <= archiveCount; number += 1) {
  const url = number === 1 ? '/insights' : `/insights/page/${number}`;
  const html = await readFile(fileFor(url), 'utf8');
  const actual = [...html.matchAll(/data-insight-card="([^"]+)"/g)].map((match) => match[1]);
  const expected = publishedOrder.slice((number - 1) * 9, number * 9).map((post) => post.slug);
  expect(JSON.stringify(actual) === JSON.stringify(expected), `${url}: archive order or page boundary is incorrect.`);
  expect(html.includes(`rel="canonical" href="${site.url}${url}"`), `${url}: archive must have its own canonical.`);
  expect(locs.has(`${site.url}${url}`), `${url}: missing from sitemap.`);
  if (number < archiveCount) expect(html.includes(`href="/insights/page/${number + 1}"`), `${url}: missing crawlable next archive link.`);
}

for (const post of posts) {
  const url = `/insights/${post.slug}`;
  const html = await readFile(fileFor(url), 'utf8');
  expect(discovered.has(url), `${url}: not reachable through ordinary Insights anchor links.`);
  expect(locs.has(`${site.url}${url}`), `${url}: missing from sitemap.`);
  expect(llms.includes(`${site.url}${url}`), `${url}: missing from generated llms.txt.`);
  expect(!uniqueDescriptions.has(post.description), `${url}: duplicate article description.`);
  uniqueDescriptions.add(post.description);
  expect(html.includes(`rel="canonical" href="${site.url}${url}"`), `${url}: wrong canonical.`);
  expect(html.includes('content="article"'), `${url}: missing article Open Graph type.`);
  expect(html.includes('content="index,follow,'), `${url}: indexing is not permitted.`);
  expect(!html.includes('Founder and Managing Director'), `${url}: old title remains.`);
  const schemas = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const ids = schemas.map((schema) => schema['@id']).filter(Boolean);
  expect(new Set(ids).size === ids.length, `${url}: duplicate top level structured data IDs.`);
  const articles = schemas.filter((schema) => schema['@type'] === 'BlogPosting');
  expect(articles.length === 1, `${url}: expected one BlogPosting.`);
  const article = articles[0] || {};
  expect(article.headline === post.title && article.datePublished === post.datePublished, `${url}: title or original publication date differs from the content collection.`);
  expect(article.publisher?.['@id'] === `${site.url}/#organization`, `${url}: incorrect publisher reference.`);
  expect(article.mainEntityOfPage?.['@id'] === `${site.url}${url}/#webpage`, `${url}: incorrect article page reference.`);
  expect(!!schemas.find((schema) => schema['@type'] === 'BreadcrumbList'), `${url}: missing breadcrumb data.`);
  if (!post.dateModified) expect(!article.dateModified, `${url}: modification date was invented.`);
  if (post.linkedinUrl) expect(html.includes(`href="${post.linkedinUrl}" target="_blank" rel="noopener noreferrer"`), `${url}: LinkedIn attribution must open safely in a new tab.`);
  if (post.media?.transcript?.length) expect(html.includes('class="insights-transcript"'), `${url}: media text must be present in initial HTML.`);
  const more = html.split('id="more-insights-title"')[1] || '';
  expect(!more.includes(`data-insight-card="${post.slug}"`), `${url}: article recommends itself.`);
  expect((more.match(/data-insight-card=/g) || []).length === Math.min(3, posts.length - 1), `${url}: incorrect recent article count.`);
  for (const srcset of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const value of srcset[1].split(',')) {
      const asset = value.trim().split(/\s+/)[0];
      if (asset.startsWith('/')) expect((await stat(path.join(dist, asset))).isFile(), `${url}: missing responsive image ${asset}`);
    }
  }
}

// New Insights assets and scripts must not be imported by unrelated pages.
for (const name of ['index.html', 'services/index.html', 'faq/index.html', 'book/index.html']) {
  const html = await readFile(path.join(dist, name), 'utf8');
  expect(!html.includes('src="/assets/insights.js"'), `${name}: unrelated page loads the Insights script.`);
  expect(!html.includes('href="/assets/insights.css"'), `${name}: unrelated page loads the Insights stylesheet.`);
}

const onDisk = (await readdir(path.join(dist, 'insights'), { withFileTypes: true })).filter((entry) => entry.isDirectory() && entry.name !== 'page').map((entry) => entry.name);
expect(onDisk.every((slug) => expectedSlugs.has(slug)), 'Unselected Insights article found in the output.');
expect(onDisk.length === posts.length, 'Article count differs from the approved content collection.');
if (errors.length) { errors.forEach((error) => console.error(error)); process.exitCode = 1; }
else console.log(`Insights checks passed: ${posts.length} articles, ${archiveCount} crawlable archives, unique metadata, publisher and breadcrumb data, dates, media, recommendations, and sitemap coverage.`);
