import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://elhussieny.site';

// GitHub Pages serves 404.html for unknown paths. Copying index.html there
// lets the client-side router render unknown docs/blog routes and the 404 UI.
copyFileSync('dist/index.html', 'dist/404.html');

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const unescapeJs = (value) =>
  value.replace(/\\(['"\\nrt])/g, (_, char) =>
    ({ "'": "'", '"': '"', '\\': '\\', n: '\n', r: '\r', t: '\t' })[char],
  );

const readStringField = (source, field) => {
  const match = source.match(new RegExp(`${field}:\\s*'((?:\\\\.|[^'\\\\])*)'`, 's'));
  return match ? unescapeJs(match[1]) : undefined;
};

const readNumberField = (source, field) => {
  const match = source.match(new RegExp(`${field}:\\s*(\\d+)`));
  return match ? Number(match[1]) : undefined;
};

const readBlock = (source, field) => {
  const match = source.match(new RegExp(`${field}:\\s*\\{([\\s\\S]*?)\\n\\s*\\},`));
  return match?.[1] ?? '';
};

const readArrayField = (source, field) => {
  const match = source.match(new RegExp(`${field}:\\s*\\[([\\s\\S]*?)\\]`));
  if (!match) return [];
  return [...match[1].matchAll(/'((?:\\.|[^'\\])*)'/g)].map((item) => unescapeJs(item[1]));
};

// Known routes get their own directory entry points so direct loads and
// refreshes return HTTP 200 instead of the 404 fallback. Vite still builds a
// single SPA bundle; these files only bootstrap it at the right URL.
const docsRoutes = [
  'spark',
  'spark/getting-started',
  'spark/architecture',
  'spark/roadmap',
  'spark/labs',
  'spark/use-cases',
  'spark/case-studies',
  'spark/resources',
];

// Article metadata lives in each content module. Read it here so publishing a
// new article only requires adding the module; route entry points, sitemap
// entries, static social metadata, and host fallbacks are generated
// automatically.
const articleDir = 'src/blog/articles';
const articles = readdirSync(articleDir)
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => {
    const source = readFileSync(join(articleDir, file), 'utf8');
    const slug = readStringField(source, 'slug');
    if (!slug) {
      throw new Error(`Article ${file} is missing a slug.`);
    }
    const seo = readBlock(source, 'seo');
    const cover = readBlock(source, 'cover');
    const article = {
      slug,
      publishedAt: readStringField(source, 'publishedAt'),
      updatedAt: readStringField(source, 'updatedAt'),
      seoTitle: readStringField(seo, 'title'),
      seoDescription: readStringField(seo, 'description'),
      coverSrc: readStringField(cover, 'src'),
      coverAlt: readStringField(cover, 'alt'),
      coverWidth: readNumberField(cover, 'width'),
      coverHeight: readNumberField(cover, 'height'),
      categories: readArrayField(source, 'categories'),
      tags: readArrayField(source, 'tags'),
    };
    for (const field of ['seoTitle', 'seoDescription', 'coverSrc', 'coverAlt', 'publishedAt']) {
      if (!article[field]) {
        throw new Error(`Article ${file} is missing ${field}; metadata must be complete.`);
      }
    }
    return article;
  });

const absoluteUrl = (path) => (path?.startsWith('http') ? path : `${SITE}${path ?? ''}`);

// Replace the generic portfolio head with the metadata the runtime SEO hook
// would set. Social crawlers do not execute the SPA, so this is what they read.
function applyStaticMeta(template, meta) {
  const setNamed = (name, content) => {
    template = template.replace(
      new RegExp(`<meta name="${name}" content="[^"]*"\\s*/>`),
      () => `<meta name="${name}" content="${escapeHtml(content)}" />`,
    );
  };
  const setProperty = (property, content) => {
    template = template.replace(
      new RegExp(`<meta property="${property}" content="[^"]*"\\s*/>`),
      () => `<meta property="${property}" content="${escapeHtml(content)}" />`,
    );
  };

  template = template.replace(
    /<title>[\s\S]*?<\/title>/,
    () => `<title>${escapeHtml(meta.title)}</title>`,
  );
  template = template.replace(
    /<link rel="canonical"[^>]*\/>/,
    () => `<link rel="canonical" href="${escapeHtml(meta.url)}" />`,
  );

  setNamed('description', meta.description);
  setProperty('og:type', meta.type);
  setProperty('og:url', meta.url);
  setProperty('og:title', meta.title);
  setProperty('og:description', meta.description);
  setProperty('og:image', meta.image);
  setProperty('og:image:alt', meta.imageAlt);
  if (meta.imageWidth) setProperty('og:image:width', String(meta.imageWidth));
  if (meta.imageHeight) setProperty('og:image:height', String(meta.imageHeight));

  setNamed('twitter:card', 'summary_large_image');
  setNamed('twitter:title', meta.title);
  setNamed('twitter:description', meta.description);
  setNamed('twitter:image', meta.image);
  setNamed('twitter:image:alt', meta.imageAlt);

  if (meta.type === 'article') {
    template = template.replace(/\s*<meta property="article:[^"]*"[^>]*\/>/g, '');
    const articleMeta = [
      meta.publishedTime && ['article:published_time', meta.publishedTime],
      meta.modifiedTime && ['article:modified_time', meta.modifiedTime],
      meta.author && ['article:author', meta.author],
      meta.section && ['article:section', meta.section],
      ...(meta.tags ?? []).map((tag) => ['article:tag', tag]),
    ].filter(Boolean);
    template = template.replace(
      '</head>',
      () =>
        `${articleMeta
          .map(([property, content]) => `    <meta property="${property}" content="${escapeHtml(content)}" />`)
          .join('\n')}\n  </head>`,
    );
  }

  return template;
}

