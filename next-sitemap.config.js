/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://arcenpay.com',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,
  // Exclude client-only / form pages and API routes from sitemap
  exclude: ['/splash', '/api/*', '/waitlist', '/icon.svg', '/login'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/splash', '/waitlist'],
      },
    ],
    additionalSitemaps: [],
  },
  // Explicit page list with per-page priority overrides
  additionalPaths: async (config) => [
    // Home — highest priority
    await config.transform(config, '/'),
    // Core marketing pages
    { loc: '/pricing',  changefreq: 'weekly',  priority: 0.9, lastmod: new Date().toISOString() },
    { loc: '/about',    changefreq: 'monthly', priority: 0.8, lastmod: new Date().toISOString() },
    { loc: '/litepaper', changefreq: 'monthly', priority: 0.7, lastmod: new Date().toISOString() },
    { loc: '/contact',  changefreq: 'monthly', priority: 0.7, lastmod: new Date().toISOString() },
    // Legal
    { loc: '/privacy',  changefreq: 'yearly',  priority: 0.3, lastmod: new Date().toISOString() },
    { loc: '/terms',    changefreq: 'yearly',  priority: 0.3, lastmod: new Date().toISOString() },
  ],
};
