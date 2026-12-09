// Send a custom event to GoatCounter.
// Use this for elements React creates after page load (like the project modal),
// because GoatCounter only auto-tracks `data-goatcounter-click` elements that
// exist when the page first loads.
export const trackEvent = (name, title) => {
  window.goatcounter?.count?.({ path: name, title, event: true });
};
