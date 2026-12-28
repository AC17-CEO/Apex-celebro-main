import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { resolvePageMeta } from './pageMeta';

const upsertMeta = (selector, attrs) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
};

const PageMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolvePageMeta(pathname);
    document.title = meta.title;
    upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });

    const robots = document.head.querySelector('meta[name="robots"]');
    if (meta.robots) {
      upsertMeta('meta[name="robots"]', { name: 'robots', content: meta.robots });
    } else if (robots) {
      robots.remove();
    }
  }, [pathname]);

  return null;
};

export default PageMeta;
