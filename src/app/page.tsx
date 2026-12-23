import { HomeTemplate } from '@/components/templates';
import { site } from '@/data/site';
import { profileSchema, toJsonLd } from '@/utils/structured-data';

const HomePage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(profileSchema(site)) }}
      />
      <HomeTemplate site={site} />
    </>
  );
};

export default HomePage;
