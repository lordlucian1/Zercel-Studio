import { MetadataRoute } from 'next';

// TODO: Update this with the actual public URL of the website
const URL = 'https://www.zercel.studio';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/', // Block API routes from being crawled
    },
    sitemap: `${URL}/sitemap.xml`,
  };
}
