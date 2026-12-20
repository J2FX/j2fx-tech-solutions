import { mkdir, readFile, writeFile } from 'node:fs/promises';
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

  const { default: FamilyCare } = await vite.ssrLoadModule('/src/pages/FamilyCare.tsx');
  const { familyCare } = await vite.ssrLoadModule('/src/data/projects.ts');
  const title = 'FamilyCare | Cuidado compartilhado em família — J2FX';
  const canonical = 'https://j2fx.com.br/familycare';
  const productHtml = html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/((?:property|name)="(?:og:|twitter:)?title"\s+content=")[^"]*/g, '$1' + title)
    .replace(/((?:property|name)="(?:og:|twitter:)?description"\s+content=")[^"]*/g, '$1' + familyCare.summary)
    .replaceAll('"https://j2fx.com.br/"', '"' + canonical + '"')
    .replace('</body>', () => '<noscript>' + renderToStaticMarkup(createElement(FamilyCare)) + '</noscript></body>');
  await mkdir('dist/familycare', { recursive: true });
  await writeFile('dist/familycare/index.html', productHtml);
} finally {
  await vite.close();
}
