export const APP_BASE_URL = new URL(
  document.body.dataset.appBaseUrl ?? import.meta.env.BASE_URL,
  window.location.href,
).href;
