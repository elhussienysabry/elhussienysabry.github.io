import React from 'react';
import { ArrowUp } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';
import { navigate, useLocation } from '@/lib/router';

const footerNav = [
  { label: 'About', href: '#about' },
  { label: 'Trajectory', href: '#trajectory' },
  { label: 'Toolkit', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Notes', href: '#case-studies' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const go = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    if (href.startsWith('/')) {
      navigate(href);
      return;
    }
    if (!isHome) {
      navigate(`/${href}`);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="foot">
      <div className="shell">
        <div className="foot-inner">
          <div className="foot-brand">
            <b>{siteConfig.name}</b>
            <span>Data engineer · {siteConfig.location}</span>
          </div>

          <nav className="foot-nav" aria-label="Footer">
            {footerNav.map((item) => (
              <a key={item.href} href={item.href} onClick={(event) => go(event, item.href)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="foot-note">
            <span>© {year}</span>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Back to top
              <ArrowUp size={11} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
