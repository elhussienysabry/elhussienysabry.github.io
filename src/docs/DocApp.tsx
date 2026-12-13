import React from 'react';
import './docs.css';
import '@/styles/notebook-docs.css';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Command,
  Github,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { Link, navigate, useLocation } from '@/lib/router';
import {
  REPO_URL,
  SITE_URL,
  docGroups,
  docPages,
  getPrevNext,
  pageByPath,
  searchIndex,
  type DocPage,
  type SearchEntry,
} from './content';
import { OverviewPage } from './pages/OverviewPage';
import { GettingStartedPage } from './pages/GettingStartedPage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { LabsPage } from './pages/LabsPage';
import { UseCasesPage } from './pages/UseCasesPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ResourcesPage } from './pages/ResourcesPage';

type Theme = 'dark' | 'light';

const pageComponents: Record<string, React.ComponentType> = {
  '/spark': OverviewPage,
  '/spark/getting-started': GettingStartedPage,
  '/spark/architecture': ArchitecturePage,
  '/spark/roadmap': RoadmapPage,
  '/spark/labs': LabsPage,
  '/spark/use-cases': UseCasesPage,
  '/spark/case-studies': CaseStudiesPage,
  '/spark/resources': ResourcesPage,
};

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = React.useState<Theme>(() => {
    try {
      const stored = localStorage.getItem('spark-docs-theme');
      if (stored === 'dark' || stored === 'light') return stored;
    } catch {
      // Storage can be unavailable in private modes.
    }
    // No docs preference yet: follow the portfolio theme chosen on this visit.
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  });

  React.useEffect(() => {
    try {
      localStorage.setItem('spark-docs-theme', theme);
    } catch {
      // Storage can be unavailable in private modes.
    }
  }, [theme]);

  return [theme, () => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))];
}

function useActiveHeading(ids: string[], locationKey: number): string {
  const [active, setActive] = React.useState(ids[0] ?? '');

  React.useEffect(() => {
    setActive(ids[0] ?? '');
    let frame = 0;
    // One layout read per animation frame instead of one per scroll event.
    const update = () => {
      frame = 0;
      let current = ids[0] ?? '';
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top;
        if (top <= 140) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ids, locationKey]);

  return active;
}

function useDocumentMeta(page: DocPage | undefined, path: string) {
  React.useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute('content') ?? '';
    const ogSelectors = [
      'meta[property="og:title"]',
      'meta[property="og:description"]',
      'meta[property="og:url"]',
    ] as const;
    const previousOg = ogSelectors.map((selector) => ({
      element: document.querySelector(selector),
      content: document.querySelector(selector)?.getAttribute('content') ?? '',
    }));

    const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = existingCanonical?.getAttribute('href') ?? null;
    const canonical = existingCanonical ?? document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${SITE_URL}${page?.path ?? path}`;
    if (!existingCanonical) {
      canonical.dataset.sparkDocs = 'true';
      document.head.appendChild(canonical);
    }

    const url = `${SITE_URL}${page?.path ?? path}`;
    const suffix = 'Apache Spark Learning Lab';
    const title = page
      ? page.title === suffix
        ? suffix
        : `${page.title} · ${suffix}`
      : `Page not found · ${suffix}`;
    document.title = title;
    description?.setAttribute(
      'content',
      page?.description ?? 'Apache Spark Learning Lab documentation.',
    );

    const values = [title, page?.description ?? '', url];
    ogSelectors.forEach((selector, index) => {
      const element = document.querySelector(selector);
      if (element) element.setAttribute('content', values[index]);
    });

    return () => {
      document.title = previousTitle;
      description?.setAttribute('content', previousDescription);
      if (existingCanonical) {
        if (previousCanonical === null) canonical.removeAttribute('href');
        else canonical.setAttribute('href', previousCanonical);
      } else {
        canonical.remove();
      }
      previousOg.forEach(({ element, content }) => element?.setAttribute('content', content));
    };
  }, [page, path]);
}

function SidebarNav({
  page,
  onNavigate,
}: {
  page?: DocPage;
  onNavigate?: () => void;
}) {
  const [collapsed, setCollapsed] = React.useState<Record<string, boolean>>({});

  return (
    <nav className="docs-nav" aria-label="Documentation">
      {docGroups.map((group) => {
        const pages = docPages.filter((item) => item.group === group);
        const isCollapsed = collapsed[group] ?? false;
        return (
          <div key={group} className="docs-nav-group">
            <button
              type="button"
              className="docs-nav-group-button"
              aria-expanded={!isCollapsed}
              onClick={() => setCollapsed((value) => ({ ...value, [group]: !isCollapsed }))}
            >
              <span>{group}</span>
              <ChevronDown size={14} className={isCollapsed ? 'docs-chevron-closed' : 'docs-chevron'} />
            </button>
            {!isCollapsed && (
              <ul className="docs-nav-list">
                {pages.map((item) => {
                  const isActive = item.path === page?.path;
                  return (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        className={`docs-nav-link ${isActive ? 'is-active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={onNavigate}
                      >
                        {item.shortTitle}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}

      <div className="docs-nav-footer">
        <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="docs-nav-source">
          <Github size={15} />
          Source on GitHub
        </a>
        <p>Spark 4.2.1 · PySpark · Docker</p>
      </div>
    </nav>
  );
}

