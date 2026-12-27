import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { attachCalendlyBookingClickTracking, trackMetaPageView } from '../../lib/metaPixel';

// The injected pixel snippet already records PageView for the first HTML load.
// Fire PageView again on client-side route changes (for example / -> /contact).
const MetaPixelTracker = () => {
  const { pathname, search } = useLocation();
  const lastKey = useRef(null);

  useEffect(() => attachCalendlyBookingClickTracking(), []);

  useEffect(() => {
    const key = `${pathname}${search}`;
    if (lastKey.current === null) {
      lastKey.current = key;
      return;
    }
    if (lastKey.current === key) return;
    lastKey.current = key;
    trackMetaPageView();
  }, [pathname, search]);

  return null;
};

export default MetaPixelTracker;
