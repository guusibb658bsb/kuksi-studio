import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/

// Default public URL of the Freebuff Sites deployment.
const DEFAULT_SITE_URL = 'https://kuksi-studio-49r8v1.freebuff.site';

// GitHub Pages serves project sites from a subfolder (for example /kuksi-studio/).
// Set VITE_BASE_PATH for that build. Default is the domain root.
const rawBase = (process.env.VITE_BASE_PATH ?? '/').trim();
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}/`;

// Public site URL without a trailing slash. Used for canonical, Open Graph and
// Twitter URLs in index.html. Set VITE_SITE_URL for the GitHub Pages build.
const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

function siteUrlInHtml(): Plugin {
  return {
    name: 'kuksi-site-url-in-html',
    transformIndexHtml(html) {
      if (siteUrl === DEFAULT_SITE_URL) return html;
      return html.split(DEFAULT_SITE_URL).join(siteUrl);
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), siteUrlInHtml()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/src/locales/')) return 'locales';
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) {
              return 'motion';
            }
            if (id.includes('lucide-react')) return 'icons';
            if (
              id.includes('react-router') ||
              id.includes('react-dom') ||
              id.includes('/react/') ||
              id.includes('scheduler')
            ) {
              return 'react-vendor';
            }
            return 'vendor';
          }
          return undefined;
        },
      },
    },
  },
});
