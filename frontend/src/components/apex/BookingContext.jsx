import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import BookingFunnel from './BookingFunnel';
import { BOOKING_SESSIONS, toFunnelSession } from './bookingSessions';

const BookingContext = createContext({
  openSession: () => {},
  closeSession: () => {},
});

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const openSession = useCallback((key) => {
    const found = BOOKING_SESSIONS[key] || BOOKING_SESSIONS[String(key)];
    if (found) setSession(toFunnelSession(found));
  }, []);
  const closeSession = useCallback(() => setSession(null), []);
  const value = useMemo(() => ({ openSession, closeSession }), [openSession, closeSession]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingFunnel open={!!session} session={session} onClose={closeSession} />
    </BookingContext.Provider>
  );
};
