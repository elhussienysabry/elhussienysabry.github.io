import React from 'react';

export interface RouteLocation {
  pathname: string;
  search: string;
  hash: string;
  key: number;
}

function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function currentLocation(key = 0): RouteLocation {
  return {
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
    key,
  };
}

let keyCounter = 0;

export function navigate(to: string, options: { replace?: boolean } = {}): void {
  const url = new URL(to, window.location.origin);
  if (url.origin !== window.location.origin) {
    window.location.assign(url.toString());
    return;
  }
  const next = `${normalizePath(url.pathname)}${url.search}${url.hash}`;
  if (options.replace) {
    window.history.replaceState({}, '', next);
  } else {
    window.history.pushState({}, '', next);
  }
  keyCounter += 1;
  window.dispatchEvent(new PopStateEvent('popstate', { state: { key: keyCounter } }));
}

export function useLocation(): RouteLocation {
  const [location, setLocation] = React.useState<RouteLocation>(() => currentLocation());

  React.useEffect(() => {
    const onChange = () => setLocation(currentLocation((keyCounter += 1)));
    window.addEventListener('popstate', onChange);
    return () => window.removeEventListener('popstate', onChange);
  }, []);

  return location;
}

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  replace?: boolean;
};

export function Link({ href, replace, onClick, target, children, ...rest }: LinkProps) {
  const isExternal =
    /^https?:\/\//i.test(href) ||
    href.startsWith('//') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:');

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (isExternal || target || href.startsWith('#')) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    navigate(href, { replace });
  };

  return (
    <a href={href} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
