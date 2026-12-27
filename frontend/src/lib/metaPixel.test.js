import fs from 'fs';
import path from 'path';
import {
  attachCalendlyBookingClickTracking,
  getCalendlyBookingMeta,
  isCalendlyBookingUrl,
  resetCalendlyBookingClickTrackingForTests,
  trackMetaBookingClick,
  trackMetaEvent,
  trackMetaLead,
  trackMetaPageView,
} from './metaPixel';

function readFrontendSource(relativePath) {
  return fs.readFileSync(path.join(__dirname, '..', relativePath), 'utf8');
}

function collectSourceFiles(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'build') continue;
      collectSourceFiles(fullPath, files);
    } else if (/\.(js|jsx|mjs|html)$/.test(entry.name) && !/\.test\.(js|jsx|mjs)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

describe('metaPixel helpers', () => {
  const originalFbq = window.fbq;

  afterEach(() => {
    window.fbq = originalFbq;
    resetCalendlyBookingClickTrackingForTests();
  });

  test('no-ops when fbq is missing', () => {
    delete window.fbq;
    expect(trackMetaLead({ content_name: 'Consultation intake' })).toBe(false);
    expect(trackMetaPageView()).toBe(false);
    expect(trackMetaBookingClick({ content_name: '45-Minute Consultation', value: 120 })).toBe(false);
  });

  test('tracks Lead with params when fbq is present', () => {
    window.fbq = jest.fn();
    expect(trackMetaLead({ content_name: 'Consultation intake' })).toBe(true);
    expect(window.fbq).toHaveBeenCalledWith('track', 'Lead', { content_name: 'Consultation intake' });
  });

  test('tracks PageView without params', () => {
    window.fbq = jest.fn();
    expect(trackMetaEvent('PageView')).toBe(true);
    expect(window.fbq).toHaveBeenCalledWith('track', 'PageView');
  });

  test('stays quiet when fbq throws', () => {
    window.fbq = jest.fn(() => {
      throw new Error('blocked');
    });
    expect(trackMetaLead({ content_name: 'Consultation intake' })).toBe(false);
  });
});

describe('Calendly booking click tracking', () => {
  const originalFbq = window.fbq;
  let detach = () => {};

  beforeEach(() => {
    resetCalendlyBookingClickTrackingForTests();
    document.body.innerHTML = '';
  });

  afterEach(() => {
    detach();
    detach = () => {};
    window.fbq = originalFbq;
    document.body.innerHTML = '';
    resetCalendlyBookingClickTrackingForTests();
    jest.useRealTimers();
  });

  test('maps the two paid Calendly sessions to labels and GBP values', () => {
    expect(isCalendlyBookingUrl('https://calendly.com/ceo-apexcerebro/focused-deep-dive')).toBe(true);
    expect(isCalendlyBookingUrl('https://example.com/contact')).toBe(false);
    expect(getCalendlyBookingMeta('https://calendly.com/ceo-apexcerebro/focused-deep-dive')).toEqual({
      content_name: '45-Minute Consultation',
      value: 120,
      currency: 'GBP',
    });
    expect(getCalendlyBookingMeta('https://calendly.com/ceo-apexcerebro/full-review')).toEqual({
      content_name: '90-Minute Strategy Session',
      value: 250,
      currency: 'GBP',
    });
  });

  test('fires Schedule once for a booking click and never fires Lead', () => {
    window.fbq = jest.fn();
    expect(trackMetaBookingClick({ content_name: '45-Minute Consultation', value: 120, currency: 'GBP' })).toBe(true);
    expect(window.fbq).toHaveBeenCalledTimes(1);
    expect(window.fbq).toHaveBeenCalledWith('track', 'Schedule', {
      content_name: '45-Minute Consultation',
      value: 120,
      currency: 'GBP',
    });
    expect(window.fbq.mock.calls.some((call) => call[1] === 'Lead')).toBe(false);
  });

  test('attaches to Calendly links and marked booking CTAs', () => {
    window.fbq = jest.fn();
    document.body.innerHTML = `
      <a id="consult" href="https://calendly.com/ceo-apexcerebro/focused-deep-dive" target="_blank" rel="noopener noreferrer">Book 45</a>
      <a id="strategy" href="https://calendly.com/ceo-apexcerebro/full-review" target="_blank" rel="noopener noreferrer"><span>Book 90</span></a>
      <button id="cta" data-calendly-booking data-calendly-url="https://calendly.com/ceo-apexcerebro/focused-deep-dive" data-booking-name="45-Minute Consultation" data-booking-value="120">Book this session</button>
      <a id="other" href="https://apexcerebro.co.uk/contact">Contact</a>
    `;
    detach = attachCalendlyBookingClickTracking();

    document.getElementById('consult').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
    document.getElementById('strategy').querySelector('span').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
    document.getElementById('cta').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
    document.getElementById('other').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));

    expect(window.fbq).toHaveBeenCalledTimes(3);
    expect(window.fbq).toHaveBeenCalledWith('track', 'Schedule', {
      content_name: '45-Minute Consultation',
      value: 120,
      currency: 'GBP',
    });
    expect(window.fbq).toHaveBeenCalledWith('track', 'Schedule', {
      content_name: '90-Minute Strategy Session',
      value: 250,
      currency: 'GBP',
    });
    expect(window.fbq.mock.calls.some((call) => call[1] === 'Lead')).toBe(false);
  });

  test('does not double-fire Schedule for one click and never fires Lead', () => {
    window.fbq = jest.fn();
    document.body.innerHTML = '<a id="consult" href="https://calendly.com/ceo-apexcerebro/focused-deep-dive" target="_blank">Book</a>';
    detach = attachCalendlyBookingClickTracking();
    attachCalendlyBookingClickTracking();

    const link = document.getElementById('consult');
    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));

    expect(window.fbq).toHaveBeenCalledTimes(1);
    expect(window.fbq).toHaveBeenCalledWith('track', 'Schedule', {
      content_name: '45-Minute Consultation',
      value: 120,
      currency: 'GBP',
    });
    expect(window.fbq.mock.calls.some((call) => call[1] === 'Lead')).toBe(false);
  });

  test('tracks middle-click without blocking the new tab', () => {
    window.fbq = jest.fn();
    document.body.innerHTML = '<a id="consult" href="https://calendly.com/ceo-apexcerebro/focused-deep-dive">Book</a>';
    detach = attachCalendlyBookingClickTracking();

    const event = new MouseEvent('auxclick', { bubbles: true, cancelable: true, button: 1 });
    document.getElementById('consult').dispatchEvent(event);

    expect(window.fbq).toHaveBeenCalledTimes(1);
    expect(window.fbq.mock.calls.some((call) => call[1] === 'Lead')).toBe(false);
    expect(event.defaultPrevented).toBe(false);
  });

  test('lets booking links work when fbq is missing', () => {
    delete window.fbq;
    document.body.innerHTML = '<a id="consult" href="https://calendly.com/ceo-apexcerebro/focused-deep-dive">Book</a>';
    detach = attachCalendlyBookingClickTracking();

    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    document.getElementById('consult').dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
  });

  test('gives a same-tab Calendly link a short pixel delay', () => {
    jest.useFakeTimers();
    window.fbq = jest.fn();
    const assign = jest.fn();
    const originalLocation = window.location;
    delete window.location;
    window.location = { ...originalLocation, assign, origin: originalLocation.origin };

    document.body.innerHTML = '<a id="consult" href="https://calendly.com/ceo-apexcerebro/focused-deep-dive">Book</a>';
    detach = attachCalendlyBookingClickTracking();

    const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    document.getElementById('consult').dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(assign).not.toHaveBeenCalled();
    jest.advanceTimersByTime(180);
    expect(assign).toHaveBeenCalledWith('https://calendly.com/ceo-apexcerebro/focused-deep-dive');

    window.location = originalLocation;
  });

  test('does not delay target=_blank or modified clicks', () => {
    window.fbq = jest.fn();
    document.body.innerHTML = '<a id="consult" href="https://calendly.com/ceo-apexcerebro/focused-deep-dive" target="_blank">Book</a>';
    detach = attachCalendlyBookingClickTracking();

    const blankEvent = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    document.getElementById('consult').dispatchEvent(blankEvent);
    expect(blankEvent.defaultPrevented).toBe(false);

    resetCalendlyBookingClickTrackingForTests();
    const metaEvent = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, metaKey: true });
    document.getElementById('consult').dispatchEvent(metaEvent);
    expect(metaEvent.defaultPrevented).toBe(false);
  });
});

