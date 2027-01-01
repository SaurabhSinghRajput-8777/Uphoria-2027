import type { MetadataRoute } from 'next';
import { lineup } from '@/lib/lineup';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/events`, lastModified, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/stay`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/sponsorship`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/brochure`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/tour`, lastModified, changeFrequency: 'weekly', priority: 0.7 },
  ];

  const eventRoutes: MetadataRoute.Sitemap = lineup.map(({ slug }) => ({
    url: `${SITE_URL}/events/${slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...eventRoutes];
}
