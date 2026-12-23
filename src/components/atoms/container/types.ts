import type { ElementType, HTMLAttributes, ReactNode, Ref } from 'react';

export type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  ref?: Ref<HTMLElement>;
  children: ReactNode;
};
