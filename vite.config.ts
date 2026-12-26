import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * When VITE_SITE_URL is defined (e.g. https://www.your-domain.com), this build plugin
 * automatically rewrites relative canonical/OG URLs in dist/index.html, dist/robots.txt,
 * and dist/sitemap.xml into exact absolute URLs for Google Search Console & social crawlers.
 */
function seoAbsoluteUrlsPlugin(rawSiteUrl: string): Plugin {
  const siteUrl = rawSiteUrl.trim().replace(/\/+$/, '');
  let resolvedOutDir = path.resolve(process.cwd(), 'dist');
  return {
    name: 'hanvitha-seo-absolute-urls',
    apply: 'build',
    configResolved(config) {
      resolvedOutDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      return html
        .replace('<link rel="canonical" href="/" />', `<link rel="canonical" href="${siteUrl}/" />`)
        .replace('<meta property="og:url" content="/" />', `<meta property="og:url" content="${siteUrl}/" />`)
        .replace(
          '<meta property="og:image" content="/images/og-hanvitha.jpg" />',
          `<meta property="og:image" content="${siteUrl}/images/og-hanvitha.jpg" />`
        )
        .replace(
          '<meta name="twitter:image" content="/images/og-hanvitha.jpg" />',
          `<meta name="twitter:image" content="${siteUrl}/images/og-hanvitha.jpg" />`
        );
    },
    closeBundle() {
      if (!siteUrl) return;
      const distDir = resolvedOutDir;

      const robotsPath = path.join(distDir, 'robots.txt');
      if (fs.existsSync(robotsPath)) {
        const robots = fs
          .readFileSync(robotsPath, 'utf8')
          .replace(/Sitemap:\s*\/sitemap\.xml/g, `Sitemap: ${siteUrl}/sitemap.xml`);
        fs.writeFileSync(robotsPath, robots, 'utf8');
      }

      const sitemapPath = path.join(distDir, 'sitemap.xml');
      if (fs.existsSync(sitemapPath)) {
        const sitemap = fs
          .readFileSync(sitemapPath, 'utf8')
          .replace(/<loc>(\/[^<]*)<\/loc>/g, (_match: string, routePath: string) => `<loc>${siteUrl}${routePath}</loc>`);
        fs.writeFileSync(sitemapPath, sitemap, 'utf8');
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = env.VITE_SITE_URL || '';

  return {
    plugins: [react(), tailwindcss(), seoAbsoluteUrlsPlugin(siteUrl)],
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true,
    },
  };
});
