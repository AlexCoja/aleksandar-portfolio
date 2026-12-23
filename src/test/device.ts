type Device = {
  width: number;
  height: number;
  reducedMotion: boolean;
  /** Mouse or trackpad, as opposed to touch. */
  finePointer: boolean;
};

const DESKTOP: Device = { width: 1440, height: 900, reducedMotion: false, finePointer: true };

export const MOBILE: Partial<Device> = { width: 390, height: 844, finePointer: false };

let device = DESKTOP;

/** Choose the device the next render sees. Every test starts on a desktop with motion on. */
export const setDevice = (next: Partial<Device> = {}) => {
  device = { ...DESKTOP, ...next };
};

const matchesCondition = (condition: string) => {
  const [, feature = '', value = ''] = /^\(([\w-]+):\s*([\w-]+)\)$/.exec(condition.trim()) ?? [];
  switch (feature) {
    case 'min-width':
      return device.width >= parseInt(value, 10);
    case 'max-width':
      return device.width <= parseInt(value, 10);
    case 'min-height':
      return device.height >= parseInt(value, 10);
    case 'prefers-reduced-motion':
      return device.reducedMotion === (value === 'reduce');
    case 'hover':
      return device.finePointer === (value === 'hover');
    case 'pointer':
      return device.finePointer === (value === 'fine');
    // Asked by ScrollTrigger itself.
    case 'orientation':
      return device.width > 768 === (value === 'landscape');
    default:
      throw new Error(`Add "${condition}" to src/test/device.ts`);
  }
};

/** jsdom has no matchMedia, so this answers the queries the site uses. */
export const matchMedia = (query: string) => ({
  media: query,
  matches: query.split(',').some((part) => part.split(' and ').every(matchesCondition)),
  onchange: null,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
  dispatchEvent: () => false,
});
