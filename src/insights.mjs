import { readFileSync } from 'node:fs';
import { breadcrumb, ctaBand, eyebrow, icon } from './components.mjs';

// One collection drives cards, archives, articles, recommendations and sitemap pages.
const collection = JSON.parse(readFileSync(new URL('./insights/posts.json', import.meta.url), 'utf8'));
export const insightsPosts = collection.posts;
const PAGE_SIZE = 9;

function esc(value = '') {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function localAsset(value) {
  if (typeof value !== 'string' || !value.startsWith('/assets/') || value.includes('..') || /["<>]/.test(value)) throw new Error(`Invalid Insights asset: ${value}`);
  return esc(value);
}

function readableDate(value) {
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(value));
}

function inline(text) {
  // Reuse the website's own booking path for the old LinkedIn short CTA links.
  const safe = esc(text);
  return safe.replace(/https?:\/\/[^\s<]+/g, (url) => {
    if (/^https?:\/\/(?:lnkd\.in|(?:www\.)?capitalgenerations\.com)\//.test(url)) return '<a href="/book/">Let’s talk sales</a>';
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
  });
}

function blocks(items = []) {
  return items.map((block) => {
    if (block.type === 'heading') { const level = block.level === 3 ? 3 : 2; return `<h${level}>${esc(block.text)}</h${level}>`; }
    if (block.type === 'list') return `<ul>${block.items.map((item) => `<li>${inline(item)}</li>`).join('')}</ul>`;
    if (block.type === 'quote') return `<blockquote><p>${inline(block.text)}</p></blockquote>`;
    return `<p>${inline(block.text)}</p>`;
  }).join('\n');
}

function breadcrumbs(items) {
  return breadcrumb(items.map((item) => ({ ...item, label: esc(item.label) })));
}

function articlePath(post) { return `/insights/${post.slug}`; }
function archivePath(number) { return number === 1 ? '/insights' : `/insights/page/${number}`; }

function card(post, { heading = 'h2', eager = false } = {}) {
  const media = post.media;
  const cover = media?.thumbnail;
  const small = media?.thumbnailSmall;
  const titleId = `insight-card-${post.slug}`;
  const visual = cover
    ? `<img src="${localAsset(cover.src)}"${small ? ` srcset="${localAsset(small.src)} ${small.width}w, ${localAsset(cover.src)} ${cover.width}w" sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1000px) calc((100vw - 64px) / 2), 380px"` : ''} width="${cover.width}" height="${cover.height}" alt="${esc(media.alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" />`
    : `<div class="insights-card__brand" aria-hidden="true"><img src="/assets/images/logo-capital-generations-566.webp" width="566" height="240" alt="" loading="lazy" /><span>Perspectives on better sales.</span><i></i><b>INSIGHTS</b></div>`;
  return `<article class="insights-card"><a href="${articlePath(post)}" class="insights-card__link" aria-labelledby="${titleId}" data-insight-card="${esc(post.slug)}"><div class="insights-card__media">${visual}</div><div class="insights-card__body"><time datetime="${esc(post.datePublished)}">${readableDate(post.datePublished)}</time><${heading} id="${titleId}">${esc(post.title)}</${heading}><p>${esc(post.preview)}</p><span class="insights-card__read">Read more ${icon('arrow')}</span></div></a></article>`;
}

function documentViewer(media, title) {
  if (!media.pdf) return '';
  const src = localAsset(media.pdf);
  return `<div class="insights-document"><details data-insights-document><summary>View the PDF on this page</summary><div data-document-container data-document-src="${src}" data-document-title="${esc(title)}"><noscript><p>Use the PDF links below to open or download this document.</p></noscript></div></details><div class="insights-document__links"><a href="${src}" target="_blank" rel="noopener noreferrer">Open PDF in a new tab ${icon('arrow')}</a><a href="${src}" download data-track="insights_pdf_download">Download PDF ${icon('arrow')}</a></div></div>`;
}

function mediaViewer(media, title) {
  if (!media) return '';
  if (media.type === 'video') {
    return `<div class="insights-media"><video controls playsinline preload="none"${media.poster ? ` poster="${localAsset(media.poster)}"` : ''} width="${media.width || 1280}" height="${media.height || 720}" aria-label="${esc(title)}"><source src="${localAsset(media.src)}" type="${esc(media.mimeType || 'video/mp4')}" />Your browser does not support this video. <a href="${localAsset(media.src)}">Open the video</a>.</video></div>`;
  }
  const slides = media.slides || [];
  const images = slides.map((slide, index) => `<figure class="insights-slide"${slides.length > 1 ? ` role="group" aria-roledescription="slide" aria-label="${index + 1} of ${slides.length}"` : ''}><img src="${localAsset(slide.src)}"${slide.smallSrc ? ` srcset="${localAsset(slide.smallSrc)} ${slide.smallWidth}w, ${localAsset(slide.src)} ${slide.width}w" sizes="(max-width: 900px) calc(100vw - 40px), 900px"` : ''} width="${slide.width}" height="${slide.height}" alt="${esc(slide.alt || media.alt)}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async" /></figure>`).join('');
  let viewer = slides.length === 1 ? `<div class="insights-single-image">${images}</div>` : '';
  if (slides.length > 1) {
    const first = slides[0];
    viewer = `<div class="insights-carousel" data-insights-carousel role="region" aria-roledescription="carousel" aria-label="${esc(title)}"><div class="insights-slides" data-insights-slides tabindex="0" style="--slide-ratio: ${first.width} / ${first.height}">${images}</div><div class="insights-carousel__controls" data-carousel-controls hidden><button type="button" data-slide-previous aria-label="Previous slide" disabled>←</button><div class="insights-carousel__dots">${slides.map((_, i) => `<button type="button" data-slide-index="${i}" aria-label="Go to slide ${i + 1}"${i === 0 ? ' aria-current="true"' : ''}><span class="sr-only">Slide ${i + 1}</span></button>`).join('')}</div><button type="button" data-slide-next aria-label="Next slide">→</button><span class="insights-carousel__status" data-slide-status aria-live="polite">Slide 1 of ${slides.length}</span></div><noscript><p class="insights-media__hint">Swipe or scroll horizontally to read every slide.</p></noscript></div>`;
  }
  return `<div class="insights-media">${viewer}${documentViewer(media, title)}</div>`;
}

function mediaTranscript(media) {
  if (!media?.transcript?.length) return '';
  return `<details class="insights-transcript"><summary>Read the ${media.slides?.length > 1 ? 'slide' : 'graphic'} text</summary><div class="insights-transcript__content"><h2>${media.slides?.length > 1 ? 'Slide text' : 'Graphic text'}</h2>${media.transcript.map((slide) => `<section><h3>${esc(slide.heading)}</h3>${blocks(slide.blocks)}</section>`).join('')}</div></details>`;
}

function salesCta(site) {
  return ctaBand({ title: 'Put the ideas to work in your sales team.', description: 'Tell us where sales is getting stuck. We can talk through the people, process, and support that could help.', primaryHref: site.bookingPath, primaryLabel: 'Let’s talk sales' });
}

function basePage(data) {
  return { ...data, stylesheets: ['/assets/insights.css'], scripts: ['/assets/insights.js'] };
}

function articlePage(site, post, sorted) {
  const url = `${site.url}${articlePath(post)}`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Insights', href: '/insights' }, { label: post.title, href: articlePath(post) }];
  const more = sorted.filter((other) => other.slug !== post.slug).slice(0, 3);
  const image = post.media?.socialImage || '/assets/images/og-default.jpg';
  const articleSchema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${url}#article`,
    url, headline: post.title, description: post.description,
    datePublished: post.datePublished,
    ...(post.dateModified ? { dateModified: post.dateModified } : {}),
    author: { '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.name, url: site.url },
    publisher: { '@id': `${site.url}/#organization` },
    ...(post.linkedinUrl ? { isBasedOn: post.linkedinUrl } : {}),
    image: [`${site.url}${image}`], inLanguage: 'en-US',
    mainEntityOfPage: { '@id': `${url}/#webpage` },
    isPartOf: { '@id': `${site.url}/insights#collection` },
  };
  return basePage({
    path: articlePath(post), title: `${post.seoTitle || post.title} | Capital Generations`,
    description: post.description, ogTitle: post.title, ogType: 'article', ogImage: image,
    ogImageAlt: post.media?.alt || 'Capital Generations Insights',
    datePublished: post.datePublished, dateModified: post.dateModified,
    lastmod: (post.dateModified || post.datePublished).slice(0, 10),
    breadcrumbs: crumbs, mainEntity: { '@id': articleSchema['@id'] }, linkedData: [articleSchema],
    body: `<article class="insight-article"><header class="insight-article__header"><div class="container insight-article__width">${breadcrumbs(crumbs)}${eyebrow('Capital Generations Insights')}<h1>${esc(post.title)}</h1><div class="insight-article__byline"><time datetime="${esc(post.datePublished)}">${readableDate(post.datePublished)}</time><span>Published by <a href="/about">Capital Generations</a></span>${post.dateModified ? `<span>Updated <time datetime="${esc(post.dateModified)}">${readableDate(post.dateModified)}</time></span>` : ''}</div></div></header><div class="container insight-article__width insight-article__content"><div class="insight-article__prose">${blocks(post.body)}</div>${mediaViewer(post.media, post.title)}${mediaTranscript(post.media)}${post.relatedLinks?.length ? `<aside class="insights-service-links" aria-label="Related Capital Generations services"><p>Explore how we put this into practice:</p><ul>${post.relatedLinks.map((link) => `<li><a href="${esc(link.href)}">${esc(link.label)} ${icon('arrow')}</a></li>`).join('')}</ul></aside>` : ''}<footer class="insight-article__footer"><a class="text-link" href="/insights">← Back to Insights</a>${post.linkedinUrl ? `<a class="text-link" href="${esc(post.linkedinUrl)}" target="_blank" rel="noopener noreferrer" data-track="insights_linkedin_click">View the original LinkedIn post ${icon('arrow')}</a>` : ''}</footer></div></article><section class="insights-more section--soft" aria-labelledby="more-insights-title"><div class="container"><h2 id="more-insights-title">More Insights</h2><div class="insights-grid">${more.map((other) => card(other, { heading: 'h3' })).join('')}</div></div></section>${salesCta(site)}`,
  });
}

function listingPage(site, sorted, number) {
  const total = Math.ceil(sorted.length / PAGE_SIZE);
  const start = (number - 1) * PAGE_SIZE;
  const selected = sorted.slice(start, start + PAGE_SIZE);
  const path = archivePath(number);
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Insights', href: '/insights' }];
  if (number > 1) crumbs.push({ label: `Page ${number}`, href: path });
  const listId = `${site.url}${path}#articles`;
  const data = {
    '@context': 'https://schema.org', '@type': 'ItemList', '@id': listId,
    name: number === 1 ? 'Capital Generations Insights' : `Capital Generations Insights, page ${number}`,
    numberOfItems: selected.length,
    itemListElement: selected.map((post, index) => ({ '@type': 'ListItem', position: start + index + 1, name: post.title, url: `${site.url}${articlePath(post)}` })),
  };
  return basePage({
    path, title: number === 1 ? 'B2B Sales Insights | Capital Generations' : `B2B Sales Insights: Page ${number} | Capital Generations`,
    description: number === 1 ? 'Explore Capital Generations insights on B2B sales, pipeline generation, SDR and AE teams, sales outsourcing, and practical ways to improve outbound performance.' : `Browse page ${number} of Capital Generations Insights for practical perspectives on B2B sales, SDR teams, pipeline generation, and sales team performance.`,
    schemaType: 'CollectionPage', breadcrumbs: crumbs,
    mainEntity: { '@id': listId },
    linkedData: [data, ...(number === 1 ? [{ '@context': 'https://schema.org', '@type': 'Blog', '@id': `${site.url}/insights#collection`, name: 'Capital Generations Insights', url: `${site.url}/insights`, publisher: { '@id': `${site.url}/#organization` }, inLanguage: 'en-US' }] : [])],
    lastmod: sorted.reduce((latest, post) => (post.dateModified || post.datePublished) > latest ? (post.dateModified || post.datePublished) : latest, '').slice(0, 10),
    body: `<section class="insights-hero section--dark"><div class="container">${breadcrumbs(crumbs)}${eyebrow('Ideas for better sales', 'light')}<h1>Capital Generations Insights</h1><p>Explore practical insights, strategies and perspectives on B2B sales, pipeline generation, sales outsourcing and building high performing sales teams.</p>${number > 1 ? `<p class="insights-hero__page">Page ${number} of ${total}</p>` : ''}</div></section><section class="insights-list" aria-label="Published insights"><div class="container"><div class="insights-grid" data-insights-grid>${selected.map((post, i) => card(post, { eager: i === 0 })).join('')}</div><div class="insights-load"><p data-insights-status role="status" aria-live="polite">${number === 1 ? `${selected.length} of ${sorted.length} insights` : `Insights ${start + 1} to ${start + selected.length} of ${sorted.length}`}</p>${number < total ? `<a class="button button--primary" href="${archivePath(number + 1)}" data-insights-more data-total="${sorted.length}"><span>Load more</span>${icon('arrow')}</a>` : ''}</div><nav class="insights-pagination" aria-label="Insights pages">${Array.from({ length: total }, (_, i) => `<a href="${archivePath(i + 1)}"${number === i + 1 ? ' aria-current="page"' : ''}>${i + 1}</a>`).join('')}</nav></div></section>${salesCta(site)}`,
  });
}

export function buildInsightsPages(site) {
  const slugs = new Set();
  for (const post of insightsPosts) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) || slugs.has(post.slug)) throw new Error(`Invalid or duplicate Insights slug: ${post.slug}`);
    slugs.add(post.slug);
    if (!post.title || !post.description || !post.preview || !Array.isArray(post.body) || Number.isNaN(Date.parse(post.datePublished))) throw new Error(`Incomplete Insights article: ${post.slug}`);
    if (post.linkedinUrl && !/^https:\/\/(?:www\.)?linkedin\.com\//.test(post.linkedinUrl)) throw new Error(`Invalid LinkedIn attribution: ${post.slug}`);
  }
  const sorted = [...insightsPosts].sort((a, b) => b.datePublished.localeCompare(a.datePublished) || a.slug.localeCompare(b.slug));
  return [
    ...Array.from({ length: Math.ceil(sorted.length / PAGE_SIZE) }, (_, i) => listingPage(site, sorted, i + 1)),
    ...sorted.map((post) => articlePage(site, post, sorted)),
  ];
}
