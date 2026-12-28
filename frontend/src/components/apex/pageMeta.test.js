import { resolvePageMeta } from './pageMeta';

const TITLES = {
  '/': 'Apex Cerebro: AI automation for businesses of every size',
  '/services': 'AI automation services: Apex Cerebro',
  '/services/workflow-automation': 'Workflow automation: Apex Cerebro',
  '/services/ai-chatbots-agents': 'AI chatbots and agents: Apex Cerebro',
  '/services/document-intelligence': 'Document intelligence: Apex Cerebro',
  '/services/crm-sales-automation': 'CRM and sales automation: Apex Cerebro',
  '/services/reporting-analytics': 'Reporting and analytics: Apex Cerebro',
  '/services/custom-integrations': 'Custom integrations: Apex Cerebro',
  '/pricing': 'Consultation and automation pricing: Apex Cerebro',
  '/example-plan': 'Example automation plan: Apex Cerebro',
  '/calculator': 'Savings calculator: Apex Cerebro',
  '/about': 'About Apex Cerebro',
  '/faq': 'Frequently asked questions: Apex Cerebro',
  '/contact': 'Book your consultation: Apex Cerebro',
  '/support': 'Client support: Apex Cerebro',
  '/privacy': 'Privacy policy: Apex Cerebro',
  '/terms': 'Terms of service: Apex Cerebro',
  '/consultation-terms': 'Consultation terms: Apex Cerebro',
};

test('each listed route has the specified title and its own description', () => {
  const descriptions = new Set();
  Object.entries(TITLES).forEach(([path, title]) => {
    const meta = resolvePageMeta(path);
    expect(meta.title).toBe(title);
    expect(meta.description.length).toBeGreaterThan(20);
    descriptions.add(meta.description);
  });
  expect(descriptions.size).toBe(Object.keys(TITLES).length);
});

test('staff pages are marked noindex', () => {
  expect(resolvePageMeta('/support/agent').robots).toBe('noindex, nofollow');
  expect(resolvePageMeta('/support/admin').robots).toBe('noindex, nofollow');
  expect(resolvePageMeta('/support/setup').robots).toBe('noindex, nofollow');
  expect(resolvePageMeta('/support').robots).toBeUndefined();
});
