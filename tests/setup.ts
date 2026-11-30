import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

/**
 * jsdom lacks the handful of media and layout APIs the player touches. Each
 * stub here exists because importing the real module would otherwise throw,
 * not because the test cares about it.
 */

if (!window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

class FakeAudio extends EventTarget {
  src = "";
  currentTime = 0;
  duration = 0;
  volume = 1;
  preload = "";
  paused = true;
  dataset: DOMStringMap = {};
  play = vi.fn(async () => {
    this.paused = false;
  });
  pause = vi.fn(() => {
    this.paused = true;
    this.dispatchEvent(new Event("pause"));
  });
  load = vi.fn();
  removeAttribute = vi.fn();
}

// Tests need the element the player actually built, to act on it the way a
// browser or the operating system would.
const RecordingAudio = new Proxy(FakeAudio as unknown as new (src?: string) => FakeAudio, {
  construct(target, args) {
    const instance = new target(...(args as []));
    // The provider makes two elements: the chapter and the ambient bed, and the
    // bed is created second. Both are kept; the chapter one is the one the
    // player stamps with the series and chapter it holds.
    // Each render adds its own elements, so the newest chapter element is the
    // one belonging to the app under test.
    const all = ((globalThis as { __audioEls?: FakeAudio[] }).__audioEls ??= []);
    all.push(instance);
    return instance;
    return instance;
  },
});

vi.stubGlobal("Audio", RecordingAudio);

if (!globalThis.requestAnimationFrame) {
  globalThis.requestAnimationFrame = ((cb: FrameRequestCallback) =>
    setTimeout(() => cb(0), 16) as unknown as number) as typeof requestAnimationFrame;
  globalThis.cancelAnimationFrame = ((id: number) =>
    clearTimeout(id)) as typeof cancelAnimationFrame;
}

// jsdom implements no scrolling at all, and the script follows the narration
// by scrolling itself. A no-op is enough: nothing here judges position.
Element.prototype.scrollTo = Element.prototype.scrollTo || function () {};
Element.prototype.scrollIntoView = Element.prototype.scrollIntoView || function () {};

if (!navigator.storage) {
  Object.defineProperty(navigator, "storage", {
    value: { estimate: async () => ({ usage: 0, quota: 1e9 }) },
    configurable: true,
  });
}

if (!("serviceWorker" in navigator)) {
  Object.defineProperty(navigator, "serviceWorker", {
    value: {
      register: async () => ({ addEventListener: () => {}, postMessage: () => {} }),
      addEventListener: () => {},
      controller: null,
    },
    configurable: true,
  });
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  // elements outlive a cleanup otherwise, and a stale one would answer for
  // the next test
  (globalThis as { __audioEls?: unknown[] }).__audioEls = [];
});
