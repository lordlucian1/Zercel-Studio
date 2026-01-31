import { MetadataRoute } from 'next'

// TODO: Update this with the actual public URL of the website
const URL = 'https://www.zercel.studio';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [''].map((route) => ({
    url: `${URL}${route}`,
    lastModified: new Date().toISOString(),
  }));

  return [...routes];
}
