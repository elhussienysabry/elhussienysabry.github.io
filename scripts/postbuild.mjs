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
    : `${SITE}/og-image.png?v=20270101`,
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

// Al Mostafa Embroidery is a standalone Arabic-first landing page. Its route
// gets its own static metadata so crawlers and social cards read the brand
// even before the SPA loads, while / is left untouched for the portfolio.
const mostafaRoute = 'al-mostafa-embroidery';
const mostafaUrl = `${SITE}/${mostafaRoute}`;

const mostafaMeta = {
  title: 'مصنع المصطفى للتطريز | Al Mostafa Embroidery',
  description:
    'مصنع المصطفى للتطريز — تطريز محوسب على الملابس والأقمشة بأحدث ماكينات التطريز: لوجوهات وشعارات، أسماء شركات ومؤسسات، ملابس مدارس وحضانات، وتنفيذ جميع التصميمات والمقاسات.',
  url: mostafaUrl,
  image: `${mostafaUrl}/og-cover.jpg`,
  imageAlt: 'شعار مصنع المصطفى للتطريز مع زهور مطرزة بخيوط ذهبية',
  imageWidth: 1200,
  imageHeight: 630,
  locale: 'ar_EG',
};

const mostafaJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${mostafaUrl}/#organization`,
  name: 'Al Mostafa Embroidery',
  alternateName: ['مصنع المصطفى للتطريز', 'Al Mostafa Embroidery Factory'],
  description:
    'مصنع المصطفى للتطريز متخصص في تنفيذ جميع أعمال التطريز على الملابس والأقمشة، باستخدام أحدث ماكينات التطريز، مع الاهتمام بأدق التفاصيل وتقديم جودة عالية في كل قطعة.',
  url: mostafaUrl,
  logo: `${mostafaUrl}/logo-lockup.webp`,
  image: mostafaMeta.image,
  telephone: ['+201274568294', '+201208132167'],
  sameAs: ['https://www.facebook.com/AlMustafaEmbroideryy/'],
  knowsAbout: [
    'Computerized Embroidery',
    'Textile Manufacturing',
    'Logo Embroidery',
    'School Uniform Embroidery',
  ],
};

function applyMostafaStaticMeta(source) {
  let out = source.replace('<html lang="en">', '<html lang="ar" dir="rtl">');
  out = out.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(mostafaMeta.title)}</title>`);
  out = out.replace(
    /<link rel="canonical"[^>]*\/>/,
    () => `<link rel="canonical" href="${escapeHtml(mostafaMeta.url)}" />`,
  );

  // This route has its own warm ivory surface; keep the first paint light
  // instead of booting the portfolio's saved dark theme.
  out = out.replace(
    /<meta name="color-scheme" content="dark"\s*\/>/,
    '<meta name="color-scheme" content="light" />',
  );
  out = out.replace(
    /<script>\s*\(function \(\) \{\s*var root = document\.documentElement;[\s\S]*?\}\)\(\);\s*<\/script>/,
    () =>
      `<style>html,body{margin:0;background-color:#fbf7f0;color:#241f18}</style>\n    <script>document.documentElement.setAttribute('data-theme','light');document.documentElement.style.colorScheme='light';</script>`,
  );

  const set = (attribute, key, content) => {
    const pattern = new RegExp(`<meta ${attribute}="${key}" content="[^"]*"\\s*/>`);
    out = out.replace(pattern, () => `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`);
  };

  set('name', 'description', mostafaMeta.description);
  set('name', 'author', 'Al Mostafa Embroidery');
  set(
    'name',
    'keywords',
    'مصنع المصطفى للتطريز, تطريز, تطريز محوسب, Al Mostafa Embroidery, تطريز شعارات, تطريز ملابس, تطريز أقمشة',
  );
  set('name', 'theme-color', '#fbf7f0');
  set('name', 'twitter:card', 'summary_large_image');
  set('name', 'twitter:title', mostafaMeta.title);
  set('name', 'twitter:description', mostafaMeta.description);
  set('name', 'twitter:image', mostafaMeta.image);
  set('name', 'twitter:image:alt', mostafaMeta.imageAlt);
  set('property', 'og:site_name', 'Al Mostafa Embroidery');
  set('property', 'og:type', 'website');
  set('property', 'og:url', mostafaMeta.url);
  set('property', 'og:title', mostafaMeta.title);
  set('property', 'og:description', mostafaMeta.description);
  set('property', 'og:image', mostafaMeta.image);
  set('property', 'og:image:alt', mostafaMeta.imageAlt);
  set('property', 'og:image:width', String(mostafaMeta.imageWidth));
  set('property', 'og:image:height', String(mostafaMeta.imageHeight));
  set('property', 'og:locale', mostafaMeta.locale);

  // Swap the portfolio font preloads for the two Arabic faces above the fold.
  out = out.replace(
    /<!-- Preload fonts for Core Web Vitals -->[\s\S]*?(?=<!-- Structured Data)/,
    () =>
      `<!-- Preload fonts used above the fold -->\n    <link rel="preload" href="/${mostafaRoute}/fonts/el-messiri-700-arabic.woff2" as="font" type="font/woff2" crossorigin />\n    <link rel="preload" href="/${mostafaRoute}/fonts/ibm-plex-sans-arabic-400-arabic.woff2" as="font" type="font/woff2" crossorigin />\n\n    `,
  );

  // Replace the portfolio person schema with the embroidery factory schema.
  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    () =>
      `<script type="application/ld+json" id="alm-structured-data">\n${JSON.stringify(mostafaJsonLd, null, 2).replace(/<\//g, '<\\/')}\n    </script>`,
  );

  return out;
}

