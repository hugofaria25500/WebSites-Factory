import { useEffect } from 'react';
import { site } from '@/config/site';
import { absoluteUrl, pageTitle } from '@/lib/seo';

type PageSeo = {
  /** Page title without the site name. Omit on the home page. */
  title?: string;
  /** 50–160 characters, written for the search result snippet. */
  description: string;
  /** Path of the page, for the canonical URL: pathOf('services'). */
  path: string;
  /** Keep the page out of search results (404, thank-you pages). */
  isNoIndex?: boolean;
};

/**
 * Sets the page's <title>, description, canonical URL and Open Graph tags. Every page calls it.
 * It updates the tags that plugins/seo.ts put in index.html instead of adding new ones, so there
 * is never a duplicate tag.
 */
export function usePageSeo({ title, description, path, isNoIndex = false }: PageSeo) {
  useEffect(() => {
    const fullTitle = pageTitle(site.titleName ?? site.name, title);
    const url = absoluteUrl(site.url, path);

    document.title = fullTitle;
    setHeadTag('meta[name="description"]', 'content', description);
    setHeadTag('link[rel="canonical"]', 'href', url);
    setHeadTag('meta[property="og:title"]', 'content', fullTitle);
    setHeadTag('meta[property="og:description"]', 'content', description);
    setHeadTag('meta[property="og:url"]', 'content', url);
    setHeadTag('meta[name="robots"]', 'content', isNoIndex ? 'noindex' : null);
  }, [title, description, path, isNoIndex]);
}

/** Sets an attribute of a <head> tag, creating the tag if needed; `null` removes the tag. */
function setHeadTag(selector: string, attribute: string, value: string | null) {
  let element = document.head.querySelector(selector);
  if (value === null) {
    element?.remove();
    return;
  }
  if (!element) {
    element = createFromSelector(selector);
    document.head.append(element);
  }
  element.setAttribute(attribute, value);
}

/** 'meta[name="robots"]' → <meta name="robots">. Only the simple selectors used above. */
function createFromSelector(selector: string): Element {
  const match = /^(\w+)\[(\w+)="([^"]+)"\]$/.exec(selector);
  if (!match?.[1] || !match[2] || !match[3]) throw new Error(`Unsupported selector: ${selector}`);
  const element = document.createElement(match[1]);
  element.setAttribute(match[2], match[3]);
  return element;
}
