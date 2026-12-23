import styled from 'styled-components';
import { typography } from '@/styles/mixins';

export const Track = styled.span`
  display: flex;
  flex-direction: column;
  transition: transform 0.5s ${({ theme }) => theme.motion.ease.css};
`;

export const Line = styled.span`
  display: block;
  height: 1.4em;
`;

export const Link = styled.a`
  ${typography('label')}
  display: block;
  width: fit-content;
  height: 1.4em;
  overflow: hidden;

  ${({ theme }) => theme.media.hover} {
    &:hover ${Track} {
      transform: translateY(-50%);
    }
  }
`;
