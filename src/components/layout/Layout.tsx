import React from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ChevronUp, Github, Linkedin, Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';
import { useActiveSection, useScrollThreshold } from '@/hooks/usePortfolio';
import { navigate, useLocation } from '@/lib/router';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const sections = [
  { label: 'About', href: '#about', n: '01' },
  { label: 'Trajectory', href: '#trajectory', n: '02' },
  { label: 'Toolkit', href: '#skills', n: '03' },
  { label: 'Work', href: '#projects', n: '04' },
  { label: 'Notes', href: '#case-studies', n: '05' },
  { label: 'Credentials', href: '#certifications', n: '06' },
  { label: 'Contact', href: '#contact', n: '07' },
];

const barLinks = sections;
const sectionIds = ['hero', ...sections.map((item) => item.href.replace('#', ''))];

export function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const scrolled = useScrollThreshold(8);
  const active = useActiveSection(sectionIds);
  const reduced = useReducedMotion();
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 420, damping: 60, restDelta: 0.001 });

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleSection = (href: string) => {
    setMenuOpen(false);
    if (!isHome) {
      navigate(`/${href}`);
      return;
    }
    document
      .querySelector(href)
      ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const brand = (
    <>
      <span className="nav-mark" aria-hidden="true">
        ES
      </span>
      <span style={{ textAlign: 'left' }}>
        <span data-brand-name className="nav-name">
          Elhussieny Sabry
        </span>
        <span className="nav-role">Data engineer</span>
      </span>
    </>
  );

  return (
    <>
      <div className="nav">
        <motion.div className="nav-progress" style={{ scaleX: progress }} />
        <div
          className="nav-inner"
          style={
            scrolled
              ? undefined
              : { background: 'color-mix(in srgb, var(--color-paper) 70%, transparent)' }
          }
        >
          <button
            type="button"
            className="nav-brand"
            onClick={() => {
              if (!isHome) {
                navigate('/');
                return;
              }
              window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
            }}
          >
            {brand}
            <span className="sr-only">Back to top</span>
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            {barLinks.map((item) => {
              const isActive = isHome && active !== 'hero' && active === item.href.replace('#', '');
              return (
                <button
                  key={item.href}
                  type="button"
                  className="nav-link"
                  onClick={() => handleSection(item.href)}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <i aria-hidden="true">{item.n}</i>
                  {item.label}
                </button>
              );
            })}
            <a href="/blog" className="nav-link" aria-current={isBlog ? 'page' : undefined}>
              <i aria-hidden="true">↗</i>
              Blog
            </a>
          </nav>

          <div className="nav-tools">
            <ThemeToggle />
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-icon"
              aria-label="GitHub profile"
            >
              <Github size={15} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-icon"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={15} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.cvUrl}
              download="Elhussieny-Sabry-CV.pdf"
              className="nav-cv"
            >
              CV
              <span aria-hidden="true">↓</span>
            </a>
            <button
              type="button"
              className="nav-burger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
            >
              <Menu size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menu"
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <div className="menu-top">
              <span className="nav-brand">
                <span className="nav-mark" aria-hidden="true">
                  ES
                </span>
                <span>
                  <span className="nav-name">Elhussieny Sabry</span>
                  <span className="nav-role">Data engineer</span>
                </span>
              </span>
              <button
                ref={closeRef}
                type="button"
                className="nav-burger"
                style={{ display: 'grid' }}
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <nav className="menu-list" aria-label="Site sections">
              {sections.map((item, index) => (
                <motion.button
                  key={item.href}
                  type="button"
                  className="menu-item"
                  onClick={() => handleSection(item.href)}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.35 }}
                >
                  <span className="n">{item.n}</span>
                  <span className="t">{item.label}</span>
                </motion.button>
              ))}
              <a className="menu-item" href="/blog" onClick={() => setMenuOpen(false)}>
                <span className="n">↗</span>
                <span className="t">Blog</span>
              </a>
            </nav>

            <div className="menu-foot">
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-u"
                style={{ alignSelf: 'flex-start' }}
              >
                {siteConfig.email}
              </a>
              <div className="socials">
                <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
                <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
                <a href={siteConfig.cvUrl} download="Elhussieny-Sabry-CV.pdf">
                  CV ↓
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export { Footer } from './Footer';

export function ScrollToTop() {
  const visible = useScrollThreshold(700);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="to-top"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.22 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          <ChevronUp size={16} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
