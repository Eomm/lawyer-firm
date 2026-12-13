export const prerender = true;

export function GET({ site, url }: { site?: URL; url: URL }) {
  // Use full configured site (including pathname) if available, fallback to current request origin.
  const root = (site?.toString() ?? url.origin).replace(/\/?$/, '/');
  const base = import.meta.env.BASE_URL || '/';
  const baseUrl = new URL(base, root);

  // The index already lists sitemap-0.xml. No `Host:` line: it is not part of the robots.txt standard.
  const sitemapIndex = new URL('sitemap-index.xml', baseUrl).toString();

  const body = ['User-agent: *', 'Allow: /', `Sitemap: ${sitemapIndex}`, ''].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=600',
    },
  });
}
