import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

// Preserve the home content when scripts are disabled without hydrating the SPA.
const vite = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true } });
try {
  const { default: Home } = await vite.ssrLoadModule('/src/pages/Index.tsx');
  const html = await readFile('dist/index.html', 'utf8');
  const fallback = renderToStaticMarkup(createElement(Home));
  await writeFile('dist/index.html', html.replace('</body>', () => '<noscript>' + fallback + '</noscript></body>'));
} finally {
  await vite.close();
}
