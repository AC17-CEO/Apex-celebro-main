import { BOOKING_SESSIONS, getBookingSession, toFunnelSession } from './bookingSessions';

describe('booking session helpers', () => {
  test('maps 45- and 90-minute query values to the matching Calendly sessions', () => {
    expect(getBookingSession('45')).toEqual(BOOKING_SESSIONS[45]);
    expect(getBookingSession('90')).toEqual(BOOKING_SESSIONS[90]);
    expect(getBookingSession('focused-deep-dive')).toEqual(BOOKING_SESSIONS[45]);
    expect(getBookingSession('full-review')).toEqual(BOOKING_SESSIONS[90]);
    expect(getBookingSession('unknown')).toBeNull();
  });

  test('builds the funnel session payload used by BookingFunnel', () => {
    expect(toFunnelSession(BOOKING_SESSIONS[45])).toEqual({
      title: 'Focused Deep-Dive',
      price: '£120',
      url: 'https://calendly.com/ceo-apexcerebro/focused-deep-dive',
    });
    expect(toFunnelSession(BOOKING_SESSIONS[90]).url).toBe('https://calendly.com/ceo-apexcerebro/full-review');
  });
});
