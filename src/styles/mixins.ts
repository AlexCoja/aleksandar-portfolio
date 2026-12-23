import { css } from 'styled-components';
import type { TypographyToken } from './theme';

/** Apply a type style from the theme, including its `md` overrides: ${typography('bodyL')} */
export const typography = (token: TypographyToken) => css`
  font-family: ${({ theme }) => theme.typography[token].family};
  font-weight: ${({ theme }) => theme.typography[token].weight};
  ${({ theme }) => {
    const { opticalSize } = theme.typography[token];
    return opticalSize ? `font-variation-settings: 'opsz' ${opticalSize};` : '';
  }}
  font-size: ${({ theme }) => theme.typography[token].size};
  line-height: ${({ theme }) => theme.typography[token].lineHeight};
  letter-spacing: ${({ theme }) => theme.typography[token].letterSpacing};

  ${({ theme }) => {
    const md = theme.typography[token].md;
    if (!md) return '';
    return css`
      ${theme.media.md} {
        ${md.weight !== undefined && `font-weight: ${md.weight};`}
        ${md.size !== undefined && `font-size: ${md.size};`}
        ${md.lineHeight !== undefined && `line-height: ${md.lineHeight};`}
        ${md.letterSpacing !== undefined && `letter-spacing: ${md.letterSpacing};`}
      }
    `;
  }}
`;

/** Horizontal page gutters: 20px on mobile, 48px from md up. */
export const gutters = css`
  padding-inline: ${({ theme }) => theme.space.gutter.mobile};

  ${({ theme }) => theme.media.md} {
    padding-inline: ${({ theme }) => theme.space.gutter.desktop};
  }
`;

/** Hide visually, keep for screen readers. */
export const visuallyHidden = css`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

/** Vertical section padding: 84px on mobile, 140px from md up. */
export const sectionSpacing = css`
  padding-block: ${({ theme }) => theme.space.section.mobile};

  ${({ theme }) => theme.media.md} {
    padding-block: ${({ theme }) => theme.space.section.desktop};
  }
`;

/** The leaf from the CV: two opposite corners rounded. Flipped rounds the other two. */
export const leaf = (radius: string, flipped = false) => css`
  border-radius: ${flipped ? `0 ${radius} 0 ${radius}` : `${radius} 0 ${radius} 0`};
`;

/** Show only below md. */
export const mobileOnly = css`
  ${({ theme }) => theme.media.md} {
    display: none;
  }
`;

/** Show only from md up. */
export const desktopOnly = css`
  ${({ theme }) => theme.media.belowMd} {
    display: none;
  }
`;
