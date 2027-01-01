// A static build with optional production URLs for social crawlers.
import { cpSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
const publicUrl = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '');
// Remove only these generated files when switching back to a local build.
for (const file of ['sitemap.xml', 'robots.txt']) rmSync('dist/' + file, {force:true});
cpSync('site', 'dist', {recursive:true});
if (publicUrl) {
  const url = new URL(publicUrl);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error('Expected SITE_URL to be an HTTPS site address');
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  const page = url.href.replaceAll('&','&amp;');
  const html = readFileSync('site/index.html','utf8')
    .replaceAll('https://raw.githubusercontent.com/vatsal594/portfolio/main/site/images/share.jpg', page + 'images/share.jpg')
    .replace('</head>', '<link rel="canonical" href="' + page + '">\n<meta property="og:url" content="' + page + '">\n</head>');
  writeFileSync('dist/index.html', html);
  // A missing address can be nested, so the error page needs fixed links.
  writeFileSync('dist/404.html', readFileSync('site/404.html','utf8')
    .replace('<head>', '<head>\n<base href="' + url.pathname.replaceAll('&','&amp;') + '">'));
  writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + page + '</loc></url></urlset>\n');
  writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + url.href + 'sitemap.xml\n');
}