function Breadcrumbs({ page }: { page?: DocPage }) {
  return (
    <nav className="docs-breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <ChevronRight size={13} aria-hidden="true" />
      <Link href="/spark">Spark Learning Lab</Link>
      {page && page.path !== '/spark' && (
        <>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page">{page.shortTitle}</span>
        </>
      )}
    </nav>
  );
}

function TableOfContents({
  page,
  activeId,
}: {
  page: DocPage;
  activeId: string;
}) {
  if (page.sections.length < 2) return null;
  return (
    <aside className="docs-toc" aria-label="On this page">
      <p className="docs-toc-title">On this page</p>
      <ul>
        {page.sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={activeId === section.id ? 'is-active' : ''}
              aria-current={activeId === section.id ? 'location' : undefined}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
      <a className="docs-toc-top" href="#doc-top">
        <ArrowUp size={13} />
        Back to top
      </a>
    </aside>
  );
}

function MobileToc({ page }: { page: DocPage }) {
  if (page.sections.length < 2) return null;
  return (
    <details className="docs-mobile-toc">
      <summary>
        On this page
        <ChevronDown size={15} />
      </summary>
      <ul>
        {page.sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`}>{section.title}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}

function PrevNext({ path }: { path: string }) {
  const { prev, next } = getPrevNext(path);
  return (
    <nav className="docs-prevnext" aria-label="Documentation pagination">
      {prev ? (
        <Link href={prev.path} className="docs-prevnext-link docs-prevnext-prev">
          <span>
            <ArrowLeft size={14} />
            Previous
          </span>
          <strong>{prev.shortTitle}</strong>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.path} className="docs-prevnext-link docs-prevnext-next">
          <span>
            Next
            <ArrowRight size={14} />
          </span>
          <strong>{next.shortTitle}</strong>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

function scoreEntry(entry: SearchEntry, terms: string[]): number | null {
  const title = entry.sectionTitle.toLowerCase();
  const page = entry.pageTitle.toLowerCase();
  const text = entry.text.toLowerCase();
  let score = 0;
  for (const term of terms) {
    if (!title.includes(term) && !page.includes(term) && !text.includes(term)) return null;
    if (title.includes(term)) score += 8;
    if (page.includes(term)) score += 3;
    if (text.includes(term)) score += 1;
  }
  return score;
}

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = React.useState('');
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  const terms = React.useMemo(
    () => query.toLowerCase().split(/\s+/).filter((term) => term.length > 0),
    [query],
  );

  const results = React.useMemo(() => {
    if (terms.length === 0) return [];
    return searchIndex
      .map((entry) => ({ entry, score: scoreEntry(entry, terms) }))
      .filter((item): item is { entry: SearchEntry; score: number } => item.score !== null)
      .sort((a, b) => b.score - a.score || a.entry.sectionTitle.localeCompare(b.entry.sectionTitle))
      .slice(0, 24);
  }, [terms]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const openResult = (entry: SearchEntry) => {
    onClose();
    navigate(`${entry.pagePath}#${entry.sectionId}`);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      onClose();
      return;
    }
    if (terms.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault();
      openResult(results[activeIndex].entry);
    }
  };

  if (!open) return null;

  return (
    <div className="docs-search-overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        className="docs-search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="docs-search-title"
        onKeyDown={onKeyDown}
      >
        <h2 id="docs-search-title" className="docs-visually-hidden">
          Search documentation
        </h2>
        <div className="docs-search-input-row">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics, labs, and case studies…"
            aria-label="Search documentation"
            aria-controls="docs-search-results"
            aria-activedescendant={results[activeIndex] ? `search-result-${activeIndex}` : undefined}
          />
          <button type="button" className="docs-search-close" onClick={onClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>

        <div className="docs-search-results" id="docs-search-results" role="listbox" aria-label="Search results">
          {terms.length === 0 && (
            <div className="docs-search-empty">
              <p className="docs-search-hint">Jump to a documentation page</p>
              <div className="docs-search-pages">
                {docPages.map((page) => (
                  <button
                    key={page.path}
                    type="button"
                    className="docs-search-page"
                    onClick={() => {
                      onClose();
                      navigate(page.path);
                    }}
                  >
                    <span>{page.shortTitle}</span>
                    <span>{page.description}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {terms.length > 0 && results.length === 0 && (
            <div className="docs-search-empty">
              <p>No matches for “{query}”. Try “shuffle”, “checkpoint”, “AQE”, or “fraud”.</p>
            </div>
          )}

          {results.length > 0 && (
            <ul>
              {results.map(({ entry }, index) => (
                <li key={`${entry.pagePath}-${entry.sectionId}`}>
                  <button
                    type="button"
                    id={`search-result-${index}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    className={`docs-search-result ${index === activeIndex ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => openResult(entry)}
                  >
                    <span className="docs-search-page-label">{entry.pageTitle}</span>
                    <span className="docs-search-result-title">{entry.sectionTitle}</span>
                    <span className="docs-search-result-text">{entry.text.slice(0, 150)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="docs-search-footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>Enter</kbd> open
          </span>
          <span>
            <kbd>Esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}

function MobileDrawer({
  open,
  page,
  onClose,
}: {
  open: boolean;
  page?: DocPage;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="docs-mobile-overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="docs-mobile-drawer" aria-label="Documentation navigation">
        <div className="docs-mobile-drawer-head">
          <span>Documentation</span>
          <button type="button" onClick={onClose} aria-label="Close navigation">
            <X size={18} />
          </button>
        </div>
        <SidebarNav page={page} onNavigate={onClose} />
      </aside>
    </div>
  );
}

function DocsFooter() {
  return (
    <footer className="docs-footer">
      <div>
        <p className="docs-footer-title">Apache Spark Learning Lab</p>
        <p>Documentation for the Spark-Docker repository. Source and notebooks remain on GitHub.</p>
      </div>
      <div className="docs-footer-links">
        <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">
          MIT License
        </a>
        <Link href="/">elhussieny.site</Link>
      </div>
    </footer>
  );
}

function NotFoundPage() {
  return (
    <div className="doc-prose">
      <div className="doc-page-header">
        <p className="doc-eyebrow">404</p>
        <h1>Documentation page not found</h1>
        <p className="doc-page-description">
          The page you requested is not part of the Spark Learning Lab documentation. Use the
          navigation to return to the overview or the lab catalog.
        </p>
      </div>
      <div className="doc-notfound-links">
        <Link className="doc-button doc-button-primary" href="/spark">
          Documentation overview
        </Link>
        <Link className="doc-button" href="/spark/labs">
          Practical labs
        </Link>
        <Link className="doc-button" href="/">
          Back to portfolio
        </Link>
      </div>
    </div>
  );
}

export function SparkDocsApp() {
  const location = useLocation();
  const page = pageByPath.get(location.pathname);
  const PageComponent = page ? pageComponents[page.path] : undefined;
  const [theme, toggleTheme] = useTheme();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const sectionIds = React.useMemo(
    () => page?.sections.map((section) => section.id) ?? [],
    [page],
  );
  const activeId = useActiveHeading(sectionIds, location.key);

  useDocumentMeta(page, location.pathname);

  React.useEffect(() => {
    if (page) {
      if (location.hash) {
        const timer = window.setTimeout(() => {
          const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
          target?.scrollIntoView({ block: 'start' });
        }, 60);
        return () => window.clearTimeout(timer);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.key, location.hash, page]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((value) => !value);
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  React.useEffect(() => {
    const locked = searchOpen || mobileOpen;
    const previous = document.body.style.overflow;
    if (locked) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [searchOpen, mobileOpen]);

  React.useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.key]);

  return (
    <div className="spark-docs" data-theme={theme}>
      <a className="docs-skip" href="#doc-content">
        Skip to content
      </a>

      <header className="docs-header">
        <div className="docs-header-inner">
          <button
            type="button"
            className="docs-header-icon docs-mobile-menu"
            onClick={() => setMobileOpen(true)}
            aria-label="Open documentation navigation"
          >
            <Menu size={19} />
          </button>

          <Link href="/spark" className="docs-brand">
            <span className="docs-brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="docs-brand-text">
              <strong>Spark Learning Lab</strong>
              <span>Documentation</span>
            </span>
          </Link>

          <div className="docs-header-actions">
            <button
              type="button"
              className="docs-search-button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search documentation"
            >
              <Search size={16} />
              <span className="docs-search-button-label">Search docs</span>
              <kbd>
                <Command size={10} />K
              </kbd>
            </button>
            <button
              type="button"
              className="docs-header-icon docs-theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="docs-header-icon docs-hide-small"
              aria-label="GitHub repository"
            >
              <Github size={17} />
            </a>
            <Link href="/" className="docs-portfolio-link">
              <ArrowLeft size={14} />
              <span>Portfolio</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="docs-layout">
        <aside className="docs-sidebar">
          <SidebarNav page={page} />
        </aside>

        <main className="docs-main" id="doc-top">
          <Breadcrumbs page={page} />
          {page && <MobileToc page={page} />}
          <div className="docs-page-body" id="doc-content">
            {PageComponent ? <PageComponent /> : <NotFoundPage />}
          </div>
          {page && <PrevNext path={page.path} />}
          <DocsFooter />
        </main>

        {page && <TableOfContents page={page} activeId={activeId} />}
      </div>

      <MobileDrawer open={mobileOpen} page={page} onClose={() => setMobileOpen(false)} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
