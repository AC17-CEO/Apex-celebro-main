export const BOOKING_SESSIONS = {
  45: {
    key: '45',
    title: 'Focused Deep-Dive',
    price: '£120',
    url: 'https://calendly.com/ceo-apexcerebro/focused-deep-dive',
    contactPath: '/contact?session=45',
  },
  90: {
    key: '90',
    title: 'Full Review Strategy Session',
    price: '£250',
    url: 'https://calendly.com/ceo-apexcerebro/full-review',
    contactPath: '/contact?session=90',
  },
};

export function getBookingSession(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (value === '45' || value === 'focused-deep-dive' || value === 'deep-dive') {
    return BOOKING_SESSIONS[45];
  }
  if (value === '90' || value === 'full-review' || value === 'strategy') {
    return BOOKING_SESSIONS[90];
  }
  return null;
}

export function toFunnelSession(session) {
  if (!session) return null;
  return { title: session.title, price: session.price, url: session.url };
}