const mizanRoute = 'projects/mizan';
const mizanUrl = `${SITE}/${mizanRoute}`;

const mizanMeta = {
  title: 'MIZAN — Financial Reconciliation & Investigation Engine | Elhussieny Sabry',
  description:
    'MIZAN is a local financial reconciliation engine for Northstar Commerce. It ingests synthetic EGP exports, matches Orders to Payments and Payments to Gateway Settlements with exact keys and amounts, and keeps every outcome tied to source evidence.',
  url: mizanUrl,
  image: `${mizanUrl}-og.png`,
  imageAlt: 'MIZAN financial reconciliation engine case study covering ingestion, matching, and evidence',
  imageWidth: 1200,
  imageHeight: 630,
  type: 'website',
};

const mizanJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareSourceCode',
      '@id': `${mizanUrl}#project`,
      name: 'MIZAN',
      alternateName: 'Financial Reconciliation & Investigation Engine',
      description: mizanMeta.description,
      url: mizanUrl,
      codeRepository: 'https://github.com/elhussienysabry/Mizan',
      programmingLanguage: ['Python', 'TypeScript'],
      author: {
        '@type': 'Person',
        name: 'Elhussieny Sabry',
        url: `${SITE}/`,
      },
      isPartOf: { '@id': `${SITE}/#website` },
      keywords: [
        'Financial Reconciliation',
        'Conservative Matching',
        'Data Engineering',
        'Python',
        'PostgreSQL',
        'Polars',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${mizanUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}/projects` },
        { '@type': 'ListItem', position: 3, name: 'MIZAN', item: mizanUrl },
      ],
    },
  ],
};

function applyMizanStaticMeta(source) {
  const out = applyStaticMeta(source, mizanMeta);
  return out.replace(
    '  </head>',
    () =>
      `    <script type="application/ld+json" id="mizan-structured-data">\n${JSON.stringify(mizanJsonLd, null, 2).replace(/<\//g, '<\\/')}\n    </script>\n  </head>`,
  );
}

const portfolioRoutes = [
  'projects',
  'about',
  'resume',
  'guestbook',
  'console',
  'notes',
  'settings',
  'login',
  mostafaRoute,
  mizanRoute,
  'projects/retailflow-pipeline',
  'projects/salespulse',
  'projects/spark-docker',
  'projects/mergemate',
  'projects/termchat',
];
const allRoutes = [...docsRoutes, ...blogRoutes, ...portfolioRoutes];
const template = readFileSync('dist/index.html', 'utf8');

for (const route of allRoutes) {
  const dir = `dist/${route}`;
  mkdirSync(dir, { recursive: true });
  const article = articles.find((item) => route === `blog/${item.slug}`);
  const html =
    route === 'blog'
      ? applyStaticMeta(template, blogHomeMeta)
      : route === mostafaRoute
        ? applyMostafaStaticMeta(template)
        : route === mizanRoute
          ? applyMizanStaticMeta(template)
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
