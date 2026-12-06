import { copyFileSync, mkdirSync } from 'node:fs';

// GitHub Pages serves 404.html for unknown paths. Copying index.html there
// lets the client-side router render unknown docs routes and the docs 404.
copyFileSync('dist/index.html', 'dist/404.html');

// Known docs routes get their own directory entry points so direct loads and
// refreshes return HTTP 200 instead of the 404 fallback. Vite still builds a
// single SPA bundle; these files only bootstrap it at the right URL.
const docsRoutes = [
  'spark',
  'spark/getting-started',
  'spark/architecture',
  'spark/roadmap',
  'spark/labs',
  'spark/use-cases',
  'spark/case-studies',
  'spark/resources',
];

for (const route of docsRoutes) {
  const dir = `dist/${route}`;
  mkdirSync(dir, { recursive: true });
  copyFileSync('dist/index.html', `${dir}/index.html`);
}

console.log(
  `Generated dist/404.html and ${docsRoutes.length} docs route entry points for static hosting.`,
);
