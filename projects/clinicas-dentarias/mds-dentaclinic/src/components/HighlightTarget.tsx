import { useEffect } from 'react';
import { useLocation } from 'react-router';

const HIGHLIGHT_MS = 2500;

/**
 * Marks the element a link's #hash points to (`data-highlight`) for a moment, so the visitor sees
 * which card they were sent to. The scrolling itself is done by <ScrollRestoration />.
 */
export function HighlightTarget() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const element = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!element) return;
    element.setAttribute('data-highlight', '');
    const timer = setTimeout(() => {
      element.removeAttribute('data-highlight');
    }, HIGHLIGHT_MS);
    return () => {
      clearTimeout(timer);
      element.removeAttribute('data-highlight');
    };
  }, [hash, pathname]);
  return null;
}
