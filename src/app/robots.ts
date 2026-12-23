import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

/** Lets every search engine read the whole site, and points them to the sitemap. */
const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: '*', allow: '/' },
  sitemap: `${site.url}/sitemap.xml`,
});

export default robots;
