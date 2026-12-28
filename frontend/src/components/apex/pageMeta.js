import { SERVICES } from './designData';

const DEFAULT_DESCRIPTION = 'Apex Cerebro sets up simple AI tools and automations that take repetitive admin off your plate, for businesses of every size.';

const PAGES = {
  '/': {
    title: 'Apex Cerebro: AI automation for businesses of every size',
    description: 'Simple AI tools and automations that take repetitive admin off your plate, for businesses of every size. Book a consultation.',
  },
  '/services': {
    title: 'AI automation services: Apex Cerebro',
    description: 'Six ways we take work off your plate. From one simple automation to larger projects, each service is built around the tools you already use.',
  },
  '/pricing': {
    title: 'Consultation and automation pricing: Apex Cerebro',
    description: 'Start with a consultation. The 45-minute Focused Deep-Dive is £120 and the 90-minute Full Review Strategy Session is £250. Every project is scoped and priced in writing before we start.',
  },
  '/example-plan': {
    title: 'Example automation plan: Apex Cerebro',
    description: 'An example written plan from a 90-minute Full Review Strategy Session, showing where the time goes and what to automate first.',
  },
  '/calculator': {
    title: 'Savings calculator: Apex Cerebro',
    description: 'Put in your own numbers to see the money and time that automation could bring back to your business.',
  },
  '/about': {
    title: 'About Apex Cerebro',
    description: 'Apex Cerebro is an AI automation consultancy for businesses of every size, from sole traders to large companies. We turn repetitive tasks into systems that run themselves.',
  },
  '/faq': {
    title: 'Frequently asked questions: Apex Cerebro',
    description: 'Questions, answered. Everything you need to know about working with Apex Cerebro, from tools and timings to consultations and support.',
  },
  '/contact': {
    title: 'Book your consultation: Apex Cerebro',
    description: 'Book a paid consultation, or send a question and we will reply within one business day with the session that fits.',
  },
  '/support': {
    title: 'Client support: Apex Cerebro',
    description: 'Clients can raise a ticket and follow it from start to finish. Our team replies within one business day.',
  },
  '/privacy': {
    title: 'Privacy policy: Apex Cerebro',
    description: 'How Apex Cerebro collects, uses and looks after personal data through this website, consultations, marketing and advertising.',
  },
  '/terms': {
    title: 'Terms of service: Apex Cerebro',
    description: 'These terms govern your use of the Apex Cerebro website. By using this site or submitting the consultation form, you agree to them.',
  },
  '/consultation-terms': {
    title: 'Consultation terms: Apex Cerebro',
    description: 'Terms that apply to every paid consultation booked with Apex Cerebro, including fees, recording and your written summary.',
  },
};

const SERVICE_PAGES = Object.fromEntries(SERVICES.map((s) => [
  `/services/${s.slug}`,
  {
    title: `${s.name.replace('&', 'and')}: Apex Cerebro`,
    description: s.desc,
  },
]));

// Spec titles use "and" rather than "&" on the two service names that contain it.
SERVICE_PAGES['/services/ai-chatbots-agents'].title = 'AI chatbots and agents: Apex Cerebro';
SERVICE_PAGES['/services/crm-sales-automation'].title = 'CRM and sales automation: Apex Cerebro';
SERVICE_PAGES['/services/workflow-automation'].title = 'Workflow automation: Apex Cerebro';
SERVICE_PAGES['/services/document-intelligence'].title = 'Document intelligence: Apex Cerebro';
SERVICE_PAGES['/services/reporting-analytics'].title = 'Reporting and analytics: Apex Cerebro';
SERVICE_PAGES['/services/custom-integrations'].title = 'Custom integrations: Apex Cerebro';

const STAFF_PREFIXES = ['/support/agent', '/support/admin', '/support/setup'];

export function normalizePath(pathname) {
  if (!pathname) return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

export function isStaffPath(pathname) {
  const path = normalizePath(pathname);
  return STAFF_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export function resolvePageMeta(pathname) {
  const path = normalizePath(pathname);
  if (PAGES[path]) return PAGES[path];
  if (SERVICE_PAGES[path]) return SERVICE_PAGES[path];
  if (path === '/support/client' || path.startsWith('/support/client/')) {
    return { title: 'Client support: Apex Cerebro', description: PAGES['/support'].description };
  }
  if (isStaffPath(path)) {
    return { title: 'Support: Apex Cerebro', description: PAGES['/support'].description, robots: 'noindex, nofollow' };
  }
  return {
    title: 'Page not found: Apex Cerebro',
    description: 'It may have moved, or the address may be mistyped.',
  };
}

export { DEFAULT_DESCRIPTION };
