export const PHONE_QUERY = '(max-width:760px)';

export function isPhoneScreen() {
  return typeof window !== 'undefined' && window.matchMedia(PHONE_QUERY).matches;
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function filmSrc(name) {
  return isPhoneScreen() ? `/media/s/${name}.mp4` : `/media/${name}.mp4`;
}

export function stillSrc(name) {
  if (name === 'about' && isPhoneScreen()) return '/img/about-square.jpg';
  return `/img/${name}.jpg`;
}
