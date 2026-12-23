import styled, { css } from 'styled-components';
import { Container } from '@/components/atoms';
import { desktopOnly, gutters, leaf, mobileOnly, typography } from '@/styles/mixins';
import type { StyledCellProps, StyledFactProps, StyledTileProps } from './types';

export const Hero = styled.section`
  /* Side of one leaf tile: 117px at 390, 168px at 1440 × 900. */
  --tile: calc((100vw - 2.5rem) / 3);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.yellow};

  ${({ theme }) => theme.media.md} {
    --tile: min(11.67vw, 18.7svh);
    /* Full screen, but not on tall, narrow screens, where it would leave a gap. */
    min-height: max(min(100svh, 95vw), 34rem);
  }
`;

export const Main = styled(Container)`
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: 6rem;

  ${({ theme }) => theme.media.md} {
    padding-top: 7rem;
  }
`;

export const Name = styled.h1`
  ${typography('displayXl')}
  /* Optical alignment with the text below. */
  margin-left: -0.03em;

  ${({ theme }) => theme.media.md} {
    font-size: min(14.44vw, 23svh);
  }
`;

export const NameLine = styled.span`
  display: block;
  /* Room for the caron and the descender-free baseline while the letters are masked. */
  padding-top: 0.1em;
  margin-top: -0.1em;
  overflow: clip;
  overflow-clip-margin: 0.04em;
`;

export const Pitch = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: 1.75rem;

  ${({ theme }) => theme.media.md} {
    width: 41.7vw;
    margin-top: auto;
    padding-block: 2rem 2.25rem;
  }
`;

export const Statement = styled.p`
  ${typography('bodyXl')}

  ${({ theme }) => theme.media.md} {
    font-size: clamp(1.25rem, min(2.78vw, 4.45svh), 2.5rem);
  }
`;

export const Role = styled.p`
  ${typography('label')}
  margin-top: 0.875rem;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem 1rem;
  margin-top: 1.25rem;
`;

export const Mosaic = styled.div`
  position: relative;
  display: grid;
  grid-template: repeat(2, var(--tile)) / repeat(3, var(--tile));
  margin-top: 2.5rem;

  ${({ theme }) => theme.media.md} {
    position: absolute;
    right: ${({ theme }) => theme.space.gutter.desktop};
    bottom: 0;
    grid-template: repeat(3, var(--tile)) / repeat(4, var(--tile));
    margin: 0;
  }
`;

export const Cell = styled.div<StyledCellProps>`
  ${({ $mobile }) => ($mobile ? `grid-area: ${$mobile} / 1;` : '')}

  ${({ theme }) => theme.media.belowMd} {
    ${({ $mobile }) => !$mobile && 'display: none;'}
  }

  ${({ theme }) => theme.media.md} {
    grid-area: ${({ $row, $column }) => `${$row} / ${$column}`};
  }
`;

export const Tile = styled.span<StyledTileProps>`
  ${({ $flipped }) => leaf('50%', $flipped)}
  display: block;
  height: 100%;
  background: ${({ theme, $color }) => theme.colors[$color]};
`;

export const Photo = styled.div`
  ${leaf('50%')}
  position: relative;
  grid-area: 1 / 2 / 3 / 4;
  overflow: hidden;

  img {
    object-fit: cover;
  }

  ${({ theme }) => theme.media.md} {
    grid-area: 1 / 3 / 3 / 5;
  }
`;

export const Facts = styled.ul`
  ${gutters}
  ${typography('label')}
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  padding-block: 1.0625rem;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.white};
`;

export const Fact = styled.li<StyledFactProps>`
  white-space: nowrap;

  ${({ $desktopOnly }) =>
    $desktopOnly &&
    css`
      display: none;

      ${({ theme }) => theme.media.lg} {
        display: list-item;
      }
    `}
`;

export const FactMobile = styled.span`
  ${mobileOnly}
`;

export const FactDesktop = styled.span`
  ${desktopOnly}
`;
