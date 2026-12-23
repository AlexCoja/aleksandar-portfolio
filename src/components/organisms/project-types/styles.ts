import styled from 'styled-components';
import { Container } from '@/components/atoms';
import { desktopOnly, mobileOnly, typography } from '@/styles/mixins';

export const Section = styled(Container)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-block: 5rem;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.white};

  ${({ theme }) => theme.media.md} {
    /* Pinned while the track moves sideways, so everything has to fit the viewport. */
    --card-height: clamp(20rem, min(100svh - 17.5rem, 62vw), 40rem);
    height: 100svh;
    min-height: 37rem;
    justify-content: center;
    gap: 2rem;
    padding-block: 2rem;
  }
`;

export const Head = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
  }
`;

export const Title = styled.h2`
  ${typography('displayL')}
  margin-left: -0.03em;

  ${({ theme }) => theme.media.md} {
    font-size: clamp(4rem, min(7.78vw, 12.4svh), 8rem);
  }
`;

export const Counter = styled.p`
  ${typography('headingM')}
  color: ${({ theme }) => theme.colors.yellow};
  font-variant-numeric: tabular-nums;
`;

/* Full-bleed. Mobile: a native scroller with snap. md+: clipped and moved by GSAP. */
export const Viewport = styled.div`
  --gutter: ${({ theme }) => theme.space.gutter.mobile};
  margin-inline: calc(-1 * var(--gutter));
  scroll-padding-inline: var(--gutter);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  ${({ theme }) => theme.media.md} {
    --gutter: ${({ theme }) => theme.space.gutter.desktop};
    overflow: clip;
    scroll-snap-type: none;
    cursor: grab;
    touch-action: pan-y;

    &[data-dragging='true'] {
      cursor: grabbing;
    }
  }

  /* Nothing pins with reduced motion, so the cards scroll inside the viewport instead. */
  ${({ theme }) => theme.media.reducedMotion} {
    overflow-x: auto;
    cursor: auto;
    touch-action: auto;
  }
`;

export const Track = styled.ul`
  display: flex;
  gap: 0.75rem;
  width: max-content;
  padding-inline: var(--gutter);
  color: ${({ theme }) => theme.colors.ink};

  li {
    display: flex;
  }

  ${({ theme }) => theme.media.md} {
    gap: 1.5rem;
    will-change: transform;
  }
`;

export const Controls = styled.div`
  ${typography('label')}
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  color: ${({ theme }) => theme.colors.yellow200};
`;

export const Buttons = styled.div`
  ${desktopOnly}
  display: flex;
  gap: 2rem;
`;

export const Button = styled.button`
  ${typography('label')}
  color: ${({ theme }) => theme.colors.yellow};

  &:disabled {
    color: ${({ theme }) => theme.colors.yellow200};
    opacity: 0.5;
    cursor: default;
  }
`;

export const HintDesktop = styled.p`
  ${desktopOnly}
`;

export const HintMobile = styled.p`
  ${mobileOnly}
`;
