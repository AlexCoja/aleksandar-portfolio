import { HomeTemplate } from '@/components/templates';
import { site } from '@/data/site';

const HomePage = () => {
  return <HomeTemplate site={site} />;
};

export default HomePage;
