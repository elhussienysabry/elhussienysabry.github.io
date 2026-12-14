import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Navbar, Footer, ScrollToTop } from '@/components/layout/Layout';
import { Link } from '@/lib/router';
import { ChalkDrift, ScrollProgress } from '@/components/ui/Ambience';

/** Shared frame for the standalone pages: board, navigation, grain, footer. */
export function PageShell({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="site-root">
      <div className="site-grain" aria-hidden="true" />
      <ChalkDrift />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className={`page-shell ${className}`}>
        {children}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export function PageHeader({
  kicker,
  title,
  lede,
  meta,
  back = { label: 'Back to the portfolio', href: '/' },
}: {
  kicker: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  meta?: React.ReactNode;
  back?: { label: string; href: string } | null;
}) {
  return (
    <header className="page-head">
      {back && (
        <Link href={back.href} className="page-back">
          <ArrowLeft size={14} aria-hidden="true" />
          {back.label}
        </Link>
      )}
      <div className="page-head-grid">
        <div>
          <p className="page-kicker">{kicker}</p>
          <h1 className="page-title">{title}</h1>
          {lede && <p className="page-lede">{lede}</p>}
        </div>
        {meta && <div className="page-meta">{meta}</div>}
      </div>
    </header>
  );
}