const blogHomeMeta = {
  title: 'Engineering Insights & Technical Research | Elhussieny Sabry',
  description:
    'Technical research on Data Engineering, AI Infrastructure, Distributed Systems, synthetic data, data curation, and data-centric AI.',
  url: `${SITE}/blog`,
  image: existsSync('public/blog/synthetic-data-economics-og.webp')
    ? `${SITE}/blog/synthetic-data-economics-og.webp`
    : `${SITE}/og-image.png`,
  imageAlt: 'Engineering Insights & Technical Research by Elhussieny Sabry',
  imageWidth: 1200,
  imageHeight: 630,
  type: 'website',
};

const articleMeta = (article) => ({
  title: `${article.seoTitle} | Elhussieny Sabry`,
  description: article.seoDescription,
  url: `${SITE}/blog/${article.slug}`,
  image: absoluteUrl(article.coverSrc),
  imageAlt: article.coverAlt,
  imageWidth: article.coverWidth,
  imageHeight: article.coverHeight,
  type: 'article',
  publishedTime: article.publishedAt,
  modifiedTime: article.updatedAt ?? article.publishedAt,
  author: 'Elhussieny Sabry',
  section: article.categories[0],
  tags: article.tags,
});

const blogRoutes = ['blog', ...articles.map((article) => `blog/${article.slug}`)];
const portfolioRoutes = ['projects', 'about', 'resume', 'guestbook', 'console', 'notes', 'settings', 'login'];
const allRoutes = [...docsRoutes, ...blogRoutes, ...portfolioRoutes];
const template = readFileSync('dist/index.html', 'utf8');

for (const route of allRoutes) {
  const dir = `dist/${route}`;
  mkdirSync(dir, { recursive: true });
  const article = articles.find((item) => route === `blog/${item.slug}`);
  const html =
    route === 'blog'
      ? applyStaticMeta(template, blogHomeMeta)
      : article
        ? applyStaticMeta(template, articleMeta(article))
        : template;
  writeFileSync(`${dir}/index.html`, html);
}

// Inject blog URLs into the sitemap. The portfolio and docs URLs stay in the
// source sitemap so their priorities remain explicit and reviewable. Strip any
// blog URLs from a previous run so postbuild is idempotent when executed twice.
const sitemapPath = 'dist/sitemap.xml';
const sitemap = readFileSync(sitemapPath, 'utf8').replace(
  /\s*<url>\s*<loc>https:\/\/elhussieny\.site\/blog(?:\/[^<]*)?<\/loc>[\s\S]*?<\/url>/g,
  '',
);
const latest = articles
  .map((article) => article.updatedAt)
  .filter(Boolean)
  .sort()
  .at(-1);
const blogLastmod = latest ?? new Date().toISOString().slice(0, 10);

const blogUrls = [
  `  <url>\n    <loc>${SITE}/blog</loc>\n    <lastmod>${escapeHtml(blogLastmod)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
  ...articles.map(
    (article) =>
      `  <url>\n    <loc>${SITE}/blog/${escapeHtml(article.slug)}</loc>\n    <lastmod>${escapeHtml(article.updatedAt ?? blogLastmod)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`,
  ),
];

writeFileSync(
  sitemapPath,
  sitemap.replace('</urlset>', () => `${blogUrls.join('\n')}\n</urlset>`),
);

console.log(
  `Generated dist/404.html, ${allRoutes.length} route entry points, ${articles.length} blog sitemap entries, and static social metadata.`,
);
