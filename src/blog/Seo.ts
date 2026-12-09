import React from 'react';
import type { ArticleMeta } from './types';

const SITE_URL = 'https://elhussieny.site';

type MetaKind = 'website' | 'article';

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  kind?: MetaKind;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

function setMeta(selector: string, content: string, attribute: 'name' | 'property' = 'name') {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, selector.replace(/^meta\[(?:name|property)="|"\]$/g, ''));
    element.dataset.blogSeo = 'true';
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Keeps document metadata in sync with the client-side route. The base HTML in
 * index.html stays intact for crawlers; this hook refines it per page and
 * restores the previous values when the route changes.
 */
export function useSeo({
  title,
  description,
  path,
  image = '/blog/synthetic-data-economics-og.webp',
  imageAlt = 'Engineering Insights & Technical Research by Elhussieny Sabry',
  kind = 'website',
  publishedTime,
  modifiedTime,
  author = 'Elhussieny Sabry',
  section,
  tags = [],
  structuredData,
}: SeoOptions) {
  React.useEffect(() => {
    const previousTitle = document.title;
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.getAttribute('href') ?? null;
    const metaSnapshot = new Map<string, string | null>();

    const selectors = [
      'meta[name="description"]',
      'meta[property="og:type"]',
      'meta[property="og:title"]',
      'meta[property="og:description"]',
      'meta[property="og:url"]',
      'meta[property="og:image"]',
      'meta[property="og:image:alt"]',
      'meta[name="twitter:title"]',
      'meta[name="twitter:description"]',
      'meta[name="twitter:image"]',
      'meta[name="twitter:image:alt"]',
      'meta[property="article:published_time"]',
      'meta[property="article:modified_time"]',
      'meta[property="article:author"]',
      'meta[property="article:section"]',
      'meta[name="author"]',
    ];

    for (const selector of selectors) {
      metaSnapshot.set(selector, document.head.querySelector(selector)?.getAttribute('content') ?? null);
    }

    const previousTags = Array.from(
      document.head.querySelectorAll<HTMLMetaElement>('meta[property="article:tag"]'),
    );

    const url = absoluteUrl(path);
    const imageUrl = absoluteUrl(image);

    document.title = title;

    if (canonical) canonical.href = url;

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:type"]', kind, 'property');
    setMeta('meta[property="og:title"]', title, 'property');
    setMeta('meta[property="og:description"]', description, 'property');
    setMeta('meta[property="og:url"]', url, 'property');
    setMeta('meta[property="og:image"]', imageUrl, 'property');
    setMeta('meta[property="og:image:alt"]', imageAlt, 'property');
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', imageUrl);
    setMeta('meta[name="twitter:image:alt"]', imageAlt);
    setMeta('meta[name="author"]', author);

    if (publishedTime) setMeta('meta[property="article:published_time"]', publishedTime, 'property');
    if (modifiedTime) setMeta('meta[property="article:modified_time"]', modifiedTime, 'property');
    if (author) setMeta('meta[property="article:author"]', author, 'property');
    if (section) setMeta('meta[property="article:section"]', section, 'property');

    for (const tag of tags) {
      const element = document.createElement('meta');
      element.setAttribute('property', 'article:tag');
      element.setAttribute('content', tag);
      element.dataset.blogSeo = 'true';
      document.head.appendChild(element);
    }

    const scriptId = 'blog-structured-data';
    const previousScript = document.getElementById(scriptId);
    const previousScriptText = previousScript?.textContent ?? null;
    const script = previousScript ?? document.createElement('script');
    script.id = scriptId;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(
      structuredData
        ? {
            '@context': 'https://schema.org',
            '@graph': Array.isArray(structuredData) ? structuredData : [structuredData],
          }
        : {},
    );
    if (!previousScript) document.head.appendChild(script);

    return () => {
      document.title = previousTitle;
      if (canonical) {
        if (previousCanonical === null) canonical.removeAttribute('href');
        else canonical.href = previousCanonical;
      }
      for (const [selector, content] of metaSnapshot) {
        const element = document.head.querySelector(selector);
        if (element && content !== null) element.setAttribute('content', content);
        else if (element?.getAttribute('data-blog-seo') === 'true') element.remove();
      }
      previousTags.forEach((element) => element.remove());
      if (previousScript) {
        script.textContent = previousScriptText ?? '';
      } else {
        script.remove();
      }
    };
  }, [
    author,
    description,
    image,
    imageAlt,
    kind,
    modifiedTime,
    path,
    publishedTime,
    section,
    structuredData,
    tags,
    title,
  ]);
}

export function articleStructuredData(meta: ArticleMeta) {
  const url = `${SITE_URL}/blog/${meta.slug}`;
  const image = absoluteUrl(meta.cover.src);

  return [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: meta.title,
      description: meta.seo.description,
      url,
      mainEntityOfPage: url,
      image: [image],
      datePublished: meta.publishedAt,
      dateModified: meta.updatedAt ?? meta.publishedAt,
      author: {
        '@type': 'Person',
        name: meta.author.name,
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Person',
        name: 'Elhussieny Sabry',
        url: SITE_URL,
      },
      articleSection: meta.categories,
      keywords: [...meta.tags, ...meta.keywords].join(', '),
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: `${SITE_URL}/blog`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: meta.title,
          item: url,
        },
      ],
    },
  ];
}

export { SITE_URL };
