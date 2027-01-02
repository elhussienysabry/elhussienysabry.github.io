import React from 'react';
import { Navbar, Footer, ScrollToTop } from '@/components/layout/Layout';
import { useLocation } from '@/lib/router';
import { HeroSection } from '@/components/sections/HeroSection';
import { RecruiterSnapshot } from '@/components/sections/RecruiterSnapshot';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { GuestbookSection } from '@/components/sections/GuestbookSection';
import { IntroPage } from '@/pages/IntroPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { AboutPage } from '@/pages/AboutPage';
import { ResumePage } from '@/pages/ResumePage';
import { GuestbookPage } from '@/pages/GuestbookPage';
import { ConsolePage } from '@/pages/ConsolePage';
import { NotesPage } from '@/pages/NotesPage';
import { NotesSection } from '@/components/sections/NotesSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SettingsPage } from '@/pages/SettingsPage';
import { LoginPage } from '@/pages/LoginPage';
import { ChalkDrift, ScrollProgress } from '@/components/ui/Ambience';
import { usePageTone } from '@/lib/settings';
import '@/styles/sketchbook.css';

const BlogApp = React.lazy(() =>
  import('@/blog/BlogApp').then((module) => ({ default: module.BlogApp })),
);

// The documentation site is a separate app. Loading it on demand keeps its
// pages, styles and search index out of the portfolio's first download.
const SparkDocsApp = React.lazy(() =>
  import('@/docs/DocApp').then((module) => ({ default: module.SparkDocsApp })),
);

// Al Mostafa Embroidery is a standalone Arabic-first landing page that shares
// only the router and build pipeline; it has its own layout, fonts, and CSS.
const MostafaApp = React.lazy(() =>
  import('@/mostafa/MostafaApp').then((module) => ({ default: module.MostafaApp })),
);

const MizanPage = React.lazy(() =>
  import('@/pages/MizanPage').then((module) => ({ default: module.MizanPage })),
);

const ProjectDetailPage = React.lazy(() =>
  import('@/pages/ProjectDetailPage').then((module) => ({ default: module.ProjectDetailPage })),
);

export default function App() {
  const { pathname, hash } = useLocation();
  usePageTone(pathname);
  const isDocs = pathname === '/spark' || pathname.startsWith('/spark/');
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');
  const isMostafa = pathname === '/al-mostafa-embroidery';

  React.useEffect(() => {
    if (isDocs || isBlog) return;
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(hash.replace('#', ''));
        if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'auto' });
      });
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [hash, isBlog, isDocs, pathname]);

  React.useEffect(() => {
    if (!isBlog) return;
    if (window.location.hash) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [isBlog, pathname]);

  if (isMostafa) {
    return (
      <React.Suspense
        fallback={
          <div
            lang="ar"
            dir="rtl"
            aria-busy="true"
            aria-live="polite"
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#fbf7f0',
              color: '#4b4134',
              fontFamily: 'Tahoma, sans-serif',
              fontSize: '0.95rem',
            }}
          >
            جارٍ تحميل الصفحة…
          </div>
        }
      >
        <MostafaApp />
      </React.Suspense>
    );
  }

  if (isDocs) {
    return (
      <React.Suspense
        fallback={
          <div className="min-h-screen bg-paper px-6 pt-32 text-sm text-muted" aria-live="polite">
            Loading documentation…
          </div>
        }
      >
        <SparkDocsApp />
      </React.Suspense>
    );
  }

  if (isBlog) {
    return (
      <React.Suspense
        fallback={
          <div className="min-h-screen bg-paper px-6 pt-32 text-sm text-muted" aria-live="polite">
            Loading research…
          </div>
        }
      >
        <BlogApp />
      </React.Suspense>
    );
  }

  if (pathname === '/projects/mizan') {
    return (
      <React.Suspense
        fallback={
          <div className="min-h-screen bg-paper px-6 pt-32 text-sm text-muted" aria-live="polite">
            Loading MIZAN case study…
          </div>
        }
      >
        <MizanPage />
      </React.Suspense>
    );
  }
  if (pathname.startsWith('/projects/')) {
    const projectId = pathname.slice('/projects/'.length);
    return (
      <React.Suspense
        fallback={
          <div className="min-h-screen bg-paper px-6 pt-32 text-sm text-muted" aria-live="polite">
            Loading project…
          </div>
        }
      >
        <ProjectDetailPage projectId={projectId} />
      </React.Suspense>
    );
  }
  if (pathname === '/projects') return <ProjectsPage />;
  if (pathname === '/about') return <AboutPage />;
  if (pathname === '/resume') return <ResumePage />;
  if (pathname === '/guestbook') return <GuestbookPage />;
  if (pathname === '/console') return <ConsolePage />;
  if (pathname === '/notes') return <NotesPage />;
  if (pathname === '/settings') return <SettingsPage />;
  if (pathname === '/login') return <LoginPage />;

  if (pathname === '/intro') {
    return (
      <React.Suspense
        fallback={
          <div className="min-h-screen bg-paper px-6 pt-32 text-sm text-muted" aria-live="polite">
            Loading intro…
          </div>
        }
      >
        <IntroPage />
      </React.Suspense>
    );
  }

  return (
    <div className="site-root">
      <div className="site-grain" aria-hidden="true" />
      <ChalkDrift />
      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <RecruiterSnapshot />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <NotesSection />
        <GuestbookSection index="07" />
        <ContactSection />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
