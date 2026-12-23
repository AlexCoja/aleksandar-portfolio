import type { SiteContent } from '@/types/content';

/** All page copy lives here, so components stay presentational. */
export const site: SiteContent = {
  name: { first: 'Aleksandar', last: 'Ličanin' },
  fullName: 'Aleksandar Ličanin',
  plainName: 'Aleksandar Licanin',
  role: 'Full-stack engineer, frontend focus',
  description:
    'Full-stack engineer with a frontend focus. I design, build and lead web products in React, Next.js and TypeScript, from first requirements to release.',
  url: 'https://www.aleksandarlicanin.com',
  photo: '/images/aleksandar-licanin.jpg',
  location: { city: 'Banja Luka', country: 'BA' },
  languages: ['English', 'German'],
  email: 'aleksandar.licanin@outlook.com',
  linkedin: 'https://www.linkedin.com/in/aleksandar-li%C4%8Danin-3aaa21164/',
  github: 'https://github.com/AlexCoja',
  cv: '/aleksandar-licanin-cv.pdf',
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Technologies', href: '#technologies' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    statement:
      'I design, build and lead web products, from the first requirements to the live release.',
    facts: [
      { label: 'Available for new projects', mobile: 'Available for new projects' },
      { label: '8+ years in software' },
      { label: 'Banja Luka, working remotely', mobile: 'Remote' },
      { label: 'EU citizen' },
      { label: 'English and German' },
    ],
  },
  services: {
    title: 'The full circle',
    intro:
      'One person from idea to release. Bring me the whole product, or only the part you are missing.',
    years: { value: '8+', label: 'years in software' },
    items: [
      {
        stage: 'requirements',
        title: 'Business requirements',
        description:
          'Your goals become a clear scope: user stories, priorities and documentation everyone can build from.',
      },
      {
        stage: 'design',
        title: 'UX/UI design',
        description:
          'Wireframes, prototypes and a design system in Figma, agreed before any code is written.',
      },
      {
        stage: 'frontend',
        title: 'Frontend development',
        description:
          'My core work. Fast, accessible interfaces in React, Next.js and TypeScript, covered by tests.',
      },
      {
        stage: 'backend',
        title: 'Backend development',
        description:
          'A focused scope: Node.js APIs, GraphQL and database integration, sized to what the product needs.',
      },
      {
        stage: 'management',
        title: 'Project management',
        description:
          'Planning, sprints and clear status updates in Scrum or Kanban, from kickoff to release.',
      },
      {
        stage: 'leadership',
        title: 'Leadership',
        description:
          'Architecture decisions, code review and mentoring for the developers on your team.',
      },
    ],
  },
  projectTypes: {
    title: 'What I can build',
    items: [
      {
        key: 'web-apps',
        title: 'Web applications',
        description:
          'Dashboards, customer portals and internal tools that carry real business processes.',
        stack: ['React', 'Next.js', 'TypeScript', 'Node.js'],
      },
      {
        key: 'enterprise',
        title: 'Enterprise solutions',
        description:
          'Complex platforms with multi-role access, and custom CMSs built around how your company works.',
        stack: ['Next.js', 'TypeScript', 'GraphQL', 'Node.js'],
      },
      {
        key: 'websites',
        title: 'Interactive websites',
        description: 'Marketing sites and landing pages with motion people remember.',
        stack: ['Next.js', 'GSAP', 'Figma', 'TypeScript'],
      },
      {
        key: 'platforms',
        title: 'Content platforms',
        description: 'Large, searchable sites that stay fast as content and traffic grow.',
        stack: ['Next.js', 'GraphQL', 'SEO', 'Node.js'],
      },
      {
        key: 'design-systems',
        title: 'Design systems',
        description: 'Shared component libraries that keep every screen consistent.',
        stack: ['Storybook', 'Figma', 'TypeScript'],
      },
      {
        key: 'mobile',
        title: 'Mobile apps',
        description: 'One React codebase for iOS, Android and the web.',
        stack: ['React Native', 'TypeScript'],
      },
    ],
  },
  technologies: {
    title: 'Technologies',
    intro: 'The tools I build with, and how long I have worked with the main ones.',
    experience: [
      { name: 'React and TypeScript', years: 6.5, label: '6+ years' },
      { name: 'Next.js', years: 5.5, label: '5+ years' },
      { name: 'Node.js', years: 4, label: '4 years' },
      { name: 'Figma', years: 3.5, label: '3+ years' },
      { name: 'GSAP', years: 3.5, label: '3+ years' },
      { name: 'GraphQL', years: 3, label: '3 years' },
      { name: 'Architecture', years: 2.5, label: '2+ years' },
    ],
    core: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Figma', 'GSAP', 'GraphQL', 'Architecture'],
    groups: [
      {
        label: 'Frontend',
        skills: [
          'React',
          'Next.js',
          'TypeScript',
          'JavaScript',
          'Redux',
          'Zustand',
          'TanStack Query',
          'React Native',
          'App Router',
          'Server Components',
          'SSR, SSG, ISR',
        ],
      },
      {
        label: 'UI and design',
        skills: [
          'Figma',
          'GSAP',
          'Design systems',
          'Wireframing',
          'Prototyping',
          'Tailwind CSS',
          'Styled Components',
          'SCSS',
          'Framer Motion',
          'Accessible, responsive UI',
        ],
      },
      {
        label: 'Backend and APIs',
        skills: [
          'Node.js',
          'Express',
          'GraphQL',
          'Apollo Client',
          'REST',
          'Backend-for-frontend',
          '.NET',
        ],
      },
      {
        label: 'Data',
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server', 'TypeORM', 'Sequelize'],
      },
      {
        label: 'Testing',
        skills: ['Jest', 'Vitest', 'React Testing Library', 'Cypress', 'Playwright'],
      },
      {
        label: 'Performance',
        skills: ['Rendering strategy', 'Caching', 'Data fetching', 'SEO'],
      },
      {
        label: 'Delivery',
        skills: [
          'Docker',
          'Jenkins',
          'Azure DevOps',
          'GitHub',
          'Jira',
          'Notion',
          'Scrum',
          'Kanban',
        ],
      },
      {
        label: 'Leadership',
        skills: [
          'Architecture',
          'Technical decisions',
          'Code review',
          'Mentoring',
          'UML',
          'Technical documentation',
        ],
      },
    ],
  },
  profile: {
    cv: 'My full experience, education and skills on three pages.',
    linkedin: 'Connect with me or send a message.',
  },
  contact: {
    prompt: 'Tell me what you want to build, or what is slowing your team down.',
    cta: 'Let’s talk',
  },
};
