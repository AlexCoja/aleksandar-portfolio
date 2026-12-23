/**
 * Design tokens, mirrored from the Figma file "Aleksandar Licanin — Portfolio", page
 * "Home — v0.2" (variables collection "Color v0.2" and the "v0.2/*" text styles).
 */

const colors = {
  white: '#FFFFFF',
  cream: '#FFF5DE',
  yellow100: '#FDEBC0',
  yellow200: '#FBDC94',
  yellow300: '#F9CC68',
  yellow: '#F6B93B',
  ink: '#16181D',
  muted: '#5B5F69',
} as const;

const fonts = {
  display: 'var(--font-bricolage), system-ui, sans-serif',
  sans: 'var(--font-instrument), system-ui, sans-serif',
} as const;

type TypeValues = {
  weight: number;
  size: string;
  lineHeight: number;
  letterSpacing: string;
};

export type TypeStyle = TypeValues & {
  family: string;
  /** Bricolage Grotesque optical size: 96 for display styles, 14 for headings. */
  opticalSize?: number;
  /** Overrides applied from the `md` breakpoint (768px) up. */
  md?: Partial<TypeValues>;
};

type TypographyName =
  | 'displayXl'
  | 'displayL'
  | 'headingL'
  | 'headingM'
  | 'headingS'
  | 'bodyXl'
  | 'bodyL'
  | 'bodyM'
  | 'label';

/**
 * Type scale. Base values match the 390px Figma frame, `md` values the 1440px frame.
 * Display sizes follow the viewport so the name always fits between the gutters.
 */
const typography: Record<TypographyName, TypeStyle> = {
  displayXl: {
    family: fonts.display,
    opticalSize: 96,
    weight: 800,
    size: 'calc((100vw - 2.5rem) / 5.2)',
    lineHeight: 0.9,
    letterSpacing: '-0.022em',
    md: { size: 'min(14.44vw, 17rem)', lineHeight: 0.86, letterSpacing: '-0.02em' },
  },
  displayL: {
    family: fonts.display,
    opticalSize: 96,
    weight: 800,
    size: 'calc((100vw - 2.5rem) / 5.2)',
    lineHeight: 0.9,
    letterSpacing: '-0.022em',
    md: { size: 'clamp(4rem, 7.78vw, 8rem)', lineHeight: 0.92 },
  },
  headingL: {
    family: fonts.display,
    opticalSize: 14,
    weight: 700,
    size: '2rem',
    lineHeight: 1.12,
    letterSpacing: '-0.01em',
    md: { size: 'clamp(2.25rem, 3.9vw, 3.5rem)', lineHeight: 1.04, letterSpacing: '-0.02em' },
  },
  headingM: {
    family: fonts.display,
    opticalSize: 14,
    weight: 700,
    size: '2rem',
    lineHeight: 1.12,
    letterSpacing: '-0.01em',
  },
  headingS: {
    family: fonts.display,
    opticalSize: 14,
    weight: 700,
    size: '1.5rem',
    lineHeight: 1.2,
    letterSpacing: '-0.005em',
  },
  bodyXl: {
    family: fonts.sans,
    weight: 400,
    size: '1.375rem',
    lineHeight: 1.45,
    letterSpacing: '-0.005em',
    md: {
      weight: 500,
      size: 'clamp(1.5rem, 2.78vw, 2.5rem)',
      lineHeight: 1.24,
      letterSpacing: '-0.015em',
    },
  },
  bodyL: {
    family: fonts.sans,
    weight: 400,
    size: '1.125rem',
    lineHeight: 1.5,
    letterSpacing: '0',
    md: { size: '1.375rem', lineHeight: 1.45, letterSpacing: '-0.005em' },
  },
  bodyM: {
    family: fonts.sans,
    weight: 400,
    size: '1.125rem',
    lineHeight: 1.5,
    letterSpacing: '0',
  },
  label: {
    family: fonts.sans,
    weight: 500,
    size: '1rem',
    lineHeight: 1.4,
    letterSpacing: '0',
  },
};

const breakpoints = {
  md: 768,
  lg: 1200,
  xl: 1440,
} as const;

const media = {
  belowMd: `@media (max-width: ${breakpoints.md - 1}px)`,
  md: `@media (min-width: ${breakpoints.md}px)`,
  lg: `@media (min-width: ${breakpoints.lg}px)`,
  xl: `@media (min-width: ${breakpoints.xl}px)`,
  reducedMotion: '@media (prefers-reduced-motion: reduce)',
  /** Portrait phones with motion on, where the ring in Services stays pinned. */
  pinnedRing: `@media (max-width: ${breakpoints.md - 1}px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)`,
  hover: '@media (hover: hover) and (pointer: fine)',
} as const;

const space = {
  gutter: { mobile: '1.25rem', desktop: '3rem' }, // 20px / 48px
  section: { mobile: '5.25rem', desktop: '8.75rem' }, // 84px / 140px
} as const;

const motion = {
  ease: {
    css: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;

export const theme = {
  colors,
  fonts,
  typography,
  breakpoints,
  media,
  space,
  motion,
} as const;

export type Theme = typeof theme;
export type ColorToken = keyof Theme['colors'];
export type TypographyToken = TypographyName;
