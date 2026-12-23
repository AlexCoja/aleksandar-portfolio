import type { SiteContent } from '@/types/content';

/**
 * Tells search engines that the site is the profile of one person: who they are, what they do and
 * which other profiles are theirs. See https://schema.org/ProfilePage.
 */
export const profileSchema = (site: SiteContent) => {
  const websiteId = `${site.url}/#website`;
  const personId = `${site.url}/#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: site.url,
        name: site.fullName,
        alternateName: site.plainName,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${site.url}/#page`,
        url: site.url,
        name: `${site.fullName} — ${site.role}`,
        description: site.description,
        inLanguage: 'en',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: site.fullName,
        alternateName: site.plainName,
        givenName: site.name.first,
        familyName: site.name.last,
        jobTitle: site.role,
        description: site.description,
        url: site.url,
        image: `${site.url}${site.photo}`,
        sameAs: [site.linkedin, site.github].filter(Boolean),
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.location.city,
          addressCountry: site.location.country,
        },
        knowsLanguage: site.languages,
        knowsAbout: [...site.technologies.core, ...site.services.items.map((item) => item.title)],
      },
    ],
  };
};

/** JSON for a <script> tag. Escapes "<", so the text can never close the tag early. */
export const toJsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
