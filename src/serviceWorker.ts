// The app does not use a service worker. unregister() removes one that an
// earlier deployment on the same origin may have left registered in a
// visitor's browser, so it cannot keep serving outdated files.

export function unregister() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.ready.then((registration) => {
      registration.unregister();
    });
  }
}
