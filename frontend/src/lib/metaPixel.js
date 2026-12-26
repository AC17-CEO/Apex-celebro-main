// Meta Pixel helpers. The base pixel (ID 1710451250495425) is injected on the live
// site and already fires PageView on the first HTML load. These helpers no-op when
// fbq is missing so local/dev and tests stay quiet.

export const META_PIXEL_ID = '1710451250495425';

export const CALENDLY_BOOKING_SESSIONS = [
  {
    path: '/ceo-apexcerebro/focused-deep-dive',
    url: 'https://calendly.com/ceo-apexcerebro/focused-deep-dive',
    content_name: '45-Minute Consultation',
    value: 120,
  },
  {
    path: '/ceo-apexcerebro/full-review',
    url: 'https://calendly.com/ceo-apexcerebro/full-review',
    content_name: '90-Minute Strategy Session',
    value: 250,
  },
];

const SAME_TAB_PIXEL_DELAY_MS = 180;
const CLICK_DEDUPE_MS = 400;

let bookingClickTrackingAttached = false;
let lastBookingClickKey = '';
let lastBookingClickAt = 0;

export function trackMetaEvent(eventName, params) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return false;
  try {
    if (params && Object.keys(params).length) {
      window.fbq('track', eventName, params);
    } else {
      window.fbq('track', eventName);
    }
    return true;
  } catch (_) {
    return false;
  }
}

export function trackMetaPageView() {
  return trackMetaEvent('PageView');
}

export function trackMetaLead(params = {}) {
  return trackMetaEvent('Lead', params);
}

function parsePriceValue(raw) {
  const value = Number(String(raw || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(value) && value > 0 ? value : undefined;
}

export function isCalendlyBookingUrl(href) {
  if (!href || typeof href !== 'string') return false;
  try {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://apexcerebro.co.uk';
    const url = new URL(href, origin);
    return /(^|\.)calendly\.com$/i.test(url.hostname);
  } catch (_) {
    return /(?:^|\/\/|\.)calendly\.com\//i.test(href);
  }
}

export function getCalendlyBookingMeta(href, fallback = {}) {
  const fallbackName = fallback.content_name || fallback.contentName;
  const fallbackValue = parsePriceValue(fallback.value);
  let content_name = fallbackName || 'Calendly booking';
  let value = fallbackValue;

  if (href) {
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://apexcerebro.co.uk';
      const url = new URL(href, origin);
      const path = url.pathname.replace(/\/+$/, '').toLowerCase();
      const session = CALENDLY_BOOKING_SESSIONS.find((s) => path === s.path || path.endsWith(s.path));
      if (session) {
        content_name = fallbackName || session.content_name;
        value = fallbackValue || session.value;
      }
    } catch (_) {}
  }

  return {
    content_name,
    ...(value ? { value, currency: 'GBP' } : {}),
  };
}

export function trackMetaBookingClick(meta = {}) {
  const content_name = meta.content_name || 'Calendly booking';
  const scheduleParams = {
    content_name,
    ...(meta.value ? { value: meta.value, currency: meta.currency || 'GBP' } : {}),
  };
  const leadParams = {
    content_name,
    content_category: 'booking_click',
  };

  const scheduleOk = trackMetaEvent('Schedule', scheduleParams);
  const leadOk = trackMetaEvent('Lead', leadParams);
  return scheduleOk && leadOk;
}

function isTrackablePointerClick(event) {
  if (!event) return false;
  if (event.type === 'auxclick') return event.button === 1;
  if (event.type === 'click') return event.button === 0 || event.button == null;
  return false;
}

function findBookingElement(start) {
  if (!start || typeof start.closest !== 'function') return null;
  const marked = start.closest('[data-calendly-booking]');
  if (marked) return marked;
  const link = start.closest('a[href]');
  if (link && isCalendlyBookingUrl(link.href)) return link;
  return null;
}

function bookingMetaFromElement(el) {
  const href = el.getAttribute('href') || el.dataset.calendlyUrl || '';
  return getCalendlyBookingMeta(href, {
    content_name: el.dataset.bookingName,
    value: el.dataset.bookingValue,
  });
}

function isModifiedClick(event) {
  return Boolean(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (event.button && event.button !== 0));
}

function shouldDelaySameTabNavigation(el, event) {
  if (!el || el.tagName !== 'A') return false;
  if (isModifiedClick(event)) return false;
  const target = (el.getAttribute('target') || '').trim().toLowerCase();
  if (target && target !== '_self') return false;
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return false;
  return Boolean(el.href);
}

function onBookingPointerClick(event) {
  try {
    if (!isTrackablePointerClick(event)) return;
    const el = findBookingElement(event.target);
    if (!el) return;

    const href = el.href || el.getAttribute('href') || el.dataset.calendlyUrl || '';
    const key = `${href}|${el.dataset.bookingName || ''}`;
    const now = Date.now();
    if (!(key === lastBookingClickKey && now - lastBookingClickAt < CLICK_DEDUPE_MS)) {
      lastBookingClickKey = key;
      lastBookingClickAt = now;
      trackMetaBookingClick(bookingMetaFromElement(el));
    }

    if (shouldDelaySameTabNavigation(el, event) && !event.defaultPrevented) {
      event.preventDefault();
      const destination = el.href;
      window.setTimeout(() => {
        window.location.assign(destination);
      }, SAME_TAB_PIXEL_DELAY_MS);
    }
  } catch (_) {
    // Never block booking navigation if tracking fails.
  }
}

export function attachCalendlyBookingClickTracking() {
  if (typeof document === 'undefined') return () => {};
  if (bookingClickTrackingAttached) return () => {};
  bookingClickTrackingAttached = true;
  document.addEventListener('click', onBookingPointerClick, true);
  document.addEventListener('auxclick', onBookingPointerClick, true);
  return () => {
    document.removeEventListener('click', onBookingPointerClick, true);
    document.removeEventListener('auxclick', onBookingPointerClick, true);
    bookingClickTrackingAttached = false;
  };
}

export function resetCalendlyBookingClickTrackingForTests() {
  lastBookingClickKey = '';
  lastBookingClickAt = 0;
}