describe('Lead fires only after a completed paid Calendly booking', () => {
  test('intake form submissions track Contact and never Lead', () => {
    const source = readFrontendSource('components/apex/IntakeForm.jsx');
    expect(source).toContain("trackMetaEvent('Contact'");
    expect(source).not.toContain('trackMetaLead');
    expect(source).not.toContain("'Lead'");
  });

  test('BookingFunnel fires Lead only inside the calendly.event_scheduled handler', () => {
    const source = readFrontendSource('components/apex/BookingFunnel.jsx');
    const scheduledIndex = source.indexOf("e.data?.event === 'calendly.event_scheduled'");
    const leadIndex = source.indexOf('trackMetaLead(');
    expect(scheduledIndex).toBeGreaterThan(-1);
    expect(leadIndex).toBeGreaterThan(scheduledIndex);
    expect(source.slice(scheduledIndex, leadIndex + 20)).toContain('trackMetaLead(');
    expect(source.split('trackMetaLead(').length - 1).toBe(1);
  });

  test('no other frontend source fires a Meta Lead event', () => {
    const frontendRoot = path.join(__dirname, '..', '..');
    const offenders = collectSourceFiles(frontendRoot).filter((file) => {
      const source = fs.readFileSync(file, 'utf8');
      const relative = path.relative(frontendRoot, file);
      if (relative === path.join('src', 'lib', 'metaPixel.js')) {
        return /trackMetaEvent\(\s*['"]Lead['"]/.test(source.replace(/export function trackMetaLead[\s\S]*?\n\}/, ''));
      }
      if (relative === path.join('src', 'components', 'apex', 'BookingFunnel.jsx')) {
        return false;
      }
      return /trackMetaLead\s*\(|fbq\(\s*['"]track['"]\s*,\s*['"]Lead['"]/.test(source);
    });
    expect(offenders).toEqual([]);
  });
});
