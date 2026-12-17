// @types/soundmanager2 only describes the `window.soundManager` browser
// global, but the npm package is a CommonJS module exporting
// `{ soundManager, SoundManager }`. Declare that module form, reusing the
// global `soundmanager` interfaces, and add a setup option they lack.

declare module "soundmanager2" {
  export const soundManager: soundmanager.SoundManager;
}

declare namespace soundmanager {
  interface SoundManagerProps {
    /**
     * Do not force the single shared HTML5 Audio() object on mobile
     * browsers, so several sounds can be loaded at once.
     */
    ignoreMobileRestrictions?: boolean;
  }
}
