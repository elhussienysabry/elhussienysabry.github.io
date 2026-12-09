import React from 'react';
import { Navbar, Footer, ScrollToTop } from '@/components/layout/Layout';
import { useLocation } from '@/lib/router';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { ContactSection } from '@/components/sections/ContactSection';
import { SectionDivider } from '@/components/ui/Components';

const BlogApp = React.lazy(() =>
  import('@/blog/BlogApp').then((module) => ({ default: module.BlogApp })),
);

// The documentation site is a separate app. Loading it on demand keeps its
// pages, styles and search index out of the portfolio's first download.
const SparkDocsApp = React.lazy(() =>
  import('@/docs/DocApp').then((module) => ({ default: module.SparkDocsApp })),
);

export default function App() {
  const { pathname, hash } = useLocation();
  const isDocs = pathname === '/spark' || pathname.startsWith('/spark/');
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');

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

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-accent-blue/20 selection:text-ink">
      <Navbar />

      <main>
        <HeroSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider insight="From understanding systems to building with them." />
        <SkillsSection />
        <SectionDivider insight="These tools power the projects below." />
        <ProjectsSection />
        <SectionDivider />
        <CaseStudiesSection />
        <SectionDivider insight="Credentials that back the engineering work." />
        <CertificationsSection />
        <SectionDivider insight="Every technology learned opens the path to the next." />
        <JourneySection />
        <SectionDivider insight="Have a data system challenge or an opportunity to discuss?" />
        <ContactSection />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
