import { useContext } from 'react';
import { IntroContext } from '@/providers/intro-provider';

export const useIntro = () => {
  return useContext(IntroContext);
};
