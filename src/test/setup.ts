import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';
import { matchMedia, setDevice } from './device';

// Browser features jsdom does not have.
window.matchMedia = matchMedia as unknown as typeof window.matchMedia;
window.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
Object.assign(history, { scrollRestoration: 'auto' });
Object.assign(SVGElement.prototype, {
  getBBox: () => ({ x: 0, y: 0, width: 100, height: 100 }),
});

beforeEach(() => {
  setDevice();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  Element.prototype.scrollTo = vi.fn() as unknown as typeof Element.prototype.scrollTo;
  Element.prototype.setPointerCapture = vi.fn();
});

afterEach(cleanup);
