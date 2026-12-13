import type { MetadataRoute } from 'next';
import { RESTAURANTS } from '@/data/marketplaceData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://delishio.namankumar.dev';

  const kitchenRoutes: MetadataRoute.Sitemap = RESTAURANTS.map((rest) => ({
    url: `${baseUrl}/restaurant/${rest.id}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/marketplace`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/checkout`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    ...kitchenRoutes,
  ];
}
