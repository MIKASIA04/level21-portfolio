import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

const PROD_CSP =
  "default-src 'self'; " +
  "script-src 'self'; " +
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  "font-src 'self' https://fonts.gstatic.com; " +
  "img-src 'self' data:; " +
  "connect-src 'self'; " +
  "object-src 'none'; " +
  "base-uri 'self'; " +
  "form-action 'self';";

const STATIC_ROUTES = ['about', 'services', 'portfolio', 'contact', 'events'];

function staticMultiPagePlugin(): Plugin {
  return {
    name: 'level21-static-multipage-csp',
    apply: 'build',
    transformIndexHtml(html) {
      const meta = `    <meta http-equiv="Content-Security-Policy" content="${PROD_CSP}" />\n`;
      return html.replace('<meta name="referrer"', `${meta}    <meta name="referrer"`);
    },
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;
      const html = fs.readFileSync(indexHtmlPath, 'utf-8');
      for (const route of STATIC_ROUTES) {
        const routeDir = path.join(distDir, route);
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), staticMultiPagePlugin()],
  server: {
    headers: SECURITY_HEADERS,
  },
  preview: {
    headers: {
      ...SECURITY_HEADERS,
      'Content-Security-Policy': `${PROD_CSP} frame-ancestors 'self';`,
    },
  },
  build: {
    sourcemap: false,
  },
});
