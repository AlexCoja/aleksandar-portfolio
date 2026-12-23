export type NavItem = {
  label: string;
  href: string;
};

export type CycleStage =
  'requirements' | 'design' | 'frontend' | 'backend' | 'management' | 'leadership';

export type Service = {
  stage: CycleStage;
  title: string;
  description: string;
};

export type ProjectTypeKey =
  'web-apps' | 'enterprise' | 'websites' | 'platforms' | 'design-systems' | 'mobile';

export type ProjectType = {
  key: ProjectTypeKey;
  title: string;
  description: string;
  stack: string[];
};

export type Experience = {
  name: string;
  years: number;
  label: string;
};

export type SkillGroup = {
  label: string;
  skills: string[];
};

export type Fact = {
  label: string;
  mobile?: string;
};

export type SiteContent = {
  name: { first: string; last: string };
  fullName: string;
  /** The name without special letters, the way many people type it into a search. */
  plainName: string;
  role: string;
  /** Shown in search results and shared links. Keep it under 160 characters. */
  description: string;
  /** Public address of the site, used for search engines and shared links. */
  url: string;
  photo: string;
  /** Country as a two-letter ISO code. */
  location: { city: string; country: string };
  languages: string[];
  email: string;
  linkedin: string;
  github?: string;
  cv: string;
  nav: NavItem[];
  hero: {
    statement: string;
    facts: Fact[];
  };
  services: {
    title: string;
    intro: string;
    years: { value: string; label: string };
    items: Service[];
  };
  projectTypes: {
    title: string;
    items: ProjectType[];
  };
  technologies: {
    title: string;
    intro: string;
    experience: Experience[];
    core: string[];
    groups: SkillGroup[];
  };
  profile: {
    cv: string;
    linkedin: string;
  };
  contact: {
    prompt: string;
    cta: string;
  };
};
