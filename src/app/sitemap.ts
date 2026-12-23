import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

/** One page for now. The date is the day of the last release, because this runs at build time. */
const sitemap = (): MetadataRoute.Sitemap => [
  { url: site.url, lastModified: new Date(), images: [`${site.url}${site.photo}`] },
];

export default sitemap;
