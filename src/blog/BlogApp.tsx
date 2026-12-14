import React from 'react';
import { Footer, Navbar, ScrollToTop } from '@/components/layout/Layout';
import { ChalkDrift, ScrollProgress } from '@/components/ui/Ambience';
import { useLocation } from '@/lib/router';
import { getArticleModule } from './registry';
import { BlogHome } from './BlogHome';
import { ArticlePage, BlogNotFound } from './ArticlePage';
import './blog.css';
import '@/styles/notebook-blog.css';

export function BlogApp() {
  const { pathname } = useLocation();

  const segments = pathname.split('/').filter(Boolean);
  const isBlogHome = pathname === '/blog';
  const slug = segments[0] === 'blog' && segments.length === 2 ? segments[1] : '';
  const module = slug ? getArticleModule(slug) : undefined;

  let page: React.ReactNode;

  if (isBlogHome) {
    page = <BlogHome />;
  } else if (module) {
    page = <ArticlePage module={module} article={module.meta} />;
  } else {
    page = <BlogNotFound />;
  }

  return (
    <div className="min-h-screen blog-app">
      <ChalkDrift />
      <ScrollProgress />
      <Navbar />
      {page}
      <Footer />
      <ScrollToTop />
    </div>
  );
}
