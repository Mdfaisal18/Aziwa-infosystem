import { useEffect } from 'react';
import { COMPANY } from '../data/siteData';

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
  /** For pages that must stay out of search results, such as an unknown address. */
  noindex?: boolean;
}

let renderedMeta: { title: string; description: string; url: string } | null = null;

/** Build only: returns the meta of the page that was just rendered to HTML. */
export function takeRenderedMeta() {
  const meta = renderedMeta;
  renderedMeta = null;
  return meta;
}

/**
 * Updates document title, meta description, canonical URL, OpenGraph, and Twitter tags per route.
 */
export function PageMeta({ title, description, path, noindex = false }: PageMetaProps) {
  const fullTitle = `${title} | ${COMPANY.brandName}`;
  const canonicalUrl = `${COMPANY.domain}${path === '/' ? '/' : path}`;

  // Effects do not run while the build renders pages to HTML.
  if (typeof window === 'undefined') renderedMeta = { title: fullTitle, description, url: canonicalUrl };

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (selector: string, attribute: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const propMatch = selector.match(/property="([^"]+)"/);
          if (propMatch) el.setAttribute('property', propMatch[1]);
        } else if (selector.includes('name=')) {
          const nameMatch = selector.match(/name="([^"]+)"/);
          if (nameMatch) el.setAttribute('name', nameMatch[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attribute, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="robots"]', 'content', noindex ? 'noindex' : 'index, follow, max-image-preview:large');
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [fullTitle, description, canonicalUrl, noindex]);

  return null;
}
