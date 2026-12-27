import fs from 'fs';
import path from 'path';

function readSource(fileName) {
  return fs.readFileSync(path.join(__dirname, fileName), 'utf8');
}

describe('booking funnel entry points', () => {
  test('contact keeps the on-site BookingFunnel and auto-opens it from session query params', () => {
    const source = readSource('ContactPage.jsx');

    expect(source).toContain('BookingFunnel');
    expect(source).toContain('setFunnelSession');
    expect(source).toContain("searchParams.get('session')");
    expect(source).toContain('Book my 45-minute session');
    expect(source).toContain('Book my 90-minute session');
    expect(source).toContain('data-calendly-booking=""');
    expect(source).toContain('preventDefault');
  });

  test('pricing 45- and 90-minute buttons open the contact funnel for the chosen session', () => {
    const source = readSource('Pricing.jsx');

    expect(source).toContain('BOOKING_SESSIONS[45]');
    expect(source).toContain('BOOKING_SESSIONS[90]');
    expect(source).toContain('href={session.session.contactPath}');
    expect(source).toContain('Book my 45-minute session');
    expect(source).toContain('Book my 90-minute session');
    expect(source).not.toContain("navigate('/contact')");
  });

  test('funnel last step requires a business name before Choose a time enables', () => {
    const source = readSource('BookingFunnel.jsx');

    expect(source).toContain("ph: 'Business name *'");
    expect(source).not.toContain('Business name (optional)');
    expect(source).toContain('details.company.trim().length > 0');
    expect(source).toContain('details.name.trim().length > 1 && emailOk && details.company.trim().length > 0 && details.acceptedPolicies');
  });

  test('home and example-plan 45/90 booking buttons enter the same contact funnel', () => {
    const hero = readSource('Hero.jsx');
    const examplePlan = readSource('ExamplePlanPage.jsx');
    const navbar = readSource('Navbar.jsx');

    expect(hero).toContain('href="/contact?session=45"');
    expect(hero).toContain('Book a 45-minute Deep-Dive: £120');
    expect(examplePlan).toContain('href="/contact?session=90"');
    expect(examplePlan).toContain('href="/contact?session=45"');
    expect(examplePlan).toContain('Book the 90-minute Strategy Session');
    expect(examplePlan).toContain('Book the 45-minute Deep-Dive');
    expect(navbar).toContain("navigate('/contact')");
    expect(navbar).toContain('Book your consultation');
  });
});
