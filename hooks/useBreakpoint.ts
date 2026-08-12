import { useWindowDimensions } from 'react-native';

export type Breakpoint = 'mobile' | 'desktop';

const DESKTOP_MIN_WIDTH = 768;

export function useBreakpoint(): Breakpoint {
  const { width } = useWindowDimensions();
  return width >= DESKTOP_MIN_WIDTH ? 'desktop' : 'mobile';
}
