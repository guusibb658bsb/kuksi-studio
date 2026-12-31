/**
 * GitHub Pages post-build step.
 * - Copies index.html to 404.html so deep links (for example /contact) load the SPA.
 * - Adds .nojekyll so GitHub does not run Jekyll on the build output.
 * - Rewrites sitemap.xml and robots.txt URLs from the Freebuff domain to VITE_SITE_URL.
 *
 * Run through: npm run build:pages
 */
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const DEFAULT_SITE_URL = 'https://kuksi-studio-49r8v1.freebuff.site';
const siteUrl = (process.env.VITE_SITE_URL || '').replace(/\/+$/, '');

if (!existsSync(join(dist, 'index.html'))) {
  console.error('pages-postbuild: dist/index.html is missing. Run vite build first.');
  process.exit(1);
}

if (siteUrl && siteUrl !== DEFAULT_SITE_URL) {
  for (const file of ['robots.txt', 'sitemap.xml']) {
    const filePath = join(dist, file);
    if (!existsSync(filePath)) continue;
    const text = readFileSync(filePath, 'utf8').split(DEFAULT_SITE_URL).join(siteUrl);
    writeFileSync(filePath, text);
  }
}

copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));
writeFileSync(join(dist, '.nojekyll'), '');
console.log(`pages-postbuild: 404.html and .nojekyll written; URL base ${siteUrl || DEFAULT_SITE_URL}`);
