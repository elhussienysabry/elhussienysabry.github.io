import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  ChevronUp,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Settings,
  Terminal,
  X,
} from 'lucide-react';
import { siteConfig } from '@/data/portfolio';
import { useScrollThreshold } from '@/hooks/usePortfolio';
import { navigate, useLocation } from '@/lib/router';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const sections = [
  { label: 'About', href: '#about', n: '01' },
  { label: 'Toolkit', href: '#skills', n: '02' },
  { label: 'Work', href: '#projects', n: '03' },
  { label: 'Credentials', href: '#certifications', n: '04' },
  { label: 'Notes', href: '#notes', n: '05' },
  { label: 'Contact', href: '#contact', n: '06' },
];

const tabs = [
  { label: 'Home', href: '/', n: '00', tone: '#f2a6b4', tilt: '-1.8deg' },
  { label: 'Work', href: '/projects', n: '01', tone: '#9fc6e8', tilt: '1.7deg' },
  { label: 'About', href: '/about', n: '02', tone: '#f1d489', tilt: '1.3deg' },
  { label: 'Resume', href: '/resume', n: '03', tone: '#a9dcb8', tilt: '-1deg' },
  { label: 'Blog', href: '/blog', n: '↗', tone: '#f3b792', tilt: '-1.2deg' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const scrolled = useScrollThreshold(8);
  const reduced = useReducedMotion();
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');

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

  const handleTab = (href: string) => {
    if (href.startsWith('/')) {
      setMenuOpen(false);
      navigate(href);
      return;
    }
    handleSection(href);
  };

  return (
    <>
      <div className="board-frame" aria-hidden="true" />

      <header className={`sn-nav${scrolled ? ' sn-nav--scrolled' : ''}${isBlog ? ' sn-nav--blog' : ''}`}>
        <button
          type="button"
          className="sn-brand"
          onClick={() => {
            if (!isHome) {
              navigate('/');
              return;
            }
            window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
          }}
        >
          <span className="sn-mark" aria-hidden="true">
            ES
          </span>
          <span className="sn-brand-copy">
            <b data-brand-name>Elhussieny Sabry</b>
            <i>junior data engineer</i>
          </span>
          <span className="sr-only">Back to top</span>
        </button>

        <nav className="sn-tabs" aria-label="Main navigation">
          {tabs.map((tab) => {
            const isActive =
              tab.href === '/'
                ? pathname === '/'
                : tab.href === '/blog'
                  ? isBlog
                  : pathname === tab.href || pathname.startsWith(`${tab.href}/`);
            return (
              <button
                key={tab.href}
                type="button"
                className="sn-tab"
                style={
                  {
                    '--tab-tone': tab.tone,
                    '--tab-tilt': tab.tilt,
                  } as React.CSSProperties
                }
                onClick={() => handleTab(tab.href)}
                aria-current={isActive ? 'true' : undefined}
              >
                <span className="sn-tab-n">{tab.n}</span>
                <span className="sn-tab-label">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          className="sn-burger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          <Menu size={18} aria-hidden="true" />
        </button>
      </header>

      <aside className={`sn-rail${isBlog ? ' sn-rail--blog' : ''}`} aria-label="Shortcuts">
        <a
          href={siteConfig.social.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <Github size={16} aria-hidden="true" />
        </a>
        <a
          href={siteConfig.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <Linkedin size={16} aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => navigate('/guestbook')}
          aria-label="Open the guestbook"
          title="Guestbook"
        >
          <MessageSquare size={16} aria-hidden="true" />
        </button>
        <a href={`mailto:${siteConfig.email}`} aria-label="Email">
          <Mail size={16} aria-hidden="true" />
        </a>
        <a href={siteConfig.cvUrl} download="Elhussieny-Sabry-CV.pdf" aria-label="Download CV">
          <FileText size={16} aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => navigate('/console')}
          aria-label="Open the interactive console"
          title="Interactive console"
        >
          <Terminal size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => navigate('/settings')}
          aria-label="Open settings"
          title="Settings"
        >
          <Settings size={16} aria-hidden="true" />
        </button>
        <span className="sn-rail-rule" aria-hidden="true" />
        <ThemeToggle />
        <button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
          }
          aria-label="Back to top"
        >
          <ArrowUp size={16} aria-hidden="true" />
        </button>
      </aside>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={`menu${isBlog ? ' menu--blog' : ''}`}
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
              <span className="sn-brand">
                <span className="sn-mark" aria-hidden="true">
                  ES
                </span>
                <span className="sn-brand-copy">
                  <b>Elhussieny Sabry</b>
                  <i>junior data engineer</i>
                </span>
              </span>
              <button
                ref={closeRef}
                type="button"
                className="sn-burger"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav className="menu-list" aria-label="Site sections">
              <motion.button
                type="button"
                className="menu-item"
                onClick={() => handleSection('#hero')}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0, duration: 0.35 }}
              >
                <span className="n">00</span>
                <span className="t">Home</span>
                <span className="menu-arrow" aria-hidden="true">
                  ↗
                </span>
              </motion.button>
              {sections.map((item, index) => (
                <motion.button
                  key={item.href}
                  type="button"
                  className="menu-item"
                  onClick={() => handleSection(item.href)}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * (index + 1), duration: 0.35 }}
                >
                  <span className="n">{item.n}</span>
                  <span className="t">{item.label}</span>
                  <span className="menu-arrow" aria-hidden="true">
                    ↗
                  </span>
                </motion.button>
              ))}
              {[
                { label: 'Guestbook', href: '/guestbook', n: '↗' },
                { label: 'Notes', href: '/notes', n: '↗' },
                { label: 'Console', href: '/console', n: '>_' },
                { label: 'Settings', href: '/settings', n: '⚙' },
                { label: 'Blog', href: '/blog', n: '↗' },
                { label: 'Spark docs', href: '/spark', n: '↗' },
              ].map((item) => (
                <button
                  key={item.href}
                  className="menu-item"
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate(item.href);
                  }}
                >
                  <span className="n">{item.n}</span>
                  <span className="t">{item.label}</span>
                  <span className="menu-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              ))}
            </nav>

            <div className="menu-foot">
              <a href={`mailto:${siteConfig.email}`} className="menu-mail">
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
  const { pathname } = useLocation();
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className={`to-top${isBlog ? ' to-top--blog' : ''}`}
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
