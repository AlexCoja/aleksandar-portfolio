'use client';

import {
  Contact,
  Cursor,
  Header,
  Hero,
  Loader,
  ProfileLinks,
  ProjectTypes,
  Services,
  Technologies,
} from '@/components/organisms';
import * as S from './styles';
import type { HomeTemplateProps } from './types';

export const HomeTemplate = ({ site }: HomeTemplateProps) => {
  return (
    <S.Page id="top">
      <Loader />
      <Cursor />

      <Header name={site.fullName} nav={site.nav} linkedin={site.linkedin} cv={site.cv} />

      <main>
        <Hero
          name={site.name}
          fullName={site.fullName}
          role={site.role}
          photo={site.photo}
          {...site.hero}
        />
        <Services {...site.services} />
        <ProjectTypes {...site.projectTypes} />
        <Technologies {...site.technologies} />
        <ProfileLinks
          cvText={site.profile.cv}
          cvHref={site.cv}
          linkedinText={site.profile.linkedin}
          linkedinHref={site.linkedin}
        />
      </main>

      <Contact
        {...site.contact}
        email={site.email}
        linkedin={site.linkedin}
        github={site.github}
        cv={site.cv}
        name={site.fullName}
      />
    </S.Page>
  );
};
