// Meta Pixel helpers. The base pixel (ID 1710451250495425) is injected on the live
// site and already fires PageView on the first HTML load. These helpers no-op when
// fbq is missing so local/dev and tests stay quiet.

export const META_PIXEL_ID = '1710451250495425';

export function trackMetaEvent(eventName, params) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return false;
  if (params && Object.keys(params).length) {
    window.fbq('track', eventName, params);
  } else {
    window.fbq('track', eventName);
  }
  return true;
}

export function trackMetaPageView() {
  return trackMetaEvent('PageView');
}

export function trackMetaLead(params = {}) {
  return trackMetaEvent('Lead', params);
}
