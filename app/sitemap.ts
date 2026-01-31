import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://vision-studio.com';

  const routes = [
    '/',
    '/pricing',
    '/gallery',
    '/login',
    '/signup',
    '/terms',
    '/privacy',
    '/refund',
  ] as const;

  return routes.map((url) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency: url === '/' ? 'weekly' : 'monthly',
    priority: url === '/' ? 1 : url === '/pricing' ? 0.9 : 0.7,
  }));
}

