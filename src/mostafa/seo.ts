import React from 'react';
import { brand, facebookUrl, phones } from './content';

const SITE = 'https://elhussieny.site';
export const MOSTAFA_PATH = '/al-mostafa-embroidery';
export const MOSTAFA_URL = `${SITE}${MOSTAFA_PATH}`;
const OG_IMAGE = `${SITE}${MOSTAFA_PATH}/og-cover.jpg`;

export const mostafaMeta = {
  title: 'مصنع المصطفى للتطريز | Al Mostafa Embroidery',
  description:
    'مصنع المصطفى للتطريز — تطريز محوسب على الملابس والأقمشة بأحدث ماكينات التطريز: لوجوهات وشعارات، أسماء شركات ومؤسسات، ملابس مدارس وحضانات، وتنفيذ جميع التصميمات والمقاسات.',
  url: MOSTAFA_URL,
  image: OG_IMAGE,
  imageAlt: 'شعار مصنع المصطفى للتطريز مع زهور مطرزة بخيوط ذهبية',
  imageWidth: 1200,
  imageHeight: 630,
  locale: 'ar_EG',
};

export const mostafaJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${MOSTAFA_URL}/#organization`,
  name: 'Al Mostafa Embroidery',
  alternateName: ['مصنع المصطفى للتطريز', 'Al Mostafa Embroidery Factory'],
  description: brand.aboutBody,
  url: MOSTAFA_URL,
  logo: `${SITE}${MOSTAFA_PATH}/logo-lockup.webp`,
  image: OG_IMAGE,
  telephone: phones.map((phone) => phone.tel),
  sameAs: [facebookUrl],
  knowsAbout: [
    'Computerized Embroidery',
    'Textile Manufacturing',
    'Logo Embroidery',
    'School Uniform Embroidery',
  ],
};

const MANAGED_META = [
  ['name', 'description'],
  ['name', 'author'],
  ['name', 'keywords'],
  ['name', 'theme-color'],
  ['name', 'twitter:card'],
  ['name', 'twitter:title'],
  ['name', 'twitter:description'],
  ['name', 'twitter:image'],
  ['name', 'twitter:image:alt'],
  ['property', 'og:site_name'],
  ['property', 'og:type'],
  ['property', 'og:url'],
  ['property', 'og:title'],
  ['property', 'og:description'],
  ['property', 'og:image'],
  ['property', 'og:image:alt'],
  ['property', 'og:image:width'],
  ['property', 'og:image:height'],
  ['property', 'og:locale'],
] as const;

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    element.dataset.almSeo = 'true';
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Applies Al Mostafa metadata, RTL document language, and the ivory page
 * surface while the route is mounted. Restores everything on unmount so the
 * portfolio routes are unaffected when navigating back in the SPA.
 */
export function useMostafaSeo(): void {
  React.useEffect(() => {
    const html = document.documentElement;
    const previous = {
      title: document.title,
      lang: html.getAttribute('lang'),
      dir: html.getAttribute('dir'),
      alm: html.getAttribute('data-alm'),
      theme: html.getAttribute('data-theme'),
      inlineColorScheme: html.style.colorScheme,
      canonical: document.head
        .querySelector<HTMLLinkElement>('link[rel="canonical"]')
        ?.getAttribute('href'),
    };

    const metaSnapshot = new Map<string, string | null>();
    for (const [attribute, key] of MANAGED_META) {
      const el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      metaSnapshot.set(`${attribute}:${key}`, el ? el.getAttribute('content') : null);
    }

    const previousJsonLd = document.getElementById('alm-structured-data')?.textContent ?? null;

    html.setAttribute('lang', 'ar');
    html.setAttribute('dir', 'rtl');
    html.setAttribute('data-alm', 'true');
    html.setAttribute('data-theme', 'light');
    html.style.colorScheme = 'light';
    document.title = mostafaMeta.title;

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', mostafaMeta.url);

    setMeta('name', 'description', mostafaMeta.description);
    setMeta('name', 'author', 'Al Mostafa Embroidery');
    setMeta(
      'name',
      'keywords',
      'مصنع المصطفى للتطريز, تطريز, تطريز محوسب, Al Mostafa Embroidery, تطريز شعارات, تطريز ملابس, تطريز أقمشة',
    );
    setMeta('name', 'theme-color', '#fbf7f0');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', mostafaMeta.title);
    setMeta('name', 'twitter:description', mostafaMeta.description);
    setMeta('name', 'twitter:image', mostafaMeta.image);
    setMeta('name', 'twitter:image:alt', mostafaMeta.imageAlt);
    setMeta('property', 'og:site_name', 'Al Mostafa Embroidery');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', mostafaMeta.url);
    setMeta('property', 'og:title', mostafaMeta.title);
    setMeta('property', 'og:description', mostafaMeta.description);
    setMeta('property', 'og:image', mostafaMeta.image);
    setMeta('property', 'og:image:alt', mostafaMeta.imageAlt);
    setMeta('property', 'og:image:width', String(mostafaMeta.imageWidth));
    setMeta('property', 'og:image:height', String(mostafaMeta.imageHeight));
    setMeta('property', 'og:locale', mostafaMeta.locale);

    let jsonLd = document.getElementById('alm-structured-data') as HTMLScriptElement | null;
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.type = 'application/ld+json';
      jsonLd.id = 'alm-structured-data';
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify(mostafaJsonLd);

    return () => {
      document.title = previous.title;
      if (previous.lang === null) html.removeAttribute('lang');
      else html.setAttribute('lang', previous.lang);
      if (previous.dir === null) html.removeAttribute('dir');
      else html.setAttribute('dir', previous.dir);
      if (previous.alm === null) html.removeAttribute('data-alm');
      else html.setAttribute('data-alm', previous.alm);
      if (previous.theme === null) html.removeAttribute('data-theme');
      else html.setAttribute('data-theme', previous.theme);
      html.style.colorScheme = previous.inlineColorScheme;

      const currentCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (currentCanonical) {
        if (previous.canonical === null || previous.canonical === undefined)
          currentCanonical.removeAttribute('href');
        else currentCanonical.setAttribute('href', previous.canonical);
      }

      for (const [attribute, key] of MANAGED_META) {
        const el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
        if (!el) continue;
        if (el.dataset.almSeo === 'true') {
          el.remove();
          continue;
        }
        const old = metaSnapshot.get(`${attribute}:${key}`);
        if (old !== null && old !== undefined) el.setAttribute('content', old);
      }

      const currentJsonLd = document.getElementById('alm-structured-data');
      if (previousJsonLd === null) currentJsonLd?.remove();
      else if (currentJsonLd) currentJsonLd.textContent = previousJsonLd;
    };
  }, []);
}
