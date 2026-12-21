import { trackMetaEvent, trackMetaLead, trackMetaPageView } from './metaPixel';

describe('metaPixel helpers', () => {
  const originalFbq = window.fbq;

  afterEach(() => {
    window.fbq = originalFbq;
  });

  test('no-ops when fbq is missing', () => {
    delete window.fbq;
    expect(trackMetaLead({ content_name: 'Consultation intake' })).toBe(false);
    expect(trackMetaPageView()).toBe(false);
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
});
